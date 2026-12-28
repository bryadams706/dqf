# DQF Ahead-of-Time (`.dqf`) 4-Tier Unsigned-Rail Compiler & Grammar (`v2_1`)

Generated: 2026-12-28

Ahead-of-Time (AOT) discrete physical-math specification language compiled by [dqfc.py](../tools/dqfc.py) and verified before code emission against [DQF - Rosetta.txt](./DQF%20-%20Rosetta.txt) via [rosetta_oracle.py](../tools/rosetta_oracle.py). Every `.dqf` unit is sealed on disk with a `CRLF`-immune `Chiral16` (`BLK:256` `CRC16-CCITT` `0x1021` + `F257` + `F65537`) 1-bit self-healing `SEAL` footer and lowers into zero-closure, zero-float JavaScript (`0 deg` `src/*.js`), `180 deg` registry tables, and `270 deg` / `90 deg` integer HTML/CSS/UI bindings.

---

## 1. Core Physical & Structural Axioms (`abstractions == null`)

1. **4-Tier 1-to-1 File Hierarchy (Composition Strictly By Reference):**
   - `*.orbit.dqf` (`ORBIT`): **Stateless single-operation** 1:1 reversible shift-swap-add atom (`OP_FWD` / `OP_REV`) grounded to its enclosing `b3` `DC_OFFSET` reference rail `R`. Forbids raw JavaScript, floats, closures, and raw 32-bit `<<` / `>>>` operators.
   - `*.mod.dqf` (`MODULE`): Chains referenced `*.orbit.dqf` atoms inside a single parent base (`MOUNT_BASE`), owns enclosed state registers behind clamped `BULKHEAD_IN` / `BULKHEAD_OUT` interfaces, and steps on an integer `LATTICE` ratio (`ratioNum : ratioDen`).
   - `*.base.dqf` (`BASE`): Enclosing `b3` bounded chamber (`_` Base) establishing a shared `Uint16Array` / `Uint32Array` bus, shared `DC_OFFSET` ground reference `R` (`#@(0, 0)` when `W == R`), and strict perimeter containment. Peer modules/sub-bases clamp directly (`b1 -> b2`) only inside their shared enclosing `BASE`.
   - `*.cart.dqf` (`CARTRIDGE`): Top-level keyed `XX1` or algebraic cartridge (supporting both single-cartridge files and multi-`CARTRIDGE` package files compiled into isolated scopes inside one `install_<module>` Worker bundle) mounting enclosed `*.base.dqf` chambers, binding lazy `create(ports)` `ports.optional` wedges and `Rosetta.txt` algebraic clauses (`rosetta_bind`), supporting `legacyAlias` / `legacyOpsAlias` / `doc.wiring`, exposing the reversible Bulkhead Airlock (`W = x + R` ingress, `x = W - R` egress, plus `inspectBus()` raw/delta dual readout), and declaring optional integer `UI_LAYOUT` (`L01` `[5858, 2426, 1005, 711] bps` + 8-digit `#RRGGBBAA` hex).
   - `*.page.dqf` (`PAGE`): Declarative 4-channel quadrature studio page manifest (`CH_0_BRICKS` / `CH_90_CONTROLLER` / `CH_180_DATA` / `CH_270_VIEW`) enforcing `L01_4TAP` `10,000 bps` layout conservation, `CLASS-20` zero `defineBrick` inside `90 deg` controllers, `PG1` socket registry coherence, `<select>` bitfield domain completeness, case-insensitive + Unified Deck `data-key` uniqueness, and empty `#dqf=` URL-hash input fences (`src/dqf/pages/*.page.dqf`).
2. **Strict Single-Parent `MOUNT_BASE` Tree (Zero Floating Wires):**
   - Every `MODULE` and sub-`BASE` declares exactly one `MOUNT_BASE` owner (cycle-checked to `ROOT` / `CARTRIDGE`). Cross-rail connections require an explicit `rail_wedge.orbit.dqf` (`(W_in - R_in) + R_out`) stage.
   - Composite chain polarity multiplies stage polarities ($\prod_k p_k \in \{-1, +1\}$) and is verified at compile time against the enclosing `MODULE` / `BASE` `POLARITY`.
