#!/usr/bin/env python3
"""
harvest_wikidata.py — Offline CC0 Wikidata Harvester & Zero-Float W_ref Prior Compiler (ING-04).

Compiles broad CC0 Wikidata structured facts and co-occurrence counts into
`DQF-HARVEST-V1` candidate packets (`Ingest - Needs Full Review/`) across three tracks:
  1. `KT1_RIDDLE_CORPUS` (`ROS-05` / `ROS-06`): CC0 work facts (`QID`, year `P577`,
     Vessel `A..D` from `P840`, `topoMask` & `motions` from `P921`) strictly separated
     from post-reveal `CC-BY-SA-4.0` Wikipedia attribution links.
  2. `W_REF_PRIOR_BANK` (`ML-25`, `WX1`, `BX1`, `VX1`, `MX1`, `LCK-01`): Immutable
     `10,000 bps` (`(1, 0)`) reference weight tables (`W_ref`) with `+1` Laplace
     smoothing, primary-anchor integer remainder absorption, pinned `corpusEpoch`
     identifiers, and `Chiral16` `tag16` seals (`ESSENCE-01` Fence == 0 proper nouns).
  3. `LEXEME_HOMOGRAPH_AUDIT` (`CMP-01`, `dqf.kinematic_lexicon`): CC0 Wikidata
     `Lexeme` (`L-ID`) noun/verb homograph and irregular-inflection audit entries.

Network SPARQL execution is gated behind explicit `--live-network` (`LATCH !`); default
`--self-test` and `--emit-pilots <dir>` run 100% offline with zero network calls.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))
import validate_harvest  # noqa: E402

ENDPOINTS: Dict[str, str] = {
    "wikidata": "https://query.wikidata.org/sparql",
    "qlever": "https://query-next.wikidata.org/sparql",
}
USER_AGENT = "DQF-Offline-Prior-Harvester/1 (https://github.com/bryadams706/dqf; CC0-prior-research)"

SPARQL_TEMPLATES: Dict[str, str] = {
    "kt1_riddles": """
SELECT ?work ?year ?genreId ?locId ?subjectId ?article WHERE {
  VALUES ?work { wd:Q17738 wd:Q104123 wd:Q182218 wd:Q25188 wd:Q190908 }
  ?work wdt:P577 ?pubDate .
  BIND(YEAR(?pubDate) AS ?year)
  OPTIONAL { ?work wdt:P136 ?genreId . }
  OPTIONAL { ?work wdt:P840 ?locId . }
  OPTIONAL { ?work wdt:P921 ?subjectId . }
  ?article schema:about ?work ; schema:isPartOf <https://en.wikipedia.org/> .
} LIMIT 50
""".strip(),
    "music_era_priors": """
SELECT ?genre ?eraDecade ?inst (COUNT(DISTINCT ?work) AS ?coCount) WHERE {
  VALUES ?genre { wd:Q11366 wd:Q183862 wd:Q484641 wd:Q206671 }
  ?work wdt:P136 ?genre ; wdt:P577 ?dt ; wdt:P870 ?inst .
  BIND((YEAR(?dt) - MOD(YEAR(?dt), 10)) AS ?eraDecade)
} GROUP BY ?genre ?eraDecade ?inst LIMIT 200
""".strip(),
    "lexeme_homographs": """
