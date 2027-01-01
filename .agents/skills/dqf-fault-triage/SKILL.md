---
name: dqf-fault-triage
description: >-
  Diagnose runtime errors, QSP audio artifacts (clipping, whistling, detuned beating, premature decay), UI/DOM glitches (390x844 mobile wrap, unbound buttons, pin collisions), or Build Gate failures, scan sibling bricks class-wide, and promote permanent guards into LESSONS_LEARNED.md. Use whenever any test, audio voice, or UI control misbehaves (AGENTS.md Rule 8 / PROC-05).
---

# Topological Root-Cause Triage & Class-Wide Guard Promotion (`PROC-05` / `Rule 8`)

Never patch a single symptom line in isolation. Execute all 4 steps below whenever a runtime, QSP, UI, or verification fault occurs:

## Step 1 — Topological Leaf-First Fault Isolation (`< 250 ms`)

1. Run whole-bus topological diagnosis (verifies root leaves before downstream composite bricks):
   - `node tools/diagnose_fault.js`
   - `node tools/diagnose_fault.js --wiring <app.music_lab | app.studio_v4 | app.rosetta_solver | app.ui_playground>`
2. Probe the suspected leaf brick or render an isolated `.wav` stimulus in `< 60 ms`:
   - `node tools/probe_brick.js <brickId>`
   - `node tools/probe_brick.js dqf.music_lattice --audio <mode> --freq 734 --wav .cache/probe.wav`

## Step 2 — Classify Against `CLASS-01..51` & Scan All Sibling Bricks/Apps

Check [LESSONS_LEARNED.md](../../docs/LESSONS_LEARNED.md) and scan all sibling files (`src/*.js` and `../dqf-research/apps/*`) for the same structural pattern:

- **QSP / Integer Math / Steppers:** `CLASS-01` (`>> 20` `Int32` sign wrap -> stage `>> 10`), `CLASS-02` (Q14 `< 341 ms` floor -> use Q20 `1,048,576` for tails `> 250 ms`), `CLASS-04` (`32x16` block-slope limiter), `CLASS-10` (53-bit `|b| <= 67,108,863` norm & `54,794,158` mul ceilings), `CLASS-11` (SVF inverse `qQ10 >= 720` & lag-autocorrelation anti-ringing), `CLASS-12` (`< 89c` simultaneous-stem cross-relations & split-bar sync), `CLASS-16` (snare `shellMul >= 16375` & 2x 16th Beatmaker sub-steps), `CLASS-21` (`stepper`/`duplex` `stepRev(stepFwd(x)) === x` delta/residual receipts, dry pre-bus 4:3 stem diffs, and `node tools/dqf_golden_lock.js` 1-LSB parity), `CLASS-22` (never apply component-wise `Math.abs` to `Z[sqrt(2)]` `(a, b)` — use `cmpZ2(a, b, 0, 0)` sign & 50-bit linear sub-ceilings), `CLASS-23` (lift unison strings strictly by `2:1` octaves, symmetric `160..1380` cent-tenth chord-tone gravity, home-key `palm: false` ratios), `CLASS-24` (monotonic decaying Q20 plucked-tube guitar envelope & `isSectionEndBar`-gated `>= 108..116 ms` drum/tom fills), `CLASS-25` (exact `cue.pulseMs` intro pulse grid & active polyphonic Verse rhythm chords across all `14` forms), `CLASS-26` (band-limited `3.1..9.5 kHz` console air shelf + `z = -1` playback head-gap Nyquist null + `7.5 Hz` output DC blocker), `CLASS-27` (keep `verse1` & `verse2` on let-ring `clean_bed` chords, `prechorus` on `comp_chug` with `effL02Chg` non-snap fill, and Mode-4 strums truncated strictly on `nxtIdx === sIdx`).
- **UI / SISO Seams / Static / Tooling:** `CLASS-03` (`\x22`/`\x27` in regexes), `CLASS-05` (no `title` on `[data-doc]`, `<button type="button">` bound), `CLASS-06` (`<= 48 px` desktop / `<= 160 px` `390x844` mobile header), `CLASS-08` (optional host DOM via `querySelector`), `CLASS-09` (`0` emojis in `src/*.js`), `CLASS-13` (V8 `vm.Script` HTML syntax lock), `CLASS-15` (no IDE diff-preview truncation; write open editor files cleanly on disk), `CLASS-17` (cartridge decoder `.code` echo, 4-arg arity, unique `data-pin`s), `CLASS-18` (zero-echo Exclusion Fence & Weyl divergence), `CLASS-19` (`SISO-Seams == 0` pure `D.bindPort` + `host.*` I/O + Gate 4L isolated `buildMinimalWorkerSource([id])`), `CLASS-20` (`0/90/180/270 deg` 4-channel quadrature seams + unique `XX1` patch prefixes), `CLASS-28` (resolve `cfg.rootEl !== undefined ? cfg.rootEl : ...` and pass `rootEl: null` inside `.verify()` so in-browser `__DQF_APP_VERIFY__()` never leaks into live `document` slots/controls), `CLASS-29..35` (`<= 5500 ms` `.verify()` budget, `Gate 3W` `ownsRoles` exclusive stage mutex, pitch-locked dispersive waveguides, universal `XX1` `31/31` disjoint keyways & write-sealed `DQF.bricks`), `CLASS-36..38` (4-tier `L0..L3` linear separation `nonlinearCount === 0`, `[S36]` half-angle division, 1-bit `Phi_s` Householder carry `tailMaxAbs === 0`, pre-regulated Galois headroom), `CLASS-39` (`dqf.orbital_wave_transducer`, strict `DQF.assertOrbitalPort` `RangeError` bounds, `0-LSB` Galois `railB` inverse), `CLASS-40` (domain-blind Layer-0 `src/rosetta_atoms.js` `ratioNum : ratioDen` fence), `CLASS-41` (closed-feedback `DQF.duplexOrbit`, canonical `[L02]` standalone `reduceL02(172, 120)` parity, coupled `L02` motif handoff, and `SB1` zero-bitmask `dcA % 2` sieve).

## Step 3 — Promote a Permanent Automated Guard

Add an automated assertion that fails in `< 1 s` if the class ever recurs:
- Brick invariant -> `<brick>.verify()`
- Whole-repo source/HTML/CSS pattern -> `tools/dqf_static_audit.py` or Gate 1/2/5 of `tools/dqf_build_gate.js`
- Multi-brick conservation or audio mastering law -> Gate 4 of `tools/dqf_build_gate.js`
- Interactive DOM / mobile viewport behavior -> `tests/verify_ui_cdp.js`

## Step 4 — Record in `docs/LESSONS_LEARNED.md` & Re-Verify

Append the new `CLASS-NN` entry (Symptom, Root Cause, Permanent Guard) to [LESSONS_LEARNED.md](../../docs/LESSONS_LEARNED.md) and run `python tests/run_bench.py --fast --with-ui` (`python3` on Linux cloud).