3. **Symmetric Unsigned `DC_OFFSET` Reference Rails & Bulkhead `!` Breaker Fuse:**
   - Every chamber wire rides in `0 <= W <= 2*R` with resting datum `#@(0, 0)` at `W == R`.
   - Guard or wall violations latch the reserved all-ones fuse (`0xFFFF` / `0xFFFFFFFF`) inside the typed-array bus (halting downstream stages and visible in `inspectBus()`) and throw `RangeError` at the outer `BULKHEAD` port boundary (`CLASS-39` / `Gate 3C`).
4. **Per-File `BLK:256` `Chiral16` 1-Bit Self-Healing `SEAL` (`64x` Compact `ECC62`):**
   - Canonical `\n`-normalized source bytes (excluding the `SEAL` line) are chunked into `256`-byte (`2,048`-bit) blocks striped with 16-bit `Chiral16` syndromes (`2,064` distinct GF(2) syndromes under `0x1021`, backward-compatible with `BLK:4`) and cross-locked by whole-file `LEN`, `CRC16`, `F257`, and `F65537`. Single-bit storage rot anywhere in a `.dqf` file heals deterministically in $O(N)$ GF(2) reverse shifts; multi-bit tampering trips the `!` Seal Breaker.

---

## 2. Standard Unsigned `DC_OFFSET` Rail Presets

| Rail Preset | Buffer Type | `DC_OFFSET` (`R` / `#@(0,0)`) | Valid Wire (`0 .. 2*R`) | `!` Fuse Sentinel | Shift Strategy & Rosetta Role |
| --- | --- | --- | --- | --- | --- |
| `u16_rail` | `Uint16Array` | `32767` | `0 .. 65534` | `65535` (`0xFFFF`) | 53-bit `floorShr1(W + R)`; UI & `XX1` control rails |
| `u24_pcm_rail` | `Uint32Array` | `8388607` | `0 .. 16777214` | `4294967295` (`0xFFFFFFFF`) | 53-bit `floorShr1(W + R)`; symmetric 24-bit 48 kHz PCM & `[S20]` int24 dampers |
| `u27_mul_rail` | `Uint32Array` | `54794158` | `0 .. 109588316` | `4294967295` (`0xFFFFFFFF`) | 53-bit `floorShr1(W + R)`; `[KERNEL]` `CEIL_MUL53` 53-bit `Z[sqrt(2)]` product rail |
| `u27_norm_rail` | `Uint32Array` | `67108863` | `0 .. 134217726` | `4294967295` (`0xFFFFFFFF`) | 53-bit `floorShr1(W + R)`; `[KERNEL]` `CEIL_B_NORM53` `2*b^2` norm rail |
| `u28_sq_rail` | `Uint32Array` | `94906265` | `0 .. 189812530` | `4294967295` (`0xFFFFFFFF`) | 53-bit `floorShr1(W + R)`; `[KERNEL]` `CEIL_SQ53` 53-bit sieve wheel rail |
| `u32_rail` | `Uint32Array` | `2147483647` | `0 .. 4294967294` | `4294967295` (`0xFFFFFFFF`) | 53-bit `floorShr1(W + R)`; full 32-bit phase & accumulator rail |

---

## 3. Allowable `.orbit.dqf` Shift-Swap-Add Intrinsics (Zero Raw JS)

- **Shifts & Grounded Scaling:** `SHL1(x)` (`2*x`), `SHL2(x)` (`4*x`), `SHL1_GROUND(W, R)` (`2*W - R`), `SHR1_GROUND(W, R)` (`(W + R) / 2` for even displacement), `SHR1_EXACT(x)` (half of provably-even non-negative `x`), `INV_GROUND(W, R)` (`2*R - W`).
- **1-Bit Parity & `[L02]` Quadrant Sign:** `PARITY_DELTA(W, R)` (`(W & 1) ^ (R & 1)` — overflow-free for all odd/even `R`), `EVEN_DELTA(W, R)`, `ODD_DELTA(W, R)`, `SIGN_L02(Wa, Wb, R)` (`+1` or `-1`), `OP_S_L02(Wop, R)`, `OP_D0_L02(Wop, R)`, `MUL_SIGN(s, expr)`.
- **Symplectic Rotor Shear & Rail Bounds:** `SHEAR_Q24(Wy, Wk, Ry, Rk)` (`trunc(((Wy - Ry) * (Wk - Rk)) / 16777216)` — subtracts bottom `b3` leg `R` so `R^2` never consumes 53-bit headroom), `IN_RAIL(x)`, `IN_WINDOW(x, lo, hi)`.

