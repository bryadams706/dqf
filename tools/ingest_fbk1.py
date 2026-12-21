#!/usr/bin/env python3
"""
ingest_fbk1.py — Chiral16 1-Bit Self-Healing FBK1 Feedback Packet Parser & Queue Formatter (FBK-02).

Decodes and repairs 32-bit `FBK1XXXXXXXX` feedback seals emitted by `dqf.feedback_seal`
(`src/ui_studio.js`), `dqf_nourish_move.html`, `dqf_chess.html`, `dqf_orbital_planner.html`,
and `dqf_kinematic_trainer.html`, and formats clean Markdown queue bullets for `antigravity-todo.md`.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import pathlib
import re
import sys
from typing import Any, Dict, List

FBK_TOKEN_RE = re.compile(r"\bFBK1\s*([0-9A-Fa-f]{8})\b", re.IGNORECASE)
APP_HEADER_RE = re.compile(r"\[FBK-([A-Za-z0-9_-]+)\]\s*([^\n(]*)", re.IGNORECASE)
FEATURE_LINE_RE = re.compile(r"(?:Feature\s*/\s*Idea|Feature\s*Request|Summary)\s*:\s*([^\n]+)", re.IGNORECASE)


def crc16_chiral_ui(pay2: bytes) -> int:
    crc = 65535
    for b in pay2:
        crc ^= (b & 255) << 8
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return (crc ^ 32897) & 65535


def encode_feedback_seal(votes: List[int], has_notes: bool = False, has_feature: bool = False) -> str:
    word16 = 0
    for idx in range(min(6, len(votes))):
        v = int(votes[idx])
        c2 = 1 if v > 0 else (2 if v < 0 else 0)
        word16 |= c2 << (idx * 2)
    if has_notes:
        word16 |= 1 << 12
    if has_feature:
        word16 |= 1 << 13
    pay = bytes([(word16 >> 8) & 255, word16 & 255])
    tag = crc16_chiral_ui(pay)
    full = bytes([pay[0], pay[1], (tag >> 8) & 255, tag & 255])
    return "FBK1" + "".join(f"{x:02X}" for x in full)


def decode_and_heal_feedback_seal(code_str: str) -> Dict[str, Any]:
    clean = re.sub(r"[^0-9A-Fa-f]", "", re.sub(r"^FBK1", "", str(code_str or "").strip(), flags=re.IGNORECASE))
    if len(clean) != 8:
        raise ValueError("Expected 8 hex digits after FBK1.")
    buf = bytearray(int(clean[i * 2 : i * 2 + 2], 16) for i in range(4))

    def check(b: bytearray) -> bool:
        return crc16_chiral_ui(bytes(b[:2])) == (((b[2] << 8) | b[3]) & 65535)

    healed_bit = -1
    if not check(buf):
        for bit in range(32):
            byte_idx = bit >> 3
            mask = 1 << (7 - (bit & 7))
            buf[byte_idx] ^= mask
            if check(buf):
                healed_bit = bit
                break
            buf[byte_idx] ^= mask
        if healed_bit < 0:
            raise ValueError("Unrecoverable >1-bit Chiral16 fault in FBK1 packet.")

    word16 = ((buf[0] << 8) | buf[1]) & 65535
    votes: List[int] = []
    for s in range(6):
        c2 = (word16 >> (s * 2)) & 3
        votes.append(1 if c2 == 1 else (-1 if c2 == 2 else 0))
    healed_hex = "FBK1" + "".join(f"{x:02X}" for x in buf)
    return {
        "seal": healed_hex,
        "votes": votes,
        "keepCount": sum(1 for v in votes if v == 1),
        "tweakCount": sum(1 for v in votes if v == -1),
        "hasNotes": bool(word16 & (1 << 12)),
        "hasFeature": bool(word16 & (1 << 13)),
        "healedBit": healed_bit,
    }


def format_todo_bullet(raw_text: str) -> List[str]:
    today_str = datetime.date.today().isoformat()
    app_match = APP_HEADER_RE.search(raw_text)
    app_slug = app_match.group(1).upper() if app_match else "APP"
    app_title = (app_match.group(2).strip() if app_match else app_slug) or app_slug
    feat_match = FEATURE_LINE_RE.search(raw_text)
    feat_note = feat_match.group(1).strip() if feat_match else ""

    bullets: List[str] = []
    for m in FBK_TOKEN_RE.finditer(raw_text):
        dec = decode_and_heal_feedback_seal("FBK1" + m.group(1))
        heal_tag = f" [1-bit healed @ bit {dec['healedBit']}]" if dec["healedBit"] >= 0 else ""
        vote_str = ",".join("+1" if v > 0 else ("-1" if v < 0 else "0") for v in dec["votes"])
        extra = f" — Idea: `{feat_note}`" if feat_note and feat_note.lower() != "none" else ""
        bullets.append(
            f"- [ ] **`[FBK-{app_slug} | QUEUED ({today_str})]`** — `{app_title}` feedback `{dec['seal']}`{heal_tag}: "
            f"`+{dec['keepCount']}` Keep / `-{dec['tweakCount']}` Tweak (`[{vote_str}]`, "
            f"notes={int(dec['hasNotes'])}, feature={int(dec['hasFeature'])}){extra}"
        )
    return bullets


def run_self_test() -> int:
    sample_votes = [1, 0, -1, 1, -1, 0]
    sealed = encode_feedback_seal(sample_votes, has_notes=True, has_feature=True)
    raw_bytes = bytearray(int(sealed[4 + i * 2 : 6 + i * 2], 16) for i in range(4))
    for bit in range(32):
        mut = bytearray(raw_bytes)
        mut[bit >> 3] ^= 1 << (7 - (bit & 7))
        mut_str = "FBK1" + "".join(f"{x:02X}" for x in mut)
        dec = decode_and_heal_feedback_seal(mut_str)
        if (
            dec["healedBit"] != bit
            or dec["votes"] != sample_votes
            or not dec["hasNotes"]
            or not dec["hasFeature"]
        ):
            print(f"[FBK1 SELF-TEST FAIL] Bit {bit} heal mismatch: {dec}", file=sys.stderr)
            return 1
    sample_msg = f"[FBK-CHESS] DQF Chess 1_9_1 ({sealed})\nFeature / Idea: Add post-game blunder replay"
    bullets = format_todo_bullet(sample_msg)
    if len(bullets) != 1 or "FBK-CHESS" not in bullets[0]:
        print("[FBK1 SELF-TEST FAIL] Bullet formatter mismatch", file=sys.stderr)
        return 1
    print(f"[FBK1 SELF-TEST PASS] 32/32 single-bit Chiral16 heals verified ({sealed}).")
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Decode & heal Chiral16 FBK1 feedback packets into queue bullets.")
    parser.add_argument("inputs", nargs="*", help="FBK1 code(s), pasted message text, or file path(s)")
    parser.add_argument("--self-test", action="store_true", help="Run exhaustive 32/32 1-bit Chiral16 self-heal test")
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()

    chunks: List[str] = []
    for item in args.inputs:
        p = pathlib.Path(item)
        if p.is_file():
            chunks.append(p.read_text(encoding="utf-8"))
        else:
            chunks.append(item)
    if not chunks and not sys.stdin.isatty():
        chunks.append(sys.stdin.read())

    combined = "\n".join(chunks).strip()
    if not combined:
        return run_self_test()

    bullets = format_todo_bullet(combined)
    if not bullets:
        print("[FBK1 INGEST] No FBK1XXXXXXXX packet found in input.", file=sys.stderr)
        return 1
    for b in bullets:
        print(b)
    return 0


if __name__ == "__main__":
    sys.exit(main())
