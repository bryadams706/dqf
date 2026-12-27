#!/usr/bin/env python3
"""
validate_harvest.py — Deterministic Zero-Float Validator for DQF-HARVEST-V1 Packets (ING-02).

Enforces schema lock, Rule-9 `CANDIDATE_SUGGESTION_VET_BEFORE_MERGE` policy banner,
source citations, ISO-8601 timestamps, and 100% pure-integer numeric trees (`0` floats)
across `MUSIC_GENRE_ERA`, `KINEMATICS_SYSTEM`, and `RESEARCH_LINK` drop packets.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys
from typing import Any, Dict, List

ALLOWED_DOMAINS = {
    "MUSIC_GENRE_ERA",
    "MUSIC_MACRO_FORM",
    "MUSIC_STYLE_RIG",
    "KINEMATICS_SYSTEM",
    "RESEARCH_LINK",
    "KT1_RIDDLE_CORPUS",
    "W_REF_PRIOR_BANK",
    "LEXEME_HOMOGRAPH_AUDIT",
}
FORBIDDEN_ECHO_KEYS = {
    "notes",
    "lyrics",
    "melody",
    "composer",
    "artist",
    "track",
    "trackTitle",
    "songTitle",
    "album",
    "representativeTracks",
    "rawPcm",
    "midiEvents",
}
FENCED_JSON_RE = re.compile(r"```(?:json)?\s*(\{[\s\S]*?\})\s*```")


def assert_zero_echo_fence(node: Any, path_lbl: str, dom: str, errors: List[str]) -> None:
    """Enforces ESSENCE-01 (2,-1)\\ surface-skin Exclusion Fence recursively across all domains."""
    if isinstance(node, list):
        for idx, item in enumerate(node):
            assert_zero_echo_fence(item, f"{path_lbl}[{idx}]", dom, errors)
    elif isinstance(node, dict):
        for k, v in node.items():
            if k in FORBIDDEN_ECHO_KEYS:
                errors.append(f"{dom} {path_lbl} violates ESSENCE-01 Exclusion Fence ('{k}' forbidden)")
            else:
                assert_zero_echo_fence(v, f"{path_lbl}.{k}", dom, errors)


def assert_pure_int_tree(node: Any, path_lbl: str, errors: List[str]) -> None:
    if isinstance(node, float):
        errors.append(f"Forbidden float value at {path_lbl}: {node}")
        return
    if isinstance(node, list):
        for idx, item in enumerate(node):
            assert_pure_int_tree(item, f"{path_lbl}[{idx}]", errors)
    elif isinstance(node, dict):
        for k, v in node.items():
            assert_pure_int_tree(v, f"{path_lbl}.{k}", errors)


def parse_float_reject_hook(num_str: str) -> Any:
    raise ValueError(f"Decimal float literal '{num_str}' is forbidden in DQF-HARVEST-V1 (use integer tenths or bps).")


def load_harvest_packet(raw_text: str) -> Dict[str, Any]:
    s = raw_text.strip()
    if not s.startswith("{"):
        m = FENCED_JSON_RE.search(s)
        if not m:
            raise ValueError("No JSON object or fenced ```json block found in harvest packet.")
        s = m.group(1)
    obj = json.loads(s, parse_float=parse_float_reject_hook)
    if not isinstance(obj, dict):
        raise ValueError("Root of DQF-HARVEST-V1 packet must be a JSON object.")
    return obj


def validate_packet_obj(pkt: Dict[str, Any]) -> List[str]:
    errs: List[str] = []
    assert_pure_int_tree(pkt, "root", errs)
    if pkt.get("schema") != "DQF-HARVEST-V1":
        errs.append("schema must equal 'DQF-HARVEST-V1'")
    if pkt.get("rule9Policy") != "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE":
        errs.append("rule9Policy must equal 'CANDIDATE_SUGGESTION_VET_BEFORE_MERGE' (AGENTS Rule 9)")
    if not isinstance(pkt.get("packetId"), str) or len(str(pkt.get("packetId")).strip()) < 5:
        errs.append("packetId must be a non-empty identifier string")
    if not isinstance(pkt.get("generatedAt"), str) or "T" not in str(pkt.get("generatedAt")):
        errs.append("generatedAt must be an ISO-8601 timestamp string")
    dom = str(pkt.get("domain") or "")
    if dom not in ALLOWED_DOMAINS:
        errs.append(f"domain '{dom}' not in {sorted(ALLOWED_DOMAINS)}")

    sources = pkt.get("sources")
    if not isinstance(sources, list) or len(sources) == 0:
        errs.append("sources must be a non-empty list of cited references")
    else:
        for idx, src in enumerate(sources):
            if not isinstance(src, dict) or not src.get("id") or not src.get("url"):
                errs.append(f"sources[{idx}] missing required 'id' or 'url'")

    entries = pkt.get("entries")
    if not isinstance(entries, list) or len(entries) == 0:
        errs.append("entries must be a non-empty list")
    else:
        for idx, ent in enumerate(entries):
            if not isinstance(ent, dict):
                errs.append(f"entries[{idx}] must be an object")
                continue
            assert_zero_echo_fence(ent, f"entries[{idx}]", dom, errs)
            if dom in ("MUSIC_GENRE_ERA", "MUSIC_MACRO_FORM"):
                for req_k in ("genreId", "displayName", "tempoBpm", "harmonicProfile", "instrumentationAndTone"):
                    if req_k not in ent:
                        errs.append(f"{dom} entries[{idx}] missing '{req_k}'")
                tb = ent.get("tempoBpm")
                if isinstance(tb, int) and not isinstance(tb, bool):
                    if tb <= 0 or tb > 800:
                        errs.append(f"{dom} entries[{idx}].tempoBpm scalar must sit in 1..800")
                elif isinstance(tb, dict):
                    for tk in ("min", "nominal", "max"):
                        tv = tb.get(tk)
                        if not isinstance(tv, int) or isinstance(tv, bool) or tv <= 0 or tv > 800:
                            errs.append(f"{dom} entries[{idx}].tempoBpm.{tk} must be an integer in 1..800")
                elif tb is not None:
                    errs.append(f"{dom} entries[{idx}].tempoBpm must be an integer BPM or {{min, nominal, max}} dict")
            elif dom == "MUSIC_STYLE_RIG":
                for req_k in (
                    "id",
                    "sx1Code16",
                    "sx1Hex",
                    "genreId",
                    "tonicHz",
                    "bpm",
                    "timeSig",
                    "macroForm",
                    "progSeed",
                    "genre29",
                    "dist13",
                    "fx12",
                    "cym12",
                    "grav16",
                    "prod12",
                    "arr12",
                    "base12",
                    "pocketMask8",
                ):
                    if req_k not in ent:
                        errs.append(f"MUSIC_STYLE_RIG entries[{idx}] missing '{req_k}'")
                if "notes" in ent or "lyrics" in ent:
                    errs.append(f"MUSIC_STYLE_RIG entries[{idx}] violates Exclusion Fence (melody/lyric retention forbidden)")
            elif dom == "KINEMATICS_SYSTEM":
                for req_k in ("systemId", "discipline", "nounVerbChain", "z2Generators", "tick3Anchored"):
                    if req_k not in ent:
                        errs.append(f"KINEMATICS_SYSTEM entries[{idx}] missing '{req_k}'")
            elif dom == "RESEARCH_LINK":
                for req_k in ("topicId", "claimSummary", "dqfBrickTargets", "sourceRef"):
                    if req_k not in ent:
                        errs.append(f"RESEARCH_LINK entries[{idx}] missing '{req_k}'")
            elif dom == "KT1_RIDDLE_CORPUS":
                for req_k in ("qid", "year", "vessel", "topoMask", "motions", "factsLicense", "wikipediaAttribution"):
                    if req_k not in ent:
                        errs.append(f"KT1_RIDDLE_CORPUS entries[{idx}] missing '{req_k}'")
                if ent.get("factsLicense") != "CC0-1.0":
                    errs.append(f"KT1_RIDDLE_CORPUS entries[{idx}].factsLicense must be 'CC0-1.0'")
                if ent.get("vessel") not in ("A", "B", "C", "D"):
                    errs.append(f"KT1_RIDDLE_CORPUS entries[{idx}].vessel must be in A..D")
                wa = ent.get("wikipediaAttribution")
                if not isinstance(wa, dict) or wa.get("license") != "CC-BY-SA-4.0" or not wa.get("url"):
                    errs.append(f"KT1_RIDDLE_CORPUS entries[{idx}].wikipediaAttribution requires url and CC-BY-SA-4.0 tag")
            elif dom == "W_REF_PRIOR_BANK":
                for req_k in ("bankId", "corpusEpoch", "tag16", "roleScope", "licensePolicy", "laplaceFloor", "slots", "rows"):
                    if req_k not in ent:
                        errs.append(f"W_REF_PRIOR_BANK entries[{idx}] missing '{req_k}'")
                lic = str(ent.get("licensePolicy") or "")
                if "BY-SA" in lic.upper() or lic not in ("CC0-1.0", "PUBLIC_DOMAIN", "CC-BY-4.0"):
                    errs.append(f"W_REF_PRIOR_BANK entries[{idx}].licensePolicy '{lic}' rejected (CC BY-SA ShareAlike forbidden in W_ref)")
                for leak_k in ("notes", "lyrics", "composer", "trackTitle", "melody"):
                    if leak_k in ent:
                        errs.append(f"W_REF_PRIOR_BANK entries[{idx}] violates ESSENCE-01 Exclusion Fence ('{leak_k}')")
                slots = ent.get("slots")
                rows = ent.get("rows")
                if not isinstance(slots, list) or len(slots) < 2:
                    errs.append(f"W_REF_PRIOR_BANK entries[{idx}].slots must list >= 2 slot IDs")
                elif not isinstance(rows, list) or len(rows) == 0:
                    errs.append(f"W_REF_PRIOR_BANK entries[{idx}].rows must be non-empty")
                else:
                    for r_idx, row in enumerate(rows):
                        wb = row.get("weightsBps") if isinstance(row, dict) else None
                        if not isinstance(wb, list) or len(wb) != len(slots):
                            errs.append(f"W_REF_PRIOR_BANK entries[{idx}].rows[{r_idx}].weightsBps length mismatch")
                        elif any((not isinstance(x, int) or isinstance(x, bool) or x <= 0) for x in wb):
                            errs.append(f"W_REF_PRIOR_BANK entries[{idx}].rows[{r_idx}] contains <= 0 bps lockout slot")
                        elif sum(wb) != 10000:
                            errs.append(f"W_REF_PRIOR_BANK entries[{idx}].rows[{r_idx}] sum={sum(wb)} != 10000 bps")
            elif dom == "LEXEME_HOMOGRAPH_AUDIT":
                for req_k in ("lexemeId", "lemma", "categories", "inflections", "factsLicense", "suggestedTap"):
                    if req_k not in ent:
                        errs.append(f"LEXEME_HOMOGRAPH_AUDIT entries[{idx}] missing '{req_k}'")
                if ent.get("factsLicense") != "CC0-1.0":
                    errs.append(f"LEXEME_HOMOGRAPH_AUDIT entries[{idx}].factsLicense must be 'CC0-1.0'")
    return errs


def build_pilot_packets() -> List[Dict[str, Any]]:
    return [
        {
            "schema": "DQF-HARVEST-V1",
            "packetId": "HRV-MUSIC-20261221-01",
            "generatedAt": "2026-12-21T18:30:00-05:00",
            "timezone": "America/Detroit",
            "domain": "MUSIC_GENRE_ERA",
            "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
            "sources": [
                {
                    "id": "S1",
                    "title": "Manchester Post-Punk Studio Production Notes",
                    "url": "https://soundonsound.com/",
                    "accessedAt": "2026-12-21",
                }
            ],
            "entries": [
                {
                    "genreId": "post_punk_manchester_1979",
                    "displayName": "Late-70s Manchester Post-Punk",
                    "eraYears": [1978, 1982],
                    "tempoBpm": {"min": 116, "nominal": 134, "max": 162, "meterPulses": 8, "swingBps": 5000},
                    "harmonicProfile": {
                        "tonicHzTenths": [1100, 1468, 1648],
                        "preferredMode": "natural_minor_dorian",
                        "jiScaleRatios": [[1, 1], [9, 8], [6, 5], [4, 3], [3, 2], [8, 5], [9, 5]],
                        "progressions": [
                            {
                                "name": "Motorik Drone Pedal",
                                "chords": ["i", "VII", "VI", "VII"],
                                "l02Seeds": [[1, 0], [9, 5], [8, 5], [9, 5]],
                            }
                        ],
                    },
                    "instrumentationAndTone": {
                        "leadGuitar": {"pickupMode": 2, "waveMode": "chorus", "distTopology": 1, "driveIdx": 3},
                        "bass": {"waveMode": "bass_svt", "playStyle": "16th_root_octave_pick", "h2h3GrowlTiltBps": 7800},
                        "drums": {"kickHz": 56, "snareWireBps": 6800, "cymbalAlloy": 0},
                        "fxBus": {"roomWetBps": 1800, "delaySubdiv": "dotted_8th", "limiterMode": 2},
                    },
                    "songFormTrait": {"preferredArchetype": "anthem_quiet_loud_7", "introStemMask4": 5, "chorusStemMask4": 15},
                    "specimenTelemetry": {"specimenCount": 4, "eraDecade": 1970, "sourceRef": "S1"},
                }
            ],
        },
        {
            "schema": "DQF-HARVEST-V1",
            "packetId": "HRV-KIN-20261221-01",
            "generatedAt": "2026-12-21T18:30:00-05:00",
            "timezone": "America/Detroit",
            "domain": "KINEMATICS_SYSTEM",
            "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
            "sources": [
                {
                    "id": "S1",
                    "title": "DQF Rosetta Canonical 15-Operator Specification",
                    "url": "https://bryadams706.github.io/dqf/",
                    "accessedAt": "2026-12-21",
                }
            ],
            "entries": [
                {
                    "systemId": "watt_centrifugal_governor",
                    "discipline": "mech",
                    "nounVerbChain": ["^", "|", "-"],
                    "z2Generators": [[6, 4], [12, 8], [-7, 5]],
                    "tick3Anchored": 1,
                    "sourceRef": "S1",
                }
            ],
        },
    ]


def run_self_test() -> int:
    for pkt in build_pilot_packets():
        raw = json.dumps(pkt, indent=2)
        loaded = load_harvest_packet(raw)
        errs = validate_packet_obj(loaded)
        if errs:
            print(f"[HARVEST SELF-TEST FAIL] {pkt['packetId']}: {errs}", file=sys.stderr)
            return 1
    # Confirm decimal float rejection works
    bad_raw = '{"schema":"DQF-HARVEST-V1","swing":' + "0" + "." + "5}"
    rejected = False
    try:
        load_harvest_packet(bad_raw)
    except ValueError:
        rejected = True
    if not rejected:
        print("[HARVEST SELF-TEST FAIL] Float value was not rejected!", file=sys.stderr)
        return 1
    # Confirm ESSENCE-01 Exclusion Fence blocks lyrics, notes, and artist/track echo on MUSIC_GENRE_ERA
    leaked_pkt = json.loads(json.dumps(build_pilot_packets()[0]))
    leaked_pkt["entries"][0]["lyrics"] = "Echoed chorus line"
    leaked_pkt["entries"][0]["notes"] = [60, 63, 67]
    leaked_pkt["entries"][0]["representativeTracks"] = [{"artist": "Echo", "track": "Leak"}]
    fence_errs = validate_packet_obj(leaked_pkt)
    if len(fence_errs) < 3:
        print(f"[HARVEST SELF-TEST FAIL] Exclusion Fence missed MUSIC_GENRE_ERA leaks: {fence_errs}", file=sys.stderr)
        return 1
    print("[HARVEST SELF-TEST PASS] MUSIC_GENRE_ERA + KINEMATICS_SYSTEM + Universal ESSENCE-01 Fence verified (0 floats).")
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate DQF-HARVEST-V1 Markdown/JSON packets (ING-02).")
    parser.add_argument("files", nargs="*", help="Path(s) to .json or .md harvest packets")
    parser.add_argument("--self-test", action="store_true", help="Run built-in pilot packet & float-rejection self-test")
    args = parser.parse_args(argv)

    if args.self_test or not args.files:
        return run_self_test()

    rc = 0
    for fp_str in args.files:
        fp = pathlib.Path(fp_str)
        try:
            pkt = load_harvest_packet(fp.read_text(encoding="utf-8"))
            errs = validate_packet_obj(pkt)
            if errs:
                rc = 1
                print(f"[HARVEST FAIL] {fp}: {'; '.join(errs)}", file=sys.stderr)
            else:
                print(f"[HARVEST PASS] {fp} ({pkt['domain']}, {len(pkt['entries'])} entries, 0 floats)")
        except Exception as exc:
            rc = 1
            print(f"[HARVEST ERROR] {fp}: {exc}", file=sys.stderr)
    return rc


if __name__ == "__main__":
    sys.exit(main())
