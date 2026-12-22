# DQF Cartridge Decomposition Standard & 7-Process Lookup Index (`ARC-02` / `ARC-03` / `ORB-03..05` / `ROS-03` / `LOG-03`)

Canonical reference for reusable SISO cartridge decomposition, deterministic 12-bit/13-bit/16-bit `Chiral16` descriptor addressing, lightweight `doc.specRef` process pointers, Hybrid Kinematic Shorthand, and Batched Affirmative Operations Logging across Desktop PC, Mobile Cloud, and the `DQF - Gemini Mobile SDK`.

---

## 1. Five-Pillar Cartridge Decomposition Standard (`ARC-03`) {#proc-02-cartridge}

Every reusable domain subsystem decomposes into a standalone stateless SISO brick registered via `DQF.defineBrick({ id, kind, requires, doc, datum, create }, installFn)` satisfying five affirmative pillars:

1. **Bijective Integer Descriptor Address Window:**
   - Assign each cartridge family a disjoint integer code range so any raw integer code identifies its owning cartridge family unambiguously:
     - `SX1` (`dqf.sfx_cartridge`): `2048..3071` (`11`-bit UI, board-game & timer stereo SFX cues, `1,024` states)
     - `DX1` (`dqf.distortion_cartridge`): `4096..8191` (`13`-bit waveshaper & speaker rig, `3,072` valid states)
     - `FX1` (`dqf.fx_rack`): `8192..10239` (`12`-bit chorus, damped ping-pong, Haas & 32x16 lookahead limiter, `2,048` states)
     - `CY1` (`dqf.cymbal_cartridge`): `12288..16383` (`12`-bit Hadamard B20 modal bronze crash synthesizer, `4,096` states)
     - `PX1` (`dqf.song_producer`): `16384..20479` (`12`-bit multi-stage song producer & reverse QA auditor, `4,096` states)
     - `AX1` (`dqf.guitar_arranger`): `20480..24575` (`12`-bit polyphonic let-ring verse arpeggiator, 8-bar guitarist risers & 8-mode fill engine, `4,096` states)
     - `BX1` (`dqf.gravity_baseline`): `24576..28671` (`12`-bit per-part gravity baseline, twin-pedal double-kick triplets, chorus B20 shimmer & interest floor, `4,096` states)
     - `PG1` (`dqf.page_cartridge`): `28672..32767` (`12`-bit 3-zone use-case-first UI page layout ranker, auditor & template compiler, `4,096` states)
     - `GX1` (`dqf.gravity_cartridge`) / `CX1` (`dqf.chord_progression`) / `MX1` (`dqf.style_harvester`, backward-compatible w/ legacy `SX1` decode): `0..65535` (`16`-bit dual-well gravity / 4-chord Roman progression / Exclusion-Fence StyleRig descriptors, each with its own prefix & `CRC16` XOR mask)
2. **0-RTT 1-Bit Self-Healing `Chiral16` Patch Code (`<TAG>XXXXXXXX`):**
   - Pack the big-endian 16-bit integer descriptor (`b0, b1`) with its 16-bit `CRC16-CCITT ^ 32897` check tag (`t0, t1`) into a human-pasteable 11-character string (`DX1`/`FX1`/`CY1`/`PX1`/`AX1`/`BX1`/`GX1` + 8 uppercase hex digits).
   - Heal any single-bit transmission fault across all `32` MSB-first bits (`bit 0..31` via `buf[bit >>> 3] ^= (1 << (7 - (bit & 7)))`) in `0` round trips, returning `{ code, decoded, healedBit, hex }`.
3. **Self-Documenting In-Brick Datasheet & Declarative `uiSpec` (`doc: { summary, in, out, specRef, patch, guards }`):**
   - Co-locate pinouts, input/output contracts, unique `XX1` patch bit-width descriptors (`doc.patch` + `lexicons/dqf_code_registry.json`, `CLASS-20`), optional declarative `uiSpec` controls (`DQF.ui.mountCartridgeSlot`), affirmative domain guards, and a concise `specRef` pointer inside `DQF.defineBrick` so `DQF.describe(id)`, `DQF.getBrickDoc(id)`, and `tools/preflight_context.js` remain 100% self-documenting.
