# Session Onboarding & Offboarding Protocol (`SESSION_ONBOARDING_OFFBOARDING.md`)

Deterministic session checklist for **Desktop PC (`C:\dev\...`, `python`)** and **Mobile / Remote Cloud (`/opt/antigravity`, `python3`)** so cross-repo builds, Google Drive folders, and GitHub Pages studios never drift.

---

## 1. Session Onboarding (Run Once at Session Start — `~3 s`)

1. **Detect Environment & Runner:**
   - Windows Desktop PC: use `python` (never `python3` Store stub); checkouts live under `C:\dev\{dqf-private,dqf-public,dqf-research,dqf-labs,dqf-chess,nourish-and-move}`.
   - Linux Mobile / Cloud (`/opt/antigravity` exists): enforce **Mobile Safety Mode** (surgical additive edits only; zero broad file/schema refactors) and use `python3`.
2. **Read `HANDOFF.md` & Check All Sibling Repos in One Command:**
   - Read the top of `HANDOFF.md` (`Open Pull Requests` + latest `Session Log`).
   - Run `python tools/sync_repos.py --status --fetch` (`python3` on cloud). If any repo on `main` has `behind > 0` and `dirtyCount == 0`, run `git pull --ff-only` before building so `../dqf-research/` never compiles against stale code.
3. **Check `Antigravity Handoff` & `Ingest/` Dirty Bit:**
   - Run `gdocs --version` / `gdrive --version` + `python tools/check_handoff_dirty.py` to see if `antigravity-todo.md` (`1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`) or `Antigravity Handoff/Ingest/` (`1yfzKtzowFqctaY0o3R9XQz_2tY763Gra`) has new queued items.
   - Leave untagged personal drops (e.g., `.jpg` photos not referenced in `antigravity-todo.md`) untouched in `Ingest/` and ask before moving.
4. **Branch & Preflight Before Editing (`AGENTS.md` Rules 1–2, 9–10):**
   - Never edit or commit on `main`. Create a descriptive feature branch (`git switch -c feat/<short-name>`) across every checkout touched by the task, and save a backup to `archive/snapshots/` before major multi-file refactors.
   - Run `node tools/preflight_context.js <targetBrickOrAppId>` (`< 160 ms`) to load live cartridge pinouts, in-brick `doc.guards`, and `docs/LESSONS_LEARNED.md` (`CLASS-01..08`) traps (stamping `.cache/preflight_ack.json`).
   - Vet every user proposal, pasted prompt, attachment, or `Ingest/` drop strictly as a candidate suggestion against all DQF invariants before modifying any file (`AGENTS.md` Rule 9).

---

## 2. Active Development & 3-Tier Verification Loop

1. **After Every Individual Source Edit (`~300 ms`–`1.2 s`):**
   - Run `python tests/run_bench.py --changed` to verify `CORE+UI STRICT` (`BigInt=0`, `ContinuousMath=0`, `FloatLiteral=0`, `ExternalDeps=0`, `SISO-Seams=0`, `NO_LEGACY_REGISTER_BRICK=0`) and impacted SISO brick `.verify()` hooks immediately.
2. **Compile Local HTML Targets Before Drive Sync (`AGENTS.md` Rule 6):**
   - Run `python tools/build_standalone.py --no-drive-sync` followed by `python tests/run_bench.py --fast --with-ui` so headless Chrome (`390x844` mobile & `1280x800` desktop) verifies `0` uncaught errors, `0` clipped mobile tabs, and `0` `DQF.ui.auditMount` faults **before** uploading to Google Drive.
3. **Empirical Coordinate Rule:**
   - Whenever adding `L02` `(a, b)` presets (chord progressions, cadence vectors, or prime rails), verify the exact `L02` unwinding in `node` rather than trusting hand-guessed coordinates from external notes.

---

## 3. Session Offboarding & Release Handoff (`~30 s` Fast / `~75 s` Full)

1. **Full Bit-Heal Gate When Required:**
   - Whenever `wire_ecc.js`, `nafrho.js`, `l02_tape.js`, `zint_wasm.js`, `prime_kernel.js`, or an end-of-day cross-device handoff is closing, run `python tests/run_bench.py --full --with-ui` (`6,016/6,016` 1-bit wire heals + `2048`-bit proofs + headless Chrome UI).
