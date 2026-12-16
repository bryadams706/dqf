#!/usr/bin/env python3
"""
dqf6_core.py :: DQF 6.2 Core Mathematical & Cryptographic Engine (v12.46)
=========================================================================
Zero-dependency runtime library implementing DQF 6.2 (L01..L12, S08..S39) and Discoveries 1..37.
Test suites & benchmarks live in `dqf6_tests_and_benchmarks.py`; specification &
usage documentation live in `dqf6_compendium_and_guide.md`.
"""

from __future__ import annotations
from collections import deque
import math
import random
import struct
import sys
import time
from typing import Dict, List, Optional, Sequence, Set, Tuple

if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)

__version__ = "6.2-v12.46.0"

Coord = Tuple[int, int]
Coord3D = Tuple[int, int, int]
SplitQuat = Tuple[int, int, int, int]
Mat2x2 = Tuple[Tuple[int, int], Tuple[int, int]]

L10_GEARS: Tuple[Coord, ...] = (
    (4, 3), (-4, -3), (4, -3), (-4, 3),
    (6, 4), (-6, -4), (6, -4), (-6, 4),
    (8, 6), (-8, -6), (8, -6), (-8, 6),
    (12, 8), (-12, -8), (12, -8), (-12, 8),
)

OPCODE_NAMES: Tuple[str, ...] = ("P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7")

DEFAULT_LOWER_PRIME_ORBITS: Tuple[Tuple[int, Coord], ...] = (
    (7, (3, 1)), (17, (5, 2)), (23, (5, 1)), (31, (7, 3)),
    (41, (7, 2)), (47, (7, 1)), (71, (11, 5)), (73, (9, 2)),
    (79, (9, 1)), (89, (11, 4)), (97, (13, 6)), (103, (11, 3)),
)

# Exact Discrete Convergent Ratios (Fibonacci F_24/F_23 & Rosetta Pell P_10 = 2378; ZERO transcendental math.sqrt/log!)
PHI_GOLDEN_NUM, PHI_GOLDEN_DEN = 46368, 28657
PHI_INV_Q24 = (28657 << 24) // 46368
SILVER_NUM, SILVER_DEN = 5741, 2378       # (2378 + 3363) / 2378 == 1 + sqrt(2)
SILVER_INV_Q24 = (985 << 24) // 2378      # 985 / 2378 == sqrt(2) - 1
PHI_GOLDEN: float = PHI_GOLDEN_NUM / PHI_GOLDEN_DEN
PHI_INV: float = (PHI_GOLDEN_NUM - PHI_GOLDEN_DEN) / PHI_GOLDEN_DEN
SILVER_RATIO: float = SILVER_NUM / SILVER_DEN
SILVER_INV: float = 985 / 2378


# ==============================================================================
# 1. Z[sqrt(2)], 3D HELIX & ASSOCIATIVE SPLIT-QUATERNION / M_2(Z) ARITHMETIC
# ==============================================================================

def mul_z2(u: Coord, v: Coord) -> Coord:
    """Multiply (a + b*sqrt(2)) * (c + d*sqrt(2)) in Z[sqrt(2)]."""
    return (u[0] * v[0] + 2 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])


def conj_z2(u: Coord) -> Coord:
    """Galois conjugate (a - b*sqrt(2)) in Z[sqrt(2)]."""
    return (u[0], -u[1])


def norm_z2(u: Coord) -> int:
    """Algebraic norm N(a, b) = a^2 - 2*b^2."""
    return u[0] * u[0] - 2 * u[1] * u[1]


def pow_z2(base: Coord, exp: int) -> Coord:
    """Integer exponentiation in Z[sqrt(2)] (supports negative exponents for units |N|==1)."""
    if exp < 0:
        n = norm_z2(base)
        if abs(n) != 1:
            raise ValueError("Negative exponent requires a unit of norm +-1.")
        base = (base[0] * n, -base[1] * n)
        exp = -exp
    res: Coord = (1, 0)
    b, e = base, exp
    while e > 0:
        if e & 1:
            res = mul_z2(res, b)
        b = mul_z2(b, b)
        e >>= 1
    return res


def mod_pow_z2(base: Coord, exp: int, mod: int) -> Coord:
    """Modular exponentiation (a + b*sqrt(2))^exp mod `mod`."""
    res0, res1 = 1 % mod, 0
    b0, b1 = base[0] % mod, base[1] % mod
    e = exp
    while e > 0:
        if e & 1:
            res0, res1 = (res0 * b0 + 2 * res1 * b1) % mod, (res0 * b1 + res1 * b0) % mod
        b0, b1 = (b0 * b0 + 2 * b1 * b1) % mod, (b0 * b1 + b1 * b0) % mod
        e >>= 1
    return (res0, res1)


def reduce_to_track(a: int, b: int) -> Coord:
    """Fold non-zero Z[sqrt(2)] element into canonical Track_{|N|} (a > 2*b >= 0, N > 0)."""
    n = a * a - 2 * b * b
    if n == 0:
        return (0, 0)
    if n < 0:
        a, b = mul_z2((a, b), (1, 1))
    if a < 0:
        a, b = -a, -b
    while 2 * b >= a:
        a, b = mul_z2((a, b), (3, -2))
    while 2 * b <= -a:
        a, b = mul_z2((a, b), (3, 2))
    if b < 0:
        b = -b
    return (a, b)


def check_l03_unit_drift_order(a: int, b: int) -> Dict[str, object]:
    """Extract gcd, canonical base track, and exact unit exponent k in (a,b) = +-g * base * (1,1)^k."""
    if a == 0 and b == 0:
        return {"gcd": 0, "base_track": (0, 0), "unit_exp_k": 0, "passes_l03_bound_8": True}
    g = math.gcd(abs(a), abs(b))
    ca, cb = a // g, b // g
    k_exp = 0
    if ca * ca - 2 * cb * cb < 0:
        ca, cb = mul_z2((ca, cb), (1, 1))
        k_exp -= 1
    sign_flip = -1 if ca < 0 else 1
    ca, cb = sign_flip * ca, sign_flip * cb
    while 2 * cb >= ca:
        ca, cb = mul_z2((ca, cb), (3, -2))
        k_exp += 2
    while 2 * cb <= -ca:
        ca, cb = mul_z2((ca, cb), (3, 2))
        k_exp -= 2
    conjugated = cb < 0
    base_tr = (ca, abs(cb))
    return {
        "gcd": g,
        "sign": sign_flip,
        "conjugated_base": conjugated,
        "base_track": base_tr,
        "unit_exp_k": k_exp,
        "abs_order": abs(k_exp),
        "passes_l03_bound_8": (g == 1 and abs(k_exp) <= 8),
    }


def divmod_z2(u: Coord, v: Coord) -> Tuple[Coord, Coord]:
    """Nearest-integer Euclidean division u == q*v + r in Z[sqrt(2)] with |N(r)| < |N(v)|."""
    nv = norm_z2(v)
    if nv == 0:
        raise ZeroDivisionError("Division by zero in Z[sqrt(2)].")
    num0 = u[0] * v[0] - 2 * u[1] * v[1]
    num1 = u[1] * v[0] - u[0] * v[1]
    if nv < 0:
        num0, num1, nv = -num0, -num1, -nv
    q0 = (2 * num0 + nv) // (2 * nv) if num0 >= 0 else -((2 * (-num0) + nv) // (2 * nv))
    q1 = (2 * num1 + nv) // (2 * nv) if num1 >= 0 else -((2 * (-num1) + nv) // (2 * nv))
    q = (q0, q1)
    qv = mul_z2(q, v)
    return q, (u[0] - qv[0], u[1] - qv[1])


def gcd_z2(u: Coord, v: Coord) -> Tuple[Coord, int]:
    """Euclidean GCD in Z[sqrt(2)], normalized into canonical Track_{|N|}."""
    steps = 0
    while v != (0, 0):
        _, r = divmod_z2(u, v)
        u, v = v, r
        steps += 1
    return reduce_to_track(*u), steps


def norm_3d_helix(pt: Coord3D) -> int:
    """2+1D Conical Helix norm N_3D(x, y, z) = x^2 + y^2 - 2*z^2."""
    return pt[0] * pt[0] + pt[1] * pt[1] - 2 * pt[2] * pt[2]


def conj_split_quat(q: SplitQuat) -> SplitQuat:
    """Split-quaternion involution conj(x, y, z, w) = (x, -y, -z, -w)."""
    return (q[0], -q[1], -q[2], -q[3])


def mul_split_quat(q1: SplitQuat, q2: SplitQuat) -> SplitQuat:
    """Associative, norm-multiplicative 4D Split-Quaternion product over Z[i, e] (k = i*e)."""
    x1, y1, z1, w1 = q1
    x2, y2, z2, w2 = q2
    return (
        x1 * x2 - y1 * y2 + 2 * z1 * z2 + 2 * w1 * w2,
        x1 * y2 + y1 * x2 - 2 * z1 * w2 + 2 * w1 * z2,
        x1 * z2 - y1 * w2 + z1 * x2 + w1 * y2,
        x1 * w2 + y1 * z2 - z1 * y2 + w1 * x2,
    )


def norm_split_quat(q: SplitQuat) -> int:
    """Split-Quaternion norm N(x, y, z, w) = x^2 + y^2 - 2*(z^2 + w^2)."""
    return q[0] * q[0] + q[1] * q[1] - 2 * (q[2] * q[2] + q[3] * q[3])


def split_quat_to_mat2(q: SplitQuat) -> Mat2x2:
    """Exact ring isomorphism Z[i, e] -> M_2(Z) with det(M(q)) == norm_split_quat(q)."""
    x, y, z, w = q
    return ((x + z - w, -y + z + w), (y + z + w, x - z + w))


def mat2_mul(m1: Mat2x2, m2: Mat2x2) -> Mat2x2:
    """2x2 integer matrix product."""
    return (
        (m1[0][0] * m2[0][0] + m1[0][1] * m2[1][0], m1[0][0] * m2[0][1] + m1[0][1] * m2[1][1]),
        (m1[1][0] * m2[0][0] + m1[1][1] * m2[1][0], m1[1][0] * m2[0][1] + m1[1][1] * m2[1][1]),
    )


def mat2_det(m: Mat2x2) -> int:
    """Determinant of 2x2 integer matrix."""
    return m[0][0] * m[1][1] - m[0][1] * m[1][0]


# ==============================================================================
# 2. BIDIRECTIONAL L02 CODEC & 6-MODE WIRE COMPRESSOR (INCLUDING MULTI-SPINE RLE)
# ==============================================================================

def step_forward(a: int, b: int) -> Tuple[int, Coord]:
    """DQF 6.1 L02 multiplication-free single forward step."""
    if (a & 1) == 0:
        return 0, (b, a >> 1)
    s = 1 - 2 * ((a < 0) ^ (b <= 0))
    d0 = (a ^ b) & 1
    return 1 + (1 - s) + d0, (s * b - (a >> 1), (s * a - b + 1) >> 1)


def step_inverse(op: int, c: int, d: int) -> Coord:
    """DQF 6.1 L02/L10 exact 1-to-1 inverse step for P0..P6."""
    if op == 0:
        return (d << 1, c)
    if 1 <= op <= 4:
        idx = op - 1
        s = 1 if (idx >> 1) == 0 else -1
        d0 = idx & 1
        return mul_z2(((c << 1) - 1, (d << 1) - d0), (1, s))
    if op == 5:
        return mul_z2((c, d), (3, 2))
    if op == 6:
        return mul_z2((c, d), (1, 1))
    raise ValueError(f"Unsupported inverse opcode: {op}")


def dyadic_cone_operator(a: int, b: int, d0: int) -> Coord:
    """Unit-Cancellation Operator R_{d0} = P6 o Psi_{d, s=+1} == (2*a - 1, 2*b - d0)."""
    if d0 not in (0, 1):
        raise ValueError("d0 must be 0 or 1.")
    return mul_z2(step_inverse(1 + d0, a, b), (-1, 1))


def encode_tape(a: int, b: int) -> List[int]:
    """Encode any (a, b) in Z^2 into a P7-terminated opcode tape [op_i, ..., 7]."""
    tape: List[int] = []
    cur = (a, b)
    while cur != (0, 0):
        op, cur = step_forward(*cur)
        tape.append(op)
    tape.append(7)
    return tape


def decode_tape(tape: Sequence[int]) -> Coord:
    """Reconstruct (a, b) in Z^2 deterministically from a P7-terminated opcode tape."""
    if not tape or tape[-1] != 7:
        raise ValueError("Valid DQF tape must terminate with P7 (7).")
    cur: Coord = (0, 0)
    for op in reversed(tape[:-1]):
        cur = step_inverse(op, *cur)
    return cur


def format_tape(tape: Sequence[int]) -> List[str]:
    """Convert integer opcodes [0..7] to symbolic names ['P0'..'P7']."""
    return [OPCODE_NAMES[op] for op in tape]


def crc_v2(tape: Sequence[int]) -> int:
    """Count of P0 divisions by sqrt(2)."""
    return sum(1 for op in tape if op == 0)


def lead_p0(tape: Sequence[int]) -> int:
    """Leading contiguous P0 count (exact Clifford+T sde cancellation exponent)."""
    c = 0
    for op in tape:
        if op == 0:
            c += 1
        else:
            break
    return c


def l_rad(tape: Sequence[int]) -> int:
    """Total sqrt(2)-Radix Depth: CRC_v2(Tape) + 2 * Count(P1..P4)."""
    return sum(1 if op == 0 else (2 if 1 <= op <= 4 else 0) for op in tape)


def _encode_uleb128(val: int) -> bytes:
    out = bytearray()
    tmp = val
    while True:
        b = tmp & 0x7F
        tmp >>= 7
        if tmp:
            out.append(b | 0x80)
        else:
            out.append(b)
            break
    return bytes(out)


def _decode_uleb128(blob: bytes, pos: int = 0) -> Tuple[int, int]:
    val, shift, n = 0, 0, len(blob)
    while True:
        if pos >= n or shift > 63:
            raise ValueError("Truncated or overflowing ULEB128 header.")
        b = blob[pos]
        pos += 1
        val |= (b & 0x7F) << shift
        if (b & 0x80) == 0:
            return val, pos
        shift += 7


def pack_prefix_1_3(tape: Sequence[int]) -> Tuple[bytes, int]:
    """Mode 0: Lossless 1/3-bit prefix wire packer (P0='0', P1..P4='1xx', P7=sentinel '1')."""
    if not tape or tape[-1] != 7:
        raise ValueError("Tape must end with P7 (7).")
    bits: List[int] = []
    for op in tape[:-1]:
        if op == 0:
            bits.append(0)
        elif 1 <= op <= 4:
            idx = op - 1
            bits.extend((1, (idx >> 1) & 1, idx & 1))
        else:
            raise ValueError("pack_prefix_1_3 supports canonical P0..P4 tapes.")
    bits.append(1)
    bit_len = len(bits)
    while len(bits) % 8 != 0:
        bits.append(0)
    out = bytearray()
    for i in range(0, len(bits), 8):
        byte = 0
        for b in bits[i:i + 8]:
            byte = (byte << 1) | b
        out.append(byte)
    return bytes(out), bit_len


def unpack_prefix_1_3(data: bytes) -> List[int]:
    """Unpack Mode 0 bytes back into [op_i, ..., 7]."""
    bits: List[int] = []
    for byte in data:
        for shift in range(7, -1, -1):
            bits.append((byte >> shift) & 1)
    while bits and bits[-1] == 0:
        bits.pop()
    if not bits:
        raise ValueError("Corrupt bitstream: missing P7 sentinel bit.")
    bits.pop()
    tape: List[int] = []
    i, n = 0, len(bits)
    while i < n:
        if bits[i] == 0:
            tape.append(0)
            i += 1
        else:
            if i + 2 >= n:
                raise ValueError("Truncated odd opcode in bitstream.")
            tape.append(1 + ((bits[i + 1] << 1) | bits[i + 2]))
            i += 3
    tape.append(7)
    return tape


def _predict_s(c: int, d: int, d0: int, dual_wedge: bool = False) -> int:
    """Zone-II (and optional S38 Mirror Zone-II') sign predictor for Mode 1 (`Pred-s`)."""
    u = (c << 1) - 1
    v = (d << 1) - d0
    if (u < 0) == (v < 0):
        au, av = abs(u), abs(v)
        if av <= au < (av << 1):
            return 1
        return -1
    if dual_wedge and v != 0:
        au, av = abs(u), abs(v)
        if (u < 0 and av <= au < (av << 1)) or (u > 0 and av < au < (av << 1)):
            return -1
    return 1


def _predict_s_dual_wedge(c: int, d: int, d0: int) -> int:
    """Rosetta S38 complete dual-wedge forced-sign predictor (Zone II + Mirror Zone II')."""
    return _predict_s(c, d, d0, dual_wedge=True)


def step_z2_dc_fwd(dc_pair: Tuple[int, int], amp20: int) -> Tuple[int, int]:
    """Rosetta S20 / S38 forward squeeze-film damper step: (-2, 2)*DC + (3, -2)*A."""
    a, b = int(dc_pair[0]), int(dc_pair[1])
    amp = int(amp20)
    return (-2 * a + 4 * b + 3 * amp, 2 * a - 2 * b - 2 * amp)


def step_z2_dc_rev(dc_pair: Tuple[int, int], amp20: int) -> Tuple[int, int]:
    """Rosetta S38 exact division-free Bennett time-reversal of S20 damper step."""
    na, nb = int(dc_pair[0]), int(dc_pair[1])
    amp = int(amp20)
    return ((na + 2 * nb + amp) >> 1, (na + nb - amp) >> 1)


_predict_s_zone2 = _predict_s


