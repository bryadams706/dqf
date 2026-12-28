#!/usr/bin/env python3
"""
sync_drive_html.py — Automatic PC & Mobile/Cloud Google Drive HTML Sync for DQF.

Whenever `gdrive` is available—either via the Antigravity Google Drive plugin on
Desktop Windows/macOS/Linux (`shutil.which("gdrive")`) or inside a remote/mobile
cloud session (`/opt/antigravity/bin/gdrive`)—uploads or updates `.html`
deliverables in-place inside the `DQF - Mobile HTML` Google Drive folder
(`1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`).

Uses a local SHA-256 delta manifest (`.cache/drive_sync_hashes.json`) so
`tools/build_standalone.py` automatically uploads ONLY `.html` files whose
compiled bytes actually changed (unless `--force` is passed).

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import time
from typing import Dict, Iterable, List, Set

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE_FILE = REPO_ROOT / ".cache" / "drive_sync_hashes.json"
DEFAULT_DRIVE_FOLDER_ID = "1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP"
CLOUD_GDRIVE_BIN = pathlib.Path("/opt/antigravity/bin/gdrive")
UPLOAD_ID_RE = re.compile(r"\(ID:\s*([A-Za-z0-9_-]+)\)")
RETRYABLE_TOKENS = (
    "rateLimitExceeded",
    "userRateLimitExceeded",
    "quotaExceeded",
    "backendError",
    "internalError",
    "503",
    "429",
)
MIME_BY_EXT: Dict[str, str] = {
    ".html": "text/html",
    ".htm": "text/html",
    ".md": "text/markdown",
    ".txt": "text/plain",
    ".json": "application/json",
}


def run_gdrive_with_retry(
    cmd: List[str],
    max_attempts: int = 5,
    base_sleep_sec: int = 8,
) -> subprocess.CompletedProcess[str]:
    last_proc: subprocess.CompletedProcess[str] | None = None
    for attempt in range(1, max_attempts + 1):
        proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
        last_proc = proc
        if proc.returncode == 0:
            return proc
        combined = (proc.stderr or "") + "\n" + (proc.stdout or "")
        is_retryable = any(tok in combined for tok in RETRYABLE_TOKENS)
        if not is_retryable or attempt >= max_attempts:
            return proc
        wait_sec = base_sleep_sec * attempt
        print(
            f"[DQF DRIVE SYNC] Transient Drive API rate/backend limit (attempt {attempt}/{max_attempts}); retrying in {wait_sec}s...",
            file=sys.stderr,
        )
        time.sleep(wait_sec)
    assert last_proc is not None
    return last_proc


def resolve_gdrive_bin() -> str:
    if CLOUD_GDRIVE_BIN.is_file():
        return str(CLOUD_GDRIVE_BIN)
    found = shutil.which("gdrive")
    return found or ""


def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    h.update(path.read_bytes())
    return h.hexdigest()


def load_hash_cache() -> Dict[str, str]:
    if not CACHE_FILE.is_file():
        return {}
    try:
        data = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
        if isinstance(data, dict):
            return {str(k): str(v) for k, v in data.items()}
    except Exception:
        pass
    return {}


def save_hash_cache(cache: Dict[str, str]) -> None:
    try:
        CACHE_FILE.parent.mkdir(parents=True, exist_ok=True)
        CACHE_FILE.write_text(json.dumps(cache, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    except Exception:
        pass


def list_existing_folder_files(gdrive_bin: str, folder_id: str) -> Dict[str, str]:
    proc = run_gdrive_with_retry([gdrive_bin, "readonly", "ls", folder_id, "--max", "0", "--json"])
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


def sync_drive_files(
    paths: Iterable[pathlib.Path],
    folder_id: str = "",
    allowed_exts: Set[str] | None = None,
    cache_path: pathlib.Path | None = None,
    label: str = "HTML",
    require_gdrive: bool = False,
    force: bool = False,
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
    exts = allowed_exts if allowed_exts is not None else {".html", ".htm"}
    c_file = cache_path if cache_path is not None else CACHE_FILE

    unique_by_name: Dict[str, pathlib.Path] = {}
    for p in paths:
        resolved = p.resolve()
        if resolved.is_file() and resolved.suffix.lower() in exts:
            unique_by_name[resolved.name] = resolved

    if not unique_by_name:
        return 0

    cache: Dict[str, str] = {}
    if c_file.is_file():
        try:
            raw_c = json.loads(c_file.read_text(encoding="utf-8"))
            if isinstance(raw_c, dict):
                cache = {str(k): str(v) for k, v in raw_c.items()}
        except Exception:
            cache = {}

    file_hashes: Dict[str, str] = {
        fname: sha256_file(fpath) for fname, fpath in unique_by_name.items()
    }

    if not force:
        any_changed = any(
            cache.get(f"{target_folder}/{fname}") != digest
            for fname, digest in file_hashes.items()
        )
        if not any_changed:
            print(f"[DQF DRIVE SYNC] Up-to-date ({len(unique_by_name)} {label} file(s) unchanged in {target_folder}).")
            return 0

    try:
        existing = list_existing_folder_files(gdrive_bin, target_folder)
    except Exception as exc:
        print(f"[DQF DRIVE SYNC] Warning: could not query Drive folder {target_folder}: {exc}", file=sys.stderr)
        return 1 if require_gdrive else 0

    skipped = 0
    cache_dirty = False
    for fname, fpath in sorted(unique_by_name.items()):
        cache_key = f"{target_folder}/{fname}"
        digest = file_hashes[fname]
        if not force and fname in existing and cache.get(cache_key) == digest:
            skipped += 1
            continue

        mime = MIME_BY_EXT.get(fpath.suffix.lower(), "text/plain")
        if fname in existing:
            fid = existing[fname]
            proc = run_gdrive_with_retry(
                [gdrive_bin, "mutate", "update", fid, str(fpath), "--mime-type", mime]
            )
            action = "Updated in-place"
        else:
            proc = run_gdrive_with_retry(
                [
                    gdrive_bin,
                    "mutate",
                    "upload",
                    str(fpath),
                    "--parent",
                    target_folder,
                    "--mime-type",
                    mime,
                ]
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

        cache[cache_key] = digest
        cache_dirty = True
        link = f"https://drive.google.com/file/d/{fid}/view" if fid else f"https://drive.google.com/drive/folders/{target_folder}"
        print(f"[DQF DRIVE SYNC] {action}: {fname} ({fpath.stat().st_size:,} B) -> {link}")

    if cache_dirty:
        try:
            c_file.parent.mkdir(parents=True, exist_ok=True)
            c_file.write_text(json.dumps(cache, indent=2, sort_keys=True) + "\n", encoding="utf-8")
        except Exception:
            pass
    if skipped > 0:
        print(f"[DQF DRIVE SYNC] Skipped {skipped} unchanged {label} file(s).")

    return 0


def verify_html_inline_js_syntax(paths: List[pathlib.Path]) -> int:
    """CLASS-13 Pre-Upload Guard: runs Node vm.Script syntax compilation on every executable <script> block."""
    html_paths = [str(p.resolve()) for p in paths if p.is_file() and p.suffix.lower() in {".html", ".htm"}]
    if not html_paths:
        return 0
    js_check = (
        "const fs=require('fs'),vm=require('vm');"
        "const files=process.argv.slice(1);"
        "for(const fp of files){"
        "  const h=fs.readFileSync(fp,'utf8');"
        "  const re=/<script(\\b[^>]*)>([\\s\\S]*?)<\\/script>/gi;"
        "  let m,idx=0;"
        "  while((m=re.exec(h))!==null){"
        "    const a=m[1]||'';"
        "    if(/\\btype\\s*=\\s*[\\x22\\x27](?!text\\/javascript|application\\/javascript|module)/i.test(a)) continue;"
        "    new vm.Script(m[2],{filename:fp+'#script'+idx});"
        "    idx++;"
        "  }"
        "}"
    )
    proc = subprocess.run(["node", "-e", js_check, *html_paths], capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(
            f"[DQF DRIVE SYNC ABORT] CLASS-13 JS SyntaxError inside standalone HTML; blocking Google Drive upload:\n{(proc.stderr or proc.stdout).strip()}",
            file=sys.stderr,
        )
        return 1
    return 0


def sync_html_files(
    paths: Iterable[pathlib.Path],
    folder_id: str = "",
    require_gdrive: bool = False,
    force: bool = False,
) -> int:
    path_list = list(paths)
    if verify_html_inline_js_syntax(path_list) != 0:
        return 1
    return sync_drive_files(
        paths=path_list,
        folder_id=folder_id,
        allowed_exts={".html", ".htm"},
        cache_path=CACHE_FILE,
        label="HTML",
        require_gdrive=require_gdrive,
        force=force,
    )


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync standalone DQF .html files to Google Drive (PC & mobile/cloud sessions).")
    parser.add_argument("files", nargs="*", type=pathlib.Path, help="HTML files or directories containing .html files to sync")
    parser.add_argument("--folder-id", type=str, default="", help="Override Google Drive target folder ID")
    parser.add_argument("--force", action="store_true", help="Upload all specified HTML files even if SHA-256 matches local cache")
    parser.add_argument("--require-gdrive", action="store_true", help="Fail if gdrive CLI is not available or upload fails")
    args = parser.parse_args(argv)

    targets: List[pathlib.Path] = []
    for item in args.files:
        if item.is_dir():
            targets.extend(sorted(item.glob("*.html")))
        elif item.is_file():
            targets.append(item)

    return sync_html_files(
        targets,
        folder_id=args.folder_id,
        require_gdrive=args.require_gdrive,
        force=args.force,
    )


if __name__ == "__main__":
    sys.exit(main())
