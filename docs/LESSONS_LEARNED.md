# DQF Root-Cause Engineering Ledger & Preventative Guards (`LESSONS_LEARNED.md`)

Every time a runtime bug, DSP artifact, layout wrap, or verification fault occurs, we follow **Rule 8 (`AGENTS.md`)**:
1. Run `node tools/diagnose_fault.js` to isolate the topological root-cause SISO brick (leaves before composite dependents).
2. Classify the root-cause mechanism into a structural bug class and scan **all sibling bricks and apps** for the same vulnerability.
3. Promote a permanent automated check into `.verify()`, `tools/dqf_build_gate.js`, `tools/diagnose_fault.js`, or `tests/verify_ui_cdp.js` so that entire class of bug can never recur.

---

## Structural Bug Classes & Permanent Automated Guards

### `CLASS-01` — 32-Bit `Int32` Sign-Bit Wrap Before High Bitwise Shifts (`>> 16..31`)
- **Symptom:** Loud 4-voice chords (`piano_grand`, `ep_rhodes`) or transient drum mixes wrapped positive peaks negative for 1 sample (loud digital pop/polarity flip).
- **Root Cause:** JavaScript `>>` coerces its left operand to signed 32-bit `Int32` (`[-2147483648, 2147483647]`). Chaining three Q10 factors before a single `>> 20` (e.g., `(3000 * 640 + 800 * 384) * 1024 = 2,280,652,800 > 2^31 - 1`) overflows the sign bit before shifting.
- **Permanent Guard:** Always split multi-factor Q10 products into staged `>> 10` shifts (`(((a * b) >> 10) * c) >> 10`). Enforced statically across all JS files by `NO_MULTI_PRODUCT_HIGH_SHIFT` in `tools/dqf_static_audit.py`, Gate 2 in `tools/dqf_build_gate.js`, and `CLASS-01` in `tools/diagnose_fault.js`, plus runtime single-sample polarity-jump checks in Gate 4C.

### `CLASS-02` — Q14 Exponential Decay Floor Truncation (`341 ms` Cutoff on Long Tails)
- **Symptom:** Sustained bass notes (`bass_svt` > `300 ms`) or long `2,350 ms` B20 cymbal tails went silent prematurely around `256–341 ms`.
- **Root Cause:** In Q14 (`16384 == 1`), even the slowest non-unity multiplier `(env14 * 16383) >> 14` subtracts at least `1` LSB every sample at `48,000 Hz`, reaching `0` in at most `16,384` samples (`341 ms`).
- **Permanent Guard:** Use Q20 (`1,048,576 == 1`, `>> 6` to Q14 or `>> 10` to Q10) with `env20 -= Math.max(1, Math.trunc(env20 / tauSamples))` for any acoustic envelope whose `1/e` decay or sustain tail spans more than `250 ms`.

### `CLASS-03` — Raw Quotes Inside `/regex/` Literals Inverting Lightweight String-Stripper Parity
- **Symptom:** Browser-side `executeFullAudit` (`stripJsCommentsAndStrings`) misclassified code after a `/["']/g` regex literal as being inside a string literal.
- **Root Cause:** Lightweight browser comment/string scanners track `//`, `/* */`, `"..."`, `'...'`, and `` `...` `` without a full JS regex-context parser; a single raw `"` or `'` inside `/.../` flips string/code quote parity for the rest of the `<script>` tag.
- **Permanent Guard:** Always write `\x22` and `\x27` inside `/.../` regex literals. Enforced by `NO_RAW_QUOTE_IN_REGEX` in `tools/dqf_static_audit.py`, Gate 2 in `tools/dqf_build_gate.js`, and `CLASS-03` in `tools/diagnose_fault.js`.

### `CLASS-04` — Sliding-Minimum Deque Blind Spot in Lookahead Brickwall Limiters
- **Symptom:** Soloed SVT sub-bass (`73 Hz`) flat-topped at `±targetPeak` whenever a louder transient entered the `256`-sample lookahead window behind an imminent crest.
- **Root Cause:** A single global minimum over `[t - LOOK .. t]` pops an imminent `135%` peak `20` samples away when a `210%` peak enters `245` samples away, dividing the slope by `245` instead of `20` and under-attenuating the imminent peak.
- **Permanent Guard:** Use the `512`-slot (`32x16`) block-slope envelope (`max_f ceil((gain14 - req[f]) / (f - outIdx + 1))`) + `680`-sample sub-bass hold + `crestPermil < 1350` low-crest makeup guard, verified by the Two-Peak `73 Hz + 180-sample spike` `.verify()` test (`maxPinnedRun <= 2`).