### Canonical 12-Atom `.orbit.dqf` Standard Library (`src/dqf/orbits/`)
`01` `swap_wires` (`-1`) · `02` `conj_galois` (`+1`) · `03` `p0_glide` (`-1`) · `04` `shr1_rem` (`+1`) · `05` `add_shear` (`+1`) · `06` `butterfly_sum` (`+1`) · `07` `unit_u_gear` (`-1`) · `08` `unit_pell_gear` (`+1`) · `09` `l02_odd_snap` (`-1`) · `10` `s20_damper` (`+1`) · `11` `s27_rotor_shear` (`+1`) · `12` `rail_wedge` (`+1`).

---

## 4. Compact 4-Tier EBNF Grammar

```text
orbit_file    := "ORBIT" IDENT "RAIL" RAIL_ID ("RAIL_OUT" RAIL_ID)? "POLARITY" ("+1"|"-1")
                 "ROSETTA" IDENT+ "DATUM" "(" int_list ")"
                 "CLAMP_IN" "|" wire_decl_list "|" "GROUND" IDENT
                 "CLAMP_OUT" "|" wire_decl_list "|" "GROUND" IDENT
                 ("GUARD_FWD" orbit_expr "ELSE" "BREAKER" "FUSE")?
                 "OP_FWD" assign_list
                 ("GUARD_REV" orbit_expr "ELSE" "BREAKER" "FUSE")?
                 "OP_REV" assign_list
                 seal_line "END" ;

mod_or_base   := ("MODULE" | "BASE") IDENT
                 "MOUNT_BASE" (IDENT | "ROOT") "RAIL" RAIL_ID "POLARITY" ("+1"|"-1")
                 "ROSETTA" IDENT+ "DATUM" "(" int_list ")" "LATTICE" INT ":" INT
                 ("STATE" IDENT ":" IDENT "[" INT "]" "=" "DATUM")*
                 "BULKHEAD_IN" IDENT "|" wire_decl_list "|" "POLARITY" ("+1"|"-1")
                 "BULKHEAD_OUT" IDENT "|" wire_decl_list "|" "POLARITY" ("+1"|"-1")
                 (("REF_ORBIT" | "MOUNT_MOD" | "MOUNT_BASE") IDENT "=" STR)+
                 "CLAMP_CHAIN" chain_hop ("->" chain_hop)+
                 seal_line "END" ;

cart_package  := cart_block+ ;
cart_block    := ("CARTRIDGE" | "_ base") IDENT "(" attr_list ")" "{"
                 doc_block mount_base_decl* ui_layout_decl?
                 (lattice_decl | wedge_decl | incline_decl | anchor_decl | spectrum_decl | gradient_decl | breaker_decl)*
                 "}" ;

page_file     := "PAGE" IDENT "(" attr_list ")" "{"
                 doc_block? ui_layout_decl
                 "CH_0_BRICKS" "[" str_list "]"
                 ("CH_90_CONTROLLER" STR kv_map?)?
                 ("CH_180_DATA" STR)?
                 ("CH_270_VIEW" STR kv_map?)?
                 seal_line "}" ;

seal_line     := "SEAL" "LEN:" INT ("|" "BLK:" INT)? "|" "CRC16:" HEX "|" "F257:" INT "|" "F65537:" INT "|" "ECC62:" IDENT ;
```

---

## 5. CLI Usage (`tools/dqfc.py`)

```powershell
python tools/dqfc.py --self-test
python tools/dqfc.py seal src/dqf/orbits/*.orbit.dqf src/dqf/mods/*.mod.dqf src/dqf/bases/*.base.dqf src/dqf/*.cart.dqf
python tools/dqfc.py dump-ast src/dqf/orbits/p0_glide.orbit.dqf
python tools/dqfc.py compile src/dqf/sieve_kitter.cart.dqf --sync-registry --verify-rosetta
python tools/dqfc.py check
```
