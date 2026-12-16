#!/usr/bin/env python3
"""dqf_z2_wire.py — Part 1/3: Exact Z[sqrt(2)] Algebra, Fermat-17 PLL_64 & 48-Bit Chiral16 Wire."""
from __future__ import annotations
from typing import Dict, List, Optional, Tuple

# ============================================================================
# 1. EXACT Z[sqrt(2)] INTEGER-PAIR ALGEBRA, WEIGHTS & FERMAT-17 PLL_64
# ============================================================================
Z2Pair = Tuple[int, int]

WHITE, BLACK = 0, 1
PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING = 0, 1, 2, 3, 4, 5
PIECE_CHARS = "PNBRQKpnbrqk"
PROMO_MAP = {"n": KNIGHT, "b": BISHOP, "r": ROOK, "q": QUEEN}

FLAG_NONE = 0
FLAG_DOUBLE = 1
FLAG_EP = 2
FLAG_CASTLE_K = 3
FLAG_CASTLE_Q = 4

Z2_ZERO: Z2Pair = (0, 0)
Z2_UNITY: Z2Pair = (1, 0)
Z2_SILVER_INV: Z2Pair = (-1, 1)  # Exact sqrt(2) - 1 preload ceiling

Z2_COORDS: Dict[int, Z2Pair] = {
    PAWN: (1, 0),
    KNIGHT: (3, 0),
    BISHOP: (2, 1),
    ROOK: (3, 2),
    QUEEN: (5, 3),
    KING: (24, 17),
}
PLAIN_CP = (100, 305, 333, 563, 950, 20000)


def z2_add(x: Z2Pair, y: Z2Pair) -> Z2Pair:
    return (x[0] + y[0], x[1] + y[1])


def z2_sub(x: Z2Pair, y: Z2Pair) -> Z2Pair:
    return (x[0] - y[0], x[1] - y[1])


def z2_mul(x: Z2Pair, y: Z2Pair) -> Z2Pair:
    a, b = x
    c, d = y
    return (a * c + 2 * b * d, a * d + b * c)


def z2_scale(x: Z2Pair, k: int) -> Z2Pair:
    return (x[0] * k, x[1] * k)


def z2_norm(x: Z2Pair) -> int:
    return x[0] * x[0] - 2 * x[1] * x[1]


def cmp_z2(x: Z2Pair, y: Z2Pair) -> int:
    """Exact zero-float Z[sqrt(2)] norm-sign ordering comparator (cmpZ2Num, L12 / S27)."""
    da = x[0] - y[0]
    db = x[1] - y[1]
    if da == 0 and db == 0:
        return 0
    if da >= 0 and db >= 0:
        return 1
    if da <= 0 and db <= 0:
        return -1
    norm_diff = da * da - 2 * db * db
    if da > 0:
        return 1 if norm_diff > 0 else -1
    return 1 if norm_diff < 0 else -1


def z2_ge_silver_inv(used: Z2Pair, cap: Z2Pair) -> bool:
    """Exact zero-float test for used : cap >= (-1, 1) == sqrt(2) - 1."""
    if cmp_z2(cap, Z2_ZERO) <= 0:
        return False
    return cmp_z2(used, z2_mul(cap, Z2_SILVER_INV)) >= 0


def z2_gt_ratio(u1: Z2Pair, c1: Z2Pair, u2: Z2Pair, c2: Z2Pair) -> bool:
    """Exact cross-multiplied test for u1 : c1 > u2 : c2 over positive Z[sqrt(2)] cones."""
    if cmp_z2(c1, Z2_ZERO) <= 0 or cmp_z2(u1, Z2_ZERO) <= 0:
        return False
    if cmp_z2(c2, Z2_ZERO) <= 0 or cmp_z2(u2, Z2_ZERO) <= 0:
        return True
    return cmp_z2(z2_mul(u1, c2), z2_mul(u2, c1)) > 0


def z2_ratio_bps(used: Z2Pair, cap: Z2Pair) -> int:
    """14-step binary-searched nearest integer basis points [0..10000] via cmp_z2."""
    if cmp_z2(cap, Z2_ZERO) <= 0 or cmp_z2(used, Z2_ZERO) <= 0:
        return 0
    if cmp_z2(used, cap) >= 0:
        return 10_000
    scaled_used = z2_scale(used, 20_000)
    lo, hi = 0, 10_000
    while lo < hi:
        mid = (lo + hi + 1) >> 1
        if cmp_z2(scaled_used, z2_scale(cap, 2 * mid - 1)) >= 0:
            lo = mid
        else:
            hi = mid - 1
    return lo


def fmt_unit_bps(bps: int) -> str:
    return f"{bps // 10_000}.{bps % 10_000:04d}"


def fmt_pct_tenths(part: int, whole: int) -> str:
    if whole <= 0:
        return "0.0%"
    tenths = (part * 1_000 + (whole >> 1)) // whole
    return f"{tenths // 10}.{tenths % 10}%"


def fmt_ms_ns(elapsed_ns: int) -> str:
    us = (elapsed_ns + 500) // 1_000
    return f"{us // 1_000}.{us % 1_000:03d}"


def fmt_ms_tenths_ns(elapsed_ns: int) -> str:
    hundred_us = (elapsed_ns + 50_000) // 100_000
    return f"{hundred_us // 10}.{hundred_us % 10}"


