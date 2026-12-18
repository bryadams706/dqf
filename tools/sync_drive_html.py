#!/usr/bin/env python3
"""
sync_drive_html.py — Automatic Mobile/Cloud Google Drive HTML Sync for DQF.

When running inside an Antigravity remote/mobile cloud session (where the
pre-authenticated `gdrive` CLI is available at `/opt/antigravity/bin/gdrive`),
uploads or updates `.html` deliverables in-place inside the user's
`DQF - Mobile HTML` Google Drive folder (`1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`).

On a local desktop PC (where `/opt/antigravity/bin/gdrive` is absent), this
script is a safe, zero-cost no-op unless `--require-gdrive` is passed.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
from typing import Dict, Iterable, List

DEFAULT_DRIVE_FOLDER_ID = "1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP"
CLOUD_GDRIVE_BIN = pathlib.Path("/opt/antigravity/bin/gdrive")
UPLOAD_ID_RE = re.compile(r"\(ID:\s*([A-Za-z0-9_-]+)\)")


def resolve_gdrive_bin() -> str:
    if CLOUD_GDRIVE_BIN.is_file():
        return str(CLOUD_GDRIVE_BIN)
    found = shutil.which("gdrive")
    return found or ""


def list_existing_folder_files(gdrive_bin: str, folder_id: str) -> Dict[str, str]:
    proc = subprocess.run(
        [gdrive_bin, "readonly", "ls", folder_id, "--json"],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or proc.stdout.strip() or "gdrive readonly ls failed")
    raw = proc.stdout.strip()
    if not raw:
        return {}
    items = json.loads(raw)
    mapping: Dict[str, str] = {}
    if isinstance(items, list):
        for entry in items:
            if not isinstance(entry, dict):
                continue
            name = str(entry.get("name") or entry.get("Name") or "").strip()
            fid = str(entry.get("id") or entry.get("ID") or entry.get("Id") or "").strip()
            if name and fid and name not in mapping:
                mapping[name] = fid
    return mapping


def sync_html_files(
    paths: Iterable[pathlib.Path],
    folder_id: str = "",
    require_gdrive: bool = False,
) -> int:
    gdrive_bin = resolve_gdrive_bin()
    if not gdrive_bin:
        if require_gdrive:
            print("[DQF DRIVE SYNC] Error: gdrive CLI not found.", file=sys.stderr)
            return 1
        return 0

    target_folder = (
        folder_id.strip()
        or os.environ.get("DQF_DRIVE_HTML_FOLDER_ID", "").strip()
        or DEFAULT_DRIVE_FOLDER_ID
    )

    unique_by_name: Dict[str, pathlib.Path] = {}
    for p in paths:
        resolved = p.resolve()
        if resolved.is_file() and resolved.suffix.lower() in {".html", ".htm"}:
            unique_by_name[resolved.name] = resolved

    if not unique_by_name:
        return 0

    try:
        existing = list_existing_folder_files(gdrive_bin, target_folder)
    except Exception as exc:
        print(f"[DQF DRIVE SYNC] Warning: could not query Drive folder {target_folder}: {exc}", file=sys.stderr)
        return 1 if require_gdrive else 0

    for fname, fpath in sorted(unique_by_name.items()):
        if fname in existing:
            fid = existing[fname]
            proc = subprocess.run(
                [gdrive_bin, "mutate", "update", fid, str(fpath), "--mime-type", "text/html"],
                capture_output=True,
                text=True,
                check=False,
            )
            action = "Updated in-place"
        else:
            proc = subprocess.run(
                [
                    gdrive_bin,
                    "mutate",
                    "upload",
                    str(fpath),
                    "--parent",
                    target_folder,
                    "--mime-type",
                    "text/html",
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            action = "Uploaded"
            m = UPLOAD_ID_RE.search(proc.stdout or "")
            fid = m.group(1) if m else ""
            if fid:
                existing[fname] = fid

        if proc.returncode != 0:
            err = proc.stderr.strip() or proc.stdout.strip()
            print(f"[DQF DRIVE SYNC] Failed on {fname}: {err}", file=sys.stderr)
            if require_gdrive:
                return 1
            continue

        link = f"https://drive.google.com/file/d/{fid}/view" if fid else f"https://drive.google.com/drive/folders/{target_folder}"
        print(f"[DQF DRIVE SYNC] {action}: {fname} ({fpath.stat().st_size:,} B) -> {link}")

    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync standalone DQF .html files to Google Drive (mobile/cloud sessions).")
    parser.add_argument("files", nargs="*", type=pathlib.Path, help="HTML files or directories containing .html files to sync")
    parser.add_argument("--folder-id", type=str, default="", help="Override Google Drive target folder ID")
    parser.add_argument("--require-gdrive", action="store_true", help="Fail if gdrive CLI is not available or upload fails")
    args = parser.parse_args(argv)

    targets: List[pathlib.Path] = []
    for item in args.files:
        if item.is_dir():
            targets.extend(sorted(item.glob("*.html")))
        elif item.is_file():
            targets.append(item)

    return sync_html_files(targets, folder_id=args.folder_id, require_gdrive=args.require_gdrive)


if __name__ == "__main__":
    sys.exit(main())
