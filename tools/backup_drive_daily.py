#!/usr/bin/env python3
r"""
backup_drive_daily.py — 3-Tier Private Rolling Backup: Google Drive + D: Mirror + Weekly USB Staging (BKP-01 / BKP-02).

Maintains a 7-slot weekday rolling archive (`dqf_backup_Mon.zip`..`Sun.zip`),
one monthly milestone (`dqf_milestone_YYYY_MM.zip`), and a weekly offline-USB
staging bundle (`DQF_WEEKLY_USB_YYYY_Wnn.zip`) across:
  Tier 1 (Cloud): Strictly owner-only Google Drive folder `DQF - Private Backups` (`1xmGD7etO5yroCtYa43zHAO2HpyGgOndB`)
  Tier 2 (Secondary Internal Disk): `D:\DQF_Backups\{rolling,milestones,usb_staging}` on Windows PC (SHA-256 readback verified)
  Tier 3 (Offline Removable USB): `--sync-usb <USB_PATH>` one-command copy + SHA-256 readback verification + 7-day Sunday reminder

Archives:
  1. `dqf-private` source tree + untracked `patent/` USPTO `.docx` & provisional specifications
  2. `dqf-research` 4-channel cartridges, volumes, lexicons & active `web/` studios
  3. Live exported text of `antigravity-todo.md` (`1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`)
  4. `BACKUP_MANIFEST.json` recording exact git commit SHAs across all local repos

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
PLAYBOOK_DOC_ID = "1RJaqZQYtGpKd0uMSnBSPIwmo_Sr___K4Nh428IMgC3U"
WEEKDAYS_7 = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
MAX_STAGED_USB_WEEKS = 4

SKIP_DIRS = {".git", ".cache", "node_modules", "__pycache__", "snapshots"}
CACHE_WHITELIST_FILES = ("OPS_LOG.md", "private_backup_state.json", "ix1_feedback_inbox.jsonl")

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


def default_local_mirror_dir() -> str:
    if sys.platform == "win32":
        d_root = pathlib.Path("D:/")
        if d_root.exists():
            return str(d_root / "DQF_Backups")
    return ""


def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        while True:
            chunk = fh.read(65536)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def copy_and_verify_sha256(src_path: pathlib.Path, dst_path: pathlib.Path) -> str:
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    expected_sha = sha256_file(src_path)
    shutil.copy2(src_path, dst_path)
    actual_sha = sha256_file(dst_path)
    if actual_sha != expected_sha:
        raise RuntimeError(
            f"SHA-256 readback mismatch copying {src_path} -> {dst_path}: expected {expected_sha}, got {actual_sha}"
        )
    receipt = dst_path.with_name(dst_path.name + ".sha256")
    receipt.write_text(f"{actual_sha}  {dst_path.name}\n", encoding="utf-8")
    return actual_sha


def prune_old_weekly_bundles(usb_stage_dir: pathlib.Path, keep_count: int = MAX_STAGED_USB_WEEKS) -> None:
    if not usb_stage_dir.is_dir():
        return
    zips = sorted(usb_stage_dir.glob("DQF_WEEKLY_USB_*.zip"))
    if len(zips) <= keep_count:
        return
    for old_zip in zips[: len(zips) - keep_count]:
        old_sha = old_zip.with_name(old_zip.name + ".sha256")
        if old_zip.is_file():
            old_zip.unlink()
        if old_sha.is_file():
            old_sha.unlink()


def compute_usb_reminder_status(state: Dict[str, Any], now_local: datetime.datetime) -> Dict[str, Any]:
    last_usb_str = str(state.get("lastExternalUsbSyncDate") or "").strip()
    age_days = 999
    if last_usb_str:
        try:
            last_dt = datetime.date.fromisoformat(last_usb_str)
            age_days = max(0, (now_local.date() - last_dt).days)
        except ValueError:
            age_days = 999
    is_sunday = WEEKDAYS_7[now_local.weekday()] == "Sun"
    due = bool(age_days >= 7 or (is_sunday and age_days >= 1))
    note = (
        "Weekly external USB sync ready: plug in offline thumb drive and run "
        "`python tools/backup_drive_daily.py --sync-usb <USB_DRIVE>:\\DQF_Backups`."
        if due
        else f"Offline external USB sync current ({age_days} days since {last_usb_str})."
    )
    return {
        "lastExternalUsbSyncDate": last_usb_str,
        "usbSyncAgeDays": age_days,
        "usbReminderDue": due,
        "usbReminderNote": note,
    }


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

    for cname in CACHE_WHITELIST_FILES:
        cpath = REPO_ROOT / ".cache" / cname
        if cpath.is_file():
            pairs.append((f"dqf-private/.cache/{cname}", cpath))
    todo_arch_dir = REPO_ROOT / ".cache" / "todo_archives"
    if todo_arch_dir.is_dir():
        for apath in sorted(todo_arch_dir.rglob("*")):
            if apath.is_file():
                arel = apath.relative_to(REPO_ROOT).as_posix()
                pairs.append((f"dqf-private/{arel}", apath))

    res_root = DEV_ROOT / "dqf-research"
    if res_root.is_dir():
        for fpath in sorted(res_root.rglob("*")):
            if not fpath.is_file():
                continue
            rel = fpath.relative_to(res_root)
            if any(part in SKIP_DIRS for part in rel.parts):
                continue
            if rel.parts[0] == "web_vault" and (len(rel.parts) < 2 or rel.parts[1] != "templates"):
                continue
            pairs.append((f"dqf-research/{rel.as_posix()}", fpath))

    return pairs


def fetch_gdoc_snapshot_best_effort(doc_id: str) -> str:
    gdocs_bin = resolve_cli("gdocs")
    proc = subprocess.run(
        [gdocs_bin, "readonly", "read", doc_id, "--comments=false"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if proc.returncode == 0 and (proc.stdout or "").strip():
        return (proc.stdout or "").strip() + "\n"
    return ""


def collect_git_heads_and_patches() -> Tuple[Dict[str, str], Dict[str, str], Dict[str, str]]:
    heads: Dict[str, str] = {}
    branches: Dict[str, str] = {}
    patches: Dict[str, str] = {}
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
            br = subprocess.run(
                ["git", "-C", str(rdir), "branch", "--show-current"],
                capture_output=True,
                text=True,
                check=False,
            )
            bname = br.stdout.strip() if br.returncode == 0 else ""
            if bname:
                branches[name] = bname
            chunks: List[str] = []
            if bname and bname not in ("main", "master"):
                br_log = subprocess.run(
                    ["git", "-C", str(rdir), "log", "--patch", "main..HEAD"],
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    check=False,
                )
                if br_log.returncode == 0 and (br_log.stdout or "").strip():
                    chunks.append(f"# Branch commits ({bname} ahead of main)\n" + br_log.stdout)
            wt_diff = subprocess.run(
                ["git", "-C", str(rdir), "diff", "HEAD"],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                check=False,
            )
            if wt_diff.returncode == 0 and (wt_diff.stdout or "").strip():
                chunks.append("# Uncommitted working-tree diff\n" + wt_diff.stdout)
            if chunks:
                patches[name] = "\n".join(chunks)
    return heads, branches, patches


def mirror_to_local_drive(
    mirror_root: pathlib.Path,
    weekday_zip: pathlib.Path,
    mile_zip: pathlib.Path | None,
    iso_week_tag: str,
    stage_usb: bool,
) -> Dict[str, str]:
    rolling_dst = mirror_root / "rolling" / weekday_zip.name
    rolling_sha = copy_and_verify_sha256(weekday_zip, rolling_dst)
    out: Dict[str, str] = {
        "localMirrorRoot": str(mirror_root),
        "localRollingZip": str(rolling_dst),
        "localRollingZipSha256": rolling_sha,
    }
    if mile_zip and mile_zip.is_file():
        mile_dst = mirror_root / "milestones" / mile_zip.name
        mile_sha = copy_and_verify_sha256(mile_zip, mile_dst)
        out["localMilestoneZip"] = str(mile_dst)
        out["localMilestoneZipSha256"] = mile_sha

    usb_dir = mirror_root / "usb_staging"
    usb_bundle = usb_dir / f"DQF_WEEKLY_USB_{iso_week_tag}.zip"
    if stage_usb or not usb_bundle.is_file():
        usb_sha = copy_and_verify_sha256(weekday_zip, usb_bundle)
        prune_old_weekly_bundles(usb_dir, MAX_STAGED_USB_WEEKS)
        out["weeklyUsbStagedZip"] = str(usb_bundle)
        out["weeklyUsbStagedSha256"] = usb_sha
    elif usb_bundle.is_file():
        out["weeklyUsbStagedZip"] = str(usb_bundle)
        out["weeklyUsbStagedSha256"] = sha256_file(usb_bundle)
    return out


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Create & sync 3-tier private backups (Drive + D: + Weekly USB).")
    parser.add_argument("--folder-id", type=str, default="", help="Explicit Google Drive backup folder ID")
    parser.add_argument(
        "--local-mirror-dir",
        type=str,
        default=default_local_mirror_dir(),
        help="Secondary local drive mirror root (defaults to D:\\DQF_Backups on Windows when D:\\ exists)",
    )
    parser.add_argument("--no-local-mirror", action="store_true", help="Disable secondary local drive mirror for this run")
    parser.add_argument("--stage-usb", action="store_true", help="Force refresh of current ISO-week USB bundle on D:")
    parser.add_argument("--sync-usb", type=str, default="", help="Copy & SHA-256-verify weekly USB bundle to external USB path")
    parser.add_argument("--force", action="store_true", help="Upload & mirror even if content SHA-256 is unchanged")
    parser.add_argument("--milestone", action="store_true", help="Also write/update monthly dqf_milestone_YYYY_MM.zip")
    parser.add_argument("--dry-run", action="store_true", help="Build local archive & mirror without calling Google Drive")
    args = parser.parse_args(argv)

    state = load_state()
    sources = collect_backup_sources()
    todo_text = fetch_gdoc_snapshot_best_effort(TODO_DOC_ID)
    playbook_text = fetch_gdoc_snapshot_best_effort(PLAYBOOK_DOC_ID)
    heads, branches, git_patches = collect_git_heads_and_patches()

    hasher = hashlib.sha256()
    for arc_name, fpath in sources:
        f_sha = hashlib.sha256(fpath.read_bytes()).hexdigest()
        hasher.update(f"{arc_name}:{f_sha}\n".encode("utf-8"))
    if todo_text:
        t_sha = hashlib.sha256(todo_text.encode("utf-8")).hexdigest()
        hasher.update(f"handoff/antigravity-todo.md:{t_sha}\n".encode("utf-8"))
    if playbook_text:
        p_sha = hashlib.sha256(playbook_text.encode("utf-8")).hexdigest()
        hasher.update(f"handoff/assistant-playbook.md:{p_sha}\n".encode("utf-8"))
    for repo_k in sorted(git_patches.keys()):
        g_sha = hashlib.sha256(git_patches[repo_k].encode("utf-8")).hexdigest()
        hasher.update(f"git_state/{repo_k}.patch:{g_sha}\n".encode("utf-8"))
    content_digest = hasher.hexdigest()

    now_local = datetime.datetime.now()
    weekday_tag = WEEKDAYS_7[now_local.weekday()]
    month_tag = now_local.strftime("%Y_%m")
    iso_cal = now_local.isocalendar()
    iso_week_tag = f"{iso_cal[0]}_W{iso_cal[1]:02d}"
    need_milestone = bool(args.milestone or state.get("lastMilestoneMonth") != month_tag)

    mirror_root: pathlib.Path | None = None
    if not args.no_local_mirror and args.local_mirror_dir.strip():
        mirror_root = pathlib.Path(args.local_mirror_dir.strip())

    need_local_init = False
    if mirror_root is not None:
        expected_rolling = mirror_root / "rolling" / f"dqf_backup_{weekday_tag}.zip"
        expected_usb = mirror_root / "usb_staging" / f"DQF_WEEKLY_USB_{iso_week_tag}.zip"
        if not expected_rolling.is_file() or (args.stage_usb or weekday_tag == "Sun" or not expected_usb.is_file()):
            need_local_init = True

    drive_unchanged = bool(
        not args.force and not need_milestone and state.get("lastContentSha256") == content_digest
    )

    if drive_unchanged and not need_local_init and not args.sync_usb:
        usb_status = compute_usb_reminder_status(state, now_local)
        print(
            json.dumps(
                {
                    "status": "SKIPPED_UNCHANGED",
                    "folderId": state.get("folderId", ""),
                    "fileCount": len(sources),
                    "contentSha256": content_digest,
                    "localMirrorRoot": str(mirror_root) if mirror_root else "",
                    **usb_status,
                },
                indent=2,
            )
        )
        return 0

    STAGE_DIR.mkdir(parents=True, exist_ok=True)
    weekday_zip = STAGE_DIR / f"dqf_backup_{weekday_tag}.zip"
    extra_doc_cnt = (1 if todo_text else 0) + (1 if playbook_text else 0) + len(git_patches)
    manifest = {
        "generatedLocalDate": now_local.strftime("%Y-%m-%d"),
        "weekdaySlot": weekday_tag,
        "isoWeek": iso_week_tag,
        "fileCount": len(sources) + extra_doc_cnt,
        "contentSha256": content_digest,
        "gitHeads": heads,
        "gitBranches": branches,
        "gitPatchRepos": sorted(git_patches.keys()),
        "includesPatentDir": (REPO_ROOT / "patent").is_dir(),
        "includesTodoSnapshot": bool(todo_text),
        "includesPlaybookSnapshot": bool(playbook_text),
    }

    with zipfile.ZipFile(weekday_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("BACKUP_MANIFEST.json", json.dumps(manifest, indent=2, sort_keys=True) + "\n")
        if todo_text:
            zf.writestr("handoff/antigravity-todo.md", todo_text)
        if playbook_text:
            zf.writestr("handoff/assistant-playbook.md", playbook_text)
        for repo_k in sorted(git_patches.keys()):
            zf.writestr(f"git_state/{repo_k}.patch", git_patches[repo_k])
        for arc_name, fpath in sources:
            zf.write(fpath, arcname=arc_name)

    mile_zip: pathlib.Path | None = None
    to_upload: List[pathlib.Path] = [weekday_zip]
    if need_milestone:
        mile_zip = STAGE_DIR / f"dqf_milestone_{month_tag}.zip"
        shutil.copy2(weekday_zip, mile_zip)
        to_upload.append(mile_zip)

    mirror_info: Dict[str, str] = {}
    if mirror_root is not None:
        mirror_info = mirror_to_local_drive(
            mirror_root=mirror_root,
            weekday_zip=weekday_zip,
            mile_zip=mile_zip,
            iso_week_tag=iso_week_tag,
            stage_usb=bool(args.stage_usb or weekday_tag == "Sun"),
        )

    usb_sync_info: Dict[str, str] = {}
    if args.sync_usb.strip():
        usb_dest_dir = pathlib.Path(args.sync_usb.strip())
        src_for_usb = (
            pathlib.Path(mirror_info["weeklyUsbStagedZip"])
            if "weeklyUsbStagedZip" in mirror_info
            else weekday_zip
        )
        usb_dst_zip = usb_dest_dir / f"DQF_WEEKLY_USB_{iso_week_tag}.zip"
        usb_sha = copy_and_verify_sha256(src_for_usb, usb_dst_zip)
        state["lastExternalUsbSyncDate"] = now_local.strftime("%Y-%m-%d")
        state["lastExternalUsbPath"] = str(usb_dst_zip)
        usb_sync_info = {
            "externalUsbZip": str(usb_dst_zip),
            "externalUsbSha256": usb_sha,
        }

    if args.dry_run:
        usb_status = compute_usb_reminder_status(state, now_local)
        print(
            json.dumps(
                {
                    "status": "DRY_RUN_BUILT",
                    "archives": [str(p) for p in to_upload],
                    "sizeBytes": weekday_zip.stat().st_size,
                    "fileCount": manifest["fileCount"],
                    "contentSha256": content_digest,
                    **mirror_info,
                    **usb_sync_info,
                    **usb_status,
                },
                indent=2,
            )
        )
        return 0

    folder_id = str(state.get("folderId") or DEFAULT_BACKUP_FOLDER_ID)
    if not drive_unchanged:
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

    next_state: Dict[str, Any] = {
        **state,
        "folderId": folder_id,
        "folderName": BACKUP_FOLDER_NAME,
        "lastBackupDate": now_local.strftime("%Y-%m-%d"),
        "lastWeekdaySlot": weekday_tag,
        "lastIsoWeek": iso_week_tag,
        "lastMilestoneMonth": month_tag if need_milestone else state.get("lastMilestoneMonth", ""),
        "lastContentSha256": content_digest,
        "lastArchiveBytes": weekday_zip.stat().st_size,
        **mirror_info,
        **usb_sync_info,
    }
    usb_status = compute_usb_reminder_status(next_state, now_local)
    next_state.update(usb_status)
    save_state(next_state)
    status_lbl = "MIRRORED_AND_UPLOADED" if not drive_unchanged else "LOCAL_MIRROR_SYNCED"
    print(json.dumps({"status": status_lbl, **next_state}, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
