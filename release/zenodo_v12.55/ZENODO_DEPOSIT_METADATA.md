# Zenodo New-Version Deposit Package & Upload Guide — `Z2RegisterALU` / DQF `v12.55` (Concept DOI `10.5281/zenodo.21313555`)

> **Target Zenodo Lineage:**
> - **Published `v12.55` Record DOI:** https://zenodo.org/records/25366938 (`10.5281/zenodo.25366938`, published Dec 18, 2026)
> - **Parent `v12.46` Record:** https://zenodo.org/records/25269668 (`10.5281/zenodo.25269668`)
> - **Permanent All-Versions Concept DOI:** https://doi.org/10.5281/zenodo.21313555
> - **Live Companion Engineering Portal:** https://bryadams706.github.io/dqf/

## 1. Release Scope & IP Attribution (`v12.55`)
- **Patent Attribution:** **Patent Pending — USPTO Provisional Patent Application No. `64/109,394`** (*Non-Volatile Spintronic Architecture*, filed July 10, 2026; Inventor: Bryan Adams). Private USPTO payment receipt PII (`patent/N417.PYMT.pdf`) and private exploratory sandboxes (`research_private/`) are strictly excluded from all deposit files.
- **What Is New in `v12.55` (Modular SISO Core, Synthesizable Verilog-2005 RTL & Single-Discipline Application Notes `AN-01` / `AN-02`):**
  1. **Synthesizable IEEE 1364-2005 Verilog RTL (`08_z2_datapath_ip_Verilog2005_RTL.v` + `z2_datapath_ip_tb.v`):** Parameterized zero-multiplier hardware IP implementing `z2_op_codec_stage` (`OP0..OP7` forward/reverse), `z2_pell_unit_step` (`*(3, +-2)`), `bounded_fir8_z2` (`24-bit` exact sliding-window damper), and `fermat_ecc16_48b` (`48/48` single-cycle combinational syndrome repair, `0` DSP multipliers).
  2. **Application Note `AN-01` (`02_*.pdf` & `06_*.html`):** ECE / FPGA / DSP interactive and printable datasheet comparing the multiplier-free `Z[sqrt(2)]` datapath (`WasmLimbALU` `i64`) against 13-stage Q24 CORDIC and block-quantized baselines, verifying `BoundedFIR8_Z2` (`max |limb| = 4,497,540 <= 2^23 - 1`), `135 deg` `PhaseWatchdog135`, and `48/48` single-bit `FermatECC16` healing.
  3. **Application Note `AN-02` (`03_*.pdf` & `07_*.html`):** Deterministic Simulation & Zero-Snapshot Rollback Netcode technical note demonstrating a `2,000+`-tick 11-body symplectic `Z[sqrt(2)]` octagonal collider (`0` Bytes snapshot RAM, `0`-bit rewind error vs. asymmetric two's-complement Q8 shift divergence), a `1,536`-node (`48 x 32`) isotropic double-slit integer waveguide, and `0`-RTT 48-bit `FermatECC16` UDP packet repair and rollback convergence.
  4. **13-Module (`15`-Brick) Modular SISO Compute Kernel & Automated `CORE+UI STRICT` Static Gatekeeper (`10_*.zip`):** Zero-closure `{encode, decode, verify}` JavaScript & inline WebAssembly `i64` modules (`src/*.js`), single-file compiler (`tools/build_standalone.py`), AST/regex static gatekeeper (`tools/dqf_static_audit.py` enforcing `BigInt == 0`, `ContinuousMath == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`), 11-suite Node test runner (`tests/verify_siso_bricks.js`), and Python CLI reference verifiers.

---

## 2. Files Ready to Drag-and-Drop onto Zenodo (`release/zenodo_v12.55/upload_to_zenodo/`)

On Zenodo (`https://zenodo.org/records/25269668`), click **`New version`**, remove the superseded `v12.46` file list, drag-and-drop all **10 files** below, and mark **`01_Z2RegisterALU_Architecture_Overview_and_RTL_Summary_v12.55.pdf`** as the **Default Preview**:

| Order | File Name | Size | SHA-256 Checksum | Role on Zenodo |
| :---: | :--- | :---: | :--- | :--- |
| **1** | `01_Z2RegisterALU_Architecture_Overview_and_RTL_Summary_v12.55.pdf` | `152.1 KB` | `be1e6a38d6f386d1b73d1caeba00e10894731bd8616fc28674492611e4344c4c` | **Set as Default Preview** — 2-page IEEE/datasheet Architecture Overview, `AN-01..AN-03` index, RTL/SISO verification table & Patent `64/109,394` notice |
| **2** | `02_AN01_Multiplier_Free_Z2_DSP_and_FPGA_Datapath_v12.55.pdf` | `302.8 KB` | `0a69766e4e4aa003ad8a0f5c8698d366d694cf71f9bd4dc10593d0bf708023c2` | Printable `AN-01` ECE/FPGA/DSP Datasheet — `OP0..OP7` bijection, Q24 CORDIC shootout, `int24` `BoundedFIR8_Z2` & Verilog/`x86_64` listings |
| **3** | `03_AN02_Symplectic_Simulation_and_Zero_Snapshot_Rollback_v12.55.pdf` | `220.6 KB` | `977595242f09748bc1a04926472c8d1f99633bdc489f4a83af126e5e6a951927` | Printable `AN-02` Simulation & Rollback Netcode Datasheet — 11-body symplectic collider, 48-bit UDP FEC rollback & `48x32` double-slit waveguide |
| **4** | `04_Hardware_ISA_and_SOT_VCMA_MTJ_Spintronics_Reference.pdf` | `508.4 KB` | `cd7de30d5ac151f3b575ba64b1306410e59d618177d5f44406ccbdb343b31e33` | Archival Hardware ISA, Wire Matrix `0x00..0x56` & 3-Terminal `SOT-VCMA-MTJ` Spintronic Hardware Embodiment (`64/109,394`) |
| **5** | `05_Special_Form_Prime_Engines_and_PLL_Benchmarks_Reference.pdf` | `548.2 KB` | `5451ed67e287574ac31bd70c73a9c3b5a69e57238ab7aa81fae9ca06244d9974` | Special-Form Multi-Limb Arithmetic (`WasmALU` + `NafRho`), Rosetta `L05` 6/10-Rail Pell, Solinas `BLS75`, Pocklington/Lucas Proofs & 1M-Prime Ledger |
| **6** | `06_AN01_Z2_DSP_Datapath_Interactive.html` | `121.8 KB` | `94d47bac791dc23225ab7a318f9e3c1b299fcdbff89de445e5045d5c1fd2a0a9` | Standalone offline `file://` interactive `AN-01` ECE/FPGA/DSP testbench (`0` external dependencies, `CORE+UI STRICT PASS`) |
| **7** | `07_AN02_Z2_Rollback_Physics_Interactive.html` | `144.3 KB` | `655f97df89509e4645c3a7e966b58449a1e12a6fcebbccdffb8eaec8676c06bf` | Standalone offline `file://` interactive `AN-02` Symplectic Collider, UDP Rollback & Waveguide testbench (`CORE+UI STRICT PASS`) |
| **8** | `08_z2_datapath_ip_Verilog2005_RTL.v` | `10.8 KB` | `2794f794800f1bcb7ad2965ddb34e581054cc2838044853d5d1889d04cca8e5d` | Synthesizable IEEE 1364-2005 Verilog RTL IP (`z2_op_codec_stage`, `z2_pell_unit_step`, `bounded_fir8_z2`, `fermat_ecc16_48b`; `0` multipliers) |
| **9** | `09_DQF_Rosetta_v6.2_S08-S39.txt` | `23.0 KB` | `6909bb5bcd0457e3fbcfdabe07aa7305272bb6f3980dc4dc6af608807cf34dee` | Canonical machine-readable ASCII symbolic specification (`_dqf 6.2`, `L01..L12` + `EXT`, `KERNEL`, `S08..S39`) |
| **10** | `10_Z2RegisterALU_DQF_v12.55_Modular_SISO_RTL_and_Verifiers.zip` | `574.6 KB` | `64bb738f56e28fa8838355cffe31d46827c0ec9d081d49a49a5d07523f9f68a6` | Complete 54-file reproducible archive (`rtl/` + testbench, 13 `src/` SISO modules / 15 bricks, `tools/`, `tests/`, Python CLI verifiers & `docs/`) |

---

## 3. Ready-to-Paste Zenodo Form Fields

- **Title:**
  `Z2RegisterALU (DQF v12.55): Multiplier-Free Z[sqrt(2)] Verilog-2005 RTL, 24-Bit Bounded Sliding-Window FIR, Zero-Snapshot Symplectic Rollback Netcode & Modular SISO Datapath`
- **Version:**
  `v12.55`
- **Resource Type:**
  `Publication / Technical note`
- **Keywords:**
  `Z2RegisterALU`, `Z[sqrt(2)]`, `quadratic integer ring`, `multiplier-free DSP`, `CORDIC alternative`, `Verilog RTL`, `FPGA datapath`, `reversible computing`, `symplectic integrator`, `rollback netcode`, `forward error correction`, `FermatECC16`, `Chiral16`, `primality proving`, `Pell equation`, `spintronics`, `SOT-VCMA-MTJ`, `Discrete Quadrature Framework`

### Ready-to-Paste Zenodo Description (Visual Rich-Text + Raw HTML)

> **Fastest Paste into Zenodo:**
> - **Visual Editor (`Ctrl+Shift+V` Preview Copy):** Press `Ctrl+Shift+V` on this file to open Markdown Preview, highlight everything between the two horizontal rules below, press `Ctrl+C`, and press `Ctrl+V` directly into Zenodo's Description editor.
> - **HTML Source Mode (`<>` Toolbar Button):** If using Zenodo's `<>` HTML source dialog, paste the raw `html` block further below.

---

**Z2RegisterALU (Discrete Quadrature Framework `v12.55`) — Multiplier-Free `Z[sqrt(2)]` Hardware RTL, Bounded 24-Bit FIR Control, Zero-Snapshot Symplectic Rollback & Deterministic Multi-Limb Arithmetic**  
Concept DOI: [10.5281/zenodo.21313555](https://doi.org/10.5281/zenodo.21313555) • Live Interactive Datasheets: [https://bryadams706.github.io/dqf/](https://bryadams706.github.io/dqf/) • Source Repository: [github.com/bryadams706/dqf](https://github.com/bryadams706/dqf)  
**Patent Pending:** USPTO Provisional Patent Application No. `64/109,394` (*Non-Volatile Spintronic Architecture*, filed July 10, 2026; Inventor: Bryan Adams).

`Z2RegisterALU` replaces IEEE-754 floating-point and multi-stage fixed-point CORDIC approximations on 45° (`sqrt(2)`) phase, damping, and deterministic simulation paths with exact signed integer pairs `(a, b)` representing `a + b·sqrt(2)` in `Z[sqrt(2)]` (quadratic integer norm `N = a² − 2b²`). Scaling by `sqrt(2)` executes as a zero-gate wire crossover and 1-bit left shift `(a, b) → (2b, a)`, while reversible `OP0..OP7` contractions and symplectic state transitions execute inside a zero-`BigInt`, zero-float `Uint32Array`, inline WebAssembly `i64`, and synthesizable Verilog-2005 architecture enforced by an automated static build gatekeeper (`BigInt == 0`, `ContinuousMath == 0`, `FloatLiteral == 0`, `ExternalDeps == 0`).

**Key Engineering Deliverables in Version `v12.55`:**

1. **Synthesizable Zero-Multiplier IEEE 1364-2005 Verilog RTL (`08_z2_datapath_ip_Verilog2005_RTL.v` & `rtl/z2_datapath_ip_tb.v`):** Implements parameterized hardware cores for `z2_op_codec_stage` (`OP0..OP7` bijective forward/reverse codec), `z2_pell_unit_step` (`*(3, ±2)` norm-preserving hyperbolic step), `bounded_fir8_z2` (`24-bit` bounded sliding-window damper), and `fermat_ecc16_48b` (single-cycle combinational `48/48` single-bit syndrome error correction with **0 inferred DSP multipliers**).
2. **Application Note `AN-01` — ECE / FPGA / DSP Datapath (`02_*.pdf` & `06_AN01_Z2_DSP_Datapath_Interactive.html`):** Benchmarks `Z2RegisterALU` (**0-bit phase/norm drift**) against 13-stage Q24 CORDIC and block-quantized baselines, proves `int24` register closure on the 8-tap Galois-conjugate FIR damper (`max |limb| = 4,497,540 ≤ 2²³ − 1` for `|x| ≤ 20`) with a 135° saturating watchdog (`PhaseWatchdog135`), and provides `x86_64` and Verilog RTL listings.
3. **Application Note `AN-02` — Deterministic Simulation & Zero-Snapshot Rollback Netcode (`03_*.pdf` & `07_AN02_Z2_Rollback_Physics_Interactive.html`):** Combines a time-symmetric integer Störmer–Verlet recurrence `X_{t+1} = 2·X_t − X_{t-1} + F(X_t)` with sign-symmetric shifts (`shrSym(−x, s) == −shrSym(x, s)`) and orthogonal Galois-conjugate limb confinement (`a − b·sqrt(2)`). Reverses chaotic 11-body octagonal collisions across `2,000+` ticks and `1,536`-node (`48 × 32`) double-slit wave fields with **0 bytes of snapshot RAM** and **0-bit rewind error**, paired with 0-RTT 48-bit `FermatECC16` UDP input repair.
4. **Modular SISO Compute Bricks & Special-Form Multi-Limb Provers (`04..05_*.pdf`, `09_*.txt`, `10_*.zip`):** 13 zero-closure Single-Input Single-Output (`{encode, decode, verify}`) JS/WASM modules (`15` registered bricks) enforcing the 53-bit exact square ceiling (`94,906,265`), Python CLI verifiers (`z2_reversible_bench.py`, `z2_reversible_physics.py`, `dqf_ladder_headless.py`), deterministic Pocklington / Morrison–Lucas / Proth special-form primality provers, and the 3-terminal `SOT-VCMA-MTJ` spintronic hardware specification (`64/109,394`).

**Quick Reproducibility (Zero External Dependencies):**

- **Browser / Offline (`file://`):** Download and open `06_AN01_Z2_DSP_Datapath_Interactive.html` or `07_AN02_Z2_Rollback_Physics_Interactive.html` directly in any desktop or mobile browser.
- **CLI & Static Audit Verification:** Extract `10_Z2RegisterALU_DQF_v12.55_Modular_SISO_RTL_and_Verifiers.zip` and run `python tools/build_standalone.py`, `node tests/verify_siso_bricks.js`, and `python benchmarks/z2_physics_sandbox/z2_reversible_physics.py --verify`.

---

#### Raw HTML Source (for Zenodo `<>` HTML Dialog)

```html
<p><strong>Z2RegisterALU (Discrete Quadrature Framework <code>v12.55</code>) &mdash; Multiplier-Free <code>Z[sqrt(2)]</code> Hardware RTL, Bounded 24-Bit FIR Control, Zero-Snapshot Symplectic Rollback &amp; Deterministic Multi-Limb Arithmetic</strong><br>
Concept DOI: <a href="https://doi.org/10.5281/zenodo.21313555">10.5281/zenodo.21313555</a> &bull; Live Interactive Datasheets: <a href="https://bryadams706.github.io/dqf/">https://bryadams706.github.io/dqf/</a> &bull; Source Repository: <a href="https://github.com/bryadams706/dqf">github.com/bryadams706/dqf</a><br>
<strong>Patent Pending:</strong> USPTO Provisional Patent Application No. <code>64/109,394</code> (<em>Non-Volatile Spintronic Architecture</em>, filed July 10, 2026; Inventor: Bryan Adams).</p>

<p><code>Z2RegisterALU</code> replaces IEEE-754 floating-point and multi-stage fixed-point CORDIC approximations on 45&deg; (<code>sqrt(2)</code>) phase, damping, and deterministic simulation paths with exact signed integer pairs <code>(a, b)</code> representing <code>a + b&middot;sqrt(2)</code> in <code>Z[sqrt(2)]</code> (quadratic integer norm <code>N = a<sup>2</sup> &minus; 2b<sup>2</sup></code>). Scaling by <code>sqrt(2)</code> executes as a zero-gate wire crossover and 1-bit left shift <code>(a, b) &rarr; (2b, a)</code>, while reversible <code>OP0..OP7</code> contractions and symplectic state transitions execute inside a zero-<code>BigInt</code>, zero-float <code>Uint32Array</code>, inline WebAssembly <code>i64</code>, and synthesizable Verilog-2005 architecture enforced by an automated static build gatekeeper (<code>BigInt == 0</code>, <code>ContinuousMath == 0</code>, <code>FloatLiteral == 0</code>, <code>ExternalDeps == 0</code>).</p>

<p><strong>Key Engineering Deliverables in Version <code>v12.55</code>:</strong></p>
<ol>
  <li><strong>Synthesizable Zero-Multiplier IEEE 1364-2005 Verilog RTL (<code>08_z2_datapath_ip_Verilog2005_RTL.v</code> &amp; <code>rtl/z2_datapath_ip_tb.v</code>):</strong> Implements parameterized hardware cores for <code>z2_op_codec_stage</code> (<code>OP0..OP7</code> bijective forward/reverse codec), <code>z2_pell_unit_step</code> (<code>*(3, &plusmn;2)</code> norm-preserving hyperbolic step), <code>bounded_fir8_z2</code> (<code>24-bit</code> bounded sliding-window damper), and <code>fermat_ecc16_48b</code> (single-cycle combinational <code>48/48</code> single-bit syndrome error correction with <strong>0 inferred DSP multipliers</strong>).</li>
  <li><strong>Application Note <code>AN-01</code> &mdash; ECE / FPGA / DSP Datapath (<code>02_*.pdf</code> &amp; <code>06_AN01_Z2_DSP_Datapath_Interactive.html</code>):</strong> Benchmarks <code>Z2RegisterALU</code> (<strong>0-bit phase/norm drift</strong>) against 13-stage Q24 CORDIC and block-quantized baselines, proves <code>int24</code> register closure on the 8-tap Galois-conjugate FIR damper (<code>max |limb| = 4,497,540 &le; 2<sup>23</sup> &minus; 1</code> for <code>|x| &le; 20</code>) with a 135&deg; saturating watchdog (<code>PhaseWatchdog135</code>), and provides <code>x86_64</code> and Verilog RTL listings.</li>
  <li><strong>Application Note <code>AN-02</code> &mdash; Deterministic Simulation &amp; Zero-Snapshot Rollback Netcode (<code>03_*.pdf</code> &amp; <code>07_AN02_Z2_Rollback_Physics_Interactive.html</code>):</strong> Combines a time-symmetric integer St&ouml;rmer&ndash;Verlet recurrence <code>X_{t+1} = 2&middot;X_t &minus; X_{t-1} + F(X_t)</code> with sign-symmetric shifts (<code>shrSym(&minus;x, s) == &minus;shrSym(x, s)</code>) and orthogonal Galois-conjugate limb confinement (<code>a &minus; b&middot;sqrt(2)</code>). Reverses chaotic 11-body octagonal collisions across <code>2,000+</code> ticks and <code>1,536</code>-node (<code>48 &times; 32</code>) double-slit wave fields with <strong>0 bytes of snapshot RAM</strong> and <strong>0-bit rewind error</strong>, paired with 0-RTT 48-bit <code>FermatECC16</code> UDP input repair.</li>
  <li><strong>Modular SISO Compute Bricks &amp; Special-Form Multi-Limb Provers (<code>04..05_*.pdf</code>, <code>09_*.txt</code>, <code>10_*.zip</code>):</strong> 13 zero-closure Single-Input Single-Output (<code>{encode, decode, verify}</code>) JS/WASM modules (<code>15</code> registered bricks) enforcing the 53-bit exact square ceiling (<code>94,906,265</code>), Python CLI verifiers (<code>z2_reversible_bench.py</code>, <code>z2_reversible_physics.py</code>, <code>dqf_ladder_headless.py</code>), deterministic Pocklington / Morrison&ndash;Lucas / Proth special-form primality provers, and the 3-terminal <code>SOT-VCMA-MTJ</code> spintronic hardware specification (<code>64/109,394</code>).</li>
</ol>

<p><strong>Quick Reproducibility (Zero External Dependencies):</strong></p>
<ul>
  <li><strong>Browser / Offline (<code>file://</code>):</strong> Download and open <code>06_AN01_Z2_DSP_Datapath_Interactive.html</code> or <code>07_AN02_Z2_Rollback_Physics_Interactive.html</code> directly in any desktop or mobile browser.</li>
  <li><strong>CLI &amp; Static Audit Verification:</strong> Extract <code>10_Z2RegisterALU_DQF_v12.55_Modular_SISO_RTL_and_Verifiers.zip</code> and run <code>python tools/build_standalone.py</code>, <code>node tests/verify_siso_bricks.js</code>, and <code>python benchmarks/z2_physics_sandbox/z2_reversible_physics.py --verify</code>.</li>
</ul>
```
