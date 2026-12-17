#!/usr/bin/env python3
"""
pack_chess_ledger.py — Bijective SISO Binary 48-Bit Wire Packer for DQF Chess Ply Ledgers.

Compresses verbose ASCII CSV ply ledgers (`python/chess/dqf_chess_plies.csv`, 110,305 B)
into deterministic `DQFC` binary ledgers (`.dqfw`) by leveraging the fact that 6 of the
13 CSV columns (`ply`, `side`, `uci`, `syracuse_op`, `gate_id`, `gate`) are already
100% deterministically encoded inside each ply's 6-byte `Chiral16` wire (`wire_hex`),
packing the remaining 4 integer telemetry registers via ZigZag/ULEB128 and sealing the
entire file with dual CRC16-CCITT ^ Fermat-(257, 65537) `Chiral16`.

Invariants: ContinuousMath == 0, FloatLiteral == 0, 100% SHA-256 bit-exact CSV round-trip.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import io
import pathlib
import sys
from typing import List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from build_standalone import compute_bundle_chiral16_bytes  # noqa: E402

MAGIC = b"DQFC"
CSV_HEADER = (
    "game_id,ply,side,uci,eval_cp,syracuse_op,gate_id,gate,"
    "f_hat_n_bps,f_hat_anchored_bps,f_hat_king_clamp_bps,enemy_king_dof,wire_hex"
)
GATE_LABELS = {
    1: "[█●█] Pinpoint",
    2: "[█●○] Entry",
    3: "[○●█] Exit",
    4: "[○●○] Interior",
}
PROMO_CHARS = {0: "", 1: "n", 2: "b", 3: "r", 4: "q"}


def encode_uleb(val: int) -> bytes:
    if val < 0:
        raise ValueError(f"ULEB128 requires non-negative int, got {val}")
    out = bytearray()
    cur = val
    while True:
        byte = cur & 0x7F
        cur >>= 7
        if cur != 0:
            out.append(byte | 0x80)
        else:
            out.append(byte)
            return bytes(out)


def decode_uleb(buf: bytes, pos: int) -> Tuple[int, int]:
    val = 0
    shift = 0
    cur = pos
    while True:
        if cur >= len(buf):
            raise ValueError("Truncated ULEB128 in DQFC ledger")
        b = buf[cur]
        cur += 1
        val |= (b & 0x7F) << shift
        if (b & 0x80) == 0:
            return val, cur
        shift += 7


def encode_sleb_zigzag(val: int) -> bytes:
    zz = (val << 1) if val >= 0 else ((-val << 1) - 1)
    return encode_uleb(zz)


def decode_sleb_zigzag(buf: bytes, pos: int) -> Tuple[int, int]:
    zz, nxt = decode_uleb(buf, pos)
    val = (zz >> 1) if (zz & 1) == 0 else -((zz + 1) >> 1)
    return val, nxt


def decode_wire6_fields(wire6: bytes) -> Tuple[int, str, str, str, int, str]:
    if len(wire6) != 6:
        raise ValueError("48-bit ply wire must be 6 bytes")
    hdr = wire6[2]
    pbyte = wire6[3]
    mvhi = wire6[4]
    mvlo = wire6[5]
    ply = pbyte + 1
    side = "W" if (ply & 1) == 1 else "B"
    gate_id = (hdr >> 4) & 7
    if gate_id not in GATE_LABELS:
        raise ValueError(f"Illegal gate_id {gate_id} in 48-bit wire")
    is_p0 = (hdr >> 3) & 1
    syr_op = "P0" if is_p0 == 1 else "D_snap"
    mv18 = ((hdr & 3) << 16) | (mvhi << 8) | mvlo
    fsq = mv18 & 63
    tsq = (mv18 >> 6) & 63
    promo = (mv18 >> 12) & 7
    uci = (
        chr(97 + (fsq & 7))
        + chr(49 + (fsq >> 3))
        + chr(97 + (tsq & 7))
        + chr(49 + (tsq >> 3))
        + PROMO_CHARS.get(promo, "")
    )
    return ply, side, uci, syr_op, gate_id, GATE_LABELS[gate_id]


def pack_csv_to_dqfw(raw_csv_bytes: bytes) -> bytes:
    uses_crlf = b"\r\n" in raw_csv_bytes
    has_trailing_nl = raw_csv_bytes.endswith(b"\n")
    tag16 = compute_bundle_chiral16_bytes(raw_csv_bytes)

    text = raw_csv_bytes.decode("utf-8")
    reader = csv.DictReader(io.StringIO(text))
    records = bytearray()
    row_count = 0

    for row in reader:
        row_count += 1
        gid = int(row["game_id"])
        ply = int(row["ply"])
        eval_cp = int(row["eval_cp"])
        fn_bps = int(row["f_hat_n_bps"])
        fa_bps = int(row["f_hat_anchored_bps"])
        kc_bps = int(row["f_hat_king_clamp_bps"])
        dof = int(row["enemy_king_dof"])
        whex = row["wire_hex"].strip()
        if whex.startswith("0x") or whex.startswith("0X"):
            whex = whex[2:]
        wire6 = bytes.fromhex(whex)
        d_ply, d_side, d_uci, d_sop, d_gid, d_gate = decode_wire6_fields(wire6)
        if (
            d_ply != ply
            or d_side != row["side"]
            or d_uci != row["uci"]
            or d_sop != row["syracuse_op"]
            or d_gid != int(row["gate_id"])
            or d_gate != row["gate"]
        ):
            raise ValueError(f"Row {row_count} wire_hex disagrees with CSV derived columns")
        if not (0 <= gid <= 15 and 0 <= dof <= 15):
            raise ValueError(f"Row {row_count} game_id/dof out of nibble bounds")

        records.extend(wire6)
        records.append(((gid & 0x0F) << 4) | (dof & 0x0F))
        records.extend(encode_sleb_zigzag(eval_cp))
        records.extend(encode_uleb(fn_bps))
        records.extend(encode_uleb(fa_bps))
        records.extend(encode_uleb(kc_bps))

    flags = (1 if uses_crlf else 0) | (2 if has_trailing_nl else 0)
    header = bytearray(12)
    header[0:4] = MAGIC
    header[4] = 1
    header[5] = flags
    header[6] = (row_count >> 8) & 0xFF
    header[7] = row_count & 0xFF
    header[8] = (tag16 >> 8) & 0xFF
    header[9] = tag16 & 0xFF
    header[10] = 0
    header[11] = 0
    return bytes(header) + bytes(records)


def unpack_dqfw_to_csv(blob: bytes) -> bytes:
    if len(blob) < 12 or blob[0:4] != MAGIC or blob[4] != 1:
        raise ValueError("Invalid DQFC binary ply ledger header")
    flags = blob[5]
    uses_crlf = (flags & 1) != 0
    has_trailing_nl = (flags & 2) != 0
    row_count = (blob[6] << 8) | blob[7]
    exp_tag16 = (blob[8] << 8) | blob[9]

    lines: List[str] = [CSV_HEADER]
    pos = 12
    for _ in range(row_count):
        if pos + 7 > len(blob):
            raise ValueError("Truncated ply record in DQFC binary ledger")
        wire6 = blob[pos : pos + 6]
        gd = blob[pos + 6]
        pos += 7
        gid = (gd >> 4) & 0x0F
        dof = gd & 0x0F
        eval_cp, pos = decode_sleb_zigzag(blob, pos)
        fn_bps, pos = decode_uleb(blob, pos)
        fa_bps, pos = decode_uleb(blob, pos)
        kc_bps, pos = decode_uleb(blob, pos)
        ply, side, uci, syr_op, gate_id, gate_lbl = decode_wire6_fields(wire6)
        whex = "0x" + wire6.hex()
        lines.append(
            f"{gid},{ply},{side},{uci},{eval_cp},{syr_op},{gate_id},{gate_lbl},"
            f"{fn_bps},{fa_bps},{kc_bps},{dof},{whex}"
        )

    if pos != len(blob):
        raise ValueError(f"Trailing bytes in DQFC binary ledger ({len(blob) - pos} B)")

    nl = "\r\n" if uses_crlf else "\n"
    out_str = nl.join(lines) + (nl if has_trailing_nl else "")
    out_bytes = out_str.encode("utf-8")
    actual_tag16 = compute_bundle_chiral16_bytes(out_bytes)
    if actual_tag16 != exp_tag16:
        raise ValueError(f"DQFC Chiral16 boot seal mismatch (#{exp_tag16:04X} != #{actual_tag16:04X})")
    return out_bytes


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Pack/unpack DQF Chess 48-bit ply CSV ledgers.")
    parser.add_argument(
        "--csv",
        type=str,
        default="python/chess/dqf_chess_plies.csv",
        help="Input/target CSV path (repo-relative)",
    )
    parser.add_argument(
        "--out",
        type=str,
        default="python/chess/dqf_chess_plies.dqfw",
        help="Packed binary .dqfw output path (repo-relative)",
    )
    args = parser.parse_args(argv)

    csv_path = (REPO_ROOT / args.csv).resolve()
    out_path = (REPO_ROOT / args.out).resolve()
    raw_csv = csv_path.read_bytes()
    packed = pack_csv_to_dqfw(raw_csv)
    restored = unpack_dqfw_to_csv(packed)

    sha_orig = hashlib.sha256(raw_csv).hexdigest()
    sha_rest = hashlib.sha256(restored).hexdigest()
    if sha_orig != sha_rest:
        print(f"[DQFC FAIL] SHA-256 round-trip mismatch: {sha_orig} != {sha_rest}", file=sys.stderr)
        return 1

    out_path.write_bytes(packed)
    ratio_x100 = (len(raw_csv) * 100) // max(1, len(packed))
    saved_pct = ((len(raw_csv) - len(packed)) * 100) // max(1, len(raw_csv))
    tag16 = (packed[8] << 8) | packed[9]
    row_cnt = (packed[6] << 8) | packed[7]
    print(
        f"[DQFC PACK PASS] {args.csv} ({len(raw_csv):,} B) -> {args.out} ({len(packed):,} B) | "
        f"{row_cnt} plies | -{saved_pct}% ({ratio_x100 // 100}.{ratio_x100 % 100:02d}x) | "
        f"Chiral16 #{tag16:04X} | SHA-256 EXACT ✓"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
