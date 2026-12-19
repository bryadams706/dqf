# DQF Core Architecture, RTL & Single-Discipline Application Notes Roadmap (`TODO.md`)

Tracks the modular zero-float SISO register architecture (`src/`), synthesizable hardware RTL (`rtl/`), CLI benchmarks (`benchmarks/` & `python/`), and single-discipline outward Application Notes (`AN-01..AN-03`). Personal and exploratory web sandboxes live strictly in `dqf-research`.

**Global Invariants (`tools/dqf_static_audit.py` `CORE+UI STRICT` & `GEMINI.md`):**
- `ContinuousMath == 0`, `BigInt == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`, `Math.random == 0`.
- Respect the exact 53-bit JS integer square ceiling `94,906,265` (`94,906,265^2 <= 2^53 - 1`) before promoting to `ZInt` / `WasmALU` `Uint32Array` limbs.
- Outward public front doors (`index.html`, `AN-01..AN-03`) use target-discipline engineering terminology, zero emojis, and zero cross-domain mixing.

---

## 0. `@dqf/siso-bus` — Conjugate SISO Cartridge Bus & Fractal Pipeline Composer
**Targets:** `src/siso_bus.js`
- [x] **Bijective SISO Contract & Seam Tracer (`DQF.pipe`):** Enforces `{ id, encode, decode, verify }` / `{ id, stepFwd, stepRev, verify }`, fractal pipeline chaining (`encode` `0 deg`, `decode` `180 deg`, `trace()` broken-seam pinpointing), `< 20 ms` `DQF.verifyAll()` boot gate, and zero-closure `DQF.buildWorkerSource()` serialization.

---

## 1. `@dqf/z2-core` & Domain Kernel Bricks — Quadratic-Integer ALU & Multi-Limb Engines
**Targets:** `src/z2_alu.js`, `src/zint_wasm.js`, `src/nafrho.js`, `src/vec_expr.js`, `src/lattice_cover.js`, `src/prime_kernel.js`, `src/ui_studio.js`
- [x] **Exact Ring Primitives (`Z[sqrt(2)]`):** Standardized `add`, `sub`, `mul` (`(a*c + 2*b*d, a*d + b*c)`), `conj` (`(a, -b)`), `norm` (`a^2 - 2*b^2`), `p0Step` (`(2*k, b) -> (b, k)`), `p0InvStep` (`(a, b) -> (2*b, a)`), zero-alloc `Int32Array` fast pins (`mulInto`, `p0Into`), and hard `94,906,265` ceiling auto-promotion (`src/z2_alu.js`).
- [x] **Overflow-Proof Norm-Sign Comparator (`cmpZ2`) & Basis-Point Helpers:** Multi-limb (`15`-bit chunk `32,768` radix) integer square comparator, `ratioBps(num, den)`, `isqrt53(n)`, `silverStepExact(span)`, and `splitUnity4Tap(totalUnits)` (`[5858, 2426, 1005, 711] bps == (1, 0)`) (`src/z2_alu.js`).
- [x] **Inline `WasmLimbALU` (`i64`) & `RadixSqrt2NAF`:** Standalone inline WebAssembly multi-limb multiplication (`src/zint_wasm.js`) and bidirectional odd/even shell `NafRho` + canonical `Chiral16` (`src/nafrho.js`).
- [x] **Algebraic Vector Parser, Multi-Body Cover & Special-Form Prime Bricks:** Exact integer expression parser (`src/vec_expr.js`), Minkowski bilinear & minimal set-cover solver (`src/lattice_cover.js`), and deterministic `L05` Pell / Solinas `BLS75` / Proth-Pocklington-Lucas kernel (`src/prime_kernel.js`).
- [x] **256-Step Zero-Trig 3D Projector & Tactile Spring-Doc Kit:** Quarter-wave integer sine LUT (`HELIX_SIN_Q64`), `project3D`, `Alt+T` dual-label binder, and declarative `1-2-3` spring pull-tab UI kit (`src/ui_studio.js`).

