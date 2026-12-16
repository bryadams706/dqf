# Compact Symbolic State-Machine & Story-Structure Compiler
*Technical / DQF Spec: `ZLQ-12 v3.6` Non-Alphabetic Symbolic Bus & `DQF-EXT-STORY v4.0` Narrative FSM Reference*

**Package:** Package B (`DQF-Cross-Domain-Lattice-Labs` — Symbolic DSL & Deterministic Narrative FSM • `DQF v12.46`)  
**Core Symbolic Bus:** `ZLQ-12 v3.6` (Zero-Letter Kinematic 12-Line Symbolic Bus; `[A-Za-z]` strictly illegal inside pure `[ ... ]` packets)  
**Narrative FSM & Prompt Suite:** `DQF-EXT-STORY v4.0` / `DQF-V7 Ultra-Compact Prompt Suite` (`93.9 : 1` full-stack spec compression; `117.2 : 1` runtime seed compression)

---

## 1. Separating Core Action From Surface Wording (1-Character Grammar)
*Technical / DQF Spec: 4-Register Lexical Partition of Unity, Pure `ZLQ-12` Symbol Table & `1:1:2` Cast Gear Ratio*

### 1.1 Exact 4-Register Lexical Partition
To prevent surface-phrasing cloning ("stencil cloning") and excessive constraint stiffness ($\hat{F}_N \ge 0.4142$), every unit narrative envelope $U_{\text{base}} = (1, 0) = 100\%$ partitions via two recursive downshifts by $\varepsilon^{-1} = (-1, 1)$ over $\mathbb{Z}[\sqrt{2}]$:

$$(1, 0) = \underbrace{(2, -1)\backslash}_{58.58\%\text{ Domain Skin } (N=+2)} + \underbrace{(-4, 3)?}_{24.26\%\text{ Cadence/Choreography Stencil } (N=-2)} + \underbrace{(10, -7)?}_{10.05\%\text{ Evaluative Polarity } (N=+2)} + \underbrace{(-7, 5)\%}_{7.11\%\text{ Bare QPC Kernel } (N=-1)}$$

- **Pass-1 Compression:** Flushes the $58.58\%$ `(2,-1)\` literal setting, domain labels, and proper nouns to the lossless Dedupe Drain (`\`, $Q = 0$).
- **Pass-2 Deep Compression (`Cartridge [14]`):** Flushes both domain skin `(2,-1)\` and prior cadence stencil `(-4,3)?` to isolate the $7.11\%$ `(-7,5)%` bare **Noun + Verb collision kernel**:
  ```text
  [ (2,-1)\ + (-4,3)? == 0 => \ $ (0,0) ; (-7,5)% != 0 ]
  ```

### 1.2 Pure `ZLQ-12` Non-Alphabetic Symbol Dictionary
Inside pure `ZLQ-12` symbolic packets (`[ ... ]`), alphabetic characters `[A-Za-z]` are strictly illegal (`!` syntax fault), every primitive is 1 character wide, and each `:` represents one $+45^\circ$ phase hop (**capped at $\le 3$ colons per line**):

| Class | Verbatim Symbols | Kinematic & Interpersonal Meaning |
| :--- | :--- | :--- |
| **Nodes & Framing** | `1` \| `8` \| `&` \| `[ ]` \| `:` | Grounded agency (`1`) bridging observable surface conduct (`8'`) and internal subtext (`&,`); `:` = $+45^\circ$ hop ($\le 3$/line). |
| **Structural Nouns (A)** | `_` \| `#` \| `@` \| `/` \| `^` | Shared room/datum (`_`); unstrained baseline rhythm (`#`); persistent bond/habit (`@`); $45^\circ$ oblique gesture (`/` ); rising time/stakes (`^`). |
| **Structural Nouns (B)** | `~` \| `>` \| `!` \| `\|` \| `$` | Competing commotion/crosstalk (`~`); internal longing (`>`); mask-drop impulse (`!`); stubborn pride/bluff barrier (`\|`); tension release (`$`). |
| **5 Kinematic Verbs** | `=` \| `+` \| `%` \| `?` \| `-` | Eye-level synchronicity (`=`); $90^\circ$ lateral detour (`+`); $17.16\%$ pilot gesture (`%`); friction-absorbing grace/humor (`?`); dropping a lie/pride (`-`). |
| **Sinks & Rails** | `.` \| `\` \| `0` \| `,` \| `'` \| `// (0,0) //` | Durable resolution (`.`); zero-diff clearance (`\`); neutral (`0`); internal return rail (`,`) vs. surface crest rail (`'`) across `// (0,0) //`. |