### `CLASS-05` — `[data-doc]` Native `title` Tooltip Collision & Missing `<button type="button">`
- **Symptom:** Hovering a `[data-doc]` spring grip displayed both the white OS native `title` tooltip and the DQF Level-1 whisper simultaneously; un-typed buttons inside containers risked accidental form submission.
- **Permanent Guard:** Strip/forbid `title="..."` on `[data-doc]` hosts and `.dqf-pull-grip` elements, and require `type="button"` + bound listener on every `<button>`. Enforced live by `DQF.ui.auditMount(document)` (`src/ui_studio.js`) and `CLASS-05` in `tools/diagnose_fault.js`.

### `CLASS-06` — `390x844` Mobile Command-Bar Flex Wrap From Long Brand Labels
- **Symptom:** Adding long text (`_dqf Rosetta 12.56.1`) inside `.cmd-brand` pushed `.view-seg` onto an extra flex row on `390 px`-wide phones (`182 px > 160 px` mobile ceiling).
- **Permanent Guard:** Wrap optional prefixes like `_dqf ` in `<span class="hide-xs">` and render compact `10px` amber `X.Y.Z` badges (`149 px` on `390x844` mobile, `<= 48 px` single-row on `1280x800` desktop), enforced on all `9` standalone apps by `tests/verify_ui_cdp.js`.

### `CLASS-07` — Recursive `.verify()` Re-Entrancy in Whole-Bus Diagnostic Bricks
- **Symptom:** Calling `inspectWiringTopology()` (with live verification enabled) from inside `dqf.ui_q64_trig.verify()` re-invoked `dqf.ui_q64_trig.verify()` recursively.
- **Permanent Guard:** Guard bus-wide topology verifiers with an integer re-entrancy counter (`activeTopoVerifyGuard`) and pass `optRunVerify = false` when testing graph construction inside a brick's own `.verify()` hook (`CLASS-04` check in `tools/diagnose_fault.js`).

### `CLASS-08` — Optional Host DOM Lookups Inside Shared `src/ui_studio.js` Failing `NO_MISSING_DOM_ID` in Application Notes
- **Symptom:** `an02_z2_rollback_physics.html` imports `src/ui_studio.js` for 3D Q64 trig without a workbench `.cmd-popover`, causing a literal `document.getElementById("cmdOverflowPopover")` inside `ui_studio.js` to trip `NO_MISSING_DOM_ID` in `dqf_static_audit.py --check-css-dom`.
- **Permanent Guard:** Inside shared `src/*.js` UI bricks that compile into both Workbench Studios and IEEE Application Notes, query optional shell containers by class or attribute selector (`document.querySelector("div.cmd-popover")`, `querySelector("[id='hdrSkinSelect']")`) rather than literal `getElementById(...)`.

### `CLASS-09` — `Extended_Pictographic` Emojis Inside Shared `src/*.js` Leaking Into Zero-Emoji IEEE Application Notes (`AN-01..AN-03`)
- **Symptom:** Full `--full` verification (`tests/verify_siso_bricks.js` Test 11) failed on `web/an02_z2_rollback_physics.html` because `src/ui_studio.js` contained pictographic emojis (`🛠`, `🎯`, `📋`, `⚡`, `👍`, `👎`) inside `initDebugInspector`, which compiled into `an02_z2_rollback_physics.html`.
- **Root Cause:** `GEMINI.md` Sec 2 forbids emojis anywhere inside public single-discipline IEEE Application Notes (`AN-01..AN-03`), and `an02` imports `src/ui_studio.js` directly.
- **Permanent Guard:** Keep all shared `src/*.js` bricks 100% free of `\p{Extended_Pictographic}` emojis (use ASCII/technical labels like `[*]`, `[+]`, `+ Keep`, `- Tweak`). Enforced on every build by Gate 5 in `tools/dqf_build_gate.js` and `CLASS-09` in `tools/diagnose_fault.js`.

