# DQF Architectural Design Principles & Native Operator Contract

**Baseline:** Discrete Quadrature Framework (`DQF v12.55+` / `Rosetta _dqf 6.2`, `L01..L12 + EXT`, `S08..S39`) & Modular SISO Bus v2 (`src/siso_bus.js`, `30/30` Core Bricks)
**Scope:** Mandatory architectural contract for all core modules, WebAssembly/JS kernels (`dqf_core.js`, `createDqfCore`), Python engines (`dqf6_core.py`, `dqf_bitboard.py`), worker pools, UI telemetry scopes, and cross-domain labs.

---

## 1. Purpose: Native Synthesis Over Textbook Bolt-Ons

Conventional software defaults to IEEE-754 floats, heap-allocated `BigInt` primitives, irreversible lossy filters, and ad-hoc empirical weights. Taking a textbook floating-point or logarithmic heuristic and rounding its output via `Math.trunc()` at the end **violates DQF architecture**—it hides irreversible precision drift behind an integer cast.

Every algorithm, state machine, search heuristic, worker pipeline, and visualizer in this workspace must be synthesized natively from **quadratic-integer register pairs** `(a, b)` representing $a + b\sqrt{2} \in \mathbb{Z}[\sqrt{2}]$, flat limb arrays, reversible micro-ops, and closed algebraic partitions of unity.

---

## 2. Non-Negotiable Hardware & Runtime Invariants

1. **Zero Continuous Math (`ContinuousMath == 0`) — Kernel AND UI:**
   * Strictly forbidden across all kernel, worker, and UI rendering paths: `Math.sqrt`, `Math.cbrt`, `Math.hypot`, `Math.log`, `Math.log2`, `Math.log10`, `Math.exp`, `Math.pow`, `Math.sin`, `Math.cos`, `Math.tan`, `Math.atan2`, `Math.acos`, `Math.asin`, `Math.PI`, `Math.E`, `Math.random`, and `parseFloat`.
   * **UI/Formatting Zero-Float Guard:** Do **not** use `.toFixed(...)`, float division (`a / b` without `Math.trunc`), or decimal pixel multipliers (e.g., `1.8 * sc`, `0.72`) in UI scopes or formatters. Format tenths/percentages via integer basis points and `Math.trunc((num * 100 + (den >> 1)) / den)` (`fmtPctTenths` / `fmtUnitBps`), and compute log10 digit estimates via integer `30103 / 100000` rational scaling (`approxDecimalDigits53`).
2. **Zero Native `BigInt` (`BigInt == 0`):**
   * Native JS `BigInt(...)`, `BigUint64Array`, `BigInt64Array`, and `123n` literals are strictly forbidden.
   * Follow the **3-Tier Zero-BigInt Memory Hierarchy** from `dqf_core.js`:
     * **Tier 1 (`NafRho`):** Zero-alloc `Int32Array` / `Int8Array` sparse $\rho$-shells ($\rho = (0, 1)$, non-adjacent $c_d c_{d+2} = 0$, Leapfrog Carry $2\rho^d \to \rho^{d+2}$) with $O(D_{\text{snap}})$ `Chiral16` evaluation via `& 15` ($\bmod\ 257$) and `& 31` ($\bmod\ 65537$) bitmasks.
     * **Tier 2A (`WasmALU`):** Self-assembled zero-compiler inline WebAssembly bytecode over flat `Uint32Array` linear RAM using hardware `i64.mul` / `i64.add` carry chains, Karatsuba (`karPadLen`), and $O(K \cdot L)$ **Sparse Signed Word-NAF** Montgomery reduction (collapsing both `0x00000000` and `0xFFFFFFFF` limb runs).
     * **Tier 2B (`ProthNTT` & `ZInt`):** Self-seeded 3-prime `0x40` Proth Number-Theoretic Transform ($P_0 = 25\cdot 2^{20}+1$, $P_1 = 27\cdot 2^{20}+1$, $P_2 = 67\cdot 2^{20}+1$, all $< 94,906,265$) for $>2048$-limb products, backed by signed `Uint32Array` `ZInt` with base-$10^6$ decimal readout.