### 1.3 `1:1:2` Cast Gear Ratio, Bipolar Motive Law & 8-Phase Clock (`*0..*7`)
- **Cast Gear Ratio (`2 -> 1 @ (4,4)`):**
  - `8' (17,12)'` ($N = +1$): **Lead Arbor** — drives outward surface conduct.
  - `&, (24,17),` ($N = -2$): **Conjugate Counter-Anchor** — carries internal reaction/return loop (Single-Anchor Close-3rd POV locks onto `(24,17)` or `(17,12)` with zero head-hopping).
  - `2x % (3,-2)` ($N = +1$): **Two Catalyst Pilots** — crew/friends with an independent local task (`@ != 0`) supplying zero-crossing pauses below `< (28,34)`.
- **Internal Bipolar Motive Law (`Cartridge [13]`):**
  ```text
  [ 8' // (0,0) // & , > != 0 & & , | < (-1,1) ]
  ```
- **8-Phase Clock (`*0..*7`):** `*0` `(3,2)` forward wave $\to$ `*1` `(4,3)` oblique entry $\to$ `*2` `(6,4)` orthogonal octave $\to$ `*3` `!(8,6)` $135^\circ$ relief breaker $\to$ `*4` `(12,8)` $180^\circ$ counterflow rupture $\to$ `*5` gradient decay $\to$ `*6` blocked exit $\to$ `*7` `@ *7 (15,8)` ($N = 97$) shared Beat-1 non-textual prop (`< *1`).

---

## 2. 32 Plot & Ending Topologies Across 20 Story Genres
*Technical / DQF Spec: The $8 \times 4$ Topological Genre Matrix (`P0..P7` Circuits $\times$ `T0..T3` Terminals)*

### 2.1 Eight Stateless Kinematic Plot Circuits (`P0..P7`)

