# Exact Integer Register & Reversible State-Machine Architecture — Documentation Hub
*Technical / DQF Spec: Discrete Quadrature Framework (DQF) — Canonical `v12.46` Documentation Suite*

**Specification Kernel:** [DQF - Rosetta.txt](./DQF%20-%20Rosetta.txt) (`_dqf 6.2`, `L01..L12` + `EXT`, `S08..S39`)  
**Live Self-Contained SISO Brick & Cartridge Pinouts:** Embedded inside each `src/*.js` brick (`doc: { summary, in, out }`); query live via `node tools/inspect_siso_catalog.js` or `DQF.catalog()` / `DQF.describe(portId)`  
**Native Operator & Zero-Float Design Contract:** [DQF_DESIGN_PRINCIPLES.md](./DQF_DESIGN_PRINCIPLES.md)  
**Live Runtime Baseline:** Zero-`BigInt`, Zero-Float Modular SISO Suite (`src/*.js` -> `web/dqf_core.js`, `AN-01..AN-03`, `dqf_deck.html`, `WasmALU` + `NafRho`)  
**Patent Attribution:** **Patent Pending — USPTO Provisional Patent Application Nos. `64/109,394` & `64/228,166`** (*Non-Volatile Spintronic Architecture*, filed July 10, 2026; *Multiplier-Free Quadratic-Integer Digital Logic, Reversible Contraction State Machines, Bounded Sliding-Window Dampers, Single-Cycle Self-Healing Codecs, Zero-Echo Kinematic Transducers, and Zero-Float Physical-Modal Synthesis Systems*, filed December 23, 2026)

---

## 1. Two-Track Documentation Overview (Core Engineering vs. Exploratory Labs)
*Technical / DQF Spec: Architectural Package Split (`DQF-Core-Hardware-and-Prover` vs. `DQF-Cross-Domain-Lattice-Labs`)*

To keep external reviews in Electrical & Computer Engineering (ECE), Digital Signal Processing (DSP), Computer Architecture, Mechatronics, and Computational Number Theory cleanly separated from exploratory cross-domain lattice studies, the canonical `v12.37` documentation is organized into **two self-contained packages** anchored by the verbatim symbolic specification kernel:

### Kernel — Machine-Readable Formal Specification
- **[DQF - Rosetta.txt](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/DQF%20-%20Rosetta.txt)**  
  Verbatim operator-safe ASCII specification defining the $\mathbb{Z}[\sqrt{2}]$ dual-integer register algebra (`L01..L12`), `KERNEL` conservation budget and 3-hop bus rule, `L04 / L10 / L12` zero-loop and 4-band extensions, and structural theorems `S08..S39`.

### Package A — `DQF-Core-Hardware-and-Prover` (Public Engineering & Number-Theory Spec)
1. **[01_Foreword_and_Readers_Guide.md](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/01_Foreword_and_Readers_Guide.md)**  
   *Audience: General technical readers, computer architects, mathematicians.*  
   Origin from Landauer dissipation and anti-entropy containment into the $\mathbb{Z}[\sqrt{2}]$ register architecture, followed by a 4-level progressive guide covering the five zero-float integer representations of $\sqrt{2}$, exact norm-sign ordering (`cmpZ2Num`), hand-verifiable worked traces (`(7, 3)`, `(17, 4)`, `(15, 8)`, `Track_959`, `S11`, Reverse $B(a)^{-k}$), and formal scope boundaries.
2. **[02_Hardware_ISA_and_Operators_Reference.md](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/02_Hardware_ISA_and_Operators_Reference.md)**  
   *Audience: ECE / FPGA RTL designers, DSP & control engineers, mechatronics fabricators, compiler engineers.*  
   Gate-level RTL synthesis, bare-metal `x86_64` assembly, zero-`BigInt` `WasmALU` + `NafRho` memory hierarchy, the **24-bit bounded 8-tap multiplier-free sliding-window FIR damper (`dqf8TickDcZ2Of`)** + Bennett division-free time reversal, discrete pneumatic spool-valve vs. compressible choked-flow manifold specifications, Tier-1 (`P0..P7`) & Tier-2 (`0x00..0x56`, `0x38`) ISAs, the complete `L01..L12` ASCII Operator Dictionary, `Z2-Reversible-Bench v1.1` CORDIC/Float64 shootout spec, and the **3-Terminal `SOT-VCMA-MTJ` Spintronic Hardware Embodiment (USPTO App. No. `64/109,394`)**.