---

## 2. `@dqf/l02-chiral-codec`, `@dqf/kinematic-lexicon` & `@dqf/pll-s20` — Reversible Tape, Wire ECC, Lexicon & Bounded FIR Control
**Targets:** `src/l02_tape.js`, `src/wire_ecc.js`, `src/kinematic_lexicon.js`, `src/bare_prose.js`, `src/prng_weyl.js`, `src/lz62_bundle.js`, `src/pll_stencil.js`, `lexicons/dqf_master_lexicon_atlas.json`
- [x] **Bidirectional `L02` (`P0..P7`) State Machine:** Unified `stepFwd`, `stepRev`, `encodeFull(a, b)` -> `{ crcV2, dSnap, lRad, ops, trace }`, `S38` Mirror Zone-II' legality verification, and division-free preimage replay from `#@(0, 0)` (`src/l02_tape.js`).
- [x] **48-Bit Radix-5 / Direct-15 / Signed-14 & `Chiral16` / `FermatECC16` Wire Codec:** `48/48` single-bit self-healing wire framer (`CRC16-CCITT ^ 0x8081`, `HD = 4`), `0xD8-K` / `0xD8-B` / `0xD8` / `0xD7` / `0xD6` 5-rail gate stream repair (`5,920/5,920` exhaustive 1-bit heals), disjoint `8k+2` dual-nibble sub-role encoding, and `DQF-LZ62` 62-slot dictionary bundle codec (`src/wire_ecc.js`, `src/lz62_bundle.js`).
- [x] **`@dqf/kinematic-lexicon` (Brick 4A), `@dqf/bare-prose` & 6-Subset Master Atlas:** 29-bit `Int32` packed kinematic classifier (`1,889` built-in stems, `153` phrasals, `166` irregulars, 3-token homograph stencil, 68 sub-role glosses), zero-echo `@dqf/prng-weyl` + `S20` narrative trajectory bridge, and zero-float WordNet 3.0 Master Lexicon Atlas (`tools/mine_kinematic_lexicon.py`, `lexicons/dqf_master_lexicon_atlas.json`, `Chiral16 #5B91`, `7,801` total stems across 6 selectable packs) (`src/kinematic_lexicon.js`, `src/bare_prose.js`, `src/prng_weyl.js`).
- [x] **Bennett-Reversible `S20` 24-Bit Bounded 8-Tap FIR & `135 deg` Phase Watchdog:** `stepDcFwd`, `stepDcRev`, `dqf8TickDcZ2` (`<= 8,388,607` `int24` worst-case bound), `L12_EXT_4BAND` saturation comparators, and `phaseWatchdog135` (`src/pll_stencil.js`).

---

## 3. Synthesizable Hardware RTL (`rtl/`)
**Targets:** `rtl/z2_datapath_ip.v`, `rtl/z2_datapath_ip_tb.v`
- [x] **Zero-Multiplier IEEE 1364-2005 Verilog Datapath IP (`rtl/z2_datapath_ip.v`):** Synthesizable parameterized modules for `z2_op_codec_stage` (`OP0..OP7` forward/reverse), `z2_pell_unit_step`, `bounded_fir8_z2` (`24-bit` exact sliding-window damper), and `fermat_ecc16_48b` (`48/48` single-cycle combinational syndrome decoder, `0` DSP multipliers).
- [x] **Self-Checking Simulation Testbench (`rtl/z2_datapath_ip_tb.v`):** Verifies forward/reverse `OP0..OP7` round-trip, `24-bit` FIR impulse/saturation bounds, and exhaustive `48/48` single-bit fault injection and repair.
- [ ] **Open-Source RTL Synthesis & Timing Receipt (`rtl/SYNTHESIS_REPORT.md`):** Run Icarus Verilog / Verilator testbench simulation and Yosys synthesis (`0` DSP48 / `18x18` blocks, LUT/FF gate count, and Fmax comparison against a 13-stage fixed-point Q24 CORDIC core).

