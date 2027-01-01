# DQF Cartridge Decomposition Standard & 7-Process Lookup Index (`ARC-02` / `ARC-03` / `ORB-03..05` / `ROS-03` / `LOG-03`)

Canonical reference for reusable SISO cartridge decomposition, deterministic 12-bit/13-bit/16-bit `Chiral16` descriptor addressing, lightweight `doc.specRef` process pointers, Hybrid Kinematic Shorthand, and Batched Affirmative Operations Logging across Desktop PC, Mobile Cloud, and the `DQF - Gemini Mobile SDK`.

---

## 1. Five-Pillar Cartridge Decomposition Standard (`ARC-03`) {#proc-02-cartridge}

Every reusable domain subsystem decomposes into a standalone stateless SISO brick registered via `DQF.defineBrick({ id, kind, requires, doc, datum, create }, installFn)` satisfying five affirmative pillars:

1. **Bijective Globally Disjoint Integer Descriptor Address Window (`31/31` `XX1` Cartridges, `CLASS-35`):**
   - Assign each cartridge family a globally disjoint `[base .. base + span - 1]` integer keyway in `lexicons/dqf_code_registry.json` (`python tools/compile_xx1_codecs.py --check`, `DQF.createXx1Codec`) so any raw integer code identifies its owning cartridge unambiguously and out-of-keyway integers throw `RangeError`:
     - `SX1` (`dqf.sfx_cartridge`): `2048..3071` (`11b` UI/board/timer SFX) • `DX1` (`dqf.distortion_cartridge`): `4096..8191` (`13b` 8:5 cold-clipper & 4x12 cab) • `FX1` (`dqf.fx_rack`): `8192..10239` (`12b` mod, `Z[sqrt(2)]` delay & `512`-slot ceiling; `10240..12287` free) • `CY1` (`dqf.cymbal_cartridge`): `12288..16383` (`12b` B20 bronze plate) • `PX1` (`dqf.song_producer`): `16384..20479` (`12b` staged producer & QA) • `AX1` (`dqf.guitar_arranger`): `20480..24575` (`12b` let-ring arps & risers) • `BX1` (`dqf.gravity_baseline`): `24576..28671` (`12b` kick triplets & generators) • `PG1` (`dqf.page_cartridge`): `28672..32767` (`12b` 3-zone use-case UI layout) • `LX1` (`dqf.vocal_harmonics`): `32768..36863` (`12b` 3-part choir & gang shouts) • `WX1` (`dqf.writers_room`): `36864..40959` (`12b` 12-take hook tournament) • `VX1` (`dqf.variation_gravity`): `40960..45055` (`12b` prose variation gravity) • `KT1` (`dqf.kinematic_twin`): `45056..49151` (`12b` 3-clue riddle & twin stepper) • `KX1` (`dqf.full_band_kit`): `49152..53247` (`12b` Galois guitar wall & drum articulations) • `YX1` (`dqf.acoustic_unplugged`): `53248..57343` (`12b` Sitka acoustic & dynamic contrast) • `ZX1` (`dqf.chamber_rock_palette`): `57344..61439` (`12b` chamber strings & tonewheel) • `IX1` (`dqf.channel_interest`): `61440..65535` (`12b` 5-ch interest mixer & `S20` ear-trainer) • `HX1` (`dqf.harmony_solo`): `65536..69631` (`12b` twin-lead harmony & `L02` bridge solo) • `LV1` (`dqf.lead_vocal`): `69632..73727` (`12b` Rosetta 15-Op prosody lead vocal) • `VC1` (`dqf.vocal_coach`): `73728..77823` (`12b` Vocal Dojo & `AMDF` strobe) • `GW1` (`dqf.guitar_waveguide`): `77824..81919` (`12b` sub-cent dispersive string resonator) • `TB1` (`dqf.guitar_tab`): `81920..86015` (`12b` DP guitar/bass tablature) • `TF1` (`dqf.tone_forge`): `86016..90111` (`12b` 128-tap spectral tone-match) • `RA1` (`dqf.ref_amp`): `90112..94207` (`12b` Studio v4 3-tap reference amp & vault) • `FS1` (`dqf.fourier_synth`): `94208..98303` (`12b` 24-bit analytical harmonic synth) • `VF1` (`dqf.voice_foundry`): `98304..102399` (`12b` Voice Foundry scoop/tilt EQ & `64x` scope) • `RS1` (`dqf.rosetta_synth`): `102400..106495` (`12b` Pure Rosetta 3-Seed `[S27]+[S38]` rotor synth) • `SB1` (`dqf.sieve_kitter`): `106496..110591` (`12b` zero-bitmask `[S20]` parity sieve, reverse `Becklin $` BOM kitter & $\mathbb{F}_{11}$ chiral 4-band tool codec; next free 12-bit window: `110592..114687`) • High-keyway `14..16b`: `GX1` (`131072..196607`), `CX1` (`196608..262143`), `MX1` (`262144..327679`), `FBK1` (`327680..344063`).
