#!/usr/bin/env python3
"""
check_handoff_dirty.py — Resilient Dual-API Dirty-Bit Gate for Antigravity Handoff.

Primary signal (`docs.googleapis.com`): SHA-256 of `gdocs readonly read` on
`antigravity-todo.md` (`1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`), immune
to `drive.googleapis.com` shared-project burst limits.
Secondary signal (`drive.googleapis.com`, best-effort): folder file list in
`Antigravity Handoff` (`11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`), falling back to
the previous cached folder list if `drive.googleapis.com` returns 403 quota.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import pathlib
import shutil
import subprocess
import sys
import time
from typing import Any, Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE_FILE = REPO_ROOT / ".cache" / "handoff_dirty_state.json"
LOCAL_BACKUP_ROLLING_DIR = pathlib.Path("D:/DQF_Backups/rolling")
DEFAULT_HANDOFF_FOLDER_ID = "11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M"
DEFAULT_INGEST_FOLDER_ID = "1yfzKtzowFqctaY0o3R9XQz_2tY763Gra"
DEFAULT_ARCHIVE_FOLDER_ID = "1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp"
DEFAULT_PLAYBOOK_DOC_ID = "1RJaqZQYtGpKd0uMSnBSPIwmo_Sr___K4Nh428IMgC3U"
DEFAULT_TODO_DOC_ID = "1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg"

STANDING_EXACT_IDS = {
    DEFAULT_TODO_DOC_ID,
    DEFAULT_PLAYBOOK_DOC_ID,
    DEFAULT_ARCHIVE_FOLDER_ID,
    DEFAULT_INGEST_FOLDER_ID,
}


def is_standing_handoff_item(rec: Dict[str, str]) -> bool:
    eid = str(rec.get("id") or "")
    name = str(rec.get("name") or "")
    if eid in STANDING_EXACT_IDS:
        return True
    low = name.lower()
    if low.startswith("ingest/"):
        return "active_ingest" in low
    return (
        low in ("antigravity-todo.md", "assistant-playbook.md", "archive - delete only with permission", "ingest - needs full review")
        or "provisional" in low
        or "active_ingest" in low
    )


def inspect_local_backup_freshness() -> Dict[str, int | str]:
    is_sunday = 1 if datetime.datetime.now().weekday() == 6 else 0
    if sys.platform != "win32" or not LOCAL_BACKUP_ROLLING_DIR.is_dir():
        return {
            "available": 0,
            "newestArchive": "",
            "ageHours": -1,
            "staleOver24h": 0,
            "sundayUsbReminder": is_sunday,
        }
    newest_mtime = 0
    newest_name = ""
    for zp in LOCAL_BACKUP_ROLLING_DIR.glob("*.zip"):
        mt = int(zp.stat().st_mtime)
        if mt > newest_mtime:
            newest_mtime = mt
            newest_name = zp.name
    if newest_mtime <= 0:
        return {
            "available": 1,
            "newestArchive": "",
            "ageHours": -1,
            "staleOver24h": 1,
            "sundayUsbReminder": is_sunday,
        }
    now_sec = int(time.time())
    age_hours = max(0, (now_sec - newest_mtime) // 3600)
    return {
        "available": 1,
        "newestArchive": newest_name,
        "ageHours": age_hours,
        "staleOver24h": 1 if age_hours > 24 else 0,
        "sundayUsbReminder": is_sunday,
    }


def resolve_cli(name: str) -> str:
    found = shutil.which(name)
    if found:
        return found
    cloud = pathlib.Path(f"/opt/antigravity/bin/{name}")
    if cloud.is_file():
        return str(cloud)
    return name


def load_state() -> Dict[str, Any]:
    if not STATE_FILE.is_file():
        return {}
    try:
        raw = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            return raw
    except Exception:
        pass
    return {}


def save_state(state: Dict[str, Any]) -> None:
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(json.dumps(state, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def fetch_doc_hash(doc_id: str) -> str:
    gdocs_bin = resolve_cli("gdocs")
    proc = subprocess.run(
        [gdocs_bin, "readonly", "read", doc_id],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "gdocs readonly read failed").strip()
        raise RuntimeError(err)
    content = (proc.stdout or "").strip()
    return hashlib.sha256(content.encode("utf-8")).hexdigest()


def fetch_folder_items_best_effort(
    folder_id: str,
    ingest_folder_id: str,
    prev_items: List[Dict[str, str]],
) -> Tuple[List[Dict[str, str]], str, bool]:
    gdrive_bin = resolve_cli("gdrive")
    watch_folders: List[Tuple[str, str]] = [("", folder_id)]
    if ingest_folder_id and ingest_folder_id != folder_id:
        watch_folders.append(("Ingest/", ingest_folder_id))

    items: List[Dict[str, str]] = []
    newest_mod = ""
    for prefix, fid in watch_folders:
        proc = subprocess.run(
            [gdrive_bin, "readonly", "ls", fid, "--json"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            check=False,
        )
        if proc.returncode != 0:
            # Gracefully survive shared-project drive.googleapis.com 403 rateLimitExceeded bursts
            newest_prev = ""
            for r in prev_items:
                m = str(r.get("modifiedTime") or "")
                if m > newest_prev:
                    newest_prev = m
            return prev_items, newest_prev, False

        parsed = json.loads((proc.stdout or "").strip() or "[]")
        if isinstance(parsed, list):
            for entry in parsed:
                if not isinstance(entry, dict):
                    continue
                eid = str(entry.get("id") or "")
                # Exclude antigravity-todo.md's Drive modifiedTime here because docHash tracks its exact content+comments
                if eid == DEFAULT_TODO_DOC_ID:
                    continue
                name = prefix + str(entry.get("name") or "")
                rec = {
                    "id": eid,
                    "name": name,
                    "modifiedTime": str(entry.get("modifiedTime") or ""),
                    "size": str(entry.get("size") or ""),
                }
                if rec["modifiedTime"] > newest_mod:
                    newest_mod = rec["modifiedTime"]
                items.append(rec)

    items.sort(key=lambda r: (r["id"], r["name"]))
    return items, newest_mod, True


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check or commit dirty-bit state for Antigravity Handoff.")
    parser.add_argument("--folder-id", type=str, default=DEFAULT_HANDOFF_FOLDER_ID)
    parser.add_argument("--ingest-folder-id", type=str, default=DEFAULT_INGEST_FOLDER_ID)
    parser.add_argument("--doc-id", type=str, default=DEFAULT_TODO_DOC_ID)
    parser.add_argument("--commit", action="store_true", help="Record current Doc + folder snapshot as clean")
    parser.add_argument("--force-dirty", action="store_true", help="Report dirty=true regardless of cached hash")
    args = parser.parse_args(argv)

    prev = load_state()
    prev_items = prev.get("otherItems") if isinstance(prev.get("otherItems"), list) else []

    doc_sha = fetch_doc_hash(args.doc_id)
    other_items, newest_other_mod, drive_ls_ok = fetch_folder_items_best_effort(
        args.folder_id,
        args.ingest_folder_id,
        prev_items,
    )
    combined = json.dumps({"docSha256": doc_sha, "otherItems": other_items}, sort_keys=True)
    digest = hashlib.sha256(combined.encode("utf-8")).hexdigest()

    prev_by_id: Dict[str, Dict[str, str]] = {}
    for p_it in prev_items:
        if isinstance(p_it, dict) and p_it.get("id"):
            prev_by_id[str(p_it["id"])] = p_it

    curr_ids = set()
    added_items: List[Dict[str, str]] = []
    modified_items: List[Dict[str, str]] = []
    archive_candidates: List[Dict[str, str]] = []

    for c_it in other_items:
        cid = str(c_it.get("id") or "")
        curr_ids.add(cid)
        p_match = prev_by_id.get(cid)
        if p_match is None:
            added_items.append(c_it)
        elif (
            str(p_match.get("modifiedTime") or "") != str(c_it.get("modifiedTime") or "")
            or str(p_match.get("name") or "") != str(c_it.get("name") or "")
            or str(p_match.get("size") or "") != str(c_it.get("size") or "")
        ):
            modified_items.append(c_it)
        elif not is_standing_handoff_item(c_it):
            archive_candidates.append(c_it)

    removed_count = 0
    for pid in prev_by_id:
        if pid not in curr_ids:
            removed_count += 1

    todo_changed = bool(prev.get("docSha256") and prev.get("docSha256") != doc_sha)
    is_dirty = bool(args.force_dirty or prev.get("sha256") != digest)
    backup_info = inspect_local_backup_freshness()
    ix1_email_info: Dict[str, Any] = {"available": False, "newPackets": 0, "newVotes": 0}
    if not args.commit:
        try:
            import harvest_ix1_feedback as h_ix1
            ix1_email_info = h_ix1.harvest_from_gmail(max_msgs=8, upload_ingest=True, ingest_folder_id=args.ingest_folder_id)
            if int(ix1_email_info.get("newPackets") or 0) > 0:
                is_dirty = True
        except Exception:
            pass

    if args.commit:
        save_state(
            {
                "docId": args.doc_id,
                "docSha256": doc_sha,
                "folderId": args.folder_id,
                "newestOtherModifiedTime": newest_other_mod,
                "otherItems": other_items,
                "sha256": digest,
            }
        )

    print(
        json.dumps(
            {
                "status": "COMMITTED" if args.commit else ("DIRTY" if is_dirty else "CLEAN"),
                "dirty": is_dirty,
                "todoDocChanged": todo_changed,
                "driveLsAvailable": drive_ls_ok,
                "docSha256": doc_sha,
                "otherItemCount": len(other_items),
                "addedItems": added_items,
                "modifiedItems": modified_items,
                "removedItemCount": removed_count,
                "archiveCandidateCount": len(archive_candidates),
                "archiveCandidates": [{"id": r["id"], "name": r["name"]} for r in archive_candidates[:12]],
                "localBackup": backup_info,
                "ix1EmailFeedback": ix1_email_info,
                "sha256": digest,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