def fmt_s_ns(elapsed_ns: int) -> str:
    cs = (elapsed_ns + 5_000_000) // 10_000_000
    return f"{cs // 100}.{cs % 100:02d}"


def fmt_ratio_x(num: int, den: int) -> str:
    den_safe = max(1, den)
    milli = (num * 1_000 + (den_safe >> 1)) // den_safe
    return f"{milli // 1_000}.{milli % 1_000:03d}x"


def _build_pll64() -> Tuple[Tuple[int, ...], Tuple[int, ...]]:
    ordered = sorted(range(64), key=lambda s: (s % 17, s // 17))
    ordered.remove(6)
    ordered.insert(1, 6)
    rank = [0] * 64
    for idx, sq in enumerate(ordered):
        rank[sq] = idx
    return tuple(ordered), tuple(rank)


PLL_64, PLL_64_RANK = _build_pll64()

GATE_NAMES = {
    1: "[█●█] Pinpoint",
    2: "[█●○] Entry",
    3: "[○●█] Exit",
    4: "[○●○] Interior",
}


# ============================================================================
# 2. MOVE ENCODING & DISTANCE-4 CRC16-CHIRAL16 48-BIT WIRE CODEC
# ============================================================================
def pack_move(f_sq: int, t_sq: int, promo: int = 0, flags: int = 0) -> int:
    return f_sq | (t_sq << 6) | (promo << 12) | (flags << 15)


def unpack_move(mv: int) -> Tuple[int, int, int, int]:
    return mv & 63, (mv >> 6) & 63, (mv >> 12) & 7, (mv >> 15) & 7


def sq_name(sq: int) -> str:
    return chr(97 + (sq & 7)) + str((sq >> 3) + 1)


def move_uci(mv: int) -> str:
    f_sq, t_sq, promo, _ = unpack_move(mv)
    s = sq_name(f_sq) + sq_name(t_sq)
    if promo:
        s += "nbrq"[promo - 1]
    return s


def _crc16_ccitt(payload4: bytes) -> int:
    """CRC-16-CCITT (0x1021): minimum Hamming distance 4 across 48-bit codewords."""
    crc = 0xFFFF
    for byte in payload4:
        crc ^= byte << 8
        for _ in range(8):
            if crc & 0x8000:
                crc = ((crc << 1) ^ 0x1021) & 0xFFFF
            else:
                crc = (crc << 1) & 0xFFFF
    return crc


def compute_chiral16_chess_tag(zob_low32: int, hdr: int, ply: int, mv_hi: int, mv_lo: int) -> int:
    crc = _crc16_ccitt(bytes([hdr & 0xFF, ply & 0xFF, mv_hi & 0xFF, mv_lo & 0xFF]))
    z = zob_low32 & 0xFFFFFFFF
    fermat_key = ((z % 65537) ^ ((z % 257) << 8) ^ ((z >> 16) * 0x9E37)) & 0xFFFF
    return crc ^ fermat_key


def pack_ply_wire48(zobrist: int, ply: int, mv: int, gate_id: int, is_p0: bool) -> bytes:
    mv18 = mv & 0x3FFFF
    hdr = ((gate_id & 7) << 4) | ((1 if is_p0 else 0) << 3) | ((mv18 >> 16) & 3)
    p_byte = ply & 0xFF
    mv_hi = (mv18 >> 8) & 0xFF
    mv_lo = mv18 & 0xFF
    tag16 = compute_chiral16_chess_tag(zobrist & 0xFFFFFFFF, hdr, p_byte, mv_hi, mv_lo)
    return bytes([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdr, p_byte, mv_hi, mv_lo])


def verify_ply_wire48(wire: bytes, zobrist: int, legal_moves: Optional[List[int]] = None) -> Optional[Dict]:
    if len(wire) != 6:
        return None
    tag16 = (wire[0] << 8) | wire[1]
    hdr, ply, mv_hi, mv_lo = wire[2], wire[3], wire[4], wire[5]
    if compute_chiral16_chess_tag(zobrist & 0xFFFFFFFF, hdr, ply, mv_hi, mv_lo) != tag16:
        return None
    gate_id = (hdr >> 4) & 7
    if (hdr & 0x84) != 0 or not (1 <= gate_id <= 4):
        return None
    mv18 = ((hdr & 3) << 16) | (mv_hi << 8) | mv_lo
    if legal_moves is not None and mv18 not in legal_moves:
        return None
    return {
        "tag16": tag16,
        "ply": ply,
        "move": mv18,
        "gate_id": gate_id,
        "is_p0": bool((hdr >> 3) & 1),
    }


def heal_ply_wire48(corrupted: bytes, zobrist: int, legal_moves: List[int]) -> Tuple[bytes, int, int]:
    if verify_ply_wire48(corrupted, zobrist, legal_moves) is not None:
        return corrupted, -1, -1
    buf = bytearray(corrupted)
    for b_idx in range(6):
        for bit in range(8):
            buf[b_idx] ^= 1 << bit
            if verify_ply_wire48(bytes(buf), zobrist, legal_moves) is not None:
                return bytes(buf), b_idx, bit
            buf[b_idx] ^= 1 << bit
    raise ValueError("No valid 1-bit Chiral16 + legal-move neighbor found")
