# Cross-Device & Cross-Repo Session Handoff (`HANDOFF.md`)

Shared engineering handoff log between **Mobile Cloud Sessions** (`antigravity.google.com` -> Project `DQF - Working`) and **Desktop Local Sessions** (`This Computer`).

## Protocol for Agents (`AGENTS.md` Rule 5)
1. **Read on session start:** Check the latest entry and open PR table below to align cross-repo state before editing files.
2. **Workspace topology:** On GitHub, the project spans three repositories:
   - `bryadams706/dqf-private` — Primary development core (`src/*.js`, `rtl/*.v`, `tools/`, `tests/`, `lexicons/`, `AN-01..AN-03`).
   - `bryadams706/dqf` — Public mirror of core SISO bricks, RTL, Master Lexicon Atlas, and single-discipline Application Notes.
   - `bryadams706/dqf-research` — Personal & exploratory zero-float sandboxes (`web/rosetta_solver.html`, `web_vault/`, `lexicons/`), often nested locally on PC as `research_private/` inside `DQF - WORKING`.
3. **Conflict-free updates:** Update `HANDOFF.md` on the active feature branch before handing off across devices, and merge PRs in order (or add dated `docs/handoffs/YYYY-MM-DD.md` notes when running parallel unmerged branches).

---

## PC Sync Quick-Start (After Mobile Session)

### Open Pull Requests Ready for Review / Merge
| Repository | PR #1 (`chore/add-git-branching-rules`) | PR #2 (`feat/kinematic-lexicon-brick-4a`) |
| :--- | :--- | :--- |
| `bryadams706/dqf-private` | https://github.com/bryadams706/dqf-private/pull/1 | https://github.com/bryadams706/dqf-private/pull/2 |
| `bryadams706/dqf` | https://github.com/bryadams706/dqf/pull/1 | https://github.com/bryadams706/dqf/pull/2 |
| `bryadams706/dqf-research` | https://github.com/bryadams706/dqf-research/pull/1 | https://github.com/bryadams706/dqf-research/pull/2 |

