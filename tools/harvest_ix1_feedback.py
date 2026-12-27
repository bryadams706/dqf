#!/usr/bin/env python3
"""
harvest_ix1_feedback.py — Automated Gmail -> Antigravity Handoff Ingest Harvester
for Chiral16-Sealed [DQF-IX1-FEEDBACK v1] Music Lab S20 Ear-Trainer Ratings.

Queries `gmail readonly read "subject:DQF-IX1-FEEDBACK" --max 10`, verifies the
16-bit TAG16 integrity checksum on every feedback envelope, deduplicates by
envelope SHA-256 in `.cache/ix1_feedback_seen.json`, appends structured vote rows
to `.cache/ix1_feedback_inbox.jsonl`, and uploads new aggregated Markdown batches
straight into Google Drive `Ingest - Needs Full Review` (`1yfzKtzowFqctaY0o3R9XQz_2tY763Gra`).

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
from typing import Any, Dict, List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(REPO_ROOT / "tools") not in sys.path:
    sys.path.insert(0, str(REPO_ROOT / "tools"))
import harvest_wikidata  # noqa: E402

SEEN_FILE = REPO_ROOT / ".cache" / "ix1_feedback_seen.json"
INBOX_JSONL = REPO_ROOT / ".cache" / "ix1_feedback_inbox.jsonl"
DEFAULT_INGEST_FOLDER_ID = "1yfzKtzowFqctaY0o3R9XQz_2tY763Gra"

# Baseline 4-axis IX1 reference prior (10,000 bps unity across [rhythm, melody, arrangement, tone])
IX1_AXIS_SLOTS_4 = ["rhythm", "melody", "arrangement", "tone"]
IX1_WREF_4 = [2500, 2500, 2500, 2500]


def step_s20_vote_fwd(dc_a: int, dc_b: int, amp_bps: int) -> tuple[int, int]:
    """Rosetta [S20] forward damper step: DC_t = (-2, 2)*DC_{t-1} + (3, -2)*A_t in Z[sqrt(2)]."""
    na = -2 * dc_a + 4 * dc_b + 3 * amp_bps
    nb = 2 * dc_a - 2 * dc_b - 2 * amp_bps
    return na, nb


def step_s20_vote_rev(na: int, nb: int, amp_bps: int) -> tuple[int, int]:
    """Rosetta [S38] exact 0-LSB Bennett reverse step: ((na + 2*nb + A_t) >> 1, (na + nb - A_t) >> 1)."""
    prev_a = (na + 2 * nb + amp_bps) >> 1
    prev_b = (na + nb - amp_bps) >> 1
    return prev_a, prev_b


def dqf8_window_dc_bps(vote_amps_bps: List[int]) -> int:
    """Evaluates bounded 8-tick sliding [S20] squeeze-film scalar projection (Caveat 1 / CLASS-38 safe)."""
    tail8 = vote_amps_bps[-8:]
    da, db = 0, 0
    for amp in tail8:
        da, db = step_s20_vote_fwd(da, db, amp)
    # Scalar projection a + b*sqrt(2) using Pell convergent 99/70 (14142 / 10000)
    proj = da + (db * 14142) // 10000
    return max(-10000, min(10000, proj))


def compile_closed_loop_ix1_adjustments(rows: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Compiles listener +1/-1 votes through Rosetta [S20] 8-tick damper + [S19] 7/12 damped integral
    + [L12_EXT_4BAND] (2426 / 3431 / 4142 bps) saturation cushion + L01 (5858*W_ref + 4142*W_mod) blend."""
    by_part_axis: Dict[str, List[int]] = {}
    axis_streams: Dict[str, List[int]] = {ax: [] for ax in IX1_AXIS_SLOTS_4}
    for r in rows:
        vote_bps = 10000 if int(r.get("vote", 0)) > 0 else -10000
        part = str(r.get("part") or "band").lower()
        axis = str(r.get("axis") or "tone").lower()
        key = f"{part}:{axis}"
        by_part_axis.setdefault(key, []).append(vote_bps)
        mapped_ax = axis if axis in axis_streams else "tone"
        axis_streams[mapped_ax].append(vote_bps)

    part_recommendations: Dict[str, Dict[str, Any]] = {}
    for key, stream in sorted(by_part_axis.items()):
        dc_bps = dqf8_window_dc_bps(stream)
        i_damped = 0
        for v in stream:
            # Rosetta [S19] 7/12 DQF-damped integral accumulator (trunc toward 0)
            prod = 7 * i_damped
            i_damped = (prod // 12 if prod >= 0 else -((-prod) // 12)) + (v // 4)
        abs_dc = abs(dc_bps)
        # Rosetta [L12_EXT_4BAND] 4-band chiral cushion router
        if abs_dc < 2426:
            band_id = 0
            dial_delta = 0
        elif abs_dc < 3431:
            band_id = 1
            dial_delta = 1 if dc_bps > 0 else -1
        elif abs_dc < 4142:
            band_id = 2
            dial_delta = 1 if dc_bps > 0 else -1
        else:
            band_id = 3
            dial_delta = 2 if dc_bps > 0 else -2
        part_recommendations[key] = {
            "voteCount": len(stream),
            "s20DcBps": dc_bps,
            "s19IntegralBps": max(-10000, min(10000, i_damped)),
            "l12Band": band_id,
            "recommendedDialDelta": dial_delta,
        }

    # Project 4-axis active prior W_mod and blend non-recursively with immutable IX1_WREF_4 via L01 [5858, 4142]
    raw_mod = []
    for ax in IX1_AXIS_SLOTS_4:
        st = axis_streams[ax]
        dc_ax = dqf8_window_dc_bps(st) if st else 0
        # Negative votes ("needs improvement on this axis") raise active attention weight within [500..4500]
        raw_mod.append(max(500, min(4500, 2500 - (dc_ax // 5))))
    w_mod = harvest_wikidata.normalize_row_10000_bps(raw_mod, anchor_idx=0, laplace_add=1) if any(axis_streams.values()) else list(IX1_WREF_4)
    w_blended = harvest_wikidata.blend_l01_wref(IX1_WREF_4, w_mod, anchor_idx=0)
    return {
        "axisSlots": IX1_AXIS_SLOTS_4,
        "wRefBps4": IX1_WREF_4,
        "wModBps4": w_mod,
        "l01BlendedPriorBps4": w_blended,
        "partAxisCushions": part_recommendations,
    }

PACKET_RE = re.compile(
    r"\[DQF-(IX1|ROSETTA)-FEEDBACK v1 TAG16=0x([0-9A-Fa-f]{4})\]\r?\n([\s\S]*?)\r?\n\[/DQF-\1-FEEDBACK\]"
)


def resolve_cli(name: str) -> str:
    found = shutil.which(name)
    if found:
        return found
    cloud = pathlib.Path(f"/opt/antigravity/bin/{name}")
    if cloud.is_file():
        return str(cloud)
    return name


def compute_packet_tag16(payload: str) -> int:
    crc = 47806
    for ch in payload:
        crc ^= ((ord(ch) & 255) << 8)
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return (crc ^ 21930) & 65535


def load_seen_hashes() -> List[str]:
    if not SEEN_FILE.is_file():
        return []
    try:
        parsed = json.loads(SEEN_FILE.read_text(encoding="utf-8"))
        if isinstance(parsed, list):
            return [str(x) for x in parsed]
    except Exception:
        pass
    return []


def save_seen_hashes(items: List[str]) -> None:
    SEEN_FILE.parent.mkdir(parents=True, exist_ok=True)
    SEEN_FILE.write_text(json.dumps(items[-256:], indent=2) + "\n", encoding="utf-8")


def parse_verified_packets(raw_text: str) -> List[Dict[str, Any]]:
    results: List[Dict[str, Any]] = []
    for match in PACKET_RE.finditer(raw_text or ""):
        pkt_kind = match.group(1)
        exp_tag = int(match.group(2), 16) & 65535
        body = match.group(3).replace("\r\n", "\n")
        got_tag = compute_packet_tag16(body)
        if got_tag != exp_tag:
            continue
        sha = hashlib.sha256(body.encode("utf-8")).hexdigest()
        ix_base = pkt_kind
        ix_learned = ""
        rows: List[Dict[str, Any]] = []
        note = ""
        for raw_ln in body.split("\n"):
            ln = raw_ln.strip()
            if ln.startswith("IX1_BASE="):
                m_base = re.search(r"IX1_BASE=(IX1[0-9A-F]{8})", ln)
                m_lrn = re.search(r"IX1_LEARNED=(IX1[0-9A-F]{8})", ln)
                if m_base:
                    ix_base = m_base.group(1)
                if m_lrn:
                    ix_learned = m_lrn.group(1)
            elif ln.startswith("FBK_SEAL="):
                m_fbk = re.search(r"FBK_SEAL=(FBK1[0-9A-F]{8})", ln)
                if m_fbk:
                    ix_learned = m_fbk.group(1)
            elif ln.startswith("NOTE="):
                note = ln[5:].strip()
            elif re.match(r"^\d+\|", ln):
                cols = ln.split("|")
                if pkt_kind == "ROSETTA" and len(cols) >= 7:
                    rows.append(
                        {
                            "seq": int(cols[0]) if cols[0].isdigit() else 0,
                            "ts": cols[1],
                            "vote": 1 if cols[2] == "+1" else -1,
                            "axis": cols[3],
                            "part": "rosetta",
                            "sec": cols[4],
                            "bar": 1,
                            "bps": int(cols[5]) if cols[5].isdigit() else 0,
                            "genre": cols[6],
                            "hz": 0,
                            "bpm": 0,
                            "riff": "(0,0)",
                            "prog": "(0,0)",
                            "ix1": ix_learned or "ROSETTA",
                            "patches": cols[7] if len(cols) > 7 else "-",
                        }
                    )
                elif len(cols) >= 14:
                    rows.append(
                        {
                            "seq": int(cols[0]) if cols[0].isdigit() else 0,
                            "ts": cols[1],
                            "vote": 1 if cols[2] == "+1" else -1,
                            "axis": cols[3],
                            "part": cols[4],
                            "sec": cols[5],
                            "bar": int(cols[6]) if cols[6].isdigit() else 1,
                            "bps": int(cols[7]) if cols[7].isdigit() else 0,
                            "genre": cols[8],
                            "hz": int(cols[9]) if cols[9].isdigit() else 147,
                            "bpm": int(cols[10]) if cols[10].isdigit() else 120,
                            "riff": cols[11],
                            "prog": cols[12],
                            "ix1": cols[13],
                            "patches": cols[14] if len(cols) > 14 else "-",
                        }
                    )
        results.append(
            {
                "sha256": sha,
                "tag16Hex": f"0x{got_tag:04X}",
                "ixBase": ix_base,
                "ixLearned": ix_learned,
                "note": note,
                "rows": rows,
                "rawBody": body,
            }
        )
    return results


def harvest_from_gmail(max_msgs: int = 10, upload_ingest: bool = True, ingest_folder_id: str = DEFAULT_INGEST_FOLDER_ID) -> Dict[str, Any]:
    gmail_bin = resolve_cli("gmail")
    proc = subprocess.run(
        [gmail_bin, "readonly", "read", "subject:(DQF-IX1-FEEDBACK OR DQF-ROSETTA-FEEDBACK)", "--max", str(max(1, min(25, max_msgs)))],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if proc.returncode != 0:
        return {
            "available": False,
            "newPackets": 0,
            "newVotes": 0,
            "uploadedFileId": "",
            "reason": (proc.stderr or proc.stdout or "gmail cli unavailable").strip()[:180],
        }

    packets = parse_verified_packets(proc.stdout or "")
    seen = set(load_seen_hashes())
    fresh: List[Dict[str, Any]] = []
    for pkt in packets:
        if pkt["sha256"] not in seen:
            fresh.append(pkt)
            seen.add(pkt["sha256"])

    if not fresh:
        return {
            "available": True,
            "scannedPackets": len(packets),
            "newPackets": 0,
            "newVotes": 0,
            "uploadedFileId": "",
        }

    INBOX_JSONL.parent.mkdir(parents=True, exist_ok=True)
    total_votes = 0
    summary_tallies: Dict[str, int] = {}
    now_str = datetime.datetime.now().strftime("%Y-%m-%d_%H%M")
    md_lines = [
        f"# Automated IX1 S20 Ear-Trainer Feedback Batch (`{now_str}`)",
        "",
        f"- **Verified New Packets:** `{len(fresh)}`",
    ]
    all_fresh_rows: List[Dict[str, Any]] = []
    with INBOX_JSONL.open("a", encoding="utf-8") as fh:
        for idx, pkt in enumerate(fresh, start=1):
            fh.write(json.dumps(pkt, sort_keys=True) + "\n")
            rows = pkt.get("rows", [])
            all_fresh_rows.extend(rows)
            total_votes += len(rows)
            for r in rows:
                sign_lbl = "+" if r["vote"] > 0 else "-"
                key = f"{r['part']}:{sign_lbl}{r['axis']}@{r['sec']}"
                summary_tallies[key] = summary_tallies.get(key, 0) + 1
            md_lines.extend(
                [
                    "",
                    f"## Packet {idx} (`TAG16={pkt['tag16Hex']}` • `{pkt['ixBase']} -> {pkt['ixLearned']}`)",
                    "",
                    "```text",
                    pkt["rawBody"],
                    "```",
                ]
            )

    closed_loop = compile_closed_loop_ix1_adjustments(all_fresh_rows)
    md_lines.insert(3, f"- **Total New Listener Votes:** `{total_votes}`")
    md_lines.insert(4, f"- **L01 `[5858 W_ref + 4142 W_mod]` Axis Attention (`rhythm, melody, arrangement, tone`):** `{closed_loop['l01BlendedPriorBps4']}` bps")
    if summary_tallies:
        top_Summary = ", ".join(f"`{k}` x{v}" for k, v in sorted(summary_tallies.items()))
        md_lines.insert(5, f"- **Part x Axis Breakdown:** {top_Summary}")

    uploaded_id = ""
    if upload_ingest and ingest_folder_id:
        gdrive_bin = resolve_cli("gdrive")
        fname = f"{now_str}_IX1_Music_Feedback_Batch.md"
        with tempfile.TemporaryDirectory() as td:
            tmp_md = pathlib.Path(td) / fname
            tmp_md.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
            up_proc = subprocess.run(
                [gdrive_bin, "mutate", "upload", str(tmp_md), "--parent", ingest_folder_id],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                check=False,
            )
            if up_proc.returncode == 0:
                m_id = re.search(r"([A-Za-z0-9_-]{25,})", up_proc.stdout or "")
                uploaded_id = m_id.group(1) if m_id else "uploaded"

    save_seen_hashes(sorted(seen))
    return {
        "available": True,
        "scannedPackets": len(packets),
        "newPackets": len(fresh),
        "newVotes": total_votes,
        "tallies": summary_tallies,
        "closedLoop": closed_loop,
        "uploadedFileId": uploaded_id,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Harvest [DQF-IX1-FEEDBACK] ratings from Gmail into Handoff Ingest.")
    ap.add_argument("--max", type=int, default=10)
    ap.add_argument("--no-upload", action="store_true")
    ap.add_argument("--ingest-folder-id", default=DEFAULT_INGEST_FOLDER_ID)
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()

    if args.self_test:
        sample_body = "STUDIO=DQF_Music_Lab_3.7.59\nVOTES=1 POS=0 NEG=1\nIX1_BASE=IX1FAAA0332 IX1_LEARNED=IX1FBAE0000\n1|2026-12-23T12:00:00Z|-1|tone|rhythm1|verse1|2|2100|grunge_seattle|147|118|(7,5)|(-27,-17)|IX1FAAA0332|-"
        tag = compute_packet_tag16(sample_body)
        ros_body = "STUDIO=DQF_Rosetta_Studio_12.56.33\nVOTES=1 POS=1 NEG=0\nFBK_SEAL=FBK11000A3C2\n1|2026-12-23T12:05:00Z|+1|solver|cs|2810|T1_0xR5|FBK11000A3C2"
        ros_tag = compute_packet_tag16(ros_body)
        raw = (
            f"Hello\n[DQF-IX1-FEEDBACK v1 TAG16=0x{tag:04X}]\n{sample_body}\n[/DQF-IX1-FEEDBACK]\n"
            f"[DQF-ROSETTA-FEEDBACK v1 TAG16=0x{ros_tag:04X}]\n{ros_body}\n[/DQF-ROSETTA-FEEDBACK]\n"
        )
        parsed = parse_verified_packets(raw)
        ok = (
            len(parsed) == 2
            and len(parsed[0]["rows"]) == 1
            and parsed[0]["rows"][0]["part"] == "rhythm1"
            and len(parsed[1]["rows"]) == 1
            and parsed[1]["rows"][0]["part"] == "rosetta"
        )
        bad = parse_verified_packets(raw.replace("grunge_seattle", "tampered").replace("T1_0xR5", "tampered"))
        # Verify Rosetta [S38] 0-LSB Bennett un-harvest rewind across an 8-vote batch & [L12_EXT_4BAND] saturation clamp
        vote_stream = [10000, -10000, -10000, 10000, -10000, -10000, 10000, -10000]
        da, db = 0, 0
        for amp in vote_stream:
            da, db = step_s20_vote_fwd(da, db, amp)
        for amp in reversed(vote_stream):
            da, db = step_s20_vote_rev(da, db, amp)
        rewind_ok = (da == 0 and db == 0)
        datum_cl = compile_closed_loop_ix1_adjustments([])
        spam_rows = [{"vote": -1, "part": "lead1", "axis": "tone"} for _ in range(40)]
        spam_cl = compile_closed_loop_ix1_adjustments(spam_rows)
        clamp_ok = (
            datum_cl["l01BlendedPriorBps4"] == IX1_WREF_4
            and sum(spam_cl["l01BlendedPriorBps4"]) == 10000
            and abs(spam_cl["partAxisCushions"]["lead1:tone"]["recommendedDialDelta"]) <= 2
        )
        if not ok or len(bad) != 0 or not rewind_ok or not clamp_ok:
            raise SystemExit("harvest_ix1_feedback --self-test FAILED")
        print(
            json.dumps(
                {
                    "selfTest": "PASS",
                    "tag16": f"0x{tag:04X}",
                    "rosettaTag16": f"0x{ros_tag:04X}",
                    "s38Rewind0Lsb": rewind_ok,
                    "l01BlendedPriorBps4": spam_cl["l01BlendedPriorBps4"],
                }
            )
        )
        return 0

    res = harvest_from_gmail(max_msgs=args.max, upload_ingest=not args.no_upload, ingest_folder_id=args.ingest_folder_id)
    print(json.dumps(res, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
