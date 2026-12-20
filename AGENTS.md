---
trigger: always_on
description: "Git feature-branch protection, mobile zero-refactor safety mode, HANDOFF.md sync, and autonomous unblocking rules."
---

# Git Branching & Sync Rules

1. **Protect default branches:** Before editing files or committing, check the active branch (`git branch --show-current`). Do not commit or push directly to `main`, `master`, or `production`.
2. **Create a scoped feature branch:** If currently on a default branch, pull the latest upstream changes (`git pull --ff-only`) and switch to a new descriptive branch (`git switch -c <type>/<short-description>` using prefixes like `feat/`, `fix/`, `refactor/`, or `chore/`).
3. **Make atomic checkpoint commits:** Stage only files related to the current task and write concise, present-tense commit messages so individual steps remain easy to review or revert.
4. **Avoid destructive Git commands:** Before pushing, check `git status` and review diffs. Do not run `git push --force` or `git reset --hard` without explicit confirmation, and push to the feature branch for a Pull Request rather than merging directly into `main`.
5. **Cross-device & 3-repo sibling sync:** At session start, read `HANDOFF.md` for recent mobile/PC changes and open PRs, then verify all three sibling checkouts—on PC (`C:\dev\dqf-private`, `C:\dev\dqf-public`, `C:\dev\dqf-research`) or cloud (`dqf-private`, `dqf`, `dqf-research`)—by running `git fetch` and `git pull --ff-only` on clean `main` branches (plus `gh pr list` if ahead/behind) so cross-repo builds (`../dqf-research/`) never read stale state. Update `HANDOFF.md` before pushing a cross-device handoff checkpoint.
6. **Mandatory `DQF - Mobile HTML` & `DQF - Gemini Mobile SDK` Google Drive sync (Desktop PC & Mobile Cloud) & Python invocation:** Use `python` on Windows PC (where `python3` hits the Microsoft Store stub) and `python3` in Linux remote/mobile cloud sessions (`/opt/antigravity`). **Always upload every rebuilt or modified `.html` file to the `DQF - Mobile HTML` Google Drive folder (`1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`) on BOTH Desktop PC and Mobile Cloud so mobile testing is immediately ready:** `tools/build_standalone.py` automatically delta-syncs changed `.html` outputs in-place via `tools/sync_drive_html.py` (using `.cache/drive_sync_hashes.json` so untouched `.html` files skip in `0 ms`—never finish a task leaving rebuilt `.html` files unsynced behind `--no-drive-sync`) and refreshes the live 7-file developer reference pack in `DQF - Gemini Mobile SDK` (`1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF`) via `tools/build_mobile_sdk.py`; whenever creating or editing a standalone `.html` file directly without `build_standalone.py`, always run `python tools/sync_drive_html.py <path/to/file.html>` (`python3` on Linux cloud).

## Mobile / Remote Cloud Safety Mode (Zero Refactor / Zero Rework)

- **Auto-detect mobile/remote cloud sessions:** Whenever `/opt/antigravity` exists in the environment (or the user mentions working from mobile/phone), enforce **Mobile Safety Mode**.
- **No unsolicited refactoring or rework:** Do **not** perform broad structural refactors, file splits/renames, directory reorganizations, or breaking schema/API/wire-format changes while on mobile. Log structural refactors in `TODO.md` / `HANDOFF.md` for desktop PC execution unless the user explicitly asks to proceed after reviewing the blast radius.
- **Additive, surgical, 3-tier test-gated edits:** Restrict mobile changes to scoped feature branches, additive modules/data packs/tests/docs, and surgical bug fixes. Use the 3-tier SISO bench (`python` on Windows, `python3` on Linux cloud): `tests/run_bench.py --changed` (`~300 ms`) after individual edits, `tests/run_bench.py --fast --with-ui` (`~1.5 s`) before commits, and `tests/run_bench.py --full` when offboarding a PR or modifying core wire/ECC/limb bricks so no broken build, dead DOM ID, or mobile `390x844` layout regression is ever pushed or synced to Google Drive.

## Autonomy & Unblocking

- Treat routine, reversible prerequisites as part of the task, not blockers. If a directory is missing, create it; if a file path, port, or schema isn't provided, search the workspace and config files to find it; if dev tooling or build artifacts are missing, install or build them using the project's existing tooling (strictly respecting `GEMINI.md` `ExternalDeps == 0`—never introduce runtime `npm` packages or external CDN/font links into `src/` or `web/*.html`).
- Exhaust local discovery (repo search, config files, logs, CLI `--help`) before stating that information is unavailable.
- Only stop to ask when blocked by missing credentials/secrets, destructive or irreversible actions (data deletion, production changes, force-pushes), or genuine product/architectural ambiguity with multiple conflicting approaches.
- When genuinely blocked, state what you already checked or attempted and propose a concrete default next step.
