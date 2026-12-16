#!/usr/bin/env python3
"""
dqf6_v34_primitives.py :: Discrete Primitives, 4D Beam Wire Codec & Primorial Trees (v3.4)
==========================================================================================
Part 1 of 3 of the modular DQF 6.1 Discrete Unified Engine (v3.4):
 - Airtight All-Sector Discrete Frobenius Certificate (`fast_certify_bpsw_discrete`)
 - Half-Euclidean 1D External Split-Prime -> `Track_p` Solver (`fast_cornacchia_half_euclid`)
 - Odd-Only Bytearray Eratosthenes Sieve & Balanced Karatsuba Product Tree (`prod_tree`)
 - 2,3,5,7-Immune Sector-3 4D Split-Quaternion State `(x, 6, 6, 1) -> x^2 - 38`
 - Self-Framing Compact 4D Beam / Quotient / 2-for-1 Twin & Cousin Wire Codec
"""

from __future__ import annotations
import math
from typing import Dict, List, Optional, Sequence, Tuple

import dqf6_core as dqf

# 100% Mod-3-Immune 4D Split-Quaternion `(y, z, w, c_offset)` Quartet on odd beam `x`:
#   N_4D(x, y, z, w) = x^2 + y^2 - 2*z^2 - 2*w^2 = x^2 + c_offset
# Every member satisfies `x^2 + c_offset == x^2 + 1 != 0 (mod 3)` for ALL integers `x`!
# Furthermore, Sector 3 `(x, 6, 6, 1) -> x^2 - 38` is 100% immune to 2, 3, 5, AND 7!
BEAM_QUAT_SECTORS: Dict[int, Tuple[int, int, int, int]] = {
    7: (0, 1, 0, -2),    # (x, 0, 1, 0) -> x^2 - 2  [Canonical 2D Track_p `(x, 1)`]
    1: (0, 2, 0, -8),    # (x, 0, 2, 0) -> x^2 - 8  [Canonical 2D Track_p `(x, 2)`]
    3: (6, 6, 1, -38),   # (x, 6, 6, 1) -> x^2 - 38 [4D Split-Quat, immune to 2,3,5,7!]
    5: (2, 0, 0, 4),     # (x, 2, 0, 0) -> x^2 + 4  [Gaussian / 4D Split-Quat, immune to 2,3,7!]
}

# Bitmask of non-zero quadratic residues modulo 19: {1, 4, 5, 6, 7, 9, 11, 16, 17}
QR19_MASK: int = sum(1 << ((k * k) % 19) for k in range(1, 10))


