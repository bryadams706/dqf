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
SEEN_FILE = REPO_ROOT / ".cache" / "ix1_feedback_seen.json"
INBOX_JSONL = REPO_ROOT / ".cache" / "ix1_feedback_inbox.jsonl"
DEFAULT_INGEST_FOLDER_ID = "1yfzKtzowFqctaY0o3R9XQz_2tY763Gra"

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
    with INBOX_JSONL.open("a", encoding="utf-8") as fh:
        for idx, pkt in enumerate(fresh, start=1):
            fh.write(json.dumps(pkt, sort_keys=True) + "\n")
            rows = pkt.get("rows", [])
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

    md_lines.insert(3, f"- **Total New Listener Votes:** `{total_votes}`")
    if summary_tallies:
        top_Summary = ", ".join(f"`{k}` x{v}" for k, v in sorted(summary_tallies.items()))
        md_lines.insert(4, f"- **Part x Axis Breakdown:** {top_Summary}")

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
        if not ok or len(bad) != 0:
            raise SystemExit("harvest_ix1_feedback --self-test FAILED")
        print(json.dumps({"selfTest": "PASS", "tag16": f"0x{tag:04X}", "rosettaTag16": f"0x{ros_tag:04X}"}))
        return 0

    res = harvest_from_gmail(max_msgs=args.max, upload_ingest=not args.no_upload, ingest_folder_id=args.ingest_folder_id)
    print(json.dumps(res, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