---

## 4. Single-Discipline Public Application Notes (`AN-01..AN-03`)
**Targets:** `index.html`, `src/apps/*.template.html` -> `web/*.html`
- [x] **Datasheet Root Front Door (`index.html` & `README.md`):** Clean IEEE/semiconductor engineering portal linking modular `src/`, synthesizable `rtl/`, CLI benchmarks, and single-discipline Application Notes.
- [x] **`AN-01` — ECE / FPGA / DSP Datapath Datasheet (`src/apps/an01_z2_dsp_datapath.template.html` -> `web/an01_z2_dsp_datapath.html`):** Multiplier-free `Z[sqrt(2)]` datapath vs. 53-bit-safe Q24 CORDIC & Q24 block-quantized baseline, inline WASM `i64` throughput benchmark, `24-bit` `BoundedFIR8_Z2` + `135 deg` watchdog testbench, Verilog/`x86_64` code views, and `48-bit` `FermatECC16` fault injector.
- [x] **`AN-02` — Deterministic Simulation & Zero-Snapshot Rollback Netcode (`src/apps/an02_z2_rollback_physics.template.html` -> `web/an02_z2_rollback_physics.html`):** Single-discipline game-engine/simulation technical note demonstrating the `2,000+`-tick symplectic 11-body chaotic collider (`0` Bytes snapshot RAM, `0`-bit rewind drift vs. asymmetric Q8 shift baseline), `1,536`-node (`48 x 32`) integer double-slit waveguide, and 48-bit `FermatECC16` UDP rollback convergence (`48/48` 0-RTT local single-bit repair).
- [x] **`AN-03` — Special-Form Multi-Limb Arithmetic & Deterministic Primality (`src/apps/an03_z2_special_form_primes.template.html` -> `web/an03_z2_special_form_primes.html`):** Computational number-theory technical note showcasing `@dqf/zint-wasm`, `@dqf/nafrho`, and `@dqf/prime-kernel` (`L05` Pell rails, Solinas `Phi_24` / `BLS75` fast reduction, Generalized Pocklington-Lehmer `N-1` & Morrison-Lucas `N+1` / Proth proofs at `512..2048` bits, and `RadixSqrt2NAF` + `56/56` `Chiral16` stateless wire healing) with explicit formal scope boundaries vs. general arbitrary-modulus Montgomery reduction.

---

## 5. Build Pipeline, Reusable UI/Skin Modules & Archival Release
**Targets:** `tools/build_standalone.py`, `tools/dqf_static_audit.py`, `tests/verify_siso_bricks.js`, `src/domain_skin.js`, `src/ui_studio.js`, `src/csv_cartridge.js`, `src/skins/`, `python/`, `release/`
- [x] **Zero-Dependency Single-HTML Compiler & 3-Gear Verification Harness (`tools/build_standalone.py`, `tools/dqf_static_audit.py`, `tests/verify_siso_bricks.js`, `tests/verify_ui_headless.py`, `tests/run_bench.py`):**
  - Gear 1 (`< 50 ms`): `CORE+UI STRICT` JS/Python/CSS zero-float, zero-`BigInt`, zero-external-dep & static HTML DOM-ID cross-reference gate (`--check-css-dom`).
  - Gear 2 (`~350 ms` `--brick=<id>`, `~1.3 s` `--fast`, `~45 s` `--full`): `13/13` SISO brick, `5,920/5,920` 1-bit wire healing, `AN-01..AN-03` headless verification, and deterministic `@dqf/prng-weyl` ceiling-boundary / `S20` rewind / 5-rail ECC property fuzzer.
  - Gear 3 (`~1.6 s`): Headless Chromium `file://` boot & mobile `390x844` / desktop `1280x800` bounding-box geometry gate (`tests/verify_ui_headless.py` + zero-dependency `--remote-debugging-pipe` `tests/verify_ui_cdp.js` driver).
