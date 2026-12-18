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
- [x] **`@dqf/kinematic-lexicon` (Brick 4A), `@dqf/bare-prose` & 6-Subset Master Atlas:** 29-bit `Int32` packed kinematic classifier (`1,889` built-in stems, `153` phrasals, `166` irregulars, 3-token homograph stencil, 68 sub-role glosses), zero-echo `@dqf/prng-weyl` narrative bridge, and zero-float WordNet 3.0 Master Lexicon Atlas (`tools/mine_kinematic_lexicon.py`, `lexicons/dqf_master_lexicon_atlas.json`, `Chiral16 #5B91`, `7,801` total stems across 6 selectable packs) (`src/kinematic_lexicon.js`, `src/bare_prose.js`, `src/prng_weyl.js`).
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
- [ ] **`AN-03` — Special-Form Multi-Limb Arithmetic & Deterministic Primality (`src/apps/an03_z2_special_form_primes.template.html` -> `web/an03_z2_special_form_primes.html`):** Computational number-theory technical note showcasing `@dqf/zint-wasm`, `@dqf/nafrho`, and `@dqf/prime-kernel` (`L05` Pell rails, Solinas `BLS75` fast reduction, deterministic Proth / Pocklington / Morrison-Lucas proofs at `512..2048` bits) with explicit formal scope boundaries vs. general arbitrary-modulus Montgomery reduction.

---

## 5. Build Pipeline, Cross-Language Parity & Archival Release
**Targets:** `tools/build_standalone.py`, `tools/dqf_static_audit.py`, `tests/verify_siso_bricks.js`, `python/`, `release/`
- [x] **Zero-Dependency Single-HTML Compiler & 3-Gear Verification Harness (`tools/build_standalone.py`, `tools/dqf_static_audit.py`, `tests/verify_siso_bricks.js`, `tests/verify_ui_headless.py`, `tests/run_bench.py`):**
  - Gear 1 (`< 50 ms`): `CORE+UI STRICT` JS/Python/CSS zero-float, zero-`BigInt`, zero-external-dep & static HTML DOM-ID cross-reference gate (`--check-css-dom`).
  - Gear 2 (`~350 ms` `--brick=<id>`, `~1.3 s` `--fast`, `~15 s` `--full`): `12/12` SISO brick, `5,920/5,920` 1-bit wire healing, `AN-01`/`AN-02`, and deterministic `@dqf/prng-weyl` ceiling-boundary / `S20` rewind / 5-rail ECC property fuzzer.
  - Gear 3 (`~5 s`): Headless Chromium `file://` boot & mobile `390x844` / desktop `1280x800` bounding-box geometry gate (`tests/verify_ui_headless.py`).
- [x] **Zenodo `v12.55` Archival Deposit Package (`release/zenodo_v12.55/`, Concept DOI `10.5281/zenodo.21313555`):** Staged 10-file reproducible release (`01..05` datasheets & technical PDFs, `06..07` standalone `AN-01`/`AN-02` HTML testbenches, `08` IEEE 1364-2005 Verilog RTL, `09` Rosetta `v6.2` spec, `10` 54-file modular SISO & CLI verifier archive, plus `ZENODO_DEPOSIT_METADATA.md` & `.zenodo.json`).
- [ ] **4-Channel Modular Source Cartridges (`0 deg` Kernel / `90 deg` Controller / `180 deg` Data / `270 deg` Skin -> Single Offline `.html`):**
  1. Add `/* @dqf-css <path.css> */` and `/* @dqf-html <path.html> */` directives to `tools/build_standalone.py`, extend `tools/dqf_static_audit.py` to enforce zero decimal float literals inside `.css` / `<style>` blocks, and extract shared zero-float skins (`src/skins/datasheet.css` for IEEE `AN-01..AN-03` and `src/skins/workbench.css` for research sandboxes).
  2. Pilot modular 4-part template decomposition (`style` + `Chiral16` `data` + `view` + `90 deg` `controller` + ~25-line `.template.html` manifest) on `rosetta_solver` while preserving 100% single-file `file://` offline execution and Google Drive auto-sync.
  3. Incrementally migrate remaining standalone apps (`AN-03`, `dqf_molecular_workbench.html`, `dqf_orbital_planner.html`, `dqf_kinematic_trainer.html`, `dqf_spin_bond_scope.html`) onto shared skins and modular source cartridges as each is touched.
- [ ] **Zone-Banked `#N` UI Pin Callout Overlay (`src/ui_studio.js` -> `DQF.ui.initPinOverlay`, `Alt+N` / `[# Pins]`):**
  - Add a zero-layout-shift toggleable Set-of-Mark X-ray overlay (`off` by default on outward `AN-01..AN-03`, `localStorage`-persisted in research sandboxes) tagging actionable controls & landmark panels (`button, select, textarea, input, [role="tab"], [data-pin]`, skipping dense `.bit-cell` matrices).
  - Number controls by stable architectural zone banks (`#01..#19` Header & Nav, `#20..#39` Primary Input/Encoder, `#40..#59` Output/Decoder & Healer, `#60..#79` Active Modal/Drawer) and expose `DQF.ui.pinMap()` (`#N <-> DOM id`) for mobile chat troubleshooting and Gear-3 headless UI assertions.