def pack_predictive_s(a: int, b: int) -> Tuple[bytes, int]:
    """Mode 1: Lossless Predictive-s Bit-Packer for dense Track_p & general coordinates."""
    cur = (a, b)
    ops_skeleton: List[Tuple[int, ...]] = []
    err_flags: List[int] = []
    while cur != (0, 0):
        ca, cb = cur
        if (ca & 1) == 0:
            ops_skeleton.append((0,))
            cur = (cb, ca >> 1)
        else:
            s = 1 - 2 * ((ca < 0) ^ (cb <= 0))
            d0 = (ca ^ cb) & 1
            nxt = (s * cb - (ca >> 1), (s * ca - cb + 1) >> 1)
            ops_skeleton.append((1, d0))
            err_flags.append(1 if (s != _predict_s(nxt[0], nxt[1], d0)) else 0)
            cur = nxt

    header = _encode_uleb128(len(ops_skeleton))
    bits: List[int] = []
    rev_ops = list(reversed(ops_skeleton))
    rev_errs = list(reversed(err_flags))
    odd_seen = 0
    for item in rev_ops:
        if item[0] == 0:
            bits.append(0)
        else:
            bits.append(1)
            if odd_seen % 16 == 0:
                chunk = rev_errs[odd_seen:odd_seen + 16]
                ones = [idx for idx, val in enumerate(chunk) if val == 1]
                if len(ones) == 0:
                    bits.append(0)
                elif len(ones) == 1:
                    idx = ones[0]
                    bits.extend((1, 0, (idx >> 3) & 1, (idx >> 2) & 1, (idx >> 1) & 1, idx & 1))
                else:
                    bits.extend((1, 1))
                    bits.extend(chunk + [0] * (16 - len(chunk)))
            bits.append(item[1])
            odd_seen += 1

    exact_bits = len(header) * 8 + len(bits)
    while len(bits) % 8 != 0:
        bits.append(0)
    payload = bytearray()
    for i in range(0, len(bits), 8):
        v = 0
        for bt in bits[i:i + 8]:
            v = (v << 1) | bt
        payload.append(v)
    return bytes(header + payload), exact_bits


def unpack_predictive_s(blob: bytes, max_gates: int = 200_000_000) -> Coord:
    """Unpack Mode 1 Predictive-s bytes back into exact (a, b) coordinates."""
    n_steps, pos = _decode_uleb128(blob, 0)
    if n_steps > max_gates:
        raise ValueError("Mode 1 gate bound exceeded.")
    bits: List[int] = []
    for byte in blob[pos:]:
        for sh in range(7, -1, -1):
            bits.append((byte >> sh) & 1)

    bi, odd_seen, n_bits = 0, 0, len(bits)
    cur: Coord = (0, 0)
    err_chunk = [0] * 16
    try:
        for _ in range(n_steps):
            flag = bits[bi]
            bi += 1
            if flag == 0:
                cur = (cur[1] << 1, cur[0])
            else:
                if odd_seen % 16 == 0:
                    h0 = bits[bi]
                    bi += 1
                    if h0 == 0:
                        err_chunk = [0] * 16
                    else:
                        h1 = bits[bi]
                        bi += 1
                        if h1 == 0:
                            idx = (bits[bi] << 3) | (bits[bi + 1] << 2) | (bits[bi + 2] << 1) | bits[bi + 3]
                            bi += 4
                            err_chunk = [1 if k == idx else 0 for k in range(16)]
                        else:
                            if bi + 16 > n_bits:
                                raise ValueError("Truncated Mode 1 Pred-s error bitmap.")
                            err_chunk = bits[bi:bi + 16]
                            bi += 16
                d0 = bits[bi]
                bi += 1
                s_hat = _predict_s(cur[0], cur[1], d0)
                s = -s_hat if err_chunk[odd_seen % 16] else s_hat
                cur = mul_z2(((cur[0] << 1) - 1, (cur[1] << 1) - d0), (1, s))
                odd_seen += 1
    except IndexError as exc:
        raise ValueError("Truncated Mode 1 Pred-s bitstream.") from exc
    return cur


def _ctz(x: int) -> int:
    return (x & -x).bit_length() - 1


def apply_p0_inv_run(c: int, d: int, run_len: int) -> Coord:
    """Execute `run_len` consecutive P0_inv steps in O(1) bit-shifts."""
    if run_len <= 0:
        return (c, d)
    m = run_len >> 1
    return (c << m, d << m) if (run_len & 1) == 0 else (d << (m + 1), c << m)


def encode_rle_runs(a: int, b: int) -> List[Tuple[int, int]]:
    """Encode (a, b) into run-length tuples [(op, count), ..., (7, 1)] via O(1) _ctz shifts."""
    runs: List[Tuple[int, int]] = []

    def _push(op: int, cnt: int = 1) -> None:
        if cnt <= 0:
            return
        if runs and runs[-1][0] == op:
            runs[-1] = (op, runs[-1][1] + cnt)
        else:
            runs.append((op, cnt))

    ca, cb = a, b
    while ca != 0 or cb != 0:
        if (ca & 1) == 0:
            if ca == 0:
                m = _ctz(cb)
                _push(0, 1 + (m << 1))
                ca, cb = cb >> m, 0
            elif cb == 0:
                m = _ctz(ca)
                _push(0, m << 1)
                ca, cb = ca >> m, 0
            else:
                ma, mb = _ctz(ca), _ctz(cb)
                m = ma if ma < mb else mb
                if m > 0:
                    _push(0, m << 1)
                    ca >>= m
                    cb >>= m
                if (ca & 1) == 0:
                    _push(0, 1)
                    ca, cb = cb, ca >> 1
        else:
            op, (ca, cb) = step_forward(ca, cb)
            _push(op, 1)
    _push(7, 1)
    return runs


def decode_rle_runs(runs: Sequence[Tuple[int, int]]) -> Coord:
    """Reconstruct (a, b) from RLE runs [(op, count), ..., (7, 1)] using O(1) P0 shifts."""
    if not runs or runs[-1] != (7, 1):
        raise ValueError("RLE runs must terminate with (7, 1).")
    cur: Coord = (0, 0)
    for op, cnt in reversed(runs[:-1]):
        if op == 0:
            cur = apply_p0_inv_run(cur[0], cur[1], cnt)
        else:
            for _ in range(cnt):
                cur = step_inverse(op, *cur)
    return cur


def pack_rle_seed_tape(a: int, b: int) -> Tuple[bytes, int]:
    """Mode 2: ULEB128 Leading RLE-P0 header + 1/3-bit tail packer."""
    runs = encode_rle_runs(a, b)
    lp0 = runs[0][1] if (runs and runs[0][0] == 0) else 0
    tail_runs = runs[1:] if lp0 > 0 else runs
    tail_tape: List[int] = []
    for op, cnt in tail_runs:
        tail_tape.extend([op] * cnt)
    hdr = _encode_uleb128(lp0)
    tail_bytes, tail_bits = pack_prefix_1_3(tail_tape)
    return hdr + tail_bytes, len(hdr) * 8 + tail_bits


def unpack_rle_seed_tape(blob: bytes, max_gates: int = 200_000_000) -> Coord:
    """Unpack Mode 2 ULEB128 Leading RLE-P0 bytes back into exact (a, b)."""
    if len(blob) < 2:
        raise ValueError("Invalid RLE-DQF blob.")
    lp0, pos = _decode_uleb128(blob, 0)
    tail = unpack_prefix_1_3(blob[pos:])
    if lp0 + len(tail) > max_gates:
        raise ValueError("Mode 2 gate bound exceeded.")
    cur = decode_tape(tail)
    return apply_p0_inv_run(cur[0], cur[1], lp0)


def pack_offset_rle_runs(runs: Sequence[Tuple[int, int]]) -> Tuple[bytes, int, Tuple[int, int]]:
    """Mode 3 helper: Pack single longest P0 spine via ULEB128(start_offset) + ULEB128(run_len)."""
    offset_cursor = 0
    best_s, best_l, best_idx = 0, 0, -1
    for idx, (op, cnt) in enumerate(runs):
        if op == 0 and cnt > best_l:
            best_s, best_l, best_idx = offset_cursor, cnt, idx
        offset_cursor += cnt
    spliced: List[int] = []
    for idx, (op, cnt) in enumerate(runs):
        if idx == best_idx and best_l > 0:
            continue
        spliced.extend([op] * cnt)
    off_hdr = _encode_uleb128(best_s if best_l > 0 else 0)
    len_hdr = _encode_uleb128(best_l)
    tail_b, tail_bits = pack_prefix_1_3(spliced)
    return off_hdr + len_hdr + tail_b, (len(off_hdr) + len(len_hdr)) * 8 + tail_bits, (best_s, best_l)


def pack_offset_rle_p0(tape: Sequence[int]) -> Tuple[bytes, int, Tuple[int, int]]:
    """Mode 3: Generalized ULEB128 Offset RLE-P0 Packer."""
    runs: List[Tuple[int, int]] = []
    for op in tape:
        if runs and runs[-1][0] == op:
            runs[-1] = (op, runs[-1][1] + 1)
        else:
            runs.append((op, 1))
    return pack_offset_rle_runs(runs)


def unpack_offset_rle_p0(blob: bytes, max_gates: int = 200_000_000) -> Coord:
    """Unpack Mode 3 Generalized ULEB128 Offset RLE-P0 bytes in O(1) shifts."""
    start_off, pos1 = _decode_uleb128(blob, 0)
    run_len, pos2 = _decode_uleb128(blob, pos1)
    spliced = unpack_prefix_1_3(blob[pos2:])
    if not spliced or spliced[-1] != 7 or start_off > len(spliced) - 1 or (run_len + len(spliced) > max_gates):
        raise ValueError("Corrupt or out-of-bounds Offset-RLE-P0 payload.")
    cur: Coord = (0, 0)
    for op in reversed(spliced[start_off:-1]):
        cur = step_inverse(op, *cur)
    cur = apply_p0_inv_run(cur[0], cur[1], run_len)
    for op in reversed(spliced[:start_off]):
        cur = step_inverse(op, *cur)
    return cur


def orbital_place_weight(d: int) -> Coord:
    """Radix-rho shell weight rho^d = (0, 1)^d in Z[sqrt(2)]."""
    half = 1 << (d >> 1)
    return (half, 0) if (d & 1) == 0 else (0, half)


def pack_pens_2shell(k0: int, sign: int, d: int, fold_to_track: bool = True) -> Tuple[bytes, int]:
    """Mode 4: 5-Byte PENS 2-Shell Epicycle Envelope (34 payload bits)."""
    if sign not in (1, -1):
        raise ValueError("sign must be +1 or -1.")
    flags = (1 if fold_to_track else 0) | (2 if sign < 0 else 0)
    return bytes([4]) + struct.pack(">BhH", flags, k0, d), 34


def unpack_pens_2shell(body: bytes) -> Coord:
    """Unpack Mode 4 5-byte PENS 2-shell body back into exact (a, b)."""
    if len(body) != 5:
        raise ValueError("Invalid PENS 2-shell payload.")
    flags, k0, d = struct.unpack(">BhH", body)
    fold_to_track = bool(flags & 1)
    sign = -1 if (flags & 2) else 1
    u_pt = pow_z2((1, 1), k0)
    r_pt = orbital_place_weight(d)
    z = (u_pt[0] + sign * r_pt[0], u_pt[1] + sign * r_pt[1])
    return reduce_to_track(*z) if fold_to_track else z


def pack_multi_spine_rle_runs(
    runs: Sequence[Tuple[int, int]], min_spine_len: int = 8
) -> Tuple[bytes, int, int]:
    """
    Mode 5 (Discovery 34): Multi-Spine ULEB128 RLE-P0 Packer for Cyclotomic / Multi-Shell Primes.
    Splices out ALL P0 runs of length >= `min_spine_len` as `(delta_offset, run_len)` ULEB128 pairs.
    Collapses 1,024-bit Phi_24(2^128) Goldilocks-family tracks from 808b down to ~72b!
    """
    spines: List[Tuple[int, int]] = []
    spliced: List[int] = []
    prev_pos = 0
    for op, cnt in runs:
        if op == 0 and cnt >= min_spine_len:
            cur_pos = len(spliced)
            spines.append((cur_pos - prev_pos, cnt))
            prev_pos = cur_pos
        else:
            spliced.extend([op] * cnt)
    hdr = bytearray(_encode_uleb128(len(spines)))
    for d_off, r_len in spines:
        hdr.extend(_encode_uleb128(d_off))
        hdr.extend(_encode_uleb128(r_len))
    tail_b, tail_bits = pack_prefix_1_3(spliced)
    return bytes(hdr) + tail_b, len(hdr) * 8 + tail_bits, len(spines)


def unpack_multi_spine_rle_p0(blob: bytes, max_gates: int = 200_000_000) -> Coord:
    """Unpack Mode 5 Multi-Spine ULEB128 RLE-P0 bytes in O(1) shifts per spine."""
    n_spines, pos = _decode_uleb128(blob, 0)
    if n_spines == 0 or n_spines > 2048:
        raise ValueError("Invalid Mode 5 spine count.")
    abs_positions: List[Tuple[int, int]] = []
    acc_pos, total_rle = 0, 0
    for _ in range(n_spines):
        d_off, pos = _decode_uleb128(blob, pos)
        r_len, pos = _decode_uleb128(blob, pos)
        acc_pos += d_off
        total_rle += r_len
        abs_positions.append((acc_pos, r_len))
    spliced = unpack_prefix_1_3(blob[pos:])
    if (
        not spliced
        or spliced[-1] != 7
        or (total_rle + len(spliced) > max_gates)
        or (abs_positions and abs_positions[-1][0] > len(spliced) - 1)
    ):
        raise ValueError("Corrupt or out-of-bounds Multi-Spine RLE-P0 payload.")

    reconstructed_runs: List[Tuple[int, int]] = []
    sp_idx = 0
    for idx, op in enumerate(spliced):
        while sp_idx < n_spines and abs_positions[sp_idx][0] == idx:
            reconstructed_runs.append((0, abs_positions[sp_idx][1]))
            sp_idx += 1
        reconstructed_runs.append((op, 1))
    return decode_rle_runs(reconstructed_runs)


def pack_mersenne_track(p_exp: int) -> Tuple[bytes, str, int]:
    """Closed-form O(1) Mode 3 Offset-RLE-P0 packer for Track_{2^P - 1}."""
    if p_exp < 3 or (p_exp & 1) == 0:
        raise ValueError("p_exp must be an odd integer >= 3.")
    b3, bits3, _ = pack_offset_rle_runs([(1, 1), (0, p_exp - 2), (4, 1), (7, 1)])
    return bytes([3]) + b3, "Offset-RLE-P0", bits3


def pack_auto(a: int, b: int) -> Tuple[bytes, str, int]:
    """Auto-Selecting DQF 6.1 (v3.8) Wire Envelope across Modes 0, 1, 2, 3, and 5."""
    runs = encode_rle_runs(a, b)
    total_ops = sum(cnt for _, cnt in runs)
    long_p0_total = sum(cnt for op, cnt in runs if op == 0 and cnt >= 8)
    long_p0_count = sum(1 for op, cnt in runs if op == 0 and cnt >= 8)

    if total_ops > 16384 and (total_ops - long_p0_total) <= 2048:
        cands_fast: List[Tuple[int, bytes, str, int]] = []
        if runs and runs[0][0] == 0:
            lp0 = runs[0][1]
            tail_t = [op for op, cnt in runs[1:] for _ in range(cnt)]
            hdr2 = _encode_uleb128(lp0)
            tb2, tbits2 = pack_prefix_1_3(tail_t)
            cands_fast.append((2, hdr2 + tb2, "RLE-P0", len(hdr2) * 8 + tbits2))
        if long_p0_count == 1:
            b3, bits3, _ = pack_offset_rle_runs(runs)
            cands_fast.append((3, b3, "Offset-RLE-P0", bits3))
        if long_p0_count >= 2:
            b5, bits5, _ = pack_multi_spine_rle_runs(runs)
            cands_fast.append((5, b5, "Multi-RLE-P0", bits5))
        mode_id, best_blob, mode_name, p_bits = min(cands_fast, key=lambda x: (len(x[1]), x[3]))
        return bytes([mode_id]) + best_blob, mode_name, p_bits

    tape = [op for op, cnt in runs for _ in range(cnt)]
    b0, bits0 = pack_prefix_1_3(tape)
    b1, bits1 = pack_predictive_s(a, b)
    candidates: List[Tuple[int, bytes, str, int]] = [
        (0, b0, "1/3-Bit", bits0),
        (1, b1, "Pred-s", bits1),
    ]
    if runs and runs[0][0] == 0:
        lp0 = runs[0][1]
        hdr2 = _encode_uleb128(lp0)
        tail_b, tail_bits = pack_prefix_1_3(tape[lp0:])
        candidates.append((2, hdr2 + tail_b, "RLE-P0", len(hdr2) * 8 + tail_bits))

    b3, bits3, (_, rlen) = pack_offset_rle_runs(runs)
    if rlen >= 12:
        candidates.append((3, b3, "Offset-RLE-P0", bits3))

    if long_p0_count >= 2:
        b5, bits5, _ = pack_multi_spine_rle_runs(runs)
        candidates.append((5, b5, "Multi-RLE-P0", bits5))

    mode_id, best_blob, mode_name, p_bits = min(candidates, key=lambda x: (len(x[1]), x[3]))
    return bytes([mode_id]) + best_blob, mode_name, p_bits


def unpack_auto(framed_blob: bytes, max_gates: int = 200_000_000) -> Coord:
    """Decode any framed DQF 6.1 wire blob (Modes 0..5) back to exact (a, b)."""
    if len(framed_blob) < 2:
        raise ValueError("Invalid framed DQF 6.1 blob.")
    mode_id, body = framed_blob[0], framed_blob[1:]
    if mode_id == 0:
        ops = unpack_prefix_1_3(body)
        if len(ops) > max_gates:
            raise ValueError("Mode 0 gate bound exceeded.")
        return decode_tape(ops)
    if mode_id == 1:
        return unpack_predictive_s(body, max_gates=max_gates)
    if mode_id == 2:
        return unpack_rle_seed_tape(body, max_gates=max_gates)
    if mode_id == 3:
        return unpack_offset_rle_p0(body, max_gates=max_gates)
    if mode_id == 4:
        return unpack_pens_2shell(body)
    if mode_id == 5:
        return unpack_multi_spine_rle_p0(body, max_gates=max_gates)
    raise ValueError(f"Unknown DQF 6.1 wire mode: {mode_id}")


# ==============================================================================
# 3. SPIRO_SEED, L03 GOLDBACH, CORNACCHIA_TRACK_Z2 & O(1) SQRT_PELL SPLITTER
# ==============================================================================

class SpiroSeedEngine:
    """DQF 6.1 L12 Self-Seeding Prime Rotor Engine (`Spiro_Seed`)."""

    def __init__(self, preload_limit: int = 10000) -> None:
        self.limit = 2
        self.primes: List[int] = [2]
        self._collisions: Dict[int, List[int]] = {}
        self._cursor = 3
        if preload_limit >= 3:
            self.extend_to(preload_limit)

    def extend_to(self, new_limit: int) -> List[int]:
        while self._cursor <= new_limit:
            r = self._cursor
            if r not in self._collisions:
                self.primes.append(r)
                self._collisions[r * r] = [r << 1]
            else:
                for step in self._collisions.pop(r):
                    nxt = r + step
                    self._collisions.setdefault(nxt, []).append(step)
            self._cursor += 2
        self.limit = max(self.limit, new_limit)
        return self.primes

    def passes_rotor_sieve(self, n: int, max_rotor: Optional[int] = None) -> bool:
        if (n & 1) == 0:
            return n == 2
        bound = min(math.isqrt(n), max_rotor if max_rotor is not None else self.limit)
        if bound > self.limit:
            self.extend_to(bound)
        for p in self.primes[1:]:
            if p > bound:
                break
            if n % p == 0:
                return n == p
        return True


