#!/usr/bin/env python3
"""
sync_repos.py — Cross-Repo Onboarding Status & Boundary-Safe Public/Private Mirroring.

Maintains deterministic synchronization and strict privacy boundaries across all
local DQF sibling checkouts:
  1. `dqf-private` -> `dqf-public` (`bryadams706/dqf`): mirrors `src/`, `packs/`, `rtl/`,
     `tools/`, `tests/`, `docs/`, `lexicons/`, `web/an01..an03*.html`,
     `web/dqf_core.js`, `index.html`, `README.md`, `AGENTS.md`, `GEMINI.md`,
     `HANDOFF.md`, `TODO.md`, and `.github/workflows/` — while HARD-BLOCKING
     private directories (`patent/`, `archive/`, `research_private/`, `.cache/`).
  2. `dqf-research/web/` -> `dqf-labs/web/`: mirrors ONLY the 7 public-safe
     interactive studios (`dqf_music_lab.html`, `dqf_deck.html`, `dqf_chess.html`,
     `rosetta_solver.html`, `dqf_ui_playground.html`, `dqf_orbital_planner.html`,
     `dqf_kinematic_trainer.html`) — HARD-BLOCKING private
     `dqf_molecular_workbench.html` & `dqf_spin_bond_scope.html` and NEVER
     overwriting `dqf-labs/{deck,music,rosetta,ui,planner,trainer}/index.html`
     shortlink redirectors.
  3. Dedicated standalone GitHub Pages PWAs:
     - `dqf-research/web/dqf_chess.html` -> `dqf-chess/index.html`
     - `dqf-research/web/dqf_nourish_move.html` -> `nourish-and-move/index.html`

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
from typing import Dict, List, Tuple

PRIVATE_ROOT = pathlib.Path(__file__).resolve().parent.parent
DEV_ROOT = PRIVATE_ROOT.parent

PUBLIC_BLOCKED_TOP = {"patent", "archive", "research_private", ".cache", ".git", "node_modules"}
PUBLIC_MIRROR_DIRS = ("src", "packs", "rtl", "tools", "tests", "docs", "lexicons", "python", ".agents")
PUBLIC_MIRROR_FILES = (
    "index.html",
    "README.md",
    "AGENTS.md",
    "GEMINI.md",
    "CLAUDE.md",
    "HANDOFF.md",
    "TODO.md",
    "web/dqf_core.js",
    "web/an01_z2_dsp_datapath.html",
    "web/an02_z2_rollback_physics.html",
    "web/an03_z2_special_form_primes.html",
)

LABS_ALLOWED_WEB_HTML = (
    "dqf_music_lab.html",
    "dqf_deck.html",
    "dqf_chess.html",
    "rosetta_solver.html",
    "dqf_ui_playground.html",
    "dqf_orbital_planner.html",
    "dqf_kinematic_trainer.html",
)
LABS_BLOCKED_HTML = {"dqf_molecular_workbench.html", "dqf_spin_bond_scope.html"}

FAMILY_HASH_CACHE = PRIVATE_ROOT / ".cache" / "family_release_hashes.json"
TODO_DOC_ID = "1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg"
FAMILY_APPS: Tuple[Dict[str, str], ...] = (
    {
        "slug": "NOURISH",
        "title": "Nourish & Move",
        "repo": "nourish-and-move",
        "file": "index.html",
        "liveUrl": "https://bryadams706.github.io/nourish-and-move/",
    },
    {
        "slug": "CHESS",
        "title": "DQF Chess",
        "repo": "dqf-chess",
        "file": "index.html",
        "liveUrl": "https://bryadams706.github.io/dqf-chess/",
    },
)


def sha256_bytes(path: pathlib.Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def find_public_root() -> pathlib.Path | None:
    for name in ("dqf-public", "dqf"):
        cand = DEV_ROOT / name
        if (cand / ".git").exists():
            return cand
    return None


def discover_all_repos() -> List[Tuple[str, pathlib.Path]]:
    out: List[Tuple[str, pathlib.Path]] = []
    candidates = [
        ("dqf-private", PRIVATE_ROOT),
        ("dqf-public", find_public_root() or (DEV_ROOT / "dqf-public")),
        ("dqf-research", DEV_ROOT / "dqf-research"),
        ("dqf-labs", DEV_ROOT / "dqf-labs"),
        ("dqf-chess", DEV_ROOT / "dqf-chess"),
        ("nourish-and-move", DEV_ROOT / "nourish-and-move"),
    ]
    for label, path in candidates:
        if path.is_dir() and (path / ".git").exists():
            out.append((label, path))
    return out


def inspect_repo_git_status(repo_dir: pathlib.Path, do_fetch: bool) -> Dict[str, object]:
    if do_fetch:
        subprocess.run(["git", "-C", str(repo_dir), "fetch", "--quiet"], check=False)
    br = subprocess.run(
        ["git", "-C", str(repo_dir), "branch", "--show-current"],
        capture_output=True,
        text=True,
        check=False,
    ).stdout.strip()
    st_lines = [
        ln for ln in subprocess.run(
            ["git", "-C", str(repo_dir), "status", "--porcelain"],
            capture_output=True,
            text=True,
            check=False,
        ).stdout.splitlines() if ln.strip()
    ]
    ab = subprocess.run(
        ["git", "-C", str(repo_dir), "rev-list", "--left-right", "--count", "HEAD...@{upstream}"],
        capture_output=True,
        text=True,
        check=False,
    )
    ahead, behind = 0, 0
    if ab.returncode == 0 and ab.stdout.strip():
        parts = ab.stdout.strip().split()
        if len(parts) == 2:
            ahead, behind = int(parts[0]), int(parts[1])
    return {
        "path": str(repo_dir),
        "branch": br,
        "dirtyCount": len(st_lines),
        "dirtyFiles": st_lines[:12],
        "ahead": ahead,
        "behind": behind,
    }


def copy_if_different(src: pathlib.Path, dst: pathlib.Path, dry_run: bool) -> bool:
    if not src.is_file():
        return False
    if dst.is_file() and sha256_bytes(src) == sha256_bytes(dst):
        return False
    if not dry_run:
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    return True


def sync_all_boundaries(dry_run: bool = False) -> List[str]:
    copied: List[str] = []
    pub_root = find_public_root()
    if pub_root is not None:
        for d_name in PUBLIC_MIRROR_DIRS:
            if d_name in PUBLIC_BLOCKED_TOP:
                continue
            src_dir = PRIVATE_ROOT / d_name
            if not src_dir.is_dir():
                continue
            for src_file in sorted(src_dir.rglob("*")):
                if not src_file.is_file():
                    continue
                rel = src_file.relative_to(PRIVATE_ROOT)
                if rel.parts[0] in PUBLIC_BLOCKED_TOP or "__pycache__" in rel.parts:
                    continue
                dst_file = pub_root / rel
                if copy_if_different(src_file, dst_file, dry_run):
                    copied.append(f"dqf-public/{rel.as_posix()}")
            dst_dir = pub_root / d_name
            if dst_dir.is_dir():
                for dst_file in sorted(dst_dir.rglob("*")):
                    if not dst_file.is_file() or "__pycache__" in dst_file.parts:
                        continue
                    rel_dst = dst_file.relative_to(pub_root)
                    if rel_dst.parts[0] in PUBLIC_BLOCKED_TOP:
                        continue
                    if not (PRIVATE_ROOT / rel_dst).is_file():
                        if not dry_run:
                            dst_file.unlink()
                        copied.append(f"dqf-public/{rel_dst.as_posix()} (pruned)")
        for rel_str in PUBLIC_MIRROR_FILES:
            rel_p = pathlib.Path(rel_str)
            if rel_p.parts[0] in PUBLIC_BLOCKED_TOP:
                continue
            if copy_if_different(PRIVATE_ROOT / rel_p, pub_root / rel_p, dry_run):
                copied.append(f"dqf-public/{rel_p.as_posix()}")

    res_root = DEV_ROOT / "dqf-research"
    agents_src = PRIVATE_ROOT / ".agents"
    if res_root.is_dir() and (res_root / ".git").exists():
        if copy_if_different(PRIVATE_ROOT / "HANDOFF.md", res_root / "HANDOFF.md", dry_run):
            copied.append("dqf-research/HANDOFF.md")
        if agents_src.is_dir():
            for src_file in sorted(agents_src.rglob("*")):
                if not src_file.is_file() or "__pycache__" in src_file.parts:
                    continue
                rel_ag = src_file.relative_to(PRIVATE_ROOT)
                if copy_if_different(src_file, res_root / rel_ag, dry_run):
                    copied.append(f"dqf-research/{rel_ag.as_posix()}")

    res_web = DEV_ROOT / "dqf-research" / "web"
    labs_web = DEV_ROOT / "dqf-labs" / "web"
    if res_web.is_dir() and labs_web.is_dir():
        for html_name in LABS_ALLOWED_WEB_HTML:
            if html_name in LABS_BLOCKED_HTML:
                raise RuntimeError(f"Privacy boundary violation: {html_name} is blocked from public dqf-labs!")
            if copy_if_different(res_web / html_name, labs_web / html_name, dry_run):
                copied.append(f"dqf-labs/web/{html_name}")

    chess_repo = DEV_ROOT / "dqf-chess"
    if res_web.is_dir() and (chess_repo / ".git").exists():
        if copy_if_different(res_web / "dqf_chess.html", chess_repo / "index.html", dry_run):
            copied.append("dqf-chess/index.html")

    nourish_repo = DEV_ROOT / "nourish-and-move"
    if res_web.is_dir() and (nourish_repo / ".git").exists():
        if copy_if_different(res_web / "dqf_nourish_move.html", nourish_repo / "index.html", dry_run):
            copied.append("nourish-and-move/index.html")

    return copied


def load_family_hashes() -> Dict[str, str]:
    if not FAMILY_HASH_CACHE.is_file():
        return {}
    try:
        raw = json.loads(FAMILY_HASH_CACHE.read_text(encoding="utf-8"))
        return raw if isinstance(raw, dict) else {}
    except Exception:
        return {}


def save_family_hashes(data: Dict[str, str]) -> None:
    FAMILY_HASH_CACHE.parent.mkdir(parents=True, exist_ok=True)
    FAMILY_HASH_CACHE.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def log_family_app_releases(release_note: str = "", dry_run: bool = False) -> List[str]:
    prev = load_family_hashes()
    next_hashes = dict(prev)
    pending_bullets: List[str] = []
    logged_labels: List[str] = []
    today = datetime.datetime.now().strftime("%Y-%m-%d")
    stamp = today.replace("-", "")

    for spec in FAMILY_APPS:
        repo_dir = DEV_ROOT / spec["repo"]
        target_f = repo_dir / spec["file"]
        if not target_f.is_file():
            continue
        cur_sha = sha256_bytes(target_f)
        if prev.get(spec["repo"]) == cur_sha:
            continue
        head_proc = subprocess.run(
            ["git", "-C", str(repo_dir), "rev-parse", "--short", "HEAD"],
            capture_output=True,
            text=True,
            check=False,
        )
        sha7 = head_proc.stdout.strip() if head_proc.returncode == 0 and head_proc.stdout.strip() else cur_sha[:7]
        note_part = f" ({release_note.strip()})" if release_note.strip() else ""
        tag_id = f"FAM-REL-{stamp}-{spec['slug']}"
        bullet = (
            f"- ☐ **`[{tag_id} | READY_TO_NOTIFY]`** — **{spec['title']} updated**{note_part} "
            f"— Fresh live link for family email: {spec['liveUrl']} (Commit `{sha7}`, `{today}`)."
        )
        pending_bullets.append(bullet)
        logged_labels.append(f"{spec['title']} -> {tag_id}")
        next_hashes[spec["repo"]] = cur_sha

    if not pending_bullets:
        return []
    if dry_run:
        return logged_labels

    gdocs_bin = shutil.which("gdocs") or "gdocs"
    read_p = subprocess.run(
        [gdocs_bin, "readonly", "read", TODO_DOC_ID],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    has_heading = read_p.returncode == 0 and "Family App Release Feed" in (read_p.stdout or "")
    prefix = "" if has_heading else "\n## Family App Release Feed (For Gemini Email Check-In)\n\n"
    payload = prefix + "\n".join(pending_bullets) + "\n"
    app_p = subprocess.run(
        [gdocs_bin, "mutate", "append", TODO_DOC_ID, payload],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if app_p.returncode != 0:
        raise RuntimeError(f"Failed to append FAM-01 release feed to antigravity-todo.md: {(app_p.stderr or app_p.stdout).strip()}")
    save_family_hashes(next_hashes)
    return logged_labels


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check onboarding git status or boundary-sync DQF sibling repos.")
    parser.add_argument("--status", action="store_true", help="Report active branch, dirty count, and upstream delta across all sibling repos")
    parser.add_argument("--fetch", action="store_true", help="Run git fetch before reporting --status")
    parser.add_argument("--dry-run", action="store_true", help="List files that would be mirrored across public/Pages repos without writing")
    parser.add_argument("--apply", action="store_true", help="Mirror public-safe files across dqf-public, dqf-labs, dqf-chess, and nourish-and-move")
    parser.add_argument("--log-family-releases", action="store_true", help="Append READY_TO_NOTIFY entries to antigravity-todo.md for updated family apps (FAM-01)")
    parser.add_argument("--release-note", type=str, default="", help="Plain-English summary attached to logged family app updates")
    args = parser.parse_args(argv)

    if args.status or (not args.dry_run and not args.apply and not args.log_family_releases):
        report = {}
        for label, rdir in discover_all_repos():
            report[label] = inspect_repo_git_status(rdir, do_fetch=args.fetch)
        print(json.dumps(report, indent=2))
        if not args.dry_run and not args.apply and not args.log_family_releases:
            return 0

    if args.dry_run or args.apply:
        changed = sync_all_boundaries(dry_run=args.dry_run)
        mode = "DRY-RUN" if args.dry_run else "SYNCED"
        print(f"[DQF REPO SYNC {mode}] {len(changed)} file(s) {'would update' if args.dry_run else 'updated'}.")
        for item in changed:
            print(f"  - {item}")

    if args.log_family_releases:
        logged = log_family_app_releases(release_note=args.release_note, dry_run=args.dry_run)
        print(f"[DQF FAMILY RELEASE FEED] {len(logged)} family app update(s) {'would log' if args.dry_run else 'logged'}.")
        for entry in logged:
            print(f"  - {entry}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
