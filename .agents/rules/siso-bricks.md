---
trigger: glob
globs: "src/**/*.js,packs/**/*.js,tools/**/*.js,tests/**/*.js"
description: "Rosetta.txt-First native synthesis (zero legacy textbook emulation), 0-degree SISO brick invariants (src/*.js, packs/*.pack.js), zero-allocation inner loops, stepper stepRev bijection law, and the 5 DQF Mathematical Caveats."
---

# 0-Degree SISO Brick & Algebraic Reversal Rules (`src/*.js`)

0. **Mandatory `docs/DQF - Rosetta.txt`-First Native Synthesis (`ROSETTA-FIRST` / `AGENTS.md` Rule 12):**
   - Before writing or extending any `0-deg` brick, run `node tools/preflight_context.js --rosetta <KERNEL|L01..L12|S08..S39|keyword>` and derive the mechanism directly from `docs/DQF - Rosetta.txt` algebraic laws (`[KERNEL]` `L01` `[5858, 2426, 1005, 711] bps` unity taps, `L02` `Phi_s` remainder-conserving shifts, `[S20]` reversible dampers, `[S27]+[S38]` `det == 1` symplectic rotors & Chebyshev standing-wave harmonics, `[S17]` `Word_239` quasicrystal scatter, `[L12_EXT_4BAND]` 4-band cushion routers, Line 12 Galois `(a, +-b)` conjugation).
   - Never emulate historical textbook continuous DSP/CS pipelines via `Math.trunc` integer wrappers, and keep `doc` strings free of legacy textbook method labels so agent context remains 100% pure DQF.

0B. **Closed Bidirectional Orbital Transducer Law, Closed-Feedback `DQF.duplexOrbit` & Strict `DQF.assertOrbitalPort` Domain Gates (`ORBITAL-DUPLEX` / `CLASS-39..41`):**
   - Treat waves, filters, control loops, sieves, and solvers as projections of a **closed bidirectional multi-rotor orbit** (`#@(0, 0) <-> Orbit <-> #@(0, 0)`, e.g. `dqf.orbital_wave_transducer`, `dqf.orbit_couple`, `DQF.duplexLoop`, `DQF.duplexOrbit`, and `SB1` `dqf.sieve_kitter` zero-bitmask `[S20]` `dcA % 2` stream splitters), never as 1-way linear pipelines with lossy hardcoded `decode()` reset stubs.
   - Use `DQF.duplexOrbit` whenever `CLK_beta` `[KERNEL]` `(3,-2)%` (`1716 bps`) `S20` pilot feedback steers `plantState` (`0-LSB` reversible from `state.dc` with `0` receipt snapshots, `CLASS-41`).
   - Order reversible variable-frequency steps (`[S19]` relaxation before rotor shear; `[S17]` `Word_239` `+90 deg` `(x,y)->(-y,x)` swaps before rotor shear) so `stepRev` inverts sample-by-sample to `0 LSB` with zero stored wave buffers, and recover Galois `railB` to `0 LSB` via `floor((65536 * bSqrt2 + 92681) / 92682)` after pre-projection headroom regulation.
   - Validate all external port frames via `DQF.assertOrbitalPort(brickId, frame, tag, fieldSpecs)`: throw `RangeError` on any out-of-range `[min, max]` integer, non-`10000` `unitySplitBps4`, float, `NaN`, or `-0` (never silently coerce invalid external inputs with `clampInt`).
   - **`.dqf` AOT Source-of-Truth (`RAW_BLOCK == 0`):** Every `src/*.js` and `packs/*.pack.js` file is `@dqf-generated-from` its authoritative `src/dqf/**/*.dqf` unit—always edit the `.dqf` unit and run `python tools/dqfc.py seal <unit>` + `python tools/dqfc.py compile <unit> --verify-rosetta` (never hand-edit generated JS).
   - **Domain-Blind Layer-0 Bare-Seed Pressure Fence (`CLASS-40`):** Keep Layer-0 kinematic/pressure atoms (`src/rosetta_atoms.js`: `dqf.osc_rotor`, `dqf.env_s20`, `dqf.air_s17`, `dqf.orbit_couple`, `dqf.galois_dac`, plus `dqf.synchro_gear_frame` in `src/synchro_transmission.js`) 100% free of domain nouns (`freqTenths`, `sampleRate`, `bpm`, `pluckNode`, `drumKind`, `vowelId`) and `dqf.music_*` dependencies—express periodicity strictly as dimensionless integer tick ratios `{ ratioNum, ratioDen }` (`0 < 2 * ratioNum < ratioDen`) and translate domain units at outer Layer-1..3 skin adapters (`dqf.music_core.ops.hzTenthsToTickRatio`).