3. **53-Bit Exact Square Ceiling & Split-16 Limb Guard:**
   * Any JS `Number` modular multiplication or wheel-stride product must respect the IEEE-754 exact integer square ceiling `94,906,265` ($94,906,265^2 \le 2^{53} - 1$).
   * When multiplying two 32-bit words in pure JS fallback paths, always split into 16-bit halves (`lo = w & 0xFFFF`, `hi = w >>> 16`) or use `Math.imul` so intermediate products never exceed $2^{53} - 1$.
   * In `cmpZ2Num(a, b, c, d)`, $|\Delta a|$ and $|\Delta b|$ must remain $\le 67,108,863$ (or arithmetic right-shift `>> 8` symmetrically above that bound) so $(\Delta a)^2 - 2(\Delta b)^2$ never overflows.
4. **WebCrypto / Deterministic Integer Entropy Only:**
   * Never call `Math.random()`. Use `crypto.getRandomValues(new Uint32Array(1))` for randomized control baselines/fuzzers, and deterministic 32-bit `xorshift` / Fermat-17 Weyl sequences for reproducible engine state, Zobrist keys, and Arena seeds.
5. **Zero External Runtime Dependencies:**
   * Standalone `.html` deliverables must execute 100% offline (`file://` and air-gapped sandboxes) with zero CDN links, zero external `<script src="...">` or `<link rel="stylesheet">` tags, and automatic `Direct Mode` fallback when `file://` blocks Web Worker `Blob` URLs.

---

## 3. SISO (Single-Input Single-Output) Transceiver & Concurrency Directive

1. **Stateless Single-Frame Ingress / Egress:**
   * Every DQF engine stage, Web Worker task, and wire codec (`0x00..0x56`, `0x38`, `48b` Chess ply wire) must operate as a pure **SISO transceiver**—accepting one self-contained register tuple or stateless wire descriptor (`[tag16_hi, tag16_lo, hdr, ULEB128_params...]`) and emitting one deterministic output frame with zero hidden global state affecting mathematical truth.
2. **Self-Contained Worker Factory Serialization (`installKernel.toString()`):**
   * Encapsulate the entire Layer-1 kernel inside a pure, zero-DOM factory function (`installKernel(env)` / `createDqfCore()`) with zero outer-scope closures so identical source serializes cleanly into `Blob` Web Workers, Node/CLI verification hooks, and main-thread fallback.
