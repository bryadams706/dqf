---
name: dqf-harvest
description: >-
  Harvest raw specimens, external corpora, audio/MIDI/tab files, UI layouts, or Ingest/ drops into a zero-echo, bijective DQF SISO cartridge or Chiral16 Atlas pack. Use whenever ingesting reference examples, processing Ingest/ drops, or mining a domain's structural essence under Rule 11 (ESSENCE-01 / CLASS-18).
---

# Essence-First Domain & Specimen Harvester (`ESSENCE-01` / `PROC-03` / `ING-02`)

Follow this 5-step procedure whenever peeling reference material or `Ingest/` drops into a zero-echo DQF SISO cartridge or `Alt+L` `Chiral16` Atlas pack. Use `python` on Windows Desktop PC and `python3` on `/opt/antigravity` Linux cloud.

## Step 1 — Inspect Specimen & Lock the 3-Layer `L01` Schema (Checkpoint First!)

Before writing any bit-packer (changing bit widths after sealing invalidates saved `XX1` patch codes), separate the specimen along the `L01` `[5858, 2426, 1005, 711] == 10,000 bps` Partition of Unity:

1. **Scrubbed Surface Skin (`5858 bps (2,-1)\` — Exclusion Fence `Fence == 0`):**
   - List all proper nouns, artist/brand names, dates, verbatim phrases/melodies, raw PCM/MIDI note arrays, and float CSS to strip at ingest.
2. **Harvested Structural Core (`4142 bps` — 3 Pure-Integer Layers):**
   - **Topology (`2426 bps (-4,3)?`):** Section/zone/room grammar, state-transition graph, or rhythm/cadence bitmasks conserving whole-unit budgets.
   - **Potential & Style Bias (`1005 bps (10,-7)?`):** Non-dictating integer attractor weights (`bps` or `Q10`) shaping feel while preserving kinetic variation.
   - **Irreducible Kinematic Seed (`711 bps (-7,5)%`):** `Z[sqrt(2)] (a, b)` coordinates, bounded Inverse-`L02` (`CRC_v2 + D_snap <= 6`) preimages, or a disjoint `12..29`-bit `Int32` descriptor + 3-char `XX1` `Chiral16` hex prefix (consult `.agents/skills/dqf-new-cartridge/SKILL.md` for the live disjoint bit-address map).

## Step 2 — Vet Against `docs/DQF - Rosetta.txt`, `CORE+UI STRICT` & `CLASS-01..41`

1. Run `node tools/preflight_context.js <targetBrickOrAppId> --rosetta L01` (`< 180 ms`) to load the governing `docs/DQF - Rosetta.txt` `[KERNEL]` + theorem equations alongside live cartridge pinouts, declare `doc.rosettaRef` (`Gate 3R`), and enforce `DQF.assertOrbitalPort` `RangeError` bounds (`CLASS-39`) on any new harvested brick.
2. Confirm `FloatLiteral == 0`, `ContinuousMath == 0`, `BigInt == 0`, `ThirdPartyDeps == 0`, `Closures == 0`, `CLASS-01` staged `>> 10` shifts, `CLASS-03` `\x22`/`\x27` regex hygiene, `CLASS-09` zero emojis in `src/*.js`, `CLASS-10` 53-bit sub-ceilings (`94,906,265` / `67,108,863` / `54,794,158`), and `CLASS-17` `.code` echo on all decoders.

## Step 3 — Build / Run Offline Integer Harvester & Schema Validator

1. For `.wav`/`.mp3` tone profiles, run `python tools/analyze_tone_wav.py <sample>`.
2. For `.mid`/chord/ASCII-tab corpora, run `python tools/harvest_music_atlas.py <path> --out <pack.json>` (or `--self-test`).
3. For new domains, write `tools/harvest_<domain>.py` (`CORE+UI STRICT` integer-only Python) emitting a `DQF-HARVEST-V1` JSON packet (`rule9Policy: "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE"`) + optional `wire.lz62_bundle` `Chiral16` seal, and validate via:
   `python tools/validate_harvest.py <packet.json>`

## Step 4 — Author `.cart.dqf` Unit, Compile via `dqfc.py` & Enforce the Mandatory 4-Gate `! breaker` Contract

Author the cartridge in `src/dqf/<name>.cart.dqf` (see [music_style_harvester.cart.dqf](../../src/dqf/music_style_harvester.cart.dqf) as the canonical reference — never hand-edit `@dqf-generated-from` `src/*.js` or `packs/*.pack.js`), seal and compile via `python tools/dqfc.py seal src/dqf/<name>.cart.dqf` + `python tools/dqfc.py compile src/dqf/<name>.cart.dqf --verify-rosetta`, and assert all 4 gates inside `! breaker` (`.verify()`):

1. **Bijection & `.code` Parity:** `encode(decode(code)) === code` and `decode(w).code === w` (`CLASS-17`).
2. **1-Bit Self-Healing:** Exhaustive `32/32` (`XX1` hex) or `48/48` (`0xR5`) single-bit flip recovery in `0-RTT`.
3. **Zero-Echo Fence:** Feed a specimen containing sentinel names/titles/notes and assert `0` sentinel tokens or raw note arrays appear in the serialized output.
4. **Generative Divergence:** Step `dqf.prng_weyl` (`stepFwd` / `stepRev`) across `>= 2` seeds under a fixed harvested essence, asserting `stepRev(stepFwd(s)) === s` and distinct valid outputs.

## Step 5 — Probe, Audit, Archive Drive Specimens & Sync Live SDK (`ING-03`)

1. Probe in isolation (`< 65 ms`): `node tools/probe_brick.js <brickId>`
2. Run incremental audit: `python tests/run_bench.py --changed`
3. **Immediate Post-Harvest Specimen Archival (`ING-03` — Default Normal Process):** As soon as all 4 Rule-11 `.verify()` gates pass, automatically rename any harvested specimen drop or `packs/` folder in `Ingest - Needs Full Review` (`1yfzKtzowFqctaY0o3R9XQz_2tY763Gra`) or `Handoff.Review` (`11ykr1Nb2A1zSutD-EjCH5YtmIuEtzn_M`) with a date/pass slug (`gdrive mutate rename <ID> "YYYY-MM-DD_PassNN_<DescriptiveSlug>"`), move it into `Archive - Delete Only With Permission` (`1LicI-2rG17vuAZ9e2mXCxHqIclq8Awlp`, or `Audio_Specimens_YYYY_MM` / `Specs_YYYY_MM` inside it), remove temporary `<artifactDir>/scratch/` audio copies, and commit the clean queue snapshot (`python tools/check_handoff_dirty.py --commit`). Preserve untagged personal photos/files in place and ask before routing them.
4. Compile standalone HTMLs, 5-Gate verifier & Mobile SDK: `python tools/build_standalone.py`
5. Run full pre-commit UI bench: `python tests/run_bench.py --fast --with-ui`
