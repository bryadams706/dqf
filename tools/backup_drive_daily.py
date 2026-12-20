#!/usr/bin/env python3
"""
backup_drive_daily.py — Strictly Private Zero-Clutter Rolling Google Drive Backup (BKP-01).

Maintains a 7-slot weekday rolling archive (`dqf_backup_Mon.zip`..`Sun.zip`) plus
one monthly milestone (`dqf_milestone_YYYY_MM.zip`) inside a strictly owner-only
Google Drive folder (`DQF - Private Backups`), backing up:
  1. `dqf-private` source tree + untracked `patent/` USPTO `.docx` filings
  2. `dqf-research` 4-channel cartridges, volumes, lexicons & active `web/` studios
  3. Live exported text of `antigravity-todo.md` (`1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`)
  4. `BACKUP_MANIFEST.json` recording exact git commit SHAs across all local repos

Skips upload in 0 Drive mutations whenever the combined content SHA-256 matches
the previous backup run (unless `--force` is passed), and hard-aborts if the
target Google Drive backup folder ever has any non-owner permission.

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
import zipfile
from typing import Any, Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
DEV_ROOT = REPO_ROOT.parent
STATE_PATH = REPO_ROOT / ".cache" / "private_backup_state.json"
STAGE_DIR = REPO_ROOT / ".cache" / "private_backups"
BACKUP_FOLDER_NAME = "DQF - Private Backups"
DEFAULT_BACKUP_FOLDER_ID = "1xmGD7etO5yroCtYa43zHAO2HpyGgOndB"
OWNER_EMAIL = "bryadams706@gmail.com"
TODO_DOC_ID = "1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg"
WEEKDAYS_7 = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")

SKIP_DIRS = {".git", ".cache", "node_modules", "__pycache__", "snapshots"}

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import sync_drive_html  # noqa: E402


def resolve_cli(name: str) -> str:
    found = shutil.which(name)
    if found:
        return found
    cloud = pathlib.Path(f"/opt/antigravity/bin/{name}")
    if cloud.is_file():
        return str(cloud)
    return name


def load_state() -> Dict[str, Any]:
    if not STATE_PATH.is_file():
        return {}
    try:
        data = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_state(state: Dict[str, Any]) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def find_folder_by_name(gdrive_bin: str) -> str:
    srch_proc = sync_drive_html.run_gdrive_with_retry(
        [gdrive_bin, "readonly", "search", "--name-contains", BACKUP_FOLDER_NAME, "--type", "folder", "--json"],
        max_attempts=6,
        base_sleep_sec=8,
    )
    if srch_proc.returncode == 0:
        entries = json.loads((srch_proc.stdout or "").strip() or "[]")
        for item in entries:
            if (
                isinstance(item, dict)
                and item.get("name") == BACKUP_FOLDER_NAME
                and item.get("mimeType") == "application/vnd.google-apps.folder"
            ):
                return str(item.get("id") or "")
    return ""


def ensure_private_backup_folder(gdrive_bin: str, explicit_id: str, state: Dict[str, Any]) -> str:
    folder_id = (
        explicit_id.strip()
        or str(state.get("folderId") or "").strip()
        or DEFAULT_BACKUP_FOLDER_ID
    )
    if not folder_id:
        folder_id = find_folder_by_name(gdrive_bin)

    if not folder_id:
        mk_proc = sync_drive_html.run_gdrive_with_retry(
            [gdrive_bin, "mutate", "mkdir", BACKUP_FOLDER_NAME],
            max_attempts=6,
            base_sleep_sec=8,
        )
        if mk_proc.returncode != 0:
            raise RuntimeError(f"gdrive mkdir failed: {(mk_proc.stderr or mk_proc.stdout).strip()}")
        folder_id = find_folder_by_name(gdrive_bin)

    if not folder_id:
        raise RuntimeError("Could not resolve or create DQF - Private Backups folder ID.")

    # Hard privacy gate: verify strictly owner-only permissions before uploading anything!
    perm_proc = sync_drive_html.run_gdrive_with_retry(
        [gdrive_bin, "readonly", "permissions", folder_id, "--json"],
        max_attempts=6,
        base_sleep_sec=8,
    )
    if perm_proc.returncode != 0:
        raise RuntimeError(f"Privacy audit failed on {folder_id}: {(perm_proc.stderr or perm_proc.stdout).strip()}")
    perms = json.loads((perm_proc.stdout or "").strip() or "[]")
    non_owner = [
        p for p in perms
        if not isinstance(p, dict) or p.get("role") != "owner" or p.get("emailAddress") != OWNER_EMAIL
    ]
    if non_owner:
        raise RuntimeError(f"PRIVACY GATE TRIPPED: folder {folder_id} has non-owner permissions: {non_owner}")

    return folder_id


def collect_backup_sources() -> List[Tuple[str, pathlib.Path]]:
    pairs: List[Tuple[str, pathlib.Path]] = []

    for fpath in sorted(REPO_ROOT.rglob("*")):
        if not fpath.is_file():
            continue
        rel = fpath.relative_to(REPO_ROOT)
        if any(part in SKIP_DIRS for part in rel.parts):
            continue
        pairs.append((f"dqf-private/{rel.as_posix()}", fpath))

    res_root = DEV_ROOT / "dqf-research"
    if res_root.is_dir():
        for fpath in sorted(res_root.rglob("*")):
            if not fpath.is_file():
                continue
            rel = fpath.relative_to(res_root)
            if any(part in SKIP_DIRS for part in rel.parts):
                continue
            # Include web_vault/templates/* while skipping legacy ~8 MB archived HTML binaries in web_vault/
            if rel.parts[0] == "web_vault" and (len(rel.parts) < 2 or rel.parts[1] != "templates"):
                continue
            pairs.append((f"dqf-research/{rel.as_posix()}", fpath))

    return pairs


def fetch_todo_snapshot_best_effort() -> str:
    gdocs_bin = resolve_cli("gdocs")
    proc = subprocess.run(
        [gdocs_bin, "readonly", "read", TODO_DOC_ID],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if proc.returncode == 0 and (proc.stdout or "").strip():
        return (proc.stdout or "").strip() + "\n"
    return ""


def collect_git_heads() -> Dict[str, str]:
    heads: Dict[str, str] = {}
    for name in ("dqf-private", "dqf-public", "dqf-research", "dqf-labs", "dqf-chess", "nourish-and-move"):
        rdir = DEV_ROOT / name
        if (rdir / ".git").exists():
            p = subprocess.run(
                ["git", "-C", str(rdir), "rev-parse", "HEAD"],
                capture_output=True,
                text=True,
                check=False,
            )
            if p.returncode == 0:
                heads[name] = p.stdout.strip()
    return heads


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Create & upload strictly private rolling Google Drive backup.")
    parser.add_argument("--folder-id", type=str, default="", help="Explicit Google Drive backup folder ID")
    parser.add_argument("--force", action="store_true", help="Upload even if content SHA-256 is unchanged")
    parser.add_argument("--milestone", action="store_true", help="Also write/update monthly dqf_milestone_YYYY_MM.zip")
    parser.add_argument("--dry-run", action="store_true", help="Build local archive & manifest without calling Drive")
    args = parser.parse_args(argv)

    state = load_state()
    sources = collect_backup_sources()
    todo_text = fetch_todo_snapshot_best_effort()
    heads = collect_git_heads()

    hasher = hashlib.sha256()
    for arc_name, fpath in sources:
        f_sha = hashlib.sha256(fpath.read_bytes()).hexdigest()
        hasher.update(f"{arc_name}:{f_sha}\n".encode("utf-8"))
    if todo_text:
        t_sha = hashlib.sha256(todo_text.encode("utf-8")).hexdigest()
        hasher.update(f"handoff/antigravity-todo.md:{t_sha}\n".encode("utf-8"))
    content_digest = hasher.hexdigest()

    now_local = datetime.datetime.now()
    weekday_tag = WEEKDAYS_7[now_local.weekday()]
    month_tag = now_local.strftime("%Y_%m")
    need_milestone = bool(args.milestone or state.get("lastMilestoneMonth") != month_tag)

    if not args.force and not need_milestone and state.get("lastContentSha256") == content_digest:
        print(
            json.dumps(
                {
                    "status": "SKIPPED_UNCHANGED",
                    "folderId": state.get("folderId", ""),
                    "fileCount": len(sources),
                    "contentSha256": content_digest,
                },
                indent=2,
            )
        )
        return 0

    STAGE_DIR.mkdir(parents=True, exist_ok=True)
    weekday_zip = STAGE_DIR / f"dqf_backup_{weekday_tag}.zip"
    manifest = {
        "generatedLocalDate": now_local.strftime("%Y-%m-%d"),
        "weekdaySlot": weekday_tag,
        "fileCount": len(sources) + (1 if todo_text else 0),
        "contentSha256": content_digest,
        "gitHeads": heads,
        "includesPatentDir": (REPO_ROOT / "patent").is_dir(),
        "includesTodoSnapshot": bool(todo_text),
    }

    with zipfile.ZipFile(weekday_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("BACKUP_MANIFEST.json", json.dumps(manifest, indent=2, sort_keys=True) + "\n")
        if todo_text:
            zf.writestr("handoff/antigravity-todo.md", todo_text)
        for arc_name, fpath in sources:
            zf.write(fpath, arcname=arc_name)

    to_upload: List[pathlib.Path] = [weekday_zip]
    if need_milestone:
        mile_zip = STAGE_DIR / f"dqf_milestone_{month_tag}.zip"
        shutil.copy2(weekday_zip, mile_zip)
        to_upload.append(mile_zip)

    if args.dry_run:
        print(
            json.dumps(
                {
                    "status": "DRY_RUN_BUILT",
                    "archives": [str(p) for p in to_upload],
                    "sizeBytes": weekday_zip.stat().st_size,
                    "fileCount": manifest["fileCount"],
                    "contentSha256": content_digest,
                },
                indent=2,
            )
        )
        return 0

    gdrive_bin = sync_drive_html.resolve_gdrive_bin()
    if not gdrive_bin:
        raise RuntimeError("gdrive CLI not found in PATH.")
    folder_id = ensure_private_backup_folder(gdrive_bin, args.folder_id, state)

    rc = sync_drive_html.sync_drive_files(
        paths=to_upload,
        folder_id=folder_id,
        allowed_exts={".zip"},
        cache_path=STAGE_DIR / "backup_drive_hashes.json",
        label="Private-Backup",
        require_gdrive=True,
        force=True,
    )
    if rc != 0:
        return rc

    next_state = {
        "folderId": folder_id,
        "folderName": BACKUP_FOLDER_NAME,
        "lastBackupDate": now_local.strftime("%Y-%m-%d"),
        "lastWeekdaySlot": weekday_tag,
        "lastMilestoneMonth": month_tag if need_milestone else state.get("lastMilestoneMonth", ""),
        "lastContentSha256": content_digest,
        "lastArchiveBytes": weekday_zip.stat().st_size,
    }
    save_state(next_state)
    print(json.dumps({"status": "UPLOADED", **next_state}, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