def decompose_l03_sector_goldbach(
    even_n: int, spiro: Optional[SpiroSeedEngine] = None
) -> Optional[Dict[str, object]]:
    """
    Discovery 36 (L03 Sector-Goldbach Partition):
      - 2n % 8 in {0, 2, 6} (guaranteed for all 2n > 458): splits 2n = p_split + q_split.
      - 2n % 8 == 4 (guaranteed for all 2n >= 12)        : splits 2n = p_split + q_inert.
    """
    if even_n < 4 or (even_n & 1) != 0:
        raise ValueError("even_n must be an even integer >= 4.")
    engine = spiro if spiro is not None else SpiroSeedEngine(max(1000, even_n))
    if even_n > engine.limit:
        engine.extend_to(even_n)
    prime_set = set(engine.primes)
    need_split_q = (even_n % 8) in (0, 2, 6)
    for p in engine.primes[1:]:
        if p >= even_n:
            break
        if (p % 8) not in (1, 7):
            continue
        q = even_n - p
        if q in prime_set and q >= 3:
            q_is_split = (q % 8) in (1, 7)
            if need_split_q and q_is_split:
                return {"even_n": even_n, "mode": "split+split", "p_split": p, "q_partner": q}
            if (not need_split_q) and (not q_is_split):
                return {"even_n": even_n, "mode": "split+inert", "p_split": p, "q_partner": q}
    return None


