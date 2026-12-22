# Uncovered Process & Automation Action Queue (`ACTION_NEEDED.md` — `LOG-03` / `ORB-03`)

Companion ledger to `.cache/OPS_LOG.md` (`tools/flush_ops_log.py`). Records newly discovered structural gaps, automation opportunities, and cartridge extraction candidates in **affirmative, solution-oriented phrasing** (`Desired Action => Target Guard / Brick`) so every session improvement promotes cleanly into permanent tooling.

---

## Promoted & Verified Actions (`APPLIED`)

- **`[ACT-01 | APPLIED 2026-12-21]`** `Synchronize CLI Brick Loaders Automatically` => Gate 1D in `tools/dqf_build_gate.js` verifies that every `src/*.js` SISO brick file is registered identically across `tools/preflight_context.js`, `tools/inspect_siso_catalog.js`, `tools/diagnose_fault.js`, `tools/probe_brick.js`, and `tests/verify_siso_bricks.js`.
- **`[ACT-02 | APPLIED 2026-12-21]`** `Preserve Compiled Standalone HTML Indentation Across Open Editor Tabs` => `C:\dev\dqf-research\.prettierignore` lists `web/*.html` and `web_vault/*.html` so generated standalone studios remain bit-identical to `tools/build_standalone.py` outputs.
- **`[ACT-03 | APPLIED 2026-12-21]`** `Mirror Daily Rolling & Weekly USB Backups to Secondary Local Drive` => `tools/backup_drive_daily.py` (`BKP-02`) writes SHA-256-verified rolling and monthly archives to `D:\DQF_Backups\` alongside owner-only `DQF - Private Backups/` and stages `D:\DQF_Backups\usb_staging\DQF_WEEKLY_USB_YYYY_Wnn.zip` with a 7-day external USB sync reminder.

---

## Staged / Upcoming Action Candidates (`OPEN`)

- **`[ACT-04 | OPEN — READY WHEN WORKFLOW SCOPE GRANTED]`** `Activate GitHub Actions 5-Gate CI Workflow` => Run `gh auth refresh -h github.com -s workflow` once on Desktop PC and promote `tools/ci/dqf_gate.yml` into `.github/workflows/dqf_gate.yml` across `dqf-private` and `dqf-public`.
- **`[ACT-05 | OPEN — WEEKLY SUNDAY CHECK]`** `Copy Weekly Staged USB Bundle to Offline External Thumb Drive` => Run `python tools/backup_drive_daily.py --sync-usb <USB_DRIVE_LETTER>:\DQF_Backups` each Sunday when an external USB drive is plugged in so 3-tier physical isolation (Cloud + `D:\` + Offline USB) stays current.