3. **[03_Prime_Engines_PLL_and_Benchmarks.md](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/03_Prime_Engines_PLL_and_Benchmarks.md)**  
   *Audience: Computational number theorists, cryptographic & performance auditors.*  
   Closed-form `8p` cyclotomic `D_snap` laws, zero-Brent `BLS75` non-square discriminant proofs (`0x36` $\Phi_{40}$, `0x37` $\Phi_{120}$, `0x38` Reverse $B(a)^{-3}$ $N_3(Y)$), closed-form 2-adic Montgomery reducers ($\Phi_{24..1536}$, $\Phi_{40}$, $\Phi_{120}$, 10-rail `L05`, `0x40` Proth + $O(1)$ $\zeta_8$ tap), elliptic $Y^2 = X^3 - 2X$ dual-prime towers, 3D/4D split-quaternion & `x86_64` ECM/SIQS engines, the **Antiparallel 2-Strand Chiral Duplex + `3'→5'` Exonuclease PLL (`328/328 = 100.0%` zero-slip lock)**, cryptographic RSA evaluation, and 1,000,000-prime $\mathbb{Q}(\zeta_8)$ laws.

### Package B — `DQF-Cross-Domain-Lattice-Labs` (Exploratory Lattice & Symbolic Bus Archive)
4. **[04_Cross_Domain_Chiral_Lattice_Labs.md](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/04_Cross_Domain_Chiral_Lattice_Labs.md)**  
   *Audience: Cross-domain mathematical physicists, chemists, structural biologists, AI game-tree researchers.*  
   Exact number-theoretic coordinate classifications across atomic electron shells ($2n^2$ Forbidden `0 mod 4` Law, `S28/S30`), heavy spin-orbit intruder nuclear shells (`(4, 4)` commutation funnels & unique $N_n = 82$ 3-isotone plateau, `_CHEM_MAT 1.2` / `S31`), condensed-matter thresholds, molecular DNA (`136 = 8*17` duplex & 1-bit Full-Adder 64-codon carry gate, `_BIO_DNA 1.0` / `S32`), chiral nanotubes / electroweak anomalies / CISS (`_CHIRAL_SYS 1.0` / `S33`), Ramanujan / Tsirelson / Clifford+T bridges (`S36`), and the `python/chess/chess.py` $\mathbb{Z}[\sqrt{2}]$ bitboard audit.
5. **[05_ZLQ12_Symbolic_Bus_and_Narrative_Compiler.md](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/05_ZLQ12_Symbolic_Bus_and_Narrative_Compiler.md)**  
   *Audience: Symbolic DSL designers, deterministic state-machine & narrative-compression researchers.*  
   Complete `ZLQ-12 v3.6` non-alphabetic 1-character kinematic bus (`[A-Za-z]` strictly illegal inside pure packets), 4-Register Lexical Partition of Unity, `1:1:2` Cast Gear Ratio, $8 \times 4$ Topological Genre Matrix (all 20 structures), 3-Pass Harvester/Compiler/Scrub pipeline (`DQF-EXT-STORY v4.0`), and Cold-Boot Baseline (`Modes A–E`).

---

## 2. Plain-English & Standard Engineering Glossary
*Technical / DQF Spec: Terminology Translation Matrix (Internal DQF Workspace $\leftrightarrow$ Standard Systems Labels)*

When presenting Package A components (`Z2-Reversible-Bench`, FPGA RTL, DSP filters, or Senior Design deliverables) to conventional hardware and systems reviewers, internal DQF workspace identifiers map directly onto standard textbook engineering terms:

