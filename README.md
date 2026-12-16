# Discrete Quadrature Framework (DQF `v12.46`) — Zero-Float `Z[√2]` Register ALU, Reversible Physics, Search & Deterministic Provers

[![Zenodo DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25269668.svg)](https://doi.org/10.5281/zenodo.25269668)
**Live Interactive Browser Portal:** [https://bryadams706.github.io/dqf/](https://bryadams706.github.io/dqf/)  
**Archival DOI (`v12.46`):** [10.5281/zenodo.25269668](https://doi.org/10.5281/zenodo.25269668) (Concept DOI: [10.5281/zenodo.21313555](https://doi.org/10.5281/zenodo.21313555))  
**Patent Status:** **Patent Pending — USPTO Provisional Patent Application No. `64/109,394`** (*Non-Volatile Spintronic Architecture*, filed July 10, 2026; Inventor: Bryan Adams)

---

## Overview

`Z2RegisterALU` replaces lossy IEEE-754 floating-point and fixed-point CORDIC pipelines on $45^\circ$ ($\sqrt{2}$) rotation, damping, spatial-lattice, and cryptographic paths with exact two-integer register pairs `(a, b)` representing $a + b\sqrt{2} \in \mathbb{Z}[\sqrt{2}]$ (integer norm $N = a^2 - 2b^2$), executing multiplier-free wire swaps, 1-bit arithmetic shifts, division-free `OP0..OP7` (`P0..P7`) reversible state transitions, and 16-bit algebraic Fermat-modulus error correction (`FermatECC16` / `Chiral16`) in **100% discrete integer math (`0` floats, `0` trig, `0` JS `BigInt`)**.

## Live Browser Applications & Benchmarks

| Application | Core Capability & Verified Metrics | Files |
| :--- | :--- | :--- |
| **[1. Z2-Reversible-Physics v1.0](https://bryadams706.github.io/dqf/benchmarks/z2_physics_sandbox/z2_reversible_physics.html)** | **Zero-Snapshot Time-Reversible Physics & Rollback Netcode Sandbox:** Chaotic 11-body billiard rack break (`20,000` ticks forward & reverse to `0` bit error vs. `223–291 px` 1-LSB lossy shatter), 1,536-node 2D `(3, -2)` double-slit spintronic waveguide (`56M` node-steps/sec), and 12-frame `FermatECC16` multiplayer rollback (`0` bytes snapshots, `0` retries). | [`z2_reversible_physics.html`](benchmarks/z2_physics_sandbox/z2_reversible_physics.html) · [`z2_reversible_physics.py`](benchmarks/z2_physics_sandbox/z2_reversible_physics.py) |
| **[2. Z2-Reversible-Bench v1.1](https://bryadams706.github.io/dqf/benchmarks/z2_reversible_bench/z2_reversible_bench.html)** | **DSP & Kinematics Shootout (`Z2RegisterALU` vs. IEEE-754 Float64 vs. Q24 CORDIC):** `257.9M` micro-steps/sec inline WASM `i64` phase rotor (`0` bit drift across `20,000,000` steps), 4-joint robotic arm with `BoundedFIR8_Z2` damper & `135°` `PhaseWatchdog135`, and `48/48` single-bit `FermatECC16` healer. | [`z2_reversible_bench.html`](benchmarks/z2_reversible_bench/z2_reversible_bench.html) · [`z2_reversible_bench.py`](benchmarks/z2_reversible_bench/z2_reversible_bench.py) |
| **[3. DQF Chess & Lattice Lab v1.6](https://bryadams706.github.io/dqf/web/dqf_chess_v1_6_standalone.html)** | **Zero-Float `Uint32Array`-Limb Deterministic Search & Bitboard Studio:** PVS, Sieve-Gate LMR, 16-subtype `WC_COMP` tie-breaking, `SharedArrayBuffer` 24k off-thread search cancellation, `HELIX_SIN_Q64` 3D drag-orbit scope, and `192/192` 48-bit `Chiral16` ply healing (`CORE+UI STRICT` static audit `PASS`). | [`dqf_chess_v1_6_standalone.html`](web/dqf_chess_v1_6_standalone.html) · [`python/chess/`](python/chess/) |
| **[4. DQF v12.46 Prime Suite (`L05`)](https://bryadams706.github.io/dqf/web/DQF_v12.30_Standalone_Suite.html)** | **Rosetta `L05` 6/10-Rail 100%-Proven Pell Engine (`0x44..0x4D`):** Zero-`BigInt` `WasmALU` + `NafRho` modular & single-file browser suite (`42.3` proven primes/sec @ `1024b`), antiparallel `5'→3'`/`3'←5'` duplex pinches, fixed-discriminant Morrison–Lucas & Pocklington proofs, and live 3D Helix Scopes. | [`DQF_v12.30_Standalone_Suite.html`](web/DQF_v12.30_Standalone_Suite.html) · [`ladder.html`](web/ladder.html) · [`dqf_ladder_headless.py`](python/prime_cli/dqf_ladder_headless.py) |

## Hardware Architecture & Formal Specifications

- **[`docs/DQF_DESIGN_PRINCIPLES.md`](docs/DQF_DESIGN_PRINCIPLES.md)** — Native Operator Contract (`v2`), 3-Tier `NafRho`/`WasmALU`/`ProthNTT` Memory Hierarchy & 5-Gate Litmus Test
- **[`docs/README.md`](docs/README.md)** — Documentation Hub & Plain-English ↔ Standard Systems Engineering Glossary
- **[`docs/01_Foreword_and_Readers_Guide.md`](docs/01_Foreword_and_Readers_Guide.md)** — Zero-Float $\mathbb{Z}[\sqrt{2}]$ Foundations & Worked `OP0..OP7` Traces
- **[`docs/02_Hardware_ISA_and_Operators_Reference.md`](docs/02_Hardware_ISA_and_Operators_Reference.md)** — Digital RTL, 24-Bit Bounded 8-Tap FIR, `0x00..0x56` Wire Matrix & `SOT-VCMA-MTJ` Spintronics (`64/109,394`)
- **[`docs/03_Prime_Engines_PLL_and_Benchmarks.md`](docs/03_Prime_Engines_PLL_and_Benchmarks.md)** — Rosetta `L05` Pell Prover, Solinas `BLS75`, Antiparallel Duplex PLL & 1M-Prime $\mathbb{Q}(\zeta_8)$ Ledger
- **[`docs/04_Frontier_Engineering_Applications.md`](docs/04_Frontier_Engineering_Applications.md)** — Clifford+$T$ Quantum Compilation, $45^\circ$ Octilinear Robotics/CNC, Rollback/zkVM, 8-PSK SDR & Discrete Lorentz Boosts
- **[`docs/DQF - Rosetta.txt`](docs/DQF%20-%20Rosetta.txt)** — Canonical Machine-Readable Symbolic Kernel (`_dqf 6.2`)

## CLI Verification & Static Gatekeeper (`tools/dqf_static_audit.py`)

```bash
python tools/dqf_static_audit.py index.html web/dqf_chess_v1_6_standalone.html benchmarks/z2_physics_sandbox/
python benchmarks/z2_physics_sandbox/z2_reversible_physics.py --verify
python benchmarks/z2_reversible_bench/z2_reversible_bench.py --verify
python python/dqf6/dqf6_tests_and_benchmarks.py
python python/prime_cli/dqf_ladder_headless.py --engine pell_l05 --bits 1024 --rungs 24
```