4. **Worker-Serializable Zero-Closure Isolation (`Gate 4L` & `CLASS-19`):**
   - Keep every `install_*` factory pure and self-contained (`Closures == 0`, `FloatLiteral == 0`, `ContinuousMath == 0`, `BigInt == 0`, `ExternalDeps == 0`, `SISO-Seams == 0`, `DOM == 0`) so `DQF.buildMinimalWorkerSource([portId])` and `node tools/probe_brick.js <portId>` execute in `< 30 ms` without DOM globals across all `51/51` registered bricks.
5. **Exhaustive Self-Verification, Stepper Bijection & Golden Hash Lock (`.verify()`, `Gate 3C`, `Gear 2C`):**
   - Verify exhaustive bijection across the full descriptor range (e.g., `4,096/4,096` roundtrips + `.code` echo `CLASS-17`), exhaustive `32/32` single-bit `Chiral16` heals, `stepRev(stepFwd(x)) === x` with compact delta/residual receipts on all `stepper`/`duplex` bricks (`CLASS-21`), sample-0 zero-crossing (`pcm[0] === 0`), `Int24` headroom bounds (`peak <= 8388607`), and bit-exact golden wire/patch/PCM hashes (`tools/dqf_golden_lock.js`).

---

## 2. Daily Cartridge Extraction Criteria (`ARC-02`) {#proc-01-extraction}

Run a fast 30-second extraction scan during onboarding (`ONB-4`) and offboarding (`OFF-4`):

1. **Multi-App Reuse Candidate:** Extract any helper, DSP filter, PRNG stream, UX widget, or wire codec needed by two or more studios (`Music Lab`, `Chess`, `Nourish & Move`, `UI Playground`, `Rosetta Solver`) into its own `src/*.js` SISO brick.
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
| **`PROC-04`** | **5-Gate Build, Stepper Bijection, Golden Lock & Dual-Viewport UI Bench** — Verify zero floats, 4-channel quadrature seams, `11/11` `stepper` bijection (`Gate 3C`), `51/51` isolated Worker bricks (`Gate 4L`), `21/21` golden wire/PCM hashes (`Gear 2C`), and `390x844` + `1280x800` Chrome DOM mounts. | `python tests/run_bench.py --fast --with-ui`, `node tools/dqf_build_gate.js`, `node tools/dqf_golden_lock.js`, `python tools/dqf_static_audit.py --check-css-dom --check-siso-seams` |
| **`PROC-05`** | **Topological Fault Triage & Class-Wide Promotion** — Isolate root-cause leaf bricks first, scan all sibling bricks for the structural class, and promote permanent guards into `LESSONS_LEARNED.md`. | `node tools/diagnose_fault.js`, `docs/LESSONS_LEARNED.md` (`CLASS-01..21`), `.agents/rules/{siso-bricks,studio-ui}.md` |
| **`PROC-06`** | **Mobile HTML, Gemini Mobile SDK & Boundary-Safe Repo Sync** — Increment `X.Y.Z` patch digits, delta-sync changed `.html` apps to Drive, refresh the Mobile SDK, and enforce `patent/` privacy boundaries. | `python tools/build_standalone.py`, `python tools/sync_repos.py --apply` |
| **`PROC-07`** | **3-Tier Private Rolling Backup & Batched Affirmative Logging** — Archive `dqf-private` + `patent/` + `dqf-research` + `antigravity-todo.md` across owner-only Drive, `D:\DQF_Backups\`, and weekly offline USB, and flush sealed kinematic ops logs. | `python tools/backup_drive_daily.py`, `python tools/flush_ops_log.py`, `docs/ACTION_NEEDED.md`, `.agents/skills/dqf-session-sync/SKILL.md` |
| **`PROC-08`** | **First-Party Sealed DQF Native Packages (`DQF.registerPack`)** — Mount macro Base (`_`) + Interface (`|`) `.pack.js` modules with `Chiral16` manifest verification and offline `file://` loading. | `docs/DQF_CARTRIDGE_STANDARD_AND_PROCESS_INDEX.md#proc-08-native-packs`, `.agents/skills/dqf-new-cartridge/SKILL.md` |
| **`PROC-09`** | **Essence-First Harvesting & Zero-Echo Synthesis (`ESSENCE-01` / `CLASS-18`)** — Peel `5858 bps` surface skin at the Exclusion Fence, decompose `4142 bps` integer essence (`2426 / 1005 / 711 bps`), and verify Bijection, 1-Bit Heal, Zero-Echo, and Weyl Divergence. | `AGENTS.md` (`Rule 11`), `.agents/skills/dqf-harvest/SKILL.md`, `tools/harvest_music_atlas.py`, `tools/validate_harvest.py` |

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