- [x] **Mobile PRs #1 & #2 Merged Cleanly With `AN-03` & `DQF - Mobile HTML` Synced:** Reconciled `chore/add-git-branching-rules` (`AGENTS.md`) and `feat/kinematic-lexicon-brick-4a` (`@dqf/kinematic-lexicon`, 6-Subset Master Atlas, 3-Gear `run_bench.py`) with `AN-03` across `dqf-private`, `dqf`, `dqf-research`, and `DQF - Mobile HTML` (`an01..an03` + 14-brick `rosetta_solver.html`).
- [x] **Zenodo `v12.55` Archival Deposit Package (`release/zenodo_v12.55/`, DOI `10.5281/zenodo.25366938`, Concept DOI `10.5281/zenodo.21313555`):** Staged 10-file reproducible release (`01..05` datasheets & technical PDFs, `06..07` standalone `AN-01`/`AN-02` HTML testbenches, `08` IEEE 1364-2005 Verilog RTL, `09` Rosetta `v6.2` spec, `10` 54-file modular SISO & CLI verifier archive, plus `ZENODO_DEPOSIT_METADATA.md` & `.zenodo.json`).
- [x] **Patent Attribution Standardization & Clean Zenodo `v12.55` / `v12.46` HTML Metadata (`index.html`, `AN-01..AN-03`, `docs/`, `release/zenodo_v12.55/`, `release/zenodo_v12.30/`):**
  - Standardized `Patent Pending — USPTO Provisional Patent Application No. 64/109,394` character-for-character across `index.html`, `web/an01..an03`, `docs/`, and Zenodo metadata, formatted `AN-02` & Zenodo Störmer–Verlet subscripts (`X<sub>t+1</sub>`), balanced `(Discrete Quadrature Framework v12.55)`, and trimmed excess `<code>` pills in ready-to-paste HTML blocks for `25366938` (`v12.55`) and `25269668` (`v12.46`).
- [ ] **Zenodo Live Form Paste & `v12.56` `AN-03` Archival Deposit (`10.5281/zenodo.25366938` -> `v12.56`):**
  1. Paste the polished HTML descriptions into `https://zenodo.org/records/25366938` (`v12.55`) and `https://zenodo.org/records/25269668` (`v12.46`) via Zenodo's `Edit -> <>` source dialog, and clear the sidebar *Conference -> Title* field on `v12.55` so APA auto-citations do not repeat the title twice.
  2. Add `AN-03` (`web/an03_z2_special_form_primes.html` + printable PDF datasheet + updated `01_*.pdf` summary box listing `AN-01..AN-03`) in the `v12.56` Zenodo release package.
- [x] **`@dqf/domain-skin` — Multi-Domain Rosetta Noun/Verb Skin Translator Brick (`src/domain_skin.js`, `~14 KB` Zero-WordNet Runtime):**
  1. **Bijective Audience Skin Matrix (`644/644` SISO Coordinates):** Translates canonical DQF register/opcode IDs (`data-dqf-term="..."`, the 10 Structural Nouns `_ # @ / ^ ~ > ! | $`, 5 Kinematic Verbs `= + - % ?`, 68 sub-roles, `P0..P7` steps, `S20` 8-tap FIR, `4142 bps` ceiling, `135 deg` watchdog, and `Chiral16`/`FermatECC16` syndromes) live into user-selectable vocabularies: **`simple`** (Plain Physical / Everyday), **`mech`** (Mechanical / Hydrostatic), **`ece`** (Electrical / DSP / FPGA), **`cs`** (Computer / Systems / Netcode), **`chem`** (Stoichiometry / Valence Orbit), **`nt`** (Number Theory), and **`rosetta`** (Canonical `Z[sqrt(2)]` / `ZLQ-12`).
  2. **Outward Front-Door Guardrail (`GEMINI.md` Sec. 2) & Rosetta Ingress Peel Upgrade:** Exposes full 7-skin switching (`Alt+S` / `dqf_domain_skin_v1`) in `rosetta_solver.html` while supporting `allowedSkins` single-discipline locking on public `AN-01..AN-03`; paired with `TAP_NOUN (+) TAP_VERB -> TAP_DUAL` homograph lattice-join (`85` stems), noun-phrase head coalescing, `-s/-es` & `-eed` root-verb fixes, `0x30..0x35` Solinas wire-heal exponent ceiling guards, and 3-tier `run_bench.py` (`--changed` / `--fast` / `--full`).