| Internal Workspace Term | Standard Engineering / Textbook Term | Neutral Code / Module Identifier | Plain-Language Architectural Role |
| :--- | :--- | :--- | :--- |
| **DQF / $\mathbb{Z}[\sqrt{2}]$ Core** | Quadratic-Integer Register ALU ($\mathbb{Z}[\sqrt{2}]$) | `Z2RegisterALU` / `z2_alu` | Dual-integer `(a, b)` datapath representing $a + b\sqrt{2}$ with exact integer norm $N = a^2 - 2b^2$ |
| **`DQF - Rosetta.txt`** | Formal ISA & Algebraic Invariant Spec | `isa_invariants.spec` | Machine-readable register transition, parity contraction, and conservation rules |
| **Syracuse Tape (`P0..P7`)** | Bidirectional Contraction Codec (`OP0..OP7`) | `ReversibleTrace` / `OpCode` | 8-instruction reversible state reducer to `(0, 0)` and division-free inverse player |
| **`CRC_v2` (`Count(P0)`)** | Dyadic Scale-Shift Count | `dyadic_shift_count` | Number of lossless $\div\sqrt{2}$ wire-swap / 1-bit arithmetic shift steps in a trace |
| **`D_snap` (`Count(P1..P4)`)** | Parity-Snap Branch Count | `parity_branch_count` | Number of odd-parity quadrant contractions (structural complexity metric) |
| **`Chiral16` Syndrome** | 16-Bit Algebraic Fermat-Modulus ECC | `FermatECC16` / `ecc16_tag` | 16-bit syndrome ($\bmod\, 257, 65537$) for single-bit wire and single-opcode fault repair |
| **Tick-3 ($135^\circ$) Breaker** | 3-Hop Phase-Margin Watchdog ($135^\circ$ Clamp) | `PhaseWatchdog135` | Deterministic state clamp resetting unverified drift $45^\circ$ prior to $180^\circ$ phase inversion |
| **`(-1, 1)` ($0.4142$) Ceiling** | Silver-Ratio Derating / Load Threshold ($\sqrt{2}-1$) | `LOAD_THRESHOLD_INV_EPS` | Intentional $41.42\%$ control/preload derating margin triggering scale-band shift (`aExp+1`) |
| **`(2,-1)+(-4,3)+(3,-2)`** | Exact Algebraic Partition of Unity | `UnityBudgetPartition` | Zero-residue integer split of `(1, 0)` into baseline ($58.58\%$), buffer ($24.26\%$), and pilot ($17.16\%$) |
| **`dqf8TickDcZ2Of` (`S20`)** | 24-Bit Bounded 8-Tap Multiplier-Free FIR | `BoundedFIR8_Z2` | 8-tick sliding-window $\mathbb{Z}[\sqrt{2}]$ damper eliminating Galois-conjugate fixed-width overflow |
| **`WasmALU` + `NafRho`** | Inline WASM `i64` Limb ALU & Radix-$\sqrt{2}$ NAF | `WasmLimbALU` / `RadixSqrt2NAF` | Zero-`BigInt` flat-memory WebAssembly integer kernel and sparse `Int32Array` $\rho$-shell codec |

---

## 3. Workspace File & Benchmark Map
*Technical / DQF Spec: Quick Workspace Directory Map (`web/`, `benchmarks/z2_reversible_bench/`, `python/`, `release/`)*

- **Web Modular & Standalone Suite (`BigInt=0`, `ContinuousMath=0`, `Alt+T` Dual-Label Toggle):** [dqf_core.js](file:///g:/My%20Drive/DQF%20-%20WORKING/web/dqf_core.js), [dqf_engines.js](file:///g:/My%20Drive/DQF%20-%20WORKING/web/dqf_engines.js), [ladder.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/ladder.html), [foundry.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/foundry.html), [vault.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/vault.html), [fuzzer.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/fuzzer.html), [orbit_scope.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/orbit_scope.html), [DQF_v12.30_Standalone_Suite.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/DQF_v12.30_Standalone_Suite.html)
- **Head-to-Head Reversible DSP & Kinematics Shootout (`Z2RegisterALU` vs. Float64 vs. CORDIC):** [z2_reversible_bench.html](file:///g:/My%20Drive/DQF%20-%20WORKING/benchmarks/z2_reversible_bench/z2_reversible_bench.html), [z2_reversible_bench.py](file:///g:/My%20Drive/DQF%20-%20WORKING/benchmarks/z2_reversible_bench/z2_reversible_bench.py)
- **Python Reference Codec & CLI Parity Suite:** [dqf6_core.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/dqf6/dqf6_core.py), [dqf6_tests_and_benchmarks.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/dqf6/dqf6_tests_and_benchmarks.py), [dqf_ladder_headless.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/prime_cli/dqf_ladder_headless.py)
- **Python SISO Transceiver, Multicore Factoring & Zenodo Releases:** [python/dqf6/](file:///g:/My%20Drive/DQF%20-%20WORKING/python/dqf6/), [release/zenodo_v12.30/](file:///g:/My%20Drive/DQF%20-%20WORKING/release/zenodo_v12.30/)
- **Cross-Domain Chess Bitboard Lab:** [python/chess/chess.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/chess/chess.py)
- **Pre-`v12.37` Documentation & Snapshots Archive:** [archive/docs_pre_v1237/](file:///g:/My%20Drive/DQF%20-%20WORKING/archive/docs_pre_v1237/), [archive/snapshots/](file:///g:/My%20Drive/DQF%20-%20WORKING/archive/snapshots/)