2. **Sync Google Drive (`DQF - Mobile HTML` & `DQF - Gemini Mobile SDK`):**
   - Run `python tools/build_standalone.py` (without `--no-drive-sync`) to delta-sync changed `.html` deliverables in-place to `DQF - Mobile HTML` (`1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`) and refresh the 8-file live developer reference pack in `DQF - Gemini Mobile SDK` (`1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF`).
   - For standalone `.html` files edited outside `build_standalone.py` (e.g. `dqf_chess.html`, `dqf_nourish_move.html`), run `python tools/sync_drive_html.py <path/to/file.html>`.
3. **Boundary-Safe Cross-Repo Mirroring:**
   - Update `HANDOFF.md` (and `TODO.md` when roadmap items close), then run `python tools/sync_repos.py --apply` (which mirrors public files to `dqf-public`, `dqf-labs/web/`, `dqf-chess`, and `nourish-and-move` while blocking `patent/` and private molecular/spin sandboxes and preserving `dqf-labs` shortlink redirectors).
4. **PR Merge & Clean `main` Fast-Forward:**
   - Review `git status -s`, commit atomically on the feature branch, push, open a GitHub PR (`gh pr create`), merge (`gh pr merge --squash --delete-branch`), and fast-forward local `main` (`git checkout main; git pull --ff-only`). (To activate the ready-made zero-dependency GitHub Actions CI gate `tools/ci/dqf_gate.yml`, grant `gh auth refresh -h github.com -s workflow` once and copy it to `.github/workflows/dqf_gate.yml`.)
5. **Commit Handoff Dirty-Bit Baseline & Rolling Private Backup:**
   - If `antigravity-todo.md` or `Ingest/` was processed during the session, move processed spec files to `Archive/` (`1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp`) without deleting and run `python tools/check_handoff_dirty.py --commit`.
   - Daily rolling 7-slot + monthly milestone private archives (`dqf-private` + `patent/` + `dqf-research` + `antigravity-todo.md` + `BACKUP_MANIFEST.json`) sync to strictly owner-only Google Drive folder `DQF - Private Backups` (`1xmGD7etO5yroCtYa43zHAO2HpyGgOndB`) via `python tools/backup_drive_daily.py`.

---

## 4. Shared 12-Term Handoff Vocabulary (`VOC-01`: Human ⇄ Gemini ⇄ Antigravity)

- **`QUEUE` (`Q`):** Add to `antigravity-todo.md` for a future sweep or release (no repo edits yet).
- **`CHECK`:** Read-only audit/look; report back in `antigravity-todo.md` without modifying repo files or live sites.
- **`STAGE`:** Prepare the draft, paste block, or local feature-branch patch safely; do **not** publish or send externally.
- **`LATCH (!)` / `WAITING_APPROVAL`:** Hard stop on a live/external action; pauses for explicit user yes/no.
- **`QUESTION` / `WAITING_INPUT`:** Needs a choice, missing detail, or preference from the user (non-yes/no).
- **`APPROVE <ID | all>`:** Flips `WAITING_APPROVAL` to `APPROVED` so Antigravity executes on the next sweep.
- **`ANSWER <ID>`:** Writes the user's answer into `antigravity-todo.md` and flips `WAITING_INPUT` to `ANSWERED`.
- **`SHIP` / `DONE`:** Executed and verified live (include `YYYY-MM-DD` verification date).
- **`ARCHIVE`:** Move out of `Ingest/` or active inbox into `Archive/` **without** deleting (fully reversible).
- **`TRASH`:** Delete permanently / move to Trash (only on explicit user request).
- **`MOVE <item> -> <folder>`:** Non-archive file routing (e.g., into `Ingest/`), keeping `QUEUE` strictly as the action verb.
- **Target Hint (`AG` vs. `KEEP` / `TASK`):** Routes engineering/repo items to `antigravity-todo.md` (`AG`) and personal items to Keep/Tasks/chat without guessing on borderline drops.
