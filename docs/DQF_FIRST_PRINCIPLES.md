# DQF First-Principles Charter (`_dqf 7.1` — `<rho, u>` Ring Genesis & 3-Layer Partition)

This charter defines the irreducible algebraic origin of `docs/DQF - Rosetta.txt` (`_dqf 7.1`), the **5 First Principles (`P1..P5`)** governing every bidirectional SISO unit (`#@(0, 0) <-> Orbit <-> #@(0, 0)`), and the **3-Layer Partition** separating container-independent algebra from word-width register rails and empirical domain skins.

---

## 1. The Half-Bit Shift Origin (`rho` and `u`)

Binary hardware shifts integers by whole bits (`* 2` = `<< 1`), leaving `45 deg` octagonal rotation and unit-square diagonals stranded outside `Z`. DQF adjoins a single exact **half-bit shift generator `rho`** whose square is a 1-bit shift:

- **Half-Bit Shift Generator:** `rho = (0, 1)` in `Z[sqrt(2)]`, satisfying `rho^2 == (2, 0) == 2` and multiplier-free wire action `(a, b) * (0, 1) == (2*b, a)` (`N' == -2*N`).
- **Minimal Fundamental Unit:** `u = rho - 1 = (-1, 1)` (`N(u) = 1 - 2 = -1`, Galois conjugate `conj(u) = (-1, -1) = -u^(-1)`, norm-`+1` square `u^2 = (3, -2)` with `(3, 2) * (3, -2) == (1, 0)`).
- **Monomial Unity Identity:** Expanding `(u + 1)^2 == rho^2 == 2` yields the master structural equation of DQF:
  ```text
  (u + 1)^2 == 2   <=>   u^2 + 2*u == 1   <=>   u^2 + rho^2*u == (1, 0)
  ```