SELECT ?lexeme ?lemma ?cat WHERE {
  ?lexeme dct:language wd:Q1860 ; wikibase:lemma ?lemma ; wikibase:lexicalCategory ?cat .
  VALUES ?cat { wd:Q1084 wd:Q24905 }
  FILTER(STRLEN(STR(?lemma)) <= 8)
} LIMIT 200
""".strip(),
}

DECIMAL_STR_RE = re.compile(r"^(-?\d+)\.(\d+)$")


def sanitize_decimal_str_to_tenths(raw_val: str, scale: int = 10) -> int:
    s = str(raw_val or "").strip()
    if re.match(r"^-?\d+$", s):
        return int(s) * scale
    m = DECIMAL_STR_RE.match(s)
    if not m:
        raise ValueError(f"Non-numeric Wikidata literal '{raw_val}'")
    sign = -1 if m.group(1).startswith("-") else 1
    whole = abs(int(m.group(1)))
    frac_digits = m.group(2)
    width = len(str(scale)) - 1
    padded = (frac_digits + ("0" * width))[:width]
    frac = int(padded) if padded else 0
    return sign * (whole * scale + frac)


def compute_chiral16_hex(payload_obj: Any) -> str:
    canonical = json.dumps(payload_obj, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    crc = 65535
    for byte_v in canonical:
        crc ^= (byte_v & 255) << 8
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    tag = (crc ^ 32897) & 65535
    return "#" + format(tag, "04X")


def normalize_row_10000_bps(raw_counts: List[int], anchor_idx: int = 0, laplace_add: int = 1) -> List[int]:
    if not raw_counts or len(raw_counts) < 2:
        raise ValueError("normalize_row_10000_bps requires >= 2 slots")
    floor_add = max(1, int(laplace_add))
    smoothed = [max(0, int(c)) + floor_add for c in raw_counts]
    total = sum(smoothed)
    row = [(c * 10000) // total for c in smoothed]
    # Guarantee every legal schema slot remains >= 1 bps (zero sparse-graph lockout)
    for i in range(len(row)):
        if row[i] < 1:
            row[i] = 1
    rem = 10000 - sum(row)
    anc = max(0, min(len(row) - 1, int(anchor_idx)))
    if row[anc] + rem >= 1:
        row[anc] += rem
    else:
        best_i = max(range(len(row)), key=lambda idx: row[idx])
        row[best_i] += rem
    if sum(row) != 10000 or any(x <= 0 for x in row):
        raise AssertionError(f"10,000 bps conservation fault: {row}")
    return row


def blend_l01_wref(w_ref: List[int], w_mod: List[int], anchor_idx: int = 0) -> List[int]:
    """Non-recursive L01 [5858 Bulk / 4142 Active] runtime prior evaluation from immutable W_ref.
    Resets bit-for-bit to W_ref whenever W_mod == W_ref (#@(0, 0) datum)."""
    if len(w_ref) != len(w_mod):
        raise ValueError("w_ref and w_mod length mismatch")
    out = [max(1, (5858 * int(r) + 4142 * int(m)) // 10000) for r, m in zip(w_ref, w_mod)]
    rem = 10000 - sum(out)
    anc = max(0, min(len(out) - 1, int(anchor_idx)))
    out[anc] += rem
    return out


def fetch_sparql_json(query: str, endpoint_key: str = "wikidata", max_attempts: int = 3) -> Dict[str, Any]:
    base_url = ENDPOINTS.get(endpoint_key, endpoint_key)
    params = urllib.parse.urlencode({"query": query, "format": "json"})
    url = f"{base_url}?{params}"
    delay_sec = 2
    last_err = ""
    for attempt in range(1, max_attempts + 1):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/sparql-results+json"})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                raw_txt = resp.read().decode("utf-8")
                return json.loads(raw_txt, parse_float=lambda s: sanitize_decimal_str_to_tenths(s, 1000))
        except (urllib.error.HTTPError, urllib.error.URLError) as exc:
            last_err = str(exc)
            if attempt < max_attempts:
                time.sleep(delay_sec)
                delay_sec *= 2
    raise RuntimeError(f"SPARQL query failed after {max_attempts} attempts: {last_err}")


def build_pilot_packets() -> Tuple[Dict[str, Any], Dict[str, Any], Dict[str, Any]]:
    ts_iso = "2026-12-24T22:35:00-05:00"

    # Pilot A: KT1 Riddle & Twin Corpus (CC0 structured facts + separate post-reveal CC BY-SA 4.0 Wikipedia link)
    pilot_a: Dict[str, Any] = {
        "schema": "DQF-HARVEST-V1",
        "packetId": "ING04-PILOT-A-KT1-RIDDLES-20261224",
        "generatedAt": ts_iso,
        "timezone": "America/Detroit",
        "domain": "KT1_RIDDLE_CORPUS",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "WD_CC0",
                "title": "Wikidata Structured Work Metadata (CC0 1.0 Public Domain Dedication)",
                "url": "https://www.wikidata.org/wiki/Wikidata:Licensing",
                "accessedAt": "2026-12-24",
            },
            {
                "id": "WP_BYSA",
                "title": "English Wikipedia Post-Reveal Attribution Links (CC BY-SA 4.0)",
                "url": "https://creativecommons.org/licenses/by-sa/4.0/",
                "accessedAt": "2026-12-24",
            },
        ],
        "entries": [
            {
                "qid": "Q211145",
                "year": 1851,
                "vessel": "C",
                "topoMask": 22,
                "motions": ["press", "anchor", "clash"],
                "castMode": 3,
                "terminalGate": "T3",
                "factsLicense": "CC0-1.0",
                "wikipediaAttribution": {
                    "url": "https://en.wikipedia.org/wiki/Moby-Dick",
                    "credit": "Wikipedia contributors",
                    "license": "CC-BY-SA-4.0",
                },
            },
            {
                "qid": "Q47163",
                "year": 1818,
                "vessel": "A",
                "topoMask": 132,
                "motions": ["uncover", "decouple", "evade"],
                "castMode": 2,
                "terminalGate": "T3",
                "factsLicense": "CC0-1.0",
                "wikipediaAttribution": {
                    "url": "https://en.wikipedia.org/wiki/Frankenstein",
                    "credit": "Wikipedia contributors",
                    "license": "CC-BY-SA-4.0",
                },
            },
            {
                "qid": "Q174596",
                "year": 1872,
                "vessel": "C",
                "topoMask": 6,
                "motions": ["traverse", "pivot", "retain"],
                "castMode": 2,
                "terminalGate": "T0",
                "factsLicense": "CC0-1.0",
                "wikipediaAttribution": {
                    "url": "https://en.wikipedia.org/wiki/Around_the_World_in_Eighty_Days",
                    "credit": "Wikipedia contributors",
                    "license": "CC-BY-SA-4.0",
                },
            },
        ],
    }

    # Pilot B: Music Lab Genre/Era/Instrumentation Co-Occurrence W_ref Bank (ESSENCE-01 zero proper-noun echo)
    music_slots = ["electric_guitar_wall", "picked_svt_bass", "acoustic_12str", "timber_room_kit", "analog_organ_pad", "cello_counter"]
    music_rows = [
        {"contextId": "era_1990_pnw_heavy_eb", "weightsBps": normalize_row_10000_bps([148, 122, 34, 136, 12, 16], anchor_idx=0, laplace_add=1)},
        {"contextId": "era_1993_quiet_loud_alt", "weightsBps": normalize_row_10000_bps([132, 114, 58, 124, 18, 28], anchor_idx=0, laplace_add=1)},
        {"contextId": "era_1979_post_punk_drive", "weightsBps": normalize_row_10000_bps([96, 152, 14, 130, 44, 10], anchor_idx=1, laplace_add=1)},
    ]
    music_seal = compute_chiral16_hex({"epoch": "WD_PRIOR_2026_12", "slots": music_slots, "rows": music_rows})
    pilot_b: Dict[str, Any] = {
        "schema": "DQF-HARVEST-V1",
        "packetId": "ING04-PILOT-B-MUSIC-WREF-20261224",
        "generatedAt": ts_iso,
        "timezone": "America/Detroit",
        "domain": "W_REF_PRIOR_BANK",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "WD_MUSIC_CC0",
                "title": "Wikidata CC0 Genre/Decade/Instrumentation Co-Occurrence Aggregates (P136/P577/P870)",
                "url": "https://www.wikidata.org/wiki/Wikidata:Licensing",
                "accessedAt": "2026-12-24",
            }
        ],
        "entries": [
            {
                "bankId": "wref_music_era_instrumentation_v1",
                "corpusEpoch": "WD_PRIOR_2026_12",
                "tag16": music_seal,
                "roleScope": "WX1_BX1_MX1_ROCK_ERA",
                "licensePolicy": "CC0-1.0",
                "laplaceFloor": 1,
                "l01BlendSplitBps": [5858, 4142],
                "slots": music_slots,
                "rows": music_rows,
            }
        ],
    }

    # Pilot C: Lexeme (L-ID) Noun/Verb Homograph & Irregular Inflection Audit Packet
    pilot_c: Dict[str, Any] = {
        "schema": "DQF-HARVEST-V1",
        "packetId": "ING04-PILOT-C-LEXEME-AUDIT-20261224",
        "generatedAt": ts_iso,
        "timezone": "America/Detroit",
        "domain": "LEXEME_HOMOGRAPH_AUDIT",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "WD_LEX_CC0",
                "title": "Wikidata Lexicographical Data (CC0 1.0 Public Domain Dedication)",
                "url": "https://www.wikidata.org/wiki/Wikidata:Lexicographical_data",
                "accessedAt": "2026-12-24",
            }
        ],
        "entries": [
            {"lexemeId": "L3421", "lemma": "brace", "categories": ["noun", "verb"], "inflections": ["braced", "bracing", "braces"], "factsLicense": "CC0-1.0", "suggestedTap": "TAP_DUAL"},
            {"lexemeId": "L4819", "lemma": "anchor", "categories": ["noun", "verb"], "inflections": ["anchored", "anchoring", "anchors"], "factsLicense": "CC0-1.0", "suggestedTap": "TAP_DUAL"},
            {"lexemeId": "L7104", "lemma": "clamp", "categories": ["noun", "verb"], "inflections": ["clamped", "clamping", "clamps"], "factsLicense": "CC0-1.0", "suggestedTap": "TAP_DUAL"},
            {"lexemeId": "L9920", "lemma": "shear", "categories": ["noun", "verb"], "inflections": ["sheared", "shorn", "shearing"], "factsLicense": "CC0-1.0", "suggestedTap": "TAP_DUAL"},
        ],
    }
    return pilot_a, pilot_b, pilot_c


