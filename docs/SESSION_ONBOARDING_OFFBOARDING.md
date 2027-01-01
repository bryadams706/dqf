# Session Onboarding & Offboarding Protocol (`SESSION_ONBOARDING_OFFBOARDING.md`)

Deterministic, affirmatively phrased session checklist for **Desktop PC (`C:\dev\...`, `python`)** and **Mobile / Remote Cloud (`/opt/antigravity`, `python3`)** keeping cross-repo builds, Google Drive folders, 3-tier backups, and GitHub Pages studios synchronized.

Canonical Process Reference: [DQF_CARTRIDGE_STANDARD_AND_PROCESS_INDEX.md](DQF_CARTRIDGE_STANDARD_AND_PROCESS_INDEX.md) (`PROC-01..PROC-07`).

---

## 1. Session Onboarding (Run Once at Session Start — `~3 s`, `PROC-01`)

1. **ONB-1 — Detect Environment & Python Runner:**
   - On Windows Desktop PC: invoke `python` across `C:\dev\{dqf-private,dqf-public,dqf-research,dqf-labs,dqf-chess,nourish-and-move}`.
   - On Linux Mobile / Cloud (`/opt/antigravity` present): activate **Mobile Safety Mode** (scoped additive bricks, data packs, tests, docs, and surgical fixes) and invoke `python3`.
2. **ONB-2 — Read `HANDOFF.md` & Fast-Forward Clean Sibling Repos:**
   - Read the top of `HANDOFF.md` (`Open Pull Requests` + latest `Session Log`) and `docs/ACTION_NEEDED.md`.
   - Run `python tools/sync_repos.py --status --fetch` (`python3` on cloud). Fast-forward any clean `main` checkout with `behind > 0` via `git pull --ff-only` so cross-repo builds compile against latest upstream commits.
3. **ONB-3 — Check `Handoff.Review` & `Ingest - Needs Full Review` Dirty Bit + Backup Freshness:**
   - Run `gdocs --version` / `gdrive --version` + `python tools/check_handoff_dirty.py` to inspect `antigravity-todo.md` (`1OIMwSJONV6F2LoWAf25h6unkwQ4bem1y3A0j8u8RcPg`), `Handoff.Review` (`11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`), and `Ingest - Needs Full Review` (`1yfzKtzowFqctaY0o3R9XQz_2tY763Gra`) by immutable Drive ID.
   - Read only the exact `addedItems` / `modifiedItems` reported by `check_handoff_dirty.py` (minimizing Drive API burst quota calls), check `localBackup.staleOver24h` / `sundayUsbReminder`, and review `archiveCandidates` for post-merge cleanup.
   - Before updating `assistant-playbook.md` (`1RJaqZQYtGpKd0uMSnBSPIwmo_Sr___K4Nh428IMgC3U`), read Section 6 (`Operational Observations & Preferences`) first so every recorded observation is preserved and every new entry uses affirmative phrasing (`ORB-03`).
   - Preserve untagged personal files in `Ingest - Needs Full Review` in place and ask before routing them.
4. **ONB-4 — Feature Branch, Preflight Context, `PG1` UI Readiness & Cartridge Extraction Scan (`ARC-02` / `PROC-02` / `UI-03`):**
   - Create a scoped feature branch (`git switch -c feat/<short-name>`) across each repository touched by the task, saving a snapshot to `archive/snapshots/` ahead of multi-file structural updates.
   - Run `node tools/preflight_context.js <targetBrickOrAppId>` (`< 185 ms`, adding `--rosetta <Lxx|Sxx|keyword>` for new design) to load live `DQF.describe()` pinouts, `Rosetta.txt` equations, in-brick `doc.guards`, per-app `[PG1 UI]` conversion readiness (`node tools/diagnose_fault.js --ui-format <app>` for full per-tab detail), and `docs/LESSONS_LEARNED.md` (`CLASS-01..64`) + `.agents/rules/{siso-bricks,studio-ui}.md` layer guards.
   - Check whether the requested feature qualifies for a standalone SISO cartridge (`ARC-02`: reusable across `>= 2` apps or `>= 400` lines of cohesive domain QSP/logic) and vet every candidate snippet or `Ingest - Needs Full Review` drop into 100% pure-integer DQF primitives (`PROC-03`).

