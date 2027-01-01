# Z2RegisterALU — Multiplier-Free `Z[sqrt(2)]` Register Datapath, Bounded 24-Bit FIR & Reversible State Codecs

[![Zenodo DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25366938.svg)](https://doi.org/10.5281/zenodo.25366938)

**Live Engineering Portal & Interactive Application Notes:** [https://bryadams706.github.io/dqf/](https://bryadams706.github.io/dqf/)  
**Hardware / DSP Datasheet (`AN-01`):** [https://bryadams706.github.io/dqf/web/an01_z2_dsp_datapath.html](https://bryadams706.github.io/dqf/web/an01_z2_dsp_datapath.html)  
**Rollback Netcode & Simulation Datasheet (`AN-02`):** [https://bryadams706.github.io/dqf/web/an02_z2_rollback_physics.html](https://bryadams706.github.io/dqf/web/an02_z2_rollback_physics.html)  
**Special-Form Multi-Limb & Primality Datasheet (`AN-03`):** [https://bryadams706.github.io/dqf/web/an03_z2_special_form_primes.html](https://bryadams706.github.io/dqf/web/an03_z2_special_form_primes.html)  
**Archival DOI (`v12.55`):** [10.5281/zenodo.25366938](https://doi.org/10.5281/zenodo.25366938) (Concept DOI: [10.5281/zenodo.21313555](https://doi.org/10.5281/zenodo.21313555))  
**IP Notice:** Patent Pending — USPTO Provisional Patent Application Nos. `64/109,394` (*Non-Volatile Spintronic Architecture*, filed July 10, 2026) & `64/228,166` (*Multiplier-Free Quadratic-Integer Digital Logic, Reversible Contraction State Machines, Bounded Sliding-Window Dampers, Single-Cycle Self-Healing Codecs, Zero-Echo Kinematic Transducers, and Zero-Float Physical-Modal Synthesis Systems*, filed December 23, 2026; Inventor: Bryan Adams)

---

## Architectural Summary

`Z2RegisterALU` (the core compute datapath of the Discrete Quadrature Framework) replaces lossy IEEE-754 floating-point and multi-stage fixed-point CORDIC pipelines on `45 deg` (`sqrt(2)`) rotation, damping, and reversible state-machine paths with exact signed integer pairs `(a, b)` representing `a + b*sqrt(2)` in `Z[sqrt(2)]` with quadratic integer norm `N = a^2 - 2*b^2`.

1. **Zero-Multiplier Datapath (`rtl/z2_datapath_ip.v`, `src/z2_alu.js`):** Scaling by `sqrt(2)` executes as a zero-gate bus crossover and 1-bit left shift `(a, b) -> (2*b, a)`, while norm-preserving hyperbolic steps `*(3, +-2)` execute in four shift-add nodes (`0` inferred DSP multipliers).
2. **Bijective `OP0..OP7` Contraction & Replay (`src/l02_tape.js`):** Contracts arbitrary signed `(a, b)` states to `(0, 0)` and replays 3-bit opcode tapes backward to restore `(a_0, b_0)` with **0-bit rounding drift** and **0 bytes of stored state snapshots**.
3. **24-Bit Bounded 8-Tap Sliding-Window FIR (`BoundedFIR8_Z2`, `src/pll_stencil.js`):** Prevents algebraic Galois-conjugate bit-growth (`|-2 - 2*sqrt(2)| > 1`) in fixed-width silicon, bounding worst-case register excursion for `|x| <= 20` to `max(|a|, |b|) = 4,497,540 <= 8,388,607 == 2^23 - 1` (`signed int24`), paired with a 3-hop (`135 deg`) saturating phase-margin clamp (`PhaseWatchdog135`).
4. **Single-Cycle 48-Bit Syndrome Error Correction (`FermatECC16`):** Repairs `48/48` single-bit wire errors in a single combinational XOR lookup cycle without retransmission stalls.

---

## Repository Layout

| Path | Contents |
| :--- | :--- |
| [`web/an01_z2_dsp_datapath.html`](web/an01_z2_dsp_datapath.html) | **Application Note AN-01:** Self-contained offline/browser ECE, FPGA & DSP interactive datasheet compiled from `src/` SISO bricks (`0` external dependencies). |
| [`web/an02_z2_rollback_physics.html`](web/an02_z2_rollback_physics.html) | **Application Note AN-02:** Symplectic 11-body `Z[sqrt(2)]` collider, zero-snapshot peer-to-peer rollback netcode simulator (`48/48` `FermatECC16` UDP repair), and `1,536`-node isotropic double-slit waveguide. |
| [`web/an03_z2_special_form_primes.html`](web/an03_z2_special_form_primes.html) | **Application Note AN-03:** Sparse signed base-`2^32` Word-NAF `O(K*L)` vs. dense `O(L^2)` `WasmALU` (`i64`) Montgomery shootout, deterministic Proth / Pocklington (`N-1`) / Morrison–Lucas (`N+1`) certificates at `512..2048` bits, and `RadixSqrt2NAF` + `Chiral16` stateless wire healing. |
| [`rtl/z2_datapath_ip.v`](rtl/z2_datapath_ip.v) | Synthesizable IEEE 1364-2005 Verilog RTL (`z2_op_codec_stage`, `z2_pell_unit_step`, `bounded_fir8_z2`, `fermat_ecc16_48b`) + self-checking testbench [`rtl/z2_datapath_ip_tb.v`](rtl/z2_datapath_ip_tb.v). |
| [`src/`](src/) & [`packs/`](packs/) | `70` `@dqf-generated-from` zero-float SISO JavaScript & inline WebAssembly `i64` / `Uint32Array` modules + `4` `Chiral16`-sealed `packs/*.pack.js` Native Data Packs compiled from **`117` `BLK:256` `Chiral16`-sealed `.dqf` units** ([`src/dqf/`](src/dqf/), `RAW_BLOCK == 0`, runtime `SEAL16` tamper-locked): **`114` self-verifying SISO bricks**, **`36` disjoint `Chiral16` cartridge codecs**, **`50` golden wire/patch/PCM locks**, `Closures == 0`, `SISO-Seams == 0`. |
| [`tools/`](tools/) | 9-tier `.dqf` AOT compiler ([`dqfc.py`](tools/dqfc.py)), `Rosetta.txt` & 4-channel AOT oracle ([`rosetta_oracle.py`](tools/rosetta_oracle.py)), single-file bundler ([`build_standalone.py`](tools/build_standalone.py)), static gatekeeper ([`dqf_static_audit.py`](tools/dqf_static_audit.py)), 5-Gate headless runtime/stepper-bijection verifier ([`dqf_build_gate.js`](tools/dqf_build_gate.js)), and deterministic wire/PCM hash lock ([`dqf_golden_lock.js`](tools/dqf_golden_lock.js)). |
| [`tests/`](tests/) | 3-tier verification harness ([`run_bench.py`](tests/run_bench.py) `--changed` / `--fast` / `--full`), 13-suite SISO brick & `6,024/6,024` 1-bit wire-repair runner ([`verify_siso_bricks.js`](tests/verify_siso_bricks.js)), canonical golden hash manifest ([`golden_hashes.json`](tests/golden_hashes.json)), and zero-dependency CDP viewport verifier ([`verify_ui_cdp.js`](tests/verify_ui_cdp.js)). |
| [`benchmarks/`](benchmarks/) & [`python/`](python/) | Standalone Python CLI reference verifiers for reversible physics, DSP rotor vs. CORDIC drift, and deterministic multi-limb special-form primality proving. |

---

## Build & Verification Commands

```bash
# 1. Verify 117/117 BLK:256 Chiral16-sealed .dqf AOT units, compile standalone HTMLs & run CORE+UI STRICT audit
python tools/dqfc.py check
python tools/build_standalone.py --no-drive-sync
python tools/dqf_static_audit.py --check-css-dom --check-siso-seams src packs tools tests web

# 2. Run 3-tier SISO brick, stepper-bijection, golden-hash & AN-01..AN-03 verification bench
python tests/run_bench.py --fast
node tools/dqf_golden_lock.js

# 3. Run Python CLI reference benchmarks
python benchmarks/z2_reversible_bench/z2_reversible_bench.py --verify
python benchmarks/z2_physics_sandbox/z2_reversible_physics.py --verify

# 4. Optional RTL simulation / synthesis check (Icarus Verilog / Yosys)
iverilog -g2005 -o z2_sim rtl/z2_datapath_ip.v rtl/z2_datapath_ip_tb.v && vvp z2_sim
yosys -p "read_verilog rtl/z2_datapath_ip.v; synth; stat"
```