2. **0-RTT 1-Bit Self-Healing `Chiral16` Patch Code (`<TAG>XXXXXXXX`):**
   - Pack the big-endian 16-bit integer descriptor (`b0, b1`) with its 16-bit `CRC16-CCITT ^ 32897` check tag (`t0, t1`) into a human-pasteable 11-character string (`DX1`/`FX1`/`CY1`/`PX1`/`AX1`/`BX1`/`GX1` + 8 uppercase hex digits).
   - Heal any single-bit transmission fault across all `32` MSB-first bits (`bit 0..31` via `buf[bit >>> 3] ^= (1 << (7 - (bit & 7)))`) in `0` round trips, returning `{ code, decoded, healedBit, hex }`.
3. **Self-Documenting In-Brick Datasheet & Declarative `uiSpec` (`doc: { summary, in, out, specRef, patch, guards }`):**
   - Co-locate pinouts, input/output contracts, unique `XX1` patch bit-width descriptors (`doc.patch` + `lexicons/dqf_code_registry.json`, `CLASS-20`), optional declarative `uiSpec` controls (`DQF.ui.mountCartridgeSlot`), affirmative domain guards, and a concise `specRef` pointer inside `DQF.defineBrick` so `DQF.describe(id)`, `DQF.getBrickDoc(id)`, and `tools/preflight_context.js` remain 100% self-documenting.
4. **Worker-Serializable Zero-Closure Isolation & Strict `assertOrbitalPort` Gates (`Gate 4L`, `CLASS-19`, `CLASS-39..40`):**
   - Keep every `install_*` factory pure and self-contained (`Closures == 0`, `FloatLiteral == 0`, `ContinuousMath == 0`, `BigInt == 0`, `ExternalDeps == 0`, `SISO-Seams == 0`, `DOM == 0`), enforce `DQF.assertOrbitalPort` `RangeError`/`TypeError` boundaries at all external ports (`0` silent `clampInt` coercion), and keep Layer-0 `src/rosetta_atoms.js` bricks 100% domain-blind (`ratioNum : ratioDen`, `0` `dqf.music_*` deps) so `DQF.buildMinimalWorkerSource([portId])` and `node tools/probe_brick.js <portId>` execute in `< 30 ms` without DOM globals across all `97/97` registered bricks.
5. **Exhaustive Self-Verification, Stepper Bijection & Golden Hash Lock (`.verify()`, `Gate 3C`, `Gear 2C`):**
   - Verify exhaustive bijection across the full descriptor range (e.g., `4,096/4,096` roundtrips + `.code` echo `CLASS-17`), exhaustive `32/32` single-bit `Chiral16` heals, `stepRev(stepFwd(x)) === x` with compact delta/residual receipts on all `stepper`/`duplex` bricks (`CLASS-21`), sample-0 zero-crossing (`pcm[0] === 0`), `Int24` headroom bounds (`peak <= 8388607`), and bit-exact golden wire/patch/PCM hashes (`tools/dqf_golden_lock.js`).

---

## 2. Daily Cartridge Extraction Criteria (`ARC-02`) {#proc-01-extraction}

Run a fast 30-second extraction scan during onboarding (`ONB-4`) and offboarding (`OFF-4`):