3. **Domain-Skin Stripping on Ingress (`(2, -1)\` Drain):**
   * Domain adapters strip `58.58%` `(2, -1)\` surface skin (FEN strings, PGN tokens, decimal text, UI labels) at the boundary into bare `(a, b)` pairs or `Uint32Array` `[lo, hi]` limbs, compute strictly in integer registers, and format human skin only on egress.
4. **$90^\circ$ Orthogonal Channel Isolation & Antiparallel Duplex Strands:**
   * Separate forward drive (`0°`), orthogonal telemetry/readout (`90°`, `rAF`-coalesced UI scopes that drop frames rather than stalling workers), `S38` division-free time-reversal (`180°`), and sibling/hot-reserve recharge (`270°`).
   * Track bidirectional history along counter-rotating antiparallel strands (`5'->3'` `strandL` Entry/Pinpoint `[Types 2, 1]` vs. `3'->5'` `strandR` Exit/Interior `[Types 3, 4]`), using **3'->5' Exonuclease Proofreading** (back-stepping from the last verified low-drift anchor) before dropping out of phase lock.
5. **Zero-Stall `SharedArrayBuffer` Epoch Cancellation (`Atomics.load`):**
   * Multi-worker pools and deep budget searches (`8k`/`24k` chess search, 7-worker ladder races) should check an `Int32Array(SharedArrayBuffer)` epoch counter (`Atomics.load(cancelArr, slotId) !== cancelEpoch`) every $N$ iterations for sub-millisecond soft-cancellation without `Worker.terminate()` respawn thrashing, falling back cleanly to segmented chunks when `SharedArrayBuffer` is unavailable.

---

## 4. The Complete Native DQF Operator Catalog (Bolt-On Replacement Matrix)

Whenever a problem tempts a standard CS heuristic, synthesize from these verified `v12.30`/`v12.46` operators:

| Engineering Need | Forbidden Textbook Bolt-On | Required Native DQF Mechanism (`v12.46` Reference) |
| :--- | :--- | :--- |
| **$45^\circ$ Rotation / $\sqrt{2}$ Scaling** | `x * Math.SQRT2`, `Math.cos(Math.PI/4)`, CORDIC float gain | Dual-integer `(a, b)` wire-swap + 1-bit shift: `*(0, 1)` $\mapsto$ `(b << 1, a)` (`P0_inv`); `/(0, 1)` on even `a` $\mapsto$ `(b, a >> 1)` (`P0`). |
| **Threshold & 4-Band Saturation** | `used / cap >= 0.4142` or float ratios | `cmpZ2Num` & `L12_EXT_4BAND` integer squares: `satAtLeastPreload` (`(used + cap)^2 >= 2*cap^2` for `(-1, 1)`) and `satAtLeastGearUp` (`32*cap^2 >= (6*cap - used)^2` for `(6, -4)`), triggering `aExp + 1` band shift. |
| **Silver-Ratio Stepping** | `Math.round(span * (Math.sqrt(2) - 1))` | `silverStepExact(span)` (`((isqrt53(8 * span * span) + 1) >> 1) - span`, exact for `span <= 33,554,431`), **Ammann-Beenker Quasicrystal Word** (`L -> LSL`, `S -> L`, Pell-239 length), or low-discrepancy `(step * 985 + 408) % 2378` Weyl rebound. |
| **Integer Square Root** | `Math.floor(Math.sqrt(n))` | 27-step shift-subtract hardware `isqrt53(n)` for 53-bit integers, or limb-shifted `isqrt(ZInt)`. |
| **2D/3D Canvas & SVG Projection** | `Math.sin`, `Math.cos`, `ctx.arc(..., 2*Math.PI)` | 65-entry discrete quarter-wave table `HELIX_SIN_Q64` (`256` steps/circle, `scale = 1024`, `cos(k) = sin(k + 64)`), polygonal `polyArc256` / `polyDisc` rendering (zero `Math.PI`), and integer cubic easing `1000 - ((rem^3 * 1000) / dur^3)`. |
| **Signal Damping & Loop Control** | Float EMA / PID (`0.828*y`, float integral) | 24-bit bounded 8-tap `dqf8TickDcZ2` (`S20` FIR, peak $< 2^{23}-1$), `dcZ2ToCenti` 8-step binary-search quantizer, `7/12` `S19` integer loop-integrator decay (`Math.trunc((prevIE * 7) / 12)`), and `S38` division-free `stepZ2DcRev` rewind. |
| **Resource / Weight Partitioning** | Ad-hoc float weights (`0.58 / 0.24 / 0.18`) | Exact Telescoping Partition of Unity: `(1, 0) == (2, -1) + (-4, 3) + (10, -7) + (-7, 5)` (`Bulk + Cushion + Polar + Bare Seed`, where `(10, -7) + (-7, 5) == (3, -2)` Pilot). |
| **Stencil & Topology Classification** | Ad-hoc neighbor heuristics | **16-State Mirror-Symmetric 5-Slot Stencil `[l2, l1, ●, r1, r2]`:** Classifies every coordinate into 4 primary gates (`1:[█●█] Pinpoint`, `2:[█●○] Entry`, `3:[○●█] Exit`, `4:[○●○] Interior`) and 16 subtypes (`11..14`, `21..24`, `31..34`, `41..44`) with halo-padded buffers. |
| **Candidate / Move Ordering** | Linear `0..63` scan or random tie-break | Fermat-17 Vernier `PLL_64` (`[0, 6, 17, 34, 51, 1, ...]`, `4 * 17 == +4 mod 64`) + 4-step Moat-Shoreline score + **`WC_COMP` Watson-Crick Complementary Subtype Tie-Breaker** (`12<->13`, `21<->31`, `22<->32`, `23<->33`, `24<->34`, `42<->43`). |
| **Batch Pre-Filtering** | Sequential trial division loops | **Fractal Product-Remainder Tree (`fractalProdRemFilter`):** Bottom-up binary product tree paired with top-down remainder tree to batch-eliminate dead candidates before heavy modular/search calls. |
| **Tree Pruning & Watchdogs** | `Math.log(d) * Math.log(m)` LMR | Sieve-Gate LMR (exempting `[█●█]` `G1` Pinpoints and `P0` tactical forcing moves) + **Tick-3 (`135°`) `PhaseWatchdog135`** clamping unverified 3-hop chains (`(-58, 41) < 0`) prior to $180^\circ$ inversion. |
| **Packet Framing & Error Repair** | Verbose JSON or drop-on-error CRC | Variable-length `ULEB128` integer parameters + 16-bit `Chiral16` Fermat-modulus (`mod 257`, `mod 65537`) syndrome with $O(L)$ single-bit / single-gate local self-healing. |

---

## 5. UI, Ergonomics & Dual-Audience Presentation Rules

1. **Dual-Label Toggle (`Alt+T` — Friendly Plain-English vs. Technical DQF Spec):**
   * Expose major module headers with paired `<span class="f-lbl">Plain-English Engineering Label</span>` and `<span class="t-sub">Technical / DQF Rosetta Spec Label</span>` elements cycled via `Alt+T` (`Dual` / `Friendly` / `Technical`) so conventional ECE/CS reviewers and DQF developers can read the exact same live interface without translation friction.
2. **Keyboard-First Studio Operation & `rAF`-Coalesced 3D Visualization:**
   * Bind every frequent operation (step, mine/climb, undo, flip, gate overlay, 3D azimuth/pitch, fault-bit injection, self-check, CSV/JSON export) to single-key shortcuts documented in an `[Esc]`-closable modal (`?`).
   * Coalesce all 3D canvas/SVG redraws behind `requestAnimationFrame` flags (`rafPending`) so high-frequency worker telemetry never blocks compute threads; provide interactive 3D visualizations of phase slips, overclamp spikes, and blunder pillars so human 3D spatial inspection complements fast 2D machine search.

---

## 6. The 5-Gate Native DQF Litmus Test & Build Protocol

Before merging any feature or shipping a standalone build, verify all five gates:

1. **Datum Grounding (`#@(0, 0)`):** Every register grounds explicitly to `(0, 0)`, and symmetric domain states evaluate to exact `0`.
2. **Closed Conservation:** All split budgets sum algebraically to `(1, 0)` (or an exact integer scale) with zero rounding residue.
3. **Bit-Exact Reversibility (`S38` / Zobrist Parity):** Every forward step (`makeMove`, `makeNullMove`, `stepZ2DcFwd`, `P0..P6`) rewinds bit-for-bit to its starting register and 64-bit Zobrist `[lo, hi]` state.
4. **Galois-Conjugate & Limb Boundedness:** Worst-case bit growth on both $a + b\sqrt{2}$ and its conjugate $a - b\sqrt{2}$ (plus `Uint32Array` carry chains) is proven bounded inside `int24`, `int32`, or `53-bit` limits.
5. **Static Audit + Boot Self-Check (`dqf_static_audit.py` + `[B]`):**
   * Run `python3 dqf_static_audit.py <files...>` with zero violations (`BigInt=0`, `ContinuousMath=0`, `FloatLiteral=0`, `ExternalDeps=0`).
   * Boot with a `<50 ms` deterministic self-check verifying state reversibility, `S20` 24-bit FIR bounds, `S38` zero-residue rewind, and `100%` single-bit `Chiral16` wire healing, while keeping lossless truth benchmarks (`[S]`) strictly separated from lossy pruning (`LMR` / `Null-Move`).

---

## 7. Modular SISO Bus v2, Zero-Float Audio/Music & Operational Guardrails (`v12.55+`)

1. **Base (`_`) + Interface (`|`) Port Binding Without Hot-Loop Jitter (`src/siso_bus.js`):**
   * Declare dependencies explicitly via `DQF.defineBrick({ id, requires, optional, doc, datum, create }, installerFn)` and bind frozen port facades once at mount time (`ports[id]`) rather than resolving port strings inside inner loops. Cross high-rate audio, search, and sieve boundaries in `TypedArray` block frames (`Int32Array` `int24` PCM blocks, `Uint8Array` wires).
   * Resolve load-order optional dependencies (such as `z2_alu -> zint.uleb128` across `D53` 53-bit vs. multi-limb builds) through the 1-slot integer epoch cache `ports.optional(id)` (invalidated only when `brickOrder.length` increments), and retain `hitLegacyOpaque` fallback inside `DQF.buildMinimalWorkerSource` whenever an unannotated legacy `registerBrick` node appears in the transitive graph.
   * Keep documentation self-contained inside every brick and cartridge via `doc: { summary, in, out }` (`DQF.describe(id)` / `DQF.catalog()`), enforced at test time in `tests/verify_siso_bricks.js` so zero separate global interface catalog can drift.
   * Enforce Gate 5 (`tools/dqf_static_audit.py --check-siso-seams`) on all migrated `src/*.js` bricks (`NO_DIRECT_SIBLING_REACH` on `DQF.<sibling>` and `NO_RAW_HOST_IO_IN_BRICK`, routing storage, clipboard, files, and PCM audio strictly through `src/host_bridge.js`).

2. **Unified `<template>` Cartridge Deck & Scoped Mount Teardown (`src/ui_studio.js`, `tools/build_standalone.py --deck`):**
   * Compile modular 4-channel cartridges (`view.html`, `data.js`, `controller.js`, `workbench.css`) simultaneously as standalone offline `file://` `.html` files and into the shared-kernel `web/dqf_deck.html` shell (`<template id="tpl-app-...">` hot-swapped via `DQF.mountApp`).
   * Wrap cartridge DOM initialization inside `DQF.ui.beginMountScope()` so window event listeners, `#N` Set-of-Mark pin overlays, and scoped `<style>` blocks tear down with zero leaks on hot-swap.

3. **Galois-Conjugate Audio Stability & 3-Tier Recursive `L02` Harmony (`src/music_lattice.js`):**
   * **Galois-Conjugate Feedback Trap:** Never multiply raw un-normalized `(a, b)` resonator state directly by `(-1, 1)` ($\sqrt{2} - 1$): while its real value is `< 1`, its Galois conjugate $(-1 - \sqrt{2})$ has magnitude `> 2.41` and diverges exponentially. Damp waveguides using convergent Pell integer ratios (`13860 / 19601`) paired with the bounded `S20` 8-tap FIR (`<= 8,388,607` `int24`), and hand signed 24-bit `RIFF/WAVE` buffers to `host.pcm_int24` (`decodeAudioData` converts `int24 -> DAC` strictly at the hardware edge with integer `Date.now()` playhead tracking).
   * **Recursive `Phrase ⊂ Progression ⊂ Song` Unwinding:** Unwinding a single `Z[sqrt(2)]` seed `(A_c, B_c)` down `L02` generates functional chord progressions (`A*B > 0` Otonal Just Major `4:5:6`, `A*B < 0` Utonal Just Minor `10:12:15`, pre-tonic `V` Septimal `4:5:6:7` `V7`, `(1,1) = I`, `(1,-1) = i`) folded into `[tonic, 2*tonic)` for parsimonious voice-leading; applying `Z[sqrt(2)]` operators (`Id`, Galois `Conj`, Pell `*(1,1)`, `Home`) directly to the progression seed composes multi-section songs (`dqf.chord_progression` -> `dqf.orbital_song`).

4. **Disjoint 48-Bit `0xR5` Sub-Spaces & `0xDB` Causal Agent Chains (`src/wire_ecc.js`, `src/agent_link.js`):**
   * When adding new payload modes to 48-bit `0xR5` `FermatECC16` frames (such as `signed_gap` `[-5440..5439]^2` for `> 13`-hop musical intervals), allocate integer windows strictly above existing `direct15` (`[0..32767]^2`) and `radix5` ceilings so 1-bit syndrome repair stays collision-free.
   * Use frame header `0xDB` (`11011011`, `HD >= 2` from `0xD6..0xD8` and `0x00..0x56`) for inter-agent causal `prevTag16` `Chiral16` chaining, `Tick-3` (`135 deg`) 3-hop unanchored delegation clamping (`DQF.chainPorts`), and zero-snapshot `S20` (`stepDcRev`) turn rollback.

5. **3-Tier SISO Verification, Cloud Handoff & Mobile Hosting Hygiene:**
   * **3-Tier Verification Cadence:** Run `tests/run_bench.py --changed` (`~300 ms`) per edit, `--fast --with-ui` (`~16 s`, zero-`npm` Node `--remote-debugging-pipe` Chrome CDP at `390x844` & `1280x800`) pre-commit, and reserve the exhaustive `6,016/6,016` bit-by-bit wire-healing & `2048`-bit proof sweep (`--full`) for PR offboarding or wire/ECC/limb edits.
   * **Resilient Google Docs / Drive Handoff (`tools/check_handoff_dirty.py`):** Hash `gdocs readonly read --comments=false` (`docs.googleapis.com`) as the primary dirty-bit signal with `gdrive readonly ls` as best-effort fallback to ride through transient shared-project Drive `403 rateLimitExceeded` windows; apply `gdocs mutate sed` one literal expression per invocation (never multi-expression `--first` batches) to preserve UTF-16 comment anchors; and in `AGY_UNATTENDED` scheduled runs use `gmail mutate create-draft` + `gdocs` status tags/comments.
   * **Mobile Preview vs. Hosted Sandboxes:** SHA-256 delta-sync all `.html` outputs to `DQF - Mobile HTML` (`tools/sync_drive_html.py`), and host interactive family/mobile sandboxes that require WebAudio/Workers on isolated public GitHub Pages repos (`bryadams706/dqf-chess` -> `https://bryadams706.github.io/dqf-chess/`) with standalone `← Suite Hub` auto-hide guards so `https://bryadams706.github.io/dqf/` remains 100% single-discipline academic.
