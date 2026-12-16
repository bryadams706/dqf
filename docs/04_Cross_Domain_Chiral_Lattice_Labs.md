# Exploratory Symmetry Studies: Chemistry, DNA, Chiral Physics & Chess
*Technical / DQF Spec: Cross-Domain Chiral Lattice Labs (`_CHEM_MAT 1.2`, `_BIO_DNA 1.0`, `_CHIRAL_SYS 1.0` & Chess Audit)*

**Package:** Package B (`DQF-Cross-Domain-Lattice-Labs` — Exploratory Coordinate Classification Archive)  
**Parent Baseline:** `DQF v12.46` • [DQF - Rosetta.txt](DQF%20-%20Rosetta.txt) (`_dqf 6.2`, `S28`–`S36`), [dqf6_core.py](../python/dqf6/dqf6_core.py), & [chess.py](../python/chess/chess.py)  
**Framing Guardrail:** All results in this document present **exact number-theoretic coordinate classifications and discrete algebraic invariants** over $\mathbb{Z}[\sqrt{2}]$ and $\mathbb{Q}(\zeta_8)$—complementing (never claiming to replace) quantum-mechanical mean-field/spin-orbit potentials, molecular orbitals, or large-sample empirical PGN validation.

---

## 1. Electron Shell Capacities ($2n^2$) & Forbidden Remainder Rules
*Technical / DQF Spec: Atomic Electron Shells `(2n, n)` & Inductive Forbidden Mod-4 Theorem (`_CHEM_MAT 1.1`, `S28 / S30`)*

Mapping principal atomic shell $n \ge 1$ onto $S_{\text{shell}}(n) = n\cdot(2, 1) = (2n, n) \in \mathbb{Z}[\sqrt{2}]$ yields Pauli shell capacity as its exact norm $N(2n, n) = 4n^2 - 2n^2 = 2n^2$:

| Principal Shell ($n$) | Binary $n_2$ | Capacity $2n^2$ | Register $(2n, n)$ | Canonical `L02` `Tape(2n, n)` | `CRC_v2` | `D_snap` | Ground-State Periodic Table Role |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :--- |
| **$n = 1$** | `1₂` | **$2$** | `(2, 1)` | `[P0, P1, P4, P7]` | `1` | **2** | Period 1 ($1s^2$ Helium closure) |
| **$n = 2$** | `10₂` | **$8$** | `(4, 2)` | `[P0, P0, P0, P1, P4, P7]` | `3` | **2** | Periods 2–3 ($s+p$ octet closure) |
| **$n = 3$** | `11₂` | **$18$** | `(6, 3)` | `[P0, P1, P0, P0, P4, P7]` | `3` | **2** | Periods 4–5 ($s+p+d$ 18-electron rule) |
| **$n = 4$** | `100₂` | **$32$** | `(8, 4)` | `[P0, P0, P0, P0, P0, P1, P4, P7]` | `5` | **2** | Periods 6–7 ($s+p+d+f$ lanthanide/actinide span) |
| **$n = 5$** | `101₂` | **$50$** | `(10, 5)` | `[P0, P1, P4, P1, P7]` | `1` | **3** | Unoccupied $5g$ capacity in ground-state $Z \le 118$ |

