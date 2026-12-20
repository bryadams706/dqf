# Deterministic Prime Provers, Phase-Locked Search & Performance Benchmarks
*Technical / DQF Spec: Prime Discovery Engines, Antiparallel Chiral Duplex PLL & Empirical Benchmark Ledger*

**Package:** Package A (`DQF-Core-Hardware-and-Prover`)  
**Target Baseline:** `DQF v12.46` ([dqf_core.js](file:///g:/My%20Drive/DQF%20-%20WORKING/web/dqf_core.js), [dqf_engines.js](file:///g:/My%20Drive/DQF%20-%20WORKING/web/dqf_engines.js), [ladder.html](file:///g:/My%20Drive/DQF%20-%20WORKING/web/ladder.html), [dqf6_core.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/dqf6/dqf6_core.py), [dqf_ladder_headless.py](file:///g:/My%20Drive/DQF%20-%20WORKING/python/prime_cli/dqf_ladder_headless.py), `dqf_m0..m5`)  
**Kernel Reference:** [DQF - Rosetta.txt](file:///g:/My%20Drive/DQF%20-%20WORKING/docs/DQF%20-%20Rosetta.txt) (`L01..L12` + `EXT`, `S08..S39`)

---

## 1. Fast Exact Primality Proofs & Division-Free Modular Math
*Technical / DQF Spec: Closed-Form `8p` Cyclotomic `D_snap` Laws, Zero-Brent `BLS75` (`0x36..0x38`) & 2-Adic Reducers*

### 1.1 Universal Closed-Form `8p` Cyclotomic `D_snap` Law (`S28`–`S29`)
Factoring $\Phi_{8M}(X)$ over $\mathbb{Z}[\sqrt{2}][X]$ via the 8-periodic Chebyshev sequence $c_k = (1, \sqrt{2}, 1, 0, -1, -\sqrt{2}, -1, 0)_{k \bmod 8}$ (generalized for arbitrary odd $M$ via Möbius inversion $\Psi_{8M}(X) = \prod_{d \mid M}(X^{2d} - \chi_8(d)\sqrt{2}X^d + 1)^{\mu(M/d)}$) yields the unique Zero-`P5` canonical cone track $(A_{8M}(X), B_{8M}(X))$ satisfying $A^2 - 2B^2 = \Phi_{8M}(X)$ and $0 < 2B < A$ for $X \ge 2$.

For $n \in \{8\} \cup \{8p : p\text{ odd prime}\}$, setting $m = \varphi(n)/4$ ($m = 1$ for $\Phi_8$; $m = p - 1$ for $n = 8p$) skips 4 odd Syracuse gates per 8-degree Chebyshev period via $c_3 = c_7 = 0$, proving for all $a \ge 3$:
$$D_{\text{snap}}\big(\Phi_n(2^a)\big) = 1 + 4m - 4\left\lfloor\frac{m}{4}\right\rfloor, \qquad \text{CRC\_v2}\big(\Phi_n(2^a)\big) = 4ma - 8\left(m - \left\lfloor\frac{m}{4}\right\rfloor\right), \qquad L_{\text{rad}} = \varphi(n)a + 2$$

| Cyclotomic Core | $m = \varphi(n)/4$ | Exact $D_{\text{snap}}(\Phi_n(2^a))$ | Exact $\text{CRC\_v2}(\Phi_n(2^a))$ | Subfield / Engine Role |
| :--- | :---: | :---: | :---: | :--- |
| **$\Phi_8$ (`L04` / `S35`)** | $1$ | **$5$** | $4a - 8$ | Generalized Fermat $X^4 + 1$; single-pass $\mathbb{Z}[\sqrt{2}]$ Pépin proof + free $\sqrt{2}$ |
| **$\Phi_{24}$ (`0x30/0x31`, `S10/S11`)** | $2$ | **$9$** | $8a - 16$ | 7-Ring $\mathbb{Q}(\zeta_{24})$ octet; $F = Y^4 > \sqrt{p}$ single-pass Pocklington proof |
| **$\Phi_{40}$ (`0x36`, `S26`)** | $4$ | **$13$** | $16a - 24$ | Silver–Golden 7-ring + $\varphi$ octet; 2-term/4-term 2-adic Mont + zero-Brent `BLS75` |
| **$\Phi_{56}$ ($p = 7$)** | $6$ | **$21$** | $24a - 40$ | Split-7 Chebyshev superhighway ($A_{56}(1), B_{56}(1) = (1, 0)$) |
| **$\Phi_{72}$ ($3^2$ fold)** | — | **$9$** ($\Phi_{24}(2^{3a})$) | $24a - 16$ | Period-tripled `S10` manifold |
| **$\Phi_{88}$ ($p = 11$, `S28`)** | $10$ | **$33$** | $40a - 64$ | Inert-11 Chebyshev superhighway ($A_{88}(1), B_{88}(1) = (3, 2)$) |
| **$\Phi_{104}$ ($p = 13$)** | $12$ | **$37$** | $48a - 72$ | Inert-13 Chebyshev superhighway |
| **$\Phi_{120}$ (`0x37`, `S26`)** | Composite $3\cdot 5$ | **$36$** | $32a - 70$ | 15-Ring Pentadecet (`10.59x` Bateman–Horn density) + $\varphi$; zero-Brent `BLS75` |

### 1.2 Zero-Brent Deterministic `BLS75` Non-Square Discriminant Theorems (`0x36`, `0x37`, `0x38`)
Every high-degree Solinas engine in `v12.37` achieves **100% deterministic `BLS75` primality certification** using only small odd factors of $k = 513 + 2t$ (and simple shifts of $Y = k\cdot 2^a \ge 2$), completely eliminating Pollard–Brent cofactor loops:

1. **Silver–Golden $\Phi_{40}(Y)$ (`0x36`, `ci <= 2`):**  
   $\Phi_{40}(Y) - 1 = \underbrace{Y^4(Y^4 - 1)}_{F} \cdot \underbrace{(Y^8 + 1)}_{R}$ with $\gcd(F, R) = 1$. Polynomial division $R = rF + s$ gives $r = 1, s = Y^4 + 1$, whose discriminant $\Delta_{40}(Y) = s^2 - 4r = Y^8 + 2Y^4 - 3$ is strictly trapped between consecutive squares $(Y^4)^2 < \Delta_{40}(Y) < (Y^4 + 1)^2$ for all $Y \ge 2$.
2. **15-Ring Pentadecet $\Phi_{120}(Y)$ (`0x37`, `ci <= 3`):**  
   $\Phi_{120}(Y) - 1 = \underbrace{Y^4(Y^8 - 1)}_{F} \cdot \underbrace{(Y^8 + 1)(Y^{12} + Y^8 - 1)}_{R}$ ($F \approx N^{3/8} > N^{1/3}$) with $\gcd(F, R) = 1$, $r = Y^8 + Y^4 + 2$, $s = Y^8 + 2Y^4 - 1$, and strict square trap $(Y^8 + 2Y^4 - 3)^2 < \Delta_{120}(Y) < (Y^8 + 2Y^4 - 2)^2$ for all $Y \ge 2$.
3. **Reverse Macro-Tape $B(a)^{-3}$ Solinas $N_3(Y)$ (`0x38`, `S37` & `S39`):**  
   Iterating $B(a)^{-1}(U, V) = (Y^2 U + 1, Y^2 V + Y)$ three times from `(1, 0)` yields $U_3(Y) = Y^6 + Y^4 + Y^2 + 1$, $V_3(Y) = Y^5 + Y^3 + Y$ (`D_snap == 13` at $k = 1$), and degree-12 norm:
   $$N_3(Y) = U_3(Y)^2 - 2V_3(Y)^2 = Y^{12} - Y^8 - 2Y^6 - Y^4 + 1$$
   - **Inert & Small-Prime Immunity ($p_{\min} = 23$):** $U_3 - Y V_3 = 1 \implies \gcd(U_3, V_3) = 1$ excludes all inert primes $p \equiv 3, 5 \pmod 8$, and direct residue evaluation proves $7 \nmid N_3(y)$ and $17 \nmid N_3(y)$ for all $y \in \mathbb{Z}$, making **$p = 23$** the smallest possible prime divisor.
   - **Mod-8 Non-Square `BLS75` Proof:** Setting $F = Y^4 > N_3(Y)^{1/3}$ and $R = (N_3 - 1)/F = Y^8 - Y^4 - 2Y^2 - 1 = 2F\big(\frac{Y^4}{2} - 1\big) + (Y^4 - 2Y^2 - 1)$ gives $(F+1)(2F^2 + (r-1)F + 1) \approx 3Y^{12} > N_3(Y)$ and:
     $$\Delta_{B3}(Y) = r^2 - 4s = Y^8 - 4Y^6 + 4Y^2 + 5 \equiv 5 \pmod 8 \qquad (\forall\text{ even } Y \ge 2)$$
     Because every odd square is $\equiv 1 \pmod 8$, $\Delta_{B3}(Y)$ is never a square.
   - **Universal $O(1)$ Free $\sqrt{2} \bmod N_k(Y)$:** For every reverse $B(a)^{-k}$ level $k \ge 1$, $\sqrt{2} \equiv \pm U_k\big((Y^2 - 2)V_k + 2Y\big) \pmod{N_k(Y)}$.

### 1.3 Closed-Form Division-Free 2-Adic Montgomery Reducers & $O(1)$ Proth $\zeta_8$ Tap
- **$\Phi_{24..1536}$ (`0x31/0x34/0x35`):** $-p^{-1} \equiv -(1 + c\cdot 2^{4a}) \pmod{2^{8a+w}}$ ($c = k^4$).
- **$\Phi_{40}$ (`0x36`, `S26`):** $(1 + X)\Phi_{40}(Y) = 1 + X^5 \implies -\Phi_{40}^{-1} \equiv -(1 + X) \pmod{2^{4S+w}}$ ($X = Y^4 = c\cdot 2^S$, extendable via $-(1 + X - X^5 - X^6)$ down to `272b`).
- **$\Phi_{120}$ (`0x37`, `S26`):** $(1 - X + X^2 + X^5 - X^6 + X^7)\Phi_{120}(Y) = 1 + X^{15} \implies 6$-term 2-adic inverse.
- **Rosetta `L05` 10-Rail Pell (`0x44..0x4D`, `S16/S25`):** For $N = C\cdot 2^{2m} + B\cdot 2^m + E$ ($C = 9q^2, B = \pm 6 a_r q, E = a_r^2 - 2b_r^2 \in \{\pm 1\}$ across $(a_r, b_r) \in \{(1,1),(3,2),(7,5),(17,12),(41,29)\}$), $-N^{-1} \equiv (-E) + B\cdot 2^m + (C - E B^2)\cdot 2^{2m} \pmod{2^{2m+w}}$ (`3.18x–4.68x` speedup at `2048b–8192b`), certified via Pocklington ($E = +1$) or Morrison–Lucas ($E = -1$). When both rails `ri` and `ri ^ 1` survive at step `s` (`S35`), one 56-bit wire harvests **2-for-1 chiral Pell twin primes** $(p_{m-}, p_{m+})$ separated by $\Delta p = 4 a_r x_m$.
- **2-Adic Proth & $O(1)$ $\mathbb{Q}(\zeta_8)$ Tap (`0x40`, `L04_EXT_PROTH_Z2`):** $(1 - k\cdot 2^n)(k\cdot 2^n + 1) = 1 - k^2\cdot 2^{2n}$ eliminates dense Montgomery multiplies (`1.90x–2.18x` faster at `2048b–4096b`), while tapping the final Proth squaring registers $x_{n-1} \equiv -1$, $x_{n-2} \equiv i$, $x_{n-3} \equiv \zeta_8 \pmod N$ extracts all three subfield roots in $O(1)$ without a second exponentiation loop:
  $$\sqrt{-1} \equiv x_{n-2}, \qquad \sqrt{2} \equiv x_{n-3}(1 - x_{n-2}) \pmod N, \qquad \sqrt{-2} \equiv x_{n-3}(1 + x_{n-2}) \pmod N$$

### 1.4 Additional Algebraic Engines in `L04–L08` & Bare-Metal `x86_64` SISO (`dqf_m0..m5`)
- **Elliptic Lemniscate Dual-Prime Tower (`L04, L06–L08`, `S34`):** $P = (-1, 1)$ generates the Mordell–Weil group of $E: Y^2 = X^3 - 2X$. Odd multiples $[n]P = \big(-r_n^2/v_n^2,\; \pm s_n r_n/v_n^3\big)$ satisfy $N(s_n, v_n^2) = s_n^2 - 2v_n^4 = -r_n^4$, yielding simultaneous dual-prime pairs $(v_n, s_n)$ at $n = 3$ ($13, 239$), $n = 7$ ($2{,}165{,}017,\; 3{,}503{,}833{,}734{,}241$), $n = 23$ (`70d` & `140d` split primes), and $n = 25$ (`83d` Gaussian & `165d` split prime) addressable by a **1-byte** odd index $n$.
- **All-Sector 3D/4D Split-Quaternion Lift & 7-Core `x86_64` SISO (`dqf_m0..m5`):** Lifts planar `{1, 7} mod 8` norms to $x^2 + y^2 - 2(z^2 + w^2) = N$ covering `{1, 3, 5, 7} mod 8`, drives a $K \times 64$ $\mathrm{GF}(2)$ `NOR` optical drum sieve (`fn_coinsort`, `16–35 µs`) with Base-17 `PLL_64` (`[0, 6]` groove seed), runs 2-variable $\mathrm{SL}_2(\mathbb{Z}/n\mathbb{Z})$ matrix-trace Strong Lucas (`2.4x–3.3x` faster than 3-variable Selfridge at `2048b`), and factors `125b–155b` safe-prime semiprimes via projective Montgomery-ECM and 7-core Gray-code SIQS + $\mathrm{GF}(2)$ `XOR` elimination.

---

## 2. Two-Strand Antiparallel Phase-Locked Search & Error Repair
*Technical / DQF Spec: Antiparallel `5'→3' / 3'←5'` Chiral Duplex (`N_-(-q) == N_+(q)`), 3rd-Base Wobble & Exonuclease PLL*

To eliminate free-running beat slips and phase loss across multi-hundred-rung climbs while holding `BigInt=0` and `ContinuousMath=0`, the `v12.36–v12.37` Ladder PLL combines four deterministic discrete mechanisms:

1. **8-Tick Zero-Float `S20` Damper & 4-Beat Quadrature Target (`L10_EXT_QUAD4`):**  
   Tracks `CHIRAL_AMP_20` over the 8-tick (`*0..*7`) sliding window (`dqf8TickDcZ2Of`), comparing `dcZ2` via `cmpZ2Num` against `±20 * (-4, 3) = ±(-80, 60)` and `±20 * (-1, 1) = ±(-20, 20)` to steer global quadrature targets `L(-1) -> C(0) -> R(+1) -> C(0)` with `7/12` `S19` loop-integrator damping (`Math.trunc((prevIE * 7) / 12) + sDrift`).
2. **Antiparallel 2-Strand Duplex (`strandL` ⋈ `strandR`) & CNT Valley Pinches (`S33`):**  
   Separates leading $5' \to 3'$ `Left Entry` history (`Types 2, 1`) from lagging $3' \to 5'$ `Right Exit` history (`Types 3, 4`, fed continuously by winning rungs and zero-cost `hotReserve` Okazaki sibling hits). `computeDnaDuplexPinches` intersects opposite chiral valleys—exact CRT $K^+ \{73, 313\} \times K^- \{97, 193, 241\}$ on $\Phi_{24}$, Moiré aperture $K^- \{241, 601, 1201, 2521\} \times K^+ \{1321, 1801, 3361\}$ on $\Phi_{120}$, and Eisenstein-inert $\{41, 281, 401, 521\} \times$ split $\{241, 601, 1201\}$ on $\Phi_{40}$—to seat sniper pockets directly on counter-rotating prime intersections.
3. **Watson–Crick Complementary Base-Pair Tie-Breaker (`WC_COMP`) & CISS Helicity:**  
   Maps the 16 mirror-symmetric 5-slot `[l2, l1, ●, r1, r2]` subtypes onto complementary pairs (`2A ↔ 3A`, `2B ↔ 3B`, `2C ↔ 3C`, `2D ↔ 3D`, `1A ↔ 4D`, `1D ↔ 4A`) strictly as a zero-penalty **equal-MR tie-breaker**, while CISS couples sniper jump direction `jumpDir` to entry/exit barrier spin during neutral `C(0)` beats.
4. **`3'→5'` Exonuclease Proofreading Wave (`buildExonucleaseProofreadSnipers`):**  
   Before dropping out of sniper lock into an unlocked fallback wave, a bounded 7-pocket proofreading wave back-steps from `hotAncT` and `strandL`/`strandR` midpoints, catching boundary misses inside sniper lock with zero phase slip.

---

## 3. Verified Speed, Compression & Zero-Slip Test Results
*Technical / DQF Spec: Consolidated Empirical Benchmark Ledger (`v10.2` – `v12.46`, `BigInt=0`, `ContinuousMath=0`)*

### 3.1 Verified Zero-`BigInt` / Zero-Float 7-Worker `1024b` Phase-Lock Benchmark (`328 / 328 = 100.0%`)
*Static Token Audit across all 8 web files (`dqf_core.js`, `dqf_engines.js`, `ladder.html`, `foundry.html`, `vault.html`, `fuzzer.html`, `orbit_scope.html`, `DQF_v12.30_Standalone_Suite.html`): **`BigInt = 0`, `ContinuousMath = 0`**.*

| Engine (`1024b`, 7 Workers) | Wire Header | Rungs Locked | Avg MRs & `1-MR` Bullseyes | Quadrature `L/C/R` Alternation | `DC_rms` (`< 0.4142`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`cyc120_solinas` ($\Phi_{120}$ Pentadecet)** | `0x37` | **`100.0%` (`32 / 32`)** | **`3.5 MR`** (`12× 1-MR` • `8` Sib) | **`74.2%`** | `0.123` |
| **`cyc24_solinas` ($\Phi_{24}$ Pocklington)** | `0x31` | **`100.0%` (`48 / 48`)** | **`3.1 MR`** (`19× 1-MR` • `12` Sib) | **`72.3%`** | `0.132` |
| **`cyc40_solinas` ($\Phi_{40}$ Silver–Golden)** | `0x36` | **`100.0%` (`48 / 48`)** | **`2.9 MR`** (`18× 1-MR` • `11` Sib) | **`55.3%`** | `0.094` |
| **`pell_l05` (Rosetta `L05` 6-Rail Pell)** | `0x44..0x49` | **`100.0%` (`48 / 48`)** | **`3.9 MR`** (`14× 1-MR` • `3` Sib) | **`46.8%`** | `0.061` |
| **`rim_both` (`15:8` Dual-Corner `17/7`)** | `0x20..0x21` | **`100.0%` (`48 / 48`)** | **`4.4 MR`** (`15× 1-MR` • `6` Sib) | **`44.7%`** | `0.107` |
| **`sec4d_5` (4D Inert Sector 5 `QR17`)** | `0x08` | **`100.0%` (`24 / 24`)** | **`5.0 MR`** (`4× 1-MR`) | **`60.9%`** | `0.082` |
| **`proth` (2-Adic Proth + $O(1)$ $\zeta_8$)** | `0x40` | **`100.0%` (`32 / 32`)** | **`5.7 MR`** (`5× 1-MR`) | **`32.3%`** | `0.047` |
| **`auto_cycle` (6-Leader Rotation)** | `0x08..0x49` | **`100.0%` (`48 / 48`)** | **`4.4 MR`** (`13× 1-MR` • `5` Sib) | **`51.1%`** | `0.117` |
| **Combined Suite Total** | **`100% <= 56b`** | **`100.0%` (`328 / 328`)** | **`0` Phase Slips** | **Zero `L<->R` Whip-Snaps** | **Max `< 0.4142`** |

### 3.2 High-Bit Scale, Proof-Time, Mobile & `x86_64` SISO Milestones

| Engine / Discovery Tier | Wire Header | Documented Workload | Recorded Empirical Result | Wire Footprint & Ratio |
| :--- | :---: | :--- | :--- | :--- |
| **D21 Mode-3 Mersenne Codec** | `0x03..0x9E` | $M_{136279841}$ (`41,024,320` digits) | Encoded via `[P1, P0*(P-2), P4, P7]` (`D_snap == 2`) | `47 bits (7 B)` • `2,899,571 : 1` |
| **D57B Mega-Tower $\Phi_{1536}$** | `0x33 / 0x35` | `16,385`-bit (`4,933`-digit) cyclotomic | `14.16x` Bateman–Horn density lift | `40 bits (5 B)` • `409.63 : 1` |
| **D57A/B Solinas $\Phi_{384}$** | `0x34` | `16,783`-bit (`5,053`-digit) Pocklington proof | `21.75 s` (`20 MRs`) deterministic browser proof | `48 bits (6 B)` • `349.65 : 1` |
| **D57A Solinas $\Phi_{24}$ (~3K digits)** | `0x31` | `9,775`-bit (`2,943`d) & `8,236`-bit (`2,480`d) | `874.5 ms` (`3 MRs`) @ `9,775b`; `338.9 ms` (`1 MR`) @ `8,236b` | `56–64 bits` • `128.7–174.6 : 1` |
| **D56B/57A 2-Adic Proth (`8,192b`)** | `0x40` | $553\cdot 2^{8182} + 1$ (`2,466` digits) | `217.1 ms` (`1 MR`, `37.7 kb/s`) on 7-worker `131K` wheel | `56–64 bits` • `146.29 : 1` |
| **Desktop `500`-Prime Live Vault** | `0x08..0x49` | Chrome 7-core (`1024b` / `1280b` / `4,129b`) | `36.0 p/s` (`27.7 ms/p`) @ `1024b`; `51.5 p/s` @ `1280b`; `171.5 ms` @ `4,129b` | `48–56 bits` • `18.3–74.4 : 1` |
| **Mobile Android 7-Core $\Phi_{120}$** | `0x37` | `1.2Kb` & `2.2Kb` `193`-rung climb | `9.94 p/s` (`5.23 MR`) @ `1.2Kb`; `2.39 p/s` (`8.07 MR`) @ `2.2Kb`; `98.0%` lock | `40–48 bits` • `25.8–46.2 : 1` |
| **D45–D46 7-Core `x86_64` SISO** | `0x00..0x21` | `2,048b` $\mathrm{SL}_2(\mathbb{Z})$ BPSW & `125b–155b` RSA | `21.40 ms` (`2,048b` BPSW); `135.6 ms` (`125b` ECM); `1.44–2.99 s` (`141b–155b` SIQS) | Zero-compiler `W^X` `x86_64` |

---

## 4. Practical Cryptography Use Cases & Million-Prime Census Laws
*Technical / DQF Spec: Cryptographic Role Matrix (`NTT/ZK` vs. RSA) & Million-Prime $\mathbb{Q}(\zeta_8)$ Cone Laws (`S27`)*

### 4.1 Cryptographic Role Matrix & `secp256k1` Fixed-Base Scope
- **Fast Ephemeral / NTT / ZK Prime Generation & Compact Parameter Transport:** `0x31..0x4D` generate multi-thousand-bit deterministically proven primes with pre-extracted $O(1)$ subfield roots ($\sqrt{2}, \sqrt{-1}, \zeta_{2^m}$) and 48-to-56-bit `Chiral16` self-healing descriptors (ideal for verifiable parameter generation, Post-Quantum / ZK NTT roots, and air-gapped transport; **not** for secret RSA key primes, whose private factors must remain high-entropy unstructured integers).
- **`secp256k1` $\mathbb{Z}[\sqrt{2}]$ Scalar Decomposition Scope (Discovery 38):** Because `secp256k1` ($y^2 = x^3 + 7$, $j = 0$) carries a native $\mathbb{Z}[\omega]$ ($\omega^3 = 1$) cube-root endomorphism rather than a curve-native $\mathbb{Z}[\sqrt{2}]$ endomorphism, `divmod_z2` half-width (`<= 128b`) scalar splitting applies specifically to **fixed-base / precomputed-pair scalar multiplication** (`[k]G = [k_1]G + [k_2]([\lfloor\sqrt{2}\rfloor_n]G)`), whereas variable-base `[k]Q` uses standard $\mathbb{Z}[\omega]$ GLV.

### 4.2 Exact Million-Prime Gate Grammar & $\mathbb{Q}(\zeta_8)$ Subfield Cone Partitions ($p_1 \dots p_{1,000,000}$)
Auditing all $1{,}000{,}000$ primes below $15{,}485{,}863$ establishes four exact number-theoretic laws (`S27`):
1. **100% Deterministic Wheel-Sieved Markov Gate Grammar:** On the primorial wheel, consecutive prime stencil transitions obey `{T1 (Pin), T3 (Rgt)} -> {T1, T2 (Lft)}` and `{T2 (Lft), T4 (Opn)} -> {T3, T4}` with **`100.000%` determinism** (`0` exceptions across $10^6$ primes).
2. **Klein-4 Character Spine & Split $\leftrightarrow$ Inert Alternation:** $\chi_8(p) = (2/p)$, $\chi_4(p) = (-1/p)$, and $\chi_{-8}(p) = (-2/p)$ satisfy $\chi_8 \chi_4 \chi_{-8} = +1$ identically, with consecutive primes alternating between 2D Split `{1, 7} mod 8` and 4D Inert `{3, 5} mod 8` **`54.76%`** of the time (Chebyshev bias excess $+4.76\%$ over $50\%$).
3. **`L02` Entry-Gate Split Theorem:** Every canonical split-prime track $(a, b) \in \text{Track}_p$ ($a^2 - 2b^2 = p,\; 0 < 2b < a$) enters `Tape(a, b)` via **`P2`** when $p \equiv 1 \pmod 8$ ($b$ even) and via **`P1`** when $p \equiv 7 \pmod 8$ ($b$ odd) with `100%` exactness.
4. **Universal `(-1, 1) = √2 − 1` Cone Partition Across All Three Quadratic Subfields of $\mathbb{Q}(\zeta_8)$:**
   - **$\mathbb{Z}[i]$ (`p ≡ 1, 5 mod 8`, $x^2 + y^2 = p, 0 < y < x$):** $P(y/x < \sqrt{2}-1) = \frac{\pi/8}{\pi/4} = \mathbf{50.000\%}$ (`49.93% / 50.10%` empirical; even leg $\equiv 0 \pmod 4 \iff p \equiv 1 \pmod 8$).
   - **$\mathbb{Z}[\sqrt{-2}]$ (`p ≡ 1, 3 mod 8`, $u^2 + 2v^2 = p, u, v > 0$):** $P(\sqrt{2}v/u < \sqrt{2}-1) = \frac{\pi/8}{\pi/2} = \mathbf{25.000\%}$ (`24.96% / 25.07%` empirical; $v$ even $\iff p \equiv 1 \pmod 8$).
   - **$\mathbb{Z}[\sqrt{2}]$ (`p ≡ 1, 7 mod 8`, $a^2 - 2b^2 = p, 0 < 2b < a$):** Upper hyperbolic rim $b/a > (-1, 1) \iff N(a - b, b) < 0$ occupies exact Haar measure $1 - \frac{\operatorname{artanh}(2 - \sqrt{2})}{\ln(1 + \sqrt{2})} = \mathbf{23.843\%}$ (`23.94%` empirical).