*(Note: PR #1 touches only `AGENTS.md`; PR #2 touches `src/`, `tools/`, `lexicons/`, `tests/`, `web/`, `TODO.md`, and `HANDOFF.md`. They have zero overlapping files and merge cleanly in either order.)*

### Local PC Git Sync Commands
- **After merging PRs #1 and #2 on GitHub:**
  ```bash
  git switch main && git pull --ff-only
  ```
  *(Run inside each local repo checkout: `dqf-private`, `dqf`, and `dqf-research` / `research_private`.)*
- **Or to test PR #2 locally before merging:**
  ```bash
  git fetch origin && git switch feat/kinematic-lexicon-brick-4a && git pull --ff-only
  node tests/verify_siso_bricks.js
  ```
- **Optional WordNet corpus re-mining note:** `lexicons/dqf_master_lexicon_atlas.json` is pre-built, `Chiral16`-sealed (`#5B91`), and committed (`ExternalDeps == 0` at runtime). You only need Princeton WordNet 3.0 locally (`sudo apt-get install wordnet-base` on Linux/WSL, or `--wordnet-dir <path>` to WordNet `dict/`) if you re-run `python3 tools/mine_kinematic_lexicon.py`.

---

## Session Log

### 2026-12-18 — Mobile Cloud Session (`DQF - Working`)
- **Cloud Workspace & Rules Setup:**
  - Configured Antigravity cloud project **`DQF - Working`** with all three GitHub repositories attached (`dqf-private`, `dqf`, `dqf-research`).
  - Added `AGENTS.md` (`always_on` Git Branching & Sync Rules + Rule 5 `HANDOFF.md` check) on `chore/add-git-branching-rules` (PRs #1 across all 3 repos).
- **Kinematic Lexicon Brick 4A (`@dqf/kinematic-lexicon`) & Wire Codec Upgrade:**
  - Added `src/kinematic_lexicon.js` (29-bit positive `Int32` packed descriptor, `1,889` built-in stems, `153` 2-word phrasals, `166` irregular morphology entries, compositional prefix/hyphen peeler, 3-token dual noun/verb homograph stencil, 68 sub-role labels & reverse glosses, `Chiral16` `exportBundle`/`loadBundle`, and selective multi-pack `atlasPacks`/`setAtlasPacks` overlay loader).
  - Remediated 4 review issues from the initial draft before landing:
    1. Fixed `verify()` prefix-peeler test shadowing (`"uncouple"` direct stem `motionId=16` vs compositional `"unweld"` -> `11` and `"deconstruct"` -> `16`).
    2. Guarded `TAP_MOD` in `addGroup()` from overwriting existing `TAP_NOUN`/`TAP_VERB` stems (`"open"`, `"pilot"`, `"edge"`, `"cool"`, `"calm"`, `"light"`, `"baseline"`) and added `"close"`, `"shut"`, `"slam"` to `VERB 15`.
    3. Cleaned fused, mixed-case, and non-ASCII tokens in `loadBuiltInCore()` and ensured missing irregular target stems resolve cleanly.
    4. Patched `src/wire_ecc.js` so clause-final punctuation only blanks `nextLw` phrasal lookahead while preserving single-word lexicon classification, enforced disjoint `8k+2 === 2 (mod 4)` dual-nibble `[4b op | 4b subRole]` vs `4k+1 === 1 (mod 4)` legacy `aTrack` bijection, and applied `(subId + 2, 1)` Fermat-65537 rotor protection (`0^2 - 2*1^2 = -2 !== 0`).
  - Bridged `src/bare_prose.js` (`mapVerbToMotion`, `extractSpanMotionVerbs`) to `DQF.lexicon`, added `src/kinematic_lexicon.js` to `src/apps/dqf_core_bundle.template.js`, and recompiled `web/dqf_core.js`.
- **Zero-Float WordNet 3.0 Master Lexicon Atlas & Rosetta `Alt+L` Pack Selector:**
  - Built `tools/mine_kinematic_lexicon.py` (`CORE+UI STRICT` compliant) and generated `lexicons/dqf_master_lexicon_atlas.json` (`147,594` B, `Chiral16 #5B91`): `5,912` overlay stems (`7,801` total stems with core), `1,727` phrasals, and `919` irregulars partitioned into 6 selectable subsets (`general_narrative`, `modern_adventure`, `sci_fi`, `fantasy`, `chemistry`, `physics_ece`).
  - Updated `dqf-research/web_vault/templates/rosetta_solver.template.html` (`/* @dqf-json-file lexicons/dqf_master_lexicon_atlas.json */`) and compiled `web/rosetta_solver.html` + `web_vault/rosetta_solver.html` (`639,298` B, 14 SISO imports, `Chiral16 #D10D` + embedded `#5B91` Master Atlas) so all 6 subsets (`7,799` unique active stems, `1,880` phrasals, `1,085` irregulars) boot pre-loaded with zero external JSON import required, alongside the `Alt+L` Domain Pack Selector modal (`★ Embedded Atlas (6/6)`, `↺ Core Only (1,889)`, quick presets, and custom `.json` merge/export).
- **Automatic Mobile Google Drive HTML Sync (`DQF - Mobile HTML`):**
  - Created and attached Google Drive folder **`DQF - Mobile HTML`** (`https://drive.google.com/drive/folders/1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`) to the `DQF - Working` cloud project.
  - Added zero-float `tools/sync_drive_html.py` and wired `tools/build_standalone.py` (+ `AGENTS.md` Rule 6) so mobile cloud sessions automatically upload/update `.html` deliverables in-place on Google Drive (zero-cost no-op on local PC where `/opt/antigravity/bin/gdrive` is absent).
- **3-Gear Fast & Headless Mobile UI Verification Bench (`tests/run_bench.py`):**
  - Gear 1 (`tools/dqf_static_audit.py --check-css-dom`): Added `.css` / `<style>` decimal-float auditing and JS `$("id")` -> HTML `id="..."` wiring verification (`0` violations across `30/30` files).
  - Gear 2 (`tests/verify_siso_bricks.js`): Added `--brick=<id>` (`~300 ms`), `--fast` (`~1.3 s`), and Suite 12 deterministic `@dqf/prng-weyl` ceiling-boundary / `S20` rewind / 5-rail 1-bit wire fuzzer (`12/12` suites PASS).
  - Gear 3 (`tests/verify_ui_headless.py`): Real headless Chromium `file://` boot & `390x844` mobile / `1280x800` desktop geometry verifier (verifies `AN-01`, `AN-02`, and `rosetta_solver.html` `18px` checkbox / `266px` label bounding boxes across all 6 embedded Master Atlas packs).
- **Verification Receipts:**
  - `python3 tests/run_bench.py --fast --with-ui`: **ALL 3 GEARS PASS** (`BigInt=0, ContinuousMath=0, FloatLiteral=0, ExternalDeps=0, CSS+DOM-ID=0`).
  - `node tests/verify_siso_bricks.js`: **12/12 suites PASS** (`10/10` 53-bit bricks, `17/17` full WASM bricks, `5,920/5,920` 1-bit `FermatECC16` wire self-heals across `0xD8-K`, `0xD8-B`, `0xD8`, `0xD7`, `0xD6`, Master Atlas 6-subset isolation + `@dqf/prng-weyl` property fuzzer, `AN-01` & `AN-02` headless checks).
- **Queued for Desktop PC (`TODO.md` — Deferred per Mobile Safety Mode):**
  - Unified `@dqf/ui-studio` v2, `src/skins/workbench.css` & **`_ / # / @` Datum-Grounded Code Standard**: `DQF.registerData` / `DQF.registerApp` (with explicit `#@(0,0)` `datum()` state reset and zero free-floating `window.*` globals), canonical `apps/<app_id>/` 4-Channel Source Cartridges (`@dqf-css` / `@dqf-html`), Action-First `<= 48 px` Top Bar + Fixed Zones `0..3` (`z0..z3` DOM IDs & `#01..#79` pins), `Focus / Studio / Bench` CSS Views (`Alt+1/2/3`), 3-Layer Universal Shortcut Engine (`data-key` + `#NN` chords + `Ctrl+K`), and Gear-1 static audit enforcement.
  - Diagnostic follow-ups: offline `file://` embedded CSV boot in `dqf_molecular_workbench.html` (`10/10` Gear-3 UI pass), legacy `<style>` decimal cleanup in `rosetta_solver_v4_2_narrative.html`, and zero-float `monotonic_ns()` cleanup across legacy `python/` & `benchmarks/` scripts.