## `CLASS-10` — 53-Bit `2*b^2` & `2*b*d` Intermediate Wire Overflow / Silent Odd-to-Even Parity Loss
- **Symptom:** Checking only `|a|, |b| <= CEIL_SQ53` (`94,906,265`) lets `norm53(1, 67108865)` and `norm([1, 67108865])` evaluate `1 - 2 * 67108865^2 = -9,007,199,523,176,449` in JS `Number` (exceeding `2^53 - 1` and silently rounding odd->even to `-9,007,199,523,176,448` without promoting to `ZInt`), and lets `mul(p, q)` evaluate intermediate `2 * b * d > 2^53 - 1` before opposite-sign `a * c` cancels the sum back below `MAX_SAFE_INT` (while `Number.isInteger(x)` returns `true` for all floats `>= 2^53`).
- **Permanent Guard:** Enforce all three 53-bit sub-ceilings in `src/z2_alu.js` (`fitsNorm53`: `|a| <= 94,906,265 && |b| <= 67,108,863`; `fitsMul53`: `|b * d| <= 4,503,599,627,370,495` + overflow-free subtraction sum checks; uniform bound `CEIL_MUL53 = 54,794,158`) and enforce `Number.isSafeInteger(val)` inside `assertPureIntegerTree` + Gate 4A in `tools/dqf_build_gate.js`.

## `CLASS-11` — Chamberlin SVF Inverse-`qQ10` Damping Polarity, Static High-Feedback FDN Comb Pipes & Unmodulated Modal Sine Tails
- **Symptom:** In a Chamberlin SVF (`hp = sig - lp - ((qQ10 * bp) >> 10)`), `qQ10` is `1/Q` damping (low `308..380` creates narrow resonant `Q ~ 3` whistles; smooth shelves require `720..800`). Combined with static `94%` (`fb14 > 15000`) FDN comb loops and `< 4 deg` 24-bit phase modulation on discrete `3.6..8.7 kHz` modes riding a long sustain envelope, a cymbal crash develops `+18..+26 dB` (`14.7x..20.5x` local median) whistling sine/pipe notes in its tail.
- **Permanent Guard:** Gate discrete Chladni rim modes with a fast strike-dispersion envelope (`~40..75 ms`) + Bessel carrier-null cross-PM (`<< 11..12` in 24-bit phase), modulate FDN delay taps (`+- 5` samples) at moderate diffuse feedback (`fb14 <= 11800`), keep wideband bronze SVF `qQ10 >= 720`, and enforce the integer lag-autocorrelation anti-ringing ceiling (`|cov(lag)| / e0 <= 420 / 1000` across `lag = 6..240` samples in the `180..420 ms` tail) in `dqf.cymbal_cartridge.verify()` and Gate 4C of `tools/dqf_build_gate.js`.

## `CLASS-12` — Simultaneous-Stem `< 89`-Cent Cross-Relation (`6:5` vs `5:4` = `70.7c`), Internal `[17:12 + 3:2]` `99c` Chord Cluster & Quarter-Tone `11:8`/`13:8` L02 Chord Roots
- **Symptom:** Certain songs or sections (`Chorus 2`, `Bridge`, `pumpkins_dream`, `apc_duplex12`, or `t = barLen - 1` anticipations) produced an out-of-tune, high-tension beating sound between simultaneous tracks.
- **Root Cause:** Four distinct Just Intonation cross-stem pitch collisions: (1) `voicingMode === 5` stacked `[17:12, 3:2]` (`99.0` cents apart) simultaneously inside `bVI` and `IV` chords; (2) `compileChordProgression` permitted `11`-limit / `13`-limit quarter-tone intermediates (`11:8` = `551c`, `13:8` = `841c`, `12:7` = `933c`) as Bridge chord roots; (3) `Chorus 2` multiplied lead notes by a blind constant `6:5` without chord-tone gravity (`315.6c` rubbing `70.7` cents flat against Major `5:4` `386.3c`); and (4) `1`-pulse barline anticipations (`anticipateNext`) switched the lead to `nxtChObj` while `chord_pad` sustained `chObj`.
- **Permanent Guard:** Filter tonal chord roots to `ALLOWED_TONAL_ROOT_KEYS` (`5`-limit + blues `7`-limit), keep `sus2/add9` chord voicings free of `< 140`-cent internal clusters, snap all `< 89`-cent (`160..890` tenths) critical-band cross-relations in `resolveMelodicRatioWithGravity` and `resolveHarmonyRatioWithGravity`, synchronize `chord_pad` transitions on `hasBarAnticipation` pulses, and enforce `0` micro-detunes, `0` internal chord clusters, and `0` quarter-tone roots across all `GENRE_LIBRARY_9` cartridges in `dqf.orbital_song.verify()` and Gate 4D of `tools/dqf_build_gate.js`.