---

## 2. Active Development & 3-Tier Verification Loop (`PROC-04` / `PROC-05`)

1. **DEV-1 — Isolated Cartridge Probe & Incremental Edit Check (`~20 ms`–`1.2 s`):**
   - Probe new or modified SISO bricks in isolation via `node tools/probe_brick.js <brickId>` (`< 20 ms`), then run `python tests/run_bench.py --changed` to confirm `CORE+UI STRICT` (`BigInt=0`, `ContinuousMath=0`, `FloatLiteral=0`, `ExternalDeps=0`, `SISO-Seams=0`) and downstream `DQF.pipe` seams.
2. **DEV-2 — Compile Local HTML Studios & Run Dual-Viewport UI Gate:**
   - Increment the visible `X.Y.Z` hundredths patch digit (`X.Y.Z -> X.Y.(Z+1)`) inside HTML markup and quoted app-title strings whenever rebuilding an interactive `.html` application (`AGENTS.md` Rule 7).
   - Run `python tools/build_standalone.py --no-drive-sync` followed by `python tests/run_bench.py --fast --with-ui` so `python tools/dqfc.py check` (`117/117` `BLK:256`-sealed `.dqf` units, `repoJsCoverage == 100%`), the 5-Gate Node verifier (`tools/dqf_build_gate.js`), `50/50` golden wire/patch/PCM hash lock (`tools/dqf_golden_lock.js`), `36/36` disjoint `XX1` AOT keyway check (`tools/compile_xx1_codecs.py --check`), and headless Chrome (`10/10` apps at `390x844` mobile & `1280x800` desktop) confirm clean mounts prior to Drive upload.
3. **DEV-3 — Empirical `L02` Verification & Root-Cause Triage:**
   - Verify new `L02` `(a, b)` seeds empirically in `node`, and run `node tools/diagnose_fault.js` whenever investigating any fault so root-cause leaf bricks and class-wide guards stay locked.

---

## 3. Session Offboarding & 3-Tier Release Handoff (`~30 s` Fast / `~75 s` Full, `PROC-06` / `PROC-07`)

1. **OFF-1 — Full Bit-Heal Sweep When Core Wire/ALU Bricks Change:**
   - Run `python tests/run_bench.py --full --with-ui` (`6,024/6,024` 1-bit wire heals + `2048`-bit proofs + Chrome UI) whenever modifying `wire_ecc.js`, `nafrho.js`, `l02_tape.js`, `zint_wasm.js`, or `prime_kernel.js`, or when closing an end-of-day milestone handoff.
2. **OFF-2 — Sync `DQF - Mobile HTML` & `DQF - Gemini Mobile SDK`:**
   - Run `python tools/build_standalone.py` to delta-sync changed `.html` studios in-place to `DQF - Mobile HTML` (`1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`) and refresh the live 12-file developer reference pack + `117` `*.dqf.txt` unit exports in `DQF - Gemini Mobile SDK` (`1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF`).
   - Sync direct standalone `.html` edits (`dqf_chess.html`, `dqf_nourish_move.html`, `dqf_orbital_planner.html`, `dqf_kinematic_trainer.html`, `dqf_spin_bond_scope.html`) via `python tools/sync_drive_html.py <path/to/file.html>`.
3. **OFF-3 — Cartridge Extraction & Batched Affirmative Ops Log Check (`ARC-02` / `LOG-03`):**
   - Confirm new cartridges expose `SOCKET_SAMPLES` in `UI Playground`, flush buffered kinematic operations via `python tools/flush_ops_log.py --flush`, and update `docs/ACTION_NEEDED.md` + `HANDOFF.md`.
4. **OFF-4 — Boundary-Safe Sibling Mirroring & Atomic PR Merge:**
   - Run `python tools/sync_repos.py --apply` to mirror public deliverables to `dqf-public`, `dqf-labs/web/`, `dqf-chess`, and `nourish-and-move` while keeping `patent/` and private molecular/spin sandboxes strictly inside private repositories.
   - Commit scoped files on the feature branch, push, create and squash-merge the PR (`gh pr create` -> `gh pr merge --squash --delete-branch`), and fast-forward local `main` (`git checkout main; git pull --ff-only`).