1. **Multi-App Reuse Candidate:** Extract any helper, QSP filter, PRNG stream, UX widget, or wire codec needed by two or more studios (`Music Lab`, `Chess`, `Nourish & Move`, `UI Playground`, `Rosetta Solver`) into its own `src/*.js` SISO brick.
2. **File Complexity Threshold:** When an existing brick or `controller.js` grows past `~400` lines of cohesive new domain logic (such as guitar arrangement `AX1`, modular generators `BX1`, or continuous engagement scanning `dqf.interest_scanner`), house that domain in a dedicated `src/<domain>.js` SISO brick wired via `DQF.bindPort`.
3. **Isolated Bench Speed:** Confirm every newly extracted brick passes `node tools/probe_brick.js <brickId>` in `< 50 ms` and registers a deterministic fixture in `apps/ui_playground/controller.js` (`SOCKET_SAMPLES`) for 1-click browser bench testing.

---

## 3. Seven-Process Lookup Index & `doc.specRef` Convention (`ORB-04` / `ORB-05`) {#proc-index}

Keep system prompts and cartridge headers lean by placing a compact `specRef` pointer inside `doc.specRef` (supported natively by `DQF.describe()` in `src/siso_bus.js`) that resolves to one of the seven canonical workspace processes:

| Process ID | Scope & Affirmative Outcome | Canonical Reference & Tooling |
| :--- | :--- | :--- |
| **`PROC-01`** | **Onboarding, Preflight & Sibling Repo Sync** — Start every edit from a fresh feature branch with stamped preflight context and clean fast-forwarded `main` siblings. | `docs/SESSION_ONBOARDING_OFFBOARDING.md` (`Section 1`), `python tools/sync_repos.py --status --fetch`, `node tools/preflight_context.js <id>` |
| **`PROC-02`** | **SISO Cartridge Decomposition & `Chiral16` Sealing** — Package domain subsystems into bijective zero-closure SISO bricks with `32/32` 1-bit self-healing hex patches and `SOCKET_SAMPLES` fixtures. | `docs/DQF_CARTRIDGE_STANDARD_AND_PROCESS_INDEX.md#proc-02-cartridge`, `node tools/probe_brick.js <id>` |
| **`PROC-03`** | **Proposal & `Ingest - Needs Full Review` Compliance Vetting** — Translate every candidate snippet, upload, or harvest packet into 100% pure-integer DQF primitives before touching source files. | `GEMINI.md`, `AGENTS.md` (`Rule 9`), `python tools/validate_harvest.py`, `python tools/analyze_tone_wav.py` |
| **`PROC-04`** | **5-Gate Build, Orbital/Stepper Bijection, Golden Lock & Dual-Viewport UI Bench** — Verify zero floats, 4-channel quadrature seams, universal `97/97` stepper + codec round-trips (`Gate 3C/3D` incl. `DQF.duplexLoop` & closed-feedback `DQF.duplexOrbit`), `Gate 3W` `ownsRoles` wiring, `31/31` disjoint `XX1` keyways (`Gate 3S-K`), isolated Worker bricks (`Gate 4L`), `43/43` golden wire/patch/PCM hashes (`Gear 2C`), and `10/10` `390x844` + `1280x800` Chrome DOM mounts. | `python tests/run_bench.py --fast --with-ui`, `node tools/dqf_build_gate.js`, `node tools/dqf_golden_lock.js`, `python tools/compile_xx1_codecs.py --check` |
| **`PROC-05`** | **Topological Fault Triage & Class-Wide Promotion** — Isolate root-cause leaf bricks first, scan all sibling bricks for the structural class, and promote permanent guards into `LESSONS_LEARNED.md`. | `node tools/diagnose_fault.js`, `docs/LESSONS_LEARNED.md` (`CLASS-01..41`), `.agents/rules/{siso-bricks,studio-ui}.md` |
| **`PROC-06`** | **Mobile HTML, Gemini Mobile SDK & Boundary-Safe Repo Sync** — Increment `X.Y.Z` patch digits, delta-sync changed `.html` apps to Drive, refresh the Mobile SDK, and enforce `patent/` privacy boundaries. | `python tools/build_standalone.py`, `python tools/sync_repos.py --apply` |
| **`PROC-07`** | **3-Tier Private Rolling Backup & Batched Affirmative Logging** — Archive `dqf-private` + `patent/` + `dqf-research` + `antigravity-todo.md` across owner-only Drive, `D:\DQF_Backups\`, and weekly offline USB, and flush sealed kinematic ops logs. | `python tools/backup_drive_daily.py`, `python tools/flush_ops_log.py`, `docs/ACTION_NEEDED.md`, `.agents/skills/dqf-session-sync/SKILL.md` |
| **`PROC-08`** | **First-Party Sealed DQF Native Packages (`DQF.registerPack`)** — Mount macro Base (`_`) + Interface (`|`) `.pack.js` modules with `Chiral16` manifest verification and offline `file://` loading. | `docs/DQF_CARTRIDGE_STANDARD_AND_PROCESS_INDEX.md#proc-08-native-packs`, `.agents/skills/dqf-new-cartridge/SKILL.md` |
| **`PROC-09`** | **Essence-First Harvesting & Zero-Echo Synthesis (`ESSENCE-01` / `CLASS-18`)** — Peel `5858 bps` surface skin at the Exclusion Fence, decompose `4142 bps` integer essence (`2426 / 1005 / 711 bps`), and verify Bijection, 1-Bit Heal, Zero-Echo, and Weyl Divergence. | `AGENTS.md` (`Rule 11`), `.agents/skills/dqf-harvest/SKILL.md`, `tools/harvest_music_atlas.py`, `tools/validate_harvest.py` |
| **`PROC-10`** | **`Rosetta.txt`-First Native Synthesis, Closed Bidirectional Orbits & Domain-Blind Layer-0 Atoms (`ROSETTA-FIRST` / `ORBITAL-DUPLEX` / `CLASS-39..41`)** — Slice governing `Rosetta.txt` equations before design, model loops as `0-LSB` bidirectional transducers (`dqf.orbital_wave_transducer`, `DQF.duplexOrbit`, `SB1` zero-bitmask `[S20]` sieve), enforce `DQF.assertOrbitalPort` `RangeError` bounds, and keep Layer-0 atoms (`src/rosetta_atoms.js`) domain-blind (`ratioNum : ratioDen`). | `AGENTS.md` (`Rules 12-13`), `node tools/preflight_context.js --rosetta <Lxx|Sxx>`, `docs/DQF_DESIGN_PRINCIPLES.md` (`Sec. 3.6-3.7`) |