## `CLASS-13` — Multi-Hunk Buffer Truncation / Uncompiled Inline `<script>` `SyntaxError` in Standalone `.html` Apps
- **Symptom:** A large standalone `.html` app (`dqf_chess.html`) passed regex-based `dqf_static_audit.py` (`FloatLiteral == 0`) while carrying a missing `catch` block (`SyntaxError`) from a truncated hunk, failing only in Gear-3 headless Chrome after `sync_drive_html.py` had already uploaded the file.
- **Permanent Guard:** Added `new vm.Script(body)` V8 parser syntax compilation across all standalone `.html` `<script>` blocks inside **both** Gate 5 of `tools/dqf_build_gate.js` (`dqf_chess.html`, `dqf_nourish_move.html`, `dqf_orbital_planner.html`, `dqf_kinematic_trainer.html`) **and** `verify_html_inline_js_syntax()` inside `tools/sync_drive_html.py` (`sync_html_files`), blocking any Google Drive upload in `< 20 ms` whenever an `.html` file fails V8 JS parsing.

## `CLASS-14` — Superseded Long Web Worker Render Queue Starvation (`>= 120 s` Multi-Minute Audio Jobs)
- **Symptom:** After raising Music Lab's default track length from `30 s` to `120 s` (`2 Min`), rapid clicks on `Random Guitar Song [R]` or `Synthesize & Play Song` left an abandoned `120 s` (`5,760,000`-sample) synchronous render running inside `synthWorker` while the newest song request waited in `latestQueuedJob`, delaying playback and timing out `tests/verify_ui_cdp.js`.
- **Permanent Guard:** Cache the compiled Worker `Blob` URL (`synthWorkerUrl`) once at boot, and whenever a new synthesis request supersedes an active `workerInFlight` job, terminate the stale Worker (`synthWorker.terminate()`) and respawn immediately (`new Worker(synthWorkerUrl)` in `< 2 ms`) so 100% of CPU goes to the latest user action.

## `CLASS-15` — IDE Diff-Preview Buffer Truncation (`... [truncated for diff preview]`) on Dirty Files `> 400 KB`
- **Symptom:** While an uncommitted `src/music_lattice.js` (`~500 KB`, `> 10,000` lines) sat dirty in the workspace during a long background command, accepting/saving the IDE's truncated diff preview replaced lines `9163..end` with literal `... [truncated for diff preview]`, causing a `SyntaxError: Unexpected token '...'` on the next Node load.
- **Permanent Guard:** (1) `tools/dqf_static_audit.py` (`NO_IDE_DIFF_TRUNCATION`) scans raw file text for the IDE truncation marker in Gear 1 (`< 300 ms`) across every file type; (2) keep new music/DSP features decomposed into sibling SISO bricks (`src/music_arrangement.js`, `src/music_generators.js`, `src/music_interest.js`, `src/music_band_field.js`) and first-party `@dqf/*` Native Packs (`ARC-02`) rather than growing `src/music_lattice.js`; and (3) commit atomic checkpoints promptly after editing large files.

## `CLASS-16` — Premature Snare Drumhead Decay (`shellMul` `< 15 ms` Leaving Hi-Hat-Band Wire Fizz), Intro Backbeat Blackouts & 16-Step-to-8-Pulse `customBeatGrid` Metric Halving
- **Symptom:** Acoustic snares sounded like hi-hats in the mix, intro/quiet sections played hi-hats on Beats 2 & 4 with no backbeat snare, and locking a `16`-step Beatmaker pattern (`#chkLockKitToSong`) shifted Beat-2 Snare (step `4`) onto Beat 3 while hi-hat steps `2` & `6` fired on Beats 2 & 4.
- **Root Cause:** Three compound drum faults: (1) `SNARE_PROFILES_4.shellMul` (`16334..16358` in Q14 @ `48 kHz`) decayed the `172-226 Hz` drumhead to `1/e` in `7..13 ms` while `300 ms` of `hpQ10 + airQ10` (`6-14 kHz`) wire hiss kept ringing (`"ghost"` also included `airQ10`); (2) `!isIntroSec` suppressed Beat-2 & Beat-4 `"snare"` across active-drum `intro`/`breakdown` phrases (and `grv === 7` quiet verses used `"ghost"` instead of `"snare"` on Beat 3); and (3) `customBeatGrid` stepped `csIdx = cp % 16` at 1 Beatmaker 16th-step per 8th-note song pulse (`half-speed`) instead of `2` sub-steps per 8th pulse (`cSamp` and `cSamp + halfPulseS`).
- **Permanent Guard:** Keep acoustic drumhead `shellMul >= 16375` (`38..57 ms` `1/e`) with `0%` `airQ10` on `"ghost"` snares, verify `shBodyE * 100 >= shFizzE * 45` over the `10..45 ms` post-stick window across all 4 snare profiles in `dqf.music_lattice.verify()` and Gate 4C, fire true backbeat `"snare"` whenever `(dMask4 & 8) !== 0`, and assert `16`-step `customBeatGrid` step `4` lands strictly on Beat 2 (`pulseSamples * 2`) in Gate 4D of `tools/dqf_build_gate.js`.