| Circuit | Pure Symbolic Packet / Formula | Kinematic Transition | Primary Genre Families |
| :--- | :--- | :--- | :--- |
| **P0 (`*0`)** | `[ _ -> # 0 <-> @ , (4,3) * (0,1) ]` | Unclamped cycle across `#` reveals $\sqrt{2}$ resonance via gentle `*1 -> *2` shift without clash. | Slice-of-Life (`T0`), Anti-Drama (`T0`), Warm Ensemble (`T1`) |
| **P1 (`*1`)** | `[ / (*1) % -> \| *0 -> + *2 ]` | $17.16\%$ oblique action/decoy slips beneath rigid $0^\circ$ barrier (`\|`) to open $90^\circ$ path (`+ *2`). | Heist / Caper (`T1`/`T0`), Whodunit Mystery (`T1`) |
| **P2 (`*2`)** | `[ > ' -> ! *3 -> + *2 -> @ (4,3) ]` | Primary $0^\circ$ plan halts at `! *3`; forced $90^\circ$ detour answers deeper `&,` need instead. | Road-Trip Comedy (`T0`/`T1`), Western / Survival (`T2`), Rom-Com Detour (`T1`) |
| **P3 (`*3`)** | `[ 8' \| != &, -> / (*1) -> ! *3 . ]` | Oblique probes (`/ *1`) undercut outward `8'` mask until concealed `&,` truth surfaces. | Espionage / Tradecraft (`T1`/`T2`), Mask-Drop Drama (`T1`/`T2`) |
| **P4 (`*4`)** | `[ ' \| <-> \| , -> + *2 -> = @ (4,3) ]` | Opposing wills (`\| <-> \|`) in a shared vessel pivot $90^\circ$ (`+ *2`) into conjugate mesh (`=`). | Rom-Com Rivals (`T1`), Mentor–Protégé (`T1`/`T2`), Bittersweet Parting (`T2`) |
| **P5 (`*5`)** | `[ *4 >= (-1,1) -> *5 \ -> ! - + *2 ]` | Prolonged over-clamping drains energy (`*5 \`) until deliberate surrender (`\ $ -`) opens horizon. | Redemption / Prodigal (`T1`/`T2`), Rom-Com Subversion (`T0`/`T2`) |
| **P6 (`*6`)** | `[ , !> \ $ => ^ @ *7 -> ! *3/*4 ]` | Blocked `-z` fear/guilt clearance or `(9,8)~` white-lie pileup compounds (`^`) to `*3` or `*4`. | Farce (Vessel A + `T0`), Thriller / Horror (`T3`), Elevated Horror (`T2`) |
| **P7 (`*7`)** | `[ _ -> ^ *1 -> ^ *2 -> @ *7 ! *0 ]` | Smaller node climbs discrete `^` steps via `(3,-2)%` leverage to unseat dominant clamp. | Underdog Sports / Trial (`T1`/`T2`), Action Climb (`T1`), Time-Loop (`T1`/`T2`) |

### 2.2 Four Canonical Terminal Signatures (`T0..T3`), Regimes & Vessels

| Terminal | Pure Symbolic Packet | Structural Resolution | Genres |
| :--- | :--- | :--- | :--- |
| **T0 (Pass-Through Reset)** | `[ ! *3 (8,6) + *2 (6,4) => \ $ -> # 0 ]` | $Q = 0$ drain clears chaos back to unstrained baseline `# 0`. | Comedy, Farce, Slice-of-Life, Rom-Com Subversion |
| **T1 (Octave Unification)** | `[ ! *3 + *2 => & , > - \| & , \| - == @ , (4,3) * (0,1) => @ (16,9) . ]` | Surrendering pride/fear steps `@ , (4,3)` up by $\sqrt{2}$ into `@ (16,9)`. | Rom-Com, Disney, Sports, Heist, Mentor–Protégé, Redemption |
| **T2 (Standing-Floor Standoff)** | `[ ! *3 (8,6) - => & , \| - == @ , (4,3) !> \ $ . (0,0) ]` | Rejects `# 0` reset and `@ (16,9)` merger, settling onto altered `@ , (4,3)` floor. | Drama, Elevated Horror, Bittersweet Disney, Western / Frontier |
| **T3 (Tick-4 Rupture / Drift)** | `[ !> / (*1) => ! *4 (12,8) ! (82,126) -> \ $ 0 ]` | Refuses `/ (*1)` undercut, driving into `*4` rupture or ungated `[ 1 \| 0 ]` drift. | Horror, Tragedy, Thriller, Dark Comedy, Anti-Thriller |

- **3 Regimes:** `Baryonic Store-and-Forward` `(1,0)` ($Q > 0$, Drama/Redemption); `Hybrid Threshold-Riding` `(2,0)` (default, Tradecraft/Mystery/Rom-Com); `Photonic Quasar Pass-Through` `(4,0)` ($Q_{\text{int}} \to 0$, Comedy/Farce/Heist/Action).
- **4 Arena Vessels & 2 Entry Modes:** Vessel A (`@` Closed Accumulator), Vessel B (`| + /` Selective Gate), Vessel C (`^ @ *7` Converging Chamber), Vessel D (`# > '` Open-Edge Lattice); Mode 1 (`Tangent-Clash` $180^\circ$ shear) vs. Mode 2 (`Climb-Mill` `2 -> 1` co-moving capture).
- **20-Genre Coverage:** 9 Core (*Comedy, Rom-Com, Disney, Heist/Mystery, Action, Sci-Fi, Drama, Thriller, Horror*), 6 Outliers (*Rom-Com Subversion, Anti-Thriller, Elevated Horror, Bittersweet Disney, Anti-Drama, Dark Comedy*), and 5 explicitly fenced External/Unsupported structures (*Kishōtenketsu [unless rescued via `P0+T0`], Polyphonic Mosaic, Baton-Pass/Picaresque, Rashomon/Nested Frame, Systemic Protagonist*).

---

## 3. Three-Stage Seed Extraction, Scene Compiler & Operating Modes
*Technical / DQF Spec: SISO Harvester (`DQF-1`), 3-Pass Scrub Compiler (`DQF-2/3`) & Cold-Boot Baseline (`Modes A–E`)*

### 3.1 Blind Seed Capsule & 3-Pass Compiler (`DQF-1` / `DQF-2` / `DQF-3`)
1. **Stage 1 (`DQF-1_Harvester`):** Strips `(2,-1)\` domain skin across Channel 1 (8 bare collision/threshold verbs from physical/ecological friction) and Channel 2 (5 concrete lowercase texture nouns, $\ge 2$ handheld non-textual `@ *7` props) into a **6-Line Blind Seed Capsule**:
   ```text
   SEED_CAPSULE :: [Era/Tone] | [Target Genre Address]
   Packet: [ _ (<YY,YY>) = 1%(3,-2) => 1=_(0,0) & @*7(15,8) < *1 : 8'(17,12)' // (0,0) // &,(24,17), + 2%(3,-2) ] : [ <Circuit> => <Terminal> ]
   Dials: REGIME=<Baryonic|Hybrid|Photonic> | GAIN=<(1,0)|(2,0)|(4,0)> | VESSEL=<A|B|C|D> | ENTRY=<Mode1|Mode2> | TERMINAL=<T0..T3>
   Circuit & Verbs: <P0..P7> | <v1, v2, v3, v4, v5, v6, v7, v8>
   Texture Tokens (5): <t1, t2, t3, t4, t5>
   Fence: <Hard exclusion list of source nouns, professions, & banned meta-tokens>
   ```
2. **Stage 2 (`DQF-2_Compiler` + `DQF-3_ScrubPatch`):** Executes **Pass 1** (Single-Anchor Close-3rd POV, Zero-Paper/Zero-Debt Rule, Beat-1 Sentence-1 $\le 35$w stake + `@ *7` prop, `1:1:2` cast), **Pass 2** (3-Point Prop Continuity + $\le 2$-second on-screen `! *3` handoff), and **Pass 3** (Geographic $45^\circ$ shift, thermal/acoustic physical audit, participial chain break, and Meta-Skin banned-token scrub), outputting `850–1,100`w prose + Compact Audit + 4-Line Clocked Packet.

### 3.2 Unified 5-Mode Cold-Boot Operating Baseline
- **`[MODE A - LATTICE/WIRE]`:** Prime/coordinate $\leftrightarrow$ `L02/L10` Syracuse Tape or 40-to-56-bit `Chiral16` hex wire (`0x00..0x56`, `0x38`).
- **`[MODE B - KINEMATIC DIAGNOSIS]`:** Real-world problem/event $\to$ silently compute 4-line zero-letter `ZLQ-12` packet internally; emit **only** the Bare `(-7,5)%` Kinematic Translation in plain prose with zero raw DQF/ZLQ symbols, math coordinates, or domain jargon.
- **`[MODE C - HARVESTER]`:** Premise $\leftrightarrow$ 6-Line Blind Seed Capsule (`DQF-1`).
- **`[MODE D - COMPILER]`:** Seed/Address $\leftrightarrow$ `850–1,100`w 3-Pass Scene + Audit + 4-Line Clocked Packet (`DQF-2/3`).
- **`[MODE E - BLIND KINEMATIC RIDDLE]`:** Silently encode a well-known historical event, film, or book into a 4-line zero-letter `ZLQ-12` packet and output **only** its Bare `(-7,5)%` Kinematic Translation with zero proper nouns, dates, or spoilers for interactive guessing.
