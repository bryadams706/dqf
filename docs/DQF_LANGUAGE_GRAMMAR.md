# DQF Ahead-of-Time (`.dqf`) 9-Tier Unsigned-Rail Compiler & Grammar (`v3` • `RAW_BLOCK == 0` • `100%` `@dqf-generated-from`)

Generated: 2026-12-28

Ahead-of-Time (AOT) discrete physical-math specification language compiled by [dqfc.py](../tools/dqfc.py) and verified before code emission against [DQF - Rosetta.txt](./DQF%20-%20Rosetta.txt) via [rosetta_oracle.py](../tools/rosetta_oracle.py). Every `.dqf` unit is sealed on disk with a `CRLF`-immune `Chiral16` (`BLK:256` `CRC16-CCITT` `0x1021` + `F257` + `F65537`) 1-bit self-healing `SEAL` footer and lowers into read-only `@dqf-generated-from`, zero-closure, zero-float JavaScript (`0 deg` `src/*.js` + `180 deg` `packs/*.pack.js`), `180 deg` registry tables, and `270 deg` / `90 deg` integer HTML/CSS/UI bindings (`RAW_BLOCK == 0` — legacy `{{{ ... }}}` raw JavaScript passthrough is permanently banned in `lex_dqf`, and **100% of `58` `src/*.js` + `4` `packs/*.pack.js` files are compiled directly from `.dqf` sources**).

---

## 1. Core Physical & Structural Axioms (`abstractions == null`, `RAW_BLOCK == 0`)

