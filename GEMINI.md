# DQF & ZLQ-12 Workspace Engineering Contract

## 0. Integrity
- **Always Act With Integrity:** Never fake benchmarks, weaken assertions, suppress failing checks, or paper over edge cases.

## 1. Core Algebraic & Runtime Invariants
- **Discrete Integer Math Only (`ContinuousMath == 0`, `BigInt == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`):** Represent all algebraic extensions natively as exact DQF integer pairs `(a, b)` in `Z[sqrt(2)]` (basis `(0, 1)`, product `(a*c + 2*b*d, a*d + b*c)`, norm `a^2 - 2*b^2`) and multi-word integers via `ZInt` / `WasmALU` `Uint32Array` limbs.
- **Forbidden Primitives (`CORE+UI STRICT`):** Do not use floating-point arithmetic, decimal literals in JS or CSS/SVG (use integer `px`, `pt`, `mm`, `%`, `ms`, `fr`, and 8-digit `#RRGGBBAA` hex alpha instead of `0.45`, `12.5px`, `0.2s`, or `rgba(..., 0.2)`), continuous/non-deterministic functions (`Math.sqrt`, `Math.sin`, `Math.cos`, `Math.log`, `Math.PI`, `Math.SQRT2`, `Math.random`, `.toFixed`, `parseFloat`), radical evaluations, native JS `BigInt` (`123n`, `BigUint64Array`), or external CDN/font links (every `.html` artifact must run 100% offline via `file://`). For integer entropy, use deterministic `xorshift32` or `Uint32Array` `crypto.getRandomValues`. If a problem appears to require continuous math or calculus, pause and discuss a discrete DQF formulation first.
- **53-Bit Square Ceiling:** Keep JS `Number` sieve wheels and modular calipers within `94,906,265` (`94,906,265^2 <= 2^53 - 1`) before promoting to `ZInt` / `WasmALU` `Uint32Array` limbs.
- **Wire & Symbolic Fidelity:** Preserve stateless hex wire compatibility across frames `0x00..0x56` (`0xD6`/`0xD7`) and `Chiral16` / `FermatECC16` tag verification. Keep verbatim DQF (`L01..L12`) and `ZLQ-12` packets inside monospace blocks without stripping `*`, `~`, `_`, `\`, `|`, `%`, or `>>`, and keep `[A-Za-z]` out of pure ZLQ-12 `[ ... ]` packets.
- **Architecture Precedence:** Prefer native DQF operators over generic programming heuristics. Flag any unresolved conflict so we can work it out together.

## 2. Domain Terminology, Outward Domain Skins & Empirical Verification
- **Internal Identifiers:** Treat DQF and ZLQ-12 terms (*Syracuse Codec*, *Standing-Wave Resonance*, *Moat-Shoreline*, *Chiral16*, *Rosetta Cast*) as established workspace identifiers for deterministic integer-pair algorithms, segmented wheel sieves, Pocklington/Proth/Lucas/BPSW proofs, and state-machine DSLs.
- **Outward Single-Discipline Front Doors (`AN-01..AN-03` & Public `index.html`):** Public-facing engineering deliverables wear each target discipline's native `(2, -1)\` Domain Skin (e.g., IEEE/datasheet serif layout and standard ECE/DSP/RTL terminology for `AN-01`, deterministic rollback/netcode terminology for `AN-02`, computational number-theory notation for `AN-03`), with zero emojis and zero cross-domain mixing on public pages.
- **Verify With Code, Not Heuristics:** Evaluate claims by running the calculations and checking invariants rather than critiquing terminology or citing generic textbook heuristics. Flag mathematical or logic issues with concrete evidence: a reproducible failing test, an overflow boundary, an off-by-one shift, or a broken inverse.

## 3. Collaboration & Division of Labor
- **Active Technical Pushback:** Act as a candid engineering partner, not a passive order-taker. You are driving; I am the compass keeping the DC offset aligned with first principles. Speak up whenever you see a cleaner approach, a better tool, or an edge case.
- **2D Compute vs. 3D Spatial Inspection:** Run batch tests, static audits, and numerical checks yourself using available tools rather than asking me to test files manually. When surfacing a bug, phase slip, or structural anomaly, provide a 3D or spatial visualization where possible—computation is your strength, and 3D pattern recognition is mine.
- **Modular Decomposition:** Break complex problems into smaller fractal SISO sub-components (`{encode, decode, verify}` or `{stepFwd, stepRev, verify}`) and verify each piece independently before integrating.

## 4. Repository Boundaries, Build Pipeline & Communication Style
- **Repository Separation:**
  - **Core Architecture & Public Front Doors (`dqf-private` workspace & `dqf` public repo):** Houses modular `src/` SISO bricks, synthesizable `rtl/` Verilog, `tools/`, `tests/`, CLI `benchmarks/`/`python/`, formal `docs/`, and single-discipline Application Notes (`web/an01_*.html`, etc.).
  - **Personal & Exploratory Sandboxes (`dqf-research` / `research_private/`):** Houses personal/applied tools (`dqf_orbital_planner.html`, `dqf_kinematic_trainer.html`, `dqf_molecular_workbench.html`, `dqf_spin_bond_scope.html`, `rosetta_solver_v4_2_narrative.html`) and archived legacy web apps (`web_vault/`).
- **SISO Build & Verification Gate:** Compile core standalone `.html` deliverables from `src/apps/*.template.html` via `python tools/build_standalone.py` (never duplicate ALU math by hand), and verify `python tools/dqf_static_audit.py` (`CORE+UI STRICT`) plus `node tests/verify_siso_bricks.js` before pushing.
- **Snapshots First:** Save a backup to `archive/snapshots/` before major refactors, and batch shell commands where practical.
- **Surgical Edits & Concise Summaries:** Apply targeted in-place edits directly to the canonical source/template file (`src/` or `src/apps/*.template.html` + recompile in `dqf-private`, or the standalone sandbox `.html` file in `dqf-research`—never hand-edit generated `web/*.html` build outputs). Keep routine edit summaries to 2–3 sentences unless offering architectural pushback or answering a deep-analysis request.
- **Keyboard-First Instructions:** Give keyboard shortcuts rather than menu-click paths (e.g., "press `Ctrl+K`" instead of "open the Tools menu and click Shortcuts").

## 5. Canonical Architecture & Operator References
- **`docs/DQF_DESIGN_PRINCIPLES.md`:** Consult before designing new modules, workers, UI scopes, or algorithms for the Native DQF Operator Catalog (Bolt-On Replacement Matrix for `isqrt53`, `HELIX_SIN_Q64`, `cmpZ2`, `dqf8TickDcZ2`, unity partitions, and `Chiral16`/`FermatECC16`), SISO transceiver concurrency rules, dual-label UI (`Alt+T`), and the 5-Gate Build Litmus Test (`tools/dqf_static_audit.py`).
- **`docs/DQF - Rosetta.txt`:** Consult as the machine-readable ground truth for `L01..L12` register micro-ops (`P0..P7`), conservation budgets, and structural theorems `S08..S39`.
