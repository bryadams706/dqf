# `DQF-HARVEST-V1` — Schema-Locked Zero-Float Information Harvester Specification (`ING-02`)

Every external research, musical genre/era, or kinematic system packet dropped into `Antigravity Handoff/Ingest/` uses the `DQF-HARVEST-V1` envelope and is validated via `python tools/validate_harvest.py <packet.json|md>` before any repository file is touched.

> [!IMPORTANT]
> **Mandatory `AGENTS.md` Rule-9 Policy (`CANDIDATE_SUGGESTION_VET_BEFORE_MERGE`):** Every `DQF-HARVEST-V1` packet is strictly a candidate suggestion—never an unconditional requirement. All numeric fields must use pure integers (`tenths`, `bps`, integer Hz, `[num, den]` ratios; `FloatLiteral == 0`).

## 1. Universal Envelope Fields

- `schema`: `"DQF-HARVEST-V1"`
- `packetId`: Unique packet tag (e.g. `"HRV-MUSIC-20261221-01"`)
- `generatedAt`: ISO-8601 timestamp (`"2026-12-21T18:30:00-05:00"`)
- `timezone`: `"America/Detroit"`
- `domain`: One of `"MUSIC_GENRE_ERA"`, `"KINEMATICS_SYSTEM"`, or `"RESEARCH_LINK"`
- `rule9Policy`: `"CANDIDATE_SUGGESTION_VET_BEFORE_MERGE"`
- `sources`: Non-empty array of `{ "id": "S1", "title": "...", "url": "https://...", "accessedAt": "YYYY-MM-DD" }`
- `entries`: Non-empty domain entry array

## 2. Domain Entry Contracts

### A. `MUSIC_GENRE_ERA` (Music Lab Genre / Era Expansion)
- `genreId`, `displayName`, `eraYears` (`[startYear, endYear]`)
- `tempoBpm`: `{ "min": 116, "nominal": 134, "max": 162, "meterPulses": 8, "swingBps": 5000 }`
- `harmonicProfile`: `{ "tonicHzTenths": [...], "preferredMode": "...", "jiScaleRatios": [[num, den], ...], "progressions": [...] }`
- `instrumentationAndTone`: `{ "leadGuitar": {...}, "bass": {...}, "drums": {...}, "fxBus": {...} }`
- `songFormTrait`: `{ "preferredArchetype": "anthem_quiet_loud_7", "introStemMask4": 5, "chorusStemMask4": 15 }`
- `representativeTracks`: `[{ "artist": "...", "track": "...", "year": 1979, "bpm": 135, "key": "...", "sourceRef": "S1" }]`

### B. `KINEMATICS_SYSTEM` (`ROS-02` 10-Noun / 5-Verb System Atlas)
- `systemId`, `discipline` (`"mech" | "ece" | "fluid" | "cs" | "chem" | "bio"`)
- `nounVerbChain`: Array of canonical Rosetta symbols (`["^", "|", "-"]`)
- `z2Generators`: Array of `[a, b]` integer pairs in `Z[sqrt(2)]`
- `tick3Anchored`: `1` (anchored `<= 3` hops before `#@(0,0)` / `$` / `=`)
- `sourceRef`: Citation ID from `sources`

### C. `RESEARCH_LINK` (Hardware / DSP / Number-Theory Literature Drop)
- `topicId`, `claimSummary`, `dqfBrickTargets` (`["dqf.s20_damper", ...]`), `sourceRef`

## 3. CLI Verification

```powershell
python tools/validate_harvest.py --self-test
python tools/validate_harvest.py path/to/harvest_drop.md
```
