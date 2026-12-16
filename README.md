# Discrete Quadrature Framework (DQF `v12.46`) — Zero-Float `Z[√2]` Register ALU, Reversible Physics & Deterministic Provers

[![Zenodo DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25269668.svg)](https://doi.org/10.5281/zenodo.25269668)
**Live Interactive Demos:** [Launch GitHub Pages Portal (`index.html`)](https://bryadams706.github.io/dqf/)  
**Archival DOI (`v12.46`):** [10.5281/zenodo.25269668](https://doi.org/10.5281/zenodo.25269668) (All-Versions Concept DOI: [10.5281/zenodo.21313555](https://doi.org/10.5281/zenodo.21313555))  
**Patent Status:** **Patent Pending — USPTO Provisional Patent Application No. `64/109,394`** (*Non-Volatile Spintronic Architecture*, filed July 10, 2026; Inventor: Bryan Adams)

---

## Architectural Partition: Core `Z[√2]` ALU vs. Exploratory Lattice Research

To keep hardware, DSP, physics, and cryptographic verification cleanly separated from cross-domain lattice investigations, this repository is partitioned into **two distinct tracks**:

### Track A — Core `Z[√2]` Register ALU, Reversible Physics & Prime Provers (`benchmarks/`, `web/`, `python/dqf6/`, `python/prime_cli/`)
Exact two-integer register pairs `(a, b)` representing $a + b\sqrt{2} \in \mathbb{Z}[\sqrt{2}]$ with exact integer quadratic norm $N(a, b) = a^2 - 2b^2$, multiplier-free wire swaps, 1-bit arithmetic shifts, division-free `OP0..OP7` (`P0..P7`) reversible state transitions, and 16-bit algebraic Fermat-modulus error correction (`FermatECC16` / `Chiral16`), running in **100% discrete integer math (`0` floats, `0` trig, `0` JS `BigInt`)**:

| Live Browser Application | Description & Key Verification Metrics | Source & CLI Verifier |
| :--- | :--- | :--- |
| **[1. Z2-Reversible-Physics v1.0](benchmarks/z2_physics_sandbox/z2_reversible_physics.html)** | **Zero-Snapshot Time-Reversible Physics & Rollback Netcode Sandbox:** Chaotic 11-body billiard rack break (`20,000` ticks forward & reverse to `0` bit error vs. `223–291 px` 1-LSB lossy shatter), 1,536-node 2D `(3, -2)` double-slit spintronic waveguide (`56M` node-steps/sec), and 12-frame `FermatECC16` multiplayer rollback (`0` bytes snapshots, `0` retries). | [`z2_reversible_physics.html`](benchmarks/z2_physics_sandbox/z2_reversible_physics.html) · [`z2_reversible_physics.py`](benchmarks/z2_physics_sandbox/z2_reversible_physics.py) |
| **[2. Z2-Reversible-Bench v1.1](benchmarks/z2_reversible_bench/z2_reversible_bench.html)** | **Head-to-Head DSP & Kinematics Shootout (`Z2RegisterALU` vs. IEEE-754 Float64 vs. Q24 CORDIC):** `257.9M` micro-steps/sec inline WASM `i64` phase rotor (`0` bit drift across `20,000,000` steps), 4-joint planar robotic arm with `BoundedFIR8_Z2` damper & `135°` `PhaseWatchdog135`, and `48/48` single-bit `FermatECC16` healer. | [`z2_reversible_bench.html`](benchmarks/z2_reversible_bench/z2_reversible_bench.html) · [`z2_reversible_bench.py`](benchmarks/z2_reversible_bench/z2_reversible_bench.py) |
| **[3. DQF v12.46 Prime Suite (`L05`)](web/DQF_v12.30_Standalone_Suite.html)** | **Rosetta `L05` 6/10-Rail 100%-Proven Pell Engine (`0x44..0x4D`):** Zero-`BigInt` `WasmALU` + `NafRho` modular & single-file browser suite (`42.3` proven primes/sec @ `1024b`), antiparallel `5'→3'`/`3'←5'` duplex pinches, fixed-discriminant $Q=1$ Morrison–Lucas & lazy QNR Pocklington proofs, and live 3D Helix & Orbital Scopes. | [Standalone (`file://`)](web/DQF_v12.30_Standalone_Suite.html) · [7-Worker Modular Ladder](web/ladder.html) · [`dqf_ladder_headless.py`](python/prime_cli/dqf_ladder_headless.py) |

**Core Track A Specifications:**
- [`docs/README.md`](docs/README.md) — Documentation Hub & Plain-English ↔ Standard Systems Engineering Glossary
- [`docs/DQF - Rosetta.txt`](docs/DQF%20-%20Rosetta.txt) — Canonical Machine-Readable Symbolic Kernel (`_dqf 6.2`, `L01..L12` + `EXT`, `S08..S39`)
- [`docs/01_Foreword_and_Readers_Guide.md`](docs/01_Foreword_and_Readers_Guide.md) — Zero-Float $\mathbb{Z}[\sqrt{2}]$ Foundations & Worked `OP0..OP7` Traces
- [`docs/02_Hardware_ISA_and_Operators_Reference.md`](docs/02_Hardware_ISA_and_Operators_Reference.md) — Digital RTL, 24-Bit Bounded 8-Tap FIR, `0x00..0x56` Wire Matrix & `SOT-VCMA-MTJ` Spintronics (`64/109,394`)
- [`docs/03_Prime_Engines_PLL_and_Benchmarks.md`](docs/03_Prime_Engines_PLL_and_Benchmarks.md) — Rosetta `L05` Pell Prover, Solinas `BLS75`, Antiparallel Duplex PLL & 1M-Prime $\mathbb{Q}(\zeta_8)$ Ledger

---

### Track B — Exploratory Cross-Domain Lattice Research Labs (`docs/04..05`, `python/chess/`)
Separate exploratory coordinate classifications and symbolic state-machine studies built over the `(CRC_v2, D_snap)` trace invariants (isolated from the Track A hardware/DSP/prover proofs):
- [`docs/04_Cross_Domain_Chiral_Lattice_Labs.md`](docs/04_Cross_Domain_Chiral_Lattice_Labs.md) — Atomic/nuclear `(4, 4)` shell funnels (`S28–S31`), DNA 64-codon 1-bit carry gate (`S32`), chiral nanotubes (`S33`), and [`python/chess/chess.py`](python/chess/chess.py) audit
- [`docs/05_ZLQ12_Symbolic_Bus_and_Narrative_Compiler.md`](docs/05_ZLQ12_Symbolic_Bus_and_Narrative_Compiler.md) — Non-alphabetic 1-character `ZLQ-12 v3.6` symbolic kinematic bus & deterministic FSM

---

## Quick CLI Verification (Zero Dependencies — Standard Python 3)

```bash
python benchmarks/z2_physics_sandbox/z2_reversible_physics.py --verify
python benchmarks/z2_reversible_bench/z2_reversible_bench.py --verify
python python/dqf6/dqf6_tests_and_benchmarks.py
python python/prime_cli/dqf_ladder_headless.py --engine pell_l05 --bits 1024 --rungs 24
```