- [x] **Reusable UI & Telemetry Bricks Extracted From Existing HTML Apps (`43,240` Lines Audited Across 9 Apps):**
  1. **Shared Zero-Float CSS Skins (`src/skins/datasheet.css` & `src/skins/workbench.css` + `DQF.ui.initTheme`):** Consolidated `Paper` / `Obsidian` (`Alt+M`, `dqf_workbench_theme_v1`) CSS tokens, dyadic `4 / 8 / 12 / 16 / 24 px` spacing, cards, modals, and `18 px` mobile checkboxes (`0` decimal float literals).
  2. **Interactive `Chiral16` / `FermatECC16` Fault-Injector Matrix Widget (`DQF.ui.mountEccStrip`):** Extracted clickable bit-flip grid + `[< Bit]`, `[Bit >]`, `[Heal H]` single-bit syndrome repair UI supporting both `0x...` variable-length rails and `0xR5...` 48-bit Radix-5/Direct-15 frames (compact workbench & `.byte-box` datasheet modes).
  3. **Zero-Trig `HELIX_SIN_Q64` 3D Pointer-Drag Viewport (`DQF.ui.createOrbitViewport`):** Extracted `setPointerCapture` touch/mouse yaw-pitch orbit camera, Arrow-key stepping, and `requestAnimationFrame` coalesced `project3D` loop.
  4. **Offline `file://` CSV / TSV + `Wire48` Cartridge I/O Brick (`src/csv_cartridge.js` -> `@dqf/csv-cartridge`):** Extracted bijective `#META` / `#AXIS` / `#GATE` / `#ENV` / `#INTERF` RFC-4180 SISO codec, `location.protocol !== "file:"` offline-first loader (zero `file://` CORS errors), `Load CSV` (`Alt+O`), `Paste CSV`, `Export CSV` (`Alt+E`), `Copy TSV` (`Alt+C`), and two-way `Wire48` row sealing & 1-bit cell self-healing.
  5. **Standardized `S20` FIR & `4142 bps` / `135 deg` Preload Gauge Widget (`DQF.ui.mountPreloadGauge`):** Extracted the `(-1, 1)` `4142 bps` preload track, `Tick-3` (`135 deg`) breaker indicator, and 8-tap `dqf8TickDcZ2` bar strip, and piloted all shared UI bricks + `@dqf-css` skin on `rosetta_solver.html`.
- [x] **4-Channel Modular Source Cartridges (`0 deg` Kernel / `90 deg` Controller / `180 deg` Data / `270 deg` Skin -> Single Offline `.html`):**
  1. [x] Added `/* @dqf-css <path.css> */` and `/* @dqf-html <path.html> */` (`<!-- @dqf-html <path.html> -->`) directives to `tools/build_standalone.py` and enforced zero decimal float literals inside `.css` / `<style>` blocks via `tools/dqf_static_audit.py --check-css-dom`.
  2. [x] Piloted full 4-part template decomposition (`src/skins/workbench.css` + `Chiral16` `apps/rosetta_solver/data.js` + `apps/rosetta_solver/view.html` + `90 deg` `apps/rosetta_solver/controller.js` + 45-line `rosetta_solver.template.html` manifest) on `rosetta_solver` while preserving 100% single-file `file://` offline execution and Google Drive auto-sync.
  3. [ ] Incrementally migrate remaining standalone apps (`AN-01..AN-03`, `dqf_molecular_workbench.html`, `dqf_orbital_planner.html`, `dqf_kinematic_trainer.html`, `dqf_spin_bond_scope.html`) onto shared skins and 4-part cartridges as each is touched.