def is_non_power(n: int) -> bool:
    """Arbitrary-precision check that N != r^m for all m >= 2."""
    if n < 4:
        return True
    max_m = n.bit_length()
    for m in range(2, max_m + 1):
        if m == 2:
            r = math.isqrt(n)
            if r * r == n:
                return False
            continue
        lo = 1 << max(0, (max_m - 1) // m)
        hi = 1 << ((max_m + m - 1) // m)
        while lo <= hi:
            mid = (lo + hi) >> 1
            val = mid ** m
            if val == n:
                return False
            if val < n:
                lo = mid + 1
            else:
                hi = mid - 1
    return True


def extract_power_base(n: int) -> Tuple[int, int]:
    """Return (base, exp) with maximal exp >= 1 such that base^exp == n."""
    if n < 4:
        return (n, 1)
    max_m = n.bit_length()
    for m in range(max_m, 1, -1):
        if m == 2:
            r = math.isqrt(n)
            if r * r == n:
                return (r, 2)
            continue
        lo = 1 << max(0, (max_m - 1) // m)
        hi = 1 << ((max_m + m - 1) // m)
        while lo <= hi:
            mid = (lo + hi) >> 1
            val = mid ** m
            if val == n:
                return (mid, m)
            if val < n:
                lo = mid + 1
            else:
                hi = mid - 1
    return (n, 1)


def is_prime_fast_crypto(n: int, spiro: Optional[SpiroSeedEngine] = None) -> bool:
    """Baillie-PSW-class primality test (Spiro_Seed + Base-2 MR + Z[sqrt(2)] Frobenius)."""
    if n == 2:
        return True
    if n < 3 or (n & 1) == 0:
        return False
    if spiro is not None and not spiro.passes_rotor_sieve(n, max_rotor=spiro.limit):
        return False
    d, s = n - 1, 0
    while (d & 1) == 0:
        d >>= 1
        s += 1
    x = pow(2, d, n)
    if x != 1 and x != n - 1:
        for _ in range(s - 1):
            x = (x * x) % n
            if x == n - 1:
                break
        else:
            return False
    target_b = 1 if (n % 8 in (1, 7)) else (n - 1)
    return mod_pow_z2((3, 1), n, n) == (3 % n, target_b % n)


def sqrt_mod_p(a: int, p: int) -> Optional[int]:
    """Tonelli-Shanks modular square root x^2 == a (mod p)."""
    a %= p
    if a == 0:
        return 0
    if pow(a, (p - 1) >> 1, p) != 1:
        return None
    if p % 4 == 3:
        return pow(a, (p + 1) >> 2, p)
    if p % 8 == 5:
        v = pow(2 * a, (p - 5) >> 3, p)
        i = (2 * a * v * v) % p
        return (a * v * (i - 1)) % p
    q, s = p - 1, 0
    while (q & 1) == 0:
        q >>= 1
        s += 1
    z = 3
    while pow(z, (p - 1) >> 1, p) == 1:
        z += 1
    m, c, t, r = s, pow(z, q, p), pow(a, q, p), pow(a, (q + 1) >> 1, p)
    while t != 1:
        i, temp = 1, (t * t) % p
        while temp != 1:
            temp = (temp * temp) % p
            i += 1
        b = pow(c, 1 << (m - i - 1), p)
        m, c, t, r = i, (b * b) % p, (t * b * b) % p, (r * b) % p
    return r


def cornacchia_track_z2(p: int) -> Tuple[Coord, int]:
    """O(log p) Z[sqrt(2)] Cornacchia Track_p solver for arbitrary split primes."""
    if p % 8 not in (1, 7):
        raise ValueError(f"p={p} is not in the split sector {{1, 7}} mod 8.")
    x = sqrt_mod_p(2, p)
    if x is None:
        raise ValueError(f"2 is not a quadratic residue mod {p}.")
    if x > (p >> 1):
        x = p - x
    tr, steps = gcd_z2((x, 1), (p, 0))
    if norm_z2(tr) != p:
        raise ValueError(f"Failed to isolate Track_p for {p}.")
    return tr, steps


def compute_track_n(n: int, stop_after: Optional[int] = None) -> List[Coord]:
    """DQF 6.1 L11 Track_N solver (auto-switches to O(log p) cornacchia_track_z2 above 10^10)."""
    if n < 3 or (n & 1) == 0:
        return []
    if n > 10**10 and n % 8 in (1, 7) and is_prime_fast_crypto(n) and is_non_power(n):
        tr, _ = cornacchia_track_z2(n)
        return [tr]
    tracks: List[Coord] = []
    limit = math.isqrt((n - 1) >> 1)
    for b in range(1, limit + 1):
        a2 = n + 2 * b * b
        a = math.isqrt(a2)
        if a * a == a2 and math.gcd(a, b) == 1:
            tracks.append((a, b))
            if stop_after is not None and len(tracks) >= stop_after:
                break
    return tracks


def extract_track_sqrt_pell(x_prod: int, y_prod: int, f_other: int, f_target: int) -> Optional[Coord]:
    """Two-Candidate O(1) Zero-Division Sqrt_Pell Track Extractor."""
    if f_other <= 0 or f_target <= 1 or x_prod % f_other != 0 or y_prod % f_other != 0:
        return None
    a0, b0 = reduce_to_track(x_prod // f_other, y_prod // f_other)
    for cand_a, cand_b in ((a0, b0), mul_z2((a0, b0), (3, 2))):
        num = cand_a + f_target
        if (num & 1) == 0 and num > 0:
            r = math.isqrt(num >> 1)
            if r * r == (num >> 1) and r > 0 and cand_b % (2 * r) == 0:
                tr = reduce_to_track(r, cand_b // (2 * r))
                if norm_z2(tr) == f_target and math.gcd(tr[0], tr[1]) == 1:
                    return tr
    return None


def crack_composite_tracks(n: int, tracks: Optional[Sequence[Coord]] = None) -> Optional[Dict[str, object]]:
    """Hybrid L11 Factoring & O(1) Sqrt_Pell / O(log p) gcd_z2 Track Extractor."""
    tr = list(tracks) if tracks is not None else compute_track_n(n, stop_after=2)
    if len(tr) < 2:
        return None
    (a1, b1), (a2, b2) = tr[0], tr[1]
    p1 = math.gcd(abs(a1 * b2 - a2 * b1), n)
    p2 = math.gcd(a1 * b2 + a2 * b1, n)
    if p1 > 1 and p2 > 1 and p1 * p2 == n:
        pi2 = extract_track_sqrt_pell(a1 * a2 - 2 * b1 * b2, a2 * b1 - a1 * b2, p1, p2)
        pi1 = extract_track_sqrt_pell(a1 * a2 + 2 * b1 * b2, a1 * b2 + a2 * b1, p2, p1)
        if pi1 is not None and pi2 is not None:
            return {"n": n, "factors": (p1, p2), "factor_tracks": (pi1, pi2), "method": "O(1)_Sqrt_Pell", "gcd_z2_steps": (0, 0)}
    pi1, steps1 = gcd_z2((a1, b1), (p1, 0))
    pi2, steps2 = gcd_z2((a1, b1), (p2, 0))
    return {"n": n, "factors": (p1, p2), "factor_tracks": (pi1, pi2), "method": "O(log_p)_gcd_z2", "gcd_z2_steps": (steps1, steps2)}


def crack_all_prime_tracks(
    n: int, tracks: Optional[Sequence[Coord]] = None, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[int, Coord]:
    """Recursively decompose multi-prime & prime-power split composites into atomic Track_p."""
    engine = spiro if spiro is not None else SpiroSeedEngine(5000)
    all_tr = list(tracks) if tracks is not None else compute_track_n(n)
    if not all_tr:
        return {}
    base_track = all_tr[0]
    blocks: Set[int] = {n}
    for other in all_tr[1:]:
        for d_cand in (
            math.gcd(abs(base_track[0] * other[1] - other[0] * base_track[1]), n),
            math.gcd(base_track[0] * other[1] + other[0] * base_track[1], n),
        ):
            if d_cand <= 1 or d_cand >= n:
                continue
            refined: Set[int] = set()
            for blk in blocks:
                g = math.gcd(blk, d_cand)
                if 1 < g < blk:
                    refined.update((g, blk // g))
                else:
                    refined.add(blk)
            blocks = refined

    atomic_blocks = [b for b in blocks if all(b == b2 or b % b2 != 0 for b2 in blocks)]
    certified_primes: Dict[int, Coord] = {}
    queue = deque(atomic_blocks)
    while queue:
        blk = queue.popleft()
        if blk <= 2:
            continue
        root_b, exp_b = extract_power_base(blk)
        if exp_b > 1:
            queue.append(root_b)
            continue
        if is_prime_fast_crypto(blk, engine):
            tr_p: Optional[Coord] = None
            if len(all_tr) >= 2 and n % blk == 0:
                cof = n // blk
                if math.gcd(blk, cof) == 1:
                    for ot in all_tr[1:]:
                        ym = ot[0] * base_track[1] - base_track[0] * ot[1]
                        yp = base_track[0] * ot[1] + ot[0] * base_track[1]
                        if math.gcd(abs(ym), n) == cof:
                            tr_p = extract_track_sqrt_pell(base_track[0] * ot[0] - 2 * base_track[1] * ot[1], ym, cof, blk)
                            break
                        if math.gcd(yp, n) == cof:
                            tr_p = extract_track_sqrt_pell(base_track[0] * ot[0] + 2 * base_track[1] * ot[1], yp, cof, blk)
                            break
            if tr_p is None:
                tr_p, _ = gcd_z2(base_track, (blk, 0))
            if norm_z2(tr_p) == blk:
                certified_primes[blk] = tr_p
        else:
            sub_trs = compute_track_n(blk, stop_after=2)
            if len(sub_trs) >= 2:
                res = crack_composite_tracks(blk, sub_trs)
                if res is not None:
                    queue.extend(res["factors"])
    return certified_primes


def is_prime_dqf_exact(r: int, spiro: Optional[SpiroSeedEngine] = None) -> bool:
    """Exact DQF 6.1 L11/L12 deterministic primality certificate."""
    if r == 2:
        return True
    if r < 3 or (r & 1) == 0:
        return False
    expected_b = 1 if (r % 8 in (1, 7)) else (r - 1)
    if mod_pow_z2((3, 1), r, r) != (3 % r, expected_b % r) or not is_non_power(r):
        return False
    if r % 8 in (1, 7):
        return len(compute_track_n(r, stop_after=2)) == 1
    engine = spiro if spiro is not None else SpiroSeedEngine(math.isqrt(r))
    return engine.passes_rotor_sieve(r)


# ==============================================================================
# 4. CYCLOTOMIC Phi_{8m}(X) TOWER, NESTED ORBITS, PENS & HILBERT-90
# ==============================================================================

_BASE_CYCLOTOMIC_POLYS: Dict[int, Tuple[Tuple[Tuple[int, int], ...], Tuple[Tuple[int, int], ...]]] = {
    8:  (((2, 1), (0, 1)), ((1, 1),)),
    24: (((4, 1), (2, 1), (0, 1)), ((3, 1), (1, 1))),
    40: (((8, 1), (6, 1), (4, -1), (2, 1), (0, 1)), ((7, 1), (1, 1))),
    56: (((12, 1), (10, 1), (8, -1), (6, -1), (4, -1), (2, 1), (0, 1)), ((11, 1), (7, -1), (5, -1), (1, 1))),
    72: (((12, 1), (6, 1), (0, 1)), ((9, 1), (3, 1))),
    88: (
        ((20, 1), (18, 1), (16, -1), (14, -1), (12, 1), (10, 1), (8, 1), (6, -1), (4, -1), (2, 1), (0, 1)),
        ((19, 1), (15, -1), (11, 1), (9, 1), (5, -1), (1, 1)),
    ),
    120: (
        ((16, 1), (14, 1), (12, 2), (10, 3), (8, 3), (6, 3), (4, 2), (2, 1), (0, 1)),
        ((15, 1), (13, 1), (11, 2), (9, 2), (7, 2), (5, 2), (3, 1), (1, 1)),
    ),
}


def _mobius_int(n: int) -> int:
    if n == 1:
        return 1
    cnt = 0
    d = 2
    x = n
    while d * d <= x:
        if x % d == 0:
            x //= d
            if x % d == 0:
                return 0
            cnt += 1
        d += 1
    if x > 1:
        cnt += 1
    return -1 if (cnt & 1) else 1


def synthesize_cyclotomic_z2_poly(core: int) -> Tuple[Tuple[Tuple[int, int], ...], Tuple[Tuple[int, int], ...]]:
    """
    Universal Mobius-Chebyshev Z[sqrt(2)][X] Synthesizer for ANY odd core M = core // 8 (core == 8*M, M odd >= 1).
    Factors Phi_{8M}(X) = A_{8M}(X)^2 - 2*B_{8M}(X)^2 via exact division of F_d(X) = X^(2d) - chi_8(d)*sqrt(2)*X^d + 1
    in Z[sqrt(2)][X] with Zero-P5 canonical orientation (0 < 2*B(X) < A(X) for all X >= 2).
    """
    if core < 8 or (core & 7) != 0 or ((core // 8) & 1) == 0:
        raise ValueError("synthesize_cyclotomic_z2_poly requires core == 8 * M with odd M >= 1.")
    if core in _BASE_CYCLOTOMIC_POLYS:
        return _BASE_CYCLOTOMIC_POLYS[core]

    def _trim(p_arr: List[Tuple[int, int]]) -> List[Tuple[int, int]]:
        while len(p_arr) > 1 and p_arr[-1] == (0, 0):
            p_arr.pop()
        return p_arr

    def _mul_z2(u: Tuple[int, int], v: Tuple[int, int]) -> Tuple[int, int]:
        return (u[0] * v[0] + 2 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])

    def _poly_mul(p_a: List[Tuple[int, int]], p_b: List[Tuple[int, int]]) -> List[Tuple[int, int]]:
        out = [(0, 0)] * (len(p_a) + len(p_b) - 1)
        for i, pi in enumerate(p_a):
            if pi == (0, 0):
                continue
            for j, qj in enumerate(p_b):
                if qj == (0, 0):
                    continue
                pr = _mul_z2(pi, qj)
                cur = out[i + j]
                out[i + j] = (cur[0] + pr[0], cur[1] + pr[1])
        return _trim(out)

    def _poly_div_exact(num_p: List[Tuple[int, int]], den_p: List[Tuple[int, int]]) -> List[Tuple[int, int]]:
        rem = list(num_p)
        den = _trim(list(den_p))
        d_deg = len(den) - 1
        if len(rem) < len(den):
            return [(0, 0)]
        quo = [(0, 0)] * (len(rem) - d_deg)
        for k in range(len(rem) - 1, d_deg - 1, -1):
            lead = rem[k]
            if lead != (0, 0):
                s = k - d_deg
                quo[s] = lead
                for j in range(len(den)):
                    pr = _mul_z2(lead, den[j])
                    cur = rem[s + j]
                    rem[s + j] = (cur[0] - pr[0], cur[1] - pr[1])
        if any(c != (0, 0) for c in rem):
            raise ArithmeticError(f"Non-exact Z[sqrt(2)][X] cyclotomic division for core={core}")
        return _trim(quo)

    m_odd = core // 8
    num_poly: List[Tuple[int, int]] = [(1, 0)]
    den_poly: List[Tuple[int, int]] = [(1, 0)]
    for d in range(1, m_odd + 1):
        if m_odd % d != 0:
            continue
        mu = _mobius_int(m_odd // d)
        if mu == 0:
            continue
        chi8 = 1 if (d & 7) in (1, 7) else -1
        fd = [(0, 0)] * (2 * d + 1)
        fd[0] = (1, 0)
        fd[d] = (0, -chi8)
        fd[2 * d] = (1, 0)
        if mu == 1:
            num_poly = _poly_mul(num_poly, fd)
        else:
            den_poly = _poly_mul(den_poly, fd)
    psi = _poly_div_exact(num_poly, den_poly)
    b_lead = 0
    for _, b_c in reversed(psi):
        if b_c != 0:
            b_lead = b_c
            break
    if b_lead < 0:
        psi = [(a_c, -b_c) for (a_c, b_c) in psi]
    a_terms = tuple((deg, psi[deg][0]) for deg in range(len(psi) - 1, -1, -1) if psi[deg][0] != 0)
    b_terms = tuple((deg, psi[deg][1]) for deg in range(len(psi) - 1, -1, -1) if psi[deg][1] != 0)
    _BASE_CYCLOTOMIC_POLYS[core] = (a_terms, b_terms)
    return a_terms, b_terms


def cyclotomic_cone_track(n_index: int, x_val: int) -> Dict[str, object]:
    """
    Discovery 33 & S29: Closed-Form Zero-P5 Canonical Track (A_{8m}(X), B_{8m}(X)) for ALL
    Cyclotomic Polynomials Phi_{n_index}(X) (8 | n_index), including arbitrary odd cores M and 2^r dyadic lifts!
    """
    if n_index < 8 or (n_index & 7) != 0:
        raise ValueError("cyclotomic_cone_track requires 8 | n_index (n_index >= 8).")
    if x_val < 2:
        raise ValueError("Requires x_val >= 2 for Zero-P5 canonical cone ordering.")
    # Factor n_index = (8 * odd_core) * 2^r -> Phi_{n_index}(X) == Phi_{8*odd_core}(X^(2^r))
    core = n_index
    shift_r = 0
    while (core % 16) == 0:
        core >>= 1
        shift_r += 1
    a_terms, b_terms = synthesize_cyclotomic_z2_poly(core)
    x_eff = x_val ** (1 << shift_r)
    a_coord = sum(coeff * (x_eff ** deg) for deg, coeff in a_terms)
    b_coord = sum(coeff * (x_eff ** deg) for deg, coeff in b_terms)
    n_val = a_coord * a_coord - 2 * b_coord * b_coord
    sqrt2_mod = None
    if core == 24:
        sqrt2_mod = (x_eff ** 3 + x_eff - x_eff ** 5) % n_val
    elif core == 40:
        sqrt2_mod = (x_eff ** 5 - x_eff ** 15) % n_val
    elif core == 120:
        sqrt2_mod = (x_eff ** 15 + x_eff ** 5 - x_eff ** 25) % n_val
    return {
        "n_index": n_index,
        "x_val": x_val,
        "track": (a_coord, b_coord),
        "norm": n_val,
        "zero_p5_canonical": (0 < 2 * b_coord < a_coord and math.gcd(a_coord, b_coord) == 1),
        "closed_form_sqrt2_mod": sqrt2_mod,
    }


class NestedEpicycleOrbit:
    """D-layer CRT Split-Prime Phase-Orbit Seeder on T_{k, b}."""

    def __init__(self, k_gen: int, depth: int = 6, spiro: Optional[SpiroSeedEngine] = None) -> None:
        engine = spiro if spiro is not None else SpiroSeedEngine(10000)
        self.k_gen = k_gen
        self.a_k = (1 << (k_gen + 1)) + 1
        cone_max_b = 1 << k_gen
        split_p = [p for p in engine.primes[1:] if p % 8 in (1, 7)]
        self.rings: List[int] = []
        self.P = 1
        for p in split_p:
            if len(self.rings) >= depth or (self.P * p) >= cone_max_b:
                break
            self.rings.append(p)
            self.P *= p
        self.depth = len(self.rings)
        self.safe_detents: List[List[int]] = []
        self.basis_vectors: List[int] = []
        for p in self.rings:
            ak_mod = self.a_k % p
            if ak_mod == 0:
                safe = list(range(1, p))
            else:
                s2 = sqrt_mod_p(2, p)
                assert s2 is not None
                f1 = (ak_mod * pow(s2, -1, p)) % p
                f2 = (p - f1) % p
                safe = [r for r in range(p) if r != f1 and r != f2]
            self.safe_detents.append(safe)
            mj = self.P // p
            self.basis_vectors.append(mj * pow(mj, -1, p))
        self.indices = [0] * self.depth
        self.winding = 0
        self.b_base = sum(self.safe_detents[j][0] * self.basis_vectors[j] for j in range(self.depth)) % self.P if self.depth > 0 else 1

    def next_seed(self) -> int:
        if self.depth == 0:
            self.winding += 1
            return self.winding
        val = self.b_base + self.winding * self.P
        carried = True
        for j in range(self.depth - 1, -1, -1):
            sf = self.safe_detents[j]
            old_t = sf[self.indices[j]]
            self.indices[j] += 1
            if self.indices[j] < len(sf):
                self.b_base = (self.b_base + (sf[self.indices[j]] - old_t) * self.basis_vectors[j]) % self.P
                carried = False
                break
            self.indices[j] = 0
            self.b_base = (self.b_base + (sf[0] - old_t) * self.basis_vectors[j]) % self.P
        if carried:
            self.winding += 1
        return val if val != 0 else self.next_seed()


def generate_dyadic_cone_primes(
    k_gen: int = 127, max_b_scan: int = 5000, count: int = 5, orbit_depth: int = 6, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[str, object]:
    """Zero-P5 Dyadic Fermat-Cone Generator T_{k, b} = (2^(k+1) + 1, b)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    a_k = (1 << (k_gen + 1)) + 1
    orbit = NestedEpicycleOrbit(k_gen=k_gen, depth=orbit_depth, spiro=engine) if orbit_depth > 0 else None
    max_ring = orbit.rings[-1] if (orbit and orbit.rings) else 2
    split_rotors: List[Tuple[int, int, int]] = []
    for p in engine.primes[1:]:
        if p <= max_ring:
            continue
        if p > 3000:
            break
        if p % 8 in (1, 7):
            ak_m = a_k % p
            if ak_m == 0:
                split_rotors.append((p, 0, 0))
            else:
                s2 = sqrt_mod_p(2, p)
                assert s2 is not None
                f1 = (ak_m * pow(s2, -1, p)) % p
                split_rotors.append((p, f1, p - f1))
    direct_primes: List[Dict[str, object]] = []
    for step_i in range(1, max_b_scan + 1):
        b = orbit.next_seed() if orbit is not None else step_i
        if b > (1 << k_gen):
            break
        if any((b % p) in (f1, f2) for p, f1, f2 in split_rotors):
            continue
        g = math.gcd(a_k, b)
        pa, pb = a_k // g, b // g
        cand_n = pa * pa - 2 * pb * pb
        if cand_n > 2 and is_prime_fast_crypto(cand_n, spiro=None) and is_non_power(cand_n):
            tape = encode_tape(pa, pb)
            blob, wmode, pbits = pack_auto(pa, pb)
            direct_primes.append({
                "prime": cand_n, "bits": cand_n.bit_length(), "k": k_gen, "b": b, "track": (pa, pb),
                "tape_ops": len(tape), "crc_v2": crc_v2(tape), "l_rad": l_rad(tape),
                "wire_mode": wmode, "packed_bytes": blob, "payload_bits": pbits,
            })
            if len(direct_primes) >= count:
                break
    return {"k": k_gen, "a_k": a_k, "orbit_depth": orbit_depth, "direct_primes": direct_primes}


def encode_naf_sqrt2(a: int, b: int) -> List[int]:
    """Bijective 2-Strand Radix-rho Non-Adjacent Form (c_d in {-1, 0, +1}, c_d*c_{d+2} == 0)."""
    digits: List[int] = []
    ca, cb = a, b
    while ca != 0 or cb != 0:
        d = (2 - (ca & 3)) if (ca & 1) != 0 else 0
        digits.append(d)
        ca, cb = cb, (ca - d) >> 1
    return digits or [0]


def decode_naf_sqrt2(digits: Sequence[int]) -> Coord:
    """Reconstruct exact (a, b) from little-endian 2-Strand NAF_rho digits."""
    a, b = 0, 0
    for idx, d in enumerate(digits):
        sh = idx >> 1
        if (idx & 1) == 0:
            a += d << sh
        else:
            b += d << sh
    return (a, b)


def eval_orbital_numeral(digits: Sequence[Optional[int]], base_sun: Coord = (3, 1)) -> Coord:
    """Evaluate PENS Spinning Orbital Numeral."""
    if not digits:
        return base_sun
    total = mul_z2(base_sun, pow_z2((1, 1), digits[0] or 0))
    for d in range(1, len(digits)):
        kd = digits[d]
        if kd is not None:
            pv = mul_z2(orbital_place_weight(d), pow_z2((1, 1), kd))
            total = (total[0] + pv[0], total[1] + pv[1])
    return total


def hilbert90_norm1_rotor(gear: Coord, mod_n: int) -> Optional[Coord]:
    """Project gear = (a, b) onto norm-1 circle U = g * conj(g)^(-1) mod N."""
    a, b = gear
    ng = (a * a - 2 * b * b) % mod_n
    if math.gcd(ng, mod_n) != 1:
        return None
    inv_ng = pow(ng, -1, mod_n)
    return (((a * a + 2 * b * b) * inv_ng) % mod_n, (2 * a * b * inv_ng) % mod_n)


def factor_hilbert90_multi_rotor(
    n_comp: int, b1_bound: int = 10000, spiro: Optional[SpiroSeedEngine] = None
) -> Optional[Dict[str, object]]:
    """Unified Hilbert-90 (p -+ 1) Multi-Rotor Factoring Odometer."""
    engine = spiro if spiro is not None else SpiroSeedEngine(b1_bound)
    if b1_bound > engine.limit:
        engine.extend_to(b1_bound)
    rotors: List[Tuple[Coord, Coord]] = []
    for g in ((3, 1), (4, 3), (5, 2), (7, 3)):
        g_gcd = math.gcd(abs(norm_z2(g)), n_comp)
        if 1 < g_gcd < n_comp:
            return {"factors": (g_gcd, n_comp // g_gcd), "gear": g, "harmonic_prime": 1, "steps": 0}
        u = hilbert90_norm1_rotor(g, n_comp)
        if u is not None:
            rotors.append((g, u))
    pow2_bound = max(b1_bound, 1 << 30)
    for step, q_p in enumerate(engine.primes, 1):
        if q_p > b1_bound:
            break
        lim = pow2_bound if q_p == 2 else b1_bound
        e_h = q_p
        while e_h * q_p <= lim:
            e_h *= q_p
        for idx, (g, u_cur) in enumerate(rotors):
            u_nxt = mod_pow_z2(u_cur, e_h, n_comp)
            rotors[idx] = (g, u_nxt)
            f_cand = math.gcd(u_nxt[1], n_comp)
            if 1 < f_cand < n_comp:
                return {"factors": (f_cand, n_comp // f_cand), "gear": g, "harmonic_prime": q_p, "steps": step}
    return None


def is_allowed_two_shell_exponents(k0: int, d: int, s: int) -> bool:
    """Algebraic Cyclotomic & Z[sqrt(2)] Aurifeuillian Filter on u^(k0) + s*rho^d."""
    if d < 4:
        return True
    g = math.gcd(abs(k0), d)
    if g <= 1:
        return True
    return ((g & (g - 1)) == 0) and (s != -1) and ((g & 3) != 0)


def mine_two_shell_epicycle_primes(
    target_bits: int = 256, branch: str = "outer", count: int = 3, spiro: Optional[SpiroSeedEngine] = None
) -> List[Dict[str, object]]:
    """2-Shell Epicycle Binomial Prime Miner (u^(k0) + s*rho^d)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    crystal_veto: List[Tuple[int, Set[Tuple[int, int, int]]]] = []
    for p in [q for q in engine.primes[1:] if q % 8 in (1, 7)][:15]:
        pm1 = p - 1
        u_tab, r_tab = [(1, 0)], [(1, 0)]
        for _ in range(pm1):
            cu, cr = u_tab[-1], r_tab[-1]
            u_tab.append(((cu[0] + 2 * cu[1]) % p, (cu[0] + cu[1]) % p))
            r_tab.append(((2 * cr[1]) % p, cr[0] % p))
        fset = {
            (km, dm, sv)
            for km in range(pm1) for dm in range(pm1) for sv in (1, -1)
            if (((u_tab[km][0] + sv * r_tab[dm][0]) ** 2 - 2 * (u_tab[km][1] + sv * r_tab[dm][1]) ** 2) % p) == 0
        }
        crystal_veto.append((pm1, fset))

    results: List[Dict[str, object]] = []
    seen: Set[int] = set()
    if branch == "outer":
        d_shells = (target_bits, target_bits + 1, target_bits + 2, target_bits + 3)
        uk = (1, 0)
        for k0 in range(0, 400):
            if k0 > 0:
                uk = mul_z2(uk, (1, 1))
            for d in d_shells:
                rd = orbital_place_weight(d)
                for s in (1, -1):
                    if not is_allowed_two_shell_exponents(k0, d, s):
                        continue
                    if any((k0 % pm1, d % pm1, s) in fset for pm1, fset in crystal_veto):
                        continue
                    pt = (uk[0] + s * rd[0], uk[1] + s * rd[1])
                    nv = abs(norm_z2(pt))
                    if nv in seen or nv <= 2 or math.gcd(abs(pt[0]), abs(pt[1])) != 1:
                        continue
                    if is_prime_fast_crypto(nv, engine):
                        seen.add(nv)
                        tr = reduce_to_track(*pt)
                        blob, wmode, pbits = pack_auto(*tr)
                        results.append({"prime": nv, "bits": nv.bit_length(), "pens_2shell": (k0, s, d), "track": tr, "wire_mode": wmode, "packed_bytes": blob, "payload_bits": pbits})
                        if len(results) >= count:
                            return results
    else:
        k0_start = 2
        uk_probe: Coord = (1, 1)
        while abs(norm_z2((uk_probe[0], uk_probe[1]))).bit_length() < max(4, target_bits - 2):
            uk_probe = mul_z2(uk_probe, (1, 1))
            k0_start += 1
        uk = pow_z2((1, 1), k0_start - 1)
        for k0 in range(k0_start, k0_start + 200):
            uk = mul_z2(uk, (1, 1))
            for d in range(1, 17):
                rd = orbital_place_weight(d)
                for s in (1, -1):
                    if not is_allowed_two_shell_exponents(k0, d, s):
                        continue
                    if any((k0 % pm1, d % pm1, s) in fset for pm1, fset in crystal_veto):
                        continue
                    pt = (uk[0] + s * rd[0], uk[1] + s * rd[1])
                    nv = abs(norm_z2(pt))
                    if nv.bit_length() < target_bits - 4 or nv in seen:
                        continue
                    if math.gcd(abs(pt[0]), abs(pt[1])) == 1 and is_prime_fast_crypto(nv, engine):
                        seen.add(nv)
                        tr = reduce_to_track(*pt)
                        blob, wmode, pbits = pack_auto(*tr)
                        results.append({"prime": nv, "bits": nv.bit_length(), "pens_2shell": (k0, s, d), "track": tr, "wire_mode": wmode, "packed_bytes": blob, "payload_bits": pbits})
                        if len(results) >= count:
                            return results
    return results


# ==============================================================================
# 5. BACKWARD UNWINDER, MOIRE COLLIDER, 3D CONICAL HELIX & INERT 3D SPLITTER
# ==============================================================================

def unwind_backward_diagonal(
    a0: int, b0: int, min_bits: int = 8, spiro: Optional[SpiroSeedEngine] = None
) -> List[Tuple[int, Coord]]:
    """Zero-Gate Backward 4-Corner Diagonal Unwinder `((a >> 1)|1, (b >> 1)|1)`."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    ca, cb = a0 | 1, b0 | 1
    harvest: List[Tuple[int, Coord]] = []
    seen: Set[int] = set()
    while ca > 3:
        if cb > 0 and ca != cb:
            g = math.gcd(ca, cb)
            pa, pb = ca // g, cb // g
            nv = abs(pa * pa - 2 * pb * pb)
            if nv > 2 and nv.bit_length() >= min_bits and nv not in seen and is_prime_fast_crypto(nv, engine):
                seen.add(nv)
                harvest.append((nv, reduce_to_track(pa, pb)))
        ca, cb = (ca >> 1) | 1, (cb >> 1) | 1
    return harvest


def generate_moire_collider_primes(
    target_bits: int = 256, wave_count: int = 16, count: int = 5, seed: int = 20261208, spiro: Optional[SpiroSeedEngine] = None
) -> List[Dict[str, object]]:
    """Counter-Rotating Z[sqrt(2)] Moire Beat Collider (`W_out * conj(W_in) + diag`)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    rng = random.Random(seed)
    half_coord_bits = (target_bits >> 2) + 1
    inner_waves: List[Coord] = []
    for _ in range(wave_count):
        a, b = 3, 1
        for _ in range(half_coord_bits - 2):
            det = rng.randint(0, 3)
            a = (a << 1) + (1 if (det & 2) else -1)
            b = (b << 1) + (1 if (det & 1) else -1)
        inner_waves.append(reduce_to_track(a, b))
    outer_rim_shift = (target_bits >> 1) + 2
    outer_waves: List[Coord] = []
    for _ in range(wave_count):
        sa = (1 << outer_rim_shift) + (rng.getrandbits(outer_rim_shift - 2) << 1) + 1
        sb = (rng.getrandbits(outer_rim_shift - 2) << 1) + 1
        cur = (sa, sb)
        while max(abs(cur[0]), abs(cur[1])) >= (1 << half_coord_bits):
            _, cur = step_forward(*cur)
        outer_waves.append(reduce_to_track(*cur))
    results: List[Dict[str, object]] = []
    seen: Set[int] = set()
    for oa, ob in outer_waves:
        for ia, ib in inner_waves:
            pa = oa * ia - 2 * ob * ib
            pb = ob * ia - oa * ib
            pa = (pa + 1) if (pa & 1) == 0 else (pa + 2)
            pb = (pb + 1) if (pb & 1) == 0 else (pb + 2)
            nv = abs(pa * pa - 2 * pb * pb)
            if nv in seen or nv.bit_length() < target_bits - 4:
                continue
            if is_prime_fast_crypto(nv, engine) and math.gcd(abs(pa), abs(pb)) == 1:
                seen.add(nv)
                tr = reduce_to_track(pa, pb)
                blob, wmode, pbits = pack_auto(*tr)
                results.append({"prime": nv, "bits": nv.bit_length(), "track": tr, "wire_mode": wmode, "packed_bytes": blob, "payload_bits": pbits})
                if len(results) >= count:
                    return results
    return results


def _cornacchia_gaussian_zi(p_1mod4: int) -> Coord:
    r = sqrt_mod_p(p_1mod4 - 1, p_1mod4)
    if r is None:
        raise ValueError(f"-1 is not a quadratic residue mod {p_1mod4}.")
    ae, be = p_1mod4, r
    lim = math.isqrt(p_1mod4)
    while be > lim:
        ae, be = be, ae % be
    x, y = be, ae % be
    return (x, y) if x >= y else (y, x)


def solve_3d_helix_coord(p: int, spiro: Optional[SpiroSeedEngine] = None) -> Coord3D:
    """Universal O(log p) 3D Conical Helix Coordinate Solver (`x^2 + y^2 - 2*z^2 = p`) across {1,3,5,7} mod 8."""
    if p < 3 or (p & 1) == 0:
        raise ValueError("solve_3d_helix_coord requires an odd prime p >= 3.")
    rem8 = p % 8
    if rem8 in (1, 7):
        (a_p, b_p), _ = cornacchia_track_z2(p)
        return (a_p, 0, b_p)
    if rem8 == 5:
        x, y = _cornacchia_gaussian_zi(p)
        return (x, y, 0)
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    z = 1
    while True:
        q_lift = p + 2 * z * z
        if q_lift % 4 == 1 and is_prime_fast_crypto(q_lift, engine):
            x, y = _cornacchia_gaussian_zi(q_lift)
            return (x, y, z)
        z += 1


def find_3d_helix_tracks(n: int, max_z: int = 64, stop_after: int = 8) -> List[Coord3D]:
    """Find primitive 3D Conical Helix representations x^2 + y^2 - 2*z^2 == n (including doubly-inert N)."""
    pts: List[Coord3D] = []
    for z in range(0, max_z + 1):
        rem = n + 2 * z * z
        for y in range(0, math.isqrt(rem >> 1) + 1):
            x2 = rem - y * y
            x = math.isqrt(x2)
            if x >= y and x * x == x2 and math.gcd(math.gcd(x, y), z) == 1:
                pts.append((x, y, z))
                if len(pts) >= stop_after:
                    return pts
    return pts


def crack_inert_composite_3d(
    n: int, helix_tracks: Optional[Sequence[Coord3D]] = None, max_z: int = 64
) -> Optional[Dict[str, object]]:
    """
    Discovery 35: 3D Minkowski Dot-Product & Associative Split-Quaternion Factoring of
    Inert/Doubly-Inert Composites (`|Track_N| == 0` in 2D Z[sqrt(2)]).
    """
    pts = list(helix_tracks) if helix_tracks is not None else find_3d_helix_tracks(n, max_z=max_z, stop_after=10)
    for i in range(len(pts)):
        x1, y1, z1 = pts[i]
        for j in range(i + 1, len(pts)):
            x2, y2, z2 = pts[j]
            for sx in (1, -1):
                for sy in (1, -1):
                    for sz in (1, -1):
                        for swap_xy in (False, True):
                            xx2, yy2 = (sy * y2, sx * x2) if swap_xy else (sx * x2, sy * y2)
                            dot_m = x1 * xx2 + y1 * yy2 - 2 * z1 * (sz * z2)
                            g = math.gcd(abs(n - dot_m), n)
                            if 1 < g < n:
                                f1, f2 = sorted((g, n // g))
                                return {
                                    "n": n, "factors": (f1, f2),
                                    "helix_pair": (pts[i], pts[j]),
                                    "method": "3D_Minkowski_Dot_Product",
                                }
            qp = mul_split_quat((x1, y1, z1, 0), (x2, -y2, -z2, 0))
            for cand_v in (qp[0] - n, qp[0] + n, qp[1], qp[2], qp[3]):
                g = math.gcd(abs(cand_v), n)
                if 1 < g < n:
                    f1, f2 = sorted((g, n // g))
                    return {"n": n, "factors": (f1, f2), "helix_pair": (pts[i], pts[j]), "method": "4D_SplitQuat_Adjugate"}
    return None


def unwind_3d_conical_helix(
    x0: int, y0: int, z0: int, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[int, List[Tuple[int, Coord3D]]]:
    """8-Voxel 3D Conical Helix Backward Unwinder harvesting all 4 odd sectors {1,3,5,7} mod 8."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    x, y, z = x0 | 1, y0 & ~1, z0
    sectors: Dict[int, List[Tuple[int, Coord3D]]] = {1: [], 3: [], 5: [], 7: []}
    seen: Set[int] = set()
    step_c = 0
    while x > 3 or y > 3:
        g = math.gcd(math.gcd(x, y), z)
        px, py, pz = (x // g, y // g, z // g) if g > 1 else (x, y, z)
        nv = abs(px * px + py * py - 2 * pz * pz)
        if nv > 2 and (nv & 1) == 1 and nv not in seen and is_prime_fast_crypto(nv, engine):
            seen.add(nv)
            sectors[nv % 8].append((nv, (px, py, pz)))
        x, y, z = (y >> 1) | 1, ((x >> 1) & ~1) ^ (step_c & 2), ((z >> 1) & ~1) | (step_c & 1)
        step_c += 1
    return sectors


# ==============================================================================
# 6. ORBITAL FACTORIZATION, ARC STEPPER, L04 MERSENNE SIEVE & COUNTER-SPIN
# ==============================================================================

def hyperbolic_arc_phase_q24(a: int, b: int) -> int:
    """Pure discrete Z[sqrt(2)] Q24 cone phase in [0, 2^24) via norm-aware pre-fold & 2*B >= A squaring (0 log/sqrt!)."""
    p = a * a - 2 * b * b
    if p <= 0:
        raise ValueError("hyperbolic_arc_phase requires a positive-norm Track_p point.")
    u, v = abs(a), abs(b)
    neg_norm = False
    while (u >= v) if neg_norm else (2 * v >= u):
        u, v = 2 * v - u, u - v
        neg_norm = not neg_norm
    num = 0
    for _ in range(24):
        A = u * u + 2 * v * v
        B = 2 * u * v
        num <<= 1
        if 2 * B >= A:
            num |= 1
            u, v = 2 * B - A, A - B
        else:
            u, v = A, B
        sh = max(0, max(abs(u), abs(v)).bit_length() - 64)
        if sh:
            u >>= sh
            v >>= sh
    return num


def hyperbolic_arc_phase(a: int, b: int) -> float:
    """Normalized Minkowski arc phase theta_p in [0, 1) extracted strictly via discrete Z[sqrt(2)] Q24 cone folds."""
    return hyperbolic_arc_phase_q24(a, b) / (1 << 24)


def factor_prime_by_orbits(
    seed_p: int, seed_track: Optional[Coord] = None, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[int, Tuple[Coord, str]]:
    """Decompose canonical prime track into NAF_rho slices, phase excitations, and single-gate knockouts."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    tr0 = seed_track if seed_track is not None else compute_track_n(seed_p, stop_after=1)[0]
    places = encode_naf_sqrt2(*tr0)
    tape = encode_tape(*tr0)
    L = len(places)
    spawned: Dict[int, Tuple[Coord, str]] = {}

    def _harvest(pt: Coord, tag: str) -> None:
        g = math.gcd(abs(pt[0]), abs(pt[1]))
        if g == 0:
            return
        prim = (pt[0] // g, pt[1] // g)
        n_val = abs(norm_z2(prim))
        if n_val <= 2 or n_val % 8 not in (1, 7):
            return
        root_n, exp_n = extract_power_base(n_val)
        if exp_n > 1:
            n_val = root_n
        if n_val <= 2 or n_val % 8 not in (1, 7):
            return
        if is_prime_fast_crypto(n_val, engine):
            tr = reduce_to_track(*prim) if exp_n == 1 else compute_track_n(n_val, stop_after=1)[0]
            if norm_z2(tr) == n_val and n_val not in spawned:
                spawned[n_val] = (tr, tag)
        elif n_val <= 5_000_000:
            trs = compute_track_n(n_val)
            if len(trs) >= 2:
                for p_sub, tr_sub in crack_all_prime_tracks(n_val, trs, engine).items():
                    if p_sub not in spawned:
                        spawned[p_sub] = (tr_sub, f"{tag}->Crack({n_val})")

    for m in range(2, L):
        inner_pt = decode_naf_sqrt2(places[:m])
        _harvest(inner_pt, f"InnerOrbit[0..{m-1}]")
        if places[m] != 0:
            outer_pt = decode_naf_sqrt2(places[m:])
            _harvest(outer_pt, f"OuterOrbit[{m}..{L-1}]")
            _harvest((inner_pt[0] - outer_pt[0], inner_pt[1] - outer_pt[1]), f"OrbitDiff(I_{m}-O_{m})")
    for d in range(1, L):
        if places[d] == 0:
            continue
        w_d = orbital_place_weight(d)
        base_wo = (tr0[0] - places[d] * w_d[0], tr0[1] - places[d] * w_d[1])
        for k_phase in (-3, -2, -1, 1, 2, 3):
            exc = mul_z2(w_d, pow_z2((1, 1), places[d] * k_phase))
            _harvest((base_wo[0] + exc[0], base_wo[1] + exc[1]), f"ExcitePlace(d={d},k={k_phase})")
    core_ops = tape[:-1]
    for cut in range(1, len(core_ops)):
        _harvest(decode_tape(core_ops[cut:] + [7]), f"TapeSuffix[{cut}..{len(core_ops)}]")
        _harvest(decode_tape(core_ops[:cut] + [7]), f"TapePrefix[0..{cut}]")
    for idx in range(len(core_ops)):
        _harvest(decode_tape(core_ops[:idx] + core_ops[idx + 1:] + [7]), f"DropGate[{idx}:{OPCODE_NAMES[core_ops[idx]]}]")
    spawned.pop(seed_p, None)
    return spawned


def golden_silver_arc_stepper(
    start_track: Coord = (3, 1), steps: int = 18, use_silver_step: bool = False, spiro: Optional[SpiroSeedEngine] = None
) -> List[Dict[str, object]]:
    """Pure Discrete Z[sqrt(2)] Golden/Silver Cone-Phase Stepper (0 math.log / math.tanh / math.sqrt!)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    Q24 = 1 << 24
    arc_inc_q24 = SILVER_INV_Q24 if use_silver_step else PHI_INV_Q24
    sc_num, sc_den = (SILVER_NUM, SILVER_DEN) if use_silver_step else (PHI_GOLDEN_NUM, PHI_GOLDEN_DEN)
    cur_a, cur_b = start_track
    cur_q24 = hyperbolic_arc_phase_q24(cur_a, cur_b)
    results: List[Dict[str, object]] = []
    for step_i in range(1, steps + 1):
        target_q24 = (cur_q24 + arc_inc_q24) & (Q24 - 1)
        next_a = ((cur_a * sc_num + (sc_den >> 1)) // sc_den) | 1
        # Pure integer binary search for cb in [1 .. (next_a - 1) // 2] matching target_q24
        lo_b, hi_b = 1, max(1, (next_a - 1) >> 1)
        while lo_b < hi_b:
            mid_b = (lo_b + hi_b) >> 1
            if hyperbolic_arc_phase_q24(next_a, mid_b) < target_q24:
                lo_b = mid_b + 1
            else:
                hi_b = mid_b
        center_b = lo_b
        if center_b > 1:
            e0 = abs(hyperbolic_arc_phase_q24(next_a, center_b) - target_q24)
            e1 = abs(hyperbolic_arc_phase_q24(next_a, center_b - 1) - target_q24)
            if e1 < e0:
                center_b -= 1
        for delta_b in (0, 1, -1, 2, -2, 3, -3):
            cb = center_b + delta_b
            if cb < 1 or 2 * cb >= next_a or math.gcd(next_a, cb) != 1:
                continue
            cand_p = next_a * next_a - 2 * cb * cb
            if cand_p > 2 and is_prime_fast_crypto(cand_p, engine) and is_non_power(cand_p):
                act_q24 = hyperbolic_arc_phase_q24(next_a, cb)
                target_theta = target_q24 / Q24
                act_theta = act_q24 / Q24
                results.append({"hop": step_i, "prime": cand_p, "track": (next_a, cb), "target_theta": target_theta, "actual_theta": act_theta, "arc_error": abs(act_theta - target_theta)})
                cur_a, cur_b, cur_q24 = next_a, cb, act_q24
                break
        else:
            cur_a, cur_q24 = next_a, target_q24
    return results


def is_mersenne_prime_l04_pell(p_exp: int, include_ll_check: bool = True) -> bool:
    """L04 Z[sqrt(2)] Pell-Squaring Split-Resonance & Chebyshev Lucas-Lehmer Certificate for 2^P - 1."""
    if p_exp == 2:
        return True
    if p_exp < 3 or (p_exp & 1) == 0:
        return False
    if p_exp == 3:
        return True
    m_p = (1 << p_exp) - 1
    a_k, b_k = 3, 2
    for _ in range(p_exp - 2):
        xa = (a_k * a_k) << 1
        while xa >= m_p:
            xa = (xa & m_p) + (xa >> p_exp)
            if xa == m_p:
                xa = 0
                break
        a_k = (xa - 1) if xa > 0 else (m_p - 1)
        if include_ll_check:
            xb = (b_k * b_k) << 1
            while xb >= m_p:
                xb = (xb & m_p) + (xb >> p_exp)
                if xb == m_p:
                    xb = 0
                    break
            b_k = (xb - 1) if xb > 0 else (m_p - 1)
    s_sqrt2 = (1 << ((p_exp + 1) >> 1)) % m_p
    l04_ok = (a_k == s_sqrt2) or (a_k == (m_p - s_sqrt2) % m_p)
    return (l04_ok and b_k == 0) if include_ll_check else l04_ok


def sieve_mersenne_split_factor(
    p_exp: int, max_k: int = 10000, spiro: Optional[SpiroSeedEngine] = None
) -> Optional[Dict[str, object]]:
    """Pure Split-Prime Factor Sieve for M_P = 2^P - 1 (q = 2*k*P + 1 in {1, 7} mod 8)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    two_p = p_exp << 1
    q = two_p + 1
    for k in range(1, max_k + 1):
        if (q & 7) in (1, 7) and pow(2, p_exp, q) == 1 and is_prime_fast_crypto(q, engine):
            tr_q, steps_q = cornacchia_track_z2(q)
            return {"p_exp": p_exp, "killer_prime_q": q, "k_multiplier": k, "sector_mod8": q & 7, "track_q": tr_q, "cornacchia_steps": steps_q}
        q += two_p
    return None


def counter_spin_quotient(
    k_spin: int, outer_D: int, lower_d: int, sign: int = 1, verify_division: bool = False
) -> Coord:
    """Simultaneous Up-Spin (+k_spin on outer_D) & Down-Spin (-k_spin on lower_d) quotient."""
    if outer_D <= lower_d or lower_d < 0:
        raise ValueError("Requires outer_D > lower_d >= 0.")
    if sign not in (1, -1):
        raise ValueError("sign must be +1 or -1.")
    q_core = mul_z2(orbital_place_weight(outer_D - lower_d), pow_z2((3, 2), k_spin))
    q_core = (q_core[0] + sign, q_core[1])
    if verify_division:
        up_vec = mul_z2(orbital_place_weight(outer_D), pow_z2((1, 1), k_spin))
        low_orb = mul_z2(orbital_place_weight(lower_d), pow_z2((1, 1), -k_spin))
        q_div, rem = divmod_z2((up_vec[0] + sign * low_orb[0], up_vec[1] + sign * low_orb[1]), low_orb)
        assert rem == (0, 0) and q_div == q_core
    return q_core


def strip_lower_prime_orbits_z2(
    pt: Coord, lower_orbits: Sequence[Tuple[int, Coord]] = DEFAULT_LOWER_PRIME_ORBITS
) -> Tuple[Coord, List[int]]:
    """Direct 2D Z[sqrt(2)] Lower-Orbit Stripper via divmod_z2."""
    if pt == (0, 0):
        return (0, 0), []
    g = math.gcd(abs(pt[0]), abs(pt[1]))
    cur: Coord = (pt[0] // g, pt[1] // g)
    stripped: List[int] = [g] if g > 1 else []
    while (cur[0] & 1) == 0 and cur != (0, 0):
        cur = (cur[1], cur[0] >> 1)
        stripped.append(2)
    n_cur = abs(norm_z2(cur))
    for p_low, tr_low in lower_orbits:
        if n_cur <= p_low:
            break
        while n_cur % p_low == 0 and n_cur > p_low:
            q1, r1 = divmod_z2(cur, tr_low)
            if r1 == (0, 0):
                cur, n_cur = q1, abs(norm_z2(q1))
                stripped.append(p_low)
                continue
            q2, r2 = divmod_z2(cur, conj_z2(tr_low))
            if r2 == (0, 0):
                cur, n_cur = q2, abs(norm_z2(q2))
                stripped.append(p_low)
                continue
            break
    return cur, stripped


def mine_counter_spin_primes(
    target_bits: int = 256, lower_d: int = 16, count: int = 3, strip_lower_primes: bool = True, spiro: Optional[SpiroSeedEngine] = None
) -> List[Dict[str, object]]:
    """Counter-Spinning Up/Down Prime Generator with Lower-Orbit Factor Stripping."""
    engine = spiro if spiro is not None else SpiroSeedEngine(10000)
    outer_D = target_bits + lower_d
    results: List[Dict[str, object]] = []
    seen: Set[int] = set()
    for k_spin in range(1, 4096):
        for sign in (1, -1):
            q_core = counter_spin_quotient(k_spin, outer_D, lower_d, sign=sign)
            if strip_lower_primes:
                upper_pt, stripped = strip_lower_prime_orbits_z2(q_core)
            else:
                g = math.gcd(abs(q_core[0]), abs(q_core[1]))
                upper_pt, stripped = (q_core[0] // g, q_core[1] // g), ([g] if g > 1 else [])
            cand_n = abs(norm_z2(upper_pt))
            if cand_n <= 2 or cand_n in seen or (cand_n % 8 not in (1, 7)):
                continue
            if is_prime_fast_crypto(cand_n, engine) and is_non_power(cand_n):
                seen.add(cand_n)
                tr = reduce_to_track(*upper_pt)
                blob, wmode, pbits = pack_auto(*tr)
                results.append({
                    "prime": cand_n, "bits": cand_n.bit_length(), "k_spin": k_spin, "outer_D": outer_D,
                    "lower_d": lower_d, "sign": sign, "stripped_lower_orbits": [1 << lower_d] + stripped,
                    "track": tr, "wire_mode": wmode, "packed_bytes": blob, "payload_bits": pbits,
                })
                if len(results) >= count:
                    return results
    return results


# ==============================================================================
# 7. NATIVE ORBITAL MATHEMATICS, ORBITAL CALCULUS & SPACELIKE WRONSKIAN
# ==============================================================================

def normalize_orbital_naf(raw_places: Sequence[int]) -> List[int]:
    """Leapfrog Carry Normalizer (`2 * rho^d -> rho^(d + 2)`) into canonical 2-Strand NAF_rho."""
    buf = list(raw_places) + [0, 0, 0, 0]
    d = 0
    while d < len(buf):
        val = buf[d]
        if val == 0:
            d += 1
            continue
        while d + 4 >= len(buf):
            buf.append(0)
        if (val & 1) == 0:
            buf[d] = 0
            buf[d + 2] += val >> 1
        else:
            rem4 = (val + 2 * (buf[d + 2] & 1)) & 3
            digit = 1 if rem4 == 1 else -1
            buf[d] = digit
            buf[d + 2] += (val - digit) >> 1
        d += 1
    while len(buf) > 1 and buf[-1] == 0:
        buf.pop()
    return buf


def closed_form_2shell_orbital_norm(D: int, k1: int, d: int, k2: int, sign: int = 1) -> int:
    """Frame-Invariant 2-Shell Epicycle Norm depending on (D - d) and (k1 - k2)."""
    if D < d or d < 0:
        raise ValueError("Requires D >= d >= 0.")
    if sign not in (1, -1):
        raise ValueError("sign must be +1 or -1.")
    term_outer = ((-1) ** (D + k1)) * (1 << D)
    term_inner = ((-1) ** (d + k2)) * (1 << d)
    rel_vec = mul_z2(orbital_place_weight(D - d), pow_z2((1, 1), k1 - k2))
    return term_outer + term_inner + sign * ((-1) ** (d + k2)) * (1 << d) * (2 * rel_vec[0])


class OrbitalNumeral:
    """Native Positional Base-rho (rho = sqrt(2)) Number System & Calculus."""

    def __init__(self, places: Sequence[int], normalize: bool = True) -> None:
        self.places: List[int] = normalize_orbital_naf(places) if normalize else list(places)

    @classmethod
    def from_coord(cls, a: int, b: int) -> OrbitalNumeral:
        return cls(encode_naf_sqrt2(a, b), normalize=False)

    def to_coord(self) -> Coord:
        return decode_naf_sqrt2(self.places)

    def __repr__(self) -> str:
        rev = " : ".join(f"{c:+d}" if c != 0 else " 0" for c in reversed(self.places))
        return f"<{rev}>_rho"

    def __eq__(self, other: object) -> bool:
        return isinstance(other, OrbitalNumeral) and self.places == other.places

    def __add__(self, other: OrbitalNumeral) -> OrbitalNumeral:
        n = max(len(self.places), len(other.places))
        return OrbitalNumeral([(self.places[i] if i < len(self.places) else 0) + (other.places[i] if i < len(other.places) else 0) for i in range(n)], True)

    def __sub__(self, other: OrbitalNumeral) -> OrbitalNumeral:
        n = max(len(self.places), len(other.places))
        return OrbitalNumeral([(self.places[i] if i < len(self.places) else 0) - (other.places[i] if i < len(other.places) else 0) for i in range(n)], True)

    def __mul__(self, other: OrbitalNumeral) -> OrbitalNumeral:
        if self.places == [0] or other.places == [0]:
            return OrbitalNumeral([0], normalize=False)
        conv = [0] * (len(self.places) + len(other.places) - 1)
        for i, ci in enumerate(self.places):
            if ci != 0:
                for j, ej in enumerate(other.places):
                    if ej != 0:
                        conv[i + j] += ci * ej
        return OrbitalNumeral(conv, normalize=True)

    def shift_orbits(self, k_places: int) -> OrbitalNumeral:
        if self.places == [0] or k_places <= 0:
            return self
        return OrbitalNumeral([0] * k_places + self.places, normalize=False)

    def conjugate(self) -> OrbitalNumeral:
        return OrbitalNumeral([(-c if (d & 1) else c) for d, c in enumerate(self.places)], normalize=False)

    def orbital_norm(self) -> OrbitalNumeral:
        prod = self * self.conjugate()
        assert all(prod.places[d] == 0 for d in range(1, len(prod.places), 2))
        return prod

    def derivative_rho(self) -> OrbitalNumeral:
        """Renormalized Orbital Derivative D_rho(X) = sum_{d=1..L} d * c_d * rho^(d - 1)."""
        if len(self.places) <= 1:
            return OrbitalNumeral([0], normalize=False)
        return OrbitalNumeral([d * self.places[d] for d in range(1, len(self.places))], normalize=True)

    def taylor_derivative_rho(self, order: int = 1) -> OrbitalNumeral:
        """Pure Formal Taylor Derivative d^n / d(rho)^n prior to Leapfrog Carry."""
        if order < 0:
            raise ValueError("order must be >= 0.")
        raw = list(self.places)
        for _ in range(order):
            if len(raw) <= 1:
                return OrbitalNumeral([0], normalize=False)
            raw = [d * raw[d] for d in range(1, len(raw))]
        return OrbitalNumeral(raw, normalize=True)

    def integral_rho_scaled(self, c_const: int = 0) -> Tuple[OrbitalNumeral, int]:
        """Exact Lattice Orbital Antiderivative M * int_0^rho P(t) dt + C."""
        active_denoms = [d + 1 for d, c in enumerate(self.places) if c != 0]
        if not active_denoms:
            return OrbitalNumeral([c_const], normalize=True), 1
        m_lcm = 1
        for dn in active_denoms:
            m_lcm = math.lcm(m_lcm, dn)
        return OrbitalNumeral([c_const] + [(m_lcm // (d + 1)) * c for d, c in enumerate(self.places)], True), m_lcm

    def wronskian_rho(self) -> OrbitalNumeral:
        """Discovery 37: Pure-Spacelike Orbital Wronskian W_rho(Z) = D_rho(Z)*conj(Z) - Z*conj(D_rho(Z))."""
        dz = self.derivative_rho()
        return (dz * self.conjugate()) - (self * dz.conjugate())


def orbital_derivative_rho(a: int, b: int) -> Coord:
    """Functional helper returning D_rho(a, b) in Z[sqrt(2)]."""
    return OrbitalNumeral.from_coord(a, b).derivative_rho().to_coord()


def orbital_wronskian_rho(a: int, b: int) -> int:
    """Return exact spacelike Wronskian invariant W_Z where W_rho(a, b) == (0, W_Z)."""
    wa, wb = OrbitalNumeral.from_coord(a, b).wronskian_rho().to_coord()
    assert wa == 0
    return wb


def mine_orbital_calculus_primes(
    seed_primes: Sequence[int] = (7, 17, 23, 31, 41, 47, 71, 73, 79, 89, 97, 103, 113, 127, 137, 239, 1103),
    max_deriv_order: int = 4,
    include_integrals: bool = True,
    spiro: Optional[SpiroSeedEngine] = None,
) -> Dict[int, Tuple[Coord, int, str]]:
    """Harvest split primes via Iterated Derivatives, Taylor Derivatives, and Lattice Integrals."""
    engine = spiro if spiro is not None else SpiroSeedEngine(15000)
    harvest: Dict[int, Tuple[Coord, int, str]] = {}

    def _register(pt: Coord, p_src: int, tag: str) -> None:
        g = math.gcd(abs(pt[0]), abs(pt[1]))
        if g == 0:
            return
        prim = (pt[0] // g, pt[1] // g)
        while (prim[0] & 1) == 0 and prim != (0, 0):
            prim = (prim[1], prim[0] >> 1)
        n_val = abs(norm_z2(prim))
        if n_val <= 2 or (n_val % 8 not in (1, 7)):
            return
        root_n, exp_n = extract_power_base(n_val)
        if exp_n > 1:
            n_val = root_n
        if n_val <= 2 or (n_val % 8 not in (1, 7)):
            return
        if is_prime_fast_crypto(n_val, engine) and is_non_power(n_val):
            tr_new = reduce_to_track(*prim) if exp_n == 1 else compute_track_n(n_val, stop_after=1)[0]
            harvest.setdefault(n_val, (tr_new, p_src, tag))
        elif n_val <= 5_000_000:
            trs = compute_track_n(n_val)
            if len(trs) >= 2:
                for p_sub, tr_sub in crack_all_prime_tracks(n_val, trs, engine).items():
                    harvest.setdefault(p_sub, (tr_sub, p_src, f"{tag}->Crack({n_val})"))

    for p0 in seed_primes:
        tr0 = compute_track_n(p0, stop_after=1)[0]
        orb0 = OrbitalNumeral.from_coord(*tr0)
        cur_d = orb0
        for n_ord in range(1, max_deriv_order + 1):
            cur_d = cur_d.derivative_rho()
            if cur_d.places != [0]:
                _register(cur_d.to_coord(), p0, f"IterD_rho^{n_ord}")
            tay_d = orb0.taylor_derivative_rho(n_ord)
            if tay_d.places != [0]:
                _register(tay_d.to_coord(), p0, f"TaylorD_rho^{n_ord}")
        if include_integrals:
            for c_val in (0, 1, -1):
                int_orb, m_lcm = orb0.integral_rho_scaled(c_const=c_val)
                _register(int_orb.to_coord(), p0, f"Int_rho(C={c_val},M={m_lcm})")
    return harvest


# ==============================================================================
# 8. CHIRAL SELF-HEALING, POINTERS, 3-ZONE LOCK, HOTSPOT CORNERS & CHIRAL TWINS
# ==============================================================================

def _int_to_naf2_sparse(x: int) -> List[Tuple[int, int]]:
    """Sparse 1D NAF decomposition returning [(bit_pos, digit_+-1), ...] via O(1) _ctz zero/one skips."""
    nz: List[Tuple[int, int]] = []
    pos = 0
    while x != 0:
        if (x & 1) == 0:
            m = _ctz(x)
            x >>= m
            pos += m
        c = 2 - (x & 3)
        nz.append((pos, c))
        x = (x - c) >> 1
        pos += 1
    return nz


def _chiral_syndrome_core(
    a: int, b: int, tape: Optional[Sequence[int]] = None
) -> Tuple[int, int, int]:
    """
    RLE-Shift-Proof Chiral Syndrome Core (v3.8.2):
      - Bit 0     : CRC_v2 & 1 (Count(P0) & 1)
      - Bit 1     : Left-Spin parity (Count(P3, P4) & 1)
      - Mix14     : 14-bit avalanche over CRC_v2, L_rad, quadratic shell-weighted
                    2-Strand NAF_rho moments, gate polynomial hash, and Fermat prime
                    residues mod 257 & 65537.
      Uses `encode_rle_runs` + `_int_to_naf2_sparse` when `tape is None` so even
      41-million-digit Mersenne tracks hash in O(1) sparse shifts without O(P) lists!
    """
    p0_cnt = 0
    odd_cnt = 0
    lspin_cnt = 0
    gate_poly = 0x5A3C

    if tape is not None:
        core = tape[:-1] if (tape and tape[-1] == 7) else tape
        for idx, op in enumerate(core):
            if op == 0:
                p0_cnt += 1
            elif 1 <= op <= 4:
                odd_cnt += 1
                if op >= 3:
                    lspin_cnt += 1
                gate_poly = ((gate_poly * 131) ^ ((idx + 1) * (op + 3))) & 0xFFFFFFFF
    else:
        runs = encode_rle_runs(a, b)
        cursor_idx = 0
        for op, cnt in runs[:-1]:
            if op == 0:
                p0_cnt += cnt
                cursor_idx += cnt
            elif 1 <= op <= 4:
                for _ in range(cnt):
                    odd_cnt += 1
                    if op >= 3:
                        lspin_cnt += 1
                    gate_poly = ((gate_poly * 131) ^ ((cursor_idx + 1) * (op + 3))) & 0xFFFFFFFF
                    cursor_idx += 1

    na_sp = _int_to_naf2_sparse(a)
    nb_sp = _int_to_naf2_sparse(b)
    w_even = sum(((m + 1) * (m + 3)) * c for m, c in na_sp)
    w_odd = sum(((m + 1) * (m + 2)) * c for m, c in nb_sp)

    l_rad_val = p0_cnt + 2 * odd_cnt
    af16, bf16 = a % 65537, b % 65537
    af8, bf8 = a % 257, b % 257

    h = (
        (p0_cnt * 0x9E3779B1)
        ^ (l_rad_val * 0x85EBCA77)
        ^ ((w_even & 0xFFFFFFFF) * 0xC2B2AE3D)
        ^ ((w_odd & 0xFFFFFFFF) * 0x27D4EB2F)
        ^ (af16 * 0x165667B1)
        ^ (bf16 * 0xD3A2646C)
        ^ ((af8 << 8) | bf8)
        ^ gate_poly
    ) & 0xFFFFFFFF
    h ^= h >> 16
    h = (h * 0x7FEB352D) & 0xFFFFFFFF
    h ^= h >> 15
    h = (h * 0x846CA68B) & 0xFFFFFFFF
    h ^= h >> 16

    return (p0_cnt & 1), (lspin_cnt & 1), (h & 0x3FFF)


def compute_chiral_tag(a: int, b: int, tape: Optional[Sequence[int]] = None) -> int:
    """Upgraded 8-Bit RLE-Shift-Proof Chiral Tag (0x00..0xFF)."""
    b0, b1, mix14 = _chiral_syndrome_core(a, b, tape)
    fold6 = (mix14 ^ (mix14 >> 6) ^ (mix14 >> 12)) & 0x3F
    return (fold6 << 2) | (b1 << 1) | b0


def compute_chiral16_tag(a: int, b: int, tape: Optional[Sequence[int]] = None) -> int:
    """16-Bit RLE-Shift-Proof Chiral Tag (0x0000..0xFFFF) for zero blind prime collisions."""
    b0, b1, mix14 = _chiral_syndrome_core(a, b, tape)
    return (mix14 << 2) | (b1 << 1) | b0


def is_valid_canonical_cone_chirality(a: int, b: int) -> Tuple[bool, str]:
    """Zero-Bit Intrinsic First-Octant Canonical Cone Chirality Check."""
    if (a & 1) == 0:
        return False, "Even_a_Parity_Violation"
    if a <= 0 or b <= 0:
        return False, f"Quadrant_Chirality_Flip(sgn=({1 if a>0 else -1},{1 if b>0 else -1}))"
    if 2 * b >= a:
        n_val = a * a - 2 * b * b
        return False, f"Cone_Boundary_Violation(2b>=a, N={'<0_Spacelike' if n_val<0 else '>0_Outside_Track'})"
    if math.gcd(a, b) != 1:
        return False, "Non_Coprime_Ray_Violation"
    return True, "Valid_Canonical_Cone"


def _step_inv_affine_coeffs(op: int) -> Tuple[int, int, int, int, int, int]:
    """Returns (m00, m01, m10, m11, v0, v1) for step_inverse(op, c, d)."""
    if op == 0:
        return (0, 2, 1, 0, 0, 0)
    if 1 <= op <= 4:
        idx = op - 1
        s = 1 if (idx >> 1) == 0 else -1
        d0 = idx & 1
        return (2, 4, 2, 2, -1 - 2 * d0, -1 - d0) if s == 1 else (2, -4, -2, 2, -1 + 2 * d0, 1 - d0)
    raise ValueError(f"Unsupported affine opcode: {op}")


def locate_and_heal_chiral_fault(
    corrupted_tape: Sequence[int],
    expected_norm_p: Optional[int] = None,
    expected_chiral_tag: Optional[int] = None,
    chiral_bits: int = 8,
    require_prime_norm: bool = True,
    allow_indel: bool = True,
) -> Optional[Tuple[List[int], Coord, int, str]]:
    """
    Hardened True O(L) Dual-Pass 2x2-Affine Self-Healing Syracuse Decoder (v3.8.2):
      - Safely repairs corrupted/missing terminal P7 and mid-tape invalid opcodes (5..7).
      - Repairs 1-gate substitutions, 1-gate deletions, and 1-gate insertions in O(L).
      - Eliminates blind composite collisions via canonical split-prime Track_p verification.
    """
    if not corrupted_tape:
        return None
    if expected_norm_p is None and expected_chiral_tag is None:
        raise ValueError("Provide at least one of expected_norm_p or expected_chiral_tag.")

    tag_fn = compute_chiral16_tag if chiral_bits == 16 else compute_chiral_tag

    def _validate_full_tape(cand_tape: List[int], cand_pt: Coord, p0_c: int, ls_c: int) -> Optional[int]:
        ca, cb = cand_pt
        if expected_norm_p is not None:
            if ca * ca - 2 * cb * cb != expected_norm_p:
                return None
        elif require_prime_norm:
            if not (ca > 2 * cb > 0 and (ca & 1) == 1):
                return None

        if expected_chiral_tag is not None:
            if (p0_c & 1) != (expected_chiral_tag & 1):
                return None
            if (ls_c & 1) != ((expected_chiral_tag >> 1) & 1):
                return None

        if (ca & 1) == 0 or ca <= 0 or cb <= 0 or (cb << 1) >= ca:
            if require_prime_norm or expected_norm_p is not None:
                return None

        if encode_tape(ca, cb) != cand_tape:
            return None
        if expected_chiral_tag is not None and tag_fn(ca, cb, cand_tape) != expected_chiral_tag:
            return None

        if expected_norm_p is not None:
            return 2 if math.gcd(ca, cb) == 1 else None

        n_val = ca * ca - 2 * cb * cb
        is_pr = ca > 2 * cb > 0 and math.gcd(ca, cb) == 1 and is_prime_fast_crypto(n_val) and is_non_power(n_val)
        if require_prime_norm and not is_pr:
            return None
        return 2 if is_pr else 1

    # 1. Handle corrupted or missing terminal P7 sentinel without crashing
    if corrupted_tape[-1] != 7:
        p7_trials: List[Tuple[str, List[int], int]] = [
            ("Corrupted_Terminal_P7", list(corrupted_tape[:-1]) + [7], len(corrupted_tape) - 1)
        ]
        if allow_indel:
            p7_trials.append(("Deleted_Terminal_P7", list(corrupted_tape) + [7], len(corrupted_tape)))
        for ftype, ctape, fidx in p7_trials:
            if all(op in (0, 1, 2, 3, 4) for op in ctape[:-1]):
                pt = decode_tape(ctape)
                p0_c = sum(1 for op in ctape[:-1] if op == 0)
                ls_c = sum(1 for op in ctape[:-1] if op in (3, 4))
                if _validate_full_tape(ctape, pt, p0_c, ls_c) is not None:
                    return ctape, pt, fidx, f"Gate[{fidx}]: ->P7 ({ftype})"
        return None

    core = list(corrupted_tape[:-1])
    n_ops = len(core)

    # 2. Handle out-of-range mid-tape opcodes (5, 6, 7, ...) safely without ValueError
    bad_slots = [idx for idx, op in enumerate(core) if op not in (0, 1, 2, 3, 4)]
    if len(bad_slots) >= 2:
        return None
    if len(bad_slots) == 1:
        b_idx = bad_slots[0]
        am00, am01, am10, am11, av0, av1 = 1, 0, 0, 1, 0, 0
        p0_pre, ls_pre = 0, 0
        for op in core[:b_idx]:
            bm00, bm01, bm10, bm11, bv0, bv1 = _step_inv_affine_coeffs(op)
            am00, am01, am10, am11, av0, av1 = (
                am00 * bm00 + am01 * bm10, am00 * bm01 + am01 * bm11,
                am10 * bm00 + am11 * bm10, am10 * bm01 + am11 * bm11,
                am00 * bv0 + am01 * bv1 + av0, am10 * bv0 + am11 * bv1 + av1,
            )
            p0_pre += int(op == 0)
            ls_pre += int(op >= 3)

        sc, sd = 0, 0
        p0_suf, ls_suf = 0, 0
        for op in reversed(core[b_idx + 1:]):
            sc, sd = step_inverse(op, sc, sd)
            p0_suf += int(op == 0)
            ls_suf += int(op >= 3)

        for cand_op in range(5):
            mc, md = step_inverse(cand_op, sc, sd)
            if (mc == 0 and md == 0) or step_forward(mc, md) != (cand_op, (sc, sd)):
                continue
            ca, cb = am00 * mc + am01 * md + av0, am10 * mc + am11 * md + av1
            ctape = core[:b_idx] + [cand_op] + core[b_idx + 1:] + [7]
            if _validate_full_tape(
                ctape, (ca, cb), p0_pre + p0_suf + int(cand_op == 0), ls_pre + ls_suf + int(cand_op >= 3)
            ) is not None:
                return ctape, (ca, cb), b_idx, f"Gate[{b_idx}]: Invalid({core[b_idx]})->{OPCODE_NAMES[cand_op]} (Invalid_Opcode_Sub)"

        if allow_indel:
            ca, cb = am00 * sc + am01 * sd + av0, am10 * sc + am11 * sd + av1
            ctape = core[:b_idx] + core[b_idx + 1:] + [7]
            if _validate_full_tape(ctape, (ca, cb), p0_pre + p0_suf, ls_pre + ls_suf) is not None:
                return ctape, (ca, cb), b_idx, f"Gate[{b_idx}]: Removed({core[b_idx]}) (Spurious_Gate_Deleted)"
        return None

    # 3. Dual-Pass O(L) Prefix 2x2-Affine & Suffix Coordinate Tables
    pref_aff: List[Tuple[int, int, int, int, int, int]] = [(1, 0, 0, 1, 0, 0)] * (n_ops + 1)
    pref_p0 = [0] * (n_ops + 1)
    pref_ls = [0] * (n_ops + 1)
    am00, am01, am10, am11, av0, av1 = 1, 0, 0, 1, 0, 0
    for i, op in enumerate(core):
        pref_aff[i] = (am00, am01, am10, am11, av0, av1)
        bm00, bm01, bm10, bm11, bv0, bv1 = _step_inv_affine_coeffs(op)
        am00, am01, am10, am11, av0, av1 = (
            am00 * bm00 + am01 * bm10, am00 * bm01 + am01 * bm11,
            am10 * bm00 + am11 * bm10, am10 * bm01 + am11 * bm11,
            am00 * bv0 + am01 * bv1 + av0, am10 * bv0 + am11 * bv1 + av1,
        )
        pref_p0[i + 1] = pref_p0[i] + int(op == 0)
        pref_ls[i + 1] = pref_ls[i] + int(op >= 3)
    pref_aff[n_ops] = (am00, am01, am10, am11, av0, av1)

    suf_pt: List[Coord] = [(0, 0)] * (n_ops + 1)
    suf_ok = [True] * (n_ops + 1)
    suf_p0 = [0] * (n_ops + 1)
    suf_ls = [0] * (n_ops + 1)
    first_bad = -1
    for i in range(n_ops - 1, -1, -1):
        op = core[i]
        nc, nd = suf_pt[i + 1]
        ci, di = step_inverse(op, nc, nd)
        suf_pt[i] = (ci, di)
        step_ok = (ci != 0 or di != 0) and (step_forward(ci, di) == (op, (nc, nd)))
        suf_ok[i] = suf_ok[i + 1] and step_ok
        if not suf_ok[i] and first_bad < 0:
            first_bad = i
        suf_p0[i] = suf_p0[i + 1] + int(op == 0)
        suf_ls[i] = suf_ls[i + 1] + int(op >= 3)

    if suf_ok[0] and _validate_full_tape(list(corrupted_tape), suf_pt[0], pref_p0[n_ops], pref_ls[n_ops]) is not None:
        return list(corrupted_tape), suf_pt[0], -1, "Intact_Canonical_Tape"

    start_i = first_bad if first_bad >= 0 else 0
    hits: List[Tuple[int, List[int], Coord, int, str]] = []

    # Phase A: O(L) Single-Gate Substitutions
    for i in range(start_i, n_ops):
        if not suf_ok[i + 1]:
            continue
        pm00, pm01, pm10, pm11, pv0, pv1 = pref_aff[i]
        sc, sd = suf_pt[i + 1]
        orig_op = core[i]
        base_p0 = pref_p0[i] + suf_p0[i + 1]
        base_ls = pref_ls[i] + suf_ls[i + 1]
        for cand_op in range(5):
            if cand_op == orig_op:
                continue
            if expected_chiral_tag is not None:
                if ((base_p0 + int(cand_op == 0)) & 1) != (expected_chiral_tag & 1):
                    continue
                if ((base_ls + int(cand_op >= 3)) & 1) != ((expected_chiral_tag >> 1) & 1):
                    continue
            mc, md = step_inverse(cand_op, sc, sd)
            if (mc == 0 and md == 0) or step_forward(mc, md) != (cand_op, (sc, sd)):
                continue
            ca, cb = pm00 * mc + pm01 * md + pv0, pm10 * mc + pm11 * md + pv1
            ctape = core[:i] + [cand_op] + core[i + 1:] + [7]
            score = _validate_full_tape(
                ctape, (ca, cb), base_p0 + int(cand_op == 0), base_ls + int(cand_op >= 3)
            )
            if score is not None:
                fault_type = (
                    "Spin_Mirror_Flip(s->-s)"
                    if (orig_op in (1, 2) and cand_op in (3, 4)) or (orig_op in (3, 4) and cand_op in (1, 2))
                    else ("Axis_Swap_Flip(P0<->Odd)" if (orig_op == 0 or cand_op == 0) else "Parity_d0_Flip")
                )
                desc = f"Gate[{i}]: {OPCODE_NAMES[orig_op]}->{OPCODE_NAMES[cand_op]} ({fault_type})"
                hits.append((score, ctape, (ca, cb), i, desc))
                if expected_norm_p is not None:
                    return ctape, (ca, cb), i, desc

    if hits:
        hits.sort(key=lambda h: -h[0])
        return hits[0][1], hits[0][2], hits[0][3], hits[0][4]

    # Phase B: O(L) Single-Gate Deletions & Spurious Insertions
    if allow_indel:
        ins_start = (first_bad + 1) if first_bad >= 0 else 0
        for i in range(ins_start, n_ops + 1):
            if not suf_ok[i]:
                continue
            pm00, pm01, pm10, pm11, pv0, pv1 = pref_aff[i]
            sc, sd = suf_pt[i]
            base_p0 = pref_p0[i] + suf_p0[i]
            base_ls = pref_ls[i] + suf_ls[i]
            for cand_op in range(5):
                if expected_chiral_tag is not None:
                    if ((base_p0 + int(cand_op == 0)) & 1) != (expected_chiral_tag & 1):
                        continue
                    if ((base_ls + int(cand_op >= 3)) & 1) != ((expected_chiral_tag >> 1) & 1):
                        continue
                mc, md = step_inverse(cand_op, sc, sd)
                if (mc == 0 and md == 0) or step_forward(mc, md) != (cand_op, (sc, sd)):
                    continue
                ca, cb = pm00 * mc + pm01 * md + pv0, pm10 * mc + pm11 * md + pv1
                ctape = core[:i] + [cand_op] + core[i:] + [7]
                if _validate_full_tape(
                    ctape, (ca, cb), base_p0 + int(cand_op == 0), base_ls + int(cand_op >= 3)
                ) is not None:
                    return ctape, (ca, cb), i, f"Gate[{i}]: Inserted({OPCODE_NAMES[cand_op]}) (Deletion_Healed)"

        for i in range(start_i, n_ops):
            if not suf_ok[i + 1]:
                continue
            pm00, pm01, pm10, pm11, pv0, pv1 = pref_aff[i]
            sc, sd = suf_pt[i + 1]
            base_p0 = pref_p0[i] + suf_p0[i + 1]
            base_ls = pref_ls[i] + suf_ls[i + 1]
            if expected_chiral_tag is not None:
                if (base_p0 & 1) != (expected_chiral_tag & 1):
                    continue
                if (base_ls & 1) != ((expected_chiral_tag >> 1) & 1):
                    continue
            ca, cb = pm00 * sc + pm01 * sd + pv0, pm10 * sc + pm11 * sd + pv1
            ctape = core[:i] + core[i + 1:] + [7]
            if _validate_full_tape(ctape, (ca, cb), base_p0, base_ls) is not None:
                return ctape, (ca, cb), i, f"Gate[{i}]: Removed({OPCODE_NAMES[core[i]]}) (Insertion_Healed)"

    return None


def pack_chiral_auto(a: int, b: int) -> Tuple[bytes, str, int, int]:
    """Chiral-Protected Auto Wire Envelope (1-byte RLE-Shift-Proof Tag + `pack_auto`)."""
    framed_blob, wmode, pbits = pack_auto(a, b)
    tag = compute_chiral_tag(a, b)
    return bytes([tag]) + framed_blob, f"Chiral-{wmode}", pbits + 8, tag


def unpack_chiral_auto(
    chiral_blob: bytes, verify_cone: bool = True, require_prime: bool = False
) -> Coord:
    """Unpack `pack_chiral_auto` envelope and verify RLE-Shift-Proof Chiral Tag, Canonical Payload & Cone."""
    if len(chiral_blob) < 3:
        raise ValueError("Invalid chiral-framed DQF blob.")
    expected_tag = chiral_blob[0]
    payload = chiral_blob[1:]
    pt = unpack_auto(payload)
    if verify_cone:
        ok_cone, msg = is_valid_canonical_cone_chirality(*pt)
        if not ok_cone:
            raise ValueError(f"Chiral Cone Violation: {msg}")
    actual_tag = compute_chiral_tag(pt[0], pt[1])
    if actual_tag != expected_tag:
        raise ValueError(f"Chiral Tag Mismatch: expected 0x{expected_tag:02x}, got 0x{actual_tag:02x}")
    if payload[0] != 4 and pack_auto(*pt)[0] != payload:
        raise ValueError("Non-canonical wire payload detected.")
    if require_prime:
        nv = norm_z2(pt)
        if not (is_prime_fast_crypto(nv) and is_non_power(nv)):
            raise ValueError("Decoded coordinate failed split-prime Track_p certification.")
    return pt


def pack_chiral16_auto(a: int, b: int) -> Tuple[bytes, str, int, int]:
    """16-Bit Chiral-Protected Auto Wire Envelope (2-byte Tag + `pack_auto`) for zero blind collisions."""
    framed_blob, wmode, pbits = pack_auto(a, b)
    tag16 = compute_chiral16_tag(a, b)
    return tag16.to_bytes(2, "big") + framed_blob, f"Chiral16-{wmode}", pbits + 16, tag16


def unpack_chiral16_auto(
    chiral_blob: bytes, verify_cone: bool = True, require_prime: bool = False
) -> Coord:
    """Unpack `pack_chiral16_auto` envelope and verify 16-bit Chiral Tag, Canonical Payload & Cone."""
    if len(chiral_blob) < 4:
        raise ValueError("Invalid Chiral16-framed DQF blob.")
    expected_tag16 = int.from_bytes(chiral_blob[:2], "big")
    payload = chiral_blob[2:]
    pt = unpack_auto(payload)
    if verify_cone:
        ok_cone, msg = is_valid_canonical_cone_chirality(*pt)
        if not ok_cone:
            raise ValueError(f"Chiral Cone Violation: {msg}")
    actual_tag16 = compute_chiral16_tag(pt[0], pt[1])
    if actual_tag16 != expected_tag16:
        raise ValueError(f"Chiral16 Tag Mismatch: expected 0x{expected_tag16:04x}, got 0x{actual_tag16:04x}")
    if payload[0] != 4 and pack_auto(*pt)[0] != payload:
        raise ValueError("Non-canonical wire payload detected.")
    if require_prime:
        nv = norm_z2(pt)
        if not (is_prime_fast_crypto(nv) and is_non_power(nv)):
            raise ValueError("Decoded coordinate failed split-prime Track_p certification.")
    return pt


def heal_chiral_wire_blob(
    corrupted_blob: bytes,
    expected_norm_p: Optional[int] = None,
    chiral_bits: int = 8,
    require_prime: bool = True,
    max_wire_gates: int = 16_384,
) -> Optional[Tuple[bytes, Coord, Dict[str, object]]]:
    """
    Wire-Level Single-Bit-Flip Self-Healer (v3.8.2):
    Repairs 1-bit flips anywhere in `pack_chiral_auto` / `pack_chiral16_auto` bytes
    (Chiral Tag header, Mode ID byte, ULEB128 RLE headers, or packed bitstreams).
    """
    hdr_len = 2 if chiral_bits == 16 else 1
    if len(corrupted_blob) < hdr_len + 2:
        return None
    tag_fn = compute_chiral16_tag if chiral_bits == 16 else compute_chiral_tag
    pack_fn = pack_chiral16_auto if chiral_bits == 16 else pack_chiral_auto

    def _ok_coord(ca: int, cb: int) -> bool:
        if expected_norm_p is not None:
            return ca > 0 and cb > 0 and (ca * ca - 2 * cb * cb == expected_norm_p) and math.gcd(ca, cb) == 1
        if require_prime:
            ok_c, _ = is_valid_canonical_cone_chirality(ca, cb)
            if not ok_c:
                return False
            nv = ca * ca - 2 * cb * cb
            return nv > 2 and is_prime_fast_crypto(nv) and is_non_power(nv)
        return True

    wire_tag = int.from_bytes(corrupted_blob[:hdr_len], "big")
    payload = corrupted_blob[hdr_len:]

    # 0. Intact blob or 1-bit flip inside the Chiral Tag header itself
    try:
        ca, cb = unpack_auto(payload, max_gates=max_wire_gates)
        if _ok_coord(ca, cb) and (payload[0] == 4 or pack_auto(ca, cb)[0] == payload):
            true_tag = tag_fn(ca, cb)
            diff = wire_tag ^ true_tag
            if diff == 0:
                return corrupted_blob, (ca, cb), {"bit_flipped": None, "region": "intact"}
            if diff & (diff - 1) == 0:
                healed_blob = pack_fn(ca, cb)[0] if payload[0] != 4 else (true_tag.to_bytes(hdr_len, "big") + payload)
                return healed_blob, (ca, cb), {"bit_flipped": "tag_header", "healed_tag": hex(true_tag)}
    except ValueError:
        pass

    # 1. Scan all single-bit flips across Mode byte & Payload bytes
    buf = bytearray(payload)
    for b_idx in range(len(buf)):
        orig_byte = buf[b_idx]
        for bit in range(8):
            buf[b_idx] = orig_byte ^ (1 << bit)
            cand_payload = bytes(buf)
            try:
                ca, cb = unpack_auto(cand_payload, max_gates=max_wire_gates)
            except ValueError:
                continue
            if not _ok_coord(ca, cb):
                continue
            if tag_fn(ca, cb) != wire_tag:
                continue
            if cand_payload[0] != 4 and pack_auto(ca, cb)[0] != cand_payload:
                continue
            healed_blob = corrupted_blob[:hdr_len] + cand_payload
            return healed_blob, (ca, cb), {
                "region": "mode_byte" if b_idx == 0 else "payload",
                "wire_byte_index": hdr_len + b_idx,
                "bit_mask": f"0x{1 << bit:02x}",
            }
        buf[b_idx] = orig_byte

    return None


def classify_phase_zone(c: int, d: int) -> Tuple[str, List[int]]:
    """Classify first-quadrant (c > 0, d > 0) into Zone I, II, or III with valid odd latches."""
    valid_ops = [op for op in (1, 2, 3, 4) if step_forward(*step_inverse(op, c, d)) == (op, (c, d))]
    if c > 2 * d:
        return "Zone_I_Canonical_Cone", valid_ops
    if d < c <= 2 * d:
        return "Zone_II_Light_Cone_Corridor", valid_ops
    return "Zone_III_Sub_Diagonal_Wedge", valid_ops


def build_light_cone_prime_ladder(
    root: Coord = (3, 1), gate_word: Sequence[int] = (1, 1, 1, 2, 2, 2, 0, 2), spiro: Optional[SpiroSeedEngine] = None
) -> List[Tuple[int, Coord, bool]]:
    """Unbroken All-Prime Light-Cone Ladder (P6 toggled OFF) showing Light-Cone Norm Inversion."""
    engine = spiro if spiro is not None else SpiroSeedEngine(20000)
    cur = root
    rungs: List[Tuple[int, Coord, bool]] = [(abs(norm_z2(cur)), cur, True)]
    for op in gate_word:
        cur = step_inverse(op, *cur)
        nv = abs(norm_z2(cur))
        is_p = (nv > 2) and ((cur[0] & 1) == 1) and is_prime_fast_crypto(nv, engine) and is_non_power(nv)
        rungs.append((nv, cur, is_p))
    return rungs


def deref_prime_pointer_chain(head_p: int, spiro: Optional[SpiroSeedEngine] = None) -> List[Tuple[int, Coord, int, str]]:
    """Dereference `head_p` top-down along its Syracuse trajectory (*p -> **p -> ... -> NULL)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(20000)
    tr_head = compute_track_n(head_p, stop_after=1)[0]
    cur = tr_head
    chain: List[Tuple[int, Coord, int, str]] = [(head_p, tr_head, 0, f"HEAD_PTR(&p={head_p})")]
    seen: Set[int] = {head_p}
    depth = 0
    while cur != (0, 0):
        op, cur = step_forward(*cur)
        depth += 1
        if cur == (0, 0):
            break
        g = math.gcd(abs(cur[0]), abs(cur[1]))
        prim = (cur[0] // g, cur[1] // g)
        if (prim[0] & 1) == 1:
            n_val = abs(norm_z2(prim))
            if n_val > 2 and (n_val % 8 in (1, 7)):
                root_n, exp_n = extract_power_base(n_val)
                if exp_n > 1:
                    n_val = root_n
                if n_val > 2 and (n_val % 8 in (1, 7)) and n_val not in seen and is_prime_fast_crypto(n_val, engine) and is_non_power(n_val):
                    tr_next = reduce_to_track(*prim) if exp_n == 1 else compute_track_n(n_val, stop_after=1)[0]
                    seen.add(n_val)
                    chain.append((n_val, tr_next, depth, f"*deref@{depth}({OPCODE_NAMES[op]})"))
    return chain


def allocate_twin_latch_parents(a_p: int, b_p: int, m_even_pairs: int = 1) -> Dict[str, object]:
    """Allocate Twin-Latch Parent Coordinates above (a_p, b_p) with N_1 - N_0 == 8 * 2^m * b_p - 2."""
    spaced: Coord = (a_p << m_even_pairs, b_p << m_even_pairs)
    par0, par1 = step_inverse(1, *spaced), step_inverse(2, *spaced)
    n0, n1 = abs(norm_z2(par0)), abs(norm_z2(par1))
    assert (n1 - n0) == ((1 << (m_even_pairs + 3)) * b_p - 2)
    return {
        "spaced_coord": spaced, "parent_0": par0, "parent_1": par1,
        "norm_0": n0, "norm_1": n1, "delta_norm": n1 - n0,
        "chiral_tag_0": compute_chiral_tag(*par0), "chiral_tag_1": compute_chiral_tag(*par1),
    }


def subdivide_grid_cell(a: int, b: int) -> List[Coord]:
    """Subdivide parent cell (a, b) across all 6 canonical sub-grid corners `(2a +- 1, 2b + {-1,0,1})`."""
    return [
        ((a << 1) + sa, (b << 1) + sb)
        for sa in (-1, 1) for sb in (-1, 0, 1)
        if (b << 1) + sb >= 1 and (((b << 1) + sb) << 1) < ((a << 1) + sa)
    ]


def decompose_scalar_glv_z2(k_scalar: int, n_order: int, track_n: Optional[Coord] = None) -> Dict[str, object]:
    """
    O(1) Z[sqrt(2)] Half-Width Scalar Decomposition modulo split group order `n_order` (e.g. secp256k1 `n`):
      Given `Track_n = (a_n, b_n)` with `a_n^2 - 2*b_n^2 == n_order`, defines the canonical square-root
      eigenvalue `lambda_sqrt2 = -a_n * b_n^(-1) mod n_order` (so `a_n + b_n * lambda_sqrt2 == 0 mod n_order`
      and `lambda_sqrt2^2 == 2 mod n_order`). Nearest-integer Euclidean division `divmod_z2((k_scalar, 0), Track_n)`
      splits any 256-bit scalar `k_scalar` into two balanced ~127-bit signed integers `(r0, r1)` satisfying:
        `(r0 + r1 * lambda_sqrt2) % n_order == k_scalar % n_order` and `|r0^2 - 2*r1^2| < n_order`.
    """
    tr_n = track_n if track_n is not None else cornacchia_track_z2(n_order)[0]
    a_n, b_n = tr_n
    lam_sqrt2 = (-a_n * pow(b_n, -1, n_order)) % n_order
    k_mod = k_scalar % n_order
    q_z2, (r0, r1) = divmod_z2((k_mod, 0), tr_n)
    assert (r0 + r1 * lam_sqrt2) % n_order == k_mod
    return {
        "k_scalar": k_mod,
        "track_n": tr_n,
        "lambda_sqrt2": lam_sqrt2,
        "quotient_z2": q_z2,
        "r0": r0,
        "r1": r1,
        "max_half_bits": max(abs(r0).bit_length(), abs(r1).bit_length()),
    }


def hensel_2adic_subgrid_lifter(target_n: int, max_bits: int = 12) -> List[Coord]:
    """
    Exact 1-Bit XOR 2-Adic Hensel Lifter for `a^2 - 2*b^2 == target_n (mod 2^(max_bits + 1))`.
    Returns all `2^(max_bits - 1)` distinct modular root pairs `(a mod 2^max_bits, b mod 2^(max_bits - 1))`
    with `a > 0` odd and `0` spurious residues (includes the `m = 2` quadratic `2*beta^2*2^2 = 8*beta` parity flip).
    """
    if target_n % 8 not in (1, 7):
        return []
    b0 = 0 if (target_n % 8 == 1) else 1
    active: List[Coord] = [(1, b0), (3, b0)]
    for m in range(2, max_bits):
        nxt: List[Coord] = []
        for am, bm in active:
            em = ((am * am - 2 * bm * bm - target_n) >> (m + 1)) & 1
            b_parity = ((bm & 1) ^ 1) if m == 2 else (bm & 1)
            for beta in (0, 1):
                alpha = (em ^ (beta & b_parity)) & 1
                nxt.append((am + (alpha << m), bm + (beta << (m - 1))))
        active = nxt
    return active


def mine_hotspot_corner_prime(
    k_gen: int = 127, corner: str = "fermat_left", spiro: Optional[SpiroSeedEngine] = None
) -> Dict[str, object]:
    """Hotspot Corner Miner (`fermat_left` L_{k, delta} or `mersenne_right` M_{k, delta})."""
    engine = spiro if spiro is not None else SpiroSeedEngine(25000)
    is_right = (corner == "mersenne_right")
    a_val = ((1 << (k_gen + 1)) - 1) if is_right else ((1 << (k_gen + 1)) + 1)
    b_base = 1 << k_gen
    forbidden_delta: List[Tuple[int, int, int]] = []
    for p in engine.primes[1:]:
        if p > min(4000, (1 << k_gen) - 1):
            break
        if p % 8 in (1, 7):
            am, bm = a_val % p, b_base % p
            if am == 0:
                forbidden_delta.append((p, bm, bm))
            else:
                rt2 = sqrt_mod_p(2, p)
                assert rt2 is not None
                sp1 = (am * pow(rt2, -1, p)) % p
                sp2 = (p - sp1) % p
                forbidden_delta.append((p, (bm - sp1) % p, (bm - sp2) % p))
    t0 = time.perf_counter()
    pow_tests = 0
    for delta in range(1, 100000):
        if any((delta % p) in (d1, d2) for p, d1, d2 in forbidden_delta):
            continue
        b_val = b_base - delta
        if math.gcd(a_val, b_val) != 1:
            continue
        cand_p = (
            (1 << (2 * k_gen + 1)) + (delta - 1) * (1 << (k_gen + 2)) - (2 * delta * delta - 1)
            if is_right else
            (1 << (2 * k_gen + 1)) + (delta + 1) * (1 << (k_gen + 2)) - (2 * delta * delta - 1)
        )
        pow_tests += 1
        if pow(2, cand_p - 1, cand_p) == 1 and is_prime_fast_crypto(cand_p, spiro=None) and is_non_power(cand_p):
            dt_ms = (time.perf_counter() - t0) * 1000.0
            _, st1 = step_forward(a_val, b_val)
            blob, wmode, pbits = pack_auto(a_val, b_val)
            return {
                "corner": corner, "k": k_gen, "delta": delta, "bits": cand_p.bit_length(),
                "prime": cand_p, "track": (a_val, b_val), "step1_telescoped": st1,
                "wire_mode": wmode, "payload_bits": pbits, "packed_bytes": blob,
                "pow_tests": pow_tests, "elapsed_ms": dt_ms,
            }
    raise RuntimeError("No prime found in delta scan range.")


def extract_microcell_chiral_pairs(
    a: int, b: int, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[str, List[Dict[str, object]]]:
    """Extract Horizontal, Vertical, Diagonal, & Anti-Diagonal chiral prime pairs in sub-cell (a, b)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(20000)
    corner_primes: Dict[Tuple[int, int], Tuple[int, Coord]] = {}
    for sa in (-1, 1):
        na = (a << 1) + sa
        for sb in (-1, 0, 1):
            nb = (b << 1) + sb
            if nb >= 1 and (nb << 1) < na and math.gcd(na, nb) == 1:
                nv = na * na - 2 * nb * nb
                if nv > 2 and is_prime_fast_crypto(nv, engine) and is_non_power(nv):
                    corner_primes[(sa, sb)] = (nv, (na, nb))
    out: Dict[str, List[Dict[str, object]]] = {"horizontal": [], "vertical": [], "diagonal": [], "antidiagonal": []}
    for sb in (-1, 0, 1):
        if (-1, sb) in corner_primes and (1, sb) in corner_primes:
            pL, cL = corner_primes[(-1, sb)]
            pR, cR = corner_primes[(1, sb)]
            out["horizontal"].append({"sb": sb, "p_left": pL, "track_left": cL, "p_right": pR, "track_right": cR, "delta_n": 8 * a})
    for sa in (-1, 1):
        if (sa, 1) in corner_primes and (sa, -1) in corner_primes:
            pT, cT = corner_primes[(sa, 1)]
            pB, cB = corner_primes[(sa, -1)]
            out["vertical"].append({"sa": sa, "p_top": pT, "track_top": cT, "p_bottom": pB, "track_bottom": cB, "delta_n": 16 * b})
    if (-1, -1) in corner_primes and (1, 1) in corner_primes:
        p1, c1 = corner_primes[(-1, -1)]
        p2, c2 = corner_primes[(1, 1)]
        out["diagonal"].append({"p_inner": p1, "track_inner": c1, "p_outer": p2, "track_outer": c2, "delta_n": 8 * (a - 2 * b)})
    if (-1, 1) in corner_primes and (1, -1) in corner_primes:
        p1, c1 = corner_primes[(-1, 1)]
        p2, c2 = corner_primes[(1, -1)]
        out["antidiagonal"].append({"p_low": p1, "track_low": c1, "p_high": p2, "track_high": c2, "delta_n": 8 * (a + 2 * b)})
    return out


def mine_chiral_power2_prime_pair(
    k_gen: int = 127, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[str, object]:
    """Chiral Fermat-Mersenne Power-of-2 Prime Pair Miner (p_L - p_M == 2^(k + 3))."""
    engine = spiro if spiro is not None else SpiroSeedEngine(30000)
    a_L, a_M, b_base = (1 << (k_gen + 1)) + 1, (1 << (k_gen + 1)) - 1, 1 << k_gen
    joint_forbidden: List[Tuple[int, Set[int]]] = []
    for p in engine.primes[1:]:
        if p > min(3000, (1 << k_gen) - 1):
            break
        if p % 8 in (1, 7):
            rt2 = sqrt_mod_p(2, p)
            assert rt2 is not None
            inv_rt2, bm = pow(rt2, -1, p), b_base % p
            bad_d: Set[int] = set()
            for a_val in (a_L, a_M):
                am = a_val % p
                if am == 0:
                    bad_d.add(bm)
                else:
                    sp1 = (am * inv_rt2) % p
                    bad_d.update(((bm - sp1) % p, (bm + sp1) % p))
            joint_forbidden.append((p, bad_d))
    t0 = time.perf_counter()
    for delta in range(1, 500000):
        if any((delta % p) in bad_set for p, bad_set in joint_forbidden):
            continue
        b_val = b_base - delta
        if b_val < 1:
            break
        if math.gcd(a_L, b_val) != 1 or math.gcd(a_M, b_val) != 1:
            continue
        p_M = (1 << (2 * k_gen + 1)) + (delta - 1) * (1 << (k_gen + 2)) - (2 * delta * delta - 1)
        if pow(2, p_M - 1, p_M) != 1:
            continue
        p_L = p_M + (1 << (k_gen + 3))
        if pow(2, p_L - 1, p_L) == 1 and is_prime_fast_crypto(p_M, None) and is_prime_fast_crypto(p_L, None) and is_non_power(p_M) and is_non_power(p_L):
            dt_ms = (time.perf_counter() - t0) * 1000.0
            c_blob_L, _, c_bits_L, tag_L = pack_chiral_auto(a_L, b_val)
            c_blob_M, _, c_bits_M, tag_M = pack_chiral_auto(a_M, b_val)
            return {
                "k": k_gen, "delta": delta, "p_left": p_L, "p_right": p_M, "power2_diff_exp": k_gen + 3,
                "track_left": (a_L, b_val), "track_right": (a_M, b_val),
                "chiral_blob_left": c_blob_L, "chiral_blob_right": c_blob_M,
                "wire_bits_left": c_bits_L, "wire_bits_right": c_bits_M,
                "tag_left": tag_L, "tag_right": tag_M, "elapsed_ms": dt_ms,
            }
    raise RuntimeError("No chiral Fermat-Mersenne prime pair found in delta range.")


def mine_chiral_vertical_prime_pair(
    k_gen: int = 127, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[str, object]:
    """Vertical Axis-to-Rim Chiral Reflection Prime Pair Miner (b_bottom + b_top == 2^k)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(30000)
    a_val, b_base = (1 << (k_gen + 1)) + 1, 1 << k_gen
    joint_forbidden: List[Tuple[int, Set[int]]] = []
    for p in engine.primes[1:]:
        if p > min(3000, (1 << k_gen) - 1):
            break
        if p % 8 in (1, 7):
            am, bm = a_val % p, b_base % p
            bad_d: Set[int] = set()
            if am == 0:
                bad_d.update((0, bm))
            else:
                rt2 = sqrt_mod_p(2, p)
                assert rt2 is not None
                sp1 = (am * pow(rt2, -1, p)) % p
                sp2 = (p - sp1) % p
                bad_d.update((sp1, sp2, (bm - sp1) % p, (bm - sp2) % p))
            joint_forbidden.append((p, bad_d))
    t0 = time.perf_counter()
    for delta in range(1, 500000):
        if any((delta % p) in bad_set for p, bad_set in joint_forbidden):
            continue
        b_top = b_base - delta
        if b_top <= delta:
            break
        if math.gcd(a_val, delta) != 1 or math.gcd(a_val, b_top) != 1:
            continue
        p_bot = a_val * a_val - 2 * delta * delta
        if pow(2, p_bot - 1, p_bot) != 1:
            continue
        p_top = (1 << (2 * k_gen + 1)) + (delta + 1) * (1 << (k_gen + 2)) - (2 * delta * delta - 1)
        if pow(2, p_top - 1, p_top) == 1 and is_prime_fast_crypto(p_bot, None) and is_prime_fast_crypto(p_top, None) and is_non_power(p_bot) and is_non_power(p_top):
            dt_ms = (time.perf_counter() - t0) * 1000.0
            c_blob_B, _, c_bits_B, tag_B = pack_chiral_auto(a_val, delta)
            c_blob_T, _, c_bits_T, tag_T = pack_chiral_auto(a_val, b_top)
            return {
                "k": k_gen, "delta": delta, "p_bottom": p_bot, "p_top": p_top,
                "track_bottom": (a_val, delta), "track_top": (a_val, b_top),
                "chiral_blob_bottom": c_blob_B, "chiral_blob_top": c_blob_T,
                "wire_bits_bottom": c_bits_B, "wire_bits_top": c_bits_T,
                "tag_bottom": tag_B, "tag_top": tag_T, "elapsed_ms": dt_ms,
            }
    raise RuntimeError("No vertical chiral prime pair found in delta range.")


def unpack_chiral_twin_pair(chiral_blob: bytes, mirror_mode: str = "horizontal_wall") -> Tuple[Coord, Coord]:
    """2-for-1 Chiral Twin Unpacker (`horizontal_wall` or `vertical_cone`)."""
    tr1 = unpack_chiral_auto(chiral_blob)
    a1, b1 = tr1
    if mirror_mode == "horizontal_wall":
        a2 = (a1 - 2) if ((a1 - 1) & (a1 - 2)) == 0 else (a1 + 2)
        return tr1, (a2, b1)
    if mirror_mode == "vertical_cone":
        return tr1, (a1, ((a1 - 1) >> 1) - b1)
    raise ValueError(f"Unknown chiral mirror_mode: {mirror_mode}")


def mine_bidirectional_recursive(
    max_generations: int = 4, norm_ceiling: int = 500_000, spiro: Optional[SpiroSeedEngine] = None
) -> Dict[int, Tuple[Coord, int, int, str]]:
    """Recursive Bidirectional Prime Miner from Track_7 = (3, 1)."""
    engine = spiro if spiro is not None else SpiroSeedEngine(5000)
    vault: Dict[int, Tuple[Coord, int, int, str]] = {7: ((3, 1), 0, 0, "ROOT_SEED")}
    rq: deque[Tuple[int, Coord, int]] = deque([(7, (3, 1), 0)])

    def register(pt: Coord, gen: int, parent_p: int, mode: str) -> None:
        g = math.gcd(abs(pt[0]), abs(pt[1]))
        if g == 0:
            return
        prim = (pt[0] // g, pt[1] // g)
        n_val = abs(norm_z2(prim))
        if n_val <= 2 or n_val % 8 not in (1, 7) or n_val > norm_ceiling:
            return
        root_n, exp_n = extract_power_base(n_val)
        if exp_n > 1:
            n_val = root_n
            if n_val <= 2 or n_val % 8 not in (1, 7):
                return
        if is_prime_fast_crypto(n_val, engine):
            if n_val not in vault:
                trs = compute_track_n(n_val, stop_after=1)
                if trs:
                    vault[n_val] = (trs[0], gen, parent_p, mode)
                    if gen < max_generations:
                        rq.append((n_val, trs[0], gen))
        else:
            trs = compute_track_n(n_val)
            if len(trs) >= 2:
                for p_sub, tr_sub in crack_all_prime_tracks(n_val, trs, engine).items():
                    if p_sub not in vault:
                        vault[p_sub] = (tr_sub, gen, parent_p, f"{mode}->Crack({n_val})")
                        if gen < max_generations:
                            rq.append((p_sub, tr_sub, gen))

    while rq:
        p_curr, tr_curr, gen = rq.popleft()
        ng = gen + 1
        for op_id in (1, 2, 3, 4):
            register(step_inverse(op_id, *tr_curr), ng, p_curr, f"REV_P{op_id}")
            register(step_inverse(op_id, *step_inverse(0, *tr_curr)), ng, p_curr, f"REV_P0_P{op_id}")
        for gl, gear in (("+G", (6, -4)), ("-G", (-6, 4))):
            sh = (tr_curr[0] + gear[0], tr_curr[1] + gear[1])
            register(sh, ng, p_curr, f"GEAR{gl}")
            rot = mul_z2(tr_curr, (1, 1))
            register((rot[0] + gear[0], rot[1] + gear[1]), ng, p_curr, f"ROT_GEAR{gl}")
            _, f1 = step_forward(*sh)
            _, f2 = step_forward(*f1)
            register(f1, ng, p_curr, f"FWD1({gl})")
            register(f2, ng, p_curr, f"FWD2({gl})")
    return vault


def sqrt2_mod_prime(q: int) -> Optional[int]:
    """Alias for `sqrt_mod_p(2, q)` returning modular square root of 2 mod `q` (or None if inert)."""
    if q < 3 or (q & 7) not in (1, 7):
        return None
    return sqrt_mod_p(2, q)


# Backwards-compatible API aliases
encode_pens_naf = encode_naf_sqrt2
decode_pens_naf = decode_naf_sqrt2
hilbert90_factor = factor_hilbert90_multi_rotor
passes_exponent_crystal_filter = is_allowed_two_shell_exponents
solve_3d_helix_prime = solve_3d_helix_coord
unwind_3d_helix = unwind_3d_conical_helix
golden_arc_prime_stepper = golden_silver_arc_stepper