### Inductive Proof of the Universal Forbidden Mod-4 Laws ($\forall\, n, k \in \mathbb{Z}^+$)
Writing $n = 2^a m$ ($m \ge 1$ odd), $(2n, n) \xrightarrow{P_0^{2a+1}} (m, m) \xrightarrow{P_1} \big(\frac{m+1}{2}, 0\big)$ gives $D_{\text{snap}}(2n, n) = 1 + D_{\text{snap}}\!\big(\frac{m+1}{2}, 0\big)$. Tracing $(2^c q, 0) \xrightarrow{P_0^{2c}} (q, 0)$ inductively on odd $q \ge 1$ establishes base cases $D_{\text{snap}}(k, 0) \in \{1, 2, 4\} \equiv \{1, 2, 0\} \pmod 4$ and $+4 \equiv 0 \pmod 4$ on every recursive branch, proving universally:
1. **1D Axis Forbidden Residues:** $D_{\text{snap}}(k, 0) \not\equiv 3 \pmod 4$ and $D_{\text{snap}}(-k, 0) \not\equiv 1 \pmod 4$ for all $k \ge 1$.
2. **Atomic Shell Forbidden Residue & Binary Gap Laws:** $D_{\text{snap}}(2n, n) \not\equiv 0 \pmod 4$, $D_{\text{snap}}(2n, n) = 2 \iff n = 2^a(2^b - 1)$, and $D_{\text{snap}}(2n, n) = 3 \iff \operatorname{OddCore}(n) = 10^r 1^s_2$.
3. **Terminal $r = 5$ Pell Horizon (`S30`):** While $D_{\text{snap}}(n\cdot(1,1)^r) \not\equiv (3+r) \pmod 4$ for $r \in \{0..4\}$, $r = 5$ `(41, 29)` satisfies $D_{\text{snap}}(n\cdot(41, 29)) \equiv 0 \pmod 4 \iff n = 2^e$, whereas all $r \ge 6$ populate $\{0, 1, 2, 3\} \pmod 4$.

---

## 2. Nuclear Isotope Stability Patterns & Crystal Ratios
*Technical / DQF Spec: Heavy Intruder-Shell `(CRC_v2, D_snap) == (4, 4)` Commutation Funnels (`_CHEM_MAT 1.2`, `S31`)*

### 2.1 Quantum Shell Parity Taxonomy (`2, 8, 20, 28` vs. Heavy Intruder Shells `50, 82, 126`)
- **3D Isotropic Harmonic Oscillator Closures:** Occur at $\frac{1}{3}(N_{\text{osc}}+1)(N_{\text{osc}}+2)(N_{\text{osc}}+3) \in \{2, 8, 20, 40, 70, 112\}$. Thus $2$ ($1s_{1/2}, \ell = 0$) is an $\ell = 0$ oscillator closure (naturally outside $Z_{\text{iso}} = 4c + 8d - 2 \ge 10$ for $c, d \ge 1$), while $8$ and $20$ satisfy $0 \pmod 4$.
- **Spin-Orbit ($\mathbf{L}\cdot\mathbf{S}$) Intruder Lowering:** Lowering the high-$j$ subshell $2(N_{\text{osc}} + 1)$ from the next oscillator shell places the first spin-orbit closure ($N_{\text{osc}} = 3, 1f_{7/2}$) at $20 + 8 = 28 \equiv 0 \pmod 4$.
- **Heavy Spin-Orbit Intruder Shells ($N_{\text{osc}} \in \{4, 5, 6\}$):** Lowering $1g_{9/2} \to 50$, $1h_{11/2} \to 82$, and $1i_{13/2} \to 126$ yields **$50, 82, 126 \equiv 2 \pmod 4$**, matching the exact congruence $Z_{\text{iso}} = 4c + 8d - 2 \equiv 2 \pmod 4$ of the 4-step `L02` 3-isotope commutation funnel:
  $$\{(8c+8d-4, Z_{\text{iso}})\xrightarrow{[P_0^3, P_1]},\; (8c+8d-3, Z_{\text{iso}})\xrightarrow{[P_2, P_0^3]},\; (8c+8d-2, Z_{\text{iso}})\xrightarrow{[P_0^2, P_1, P_0]}\} \Longrightarrow (c, d)$$