- [ ] **Action-First Top Bar, `Focus / Studio / Bench` CSS Views & 100% Universal Shortcut Engine (`src/ui_studio.js` + `src/skins/workbench.css`):**
  1. **Action-First "Above-the-Fold" Hierarchy:** Replace multi-row sticky badge headers with a single slim command bar (`<= 48 px`: `_dqf` title + `17/17` status dot, View switcher, primary domain modal trigger, `Ctrl+K`, and one `[...]` overflow popover for secondary toggles), placing **Primary Input + inline Rail/Preset dropdown + Action button + Primary Output** immediately at the top of Screen 1 with zero scrolling.
  2. **Zero-Duplication CSS Views (`body[data-view="focus | studio | bench"]` + `data-tier`):** Switch instantaneously in CSS between **`Focus` (`Alt+1`)** (default on mobile `< 760 px`: core Input -> Action -> Output only), **`Studio` (`Alt+2`)** (default on desktop: adds 4-Tap partition bar, token stream, and 3D `HELIX_SIN_Q64` scope), and **`Bench` (`Alt+3`)** (deep diagnostics: 192-bit fault injector, noun/verb tables, `L02` trace, `ZLQ-12` linter).
  3. **3-Layer Universal Shortcut Engine (`DQF.ui.initShortcuts`):** Combine declarative `data-key="..."` attributes (auto-generating the `[?]` shortcut modal directly from the live DOM with zero doc drift), **`#` + 2-digit Pin Chords** (`#05`, `#24`, `#62` to focus/click 100% of tagged controls from the keyboard), and a ~45-line zero-float **`Ctrl+K` / `/` Fuzzy Command Bar** to trigger any action, preset, rail, or view by name.
- [ ] **`_ / # / @` Datum-Grounded Code & Zone Placement Standard (`src/siso_bus.js`, `src/ui_studio.js`, `tools/dqf_static_audit.py`):**
  1. **`_` Base Bus & `#@(0,0)` App Contract (Zero Free-Floating Globals):** Mount all modules onto `DQF` via `DQF.registerBrick` (`0 deg` math), `DQF.registerData({ id, tag16, schema, payload })` (`180 deg` `Chiral16`-verified data cartridges), and `DQF.registerApp({ id, datum, init, verify, actions, pinMap })` (`90 deg` app controller with explicit `datum()` `#@(0,0)` ground-state reset), eliminating ad-hoc `window.*` globals and orphan IIFEs.
  2. **`#` Canonical File & Page Zone Lattice:** Keep `src/*.js` brick paths stable while standardizing app sources under `apps/<app_id>/` (`<app>.template.html`, `<app>.view.html`, `<app>.controller.js`, `<app>.data.json`), shared skins in `src/skins/{workbench,datasheet}.css` (dyadic integer spacing `4 / 8 / 12 / 16 / 24 px`, zero free-floating inline layout styles), read-only build outputs in `web/*.html`, and 4 fixed page zones (**Zone 0** `#01..#19` Top Command Bar, **Zone 1** `#20..#39` Ingress, **Zone 2** `#40..#59` Egress, **Zone 3** `#60..#79` Telemetry/Modals).
  3. **`@` Anchored Identifiers & `!` Gear-1 Audit Gate:** Standardize zone-prefixed DOM IDs (`z0-*`, `z1-*`, `z2-*`, `z3-*`) and backward-compatible `dqf.<app_id>.<key>.v1` `localStorage` keys, and teach `dqf_static_audit.py` to flag unanchored `window.*` globals, hand-edited `web/*.html` build outputs, and missing `DQF.registerApp` / `datum()` hooks.
- [ ] **Cross-Language Python Mirror & GitHub Actions PR CI Gate (`python/z2_alu.py` + `.github/workflows/dqf_gate.yml`):** Mirror the modular `src/*.js` SISO API in zero-dependency Python and run `python3 tests/run_bench.py` automatically on GitHub Pull Requests.
- [ ] **Legacy Python Timing/Baseline Zero-Float Cleanup & Public `docs/` Mirror Sync (`python/`, `benchmarks/`, `docs/`):**
  1. Convert legacy `perf_counter()` float timing formatters and baseline comparison scripts in `python/dqf6_*.py` and `benchmarks/` (`23` pre-modular files) to integer `time.monotonic_ns()` / basis-point formatting so `dqf_static_audit.py python/ benchmarks/` passes `CORE+UI STRICT` with `0` violations.
  2. Reconcile minor markdown prose differences in `docs/01..03_*.md` and `docs/README.md` between `dqf-private` and public `dqf` (while keeping `patent/*.docx` and `data/` strictly private).