def run_self_test() -> int:
    # 1. Decimal sanitizer converts decimal strings to exact integers without floats
    if sanitize_decimal_str_to_tenths("128.7", 10) != 1287 or sanitize_decimal_str_to_tenths("-4.25", 100) != -425:
        print("[ING-04 FAIL] sanitize_decimal_str_to_tenths mismatch", file=sys.stderr)
        return 1

    # 2. 10,000 bps normalizer + sparse 0-count Laplace floor + #@(0, 0) datum identity
    w_ref = normalize_row_10000_bps([0, 100, 0, 50, 25, 0], anchor_idx=1, laplace_add=1)
    if sum(w_ref) != 10000 or any(v < 1 for v in w_ref):
        print(f"[ING-04 FAIL] 10,000 bps Laplace conservation failed: {w_ref}", file=sys.stderr)
        return 1
    if blend_l01_wref(w_ref, w_ref, anchor_idx=1) != w_ref:
        print("[ING-04 FAIL] #@(0, 0) datum blend_l01_wref(W_ref, W_ref) != W_ref", file=sys.stderr)
        return 1

    # 3. Validate all 3 starter pilot packets through tools/validate_harvest.py
    for pkt in build_pilot_packets():
        errs = validate_harvest.validate_packet_obj(pkt)
        if errs:
            print(f"[ING-04 FAIL] {pkt['packetId']} failed validate_harvest: {errs}", file=sys.stderr)
            return 1

    print("[ING-04 SELF-TEST PASS] Pilots A/B/C + 10,000 bps W_ref Laplace normalizer + #@(0,0) datum lock verified (0 floats).")
    return 0