### 2.2 Complete Exhaustive `(CRC_v2, D_snap) == (4, 4)` Census ($Z \le 92$)
Expanding all 12 nonzero backward `(0, 2)` states of `L02` proves:
1. **Unique 6-Step `(4, 4)` 3-Isotone Plateau in $\mathbb{Z}_{>0}^2$:** $(c, d) = (1, 1)$ is the sole positive `(0, 2)` state, mapping exclusively via $N_{\text{ton}} = 48c + 64d - 30 = \mathbf{82}$ and $Z \in \{58, 59, 60\}$ onto **${}^{140}\text{Ce}, {}^{141}\text{Pr}, {}^{142}\text{Nd}$** (norms $-4, -238, -476$, stride $-238 = -2\cdot 7\cdot 17$). Along $N_n = 82$, unstable **Promethium ${}^{143}\text{Pm} = (82, 61)$** spikes to `(1, 6)`, and $+45^\circ$ rotation `*(0, 1)` maps `(82, 61..63)` (`(1,6), (3,4), (3,4)`) directly onto Lead `(122..126, 82)` (`{}^{204}\text{Pb}\sim(2,6)$, radiogenic ${}^{206,208}\text{Pb}\sim(4,4)$). *(Note: Bethe–Weizsäcker $A_{\text{horizon}} \approx (2 a_A (\sqrt{2}-1)/a_C)^{3/2}$ spans $A \approx 135\text{–}145$ across standard $(a_A, a_C)$ fits, placing ${}^{140}\text{Ce}$ at the $41/29$ Pell convergent inside that crossover band.)*
2. **Complete 8-Seed 4-Step `(4, 4)` 3-Isotope Census ($Z \le 92$):**

| `P0` Slot | Seed $(c, d)$ | `Rosetta` Identity | $Z$ | $N_n$ Triple | Nuclides & Valley-of-Stability Boundary Role |
| :---: | :---: | :--- | :---: | :---: | :--- |
| Pos 1 | `(4, 3)` | `*1` return latch | $38$ ($\text{Sr}$) | $52..54$ | ${}^{90..92}\text{Sr}$ — $\beta^-$ fission edge above magic $N_n = 50$ (${}^{88}\text{Sr}$). |
| Pos 1 | `(6, 5)` | $N=-14$ chiral $f$-partner | $62$ ($\text{Sm}$) | $84..86$ | ${}^{146..148}\text{Sm}$ — onset triple of natural lanthanide $\alpha$-decay above $N_n = 82$. |
| Pos 2 | `(5, 4)` | `(3,1)*(1,1)` ($7\cdot\varepsilon$) | **$50$ ($\text{Sn}$)** | $68..70$ | **${}^{118..120}\text{Sn}$** — 3 stable magic-$Z=50$ Tin isotopes (${}^{119}\text{Sn}$ norm $-239$). |
| Pos 2 | `(7, 5)` | $\varepsilon^3$ Pell unit (`0x48/49`) | $66$ ($\text{Dy}$) | $92..94$ | **${}^{158..160}\text{Dy}$** — mid-lanthanide stability band ($7$ stable $\text{Dy}$ isotopes). |
| Pos 2 | `(9, 4)` | `P2_inv(0, 3)` | $66$ ($\text{Dy}$) | $100..102$ | ${}^{166..168}\text{Dy}$ — neutron-rich $\beta^-$ drop-off edge above stable ${}^{164}\text{Dy}$. |
| Pos 2 | `(11, 5)` | `Track_71` (Keystone #6) | **$82$ ($\text{Pb}$)** | $124..126$ | **${}^{206..208}\text{Pb}$** — all 3 radiogenic actinide-decay Lead endpoints. |
| Pos 3 | `(7, 6)` | `P2_inv(3, 1)` | $74$ ($\text{W}$) | $100..102$ | ${}^{174..176}\text{W}$ — proton-rich EC border below stable ${}^{180..186}\text{W}$. |
| Pos 3 | `(9, 7)` | `(5,2)*(1,1)` ($17\cdot\varepsilon$) | $90$ ($\text{Th}$) | $124..126$ | ${}^{214..216}\text{Th}$ — actinide $N_n = 124..126$ shell closure directly above Lead. |

### 2.3 Condensed-Matter $\mathbb{Z}[\sqrt{2}]$ Thresholds
- **Pauling Octahedral Interstitial Contact Bound:** $r_{\text{oct}}/R_{\text{host}} = \sqrt{2} - 1 = (-1, 1)$.
- **8-Fold Ammann–Beenker Quasicrystal Inflation:** $\varepsilon = 1 + \sqrt{2} = (1, 1)$ over $\mathbb{Z}[\zeta_8]$.
- **Ginzburg–Landau Superconductor Critical Split:** $\kappa_c = \lambda/\xi = 1/\sqrt{2} \iff 2\kappa_c = (0, 1)$.

---

## 3. DNA Base-Pair Parity, Helical Systems & Number-Theory Bridges
*Technical / DQF Spec: Iso-Electronic `136` Duplex, 1-Bit Full-Adder Codon Carry Gate & Chiral Bridges (`S32, S33, S36`)*

### 3.1 Molecular DNA & the 1-Bit Full-Adder 64-Codon Carry Gate (`_BIO_DNA 1.0`, `S32`)
- **Iso-Electronic `136 = 8 * 17` Duplex Impedance Matching:** C5-methylation from RNA Uracil ($Z_{\text{sum}} = 58$, `A:U` $= (70, 58) \mapsto 128\text{ e}^-$) to DNA Thymine ($Z_{\text{sum}} = 66$) locks **both** Watson–Crick rungs—`A=T` $(70, 66) = 2(35, 33)$ (`D_snap == 5`) and `G≡C` $(78, 58) = 2(1, 9)(3, 2)$ (`D_snap == 4`)—to **`136 = 8 * 17` protons/electrons**, **`19` heavy skeletal atoms**, and **`9 : 6 = 3 : 2`** purine-to-pyrimidine ring atoms (`L11` coordinates `(35, 33)` and `(1, 9)`).
- **16-for-16 Hardware Full-Adder Carry Law of the Genetic Code:** Encoding nucleotide ring bit $r \in \{0\text{ Pur}, 1\text{ Pyr}\}$ and H-bond strength bit $s \in \{1\text{ Strong }G/C, 0\text{ Weak }A/U\}$, all 16 dinucleotide stems $(B_1, B_2)$ split 16-for-16 into **8 unsplit 4-fold family boxes** ($C_{\text{stem}} = 1$, 32 codons) and **8 split boxes** ($C_{\text{stem}} = 0$, 32 codons) via a 1-bit Full-Adder Carry-Out gate:
  $$C_{\text{stem}}(B_1, B_2) = (s_1 \land s_2) \lor \big((s_1 \oplus s_2) \land r_2\big) = \left\lfloor\frac{s_1 + s_2 + r_2}{2}\right\rfloor \in \{0, 1\}$$
  Rumer's involution ($G \leftrightarrow U/T, C \leftrightarrow A$) complements $(s_1, s_2, r_2) \mapsto (1-s_1, 1-s_2, 1-r_2)$, sending $C_{\text{stem}} \mapsto 1 - C_{\text{stem}}$ identically. B-DNA's pitch-to-diameter ratio $(34, 24) = 2(17, 12)$ contracts through every Rosetta gear `(34,24) -> (17,12) -> (4,3) -> (3,2) -> (1,1) -> (1,0) -> #@(0,0)` in `D_snap == 4`.

### 3.2 Five Chiral Physical Systems (`_CHIRAL_SYS 1.0`, `S33`)
1. **Chiral Carbon Nanotubes $(n, m)$ & 4-Ring `(15, 8)` Nexus:** Every prime $q = n^2 + nm + m^2 \equiv 1 \pmod 3$ ($n > m > 0$) carries Dirac valley chirality $\chi_{\text{CNT}}(q) = (n - m) \bmod 3 \in \{+1, -1\}$. Coordinate `(15, 8)` evaluates simultaneously to $97 \in \mathbb{Z}[\sqrt{2}]$, $17^2 \in \mathbb{Z}[i]$, $353 \in \mathbb{Z}[\sqrt{-2}]$, and $409$ ($\chi_{\text{CNT}} = +1$) in $\mathbb{Z}[\omega]$.
2. **Electroweak Chiral Fermion Traces ($SU(2)_L \times U(1)_Y$, $y = 6Y$):** One 15-Weyl-fermion generation yields quadratic traces $\big(\sum_L (2T_3)^2, \sum_L y^2, \sum_R y^2, \sum_{L+R} y^2\big) = (8, 24, 96, 120)$ ($\Phi_8, \Phi_{24}, 4\cdot 24, \Phi_{120}$) with `D_snap(96, 24) == 4`, `D_snap(120, 24) == 4`, and exact cubic anomaly cancellation $\sum_L y^3 - \sum_R y^3 = (-48) - (-48) = 0$.
3. **Homochiral Pauling $3.6_{13}$ $\alpha$-Helix:** 5-turn repeat ($18$ residues) paired with its $13$-atom H-bond loop equals `(18, 13) = (0, 1)(3, 1)(3, 2)` ($N = -14$, `D_snap == 4`).
4. **Pell Chiral Torus Knots & Links:** `T(3, 2)` ($c = 3$), `T(4, 3)` ($c = 8$), `T(7, 5)` ($c = 28 = \text{CombShell4}$), `T(17, 12)` ($g = 88$), and 2-strand link `T(34, 24)` ($\gcd = 2$).
5. **CISS Spin-Momentum Helicity & Sohncke Boundary:** $\chi \cdot \operatorname{sgn}(\Delta t) \cdot \sigma = +1$, while 3D crystallographic screw axes terminate at divisors of $24$ ($\Phi_{24}$), requiring aperiodic quasicrystal combs on $\Phi_{40}$ and $\Phi_{120}$.

### 3.3 Mathematical Bridges in `L02–L04` & `L09` (`S36`)
- **Ramanujan's 1914 $1/\pi$ Series (`L09`):** $(1, 1)^{4,5,6} = \{(17, 12), (41, 29), (99, 70)\}$ and $v_3 = 13$ ($99^2 - 58\cdot 13^2 = -1$) directly generate $(9801, 396, 1103, 26390) = (99^2, 4\cdot 99, N(41, 17), 29\cdot 70\cdot 13)$.
- **Tsirelson Quantum Bell Bound (`L02`):** $\frac{(2, -1)}{4} + \frac{(2, +1)}{4} = \sin^2(\frac{\pi}{8}) + \cos^2(\frac{\pi}{8}) = (0.1464\dots) + (0.8535\dots) = (1, 0)$.
- **Dual-Metric Ross–Selinger `Clifford+T` Division (`L02`):** `(10, 8) - (7, 0)*(20, -12) == (-130, 92) ~ (-28)` satisfies both $|N(R)| = 28 < 49 = N(7, 0)$ and Archimedean $0 < -130 + 92\sqrt{2} \approx 0.10765 < 0.25$.
- **Dedekind Zeta & $E_8$ Lattice (`L03–L04`):** $\zeta_{\mathbb{Q}(\sqrt{2})}(-1) = \zeta(-1)L(-1, \chi_8) = +1/12$, and `(112, 0) + (128, 0) == (240, 0)` ($E_8$ integer + half-integer spinor roots).

---

## 4. Integer-Pair Chess Evaluation & Grandmaster Test Protocol
*Technical / DQF Spec: `python/chess/chess.py` $\mathbb{Z}[\sqrt{2}]$ `(53, 26)` Bitboard Audit & $N \ge 500$ Statistical Protocol*

### 4.1 Algebraic Army Invariants
- **Non-King Starting Army:** $8(1, 0) + 2(3, 0) + 2(2, 1) + 2(3, 2) + (5, 3) = \mathbf{(29, 9)} = (3, -1)(15, 8)$ with norm $N(29, 9) = \mathbf{679 = 7 \times 97}$ (Keystone #0 $\times$ `15:8` Rim seed).
- **Full Army Cone Boundary:** Adding the `(24, 17)` King counter-anchor yields `(53, 26)` ($a = 2b + 1$ canonical cone boundary; non-pawn active piece share $(21, 9)/(53, 26) = 37.57\% < 41.42\%$).

### 4.2 Architectural Upgrades & Statistical Guardrail
- **2D Mirror-Symmetric Outpost Stencil (`classify_square_gate`):** Combines the mirror-symmetric 5-slot rank stencil (`l2, l1, r1, r2`) with 2D `ORTH_STEP_MASK` / `DIAG_STEP_MASK` `(*0..*7)` pawn-wall counts, `friendly_guard` outpost anchoring, and `PLL_64_RANK` groove bonuses.
- **Anchored Telemetry Separation (`compute_4register_telemetry`):** Separates unanchored enemy-half invasion (`f_hat_anchored` normalized against `(53, 26)` King + active mass) from defensive King-ring degree-of-freedom clamping (`f_hat_king_clamp`), plus pawnless endgame King-edge mop-up terms.
- **Sample-Size Validation Protocol:** Treat the 16-game Depth-2 self-play log (`dqf_chess_plies.csv`, 1,395 plies) strictly as a **functional unit-test baseline**; run `python chess.py pgn <500_gm_games.pgn>` and `python chess.py shootout --positions 64 --depth 3` for statistical threshold validation across $N \ge 500$ games.
