#!/usr/bin/env python3
"""
check_handoff_dirty.py — Deterministic Dirty-Bit Gate for Antigravity Handoff.

Queries Google Drive folder `Antigravity Handoff` (`11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`)
via the authenticated `gdrive` CLI and compares the SHA-256 snapshot of
`(id, name, modifiedTime, size)` against `.cache/handoff_dirty_state.json`.

Modes:
  --check   : Read-only check; prints JSON `{"dirty": true|false, ...}` without updating cache.
  --commit  : Records current Drive snapshot into `.cache/handoff_dirty_state.json` after sweep completes.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import pathlib
import shutil
import subprocess
import sys
from typing import Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE_FILE = REPO_ROOT / ".cache" / "handoff_dirty_state.json"
DEFAULT_HANDOFF_FOLDER_ID = "11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M"


def resolve_gdrive_bin() -> str:
    found = shutil.which("gdrive")
    if found:
        return found
    cloud = pathlib.Path("/opt/antigravity/bin/gdrive")
    if cloud.is_file():
        return str(cloud)
    return "gdrive"


def load_state() -> Dict[str, str]:
    if not STATE_FILE.is_file():
        return {}
    try:
        raw = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            return {str(k): str(v) for k, v in raw.items()}
    except Exception:
        pass
    return {}


def save_state(state: Dict[str, str]) -> None:
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(json.dumps(state, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def fetch_snapshot(folder_id: str) -> Tuple[str, str, List[Dict[str, str]]]:
    gdrive_bin = resolve_gdrive_bin()
    proc = subprocess.run(
        [gdrive_bin, "readonly", "ls", folder_id, "--json"],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "gdrive readonly ls failed").strip()
        raise RuntimeError(err)

    parsed = json.loads(proc.stdout.strip() or "[]")
    items: List[Dict[str, str]] = []
    newest_mod = ""
    if isinstance(parsed, list):
        for entry in parsed:
            if not isinstance(entry, dict):
                continue
            rec = {
                "id": str(entry.get("id") or ""),
                "name": str(entry.get("name") or ""),
                "modifiedTime": str(entry.get("modifiedTime") or ""),
                "size": str(entry.get("size") or ""),
            }
            if rec["modifiedTime"] > newest_mod:
                newest_mod = rec["modifiedTime"]
            items.append(rec)

    items.sort(key=lambda r: (r["id"], r["name"]))
    digest = hashlib.sha256(json.dumps(items, sort_keys=True).encode("utf-8")).hexdigest()
    return digest, newest_mod, items


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check or commit dirty-bit state for Antigravity Handoff folder.")
    parser.add_argument("--folder-id", type=str, default=DEFAULT_HANDOFF_FOLDER_ID)
    parser.add_argument("--commit", action="store_true", help="Record current Drive snapshot as clean")
    parser.add_argument("--force-dirty", action="store_true", help="Report dirty=true regardless of cached hash")
    args = parser.parse_args(argv)

    digest, newest_mod, items = fetch_snapshot(args.folder_id)
    prev = load_state()
    is_dirty = bool(args.force_dirty or prev.get("sha256") != digest)

    if args.commit:
        save_state(
            {
                "folderId": args.folder_id,
                "newestModifiedTime": newest_mod,
                "sha256": digest,
            }
        )

    print(
        json.dumps(
            {
                "status": "COMMITTED" if args.commit else ("DIRTY" if is_dirty else "CLEAN"),
                "dirty": is_dirty,
                "itemCount": len(items),
                "newestModifiedTime": newest_mod,
                "previousModifiedTime": prev.get("newestModifiedTime", ""),
                "sha256": digest,
                "items": items,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