1. **Pure 0-Degree Worker Isolation (`Closures == 0`, `SISO-Seams == 0`, `DOM == 0`):**
   - Register every brick via `DQF.defineBrick({ id, requires, optional, doc, uiSpec, datum, create }, installFn)` so `DQF.buildMinimalWorkerSource([id])` serializes and passes `.verify()` in isolation (`Gate 4L`).
   - Core math/QSP/wire bricks must contain zero `document.*`, `window.*`, `innerHTML`, `localStorage`, `navigator.clipboard`, or `new Blob` calls (`CLASS-19`, `CLASS-20`); route all host side effects through `host.storage`, `host.clipboard`, `host.file_io`, and `host.pcm_int24`.
   - Keep all `src/*.js` files 100% free of `Extended_Pictographic` emojis (`CLASS-09`) and write `\x22` / `\x27` inside `/.../` regex literals (`CLASS-03`).

2. **Zero-Allocation (`*Into`) Register Discipline on Hot Loops:**
   - Reserve `[a, b]` JS array allocations for outer SISO `encode`/`decode` boundaries.
   - Inside `48,000 Hz` QSP loops, `L02` BFS preimage expansions, and multi-bar scans, reuse scalar `(a, b)` variables, pre-allocated `Int32Array(2)` registers (`addInto`, `subInto`, `mulInto`, `p0Into`, `p0InvInto`), or single scratch buffers (`stemL`/`stemR`).

3. **Stepper Bijection Law (`CLASS-21` & Gate 3C):**
   - Every brick of `kind: "stepper"` or `kind: "duplex"` must satisfy exact round-trip reversal: `stepRev(stepFwd(x)) === x` across interior AND clamped boundary coordinates.
   - Never clone full prior state objects into `receipt`: lossless algebraic steppers (`dqf.prng_weyl`, `dqf.s20_damper`, `dqf.ui_q64_trig`, `ui.lens`) invert purely from state/XOR/delta, and quantizing or clamped steppers (`dqf.qsp_filter`, `dqf.interest_scanner`) emit only compact integer transition deltas/residuals (`dVal = next - prev`, `0` at `#@(0,0)` rest) so `stepRev` genuinely couples `bundle.state` with `bundle.receipt`.

4. **Five DQF Mathematical & Hardware-Boundary Caveats:**
   - **Caveat 1 — Galois Conjugate Growth Paradox:** Although `u = (-1, 1) = sqrt(2) - 1` (`~0.4142`) contracts toward `0`, its Galois conjugate `-1 - sqrt(2)` (`~-2.4142`) expands exponentially: by step 22, `u^22 = (131836323, -93222358)`, exceeding both `CEIL_MUL53` (`54,794,158`) and `CEIL_SQ53` (`94,906,265`). Bound recursive `Z[sqrt(2)]` filters via sliding-window cancellation (like `S20`'s 8-tap `(-2,2)^8 * (3,-2)` subtraction) or periodic `L02` reduction.
   - **Caveat 2 — Algebraic Reversal vs. Clamping (`CLASS-21`):** Unreceipted `Math.min(ceil, x + d)` destroys boundary distance above `ceil - d`. Emit the exact applied delta (`deltaApplied = next - prev`) in `receipt` whenever clamping occurs inside a `stepper`.
   - **Caveat 3 — `S38` Tape Asymmetry:** `decode(encode(a, b))` always restores `[a, b]`, whereas `encode(decode(ops))` shortens or alters `ops` if `[P1..P4]` hops violate `S38` Zone-II' sign forcing. Always filter backward `Psi_d` steps through `dqf.l02_tape.ops.s38ForcedSign` whenever `L_rad` tape length conservation is required.
   - **Caveat 4 — 32-Bit Bitwise Shift & Sub-Ceiling Trap (`CLASS-01` & `CLASS-10`):** JS `>>`, `<<`, `>>>`, and `| 0` truncate operands to signed 32-bit `Int32` (`5000000000 >> 1 === 352516352`), and `2 * b^2` overflows `2^53 - 1` above `CEIL_B_NORM53 = 67,108,863`. Restrict bitwise shifts to bounded Q10/Q20/int24 QSP values (`<= 30` bits) with staged `>> 10` shifts, and use explicit `floorShr1` arithmetic on 53-bit coordinates.
   - **Caveat 5 — Norm-Sign Chirality (`N = +-1`):** Multiplying by `(1, 1)` (`N = -1`) or `(0, 1)` (`N' = -2N`) flips `sgn(a^2 - 2*b^2)` (swapping Otonal Right vs. Utonal Left branches). Step magnitude along the same chiral branch with norm-`+1` units `(3, 2)` or `(3, -2)`, reserving `(1, 1)` and `(0, 1)` for intentional chiral flips.