---

## 4. Hybrid Kinematic Shorthand & Affirmative Phrasing Grammar (`ORB-03` / `ROS-03`) {#proc-shorthand}

Write rules, commit notes, `doc.guards`, and operations logs in **affirmative, solution-oriented language** that states the exact action to execute and the target invariant achieved:

| Kinematic Verb | Rosetta / `Z[sqrt(2)]` Role | Affirmative Operation Meaning | Example Kinematic Log Clause |
| :--- | :--- | :--- | :--- |
| **`[WIRE]`** | `=` MESH `(1, 0)` | Connect SISO port / UI control to downstream consumer | `[WIRE] Port(dqf.gravity_baseline/BX1) => Tab 6 Song Studio & UI Playground bench` |
| **`[EXTR]`** | `:` RATIO `(2, 1)` | Extract reusable logic into an isolated SISO cartridge | `[EXTR] Brick(dqf.interest_scanner) => 8-bar engagement lift in src/music_interest.js` |
| **`[SEAL]`** | `#` LATCH `(0, 0)` | Pack & verify `Chiral16` / `LZ62` / `SHA-256` integrity tag | `[SEAL] Bundle(MUSIC_LAB_BUNDLE) => 3.7.20 tag16 Chiral16 boot verified` |
| **`[BUILD]`** | `+` TORQUE `(1, 1)` | Compile template studios & stamp `X.Y.Z` patch version | `[BUILD] Studios(3.7.20 / 2.1.20 / 1.4.21) => 3 standalone HTML deliverables compiled` |
| **`[VERIFY]`** | `?` DAMPER `(2, -1)` | Execute static, algebraic, fuzz & headless Chrome gates | `[VERIFY] Bench(5-Gate + 9/9 Chrome UI) => 47/47 SISO bricks & 0 floats confirmed` |
| **`[HEAL]`** | `~` WAVE `(0, 1)` | Recover 1-bit wire fault or auto-lift flat musical window | `[HEAL] Patch(BX1) => 32/32 MSB-first 1-bit fault recovery in 0-RTT` |
| **`[HARVEST]`** | `%` LEVER `(3, 2)` | Analyze reference `.wav` or drop into `DQF-HARVEST-V1` JSON | `[HARVEST] Wav(analyze_tone_wav.py) => DX1/FX1 hex + DQF-HARVEST-V1 packet validated` |
| **`[SYNC]`** | `->` GLIDE `(1, 1)` | Delta-sync Drive HTML, Mobile SDK & public GitHub mirrors | `[SYNC] Drive(Mobile HTML + Mobile SDK) => Live studios & 47-brick catalog updated` |
| **`[BACKUP]`** | `@` DATUM `(0, 0)` | Archive & SHA-256-verify across Drive, `D:\`, and USB staging | `[BACKUP] Tier3(Drive + D:\DQF_Backups) => Rolling & W52 USB bundle SHA-256 verified` |
| **`[STAGE]`** | `\` BLADE `(-1, 1)` | Place candidate proposal in `Handoff.Review` or `Ingest - Needs Full Review` | `[STAGE] Spec(Provisional #2) => Staged owner-only in Handoff.Review for review` |
| **`[PROMOTE]`** | `*` GEAR `(3, 2)` | Elevate an `ACTION_NEEDED.md` gap into an automated build gate | `[PROMOTE] Guard(Gate 1D) => 5 CLI brick loaders locked in parity` |

---

## 5. Batched Affirmative `OPS_LOG` & `ACTION_NEEDED` Companion Workflow (`LOG-03`)

1. **Enqueue During Execution (`0 ms` overhead):**
   - Queue compact affirmative milestones during builds via:
     `python tools/flush_ops_log.py --enqueue <VERB> "<Noun(Target)>" "<Affirmative Verified Outcome>"`
2. **Batch-Flush at Checkpoint / Offboarding:**
   - Flush buffered events atomically with 16-bit `#XXXX` `Chiral16` integrity seals into `.cache/OPS_LOG.md`:
     `python tools/flush_ops_log.py --flush`
3. **Track & Promote Uncovered Gaps (`docs/ACTION_NEEDED.md`):**
   - Record any newly spotted manual step or tooling gap in `docs/ACTION_NEEDED.md` as `[ACT-NN | OPEN] <Desired Action> => <Target Guard / Brick>`, and flip it to `[ACT-NN | APPLIED YYYY-MM-DD]` once promoted into permanent code or build gates.

---

## 6. First-Party Sealed DQF Native Packages (`DQF.registerPack` — Base `_` + Interface `|`) {#proc-08-native-packs}

Treat every first-party DQF Native Package (`./packs/<domain>.pack.js`) as a macro-level SISO Base (`_`) talking to sibling Packs and Apps solely across declared Brick Interfaces (`|`) while keeping `ThirdPartyDeps == 0`:

1. **Base & Interface Contract (`DQF.registerPack` in `src/siso_bus.js`):**
   - Register each pack via `DQF.registerPack({ id, doc: { summary, in, out, specRef, guards }, requiresPacks, providesBricks, tag16, install })`.
   - `siso_bus.js` enforces non-empty self-documentation (`doc.summary`, `doc.in`, `doc.out`), verifies that all upstream `requiresPacks` are already mounted, executes `install(DQF)`, confirms every declared port in `providesBricks` is live on `DQF.bricks`, and validates the 16-bit `Chiral16` manifest seal (`DQF.computePackTag16` / `DQF.verifyPacks()`).
2. **Offline `file://` & Dual-Target Mobile Drive Compatibility:**
   - Load modular packs via classic `<script src="./packs/<domain>.pack.js"></script>` tags so desktop folders and static hosts run 100% offline over `file://` without ES-module or `fetch` CORS blocks.
   - Enforce `CORE+UI STRICT` (`FloatLiteral == 0`, `ContinuousMath == 0`, `BigInt == 0`, `ThirdPartyDeps == 0`) on every `.pack.js` file in `tools/dqf_static_audit.py` and Gate 5 of `tools/dqf_build_gate.js`, while preserving automatic 1-file rollup builds for 1-tap phone testing in `DQF - Mobile HTML`.
