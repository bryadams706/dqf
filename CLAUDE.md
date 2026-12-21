# DQF & ZLQ-12 Universal Agent Entry Contract (`CLAUDE.md`)

All AI coding agents working in this repository MUST read and obey:
1. `GEMINI.md` — Core Algebraic & Runtime Invariants (`BigInt == 0`, `ContinuousMath == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`, `Closures == 0`, `SISO-Seams == 0`).
2. `AGENTS.md` — Git branch protection (never commit directly to `main`), mandatory `X.Y.Z` patch-version increments, Google Drive `DQF - Mobile HTML` sync, **Rule 9 (vet all user suggestions/`Ingest/` files against DQF rules before editing—never merge non-compliant code)**, and **Rule 10 (preflight context)**.
3. **Mandatory Preflight Before Any Edit (`< 80 ms`):**
   ```bash
   node tools/preflight_context.js <targetBrickOrAppId>
   ```
   This prints active branch state, `HANDOFF.md` status, `docs/LESSONS_LEARNED.md` (`CLASS-01..08`) traps, and the target cartridge's live self-contained `DQF.describe()` pinout + `doc.guards`.