- **Direct Generation of `[S20]` & `[L01]` from `(u + 1)^2 == 2`:**
  1. **Division-Free `[S20]` Reversible Damper:** Writing `2*u = (-2, 2)` and `u^2 = (3, -2)` gives `(-2, 2) + (3, -2) == (1, 0)`, directly generating `DC_t = (-2, 2)*DC_{t-1} + (3, -2)*A_t` with exact Bennett inverse `(-2, 2)*(1, 1) == (2, 0)` (`floorShr1`, `0` snapshot bits).
  2. **Zero-Residue `[L01]` Telescoping Partitions of Unity:** Because `(rho + 1) * (rho - 1) == rho^2 - 1 == 1`, we have `rho*u + u == (1, 0)`. Repeatedly expanding the trailing `u^j = u^j*(rho*u + u) = rho*u^(j+1) + u^(j+1)` telescopes identically for every integer `K >= 1`:
     ```text
     (1, 0) == Sum_{j=1..K} (rho * u^j) + u^K
     ```
     At `K = 3`, `(rho*u^1, rho*u^2, rho*u^3, u^3)` produces the exact 4-tap `[KERNEL]` `[L01]` partition with zero residue:
     - `rho * u^1 = (0, 1) * (-1, 1)  = (2, -1)`   (`5858 bps`, `(2,-1)\` bulk / outer domain skin)
     - `rho * u^2 = (2, -1) * (-1, 1) = (-4, 3)`   (`2426 bps`, `(-4,3)?` compliant buffer / cushion)
     - `rho * u^3 = (-4, 3) * (-1, 1) = (10, -7)`  (`1005 bps`, `(10,-7)?` polar bias / modifier)
     - `u^3       = (-1, 1)^3         = (-7, 5)`   (`711 bps`,  `(-7,5)%` irreducible bare kinematic seed)
     - Exact sum: `(2, -1) + (-4, 3) + (10, -7) + (-7, 5) == (1, 0)` (with `(10, -7) + (-7, 5) == (3, -2)%`, `1716 bps` active pilot guide).

---

## 2. The 5 First Principles (`P1..P5`)

1. **`P1` — `Z[sqrt(2)]` Half-Bit Diagonal Closure (`ContinuousMath == 0`, `FloatLiteral == 0`):**
   Every quadratic extension quantity lives in `Z[sqrt(2)] = Z[rho] / (rho^2 - 2)` as an ordered integer pair `(a, b)` under product `(a*c + 2*b*d, a*d + b*c)`, Galois conjugation `conj(a, b) = (a, -b)`, exact multiplicative norm `N(a, b) = a^2 - 2*b^2`, and radical-free ordering `cmpZ2`.
2. **`P2` — `u^2 + 2*u == 1` Monomial Unity & Zero-Residue Partitioning:**
   All energy splits, damper gains, cushion thresholds (`[L12_EXT_4BAND]` `(-4, 3)? < (6, -4) < (-1, 1)`), and multi-shell weights (`[S88]` `(u_b + v_b)^3 == 2^30 = 1,073,741,824`) close algebraically to exact unity with zero rounding residue and zero ad-hoc AGC normalizers (`ORB-04`).
3. **`P3` — `L02` / `[S89]` `rho`-Adic Contraction & `$` Remainder Evacuation (`ORB-10`):**
   Contraction toward ground datum `#@(0, 0)` (`P0..P7` `Phi_s <-> Psi_d` tapes and `[S89]` staged `2^Q` lifting poles `e = 2^Q*e_H + e_L`, `s = alpha*e_L + r`) never discards parity or sub-LSB remainders: static structure evacuates to `180 deg` microcode/seed tables and dynamic remainders evacuate onto `$` Becklin wires (`r' = s - 2^Q*q_L` <-> `q_L = floor((alpha*e_L + 2^Q - 1 - r') / 2^Q)`) so `UncarriedLoss == 0` and `StepRev(StepFwd(s)) == s` to `0 LSB`.
4. **`P4` — Discrete Liouville Phase-Space Conservation (`det == +-1` Shears & `H_4^2 == I`):**
   Oscillators, resonators (`[S27]`, `[S38]`, `[S89]` 3-shear lower-triangular SVF), coprime Penning gear cascades (`[S50]`, `[S51]`, `[S88]`), and 4-port scatterers (`[S44]` all-parity `Z^4` Householder involution `H_4^2 == I`, `[S66]`) factor into integer maps of Jacobian determinant `det(DS_k) == +-1` that unwind in reverse stage order (`S_n^(-1) .. S_1^(-1)`) with `0` snapshot bytes and `0` sub-LSB deadband freeze.
5. **`P5` — Cyclotomic, Lemniscate & Fermat Ring Closure:**
   Number-theoretic proofs, shift-only NTTs, and self-healing `Chiral16` / `SEC-DAEC48` wire frames close inside the `2`-adic / cyclotomic tower `Phi_8, Phi_24, Phi_40, Phi_120, Phi_384` (`M_24 = Phi_24(8) = 16,773,121`), the elliptic lemniscate curve `Y^2 == X^3 - 2*X` (`Delta_E == 32`, `E_3..E_25`), and the Fermat primes `F_3 = 257`, `F_4 = 65,537` (`[S45]`, `[S87]`).

---

## 3. The 3-Layer Partition (Algebra vs. Container Rails vs. Domain Skins)

| Layer | Role & Invariance | Canonical Artifacts & Exact Integer Bounds |
| :--- | :--- | :--- |
| **Layer A: Pure `<rho, u>` Ring Algebra** | **100% container-independent.** True over unbounded `Z` and `Z[sqrt(2)]` regardless of CPU word width or physical discipline. | `docs/DQF - Rosetta.txt` (`L01..L12`, `[S08..S89]`), `P0..P7` `Phi_s <-> Psi_d`, `NAF_rho` (`[S81]`), `1 == Sum_{j=1..K} rho*u^j + u^K`, `[S44]` `H_4^2 == I`, `[S89]` lifting/shear factorizations. |
| **Layer B: Container Word-Width & Unsigned-Rail Pins** | **Register overflow & `BREAKER FUSE` envelopes** `(CEIL_SQ, CEIL_B_NORM, CEIL_MUL)` guaranteeing `a^2 <= MAX`, `2*b^2 <= MAX`, and `|a*c + 2*b*d| <= MAX` for `|a|,|b|,|c|,|d| <= CEIL_MUL`. | **31-bit Signed `Int32`** (`MAX = 2,147,483,647`): `Ceilings31 = (46340, 32767, 26754)` (`u16_rail` `R = 32,767`, `u24_pcm_rail` `R = 8,388,607`).<br>**53-bit JS Safe Integer** (`MAX = 9,007,199,254,740,991`): `Ceilings53 = (94906265, 67108863, 54794158)` (`u27_mul_rail` `R = 54,794,158`).<br>**63-bit Wasm/RTL `i64`** (`MAX = 9,223,372,036,854,775,807`): `Ceilings63 = (3037000499, 2147483647, 1753413056)` (promoting above via `zint.uleb128` `Uint32Array` limbs). |
| **Layer C: `(2, -1)\` Domain Skins & Empirical Specimens** | **Discipline-specific vocabulary, physical units, and empirical tables (`5858 bps`).** Kept strictly out of `0 deg` Layer-0 `(-7, 5)%` orbits (`CLASS-40`). | `48,000 Hz` audio tick rates (`hzTenthsToTickRatio`), `int24` `+-8,388,607` PCM buses, `180 deg` `^ incline` microcode & `*.pack.dqf` tables, `[S31..S33]` nuclear/codon/chiral maps, and `90/270 deg` `PG1` studio views. |
