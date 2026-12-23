---
name: dqf-new-cartridge
description: >-
  Scaffold or extract a reusable 5-pillar DQF SISO brick (src/*.js), a Chiral16-sealed first-party Native Pack (packs/*.pack.js), or a 4-channel studio / PG1 3-zone page layout. Use whenever adding a new src/*.js module, allocating a disjoint 12..16-bit XX1 patch code, or wiring a brick into the 11-file build/test/SDK pipeline.
---

# 5-Pillar SISO Cartridge, Native Pack & 11-File Pipeline Registration (`PROC-02` / `PROC-08`)

Follow this checklist whenever creating or extracting a new `src/<domain>.js` SISO brick so zero loader lists, `docs/DQF - Rosetta.txt` algebraic laws, `Chiral16` bit windows, or `UI Playground` socket fixtures drift.

## 0. Mandatory Pre-Design `docs/DQF - Rosetta.txt` Theorem Alignment (`Gate 1R / 3R`)

1. Before writing code for any new `0°` brick or codec, slice its governing `Rosetta.txt` rungs and theorems:
   `node tools/preflight_context.js --rosetta KERNEL L01 L02 S20` (or `--rosetta <keyword>`).
2. Declare `doc.rosettaRef: ["KERNEL", ...]` (or `doc.specRef` citing valid `[KERNEL | L01..L12 | L04_EXT_PROTH_Z2 | L10_EXT_QUAD4 | L12_EXT_4BAND | S08..S39]` tags) inside the brick's `doc` header. **Gate 3R** in `tools/dqf_build_gate.js` and `tests/verify_siso_bricks.js` verify that every registered SISO brick cites existing `docs/DQF - Rosetta.txt` sections and obeys `[KERNEL]` conservation (`[5858, 2426, 1005, 711] == 10000 bps`), `L02`/`S38` reversibility, and `S23` `Chiral16` framing.

## 1. Disjoint Integer Descriptor Address Map (`ARC-03`)

Assign new 12-bit (`4,096`-state) or 13-bit descriptors to the next free disjoint window, or use a dedicated `0..65535` 16-bit codec with a unique 3-char `XX1` prefix and distinct `CRC16` final XOR mask:

| Prefix & Brick ID | Bit Width & Integer Window | States | Purpose |
| :--- | :--- | :--- | :--- |
| `SX1` (`dqf.sfx_cartridge`) | 11-bit: `2048..3071` | `1,024` | UI, board-game & timer 48 kHz stereo SFX |
| `DX1` (`dqf.distortion_cartridge`) | 13-bit: `4096..8191` | `3,072` | Preamp topology, drive, mid, 4x12 cab, sag |
| `FX1` (`dqf.fx_rack`) | 12-bit: `8192..10239` | `2,048` | Chorus, damped delay, Haas, 256-smp limiter (`10240..12287` free) |
| `CY1` (`dqf.cymbal_cartridge`) | 12-bit: `12288..16383` | `4,096` | 12-mode Chladni B20 bronze crash & roll |
| `PX1` (`dqf.song_producer`) | 12-bit: `16384..20479` | `4,096` | Multi-pass `Phi_s <-> Psi_d` producer & QA |
| `AX1` (`dqf.guitar_arranger`) | 12-bit: `20480..24575` | `4,096` | Let-ring verse arps, 8-bar risers, 8 fills |
| `BX1` (`dqf.gravity_baseline`) | 12-bit: `24576..28671` | `4,096` | 10-dim generators, kick triplets, shimmer |
| `PG1` (`dqf.page_cartridge`) | 12-bit: `28672..32767` | `4,096` | 3-zone use-case UI layout ranker & auditor |
| `LX1` (`dqf.vocal_harmonics`) | 12-bit: `32768..36863` | `4,096` | Climax choir, 5-voice stadium gang shouts & formant hooks |
| `WX1` (`dqf.writers_room`) | 12-bit: `36864..40959` | `4,096` | Melody-First hook/riff tournament & `CX1` counter-harmony |
| `VX1` (`dqf.variation_gravity`) | 12-bit: `40960..45055` | `4,096` | Bounded prose variation, topological gravity & rub guard |
| `KT1` (`dqf.kinematic_twin`) | 12-bit: `45056..49151` | `4,096` | Progressive 3-clue riddle stepper & 2-axis story/movie twins |
| `KX1` (`dqf.full_band_kit`) | 12-bit: `49152..53247` | `4,096` | Full-band L/R guitar wall, snare flams, 5-artic hats & big toms |
| `YX1` (`dqf.acoustic_unplugged`) | 12-bit: `53248..57343` | `4,096` | Sitka dreadnought, chuggy 5ths, 12-str jangle, felt noir & moshpit |
| `ZX1` (`dqf.chamber_rock_palette`) | 12-bit: `57344..61439` | `4,096` | Bowed/pizz chamber cello, Hammond B3 Leslie, picked bass & plucks |
| `IX1` (`dqf.channel_interest`) | 12-bit: `61440..65535` | `4,096` | 5-channel symbolic interest mixer & `S20` ear-trainer learning telemetry |
| `HX1` (`dqf.harmony_solo`) | 12-bit: `65536..69631` | `4,096` | Twin-lead harmony, `<2800 bps` call-and-response, swells/chimes & `L02` `Psi_d` Bridge solo |
| `LV1` (`dqf.lead_vocal`) | 12-bit: `69632..73727` | `4,096` | Rosetta 15-Op prosody lead vocal, consonant+glottal SVF tract, Talkbox & 2-bar breathing |
| **Next Free Windows (`12b` / `11b`)** | **12-bit: `73728..77823`** | **`4,096`** | **Next 12-bit `Int32` window (`10240..12287` `2,048`-state 11-bit gap also free)** |
| `GX1` / `CX1` / `MX1` / `FBK1` | `14..16`-bit: `0..65535` | `65,536` | Dual-well gravity / 4-chord Roman / StyleRig / `14`-bit `FBK1` feedback seal |

Every `decode*` function **must** return `code: w` (`CLASS-17`) and heal all `32/32` MSB-first bit flips (`buf[bit >>> 3] ^= (1 << (7 - (bit & 7)))`). Pass `, install_<name>` as the 2nd argument to `DQF.defineBrick({ ... }, install_<name>)` and register via `root.DQF.use(install_<name>)` so `DQF.buildMinimalWorkerSource([id])` (`Gate 4L` / `CLASS-19`) emits the brick installer into isolated Web Workers. Declare `doc.patch: { prefix, span, fields: [[name, bits], ...] }` (`Gate 1D` / `Gate 3B`), register the prefix in `lexicons/dqf_code_registry.json`, and expose a pure-data `uiSpec: { socketKind, controls }` when the cartridge mounts inside `DQF.ui.mountCartridgeSlot` (`CLASS-20`). If `kind === "stepper"` or `"duplex"`, enforce `stepRev(stepFwd(x)) === x` with compact residual receipts and add a vector to **Gate 3C** (`CLASS-21`).

## 2. Exact 11-File Pipeline Registration Checklist for New `src/<name>.js` Files

Place the new `<name>.js` in topological order (immediately after its upstream `requires` files) across all 11 locations:

1. `src/apps/dqf_core_bundle.template.js` (`/* @dqf-import src/<name>.js */`)
2. `tests/verify_siso_bricks.js` (`require`, `D53` if 53-bit-compatible, and `DFull`)
3. `tools/probe_brick.js` (`BRICK_TO_FILE`, `FILE_DEPS`, and `ALL_CORE_FILES`)
4. `tools/dqf_build_gate.js` (`lookTargets` if music-related, `CORE_ORDER_NO_ZINT`, and `CORE_ORDER_FULL`)
5. `tools/diagnose_fault.js` (`CORE_FILES`)
6. `tools/inspect_siso_catalog.js` (`CORE_BRICK_FILES`)
7. `tools/preflight_context.js` (`CORE_BRICK_FILES`)
8. `tools/build_mobile_sdk.py` (`query_live_l02_music_cheatsheet` / `studio_specs` if music-related)
9. `../dqf-research/web_vault/templates/dqf_deck.template.html` (`/* @dqf-import src/<name>.js */`)
10. Target app template(s) in `../dqf-research/web_vault/templates/<app>.template.html` + `ui_playground.template.html`
11. `../dqf-research/apps/ui_playground/controller.js` (`SOCKET_SAMPLES["<brick.id>"]` deterministic JSON fixture)
12. `tools/dqf_golden_lock.js` + `node tools/dqf_golden_lock.js --write` (when locking a new `XX1` patch prefix or canonical PCM/wire rail)

## 3. UI & `PG1` Page Zone Guards (`CLASS-05`, `CLASS-06`, `CLASS-20`, `UI-03`)

- Keep Zone 1 (`1-cockpit`) dedicated to primary transport, top `<= 6` everyday selectors, and live visual feedback; house raw `XX1` patch hex `<input>` fields and deep `uiSpec` racks inside Zone 3 `<details>` drawers (`3-drawers`) or modals so `dqf.page_cartridge.ops.{auditPageZones,auditHtmlFormat}` and `node tools/diagnose_fault.js --ui-format` pass cleanly.
- Every `<button>` requires `type="button"` and a bound listener; never place native `title="..."` on `[data-doc]` elements (`CLASS-05`); assign unique `data-pin` integers (`NO_DUPLICATE_DATA_PIN`).
