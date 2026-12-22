#!/usr/bin/env python3
"""
harvest_music_atlas.py — Offline Zero-Float Exclusion-Fence Music Style Harvester (CLI).

Peels folders or files of Standard MIDI (.mid/.midi), Roman/Named Chord Sheets,
and 6-Line ASCII Guitar Tabs (.txt/.tab/.crd/.md) through the live
`dqf.style_harvester` SISO brick (`src/music_style_harvester.js`) into
Chiral16-sealed `DQF-STYLE-ATLAS-V1` & `DQF-HARVEST-V1` (`MUSIC_STYLE_RIG`)
JSON packs with zero melody, lyric, or proper-noun retention.

Usage:
  python tools/harvest_music_atlas.py --self-test
  python tools/harvest_music_atlas.py --dump-inverse-l02
  python tools/harvest_music_atlas.py path/to/corpus_dir --out scratch/custom_style_pack.json

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import base64
import datetime
import json
import pathlib
import re
import subprocess
import sys
from typing import Any, Dict, List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(REPO_ROOT / "tools") not in sys.path:
    sys.path.insert(0, str(REPO_ROOT / "tools"))

import validate_harvest  # noqa: E402

MIDI_EXTS = {".mid", ".midi"}
TEXT_EXTS = {".txt", ".tab", ".crd", ".cho", ".md"}


def collect_source_files(inputs: List[pathlib.Path]) -> List[pathlib.Path]:
    found: List[pathlib.Path] = []
    for p in inputs:
        if p.is_file():
            if p.suffix.lower() in MIDI_EXTS or p.suffix.lower() in TEXT_EXTS:
                found.append(p)
        elif p.is_dir():
            for child in sorted(p.rglob("*")):
                if child.is_file() and (child.suffix.lower() in MIDI_EXTS or child.suffix.lower() in TEXT_EXTS):
                    found.append(child)
    return found


def run_node_harvester(payload: Dict[str, Any]) -> Dict[str, Any]:
    js_runner = (
        "const fs = require('fs');"
        "require('./src/siso_bus.js');"
        "['host_bridge','z2_alu','prng_weyl','zint_wasm','nafrho','l02_tape','pll_stencil',"
        "'lz62_bundle','kinematic_lexicon','bare_prose','domain_skin','wire_ecc',"
        "'music_arrangement','music_generators','music_interest','music_band_field',"
        "'music_lattice','music_style_harvester'].forEach((f) => require('./src/' + f + '.js'));"
        "const H = globalThis.DQF.bricks['dqf.style_harvester'].ops;"
        "const P = globalThis.DQF.bricks['dqf.chord_progression'].ops;"
        "const B = globalThis.DQF.bricks['wire.lz62_bundle'].ops;"
        "const req = JSON.parse(fs.readFileSync(0, 'utf8'));"
        "if (req.mode === 'dump_l02') {"
        "  const sample = [[13,5,8,1],[4,15,13,0],[15,13,7,0],[14,9,12,0],[5,8,4,15,0]].map((seq) => H.mineInverseL02Progression(seq));"
        "  const lib = P.PROGRESSION_LIBRARY_8.map((pr) => ({"
        "    id: pr.id, seed: pr.seed, summary: P.compileChordProgression(pr.seed, 0).summary"
        "  }));"
        "  process.stdout.write(JSON.stringify({ ok: 1, minedSamples: sample, library: lib }));"
        "  process.exit(0);"
        "}"
        "const styles = [];"
        "for (let i = 0; i < req.items.length; i++) {"
        "  const it = req.items[i];"
        "  let rig = null;"
        "  if (it.kind === 'midi_b64') {"
        "    const u8 = new Uint8Array(Buffer.from(it.data, 'base64'));"
        "    rig = H.peelMidiBytes(u8);"
        "  } else {"
        "    rig = H.peelChordOrTabText(it.data);"
        "  }"
        "  rig.id = it.slotId;"
        "  rig.packId = req.packId;"
        "  rig.title = it.slotTitle + ' (' + rig.tonicHz + ' Hz • ' + rig.bpm + ' BPM • ' + rig.timeSig.replace('_', '/') + ')';"
        "  styles.push(rig);"
        "}"
        "const sealedBundle = B.pack({ styles: styles });"
        "const roundTrip = H.importAtlasPackJson({ sealedBundle: sealedBundle });"
        "if (!Array.isArray(roundTrip) || roundTrip.length !== styles.length) throw new Error('LZ62 sealedBundle unpack mismatch');"
        "process.stdout.write(JSON.stringify({ ok: 1, styles: styles, sealedBundle: sealedBundle }));"
    )
    proc = subprocess.run(
        ["node", "-e", js_runner],
        cwd=str(REPO_ROOT),
        input=json.dumps(payload),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Node style harvester failed: {(proc.stderr or proc.stdout).strip()}")
    return json.loads(proc.stdout, parse_float=validate_harvest.parse_float_reject_hook)


def build_harvest_packet(
    styles: List[Dict[str, Any]],
    sealed_bundle: Dict[str, Any],
    pack_id: str,
    packet_id: str,
) -> Dict[str, Any]:
    now_iso = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat()
    pkt: Dict[str, Any] = {
        "schema": "DQF-HARVEST-V1",
        "atlasSchema": "DQF-STYLE-ATLAS-V1",
        "packetId": packet_id,
        "packId": pack_id,
        "generatedAt": now_iso,
        "domain": "MUSIC_STYLE_RIG",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "S1",
                "title": "Exclusion-Fence Zero-Melody Style Rig Peel (dqf.style_harvester)",
                "url": "https://bryadams706.github.io/dqf-labs/web/dqf_music_lab.html",
                "accessedAt": now_iso[:10],
            }
        ],
        "styleCount": len(styles),
        "sealedBundle": sealed_bundle,
        "styles": styles,
        "entries": styles,
    }
    errs = validate_harvest.validate_packet_obj(pkt)
    if errs:
        raise ValueError("MUSIC_STYLE_RIG harvest validation failed: " + "; ".join(errs))
    return pkt


def build_auto_harvest_corpus_24() -> List[Dict[str, str]]:
    """24 zero-echo structural chord/tab + Format-1 MIDI specimens spanning 6 meters, 12 tunings & 14 forms."""
    sheets = [
        ("auto_dropd_quiet_loud", "Drop-D Quiet/Loud Hook", "Drop-D | 118 BPM | 4/4\nVerse: Dm - Bb - Gm - Dm\nChorus: Bb - F - C - Dm\nPM------------\ne|-------0-----------|\nB|-----3---3---------|\nG|---2-------2-------|\nD|-0-----------0-2h3-|\nA|-0-----------------|\nD|-0-----------------|"),
        ("auto_dropc_hybrid_drop", "Drop-C Hybrid Breakdown", "Drop-C | 112 BPM | 4/4\nIntro: Cm - Ab\nVerse: Cm - Ab - Fm - Cm\nChorus: Ab - Eb - Bb - Cm\nBreakdown: C5 - Eb5 - F5 - Ab5\nPM----------------"),
        ("auto_eb_halfstep_slam", "Eb3 Half-Step Arena Slam", "Eb-Standard | 130 BPM | 4/4\nIntro: Ebm - B\nVerse: Ebm - B - Gb - Db\nChorus: B - Gb - Db - Ebm"),
        ("auto_baritone_a2_cliff", "A2 Baritone Pedal Wall", "Baritone-A | 104 BPM | 4/4\nVerse: Am - F - Dm - E\nChorus: F - C - G - Am\nPM----------------"),
        ("auto_bb2_triplet_gallop", "Bb2 Triplet Kick Gallop", "Baritone-Bb | 124 BPM | 4/4\nVerse: Bbm - Gb - Ebm - F\nChorus: Gb - Db - Ab - Bbm\nBreakdown: Bb5 - Db5 - Eb5 - E5\nPM----------------"),
        ("auto_c3_68_ballad_arch", "C3 6/8 Clean-to-Wall Ballad", "Drop-C | 102 BPM | 6/8\nVerse: Cm - Ab - Eb - Bb\nChorus: Ab - Eb - Gm - Cm\ne|-----3-------3-----|\nB|---4---4---4---4---|\nG|-5-------5---------|\nD|-------------------|\nA|-------------------|\nC|-------------------|"),
        ("auto_siamese_add9_wall", "Eb3 Add9 Fuzz Cathedral", "Eb-Standard | 126 BPM | 4/4\nIntro: Ebadd9 - Bb\nVerse: Cm - Abadd9 - Eb - Bb\nChorus: Ab - Eb - Bb - Cm"),
        ("auto_postrock_68_horizon", "E3 6/8 Post-Rock Horizon", "E-Standard | 116 BPM | 6/8\nIntro: Em - Cmaj7\nVerse: Em - C - G - D\nChorus: C - G - D - Em"),
        ("auto_desert_c3_phrygian", "C3 Desert Phrygian Fuzz", "Drop-C | 98 BPM | 4/4\nVerse: C5 - Db5 - C5 - Bb5\nChorus: Fm - Db - Bb - Cm\nPM----------"),
        ("auto_aksak_78_dropd", "D3 7/8 Aksak Groove", "Drop-D | 122 BPM | 7/8\nVerse: Dm - F - G - Bb\nChorus: Bb - C - Gm - Dm\nPM--------"),
        ("auto_prog_54_quintuple", "C#3 5/4 Quintuple Climb", "C#-Standard | 126 BPM | 5/4\nVerse: C#m - A - F#m - G#\nChorus: A - E - B - C#m"),
        ("auto_bronze_34_waltz", "B2 3/4 Heavy Bronze Waltz", "Baritone-B | 134 BPM | 3/4\nVerse: Bm - G - Em - F#\nChorus: G - D - A - Bm"),
        ("auto_math_78_clean_tap", "E3 7/8 Clean Math-Arp", "E-Standard | 136 BPM | 7/8\nVerse: Em9 - Cmaj7 - Am7 - Bm7\nChorus: C - G - Bm - Em\ne|---7p0---5p0---3p0-|\nB|-8-----5-----3-----|\nG|-------------------|\nD|-------------------|\nA|-------------------|\nE|-------------------|"),
        ("auto_duplex_128_poly", "C#3 12/8 Duplex Polyrhythm", "C#-Standard | 136 BPM | 12/8\nVerse: C#m - E - A - G#\nChorus: A - F#m - C#m - B"),
        ("auto_chicago_128_shuffle", "E3 12/8 Septimal Blues Shuffle", "E-Standard | 112 BPM | 12/8\nVerse: E7 - A7 - E7 - B7\nChorus: A7 - E7 - B7 - E7"),
        ("auto_texas_boogie_g3", "G3 Double-Stop Tube Boogie", "G-Standard | 134 BPM | 4/4\nVerse: G7 - C7 - G7 - D7\nChorus: C7 - G7 - D7 - G7"),
        ("auto_minor_blues_68", "D3 6/8 Minor Slow-Burn Blues", "Drop-D | 86 BPM | 6/8\nVerse: Dm7 - Gm7 - Dm7 - A7\nChorus: Bb7 - A7 - Dm7 - A7"),
        ("auto_swamp_slide_d3", "D3 Swamp Slide Drone", "Drop-D | 96 BPM | 4/4\nVerse: D7 - G7 - D7 - C7\nChorus: G7 - F7 - C7 - D7"),
        ("auto_funk_ghost_pocket", "E3 Ghost-Pocket Alt Funk", "E-Standard | 108 BPM | 4/4\nVerse: Em7 - A7 - Cm7 - Bm7\nChorus: C - G - Am - Em"),
        ("auto_indie_octave_chime", "E3 Indie Octave Chime", "E-Standard | 138 BPM | 4/4\nVerse: E - B - C#m - A\nChorus: A - E - B - C#m\ne|-----0-------0-----|\nB|---0---0---0---0---|\nG|-9-------6---------|\nD|-------------------|\nA|-7-------4---------|\nE|-------------------|"),
        ("auto_dorian_aaba_a3", "A3 Dorian 32-Bar Groove", "A-Standard | 116 BPM | 4/4\nVerse: Am7 - D9 - Am7 - Em7\nChorus: Fmaj7 - G6 - Em7 - Am7"),
        ("auto_upbeat_octave_drive", "E3 Up-Tempo Octave Drive", "E-Standard | 156 BPM | 4/4\nVerse: C#m - A - E - B\nChorus: A - E - B - C#m"),
        ("auto_unplugged_eb_travis", "Eb3 Travis-Pick Ballad", "Eb-Standard | 94 BPM | 4/4\nVerse: Ebm - Db - B - Db\nChorus: Gb - Db - B - Ebm\ne|-------2-----------|\nB|---4-------4-------|\nG|-----3-------3-----|\nD|-1-----------1-----|\nA|-------------------|\nE|-------------------|"),
        ("auto_hemiola_68_slam", "C#3 6/8 Hemiola Tease-Slam", "C#-Standard | 138 BPM | 6/8\nIntro: C#m - A\nVerse: C#m - A - E - B\nChorus: A - E - G# - C#m\nPM----------"),
    ]
    return [{"kind": "text", "slotId": sid, "slotTitle": title, "data": body} for sid, title, body in sheets]


def run_self_test() -> int:
    # Build a raw 2-track Format-1 MIDI fixture (Track 0 tempo + 7/8 time sig; Track 1 Running-Status bass + guitar + Ch10 drums)
    f1_midi = bytes(
        [
            77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, 2, 0, 120,
            77, 84, 114, 107, 0, 0, 0, 19,
            0, 255, 81, 3, 7, 161, 32,
            0, 255, 88, 4, 7, 3, 24, 8,
            0, 255, 47, 0,
            77, 84, 114, 107, 0, 0, 0, 27,
            0, 192, 30,
            0, 144, 38, 104,
            0, 62, 96,
            0, 69, 92,
            60, 153, 36, 108,
            60, 144, 38, 0,
            0, 62, 0,
            0, 69, 0,
            0, 255, 47, 0,
        ]
    )
    sample_tab = "\n".join(
        [
            "Artist: Confidential Artist | Song: Unreleased Demo | Drop-C | 112 BPM | 4/4",
            "Verse: Cm - Ab - Fm - Cm",
            "Chorus: Ab - Eb - Bb - Cm",
            "Breakdown: C5 - Eb5 - F5 - Ab5",
            "PM----------------",
            "e|-------0-----------|",
            "B|-----3---3---------|",
            "G|---2-------2-------|",
            "D|-0-----------0-3/5-|",
            "A|-0-----------------|",
            "C|-0-----------------|",
        ]
    )
    res = run_node_harvester(
        {
            "mode": "harvest",
            "packId": "pack_selftest_harvest",
            "items": [
                {"kind": "midi_b64", "slotId": "harvest_style_01", "slotTitle": "Harvested Style 01", "data": base64.b64encode(f1_midi).decode("ascii")},
                {"kind": "text", "slotId": "harvest_style_02", "slotTitle": "Harvested Style 02", "data": sample_tab},
            ],
        }
    )
    pkt = build_harvest_packet(
        styles=res["styles"],
        sealed_bundle=res["sealedBundle"],
        pack_id="pack_selftest_harvest",
        packet_id="HRV-STYLE-SELFTEST-01",
    )
    serialized = json.dumps(pkt)
    if "Confidential" in serialized or "Unreleased" in serialized:
        raise AssertionError("Exclusion Fence failed: metadata leaked into MUSIC_STYLE_RIG output")
    if pkt["styles"][0]["timeSig"] != "7_8" or pkt["styles"][1]["tonicHz"] != 132:
        raise AssertionError("Expected 7_8 Format-1 MIDI peel and 132 Hz Drop-C ASCII-tab peel")
    tag16 = pkt["sealedBundle"].get("tag16")
    print(f"[DQF STYLE HARVESTER SELF-TEST PASS] {pkt['styleCount']} zero-float style rig(s) verified & Chiral16-sealed (tag16={tag16}).")
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Zero-Float Exclusion-Fence Music Style Harvester.")
    parser.add_argument("inputs", nargs="*", type=pathlib.Path, help="Input .mid/.txt/.tab files or directories")
    parser.add_argument("--out", type=pathlib.Path, default=None, help="Output JSON path for DQF-STYLE-ATLAS-V1 / DQF-HARVEST-V1 pack")
    parser.add_argument("--pack-id", type=str, default="pack_custom_harvest", help="Target Style Atlas pack identifier")
    parser.add_argument("--packet-id", type=str, default="", help="Optional DQF-HARVEST-V1 packetId")
    parser.add_argument("--self-test", action="store_true", help="Run built-in Format-1 MIDI + ASCII-tab Exclusion-Fence self-test")
    parser.add_argument("--auto-harvest", action="store_true", help="Harvest built-in 24-archetype zero-echo corpus into a validated Chiral16 pack")
    parser.add_argument("--dump-inverse-l02", action="store_true", help="Dump bounded Inverse-L02 progression index & canonical seeds")
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()
    if args.dump_inverse_l02:
        dumped = run_node_harvester({"mode": "dump_l02"})
        print(json.dumps(dumped, indent=2))
        return 0
    if args.auto_harvest:
        auto_items = build_auto_harvest_corpus_24()
        pack_id = re.sub(r"[^A-Za-z0-9_-]", "_", args.pack_id if args.pack_id != "pack_custom_harvest" else "pack_auto_corpus_24")
        res_auto = run_node_harvester({"mode": "harvest", "packId": pack_id, "items": auto_items})
        today_tag = datetime.date.today().strftime("%Y%m%d")
        pkt_id = args.packet_id.strip() or f"HRV-STYLE-AUTO-{today_tag}-24"
        pkt_auto = build_harvest_packet(res_auto["styles"], res_auto["sealedBundle"], pack_id, pkt_id)
        out_path = args.out or (REPO_ROOT / "docs" / "harvests" / f"HRV_STYLE_{today_tag}_AUTO_CORPUS_24RIGS.json")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(pkt_auto, indent=2) + "\n", encoding="utf-8")
        print(f"[DQF AUTO STYLE HARVEST PASS] {pkt_auto['styleCount']} zero-echo rigs peeled & Chiral16-sealed (tag16={pkt_auto['sealedBundle'].get('tag16')}) -> {out_path}")
        return 0
    if not args.inputs:
        parser.error("Provide one or more input files/directories, or pass --self-test / --auto-harvest / --dump-inverse-l02.")

    files = collect_source_files(args.inputs)
    if not files:
        print("[DQF STYLE HARVESTER] No .mid/.midi/.txt/.tab/.crd/.md files found in input paths.", file=sys.stderr)
        return 1

    items: List[Dict[str, str]] = []
    for idx, fp in enumerate(files, start=1):
        slot_id = f"harvest_rig_{idx:02d}"
        slot_title = f"Harvested Rig {idx:02d}"
        if fp.suffix.lower() in MIDI_EXTS:
            b64 = base64.b64encode(fp.read_bytes()).decode("ascii")
            items.append({"kind": "midi_b64", "slotId": slot_id, "slotTitle": slot_title, "data": b64})
        else:
            raw_txt = fp.read_text(encoding="utf-8", errors="replace")
            items.append({"kind": "text", "slotId": slot_id, "slotTitle": slot_title, "data": raw_txt})

    res = run_node_harvester({"mode": "harvest", "packId": re.sub(r"[^A-Za-z0-9_-]", "_", args.pack_id), "items": items})
    today_tag = datetime.date.today().strftime("%Y%m%d")
    pkt_id = args.packet_id.strip() or f"HRV-STYLE-{today_tag}-01"
    pkt = build_harvest_packet(res["styles"], res["sealedBundle"], args.pack_id, pkt_id)
    rendered = json.dumps(pkt, indent=2) + "\n"
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(rendered, encoding="utf-8")
        print(f"[DQF STYLE HARVESTER PASS] Wrote {pkt['styleCount']} Chiral16-sealed style rig(s) -> {args.out}")
    else:
        print(rendered)
    return 0


if __name__ == "__main__":
    sys.exit(main())
