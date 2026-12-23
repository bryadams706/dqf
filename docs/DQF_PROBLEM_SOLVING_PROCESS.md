# DQF Quadrature Problem-Solving Process (`Dual-Thread Inversion & Fractal SISO Protocol`)

Canonical engineering reference unifying the **Dual-Thread Inversion Methodology** (`3:2` Forward Thread $\to$ `4:3` Return-Thread Subtraction, `4142 bps` Preload Audit, `90 deg` Orthogonal Split, and `1716 bps` `(3,-2)%` Pilot) with the modular `@dqf/problem-solver` SISO brick (`src/problem_solver.js`).

---

## 1. Core Architectural Principle: Why `0 deg` Force Fails Against a Wall

Most engineering, software, mechanical, and organizational deadlocks share one structural geometry: an active forward drive (`>` / `^` + `=`) pushes head-on (`0 deg`) into a hard constraint (`|` / `#`) while rigidly coupled (`-` / `!` / `~`) to an opposing requirement or fighting return traffic (`180 deg` anti-parallel clash) inside a single shared channel.

In $\mathbb{Z}[\sqrt{2}]$ register coordinates $(a, b)$:
- **Silver Preload Ceiling (`4142 bps`):** $(-1, 1)$ (`P6` unit inversion, $\sqrt{2} - 1 \approx 41.42\%$). Above `4142 bps`, adding more forward force increases clamping friction faster than throughput (`S20` saturation / `Tick-3` `135 deg` phase lockup).
- **Positive-Norm Pilot Fulcrum (`1716 bps`):** $(3, -2)\%$ (`P5` pilot lever, $3 - 2\sqrt{2} \approx 17.16\%$, $N(3, -2) = 9 - 8 = +1$). Enters under the `4142 bps` ceiling without flipping norm sign.

---

## 2. The 4-Pin Force Register (`DQF.solver`)

Every problem is decomposed by `@dqf/kinematic-lexicon` (`7,801` stems) and exposed as four editable integer pins (`1..64` discrete units) plus a `180 deg` channel-clash flag:

| Pin | Kinematic Primitives | Thread Role | Physical / System Meaning |
| :--- | :--- | :--- | :--- |
| **1. Forward Drive** | `>` `^` `=` `+` `% (0..2)` | `3:2` Active Forward Thread | Throughput demand, actuator torque, forward lever, deadline, or target objective |
| **2. Frontal Barrier** | `\|` `#` `?` | `0 deg` Wall / Threshold | Capacity ceiling, lead-time wall, tolerance limit, or policy gate |
| **3. Rigid Coupling** | `!` `~` `- (0..1)` | Parasitic Lock / Sizzle | All-or-nothing bundling, shared-lock contention, or friction tax |
| **4. Return Ground** | `_` `$` `/ (non-speech)` `% (3..5)` `- (2)` | `4:3` Passive Return Thread | Non-negated ambient substrate, natural exhaust sink, oblique bypass/slip relief, or clean decouple |

The 4-pin state packs bijectively into a positive-cone $\mathbb{Z}[\sqrt{2}]$ coordinate $(a, b)$ (`DQF.solver.encode` $\leftrightarrow$ `DQF.solver.decode`) and chains directly into `@dqf/wire-ecc` (`0xR5...` 48-bit self-healing `FermatECC16` frames).

---

## 3. The 4-Step Quadrature Pipeline

### Step 1 — Dual-Thread Inversion (`3:2` Forward $\to$ `4:3` Return-Thread Subtraction)
Instead of asking *"How do we push harder through the barrier?"* (`3:2` forward synthesis), invert onto the passive **`4:3` return substrate** (`_` ground, ambient constraints, `$` natural exhaust):
- **Tetris Subtraction (`DropGate`):** Identify which rigid coupling (`Pin 3`) is artificially tying immediate continuity to permanent lock-in or forcing inflow and exhaust through one pipe, and **subtract** that coupling onto `_ / $` ground before adding any new mechanism.

### Step 2 — Preload, `180 deg` Clash & `Tick-3` (`135 deg`) Breaker Audit
Compute exact basis-point preload `Z2.ratioBps(load, capacity)` and `cmpZ2` band comparisons before and after `DropGate` coupling subtraction:
- **`< 2500 bps` (`< (1,0)/4` Laminar Drain Band):** Unclamped clearance; direct execution is safe (`\-$->#0`).
- **`2500..3430 bps` (`< (6,-4)` Octave Latch Band):** Moderate forward traction (`+*2(6,4)=>@(16,9).`).
- **`3431..4141 bps` (`< (-1,1)` Squeeze-Film Cushion Band):** Approaching the `4142 bps` silver ceiling; guard against `> 2` consecutive odd-parity streak ticks (`@,(4,3)!>$.(0,0)`).
- **`>= 4142 bps` (`>= (-1,1)` Clamped Over-Preload) or `clash180 == 1`:** Normal-incidence stall (`Tick-3` `135 deg` watchdog trip, `!>/(*1)=>!*4(12,8)->$0`). Forward `0 deg` force must be halted immediately.

### Step 3 — `90 deg` Orthogonal Extraction & `1716 bps` `(3, -2)%` Pilot
1. **`90 deg` Axis Split (`+`):** Separate active forward drive (`0 deg`) from evacuation, validation, or recovery (`90 deg`) onto independent non-interfering rails so `clash180 -> 0`.
2. **`1716 bps` Oblique Pilot (`/ %`):** Route an isolated `~17%` (`1716 bps`, $(3, -2)\%$) pilot tranche or unloaded clearance wedge under the `4142 bps` ceiling to prove throughput empirically before committing full volume.

### Step 4 — `L12` 4-Band Terminal Gate Selection (`T0..T3`)

| Gate | Name | Selection Condition | Structural Action |
| :--- | :--- | :--- | :--- |
| **`T0`** | **Return-Thread Subtraction (`#@(0,0)`)** | `!clash180`, `after < (-1,1)` (`4142 bps`), `ground >= barrier` and `coupling >= drive` | Remove the parasitic tie-in and drain load directly into existing non-negated `_ / $` ground with zero added parts. |
| **`T1`** | **`90 deg` Orthogonal Split + `1716 bps` Pilot** | `clash180 == 1` or (`preload >= (-1,1)` and `drive >= barrier`) | Split conflicting flows onto orthogonal axes (`+`) and stage a `1716 bps` `(3,-2)%` pilot wedge (`/ %`). |
| **`T2`** | **Buffered Bulkhead & `Tick-3` Shear Guard** | `!clash180` and (`barrier > drive + ground` or `after >= (6,-4)` `[3431 bps]`) | Ring-fence a bounded bridge buffer (`@` / `\|`) and enforce a `Tick-3` (`135 deg`) trip ceiling while a parallel rail matures. |
| **`T3`** | **Clean Parallel Cutover** | `preload >= (0,1)/2` (`cmpZ2(2*load, 0, 0, cap) >= 0`, `~7071 bps`) and `ground <= 4` | Existing carrier is saturated; stand up a clean parallel substrate (`_`) and cut over atomically (`!`). |
