---
name: dqf-new-cartridge
description: >-
  Scaffold or extract a reusable 5-pillar DQF SISO brick (authored as src/dqf/<name>.cart.dqf -> @dqf-generated src/<name>.js), a Chiral16-sealed first-party Native Pack (src/dqf/packs/<name>.pack.dqf -> packs/<name>.pack.js), or a 4-channel studio / PG1 3-zone page layout. Use whenever adding a new .dqf SISO unit, allocating a disjoint 12..16-bit XX1 patch code, or wiring a brick into the 11-file build/test/SDK pipeline.
---

# 5-Pillar SISO `.dqf` Cartridge, Native Pack & 11-File Pipeline Registration (`PROC-02` / `PROC-08`)

Follow this checklist whenever creating or extracting a new `src/dqf/<domain>.cart.dqf` unit (compiling to read-only `@dqf-generated-from` `src/<domain>.js` via `python tools/dqfc.py seal` + `python tools/dqfc.py compile <unit> --verify-rosetta` — never hand-edit `src/*.js` or `packs/*.pack.js`!) so zero loader lists, `docs/DQF - Rosetta.txt` algebraic laws, `Chiral16` bit windows, or `UI Playground` socket fixtures drift.

## 0. Mandatory Pre-Design `docs/DQF - Rosetta.txt`-First Native Synthesis (`ROSETTA-FIRST` / `Gate 1R / 3R`)

1. Before designing any new `0°` brick, QSP voice, filter, solver, or codec, slice its governing `Rosetta.txt` rungs and theorems:
   `node tools/preflight_context.js --rosetta KERNEL L01 L02 S20 S27 S38` (or `--rosetta <keyword>`).
2. Synthesize the algorithm directly from native `docs/DQF - Rosetta.txt` primitives (`[KERNEL]` `L01` `[5858, 2426, 1005, 711] bps` unity splits, `L02` `Phi_s` remainder-conserving shifts, `[S20]` reversible dampers, `[S27]+[S38]` `det == 1` symplectic rotors & Chebyshev standing-wave harmonics, `[S17]` `Word_239` quasicrystal scatter, `[L12_EXT_4BAND]` 4-band cushion routers, Line 12 Galois `(a, +-b)` duals). Never wrap historical textbook continuous methods in fixed-point casts, and keep internal docs free of legacy method labels (`AGENTS.md` Rule 12).
3. Declare `doc.rosettaRef: ["KERNEL", ...]` (citing valid `[KERNEL | L01..L12 | L04_EXT_PROTH_Z2 | L10_EXT_QUAD4 | L12_EXT_4BAND | S08..S39]` tags) inside the brick's `doc` header. **Gate 3R** in `tools/dqf_build_gate.js` and `tests/verify_siso_bricks.js` verify that every registered SISO brick cites existing `docs/DQF - Rosetta.txt` sections and obeys `[KERNEL]` conservation (`[5858, 2426, 1005, 711] == 10000 bps`), `L02`/`S38` reversibility, and `S23` `Chiral16` framing.

## 1. Disjoint Integer Descriptor Address Map (`ARC-03` & `lexicons/dqf_code_registry.json`)

Assign new 12-bit (`4,096`-state) or 13-bit descriptors to the next free disjoint window in `lexicons/dqf_code_registry.json` (`python tools/compile_xx1_codecs.py --check`), with a unique 3-char `XX1` prefix and distinct `CRC16` final XOR mask:

| Prefix & Brick ID | Bit Width & Integer Window | States | Purpose |
| :--- | :--- | :--- | :--- |
| `SX1` (`dqf.sfx_cartridge`) | 11-bit: `2048..3071` | `1,024` | UI, board-game & timer 48 kHz stereo SFX |
| `DX1` (`dqf.distortion_cartridge`) | 13-bit: `4096..8191` | `4,096` | Asymmetric 8:5 cold-clipper drive, mid contour, 4x12 cab & rail sag |
| `FX1` (`dqf.fx_rack`) | 12-bit: `8192..10239` | `2,048` | Modulation, damped `Z[sqrt(2)]` delay, stereo offset & `512`-slot block-slope ceiling (`10240..12287` free) |
| `CY1` (`dqf.cymbal_cartridge`) | 12-bit: `12288..16383` | `4,096` | 12-mode B20 bronze plate crash, ride shimmer & dynamic swell |
| `PX1` (`dqf.song_producer`) | 12-bit: `16384..20479` | `4,096` | Multi-pass `Phi_s <-> Psi_d` producer & mix QA |
| `AX1` (`dqf.guitar_arranger`) | 12-bit: `20480..24575` | `4,096` | Let-ring verse arps, 8-bar risers & 8 dynamic turnarounds |
| `BX1` (`dqf.gravity_baseline`) | 12-bit: `24576..28671` | `4,096` | 10-dim generators, kick triplets & accent shimmer |
| `PG1` (`dqf.page_cartridge`) | 12-bit: `28672..32767` | `4,096` | 3-zone use-case UI layout ranker & declarative slot auditor |
| `LX1` (`dqf.vocal_harmonics`) | 12-bit: `32768..36863` | `4,096` | Climax 3-part JI choir, 5-voice stadium gang shouts & vowel pads |
| `WX1` (`dqf.writers_room`) | 12-bit: `36864..40959` | `4,096` | Melody-First hook/riff 12-take tournament & `CX1` counter-harmony |
| `VX1` (`dqf.variation_gravity`) | 12-bit: `40960..45055` | `4,096` | Bounded prose variation, topological gravity & rub guard |
| `KT1` (`dqf.kinematic_twin`) | 12-bit: `45056..49151` | `4,096` | Progressive 3-clue riddle stepper & 2-axis story/movie twins |
| `KX1` (`dqf.full_band_kit`) | 12-bit: `49152..53247` | `4,096` | Galois L/R guitar wall, snare flams, 5-artic hats & deep toms |
| `YX1` (`dqf.acoustic_unplugged`) | 12-bit: `53248..57343` | `4,096` | Sitka dreadnought, chuggy 5ths, 12-str octave courses, felt keys & dynamic contrast |
| `ZX1` (`dqf.chamber_rock_palette`) | 12-bit: `57344..61439` | `4,096` | Bowed/pizz chamber strings, rotary tonewheel drawbars, picked bass & plucks |
| `IX1` (`dqf.channel_interest`) | 12-bit: `61440..65535` | `4,096` | 5-channel symbolic interest mixer & `S20` ear-trainer learning telemetry |
| `HX1` (`dqf.harmony_solo`) | 12-bit: `65536..69631` | `4,096` | Twin-lead JI harmony, `<2800 bps` call-and-response, swells & `L02` `Psi_d` Bridge solo |
| `LV1` (`dqf.lead_vocal`) | 12-bit: `69632..73727` | `4,096` | Rosetta 15-Op prosody lead vocal, consonant+glottal formant tract, Talkbox & 2-bar breathing |
| `VC1` (`dqf.vocal_coach`) | 12-bit: `73728..77823` | `4,096` | Call-and-response Vocal Dojo, `AMDF` pitch strobe & take-delta scoring |
| `GW1` (`dqf.guitar_waveguide`) | 12-bit: `77824..81919` | `4,096` | Sub-cent pitch-locked dispersive steel-string resonator & dual-coil pickup comb |
| `TB1` (`dqf.guitar_tab`) | 12-bit: `81920..86015` | `4,096` | Dynamic-programming minimum-hand-shift 6-string guitar & 4-string bass tablature |
| `TF1` (`dqf.tone_forge`) | 12-bit: `86016..90111` | `4,096` | Algebraic 128-tap Q14 spectral tone-match & live guitar profiler |
| `RA1` (`dqf.ref_amp`) | 12-bit: `90112..94207` | `4,096` | Studio v4 3-tap reference amp, miked 4x12 staging & `#90A8` golden baseline vault |
| `FS1` (`dqf.fourier_synth`) | 12-bit: `94208..98303` | `4,096` | 24-bit analytical 8192-pt `Q20` harmonic synthesizer & `Phi_s` remainder-conserving IFFT |
| `VF1` (`dqf.voice_foundry`) | 12-bit: `98304..102399` | `4,096` | Parametric mid-scoop + 4-band tilt EQ, `64x` cycle/harmonic microscope & acoustic corridor snap |
| `RS1` (`dqf.rosetta_synth`) | 12-bit: `102400..106495` | `4,096` | Pure Rosetta 3-Seed `[S27]+[S38]` symplectic rotor synth (`0 KB` LUTs, `0` FIRs), `[L12]` cushion & Galois stereo |
| `SB1` (`dqf.sieve_kitter`) | 12-bit: `106496..110591` | `4,096` | Zero-bitmask `[S20]+[S38]` 2-port parity sieve, reverse `Becklin $` BOM kitter & `F_11` chiral 4-band tool codec |
| `TX1` (`dqf.synchro_transmission`) | 12-bit: `110592..114687` | `4,096` | Zero-cross `P0` synchro-gearbox, Operational Neutral DC pre-charge & self-clocked 8-tick half-orbit gear frame (`dqf.synchro_gear_frame`) |
| **Next Free Windows (`12b` / `11b`)** | **12-bit: `114688..118783`** | **`4,096`** | **Next 12-bit `Int32` window (`10240..12287` `2,048`-state 11-bit gap also free)** |
| `GX1` / `CX1` / `MX1` / `FBK1` | `14..16`-bit: `131072..344063` | `16,384..65,536` | Disjoint high-keyway `GX1` (`131072`), `CX1` (`196608`), `MX1` (`262144`), `FBK1` (`327680`) |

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
13. `tests/run_bench.py` (`SISO_IMPACT_MAP["<name>.js"]` downstream incremental test-impact tuple)

## 3. UI & `PG1` Page Zone Guards (`CLASS-05`, `CLASS-06`, `CLASS-20`, `UI-03`)

- Keep Zone 1 (`1-cockpit`) dedicated to primary transport, top `<= 6` everyday selectors, and live visual feedback; house raw `XX1` patch hex `<input>` fields and deep `uiSpec` racks inside Zone 3 `<details>` drawers (`3-drawers`) or modals so `dqf.page_cartridge.ops.{auditPageZones,auditHtmlFormat}` and `node tools/diagnose_fault.js --ui-format` pass cleanly.
- Every `<button>` requires `type="button"` and a bound listener; never place native `title="..."` on `[data-doc]` elements (`CLASS-05`); assign unique `data-pin` integers (`NO_DUPLICATE_DATA_PIN`).