## `CLASS-17` — Cartridge Decoder `.code` Omission (`NaN` PRNG Seed Collapse), Optional-Bool 3-vs-4 Argument Arity Slip, UI `CLASS-10` Input Sub-Ceilings & Duplicate `data-pin` Collisions
- **Symptom:** (1) `renderCymbalRollInt24` evaluated `cfg.code * 40503 -> NaN` because `decodeCymbal12` omitted `code: w`; (2) `buildOrbitGateMaskForBar(twinSeed, barLen, !isRevPsi)` passed `!isRevPsi` (`true -> 1`) into `fullBarLenIn` instead of arg 4 `reverseExpansion`; (3) Tab 4 Lattice inputs accepted `(1, 70000000)` (`> CEIL_B_NORM53 = 67,108,863`) and `(55000000, 1) * (1, 1)` (`> CEIL_MUL53 = 54,794,158`) without UI bounds/catch; and (4) `data-pin="66..68"` collided across Tab 1 and Tab 3 in `music_lab/view.html`.
- **Permanent Guard:** (1) Gate 4D asserts all 8 cartridge decoders (`decodeDist13`, `decodeFx12`, `decodeCymbal12`, `decodeCartridge29`, `decodeAx12`, `decodeBx12`, `decodeProducer12`, `decodeGravity16`) echo integer `.code` and verifies 4-arg `buildOrbitGateMaskForBar` `Psi_d` reversal; (2) `tools/dqf_static_audit.py` (`--check-css-dom`) enforces `NO_DUPLICATE_DATA_PIN` per `<template>`/document scope and `NO_UTF8_MOJIBAKE`; (3) `tools/build_mobile_sdk.py` fails fast if `05A` preset extraction returns empty; and (4) `tests/verify_ui_cdp.js` exercises `(1, 70000000)` & `(55000000, 1) * (1, 1)` on Tab 4 Lattice plus `AX1528028C0` boot/reset parity.

## `CLASS-18` — Verbatim Specimen Echo Leak or Frozen Zero-Divergence Template in Harvested Cartridges (`ESSENCE-01`)
- **Symptom:** A corpus-derived preset or harvester leaks proper nouns, track titles, or raw MIDI note arrays across the Exclusion Fence, or hardcodes a static loop so stepping `dqf.prng_weyl` emits identical clones.
- **Root Cause:** Treating external reference files as runtime templates instead of peeling the `5858 bps (2,-1)\` surface skin at compile/edge-ingest time and decomposing the `4142 bps` structural core into integer Topology (`2426 bps`), Potential Bias (`1005 bps`), and Irreducible Kinematic Seeds (`711 bps`).
- **Permanent Guard:** Enforce `AGENTS.md` Rule 11 (`ESSENCE-01`) and the 4-Gate `.verify()` contract on every harvested SISO brick (`dqf.style_harvester`, `dqf.macro_song_form`, `dqf.kinematic_lexicon`): (1) Bijection + `.code` echo (`CLASS-17`), (2) `32/32` or `48/48` 1-bit `Chiral16` self-healing, (3) Zero-Echo Exclusion Fence (`0` proper nouns, lyrics, or raw specimen note arrays, validated offline by `tools/validate_harvest.py`), and (4) `dqf.prng_weyl` `stepFwd`/`stepRev` Generative Divergence with 0-byte reversibility.