5. **OFF-5 — 3-Bucket Handoff/Ingest Archiving & 3-Tier Private Backup (`BKP-02`):**
   - **Standing Root (`Handoff.Review`, `11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`):** Keep only permanent living docs at the root (`antigravity-todo.md`, `assistant-playbook.md`, active `DQF_Provisional_*` patent drafts, and the `Ingest/` + `Archive/` folders).
   - **Zero-Inbox Queue & Automatic Post-Harvest Specimen Archival (`Ingest - Needs Full Review`, `1yfzKtzowFqctaY0o3R9XQz_2tY763Gra` • `ING-03`):** As an automatic step immediately after harvesting any audio/pack drop (once all 4 Rule-11 `.verify()` gates pass) or merging a spec drop / Gemini thread export, rename the item with a date/pass slug (`gdrive mutate rename <ID> "YYYY-MM-DD_PassNN_<topic>"` so duplicate `"DQF Skill Initialization"` or `"packs"` titles never collide), move it into `Archive - Delete Only With Permission` (`1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp`, or its `Audio_Specimens_YYYY_MM` / `Specs_YYYY_MM` subfolder), delete any temporary `<artifactDir>/scratch/` audio copies, and commit `.cache/handoff_dirty_state.json` via `python tools/check_handoff_dirty.py --commit`. Keep at most one active `ACTIVE_INGEST_SCRATCHPAD` doc if appending across turns, and leave untagged personal files/photos untouched until confirmed.
   - Run `python tools/backup_drive_daily.py` to sync and SHA-256-verify the rolling weekday + monthly milestone archives across owner-only Google Drive (`DQF - Private Backups`, `1xmGD7etO5yroCtYa43zHAO2HpyGgOndB`) and `D:\DQF_Backups\{rolling,milestones,usb_staging}`.
   - Each Sunday (or whenever `usbReminderDue == true` in backup output), remind the user to plug in the offline external USB thumb drive and run `python tools/backup_drive_daily.py --sync-usb <USB_DRIVE>:\DQF_Backups`.

---

## 4. Shared 12-Term Handoff Vocabulary (`VOC-01`: Human ⇄ Gemini ⇄ Antigravity)

- **`QUEUE` (`Q`):** Add to `antigravity-todo.md` for an upcoming sweep while keeping repository files unchanged.
- **`CHECK`:** Perform a read-only inspection and write findings back to `antigravity-todo.md` or `Handoff.Review`.
- **`STAGE`:** Prepare a reviewed specification, candidate patch, or owner-only draft in `Handoff.Review` / `Ingest - Needs Full Review` ready for user sign-off.
- **`LATCH (!)` / `WAITING_APPROVAL`:** Hold a live or external action at a clean checkpoint awaiting explicit user yes/no approval.
- **`QUESTION` / `WAITING_INPUT`:** Request a user preference or parameter selection in `antigravity-todo.md`.
- **`APPROVE <ID | all>`:** Promote `WAITING_APPROVAL` items to `APPROVED` for execution on the active sweep.
- **`ANSWER <ID>`:** Record the user's decision in `antigravity-todo.md` and advance `WAITING_INPUT` to `ANSWERED`.
- **`SHIP` / `DONE`:** Execute, verify across all gates, sync live targets, and stamp the `YYYY-MM-DD` completion date.
- **`ARCHIVE`:** Move processed specs out of `Ingest - Needs Full Review` into `Archive/` (`1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp`) for full reversibility.
- **`TRASH`:** Move an item to Trash upon explicit user instruction.
- **`MOVE <item> -> <folder>`:** Route a file to a specified folder while preserving `QUEUE` strictly as an action verb.
- **Target Hint (`AG` vs. `KEEP` / `TASK`):** Direct engineering/repository tasks to `antigravity-todo.md` (`AG`) and personal items to Keep/Tasks/chat.