- [x] **Action-First Top Bar, Zone-Banked `#N` Pin Callouts, `Focus / Studio / Bench` CSS Views & 3-Layer Shortcut Engine (`src/ui_studio.js` v2):**
  1. **Action-First `<= 48 px` Command Bar & `Focus / Studio / Bench` Views (`Alt+1/2/3`, `DQF.ui.initViews`):** Single slim top bar (`_dqf` status dot, Tab & View switchers, Skin pill `Alt+S`, Lexicon pill `Alt+L`, `⌘K` `Ctrl+K`, `#N` `Alt+N`, `⋯` overflow popover) placing Primary Input + Action + Primary Output above the fold on Screen 1, with pure-CSS `Focus` (`< 760 px` mobile default), `Studio` (desktop default), and `Bench` (deep diagnostics) tiers.
  2. **Zone-Banked `#N` UI Pin Callout Overlay (`DQF.ui.initPinOverlay`, `Alt+N`) & `DQF.ui.pinMap()`:** Zero-layout-shift fixed Set-of-Mark micro-badges (`#01..#19` Header/Nav, `#20..#39` Ingress, `#40..#59` Egress, `#60..#79` Decoder/Telemetry) piloted across `60` controls on `rosetta_solver.html` + Gear-3 `<= 48 px` command-bar assertions.
  3. **3-Layer Universal Shortcut Engine (`DQF.ui.initShortcuts` & `DQF.ui.scoreFuzzyInt`):** Declarative `data-key="..."` attributes (auto-building the `[?]` shortcut modal from live DOM), `#NN` 2-digit pin chords (auto-elevating `Focus -> Studio -> Bench` when targeting deeper pins), and a zero-float `Ctrl+K` / `/` fuzzy command bar.
- [x] **`_ / # / @` Datum-Grounded Code Standard & `@dqf/problem-solver` Brick (`src/siso_bus.js`, `src/problem_solver.js`, `docs/DQF_PROBLEM_SOLVING_PROCESS.md`):**
  - Added `DQF.registerData` (`Chiral16`-verified bundle registry) and `DQF.registerApp({ id, datum, init, verify, actions, pinMap })` (with explicit `datum()` `#@(0,0)` ground-state reset and zero free-floating `window.*` globals) in `src/siso_bus.js`, and built `src/problem_solver.js` (`@dqf/problem-solver` Brick 5D: bijective 4-pin `Z[sqrt(2)]` <-> `0xR5` 48-bit codec, `7,801`-stem `@dqf/kinematic-lexicon` force extractor, `4142 bps` `DropGate` return-thread subtraction, `L12` `T0..T3` gate selection, and 7-skin `@dqf/domain-skin` synthesis).
- [ ] **Cross-Language Python Mirror, Legacy Zero-Float Cleanup & GitHub Actions PR CI Gate (`python/`, `benchmarks/`, `docs/`, `.github/workflows/dqf_gate.yml`):**
  1. Mirror modular `src/*.js` SISO bricks in `python/z2_alu.py` and run `python3 tests/run_bench.py` automatically on GitHub Pull Requests.
  2. Convert legacy `perf_counter()` float timing formatters in `python/dqf6_*.py` and `benchmarks/` (`23` pre-modular files) to integer `time.monotonic_ns()` / basis-point formatting, and reconcile minor markdown prose differences in `docs/01..03_*.md`.
