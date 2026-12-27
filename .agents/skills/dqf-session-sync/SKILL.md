---
name: dqf-session-sync
description: >-
  Execute DQF session onboarding, offboarding, Google Drive HTML & Mobile SDK delta-sync, Handoff/Ingest dirty-bit checks, 6-repo privacy-safe mirroring, atomic PR squash-merges, and 3-tier private backups. Use at session start ("good morning", "onboarding"), session close ("wrap up", "offboarding", "backup"), or when syncing repos and Google Drive folders.
---

# Session Onboarding, Offboarding, 6-Repo Sync & 3-Tier Backup (`PROC-01` / `PROC-06` / `PROC-07`)

Use `python` on Windows Desktop PC (`C:\dev\...`) and `python3` on `/opt/antigravity` Linux Mobile Cloud (activating **Mobile Safety Mode** on `/opt/antigravity`).

## Immutable Google Drive Folder & Document IDs

- **`DQF - Mobile HTML`:** `1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP` (auto-synced by `tools/build_standalone.py` & `tools/sync_drive_html.py`)
- **`DQF - Gemini Mobile SDK`:** `1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF` (10-file live SDK pack auto-synced by `tools/build_mobile_sdk.py`)
- **`DQF - Private Backups`:** `1xmGD7etO5yroCtYa43zHAO2HpyGgOndB` (strictly owner-only `bryadams706@gmail.com`)
- **`antigravity-todo.md`:** `1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`
- **`Handoff.Review`:** `11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`
- **`Ingest - Needs Full Review`:** `1yfzKtzowFqctaY0o3R9XQz_2tY763Gra` (preserve untagged personal photos/files in place and ask before routing)
- **`Archive - Delete Only With Permission`:** `1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp`
- **`assistant-playbook.md`:** `1RJaqZQYtGpKd0uMSnBSPIwmo_Sr___K4Nh428IMgC3U` (`ORB-03`: always read Section 6 first before updating so logged observations are preserved)

## 1. Onboarding Sequence (`~3 s`)

1. Read top of [HANDOFF.md](../../HANDOFF.md) (`Open Pull Requests` + latest `Session Log`) and [ACTION_NEEDED.md](../../docs/ACTION_NEEDED.md).
2. Check all 6 sibling checkouts (`dqf-private`, `dqf-public`/`dqf`, `dqf-research`, `dqf-labs`, `dqf-chess`, `nourish-and-move`):
   `python tools/sync_repos.py --status --fetch` (and `git pull --ff-only` on clean `main` repos with `behind > 0`).
3. Check `antigravity-todo.md`, `Ingest/` diff, emailed `[DQF-IX1-FEEDBACK]` listener ratings (auto-harvested from Gmail into `Ingest/` via `tools/harvest_ix1_feedback.py`), archive candidates & local backup freshness:
   `python tools/check_handoff_dirty.py` (inspect `addedItems` / `modifiedItems` via `gdocs readonly read <ID> --comments=false` and any `ix1EmailFeedback.newVotes > 0` batches in `.cache/ix1_feedback_inbox.jsonl` rather than re-reading unchanged docs, and note `localBackup.staleOver24h` / `sundayUsbReminder`).
4. Preflight target cartridges/apps (`< 185 ms`, includes live `[PG1 UI]` conversion readiness on `app.*`):
   `node tools/preflight_context.js <brickOrAppId>` (and `node tools/diagnose_fault.js --ui-format <app>` when reviewing tab layouts).

## 2. Offboarding & Release Sequence (`~45–75 s`)

1. **Verification Gate:** Run `python tests/run_bench.py --fast --with-ui` (upgrade to `--full --with-ui` if `wire_ecc.js`, `nafrho.js`, `l02_tape.js`, `zint_wasm.js`, or `prime_kernel.js` changed, or on end-of-day handoff).
2. **Drive HTML & Mobile SDK Sync:** Run `python tools/build_standalone.py` (never leave changed `.html` files behind `--no-drive-sync`). For standalone edits outside `build_standalone.py`, run `python tools/sync_drive_html.py <path.html>`.
3. **Ops Log, Handoff, 3-Bucket Ingest Archive & Dirty-Bit Commit:**
   - Flush buffered milestones (`python tools/flush_ops_log.py --flush`) and update [HANDOFF.md](../../HANDOFF.md).
   - Keep `Handoff.Review` strictly for standing living docs (`antigravity-todo.md`, `assistant-playbook.md`, active `DQF_Provisional_*` patent drafts); as part of the standard harvest/ship flow (`ING-03`), automatically rename shipped specs, exports, and harvested `packs/` or audio specimens (`gdrive mutate rename <ID> "YYYY-MM-DD_PassNN_<topic>"` so generic titles never collide) and move them into `Archive - Delete Only With Permission` (`gdrive mutate mv <ID> 1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp` or its `Audio_Specimens_YYYY_MM` / `Specs_YYYY_MM` subfolder), preserving untagged personal photos/files until asked.
   - Commit the clean post-archive snapshot (`python tools/check_handoff_dirty.py --commit`).
4. **Boundary-Safe 6-Repo Mirror & Atomic PR Squash-Merge:**
   - Run `python tools/sync_repos.py --apply` (enforces hard privacy block on `patent/` and private `dqf_molecular_workbench.html` / `dqf_spin_bond_scope.html`, and preserves `dqf-labs` shortlink redirectors).
   - Commit on the scoped feature branch, push, `gh pr create --base main`, `gh pr merge --squash --delete-branch`, `git fetch origin`, and `git pull --ff-only` across touched repos, then confirm clean `main` via `python tools/sync_repos.py --status --fetch`.
5. **End-of-Day 3-Tier Private Backup (`BKP-02`):** When wrapping up for the day, run `python tools/backup_drive_daily.py` (owner-only Drive + `D:\DQF_Backups\{rolling,milestones,usb_staging}`; remind user on Sundays when `usbReminderDue == true`).