1. **9-Tier 1-to-1 File Hierarchy (`repoJsCoverage == 100%` Across `112` Sealed `.dqf` Units -> `59` `src/*.js` + `4` `packs/*.pack.js`):**
   - `*.orbit.dqf` (`ORBIT`): **Stateless single-operation** 1:1 reversible shift-swap-add atom (`OP_FWD` / `OP_REV`, optional `LET` guard/body wires) grounded to its enclosing `b3` `DC_OFFSET` reference rail `R`. Verified in both directions (`OP_REV(OP_FWD(x)) == x` and `OP_FWD(OP_REV(y)) == y` right-inverse, including `[S38]` Zone-II', plus static `SHR1_EXACT` `6*R <= 2^31-1` proof). Forbids raw JavaScript, floats, closures, and raw 32-bit `<<` / `>>` / `>>>` operators (`18` atoms, including `rot_q64_trig.orbit.dqf`).
   - `*.mod.dqf` (`MODULE`): Chains referenced `*.orbit.dqf` atoms inside a single parent base (`MOUNT_BASE`), owns enclosed state registers behind clamped `BULKHEAD_IN` / `BULKHEAD_OUT` interfaces, and steps on an integer `LATTICE` ratio (`ratioNum : ratioDen`, `5` modules).
   - `*.base.dqf` (`BASE`): Enclosing `b3` bounded chamber (`_` Base) establishing a shared `Uint16Array` / `Uint32Array` / `Array` bus, shared `DC_OFFSET` ground reference `R` (`#@(0, 0)` when `W == R`), zero-allocation block-streaming airlocks (`stepBlockFwd` / LIFO `nFrames - 1 -> 0` `stepBlockRev`), and strict perimeter containment (`10` bases).
   - `*.cart.dqf` (`CARTRIDGE`): Top-level keyed `XX1` or algebraic cartridge (`58` packages compiling `52` `src/*.js` modules, including `dqf.ui_math_q64`) mounting enclosed `*.base.dqf` chambers (enforcing bidirectional `live_fwd >= 1` & `live_rev >= 1` liveness in `> gradient` blocks), binding lazy `create(ports)` `ports.optional` wedges and `Rosetta.txt` algebraic clauses (`rosetta_bind`), executing typed `v3` AST gradient statements, stamping `/* @dqf-generated-from ... — DO NOT EDIT DIRECTLY */`, and declaring optional integer `UI_LAYOUT` (`L01` `[5858, 2426, 1005, 711] bps` + 8-digit `#RRGGBBAA` hex).
   - `*.pack.dqf` (`PACK`): `180 deg` `Chiral16`-sealed `wire.lz62_bundle` Native Data Pack (`src/dqf/packs/*.pack.dqf -> packs/*.pack.js`, `4` packs: `@dqf/pack-domain-skin`, `@dqf/pack-bare-prose`, `@dqf/pack-kinematic-lexicon`, `@dqf/pack-style-harvester`) separating large static stem, phrase, skin, and style dictionaries cleanly from `0 deg` logic cartridges (`CLASS-20`).
   - `*.edge.dqf` (`EDGE`): Compiled hardware/browser boundary unit (`src/dqf/edges/*.edge.dqf -> src/{wasm_qsp_int24,zint_wasm,ui_lens,host_bridge,ui_studio}.js`, `5` compiled edges; `0` pointer-only manifests) quarantining unavoidable platform APIs inside audited **`EXTERN_HOST`** leaf syscalls (`<= 12` non-blank lines, `0` loops, `0` arithmetic `<<`/`>>`/`>>>` shifts, `0` inner `function`/`=>` closures, `0` floats/`BigInt`, and explicit `HOST_CAPABILITIES` gating across `wasm`, `dom`, `webaudio`, `storage`, `clipboard`, `file_io`, `entropy`).
   - `*.kernel.dqf` (`KERNEL`): Root SISO runtime substrate (`src/dqf/siso_bus.kernel.dqf -> src/siso_bus.js`, `1` kernel) bootstrapping `root.DQF` / `root.DQFCore`, `defineBrick`, `bindPort`, `pipe`, `chainPorts`, `duplexLoop`, `duplexOrbit`, `assertOrbitalPort`, `auditSignalWiring`, and `buildWorkerSource` with `Closures == 0` and leaf-only `EXTERN_HOST` `Object.freeze` / `Blob` / `Worker` syscalls.
   - `*.page.dqf` (`PAGE`): Declarative 4-channel quadrature studio page manifest (`CH_0_BRICKS` / `CH_90_CONTROLLER` / `CH_180_DATA` / `CH_270_VIEW`, `4` studios) enforcing `L01_4TAP` `10,000 bps` layout conservation, `CLASS-20` zero `defineBrick` inside `90 deg` controllers, `PG1` socket registry coherence, `<select>` bitfield domain completeness, case-insensitive + Unified Deck `data-key` uniqueness, and empty `#dqf=` URL-hash input fences (`src/dqf/pages/*.page.dqf`).
   - `*.sys.dqf` (`SYSTEM`): Multi-brick studio rack topology & closed-loop contraction manifest (`src/dqf/systems/*.sys.dqf`, `4` systems: `rosetta_solver`, `music_lab`, `ui_playground`, `studio_v4`) cross-locking `PAGE` + `Gate 3W` `wiringEntity` ownership, `[L01]` `10,000 bps` `BUS_BUDGET` rail headroom, `SERIES_CHAIN` keyway & exclusive/forbidden roles (`CLASS-31`/`CLASS-35`), `PARALLEL_RECOMBINE` integer tick-latency alignment (`latticeNum * allpassDelayTicks / latticeDen`), and live `1,000`-tick `DQF.duplexOrbit` `[S20]` 8-tick windowed contraction (`<= 4142 bps`) + `0-LSB` rewind to `#@(0, 0)`.
2. **Read-Only `@dqf-generated-from` Fence & Runtime `SEAL16` Tamper Breaker:**
   - Every `dqfc.py`-emitted `src/*.js` and `packs/*.pack.js` module carries `/* @dqf-generated-from src/dqf/<unit> — DO NOT EDIT DIRECTLY ... */` AND a zero-allocation runtime `var __DQF_AOT_SEAL__ = "SEAL16:LLLLLLL:CCCC:FFF:GGGGG";` (`LEN + CRC16-CCITT + F257 + F65537` over `Function.prototype.toString`, cross-pinned via `DQF.registerAotSealManifest` in standalone bundles and Web Workers). [dqf_static_audit.py](../tools/dqf_static_audit.py) (`DIRECT_GENERATED_JS_EDIT`), `dqfc.py check`, `.git/hooks/pre-commit`, and live `DQF.verifyInstallerAotSeal` reject any 1-byte hand-edit to generated JS outputs (`[! DQF RUNTIME TAMPER BREAKER]`), and [preflight_context.js](../tools/preflight_context.js) redirects agents to the authoritative `.dqf` source.
3. **Clean-Room `strictOrbital` Execution Laws (`ORB-01..09` & "Subtract Before Adding" Ratchet):**
   - Every new cartridge, every `strictOrbital: true` cartridge, and every `src/dqf/orbital/*.cart.dqf` unit is gated at `allowed_debt == 0` and `<= 350` gradient lines by `enforce_orbital_cartridge_laws` in [dqfc.py](../tools/dqfc.py) and `verifyOrbitalExecutionLaws` in [probe_brick.js](../tools/probe_brick.js): paired `stepFwd`/`stepRev` with resting `#@(0, 0)` fixed point (`0` `NEW_I32` batch allocations in `diverge_view`, `ORB-01`), `0` 1-pole / weighted-average integer IIRs (`ORB-02`), `0` cosmetic `CHAMBER_BLOCK_FWD + CHAMBER_BLOCK_REV` no-ops (`ORB-03`), `0` inline peak-normalizer AGC (`ORB-04`), `< 25%` transition receipt bit-width (`ORB-05`), `0` `^ incline` constant-table mutations (`ORB-06`), `4,096`-step True Orbit Persistence (`[50%..200%]` undamped energy window + `0-LSB` LIFO rewind, `ORB-07`), pin-only external port facades (`ops: {}` hiding non-patch helpers, `ORB-08`), and opaque `XX1` patch-token integrity (`0` sibling `decode + encode` patch rewrites, `ORB-09`). Pre-existing legacy cartridges are locked at `0` slack in `FROZEN_LEGACY_DSP_RATCHET`.
4. **Strict Single-Parent `MOUNT_BASE` Tree & Live Chamber Routing:**
   - Every `MODULE` and sub-`BASE` declares exactly one `MOUNT_BASE` owner (cycle-checked to `ROOT` / `CARTRIDGE`). Cross-rail connections require an explicit `rail_wedge.orbit.dqf` (`(W_in - R_in) + R_out`) stage.
   - Cartridges with mounted `*.base.dqf` chambers route live `|x| <= R` execution steps through `STEP_CHAMBER_FWD` / `STEP_CHAMBER_REV` (not merely `! breaker` self-tests).
5. **Symmetric Unsigned `DC_OFFSET` Reference Rails & Bulkhead `!` Breaker Fuse:**
   - Every chamber wire rides in `0 <= W <= 2*R` with resting datum `#@(0, 0)` at `W == R`.
   - Guard or wall violations latch the reserved fuse sentinel inside the bus (halting downstream stages and visible in `INSPECT_CHAMBER(alias)`) and throw `RangeError` at the outer `BULKHEAD` port boundary (`CLASS-39` / `Gate 3C`).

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
| `u48_lin_rail` | `Array` | `281474976710655` | `0 .. 562949953421310` | `9007199254740991` (`2^53-1`) | 53-bit `floorShr1`; 48-bit linear `[S20]` accumulator sub-ceiling (`CLASS-22`) |
| `u49_lin_rail` | `Array` | `562949953421311` | `0 .. 1125899906842622` | `9007199254740991` (`2^53-1`) | 53-bit `floorShr1`; 49-bit wide unwindowed `[S20]` accumulator rail (`pll_stencil`) |

---

## 3. Typed `.orbit.dqf` & `.cart.dqf` `v3` Intrinsics (`RAW_BLOCK == 0`)

### 3A. `.orbit.dqf` Shift-Swap-Add Intrinsics
- **Shifts & Grounded Scaling:** `SHL1(x)`, `SHL2(x)`, `SHL1_GROUND(W, R)`, `SHR1_GROUND(W, R)`, `SHR1_EXACT(x)`, `INV_GROUND(W, R)`.
- **1-Bit Parity & `[L02]` Quadrant Sign:** `PARITY_DELTA(W, R)`, `EVEN_DELTA(W, R)`, `ODD_DELTA(W, R)`, `SIGN_L02(Wa, Wb, R)`, `OP_S_L02(Wop, R)`, `OP_D0_L02(Wop, R)`, `MUL_SIGN(s, expr)`.
- **Symplectic Rotor, Euclidean Carry, `[S17]` Weyl, `[S32]` Carry & Chebyshev:** `SHEAR_Q24(Wy, Wk, Ry, Rk)` (Euclidean floor `floor(((Wy - Ry) * (Wk - Rk)) / 16777216)`), `PHI_Q_Q10(W, R)`, `PHI_REM_Q10(W, R)`, `MUL_Q10_ADD_GROUND(Wq, Wr, R)`, `WEYL2378_FWD(Wk, R)`, `WEYL2378_REV(Wk, R)`, `CSTEM_BIT(Ws1, Ws2, Wr2, R)`, `XOR_BIT_GROUND(Wt, bit, R)`, `CHEB_STEP_Q20(Wu1, Wc, R)`, `IN_RAIL(x)`, `IN_WINDOW(x, lo, hi)`.

### Canonical 17-Atom `.orbit.dqf` Standard Library (`src/dqf/orbits/`)
`01` `swap_wires` (`-1`) · `02` `conj_galois` (`+1`) · `03` `p0_glide` (`-1`) · `04` `shr1_rem` (`+1`) · `05` `add_shear` (`+1`) · `06` `butterfly_sum` (`+1`) · `07` `unit_u_gear` (`-1`) · `08` `unit_pell_gear` (`+1`) · `09` `l02_odd_snap` (`-1`) · `10` `s20_damper` (`+1`) · `11` `s27_rotor_shear` (`+1`) · `12` `rail_wedge` (`+1`) · `13` `phi_carry_div` (`+1`) · `14` `s17_weyl2378` (`+1`) · `15` `s32_cstem` (`-1`) · `16` `chebyshev_recur` (`-1`) · `17` `s26_householder4` (`-1`).

### 3B. `.cart.dqf` `v3` Gradient & Breaker Statements
- **Statements:** `LET x (: int[lo..hi])? = expr;`, `SET target (= | += | -=) expr;`, `CALL fn(...);`, `IF cond { ... } (ELIF cond { ... })* (ELSE { ... })?`, `FOR i IN lo..<hi (STEP k)? { ... }`, `FOR i IN lo..=hi (STEP k)? { ... }`, `FOR i DOWN hi..=lo (STEP k)? { ... }`, `WHILE_BOUNDED (cond, maxIters) { ... }`, `BREAK;`, `CONTINUE;`, `RETURN expr?;`, `RAISE_RANGE(msg);`, `RAISE_TYPE(msg);`, `RAISE_ERR(msg);`, plus `! breaker`-only `ASSERT cond;` and `TRY { ... } CATCH (e) { ... }`.
- **Forbidden in `v3` Expressions:** Raw `/` float division, raw `<<` / `>>` / `>>>` 32-bit shifts, `{{{ ... }}}` raw blocks, `function` / `=>` closures, `Math.*`, `BigInt`, `Float32Array` / `Float64Array`, `DQF.<sibling>` reaches, and browser globals (`window`, `document`, `AudioContext`, `localStorage`).
- **Typed `v3` Intrinsics:** `FLOOR_SHR1`, `FLOOR_DIV_POW2`, `FLOOR_DIV`, `TRUNC_DIV`, `EUCLID_MOD`, `SHR_U32`, `SHL_I32`, `SAR_I32`, `TO_U32`, `TO_I32`, `IMUL32`, `CLEAN_ZERO`, `ABS_INT`, `MIN_INT`, `MAX_INT`, `TRUNC_INT`, `CLAMP_INT`, `IS_INT`, `IS_SAFE_INT`, `ASSERT_SAFE_INT`, `IS_ARRAY`, `COPY_INT_VEC`, `TYPEOF`, `BOOL_VAL`, `NUM_VAL`, `STR_VAL`, `PARSE_INT10`, `DEEP_EQ`, `NEW_I32`, `NEW_I16`, `NEW_U8`, `NEW_U16`, `NEW_U32`, `NEW_ARRAY`, `EMPTY_MAP`, `MAP_KEYS`, `HAS_KEY`, `DEL_KEY`, `SORT_BY`, `SELF_CTX` (receiver-bound zero-closure dispatch, guarded against detached extraction by the `CLASS-45` AST firewall), `GET_DATA` (`180 deg` `DQF.getData` lookup), `STEP_CHAMBER_FWD`, `STEP_CHAMBER_REV`, `CHAMBER_BLOCK_FWD`, `CHAMBER_BLOCK_REV` (zero-allocation `Int32Array` block airlocks with LIFO `nFrames - 1 -> 0` in-place reverse unwinding), `STEP_BUS_FWD`, `STEP_BUS_REV`, `INSPECT_CHAMBER`, `ASSERT_PORT`, plus breaker-only `NEG_ZERO_PROBE()` and `NaN` firewall probes.

---

## 4. Compact 9-Tier EBNF Grammar

```text
orbit_file    := "ORBIT" IDENT "RAIL" RAIL_ID ("RAIL_OUT" RAIL_ID)? "POLARITY" ("+1"|"-1")
                 "ROSETTA" IDENT+ "DATUM" "(" int_list ")" ("DATUM_OUT" "(" int_list ")")?
                 "CLAMP_IN" "|" wire_decl_list "|" "GROUND" IDENT
                 "CLAMP_OUT" "|" wire_decl_list "|" "GROUND" IDENT
                 ("GUARD_FWD" ("LET" IDENT "=" orbit_expr ";")* orbit_expr "ELSE" "BREAKER" "FUSE")?
                 "OP_FWD" assign_list
                 ("GUARD_REV" ("LET" IDENT "=" orbit_expr ";")* orbit_expr "ELSE" "BREAKER" "FUSE")?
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
                 (lattice_decl | wedge_decl | incline_decl | anchor_decl | spectrum_decl | gradient_v3 | breaker_v3)*
                 "}" ;

gradient_v3   := ">" "gradient" IDENT "(" attr_list ")" "{" (op_sym "{" v3_stmt* "}")+ "}" ;
breaker_v3    := "!" "breaker" IDENT "{" proof_kv_list ("runtime_checks" "{" v3_stmt* "}")? "}" ;

extern_host   := "EXTERN_HOST" IDENT "(" param_list ")" "CAPABILITY" STR "{{{" leaf_syscall_<=12_lines "}}}" ;

edge_file     := "EDGE" IDENT "(" attr_list ")" "{"
                 doc_block ("HOST_CAPABILITIES" "[" str_list "]")?
                 (extern_host | incline_decl | gradient_v3 | cart_block)*
                 ("init" "{" v3_stmt* "}")?
                 seal_line "}" ;

kernel_file   := "KERNEL" IDENT "(" attr_list ")" "{"
                 doc_block ("HOST_CAPABILITIES" "[" str_list "]")?
                 (extern_host | incline_decl | gradient_v3 | breaker_v3)*
                 ("post_init" "{" v3_stmt* "}")?
                 seal_line "}" ;

pack_file     := "PACK" IDENT "(" attr_list ")" "{"
                 doc_block ("REQUIRES_PACKS" "[" str_list "]")?
                 "BUNDLE_LZ62" "(" attr_list ")" "[" str_list "]"
                 seal_line "}" ;

page_file     := "PAGE" IDENT "(" attr_list ")" "{"
                 doc_block? ui_layout_decl
                 "CH_0_BRICKS" "[" str_list "]"
                 ("CH_90_CONTROLLER" STR kv_map?)?
                 ("CH_180_DATA" STR)?
                 ("CH_270_VIEW" STR kv_map?)?
                 seal_line "}" ;

system_file   := "SYSTEM" IDENT "(" attr_list ")" "{"
                 doc_block?
                 ("BUS_BUDGET" IDENT "(" attr_list ")" kv_map)+
                 ("SERIES_CHAIN" IDENT "(" attr_list ")" "[" kv_map_list "]" ";")*
                 ("PARALLEL_RECOMBINE" IDENT "(" attr_list ")" "[" kv_map_list "]" ";")+
                 ("DUPLEX_ORBIT_PROOF" IDENT kv_map)+
                 seal_line "}" ;

seal_line     := "SEAL" "LEN:" INT ("|" "BLK:" INT)? "|" "CRC16:" HEX "|" "F257:" INT "|" "F65537:" INT "|" "ECC62:" IDENT ;
```

---

## 5. CLI Usage (`tools/dqfc.py`)

```powershell
python tools/dqfc.py --self-test
python tools/dqfc.py seal src/dqf/orbits/*.orbit.dqf src/dqf/modules/*.mod.dqf src/dqf/bases/*.base.dqf src/dqf/packs/*.pack.dqf src/dqf/edges/*.edge.dqf src/dqf/siso_bus.kernel.dqf src/dqf/*.cart.dqf src/dqf/pages/*.page.dqf src/dqf/systems/*.sys.dqf
python tools/dqfc.py dump-ast src/dqf/orbits/p0_glide.orbit.dqf
python tools/dqfc.py compile src/dqf/siso_bus.kernel.dqf --verify-rosetta
python tools/dqfc.py check
```
