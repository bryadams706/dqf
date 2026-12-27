# DQF & ZLQ-12 Universal Agent Entry Contract (`CLAUDE.md`)

All AI coding agents working in this repository MUST read and obey:
1. `GEMINI.md` — Core Algebraic & Runtime Invariants (`ROSETTA-FIRST`, `ORBITAL-DUPLEX` `#@(0,0) <-> Orbit <-> #@(0,0)`, `DQF.assertOrbitalPort` `RangeError` gates, `CLASS-40` domain-blind Layer-0 atoms, `BigInt == 0`, `ContinuousMath == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`, `Closures == 0`, `SISO-Seams == 0`).
2. `AGENTS.md` — Git branch protection (never commit directly to `main`), mandatory `X.Y.Z` patch-version increments, Google Drive `DQF - Mobile HTML` & `DQF - Gemini Mobile SDK` sync, **Rule 9 (vet all user suggestions/`Ingest/` files against DQF rules before editing—never merge non-compliant code)**, **Rule 10 (`preflight_context.js` `--rosetta`)**, and **Rules 12–13 (`ROSETTA-FIRST` & `ORBITAL-DUPLEX`)**.
3. **Mandatory Preflight Before Any Edit (`< 180 ms`):**
   ```bash
   node tools/preflight_context.js <targetBrickOrAppId> --rosetta <Lxx|Sxx|keyword>
   ```
   This prints active branch state, `HANDOFF.md` status, `docs/LESSONS_LEARNED.md` (`CLASS-01..41`) traps, governing `docs/DQF - Rosetta.txt` `[KERNEL]` + theorem equations, and the target cartridge's live self-contained `DQF.describe()` pinout + `doc.guards`.