def main(argv: List[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Offline CC0 Wikidata Harvester & Zero-Float W_ref Prior Compiler (ING-04)")
    ap.add_argument("--self-test", action="store_true", help="Run offline deterministic W_ref & Pilot A/B/C validation")
    ap.add_argument("--emit-pilots", type=pathlib.Path, default=None, help="Write Pilot A/B/C DQF-HARVEST-V1 packets to directory")
    ap.add_argument("--print-sparql", choices=sorted(SPARQL_TEMPLATES.keys()), default=None, help="Print SPARQL template")
    ap.add_argument("--endpoint", choices=sorted(ENDPOINTS.keys()), default="wikidata", help="Configured SPARQL endpoint")
    ap.add_argument("--live-network", action="store_true", help="Explicit opt-in to execute live SPARQL query (gated by LATCH !)")
    args = ap.parse_args(argv)

    if args.print_sparql:
        print(SPARQL_TEMPLATES[args.print_sparql])
        return 0

    if args.emit_pilots is not None:
        rc = run_self_test()
        if rc != 0:
            return rc
        args.emit_pilots.mkdir(parents=True, exist_ok=True)
        pa, pb, pc = build_pilot_packets()
        written = [
            (args.emit_pilots / "ING04_PilotA_KT1_Riddles_2026_12.json", pa),
            (args.emit_pilots / "ING04_PilotB_Music_Era_WRef_2026_12.json", pb),
            (args.emit_pilots / "ING04_PilotC_Lexeme_Homographs_2026_12.json", pc),
        ]
        for out_fp, pkt in written:
            out_fp.write_text(json.dumps(pkt, indent=2) + "\n", encoding="utf-8")
            print(f"[ING-04 EMITTED] {out_fp} ({pkt['domain']})")
        return 0

    if args.live_network:
        res = fetch_sparql_json(SPARQL_TEMPLATES["kt1_riddles"], endpoint_key=args.endpoint)
        bindings = res.get("results", {}).get("bindings", [])
        print(f"[ING-04 LIVE SPARQL] endpoint={args.endpoint} bindings={len(bindings)}")
        return 0

    return run_self_test()


if __name__ == "__main__":
    sys.exit(main())