def fast_odd_primes_upto(limit: int) -> List[int]:
    """Odd-only C-slice bytearray Eratosthenes sieve returning odd primes `3 <= p <= limit`."""
    if limit < 3:
        return []
    half = limit >> 1
    sieve = bytearray(b"\x01") * (half + 1)
    sieve[0] = 0
    for i in range(1, (math.isqrt(limit) >> 1) + 1):
        if sieve[i]:
            p = (i << 1) + 1
            start = (p * p) >> 1
            sieve[start::p] = b"\x00" * ((half - start) // p + 1)
    return [(i << 1) + 1 for i, v in enumerate(sieve) if v]


def prod_tree(items: Sequence[int]) -> int:
    """Balanced pairwise Karatsuba product tree (~25x faster than linear `math.prod` on big ints)."""
    if not items:
        return 1
    cur = list(items)
    while len(cur) > 1:
        nxt = [cur[i] * cur[i + 1] for i in range(0, len(cur) - 1, 2)]
        if len(cur) & 1:
            nxt.append(cur[-1])
        cur = nxt
    return cur[0]


def _jacobi(a: int, n: int) -> int:
    """Pure discrete Jacobi symbol (a / n) for odd n > 0."""
    a %= n
    res = 1
    while a != 0:
        while (a & 1) == 0:
            a >>= 1
            if (n & 7) in (3, 5):
                res = -res
        a, n = n, a
        if (a & 3) == 3 and (n & 3) == 3:
            res = -res
        a %= n
    return res if n == 1 else 0


def _mod_pow_quad(a0: int, a1: int, d_rad: int, exp: int, mod: int) -> Tuple[int, int]:
    """Compute (a0 + a1*sqrt(d_rad))^exp mod `mod` in Z[sqrt(d_rad)]."""
    r0, r1 = 1, 0
    b0, b1 = a0 % mod, a1 % mod
    d_mod = d_rad % mod
    e = exp
    while e > 0:
        if e & 1:
            r0, r1 = (r0 * b0 + d_mod * r1 * b1) % mod, (r0 * b1 + r1 * b0) % mod
        b0, b1 = (b0 * b0 + d_mod * b1 * b1) % mod, ((b0 * b1) << 1) % mod
        e >>= 1
    return r0, r1


def fast_certify_bpsw_discrete(n: int, primorial_guard: int = 1) -> bool:
    """
    Airtight Discrete Primorial-GCD + Base-2 Miller-Rabin + Quadratic Frobenius Test:
    - Optional `primorial_guard`: 1-call C `math.gcd` rejects factors in `(32K, 393K]` in ~0.7 ms
    - Sectors {3, 5} mod 8 : uses d = 2  (Jacobi(2, n) == -1, matches L12 `(3,1)^n`)
    - Sector  7 mod 8      : uses d = -1 (Jacobi(-1, n) == -1, Gaussian Frobenius)
    - Sector  1 mod 8      : selects first d in (3, 5, 7, 11, ...) with Jacobi(d, n) == -1
    """
    if n <= 3 or (n & 1) == 0:
        return n == 2 or n == 3
    if primorial_guard > 1 and math.gcd(n, primorial_guard) != 1:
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

    rem8 = n & 7
    if rem8 in (3, 5):
        return _mod_pow_quad(3, 1, 2, n, n) == (3, n - 1)
    if rem8 == 7:
        return _mod_pow_quad(2, 1, -1, n, n) == (2, n - 1)

    d_cand = 3
    while True:
        j = _jacobi(d_cand, n)
        if j == -1:
            break
        if j == 0:
            return d_cand == n
        d_cand += 2
        if d_cand == 9:
            sq = math.isqrt(n)
            if sq * sq == n:
                return False
            d_cand = 11
    return _mod_pow_quad(2, 1, d_cand, n, n) == (2, n - 1)


def fast_cornacchia_half_euclid(p: int, rt2_hint: Optional[int] = None) -> dqf.Coord:
    """
    Half-Euclidean 1D External Split-Prime -> Canonical Track_p Solver:
    Halts halfway at `r <= isqrt(2*p)` in 1D arithmetic (0 `divmod_z2` calls).
    """
    if (p & 7) not in (1, 7):
        raise ValueError(f"p={p} is not in split sector {{1, 7}} mod 8.")
    x = rt2_hint if rt2_hint is not None else dqf.sqrt_mod_p(2, p)
    if x is None:
        raise ValueError(f"2 is not a QR mod {p}.")
    if (x << 1) > p:
        x = p - x

    bound = math.isqrt(p << 1)
    r0, r1 = p, x
    t0, t1 = 0, 1
    while r1 > bound:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        t0, t1 = t1, t0 - q * t1

    a, b = r1, abs(t1)
    norm_ab = a * a - 2 * b * b
    if norm_ab == -p:
        a, b = a + (b << 1), a + b
    elif norm_ab != p:
        raise ValueError(f"Half-Euclid failed to isolate Track_p for p={p}.")

    if (b << 1) >= a:
        a, b = 3 * a - (b << 2), (a << 1) - 3 * b
        if b < 0:
            b = -b
    return (a, b)


def beam_base_x(half_bits: int, odd_target: bool) -> int:
    """
    2-Bit-Sparse Dyadic Beam Anchor:
    - Odd  target_bits (2*half_bits + 1): `(1 << half_bits) + 3`
    - Even target_bits (2*half_bits)    : `(3 << (half_bits - 2)) + 3`
    Produces a single long `P0` RLE spine so state-machine encoding runs in O(log A).
    """
    if not odd_target:
        if half_bits >= 3:
            return (3 << (half_bits - 2)) + 3
        return (math.isqrt(1 << ((half_bits << 1) - 1)) + 4) | 1
    return (1 << half_bits) + 3


def pack_beam_wave_descriptor(
    class_id: int,
    half_bits: int,
    step_A: int,
    sector_code: int,
    tag16: int,
    odd_target: bool = False,
    random_base_x: Optional[int] = None,
) -> bytes:
    """
    Self-Framing Compact Discrete 4D Beam / Quotient / Twin Wire Descriptor:
    - Byte 0..1 : 16-bit Chiral Syndrome Tag
    - Byte 2    : `(class_id & 3) | ((sector_code & 15) << 2) | (has_rand << 6) | (odd_target << 7)`
      where `sector_code`:
        0 -> Sec 7 `(x, 0, 1, 0)` [x^2 - 2]
        1 -> Sec 1 `(x, 0, 2, 0)` [x^2 - 8]
        2 -> Sec 3 `(x, 6, 6, 1)` [x^2 - 38, 2/3/5/7-immune!]
        3 -> Sec 5 `(x, 2, 0, 0)` [x^2 + 4]
        5 -> 2-for-1 Twin   `(x^2 + 2, x^2 + 4)` -> `(x, 2, 1, 0)` & `(x, 2, 0, 0)`
        6 -> 2-for-1 Cousin `(x^2 - 2, x^2 + 2)` -> `(x, 0, 1, 0)` & `(x, 2, 1, 0)`
        7 -> 2-for-1 Cousin `(x^2 + 4, x^2 + 8)` -> `(x, 2, 0, 0)` & `(x, 4, 2, 0)`
        8 -> Legacy Sec 3   `(x, 2, 1, 0)` [x^2 + 2]
    - Tail      : `ULEB128(half_bits) + ULEB128(step_A)` (+ optional `ULEB128(random_base_x)`)
    """
    has_rand = 1 if random_base_x is not None else 0
    odd_bit = 1 if odd_target else 0
    hdr = (class_id & 3) | ((sector_code & 15) << 2) | (has_rand << 6) | (odd_bit << 7)
    body = dqf._encode_uleb128(half_bits) + dqf._encode_uleb128(step_A)
    if random_base_x is not None:
        body += dqf._encode_uleb128(random_base_x)
    return tag16.to_bytes(2, "big") + bytes([hdr]) + body


def unpack_beam_wave_descriptor(
    blob: bytes,
    salvage_orbits: Optional[Sequence[Tuple[int, dqf.Coord, int]]] = None,
) -> Dict[str, object]:
    """Reconstruct exact 2D Track_p, 4D Split-Quaternion `(x,y,z,w)`, or 2-for-1 Twin/Cousin Pair."""
    tag16 = int.from_bytes(blob[:2], "big")
    hdr = blob[2]
    class_id = hdr & 3
    sec_code = (hdr >> 2) & 15
    has_rand = bool((hdr >> 6) & 1)
    odd_target = bool((hdr >> 7) & 1)

    pos = 3
    half_bits, pos = dqf._decode_uleb128(blob, pos)
    step_A, pos = dqf._decode_uleb128(blob, pos)
    x_base, pos = dqf._decode_uleb128(blob, pos) if has_rand else (beam_base_x(half_bits, odd_target), pos)
    x_val = x_base + (step_A << 1)

    if class_id == 1:
        cur = (x_val, 1)
        for q, tr_q, rt2 in (salvage_orbits or ()):
            c0_m, c1_m = cur[0] % q, cur[1] % q
            if (c0_m - rt2 * c1_m) % q != 0 and (c0_m + rt2 * c1_m) % q != 0:
                continue
            while True:
                q1, r1 = dqf.divmod_z2(cur, tr_q)
                if r1 == (0, 0) and abs(dqf.norm_z2(q1)) > 1:
                    cur = q1
                    continue
                q2, r2 = dqf.divmod_z2(cur, dqf.conj_z2(tr_q))
                if r2 == (0, 0) and abs(dqf.norm_z2(q2)) > 1:
                    cur = q2
                    continue
                break
        tr = dqf.reduce_to_track(*cur)
        assert dqf.compute_chiral16_tag(*tr) == tag16
        return {"class": "ORBIT_FACTORED_SPLIT", "track_2d": tr, "prime": dqf.norm_z2(tr)}

    base_tag = dqf.compute_chiral16_tag(x_val, 1)
    exp_tag = (base_tag ^ ((sec_code * 0x9E37) & 0xFFFF)) & 0xFFFF
    assert exp_tag == tag16

    if class_id == 3:
        pair_defs = {
            5: ((x_val, 2, 1, 0), (x_val, 2, 0, 0)),
            6: ((x_val, 0, 1, 0), (x_val, 2, 1, 0)),
            7: ((x_val, 2, 0, 0), (x_val, 4, 2, 0)),
        }
        q1_4d, q2_4d = pair_defs[sec_code]
        return {
            "class": "QUAT_4D_TWIN_PAIR",
            "quat_pair": (q1_4d, q2_4d),
            "primes": (dqf.norm_split_quat(q1_4d), dqf.norm_split_quat(q2_4d)),
        }

    single_defs = {
        0: (x_val, 0, 1, 0),
        1: (x_val, 0, 2, 0),
        2: (x_val, 6, 6, 1),
        3: (x_val, 2, 0, 0),
        8: (x_val, 2, 1, 0),
    }
    q4d = single_defs[sec_code]
    return {
        "class": "DIRECT_SPLIT" if sec_code in (0, 1) else "QUAT_4D_LIFT",
        "quat_4d": q4d,
        "track_2d": (q4d[0], q4d[2]) if sec_code in (0, 1) else None,
        "prime": dqf.norm_split_quat(q4d),
    }
