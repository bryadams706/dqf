#!/usr/bin/env python3
"""
dqf_ladder_headless.py — Zero-GUI Deterministic DQF v12.46 Prime Resonance & Verification Suite
===============================================================================================
Breaks DQF v12.46 into 5 isolated bottom-up layers to eliminate browser UI/timer phase
drift, segment-boundary gate clipping, and cyclotomic radTie scoring distortion.

Commands:
  1. Bottom-Up Invariant Audit (Layers 0, 1, 2):
       python dqf_ladder_headless.py verify
  2. Single-Rung Isolated A/B Hypothesis Test (Layer 3 — zero feedback drift):
       python dqf_ladder_headless.py ab --eng cyc24_solinas --bits 1280 --anchors 16
  3. Deterministic Multi-Core Ladder Climb (Layer 4 + Vault JSON/CSV export):
       python dqf_ladder_headless.py climb --eng auto_cycle --bits 2048 --rungs 20 --vault-out vault_clean.json
  4. Stateless Wire Verification & 1-Bit Self-Healing Test:
       python dqf_ladder_headless.py decode 0x... --corrupt-test
"""
from __future__ import annotations

import argparse
import csv
import json
import math
import multiprocessing as mp
import os
import random
import time
from typing import Dict, List, Optional, Tuple

try:
    import gmpy2 as _gmpy2  # Optional C/GMP big-int acceleration if installed

    def modpow(base: int, exp: int, mod: int) -> int:
        return int(_gmpy2.powmod(base, exp, mod))

    HAS_GMPY2 = True
except ImportError:
    modpow = pow
    HAS_GMPY2 = False


# ============================================================================
# LAYER 0: RING ALGEBRA Z[sqrt(2)], TRINOMIAL REDUCERS, BPSW & CHIRAL16 WIRES
# ============================================================================
def _build_pll64() -> Tuple[int, ...]:
    """Pure 4-Quadrant Fermat-17 Vernier PLL_64 ([0, 6, 17, 34, 51, 1, 18, 35, 52, ...], 4*17 === +4 mod 64)."""
    order = [0, 6]
    seen = [False] * 64
    seen[0] = True
    seen[6] = True
    for b in range(16):
        for q in (1, 2, 3):
            v = (b + 17 * q) & 63
            if not seen[v]:
                seen[v] = True
                order.append(v)
        v0 = (b + 1) & 63
        if not seen[v0]:
            seen[v0] = True
            order.append(v0)
    for k in range(64):
        if not seen[k]:
            order.append(k)
    return tuple(order)


PLL_64 = _build_pll64()

PRIME_TYPE_NAMES = {1: "pinpoint", 2: "entry", 3: "exit", 4: "interior"}
PRIME_SUBTYPE_GLYPHS = {
    11: "1A: DblBrdg [○█●█○]",
    12: "1B: RBrdgPin [██●█○]",
    13: "1C: LBrdgPin [○█●██]",
    14: "1D: DeepPin [██●██]",
    21: "2A: DeepPairE [██●○█]",
    22: "2B: BrdgPairE [○█●○█]",
    23: "2C: BrdgArcE [○█●○○]",
    24: "2D: DeepArcE [██●○○]",
    31: "3A: DeepPairX [█○●██]",
    32: "3B: BrdgPairX [█○●█○]",
    33: "3C: BrdgArcX [○○●█○]",
    34: "3D: DeepArcX [○○●██]",
    41: "4A: SymCtr [█○●○█]",
    42: "4B: RWallCtr [○○●○█]",
    43: "4C: LWallCtr [█○●○○]",
    44: "4D: WideCtr [○○●○○]",
}
PROTH_GROOVE_GLYPHS = PRIME_SUBTYPE_GLYPHS

SMALL_WITNESS_PRIMES = (
    5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97
)


def encode_uleb128(val: int) -> List[int]:
    if val < 0:
        raise ValueError("ULEB128 requires non-negative integer")
    out = []
    while True:
        b = val & 0x7F
        val >>= 7
        if val:
            out.append(b | 0x80)
        else:
            out.append(b)
            return out


def decode_uleb128(data: bytes, pos: int = 0) -> Tuple[int, int]:
    val, shift = 0, 0
    while True:
        if pos >= len(data):
            raise ValueError("Truncated ULEB128")
        b = data[pos]
        pos += 1
        val |= (b & 0x7F) << shift
        if (b & 0x80) == 0:
            return val, pos
        shift += 7


def _ctz(n: int) -> int:
    n = abs(n)
    return 0 if n == 0 else (n & -n).bit_length() - 1


def compute_chiral16_tag(a: int, b: int) -> int:
    """
    Exact Rosetta L02 Syracuse-walk + NAF-weighted Murmur3 Chiral16 syndrome.
    Bit-for-bit identical to dqf_core_lib_v81.js `computeChiral16Tag(aIn, bIn)` so
    stateless wires interoperate seamlessly across Python CLI and web suite.
    """
    mask32 = 0xFFFFFFFF
    p0 = 0
    odd = 0
    lspin = 0
    cur = 0
    gate = 0x5A3C
    ca, cb = int(a), int(b)

    while ca != 0 or cb != 0:
        if (ca & 1) == 0:
            if ca == 0:
                m0 = _ctz(cb)
                cnt = 1 + (m0 << 1)
                ca = cb >> m0
                cb = 0
            elif cb == 0:
                m1 = _ctz(ca)
                cnt = m1 << 1
                ca >>= m1
            else:
                m2 = min(_ctz(ca), _ctz(cb))
                cnt = m2 << 1
                ca >>= m2
                cb >>= m2
                if (ca & 1) == 0:
                    cnt += 1
                    ca, cb = cb, ca >> 1
            p0 += cnt
            cur += cnt
        else:
            s = 1 - 2 * int((ca < 0) ^ (cb <= 0))
            d0 = (ca ^ cb) & 1
            op = 1 + (1 - s) + d0
            nca = s * cb - (ca >> 1)
            ncb = (s * ca - cb + 1) >> 1
            ca, cb = nca, ncb
            odd += 1
            if op >= 3:
                lspin += 1
            gate = ((gate * 131) ^ ((cur + 1) * (op + 3))) & mask32
            cur += 1

    def _naf_w(x_val: int, k2: int) -> int:
        x = int(x_val)
        tot = 0
        pos = 0
        while x != 0:
            if (x & 1) == 0:
                mz = _ctz(x)
                x >>= mz
                pos += mz
            c = 2 - (x & 3)
            tot += (pos + 1) * (pos + k2) * c
            x = (x - c) >> 1
            pos += 1
        return tot

    ai, bi = int(a), int(b)
    l_rad = p0 + (odd << 1)
    h = (
        ((p0 * 0x9E3779B1) & mask32)
        ^ ((l_rad * 0x85EBCA77) & mask32)
        ^ (((_naf_w(ai, 3) & mask32) * 0xC2B2AE3D) & mask32)
        ^ (((_naf_w(bi, 2) & mask32) * 0x27D4EB2F) & mask32)
        ^ (((ai % 65537) * 0x165667B1) & mask32)
        ^ (((bi % 65537) * 0xD3A2646C) & mask32)
        ^ (((ai % 257) << 8) | (bi % 257))
        ^ gate
    ) & mask32
    h ^= h >> 16
    h = (h * 0x7FEB352D) & mask32
    h ^= h >> 15
    h = (h * 0x846CA68B) & mask32
    h ^= h >> 16
    return (((h & 0x3FFF) << 2) | ((lspin & 1) << 1) | (p0 & 1)) & 0xFFFF


def jacobi(a: int, n: int) -> int:
    if n <= 0 or (n & 1) == 0:
        raise ValueError("Jacobi requires odd n > 0")
    a %= n
    res = 1
    while a != 0:
        while (a & 1) == 0:
            a >>= 1
            r8 = n & 7
            if r8 in (3, 5):
                res = -res
        a, n = n, a
        if (a & 3) == 3 and (n & 3) == 3:
            res = -res
        a %= n
    return res if n == 1 else 0


def factor_small_odd(n: int) -> List[int]:
    """Extracts sorted distinct odd prime divisors of small k (k < 10^7)."""
    n = abs(n)
    while (n & 1) == 0 and n > 0:
        n >>= 1
    factors = []
    d = 3
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 2
    if n > 1:
        factors.append(n)
    return factors


def certify_sl2_bpsw(n: int, fast_spp2: bool = False) -> bool:
    """
    Discovery 45: Strong Base-2 Miller-Rabin + Unimodular SL_2(Z/nZ) Matrix-Trace
    Strong Lucas test (Q = 1, Jacobi(P^2 - 4, n) == -1, exit check 2*V_{d+1} == P*V_d mod n).
    """
    if n < 2:
        return False
    if n in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        return True
    if (n & 1) == 0 or (n % 3 == 0) or (n % 5 == 0) or (n % 7 == 0):
        return False

    # 1. Strong Base-2 Miller-Rabin
    nm1 = n - 1
    s2 = (nm1 & -nm1).bit_length() - 1
    d2 = nm1 >> s2
    x = modpow(2, d2, n)
    if x != 1 and x != nm1:
        for _ in range(s2 - 1):
            x = (x * x) % n
            if x == nm1:
                break
        else:
            return False

    if fast_spp2:
        return True

    # 2. Exact square guard
    rt = math.isqrt(n)
    if rt * rt == n:
        return False

    # 3. Select P >= 3 such that Delta = P^2 - 4 satisfies Jacobi(Delta, n) == -1
    p_lucas = 3
    while True:
        delta = p_lucas * p_lucas - 4
        g = math.gcd(delta, n)
        if 1 < g < n:
            return False
        if jacobi(delta, n) == -1:
            break
        p_lucas += 1

    # 4. Binary Lucas Matrix-Trace chain for (V_d, V_{d+1}) at Q = 1
    np1 = n + 1
    s_l = (np1 & -np1).bit_length() - 1
    d_l = np1 >> s_l

    v_k = p_lucas % n
    v_k1 = (p_lucas * p_lucas - 2) % n
    for bit_ch in bin(d_l)[3:]:
        if bit_ch == "0":
            v_k1 = (v_k * v_k1 - p_lucas) % n
            v_k = (v_k * v_k - 2) % n
        else:
            v_k = (v_k * v_k1 - p_lucas) % n
            v_k1 = (v_k1 * v_k1 - 2) % n

    # Strong Lucas condition 1: U_d == 0 (mod n) <=> 2*V_{d+1} == P*V_d (mod n) or V_d == 0
    if v_k == 0 or ((2 * v_k1 - p_lucas * v_k) % n == 0):
        return True
    # Strong Lucas condition 2: V_{d * 2^r} == 0 (mod n) for some 1 <= r < s_l
    for _ in range(s_l - 1):
        v_k = (v_k * v_k - 2) % n
        if v_k == 0:
            return True
    return False


def solinas_trinomial_pow_ref(
    base_small: int,
    exp_big: int,
    p_big: int,
    s_half: int,
    s_full: int,
    c_big: int,
    c2_big: int,
) -> int:
    """
    Reference port of Discovery 57A / dqf_engines_v121.js Barrett-Solinas Hybrid
    Trinomial Reducer for Layer-0 algebraic verification against C/GMP modpow.
    """
    if c_big >= (1 << s_half):
        return modpow(base_small, exp_big, p_big)

    w_2a = (c2_big * c_big).bit_length() + 2
    if w_2a <= s_half:
        r_shift = 2 * s_full // 1 if False else (2 * s_half + w_2a)
        mask_r = (1 << r_shift) - 1
        one_m = (1 << r_shift) % p_big
        is_two = base_small == 2
        bits = bin(exp_big)[2:]

        def _red_2a(t_val: int) -> int:
            t_lo = t_val & mask_r
            u0 = (-t_lo - ((c_big * t_lo) << s_half)) & mask_r
            r0 = (t_val + ((u0 * c2_big) << s_full) - ((u0 * c_big) << s_half) + u0) >> r_shift
            return (r0 - p_big) if r0 >= p_big else r0

        if is_two:
            res2 = one_m
            for ch in bits:
                res2 = _red_2a(res2 * res2)
                if ch == "1":
                    res2 <<= 1
                    if res2 >= p_big:
                        res2 -= p_big
            return _red_2a(res2)
        r2_mod = (one_m * one_m) % p_big
        b_m = _red_2a((base_small % p_big) * r2_mod)
        res_g = one_m
        for ch in bits:
            res_g = _red_2a(res_g * res_g)
            if ch == "1":
                res_g = _red_2a(res_g * b_m)
        return _red_2a(res_g)

    mask_s = (1 << s_half) - 1
    mask_2s = (1 << s_full) - 1
    m2p1 = mask_2s + 1
    p4 = p_big << 2
    is_two = base_small == 2
    bits = bin(exp_big)[2:]

    x = (base_small << s_full) % p_big
    for ch in bits[1:]:
        t_sq = x * x
        t_low = t_sq & mask_2s
        u_neg = 0 if t_low == 0 else (m2p1 - t_low)
        m0 = (u_neg + (((u_neg & mask_s) * c_big) << s_half)) & mask_2s
        u = ((t_sq + m0 - ((m0 * c_big) << s_half)) >> s_full) + m0 * c2_big
        for _ in range(6):
            u_top = u >> s_full
            if u_top < c2_big:
                break
            q_top = u_top // c2_big
            u -= ((q_top * c2_big) << s_full) - ((q_top * c_big) << s_half) + q_top
        if u >= p4 or u <= -p4:
            u %= p_big
        while u >= p_big:
            u -= p_big
        while u < 0:
            u += p_big
        x = u

        if ch == "1":
            if is_two:
                x += x
                if x >= p_big:
                    x -= p_big
            else:
                prod = x * base_small
                for _ in range(6):
                    p_top = prod >> s_full
                    if p_top < c2_big:
                        break
                    qg = p_top // c2_big
                    prod -= ((qg * c2_big) << s_full) - ((qg * c_big) << s_half) + qg
                if prod >= p4 or prod <= -p4:
                    prod %= p_big
                while prod >= p_big:
                    prod -= p_big
                while prod < 0:
                    prod += p_big
                x = prod

    # Final Montgomery de-scaling * R^(-1) mod p
    t_low_f = x & mask_2s
    u_f_neg = 0 if t_low_f == 0 else (m2p1 - t_low_f)
    m0_f = (u_f_neg + (((u_f_neg & mask_s) * c_big) << s_half)) & mask_2s
    u_f = ((x + m0_f - ((m0_f * c_big) << s_half)) >> s_full) + m0_f * c2_big
    for _ in range(6):
        f_top = u_f >> s_full
        if f_top < c2_big:
            break
        q_f = f_top // c2_big
        u_f -= ((q_f * c2_big) << s_full) - ((q_f * c_big) << s_half) + q_f
    if u_f >= p4 or u_f <= -p4:
        u_f %= p_big
    while u_f >= p_big:
        u_f -= p_big
    while u_f < 0:
        u_f += p_big
    return u_f


def rim_trinomial_root2(cand: int, kg: int, d_num: int, sgn_num: int, a_val: int, b_val: int) -> Optional[int]:
    """Discovery 31: Trinomial fold for 15:8 Rim candidate sqrt(2) == 2^((p+1)/4) mod p."""
    b_top = 2 * kg + 1
    mask_b = (1 << b_top) - 1
    s_mid = kg + 2
    c1 = d_num + sgn_num
    c0 = 2 * d_num * d_num - 1
    p4 = cand << 2

    def fold_lazy(val: int) -> int:
        q1 = val >> b_top
        t = (val & mask_b) + q1 * c0 - ((q1 * c1) << s_mid)
        q2 = t >> b_top
        if q2 != 0:
            t = (t & mask_b) + q2 * c0 - ((q2 * c1) << s_mid)
            q3 = t >> b_top
            if q3 != 0:
                t = (t & mask_b) + q3 * c0 - ((q3 * c1) << s_mid)
        return t

    def norm_full(val: int) -> int:
        t = fold_lazy(val)
        if t >= p4 or t <= -p4:
            t %= cand
        while t >= cand:
            t -= cand
        while t < 0:
            t += cand
        return t

    exp_bin = bin((cand + 1) >> 2)[2:]
    idx = 1
    pref = 1
    n_len = len(exp_bin)
    while idx < n_len:
        nxt = (pref << 1) | (1 if exp_bin[idx] == "1" else 0)
        if nxt >= b_top:
            break
        pref = nxt
        idx += 1
    x = 1 << pref
    for ch in exp_bin[idx:]:
        sq = fold_lazy(x * x)
        x = (sq << 1) if ch == "1" else sq
    x = norm_full(x)
    if norm_full(x * x) != 2:
        return None
    bw = norm_full(b_val * x)
    if bw == a_val:
        return x
    if bw + a_val == cand:
        return cand - x
    return None


def pack_siso_wire(hdr: int, param1: int, t_step: int, tag16: int) -> bytes:
    return bytes([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdr & 0xFF] + encode_uleb128(param1) + encode_uleb128(t_step))


def decode_siso_wire(raw: bytes) -> Dict:
    if len(raw) < 5:
        raise ValueError("Wire < 5 bytes")
    tag16 = (raw[0] << 8) | raw[1]
    hdr = raw[2]
    p1, pos = decode_uleb128(raw, 3)
    st, pos2 = decode_uleb128(raw, pos)
    if pos2 != len(raw):
        raise ValueError("Trailing bytes in wire")

    if hdr == 0x38:
        a_exp = p1
        if a_exp < 1 or a_exp > 32768:
            raise ValueError("Out-of-cone RevBa3 aExp")
        k_val = 513 + 2 * st
        y = k_val << a_exp
        y2 = y * y
        y3 = y2 * y
        y4 = y2 * y2
        y5 = y4 * y
        y6 = y4 * y2
        u3 = y6 + y4 + y2 + 1
        v3 = y5 + y3 + y
        if compute_chiral16_tag(u3, v3) != tag16:
            raise ValueError("RevBa3 Chiral16 mismatch")
        n3 = u3 * u3 - 2 * v3 * v3
        return {"prime": n3, "bits": n3.bit_length(), "t_step": st, "k_val": k_val, "tag16": tag16, "frame": f"RevTape_Ba3_{k_val}*2^{a_exp}(0x38)", "coords": (u3, v3)}

    if hdr == 0x37:
        a_exp = p1
        if a_exp < 1 or a_exp > 32768:
            raise ValueError("Out-of-cone Phi120 aExp")
        k_val = 513 + 2 * st
        y = k_val << a_exp
        y2 = y * y
        y4 = y2 * y2
        y6 = y4 * y2
        y8 = y4 * y4
        y10 = y8 * y2
        y12 = y8 * y4
        y14 = y12 * y2
        y16 = y8 * y8
        x = y4
        x2, x3, x4 = y8, y12, y16
        phi120 = x4 * x4 + x4 * x3 - x4 * x - x4 - x3 + x + 1
        tr_a = y16 + y14 + 2 * y12 + 3 * y10 + 3 * y8 + 3 * y6 + 2 * y4 + y2 + 1
        tr_b = (y14 + y12 + 2 * y10 + 2 * y8 + 2 * y6 + 2 * y4 + y2 + 1) * y
        if compute_chiral16_tag(tr_a, tr_b) != tag16:
            raise ValueError("Phi120 Chiral16 mismatch")
        return {"prime": phi120, "bits": phi120.bit_length(), "t_step": st, "k_val": k_val, "tag16": tag16, "frame": f"Pentadecet_Phi120_{k_val}*2^{a_exp}(0x37)", "coords": (tr_a, tr_b)}

    if hdr == 0x36:
        a_exp = p1
        if a_exp < 1 or a_exp > 32768:
            raise ValueError("Out-of-cone Phi40 aExp")
        k_val = 513 + 2 * st
        y = k_val << a_exp
        y2 = y * y
        y4 = y2 * y2
        y6 = y4 * y2
        y7 = y6 * y
        y8 = y4 * y4
        phi40 = y8 * y8 - y8 * y4 + y8 - y4 + 1
        tr_a = y8 + y6 - y4 + y2 + 1
        tr_b = y7 + y
        if compute_chiral16_tag(tr_a, tr_b) != tag16:
            raise ValueError("Phi40 Chiral16 mismatch")
        return {"prime": phi40, "bits": phi40.bit_length(), "t_step": st, "k_val": k_val, "tag16": tag16, "frame": f"SilverGolden_Phi40_{k_val}*2^{a_exp}(0x36)", "coords": (tr_a, tr_b)}

    if hdr < 0x10:
        target_bits = p1
        if target_bits < 16 or target_bits > 131072:
            raise ValueError("Out-of-cone 4D target_bits")
        ph_id = hdr & 3
        sec_id = (((hdr >> 2) & 3) << 1) | 1
        half_b = target_bits >> 1
        odd_t = (target_bits & 1) == 1
        if ph_id <= 1:
            xl = _spin_lock_axial(_beam_base_x(half_b, odd_t, 0))
            xh = (xl + st * _TOTAL_P_DRUM) if ph_id == 0 else (xl - st * _TOTAL_P_DRUM)
            q4 = {7: (xh, 0, 1, 0), 1: (xh, 0, 2, 0), 3: (xh, 6, 6, 1), 5: (xh, 0, 5, 3)}[sec_id]
            t_pt = (xh, 1)
        else:
            raise ValueError("Unsupported orthogonal 4D phase in headless CLI")
        mix = (((ph_id << 2) | ((sec_id >> 1) & 3)) * 0x9E37) & 0xFFFF
        if ((compute_chiral16_tag(t_pt[0], t_pt[1]) ^ mix) & 0xFFFF) != tag16:
            raise ValueError("4D Sector Chiral16 mismatch")
        cand4 = q4[0] * q4[0] + q4[1] * q4[1] - 2 * (q4[2] * q4[2] + q4[3] * q4[3])
        ph_lbl = "8'_0deg_Fwd(+P_drum)" if ph_id == 0 else "8'_180deg_Rev(-P_drum)"
        return {"prime": cand4, "bits": target_bits, "t_step": st, "tag16": tag16, "frame": f"Sector_{sec_id}_{ph_lbl}", "coords": q4}

    if hdr in (0x31, 0x34, 0x35):
        m_lvl = 0 if hdr == 0x31 else (4 if hdr == 0x34 else 6)
        k_base = 513 if m_lvl == 0 else 3
        a_exp = p1
        if a_exp < 1 or a_exp > 32768:
            raise ValueError("Out-of-cone Solinas aExp")
        k_val = k_base + 2 * st
        y = k_val << a_exp
        for _ in range(m_lvl):
            y *= y
        y2 = y * y
        y4 = y2 * y2
        phi = y4 * y4 - y4 + 1
        tr_a, tr_b = y4 + y2 + 1, y2 * y + y
        if compute_chiral16_tag(tr_a, tr_b) != tag16:
            raise ValueError("Solinas Chiral16 mismatch")
        return {"prime": phi, "bits": phi.bit_length(), "t_step": st, "tag16": tag16, "frame": f"Proven_Solinas_Phi{24<<m_lvl}({k_val}*2^{a_exp})", "coords": (tr_a, tr_b)}

    if hdr in (0x30, 0x32, 0x33):
        m_lvl = 0 if hdr == 0x30 else (4 if hdr == 0x32 else 6)
        a_pow = (p1 - 1) if m_lvl == 0 else p1
        if a_pow < 1 or a_pow > 32768:
            raise ValueError("Out-of-cone Classic exponent")
        x_val = (1 << a_pow) + 2 + 2 * st
        y = x_val
        for _ in range(m_lvl):
            y *= y
        y2 = y * y
        y4 = y2 * y2
        phi = y4 * y4 - y4 + 1
        tr_a, tr_b = y4 + y2 + 1, y2 * y + y
        if compute_chiral16_tag(tr_a, tr_b) != tag16:
            raise ValueError("Classic Cyc Chiral16 mismatch")
        return {"prime": phi, "bits": phi.bit_length(), "t_step": st, "tag16": tag16, "frame": f"Phi_{24<<m_lvl}(2^{a_pow}+{2*st+2})", "coords": (tr_a, tr_b)}

    if hdr == 0x40:
        n_exp = p1
        if n_exp < 8 or n_exp > 131072:
            raise ValueError("Out-of-cone Proth nExp")
        if tag16 == 0xD501:
            k_val = st
            if (k_val & 1) == 0:
                raise ValueError("Invalid legacy Proth k")
        else:
            k_val = 513 + 2 * st
            exp_tag = compute_chiral16_tag(k_val, n_exp)
            if exp_tag == 0xD501:
                exp_tag = 0xD503
            if exp_tag != tag16:
                raise ValueError("Proth Chiral16 mismatch")
        cand = (k_val << n_exp) + 1
        return {"prime": cand, "bits": cand.bit_length(), "t_step": st, "k_val": k_val, "tag16": tag16, "frame": f"Proth_{k_val}*2^{n_exp}+1", "coords": (k_val, 1 << n_exp)}

    if 0x44 <= hdr <= 0x4D:
        r_idx = hdr - 0x44
        m_exp = p1
        q_val = st
        if m_exp < 4 or m_exp > 65536 or q_val < 1 or (q_val & 1) == 0:
            raise ValueError("Invalid Rosetta L05 descriptor")
        a_r = (-1, 1, -3, 3, -7, 7, -17, 17, -41, 41)[r_idx]
        b_r = (1, 1, 2, 2, 5, 5, 12, 12, 29, 29)[r_idx]
        xm = (3 * q_val) << m_exp
        a_val = xm + a_r
        b_val = b_r
        if compute_chiral16_tag(a_val, b_val) != tag16:
            raise ValueError("Rosetta L05 Chiral16 mismatch")
        cand = a_val * a_val - 2 * b_val * b_val
        r_lbl = ("(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+")[r_idx]
        return {"prime": cand, "bits": cand.bit_length(), "t_step": q_val, "tag16": tag16, "frame": f"Rosetta_L05_{r_lbl}(0x{hdr:02x})", "coords": (a_val, b_val)}

    if hdr in (0x20, 0x21):
        target_bits = p1
        if target_bits < 16 or target_bits > 65536 or (st & 1) == 0:
            raise ValueError("Invalid Rim descriptor")
        is_m = (hdr & 1) == 1
        kg = (target_bits >> 1) - 1
        a_val = ((1 << (kg + 1)) - 1) if is_m else ((1 << (kg + 1)) + 1)
        b_val = (1 << kg) - st
        if b_val <= 0 or 2 * b_val >= a_val or math.gcd(a_val, b_val) != 1 or compute_chiral16_tag(a_val, b_val) != tag16:
            raise ValueError("Rim Chiral16 or Track_N mismatch")
        cand = a_val * a_val - 2 * b_val * b_val
        if cand.bit_length() != target_bits:
            raise ValueError("Rim bit-length mismatch")
        return {"prime": cand, "bits": target_bits, "t_step": st, "tag16": tag16, "frame": "15:8_Rim_mersenne_right" if is_m else "15:8_Rim_fermat_left", "coords": (a_val, b_val)}

    raise ValueError(f"Unsupported wire header 0x{hdr:02x}")


def heal_siso_wire(corrupted: bytes) -> Tuple[bytes, Dict, int, int]:
    """Repairs single-bit wire corruption using Chiral16 + BPSW primality check."""
    try:
        dec0 = decode_siso_wire(corrupted)
        if certify_sl2_bpsw(dec0["prime"], dec0["bits"] >= 4096):
            return corrupted, dec0, -1, -1
    except ValueError:
        pass

    buf = bytearray(corrupted)
    for b_idx in range(len(buf)):
        for bit in range(8):
            buf[b_idx] ^= 1 << bit
            try:
                dec = decode_siso_wire(bytes(buf))
                if dec["prime"] > 2 and certify_sl2_bpsw(dec["prime"], dec["bits"] >= 4096):
                    return bytes(buf), dec, b_idx, bit
            except ValueError:
                pass
            buf[b_idx] ^= 1 << bit
    raise ValueError("No valid 1-bit Chiral16 + prime neighbor found")


# ============================================================================
# LAYER 1: PERSISTENT SIEVE WHEELS & EXACT MODULAR ROOT CACHES
# ============================================================================
_ODD_CACHE: Dict[str, object] = {"lim": 0, "primes": []}
_WHEEL_CACHE: Dict[str, object] = {}
_ROOT_CACHE: Dict[str, int] = {}
_RIM_SPLIT_CACHE: Dict[int, List[Tuple[int, int]]] = {}


def get_odd_primes(limit: int) -> List[int]:
    lim = max(16384, int(limit))
    cached_lim = int(_ODD_CACHE["lim"])
    if cached_lim >= lim:
        plist: List[int] = _ODD_CACHE["primes"]  # type: ignore[assignment]
        if cached_lim == lim:
            return plist
        # Binary search upper bound
        lo, hi = 0, len(plist)
        while lo < hi:
            mid = (lo + hi) >> 1
            if plist[mid] <= lim:
                lo = mid + 1
            else:
                hi = mid
        return plist[:lo]

    half = (lim >> 1) + 1
    sv = bytearray(half)
    r_lim = math.isqrt(lim)
    for i in range(1, (r_lim >> 1) + 1):
        if not sv[i]:
            p = 2 * i + 1
            start = (p * p) >> 1
            cnt = ((half - 1 - start) // p) + 1
            sv[start::p] = b"\x01" * cnt
    primes = [2 * i + 1 for i in range(1, half) if not sv[i] and (2 * i + 1) <= lim]
    _ODD_CACHE["lim"] = lim
    _ODD_CACHE["primes"] = primes
    return primes


def resolve_sieve_limit(bits: int, gear: int = 0) -> int:
    if gear and gear > 0:
        return gear
    if bits >= 8192:
        return 1048576
    if bits >= 3072:
        return 524288
    return 262144


def sqrt_mod_p_num(c_val: int, p: int) -> Optional[int]:
    """Solves x^2 == c_val (mod p) for odd prime p; returns None if non-residue."""
    a = c_val % p
    if a == 0:
        return 0
    if pow(a, (p - 1) >> 1, p) != 1:
        return None
    if (p & 3) == 3:
        return pow(a, (p + 1) >> 2, p)
    if (p & 7) == 5:
        v = pow((2 * a) % p, (p - 5) >> 3, p)
        i = (2 * a * v * v) % p
        return (a * v * (i - 1)) % p
    q = p - 1
    s = (q & -q).bit_length() - 1
    q >>= s
    z = 2
    while pow(z, (p - 1) >> 1, p) != p - 1:
        z += 1
    m = s
    c = pow(z, q, p)
    t = pow(a, q, p)
    r = pow(a, (q + 1) >> 1, p)
    while t != 1:
        i = 1
        tt = (t * t) % p
        while tt != 1:
            tt = (tt * tt) % p
            i += 1
        b = pow(c, 1 << (m - i - 1), p)
        m = i
        c = (b * b) % p
        t = (t * c) % p
        r = (r * b) % p
    return r


_DRUM_PRIMES = (7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73)


def _init_axial_tumblers() -> Tuple[List[Tuple[int, int]], int]:
    tumblers: List[Tuple[int, int]] = []
    tot = 2
    for q in _DRUM_PRIMES:
        bad = 0
        for c_pos in (2, 8, 38, 68):
            rm = c_pos % q
            if rm == 0:
                bad |= 1
            else:
                rt = sqrt_mod_p_num(rm, q)
                if rt is not None:
                    bad |= (1 << rt) | (1 << ((q - rt) % q))
        tumblers.append((q, bad))
        tot *= q
    return tumblers, tot


_AXIAL_TUMBLERS, _TOTAL_P_DRUM = _init_axial_tumblers()


def _beam_base_x(half_b: int, odd_t: bool, seed_offset: int = 0) -> int:
    base = ((43 << (half_b - 5)) + 1) if odd_t else ((3 << (half_b - 2)) + 3)
    return base + seed_offset * _TOTAL_P_DRUM * 64 if seed_offset else base


def _spin_lock_axial(x_base: int) -> int:
    x = x_base
    stride = 2
    for q, bad in _AXIAL_TUMBLERS:
        r = x % q
        sm = stride % q
        clicks = 0
        while (bad >> r) & 1:
            r += sm
            if r >= q:
                r -= q
            clicks += 1
        if clicks > 0:
            x += clicks * stride
        stride *= q
    return x


def get_gen_cyc_wheel(n_cyc: int, deg: int, a_exp: int, k_base: int, s_lim: int) -> List[Tuple[int, Tuple[int, ...]]]:
    wk = f"GC:{n_cyc}:{a_exp}:{s_lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]
    odds = get_odd_primes(s_lim)
    cop = [c for c in range(1, n_cyc, 2) if c % 5 != 0 and (n_cyc != 120 or c % 3 != 0)]
    wheel: List[Tuple[int, Tuple[int, ...]]] = []
    for p in odds:
        if p % n_cyc != 1:
            continue
        rk = f"GC{n_cyc}:{p}"
        r = _ROOT_CACHE.get(rk, 0)
        if not r:
            e_n = (p - 1) // n_cyc
            g = 2
            while True:
                r = pow(g, e_n, p)
                ok = pow(r, n_cyc >> 1, p) != 1 and pow(r, n_cyc // 5, p) != 1
                if ok and n_cyc == 120:
                    ok = pow(r, 40, p) != 1
                if ok:
                    break
                g += 1
            _ROOT_CACHE[rk] = r
        inv_2a = pow((p + 1) >> 1, a_exp, p)
        m_b = k_base % p
        bads = []
        for c_exp in cop:
            rw = pow(r, c_exp, p)
            v = (rw * inv_2a) % p
            d0 = (v - m_b) % p
            bads.append(((d0 + p) >> 1) if (d0 & 1) else (d0 >> 1))
        wheel.append((p, tuple(bads)))
    _WHEEL_CACHE[wk] = wheel
    return wheel


def sqrt_mod_p_2(p: int) -> int:
    """Solves x^2 == 2 (mod p) for split primes p == +-1 (mod 8); returns 0 if inert."""
    r8 = p & 7
    if r8 not in (1, 7):
        return 0
    if r8 == 7:
        return pow(2, (p + 1) >> 2, p)
    # Tonelli-Shanks for p == 1 (mod 8)
    q = p - 1
    s = (q & -q).bit_length() - 1
    q >>= s
    z = 3
    while pow(z, (p - 1) >> 1, p) != p - 1:
        z += 2
    m = s
    c = pow(z, q, p)
    t = pow(2, q, p)
    r = pow(2, (q + 1) >> 1, p)
    while t != 1:
        i = 1
        tt = (t * t) % p
        while tt != 1:
            tt = (tt * tt) % p
            i += 1
        b = pow(c, 1 << (m - i - 1), p)
        m = i
        c = (b * b) % p
        t = (t * c) % p
        r = (r * b) % p
    return r


def get_cyc_wheel(is_sol: bool, m_lvl: int, exp_p: int, k_base: int, deg: int, n_cyc: int, s_lim: int) -> List[Tuple[int, Tuple[int, ...]]]:
    wk = f"{'S' if is_sol else 'C'}:{m_lvl}:{exp_p}:{s_lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]

    odds = get_odd_primes(s_lim)
    wheel: List[Tuple[int, Tuple[int, ...]]] = []
    half_j = (1 << (m_lvl - 1)) if m_lvl > 0 else 0

    for p in odds:
        if p % n_cyc != 1:
            continue
        rk = f"{m_lvl}:{p}"
        r = _ROOT_CACHE.get(rk, 0)
        if not r:
            e_n = (p - 1) // n_cyc
            g = 2
            while True:
                r = pow(g, e_n, p)
                y = pow(r, 1 << m_lvl, p)
                y4 = (y * y) % p
                y4 = (y4 * y4) % p
                if ((y4 * y4) - y4 + 1) % p == 0:
                    break
                g += 1
            _ROOT_CACHE[rk] = r

        inv_2a = pow((p + 1) >> 1, exp_p, p) if is_sol else 1
        m_b = (k_base % p) if is_sol else ((pow(2, exp_p, p) + 2) % p)
        bads: List[int] = []

        if m_lvl == 0:
            r2 = (r * r) % p
            r4 = (r2 * r2) % p
            r5 = (r * r4) % p
            r7 = (r5 * r2) % p
            r11 = (r7 * r4) % p
            for r0 in (r, p - r, r5, p - r5, r7, p - r7, r11, p - r11):
                v = ((r0 * inv_2a) % p) if is_sol else r0
                d0 = (v - m_b) % p
                bads.append(((d0 + p) >> 1) if (d0 & 1) else (d0 >> 1))
        else:
            r2 = (r * r) % p
            r4 = (r2 * r2) % p
            r5 = (r * r4) % p
            r7 = (r5 * r2) % p
            r11 = (r7 * r4) % p
            r13 = (r11 * r2) % p
            r17 = (r13 * r4) % p
            r19 = (r17 * r2) % p
            r23 = (r19 * r4) % p
            s24 = (r23 * r) % p
            b8 = (r, r5, r7, r11, r13, r17, r19, r23)
            cs = 1
            for _ in range(half_j):
                for b_root in b8:
                    rw = (b_root * cs) % p
                    for r0 in (rw, p - rw):
                        v = ((r0 * inv_2a) % p) if is_sol else r0
                        d0 = (v - m_b) % p
                        bads.append(((d0 + p) >> 1) if (d0 & 1) else (d0 >> 1))
                cs = (cs * s24) % p

        wheel.append((p, tuple(bads)))

    _WHEEL_CACHE[wk] = wheel
    return wheel


def get_proth_wheel(n_exp: int, s_lim: int) -> List[Tuple[int, int]]:
    wk = f"P:{n_exp}:{s_lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]
    odds = get_odd_primes(s_lim)
    tbl = []
    for p in odds:
        p2 = pow(2, n_exp, p)
        rem0 = (513 * p2 + 1) % p
        inv_step = pow((p2 * 2) % p, -1, p)
        bad_t = (((p - rem0) % p) * inv_step) % p
        tbl.append((p, bad_t))
    _WHEEL_CACHE[wk] = tbl
    return tbl


def get_rim_wheel(kg: int, s_lim: int) -> Dict[str, List]:
    wk = f"RF:{kg}:{s_lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]

    if s_lim not in _RIM_SPLIT_CACHE:
        odds = get_odd_primes(s_lim)
        splits: List[Tuple[int, int]] = []
        for p in odds:
            if p < 7:
                continue
            r8 = p & 7
            if r8 in (1, 7):
                rt = sqrt_mod_p_2(p)
                if rt:
                    splits.append((p, (rt * ((p + 1) >> 1)) % p))
        _RIM_SPLIT_CACHE[s_lim] = splits

    odds_in = get_odd_primes(min(s_lim, 131072))
    in_m: List[Tuple[int, int]] = []
    in_f: List[Tuple[int, int]] = []
    for iq in odds_in:
        if (iq & 7) in (1, 7):
            continue
        p2k = pow(2, kg, iq)
        p2k1 = (p2k * 2) % iq
        if p2k1 == 1:
            in_m.append((iq, p2k))
        elif p2k1 == iq - 1:
            in_f.append((iq, p2k))

    sp_m: List[Tuple[int, int, int]] = []
    sp_f: List[Tuple[int, int, int]] = []
    for sp_p, sp_inv in _RIM_SPLIT_CACHE[s_lim]:
        sp_p2 = pow(2, kg, sp_p)
        am_m = (sp_p2 * 2 - 1) % sp_p
        rm_m = 0 if am_m == 0 else (am_m * sp_inv) % sp_p
        sp_m.append((sp_p, sp_p2 if am_m == 0 else (sp_p2 - rm_m) % sp_p, sp_p2 if am_m == 0 else (sp_p2 + rm_m) % sp_p))
        am_f = (sp_p2 * 2 + 1) % sp_p
        rm_f = 0 if am_f == 0 else (am_f * sp_inv) % sp_p
        sp_f.append((sp_p, sp_p2 if am_f == 0 else (sp_p2 - rm_f) % sp_p, sp_p2 if am_f == 0 else (sp_p2 + rm_f) % sp_p))

    res = {"in_m": in_m, "in_f": in_f, "sp_m": sp_m, "sp_f": sp_f}
    _WHEEL_CACHE[wk] = res
    return res


# ============================================================================
# LAYER 2: HALO SIEVE, 4-TYPE/8-SUBTYPE MOAT-SHORELINE & DETERMINISTIC SOLVERS
# ============================================================================
_CORR_CACHE: Dict[str, bytearray] = {}
_CORR_KEYS: List[str] = []


def sieve_corridor_cached(c_key: str, sieve_fn, seg_base: int, seg_len: int, step_unit: int = 1, min_origin: int = 0) -> Tuple[bytearray, int, int]:
    if c_key and seg_base >= min_origin and seg_base + seg_len <= 16512:
        c_buf = _CORR_CACHE.get(c_key)
        if c_buf is None:
            if len(_CORR_KEYS) >= 24:
                _CORR_CACHE.pop(_CORR_KEYS.pop(0), None)
            c_buf = bytearray(16896)
            sieve_fn(c_buf, 0, 16896)
            _CORR_CACHE[c_key] = c_buf
            _CORR_KEYS.append(c_key)
        return c_buf, seg_base, seg_len
    return sieve_with_halo(sieve_fn, seg_base, seg_len, step_unit, min_origin)


def sieve_with_halo(sieve_fn, seg_base: int, seg_len: int, step_unit: int = 1, min_origin: int = 0) -> Tuple[bytearray, int, int]:
    """Pads sieve segment with max(128, 32*step_unit) halo for 2D toroidal spoke & boundary fidelity."""
    halo = max(128, 32 * step_unit)
    buf_orig = max(min_origin, seg_base - halo)
    left_pad = seg_base - buf_orig
    full_len = left_pad + seg_len + halo
    full_buf = bytearray(full_len)
    sieve_fn(full_buf, buf_orig, full_len)
    return full_buf, left_pad, seg_len


def classify_blk_type(full_buf: bytearray, pad: int, idx: int, step_unit: int = 1) -> int:
    p = pad + idx
    n = len(full_buf)
    l_comp = True if (p - step_unit < 0) else (full_buf[p - step_unit] != 0)
    r_comp = True if (p + step_unit >= n) else (full_buf[p + step_unit] != 0)
    if l_comp and r_comp:
        return 1
    if l_comp and not r_comp:
        return 2
    if not l_comp and r_comp:
        return 3
    return 4


def classify_blk_subtype(full_buf: bytearray, pad: int, idx: int, step_unit: int = 1) -> int:
    p = pad + idx
    n = len(full_buf)
    l2 = True if (p - 2 * step_unit < 0) else (full_buf[p - 2 * step_unit] != 0)
    l1 = True if (p - step_unit < 0) else (full_buf[p - step_unit] != 0)
    r1 = True if (p + step_unit >= n) else (full_buf[p + step_unit] != 0)
    r2 = True if (p + 2 * step_unit >= n) else (full_buf[p + 2 * step_unit] != 0)
    if l1 and r1:
        return 14 if (l2 and r2) else (12 if l2 else (13 if r2 else 11))
    if l1 and not r1:
        return 21 if (l2 and r2) else (22 if r2 else (23 if not l2 else 24))
    if not l1 and r1:
        return 31 if (l2 and r2) else (32 if l2 else (33 if not r2 else 34))
    return 41 if (l2 and r2) else (42 if r2 else (43 if l2 else 44))


_ACTIVE_ANC_Q: Optional[Dict[str, int]] = None


def score_moat_shoreline(full_buf: bytearray, pad: int, idx: int, u: int, tp: int, seg_base: int = 0, k_base: int = 0) -> int:
    """Exact port of dqf_engines.js v12.21 mirror-symmetric 16-state + 4-step moat cap + Chiral Squeeze-Trim + L11 Pilot `scoreMoatShoreline`."""
    p = pad + idx
    n = len(full_buf)
    lm = 0
    while lm < 4 and p - (lm + 1) * u >= 0 and full_buf[p - (lm + 1) * u] != 0:
        lm += 1
    rm = 0
    while rm < 4 and p + (rm + 1) * u < n and full_buf[p + (rm + 1) * u] != 0:
        rm += 1
    mx = lm if lm > rm else rm
    tot = lm + rm
    g_st = seg_base + idx
    aq = _ACTIVE_ANC_Q
    pll17_bonus = 2 if (((g_st * 17) & 63) < 16) else 0
    spoke_bonus = 0
    if u == 2 and k_base != 5:
        spk_cnt = (
            (1 if (g_st - 64 >= 1 and p >= 64 and full_buf[p - 64] == 0) else 0)
            + (1 if (g_st - 128 >= 1 and p >= 128 and full_buf[p - 128] == 0) else 0)
            + (1 if (p + 64 < n and full_buf[p + 64] == 0) else 0)
            + (1 if (p + 128 < n and full_buf[p + 128] == 0) else 0)
        )
        spoke_bonus = 6 if spk_cnt >= 3 else (4 if spk_cnt == 2 else (2 if spk_cnt == 1 else 0))
    l2_comp = True if (p - 2 * u < 0) else (full_buf[p - 2 * u] != 0)
    r2_comp = True if (p + 2 * u >= n) else (full_buf[p + 2 * u] != 0)
    rad_tie = 0
    if k_base < 0:
        k_pr = (-k_base) + 2 * g_st
        rad_tie = (48 if k_pr % 3 == 0 else 0) + (30 if k_pr % 5 == 0 else 0) + (16 if k_pr % 7 == 0 else 0) + (10 if k_pr % 11 == 0 else 0)
    chiral_gain = 0
    if aq:
        dc_i = int(aq.get("dc4Int", 0) or 0)
        dc_z2 = aq.get("dcZ2")
        has_z2 = isinstance(dc_z2, (tuple, list)) and len(dc_z2) == 2
        dc_lo_pre = (_cmp_z2(int(dc_z2[0]), int(dc_z2[1]), 20, -20) <= 0) if has_z2 else (dc_i <= -414)
        dc_hi_pre = (_cmp_z2(int(dc_z2[0]), int(dc_z2[1]), -20, 20) >= 0) if has_z2 else (dc_i >= 414)
        dc_lo_cush = (_cmp_z2(int(dc_z2[0]), int(dc_z2[1]), 80, -60) <= 0) if has_z2 else (dc_i <= -243)
        dc_hi_cush = (_cmp_z2(int(dc_z2[0]), int(dc_z2[1]), -80, 60) >= 0) if has_z2 else (dc_i >= 243)
        a_tp = int(aq.get("anchorSubId", 12) or 12) // 10
        has_quad = ("targetSign" in aq and aq["targetSign"] is not None)
        if dc_lo_pre:
            chiral_gain = 34 if tp == 3 else (10 if tp in (1, 4) else -24)
        elif dc_hi_pre:
            chiral_gain = 34 if tp == 2 else (10 if tp in (1, 4) else -24)
        elif has_quad:
            t_sg = int(aq["targetSign"])
            l_sg = int(aq.get("lastSign", 0) or 0)
            z_st = int(aq.get("zeroStreak", 0) or 0)
            c_vel = int(aq.get("chiralVel", 1) or 1)
            zero_pen = -18 if z_st >= 2 else (-10 if z_st == 1 else -4)
            if t_sg == 1:
                chiral_gain = 28 if tp == 3 else (-20 if tp == 2 else zero_pen)
            elif t_sg == -1:
                chiral_gain = 28 if tp == 2 else (-20 if tp == 3 else zero_pen)
            else:
                opp_tp = 3 if l_sg == -1 else 2
                same_tp = 2 if l_sg == -1 else 3
                tilt = 0
                if tp in (1, 4):
                    if l2_comp and r2_comp:
                        tilt = 4
                    elif c_vel == 1 and l2_comp and not r2_comp:
                        tilt = 3
                    elif c_vel == -1 and not l2_comp and r2_comp:
                        tilt = 3
                    elif (c_vel == 1 and not l2_comp and r2_comp) or (c_vel == -1 and l2_comp and not r2_comp):
                        tilt = -3
                chiral_gain = (18 + tilt) if tp == 1 else ((22 + tilt) if tp == 4 else (8 if tp == opp_tp else (-22 if tp == same_tp else 0)))
        elif dc_lo_cush:
            chiral_gain = 16 if tp == 3 else (-10 if tp == 2 else 0)
        elif dc_hi_cush:
            chiral_gain = 16 if tp == 2 else (-10 if tp == 3 else 0)
        elif a_tp == 2 and tp == 3:
            chiral_gain = 12
        elif a_tp == 3 and tp == 2:
            chiral_gain = 12
        elif a_tp in (1, 4) and tp in (2, 3):
            chiral_gain = 10
    if tp == 1:
        pin_sym = 28 if (l2_comp and r2_comp) else (16 if (l2_comp or r2_comp) else 8)
        return mx * 8 + tot * 4 + pin_sym + rad_tie + pll17_bonus + spoke_bonus + chiral_gain
    la = 0
    while la < 16 and p - (la + 1) * u >= 0 and full_buf[p - (la + 1) * u] == 0:
        la += 1
    ra = 0
    while ra < 16 and p + (ra + 1) * u < n and full_buf[p + (ra + 1) * u] == 0:
        ra += 1
    arc_w = la + 1 + ra
    if tp in (2, 3):
        across_wall = r2_comp if tp == 2 else l2_comp
        deep_wall = l2_comp if tp == 2 else r2_comp
        pair_score = (36 if deep_wall else 18) if across_wall else (8 if deep_wall else 22)
        return pair_score + mx * 6 + tot * 2 + rad_tie + pll17_bonus + spoke_bonus + chiral_gain
    ctr_score = 44 if (l2_comp and r2_comp) else (28 if (l2_comp or r2_comp) else max(0, 22 - (arc_w - 3) * 4))
    return ctr_score + rad_tie + pll17_bonus + spoke_bonus + chiral_gain


def sort_pocket_by_moat(
    arr: List[int],
    full_buf: bytearray,
    pad: int,
    u: int,
    tp_hint: int,
    seg_base: int,
    k_base: int,
    center_ref: int = -1,
) -> List[int]:
    if len(arr) <= 1:
        return arr
    has_center = center_ref >= 0
    scored = []
    for ord_i, idx in enumerate(arr):
        tp = tp_hint or classify_blk_type(full_buf, pad, idx, u)
        dist_pen = (abs(idx - center_ref) // u) * 6 if has_center else 0
        sc = score_moat_shoreline(full_buf, pad, idx, u, tp, seg_base, k_base) - dist_pen
        scored.append((-sc, ord_i, idx))
    scored.sort()
    return [x[2] for x in scored]


def build_radial_bidir_indices(
    full_buf: bytearray,
    pad: int,
    seg_len: int,
    center_idx: int,
    u: int,
    seg_base: int,
    k_base: int,
    pure_prox: bool = False,
) -> List[int]:
    """Tight 4*u radial micro-ring ordering matching dqf_engines.js v12.30 (unified Ring-0 center + 3u)."""
    out: List[int] = []
    max_r = max(center_idx, seg_len - 1 - center_idx)
    if pure_prox:
        if 0 <= center_idx < seg_len and full_buf[pad + center_idx] == 0:
            out.append(center_idx)
        for dp in range(u, max_r + 1, u):
            if center_idx - dp >= 0 and full_buf[pad + center_idx - dp] == 0:
                out.append(center_idx - dp)
            if center_idx + dp < seg_len and full_buf[pad + center_idx + dp] == 0:
                out.append(center_idx + dp)
        return out
    ring = 4 * u
    r0 = 0
    r_idx = 0
    while r0 <= max_r:
        r_end = min(max_r, (3 * u) if r_idx == 0 else (r0 + ring - u))
        pin: List[int] = []
        inn: List[int] = []
        if r_idx == 0 and 0 <= center_idx < seg_len and full_buf[pad + center_idx] == 0:
            tp0 = classify_blk_type(full_buf, pad, center_idx, u)
            if tp0 <= 3:
                pin.append(center_idx)
            else:
                inn.append(center_idx)
        fwd_first = (((r_idx ^ (center_idx & 1)) & 1) == 1)
        d_start = u if r_idx == 0 else r0
        for d2 in range(d_start, r_end + 1, u):
            ix1 = (center_idx + d2) if fwd_first else (center_idx - d2)
            ix2 = (center_idx - d2) if fwd_first else (center_idx + d2)
            for idx in (ix1, ix2):
                if 0 <= idx < seg_len and full_buf[pad + idx] == 0:
                    tp = classify_blk_type(full_buf, pad, idx, u)
                    if tp <= 3:
                        pin.append(idx)
                    else:
                        inn.append(idx)
        out.extend(sort_pocket_by_moat(pin, full_buf, pad, u, 0, seg_base, k_base, center_idx))
        out.extend(sort_pocket_by_moat(inn, full_buf, pad, u, 4, seg_base, k_base, center_idx))
        r0 = (3 * u + u) if r_idx == 0 else (r0 + ring)
        r_idx += 1
    return out


def build_edge_first_indices(
    full_buf: bytearray,
    pad: int,
    seg_len: int,
    u: int,
    seg_base: int,
    k_base: int,
    use_moat: bool = True,
) -> List[int]:
    if not use_moat:
        return [t for t in range(0, seg_len, u) if full_buf[pad + t] == 0]
    out: List[int] = []
    pocket = 32 * u
    for p_base in range(0, seg_len, pocket):
        p_end = min(seg_len, p_base + pocket)
        pin: List[int] = []
        edg: List[int] = []
        inn: List[int] = []
        for t in range(p_base, p_end, u):
            if full_buf[pad + t] != 0:
                continue
            tp = classify_blk_type(full_buf, pad, t, u)
            if tp == 1:
                pin.append(t)
            elif tp in (2, 3):
                edg.append(t)
            else:
                inn.append(t)
        out.extend(sort_pocket_by_moat(pin, full_buf, pad, u, 1, seg_base, k_base))
        out.extend(sort_pocket_by_moat(edg, full_buf, pad, u, 0, seg_base, k_base))
        out.extend(sort_pocket_by_moat(inn, full_buf, pad, u, 4, seg_base, k_base))
    return out


def extract_6ring_masks(sieve_fn, st: int, min_step: int = 0) -> List[str]:
    """Extracts 6-orbit (384-step) lookback hex bitmasks for Vault & Phase Scope compatibility."""
    cur_r = st // 64
    origin6 = (cur_r - 5) * 64
    end6 = origin6 + 384
    clamp_orig = max(min_step, origin6)
    look_blk = bytearray(max(0, end6 - clamp_orig))
    if look_blk:
        sieve_fn(look_blk, clamp_orig, len(look_blk))
    rings: List[str] = []
    for rn in range(6):
        r_orig = origin6 + rn * 64
        m = 0
        for s in range(64):
            g = r_orig + s
            if g < min_step:
                continue
            idx_l = g - clamp_orig
            if 0 <= idx_l < len(look_blk) and look_blk[idx_l] == 0:
                m |= 1 << s
        rings.append(f"{m:016x}")
    return rings


def _align_proth_groove(v: int) -> int:
    r = (v - 6) % 15
    return v if r == 0 else v + (15 - r)


def solve_dyadic_solinas_tower(
    bits: int,
    m_level: int = 0,
    start_step: int = 128,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    """
    Discovery 57A/57B: Proven Dyadic-Solinas Phi_{24*2^m}(k * 2^a) solver with
    deterministic Pocklington primality proof & closed-form free sqrt(2) = y^3 + y - y^5.
    """
    t0 = time.perf_counter_ns()
    m_lvl = 6 if m_level == 6 else (4 if m_level == 4 else 0)
    hdr_byte = 0x31 if m_lvl == 0 else (0x34 if m_lvl == 4 else 0x35)
    k_base = 513 if m_lvl == 0 else 3
    deg = 8 << m_lvl
    half_deg = 4 << m_lvl
    n_cyc = 24 << m_lvl
    k_est_bits = 80 if m_lvl == 0 else (deg * 13)
    a_exp = max(2, round((bits - k_est_bits) / deg))
    s_lim = resolve_sieve_limit(bits, sieve_gear)
    wheel = get_cyc_wheel(True, m_lvl, a_exp, k_base, deg, n_cyc, s_lim)
    s_half = half_deg * a_exp
    s_full = deg * a_exp
    seg_len = (seg_win if (seg_win and seg_win > 0) else 256) if centered else (1024 if m_lvl == 6 else (2048 if m_lvl == 4 else 4096))

    def sieve_win(buf: bytearray, b_orig: int, b_len: int) -> None:
        for qq, bads in wheel:
            r_seg = b_orig % qq if b_orig else 0
            for bb0 in bads:
                s_i = bb0 - r_seg if bb0 >= r_seg else (bb0 + qq - r_seg)
                if s_i < b_len:
                    cnt = ((b_len - 1 - s_i) // qq) + 1
                    buf[s_i::qq] = b"\x01" * cnt

    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    mrs = 0
    forbid_set = forbid or set()
    did_centered = False

    while True:
        if centered and did_centered:
            return {"hit": False, "mrCalls": mrs, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        if centered:
            did_centered = True
        full_buf, pad, slen = sieve_corridor_cached(f"CS:{m_lvl}:{a_exp}:{s_lim}", sieve_win, seg_base, seg_len, 1, 0)
        if centered:
            order = build_radial_bidir_indices(full_buf, pad, slen, start_step - seg_base, 1, seg_base, k_base, pure_prox)
        else:
            order = build_edge_first_indices(full_buf, pad, slen, 1, seg_base, k_base, use_moat=not pure_prox)

        for idx in order:
            st = seg_base + idx
            if st in forbid_set:
                continue
            k_val = k_base + 2 * st
            c_big = pow(k_val, 4 << m_lvl)
            c2_big = c_big * c_big
            phi = (c2_big << s_full) - (c_big << s_half) + 1

            # Discovery 58C: Stage-1 Base-2 Euler Pre-Screen before full Pocklington upgrade
            mrs += 1
            passed = modpow(2, (phi - 1) >> 1, phi) == 1
            if passed:
                q_list = factor_small_odd(k_val)
                rad_odd = 1
                for qf in q_list:
                    rad_odd *= qf
                g_base = 5
                for gp in SMALL_WITNESS_PRIMES:
                    pm = phi % gp
                    if pm != 0 and pow(pm, (gp - 1) >> 1, gp) == gp - 1:
                        g_base = gp
                        break
                u_val = modpow(g_base, (phi - 1) // (2 * rad_odd), phi)
                passed = modpow(u_val, rad_odd, phi) == phi - 1
                if passed:
                    for qf in q_list:
                        wq = modpow(u_val, 2 * (rad_odd // qf), phi)
                        if wq == 1:
                            found_alt = False
                            for alt_g in range(g_base + 2, g_base + 42, 2):
                                wq_alt = modpow(alt_g, (phi - 1) // qf, phi)
                                if wq_alt != 1:
                                    if math.gcd(wq_alt - 1, phi) == 1 and modpow(wq_alt, qf, phi) == 1:
                                        found_alt = True
                                    break
                            if not found_alt:
                                passed = False
                                break
                        elif math.gcd(wq - 1, phi) != 1:
                            passed = False
                            break

            if passed:
                y = k_val << a_exp
                for _ in range(m_lvl):
                    y *= y
                y2 = y * y
                y3 = y2 * y
                y4 = y2 * y2
                y5 = y4 * y
                tr_a, tr_b = y4 + y2 + 1, y3 + y
                rt2 = (y3 + y - y5) % phi
                tag16 = compute_chiral16_tag(tr_a, tr_b)
                wire_bytes = pack_siso_wire(hdr_byte, a_exp, st, tag16)
                tp = classify_blk_type(full_buf, pad, idx, 1)
                sub = classify_blk_subtype(full_buf, pad, idx, 1)
                return {
                    "hit": True,
                    "eng": f"cyc{n_cyc}_solinas",
                    "bits": phi.bit_length(),
                    "sector": 1,
                    "phase": f"Proven_Solinas_Phi{n_cyc}({k_val}*2^{a_exp})",
                    "tStep": st,
                    "kVal": k_val,
                    "primeStr": str(phi),
                    "wireHex": wire_bytes.hex(),
                    "wireBits": len(wire_bytes) * 8,
                    "tag16": tag16,
                    "is2D": True,
                    "coordsStr": [str(tr_a), str(tr_b)],
                    "freeSqrt2Str": str(rt2),
                    "mrCalls": mrs,
                    "isProven": True,
                    "primeTypeId": tp,
                    "primeSubId": sub,
                    "primeType": PRIME_TYPE_NAMES[tp],
                    "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                    "ringMasks": extract_6ring_masks(sieve_win, st, 0),
                    "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
                }
            if max_mr > 0 and mrs >= max_mr:
                return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def solve_proth_prime(
    bits: int,
    start_step: int = 111,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    """Unified u=1 Proth solver with radTie (15|k, 3|k, 7|k, 11|k) inside tight pockets and deterministic Proth proof."""
    t0 = time.perf_counter_ns()
    n_exp = max(16, bits - 10)
    s_lim = (524288 if bits >= 4096 else (262144 if bits >= 1024 else 65536)) if sieve_gear == 0 else resolve_sieve_limit(bits, sieve_gear)
    wheel = get_proth_wheel(n_exp, s_lim)
    seg_len = (seg_win if (seg_win and seg_win > 0) else 256) if centered else 2048

    def sieve_win(buf: bytearray, b_orig: int, b_len: int) -> None:
        for qq, tb in wheel:
            r_s = b_orig % qq if b_orig else 0
            s_i = tb - r_s if tb >= r_s else (tb + qq - r_s)
            if s_i < b_len:
                cnt = ((b_len - 1 - s_i) // qq) + 1
                buf[s_i::qq] = b"\x01" * cnt

    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    mrs = 0
    forbid_set = forbid or set()
    did_centered = False

    while True:
        if centered and did_centered:
            return {"hit": False, "mrCalls": mrs, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        if centered:
            did_centered = True
        full_buf, pad, slen = sieve_corridor_cached(f"CP:{n_exp}:{s_lim}", sieve_win, seg_base, seg_len, 1, 0)
        if centered:
            exact = start_step - seg_base
            order = build_radial_bidir_indices(full_buf, pad, slen, exact, 1, seg_base, -513, pure_prox)
        else:
            order = build_edge_first_indices(full_buf, pad, slen, 1, seg_base, -513, not pure_prox)

        for idx in order:
            st = seg_base + idx
            if st in forbid_set:
                continue
            k_val = 513 + 2 * st
            cand = (k_val << n_exp) + 1
            a = 3
            while jacobi(a, cand) != -1:
                a += 2
            mrs += 1
            prev2_p, prev1_p = 0, 0
            if n_exp >= 3:
                xr_p = modpow(a, k_val, cand)
                for _ in range(1, n_exp):
                    prev2_p, prev1_p = prev1_p, xr_p
                    xr_p = (xr_p * xr_p) % cand
                proth_ok = (xr_p == cand - 1)
            else:
                proth_ok = (modpow(a, (cand - 1) >> 1, cand) == cand - 1)
            if proth_ok:
                tag16 = compute_chiral16_tag(k_val, n_exp)
                if tag16 == 0xD501:
                    tag16 = 0xD503
                wire_bytes = pack_siso_wire(0x40, n_exp, st, tag16)
                tp = classify_blk_type(full_buf, pad, idx, 1)
                sub = classify_blk_subtype(full_buf, pad, idx, 1)
                free_rt2: Optional[str] = None
                zeta8_roots: Optional[Dict[str, str]] = None
                if n_exp >= 3 and prev2_p > 0:
                    rt2_p = (prev2_p * (1 + cand - prev1_p)) % cand
                    rt_m2_p = (prev2_p * (1 + prev1_p)) % cand
                    free_rt2 = str(rt2_p)
                    zeta8_roots = {"rt2": free_rt2, "rtM1": str(prev1_p), "rtM2": str(rt_m2_p)}
                return {
                    "hit": True,
                    "eng": "proth",
                    "bits": cand.bit_length(),
                    "sector": 1,
                    "phase": f"Proth_{k_val}*2^{n_exp}+1",
                    "tStep": st,
                    "kVal": k_val,
                    "primeStr": str(cand),
                    "wireHex": wire_bytes.hex(),
                    "wireBits": len(wire_bytes) * 8,
                    "tag16": tag16,
                    "is2D": True,
                    "coordsStr": [str(k_val), f"2^{n_exp}"],
                    "freeSqrt2Str": free_rt2,
                    "prothZeta8Roots": zeta8_roots,
                    "mrCalls": mrs,
                    "isProven": True,
                    "primeTypeId": tp,
                    "primeSubId": sub,
                    "primeType": PRIME_TYPE_NAMES[tp],
                    "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                    "grooveStepUnit": 1,
                    "ringMasks": extract_6ring_masks(sieve_win, st, 0),
                    "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
                }
            if max_mr > 0 and mrs >= max_mr:
                return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def solve_rim_158(
    bits: int,
    start_step: int = 129,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    fast_spp2: bool = False,
    seg_win: Optional[int] = None,
) -> Dict:
    """15:8 Dual-Corner Rim solver (0x20 Fermat-left / 0x21 Mersenne-right) with trinomial sqrt(2) fold."""
    t0 = time.perf_counter_ns()
    kg = (bits >> 1) - 1
    b_base = 1 << kg
    a_f = (1 << (kg + 1)) + 1
    a_m = (1 << (kg + 1)) - 1
    s_lim = sieve_gear if (sieve_gear and sieve_gear > 0) else (1048576 if bits >= 4096 else (524288 if bits >= 2048 else 262144))
    wheel = get_rim_wheel(kg, s_lim)
    seg_len = (seg_win if (seg_win and seg_win > 0) else 512) if centered else 4096
    d_start = max(1, start_step | 1)

    def sieve_rail(is_m: bool, buf: bytearray, b_orig: int, b_len: int) -> None:
        ev0 = b_orig & 1
        if ev0 < b_len:
            buf[ev0::2] = b"\x01" * (((b_len - 1 - ev0) // 2) + 1)
        sp_arr = wheel["sp_m"] if is_m else wheel["sp_f"]
        in_arr = wheel["in_m"] if is_m else wheel["in_f"]
        for qq, rd1, rd2 in sp_arr:
            r_o = b_orig % qq
            s1 = rd1 - r_o if rd1 >= r_o else (rd1 + qq - r_o)
            if s1 < b_len:
                buf[s1::qq] = b"\x01" * (((b_len - 1 - s1) // qq) + 1)
            if rd2 != rd1:
                s2 = rd2 - r_o if rd2 >= r_o else (rd2 + qq - r_o)
                if s2 < b_len:
                    buf[s2::qq] = b"\x01" * (((b_len - 1 - s2) // qq) + 1)
        for qm2, dm2 in in_arr:
            r_om = b_orig % qm2
            sm = dm2 - r_om if dm2 >= r_om else (dm2 + qm2 - r_om)
            if sm < b_len:
                buf[sm::qm2] = b"\x01" * (((b_len - 1 - sm) // qm2) + 1)
        if is_m and (kg & 1) == 1 and b_orig <= 1 < b_orig + b_len:
            buf[1 - b_orig] = 1
        if not is_m and (kg & 3) == 2 and b_orig <= 3 < b_orig + b_len:
            buf[3 - b_orig] = 1

    seg_orig = (max(1, (d_start - (seg_len >> 1)) | 1) if (seg_win and seg_win > 0) else max(0, (d_start - (seg_len >> 1)) & ~63)) if centered else (d_start & ~63)
    mrs = 0
    forbid_set = forbid or set()
    did_centered = False

    while True:
        if centered and did_centered:
            return {"hit": False, "mrCalls": mrs, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        if centered:
            did_centered = True
        bm, pm, slen = sieve_corridor_cached(f"CRM:{kg}:{s_lim}", lambda b, o, l: sieve_rail(True, b, o, l), seg_orig, seg_len, 2, 1)
        bf, pf, _ = sieve_corridor_cached(f"CRF:{kg}:{s_lim}", lambda b, o, l: sieve_rail(False, b, o, l), seg_orig, seg_len, 2, 1)
        odd0 = 0 if (seg_orig & 1) else 1
        cands: List[int] = [u_idx for u_idx in range(odd0, slen, 2) if bm[pm + u_idx] == 0 or bf[pf + u_idx] == 0]
        aq_pref = _ACTIVE_ANC_Q or {}
        inert_sign_r = 1 if len(wheel["in_m"]) > len(wheel["in_f"]) else (-1 if len(wheel["in_f"]) > len(wheel["in_m"]) else 0)
        if "targetSign" in aq_pref and aq_pref["targetSign"] is not None:
            t_sg_p = int(aq_pref["targetSign"])
            r_sg_p = int(aq_pref.get("rimRailSign", 0) or 0)
            pref_rail = 1 if t_sg_p == 1 else (-1 if t_sg_p == -1 else (-1 if r_sg_p == 1 else (1 if r_sg_p == -1 else inert_sign_r)))
        else:
            r_sg_p = int(aq_pref.get("rimRailSign", 0) or 0)
            pref_rail = -r_sg_p if r_sg_p else inert_sign_r
        m_boost = 16 if pref_rail == 1 else 0
        f_boost = 16 if pref_rail == -1 else 0
        if centered:
            exact = d_start - seg_orig
            if pure_prox:
                cands.sort(key=lambda idx: abs(idx - exact))
            else:
                out_r: List[int] = []
                cand_set = set(cands)

                def _sc_rim_r(prx: int, o_i: int) -> Tuple[int, int, int, int]:
                    mo = bm[pm + prx] == 0
                    fo = bf[pf + prx] == 0
                    tm = classify_blk_type(bm, pm, prx, 2) if mo else 9
                    tf = classify_blk_type(bf, pf, prx, 2) if fo else 9
                    sm = (score_moat_shoreline(bm, pm, prx, 2, tm, seg_orig, 0) + m_boost) if mo else 0
                    sf = (score_moat_shoreline(bf, pf, prx, 2, tf, seg_orig, 0) + f_boost) if fo else 0
                    d_pen = (abs(prx - exact) // 2) * 5
                    bt = min(tm, tf)
                    tier = (0 if bt <= 3 else 1) if (mo and fo) else (2 if bt <= 3 else 3)
                    sc = max(sm, sf) + (24 if (mo and fo) else 0) - d_pen
                    return (tier, -sc, o_i, prx)

                cs0: List[Tuple[int, int, int, int]] = []
                o0 = 0
                fwd0 = (((exact >> 1) & 1) == 1)
                if exact in cand_set:
                    cs0.append(_sc_rim_r(exact, o0))
                    o0 += 1
                p01 = (exact + 2) if fwd0 else (exact - 2)
                p02 = (exact - 2) if fwd0 else (exact + 2)
                for pr0 in (p01, p02):
                    if pr0 in cand_set:
                        cs0.append(_sc_rim_r(pr0, o0))
                        o0 += 1
                cs0.sort()
                out_r.extend(x[3] for x in cs0)
                max_rr = max(exact, slen - 1 - exact)
                r_idx_r = 1
                for r0_r in range(4, max_rr + 1, 4):
                    re_r = min(max_rr, r0_r + 2)
                    cs_r: List[Tuple[int, int, int, int]] = []
                    o_r = 0
                    fwd_r = ((r_idx_r ^ ((exact >> 1) & 1)) & 1) == 1
                    for d_r in range(r0_r, re_r + 1, 2):
                        pr1 = (exact + d_r) if fwd_r else (exact - d_r)
                        pr2 = (exact - d_r) if fwd_r else (exact + d_r)
                        for prx in (pr1, pr2):
                            if prx in cand_set:
                                cs_r.append(_sc_rim_r(prx, o_r))
                                o_r += 1
                    cs_r.sort()
                    out_r.extend(x[3] for x in cs_r)
                    r_idx_r += 1
                cands = out_r
        elif not pure_prox:
            def _rim_key(idx: int) -> Tuple[int, int]:
                mo = bm[pm + idx] == 0
                fo = bf[pf + idx] == 0
                tm = classify_blk_type(bm, pm, idx, 2) if mo else 9
                tf = classify_blk_type(bf, pf, idx, 2) if fo else 9
                sm = (score_moat_shoreline(bm, pm, idx, 2, tm, seg_orig, 0) + m_boost) if mo else 0
                sf = (score_moat_shoreline(bf, pf, idx, 2, tf, seg_orig, 0) + f_boost) if fo else 0
                bt = min(tm, tf)
                tier = (0 if bt <= 3 else 1) if (mo and fo) else (2 if bt <= 3 else 3)
                return (tier, -(max(sm, sf) + (24 if (mo and fo) else 0)))

            ordered_cands: List[int] = []
            for p_base in range(0, slen, 64):
                pocket = [i for i in cands if p_base <= i < p_base + 64]
                pocket.sort(key=_rim_key)
                ordered_cands.extend(pocket)
            cands = ordered_cands

        for idx in cands:
            d = seg_orig + idx
            if d < 1 or (not centered and d < d_start) or d in forbid_set:
                continue
            m_first_r = True if pref_rail == 1 else (False if pref_rail == -1 else (((idx >> 1) & 1) == 0))
            if not pure_prox and bm[pm + idx] == 0 and bf[pf + idx] == 0:
                t_mr = classify_blk_type(bm, pm, idx, 2)
                t_fr = classify_blk_type(bf, pf, idx, 2)
                aq_r = _ACTIVE_ANC_Q or {}
                dc_ir = int(aq_r.get("dc4Int", 0) or 0)
                r_sgr = int(aq_r.get("rimRailSign", 0) or 0)
                t_sgr = int(aq_r.get("targetSign", 0) or 0)
                c_trim_m = 24 if dc_ir <= -414 else (-16 if dc_ir >= 414 else (18 if t_sgr == 1 else (-12 if t_sgr == -1 else (10 if r_sgr == -1 else (-6 if r_sgr == 1 else 0)))))
                c_trim_f = 24 if dc_ir >= 414 else (-16 if dc_ir <= -414 else (18 if t_sgr == -1 else (-12 if t_sgr == 1 else (10 if r_sgr == 1 else (-6 if r_sgr == -1 else 0)))))
                s_mr = score_moat_shoreline(bm, pm, idx, 2, t_mr, seg_orig, 0) + c_trim_m
                s_fr = score_moat_shoreline(bf, pf, idx, 2, t_fr, seg_orig, 0) + c_trim_f
                m_first_r = (((idx >> 1) & 1) == 0) if s_mr == s_fr else (s_mr > s_fr)
            rail_order = (True, False) if m_first_r else (False, True)
            for is_m in rail_order:
                c_buf, c_pad = (bm, pm) if is_m else (bf, pf)
                if c_buf[c_pad + idx] != 0:
                    continue
                sgn_num = -1 if is_m else 1
                g_small = 2 * d + sgn_num
                if g_small > 1:
                    rem_b = (pow(2, kg, g_small) - (d % g_small)) % g_small
                    if math.gcd(rem_b, g_small) != 1:
                        continue
                a_val = a_m if is_m else a_f
                b_val = b_base - d
                if b_val <= 0 or 2 * b_val >= a_val:
                    continue
                cand = (1 << (2 * kg + 1)) + ((d + sgn_num) << (kg + 2)) - (2 * d * d - 1)
                if cand.bit_length() != bits:
                    continue
                mrs += 1
                free_rt2 = rim_trinomial_root2(cand, kg, d, sgn_num, a_val, b_val)
                if free_rt2 is not None and (fast_spp2 or certify_sl2_bpsw(cand, False)):
                    tag16 = compute_chiral16_tag(a_val, b_val)
                    wire_bytes = pack_siso_wire(0x21 if is_m else 0x20, bits, d, tag16)
                    tp = classify_blk_type(c_buf, c_pad, idx, 2)
                    sub = classify_blk_subtype(c_buf, c_pad, idx, 2)
                    return {
                        "hit": True,
                        "eng": "rim_both",
                        "bits": bits,
                        "sector": cand & 7,
                        "phase": "15:8_Rim_mersenne_right" if is_m else "15:8_Rim_fermat_left",
                        "tStep": d,
                        "primeStr": str(cand),
                        "wireHex": wire_bytes.hex(),
                        "wireBits": len(wire_bytes) * 8,
                        "tag16": tag16,
                        "is2D": True,
                        "coordsStr": [str(a_val), str(b_val)],
                        "freeSqrt2Str": str(free_rt2),
                        "mrCalls": mrs,
                        "isProven": not fast_spp2,
                        "primeTypeId": tp,
                        "primeSubId": sub,
                        "primeType": PRIME_TYPE_NAMES[tp],
                        "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                        "ringMasks": extract_6ring_masks(lambda b, o, l: sieve_rail(is_m, b, o, l), d, 1),
                        "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
                    }
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": d, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_orig += seg_len


_L05_WHEEL_CACHE: Dict[Tuple[int, int, int], Dict] = {}


def _get_l05_split_wheel(m_exp: int, limit: int = 131072, cal_limit: int = 0) -> Dict:
    key = (m_exp, limit, cal_limit)
    cached = _L05_WHEEL_CACHE.get(key)
    if cached is not None:
        return cached
    max_lim = cal_limit if cal_limit > limit else limit
    sp: List[Tuple[int, int, int]] = []
    cal: List[Tuple[int, int]] = []
    for iq in get_odd_primes(max_lim):
        r8 = iq & 7
        if r8 != 1 and r8 != 7:
            continue
        if iq <= limit:
            rt2 = sqrt_mod_p_2(iq)
            if rt2 == 0:
                continue
            den = (3 * pow(2, m_exp, iq)) % iq
            inv_m = pow(den, iq - 2, iq)
            sp.append((iq, rt2, inv_m))
        else:
            cal.append((iq, (3 * pow(2, m_exp, iq)) % iq))
    inv5 = pow((3 * pow(2, m_exp, 5)) % 5, 3, 5)
    inv29 = pow((3 * pow(2, m_exp, 29)) % 29, 27, 29)
    res = {"sp": sp, "cal": cal, "inv5": inv5, "inv29": inv29}
    _L05_WHEEL_CACHE[key] = res
    return res


def _jacobi_big(a_in: int, n_in: int) -> int:
    a = a_in % n_in
    n = n_in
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


def _lucas_v_mod(p_val: int, k_val: int, mod: int) -> int:
    pb = p_val % mod
    v0, v1 = 2, pb
    for ch in bin(k_val)[2:]:
        if ch == "0":
            v1 = (v0 * v1 - pb) % mod
            v0 = (v0 * v0 - 2) % mod
        else:
            v0 = (v0 * v1 - pb) % mod
            v1 = (v1 * v1 - 2) % mod
    return v0


def _distinct_odd_primes_gt3(n: int) -> List[int]:
    out: List[int] = []
    x = n
    while (x & 1) == 0:
        x >>= 1
    while x % 3 == 0:
        x //= 3
    p = 5
    while p * p <= x:
        if x % p == 0:
            out.append(p)
            while x % p == 0:
                x //= p
        p += 2
    if x > 1:
        out.append(x)
    return out


def _prove_l05_deterministic(n_val: int, q_val: int, p_sign: int) -> bool:
    q_ps = _distinct_odd_primes_gt3(q_val)
    fac_ps = [3] + q_ps
    rad = 6
    for fp in q_ps:
        rad *= fp
    if p_sign == -1:
        nm1 = n_val - 1
        base_exp = nm1 // rad
        odd_ws = get_odd_primes(512)
        qnr0 = 0
        for g in odd_ws:
            if g <= 3:
                continue
            jg = _jacobi_big(g, n_val)
            if jg == 0:
                return n_val == g
            if jg == -1:
                qnr0 = g
                break
        if qnr0 == 0:
            return False
        u_win = pow(qnr0, base_exp, n_val)
        if pow(u_win, rad >> 1, n_val) != nm1:
            return False
        for rr in fac_ps:
            vr = pow(u_win, rad // rr, n_val)
            if vr == 1:
                ok_r = False
                for g2 in odd_ws:
                    if g2 <= 3 or g2 == qnr0:
                        continue
                    jg2 = _jacobi_big(g2, n_val)
                    if jg2 == 0:
                        return n_val == g2
                    u2 = pow(g2, base_exp, n_val)
                    if pow(u2, rad, n_val) != 1:
                        return False
                    v2 = pow(u2, rad // rr, n_val)
                    if v2 != 1:
                        if math.gcd(v2 - 1, n_val) != 1:
                            return False
                        ok_r = True
                        break
                if not ok_r:
                    return False
            elif math.gcd(vr - 1, n_val) != 1:
                return False
        return True
    np1 = n_val + 1
    base_exp_p = np1 // rad
    v_win = 0
    p1_found = 0
    for pv in range(3, 128):
        d0 = pv * pv - 4
        j0 = _jacobi_big(d0, n_val)
        if j0 == 0:
            return n_val == d0
        if j0 != -1:
            continue
        vb = _lucas_v_mod(pv, base_exp_p, n_val)
        v_half = _lucas_v_mod(vb, rad >> 1, n_val)
        if v_half == n_val - 2:
            v_win = vb
            p1_found = pv
            break
        if v_half != 2:
            return False
    if v_win == 0:
        return False
    delta1 = p1_found * p1_found - 4
    for rr in fac_ps:
        vr = _lucas_v_mod(v_win, rad // rr, n_val)
        if vr == 2:
            ok_r = False
            # Fixed-discriminant Q=1 norm-1 Cayley torus trace: P_c = 2*(c^2*delta1 + 4)*(c^2*delta1 - 4)^(-1) mod N
            for c_t in range(1, 29):
                c2d = c_t * c_t * delta1
                den_num = c2d - 4
                if den_num <= 0:
                    continue
                if math.gcd(den_num, n_val) != 1:
                    return False
                pc_val = (2 * (c2d + 4) * pow(den_num, -1, n_val)) % n_val
                vb2 = _lucas_v_mod(pc_val, base_exp_p, n_val)
                vh2 = _lucas_v_mod(vb2, rad >> 1, n_val)
                if vh2 != n_val - 2 and vh2 != 2:
                    return False
                v2p = _lucas_v_mod(vb2, rad // rr, n_val)
                if v2p != 2:
                    if math.gcd((v2p - 2) % n_val, n_val) != 1:
                        return False
                    ok_r = True
                    break
            if not ok_r:
                return False
        elif math.gcd((vr - 2) % n_val, n_val) != 1:
            return False
    return True


def solve_pell_l05(
    bits: int,
    start_step: int,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    t0 = time.perf_counter_ns()
    m_exp = max(4, (bits >> 1) - 16)
    d_start = max(1, int(start_step) | 1)
    seg_len = (seg_win if (seg_win and seg_win > 0) else 512) if centered else 4096
    seg_orig = (max(1, (d_start - (seg_len >> 1)) | 1) if (seg_win and seg_win > 0) else max(0, (d_start - (seg_len >> 1)) & ~63)) if centered else (d_start & ~63)
    l_lim = 2097152 if bits >= 4096 else (1048576 if bits >= 2560 else (524288 if bits >= 1792 else 131072))
    cal_lim = (l_lim * 4) if bits >= 1024 else 0
    wheel = _get_l05_split_wheel(m_exp, l_lim, cal_lim)
    n_rails_l = 10 if bits >= 1536 else 6
    a_arr = (-1, 1, -3, 3, -7, 7, -17, 17, -41, 41)
    b_arr = (1, 1, 2, 2, 5, 5, 12, 12, 29, 29)
    ps_arr = (1, 1, -1, -1, 1, 1, -1, -1, 1, 1)
    r_names = ("(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+")

    def _passes_caliper(q_num: int, ri_c: int) -> bool:
        cal_a = wheel["cal"]
        if not cal_a:
            return True
        a0_c = a_arr[ri_c]
        two_b2 = 2 * b_arr[ri_c] * b_arr[ri_c]
        for cp_p, cp_m in cal_a:
            u_c = (cp_m * q_num + a0_c) % cp_p
            if (u_c * u_c - two_b2) % cp_p == 0:
                return False
        return True

    def sieve_rail(ri: int, buf: bytearray, b_orig: int, b_len: int) -> None:
        ev0 = 1 if (b_orig & 1) else 0
        for e in range(ev0, b_len, 2):
            buf[e] = 1
        a_r, b_r = a_arr[ri], b_arr[ri]
        if ri in (4, 5):
            rq5 = (((-a_r) % 5) * wheel["inv5"]) % 5
            ro5 = b_orig % 5
            x5 = (rq5 - ro5) if rq5 >= ro5 else (rq5 + 5 - ro5)
            for idx in range(x5, b_len, 5):
                buf[idx] = 1
        elif ri >= 8:
            rq29 = (((-a_r) % 29) * wheel["inv29"]) % 29
            ro29 = b_orig % 29
            x29 = (rq29 - ro29) if rq29 >= ro29 else (rq29 + 29 - ro29)
            for idx in range(x29, b_len, 29):
                buf[idx] = 1
        for qq, s2, inv_m in wheel["sp"]:
            bs = (b_r * s2) % qq
            ro = b_orig % qq
            r1 = (((bs - a_r) % qq) * inv_m) % qq
            x1 = (r1 - ro) if r1 >= ro else (r1 + qq - ro)
            for idx in range(x1, b_len, qq):
                buf[idx] = 1
            r2 = (((qq - bs - a_r) % qq) * inv_m) % qq
            if r2 != r1:
                x2 = (r2 - ro) if r2 >= ro else (r2 + qq - ro)
                for idx in range(x2, b_len, qq):
                    buf[idx] = 1

    mrs = 0
    forbid_set = forbid or set()
    did_centered = False
    wraps_l = 0
    while True:
        if centered and did_centered:
            return {"hit": False, "mrCalls": mrs, "lastStep": d_start, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        if centered:
            did_centered = True
        n_rails_l = 10 if (bits >= 1536 or wraps_l >= 1) else 6
        blks_raw = [sieve_corridor_cached(f"CL05:{m_exp}:{l_lim}:{ri}", lambda bf, bo, bl, r=ri: sieve_rail(r, bf, bo, bl), seg_orig, seg_len, 2, 1) for ri in range(n_rails_l)]
        pad_u = 4
        blk_u = bytearray(seg_len + 2 * pad_u)
        for ii in range(pad_u):
            blk_u[ii] = 1
            blk_u[pad_u + seg_len + ii] = 1
        ev0 = 1 if (seg_orig & 1) else 0
        for e in range(ev0, seg_len, 2):
            blk_u[pad_u + e] = 1
        for u in range(1 - ev0, seg_len, 2):
            if all(blks_raw[r][0][blks_raw[r][1] + u] != 0 for r in range(n_rails_l)):
                blk_u[pad_u + u] = 1
        exact_loc = (d_start - seg_orig) if (seg_orig <= d_start < seg_orig + seg_len) else -1
        if centered and 0 <= exact_loc < seg_len:
            # v12.18/v12.24 Per-Rail Multi-Rail Best-Moat Concentric 2u Radial Scorer
            out6: List[int] = []
            max_rl = max(exact_loc, seg_len - 1 - exact_loc)

            def _sc6(idx: int, ord_i: int) -> Optional[Tuple[int, int, int, int]]:
                best_tp = 9
                best_sc = -999
                open_cnt = 0
                aq6 = _ACTIVE_ANC_Q or {}
                for r6 in range(n_rails_l):
                    rbuf, rpad, _ = blks_raw[r6]
                    if rbuf[rpad + idx]:
                        continue
                    open_cnt += 1
                    t6 = classify_blk_type(rbuf, rpad, idx, 2)
                    if t6 < best_tp:
                        best_tp = t6
                    s6 = score_moat_shoreline(rbuf, rpad, idx, 2, t6, seg_orig, 5)
                    if not pure_prox and t6 in (2, 3):
                        sub6 = classify_blk_subtype(rbuf, rpad, idx, 2)
                        if sub6 in (21, 31):
                            s6 += 14
                        if "targetSign" in aq6 and aq6["targetSign"] is not None:
                            ts6 = int(aq6["targetSign"])
                            if (ts6 == 1 and t6 == 3) or (ts6 == -1 and t6 == 2):
                                s6 += 18
                    if not pure_prox and idx == exact_loc and int(aq6.get("l05RailIdx", -1)) == r6:
                        s6 += 20
                    if s6 > best_sc:
                        best_sc = s6
                if open_cnt == 0:
                    return None
                q_cand6 = seg_orig + idx
                l05_prim = (
                    (34 if q_cand6 % 7 == 0 else 0)
                    + (16 if q_cand6 % 5 == 0 else 0)
                    + (18 if q_cand6 % 17 == 0 else 0)
                    + (14 if q_cand6 % 23 == 0 else 0)
                    + (10 if q_cand6 % 31 == 0 else 0)
                )
                d_p = (abs(idx - exact_loc) // 2) * 16
                tier = 0 if pure_prox else (-1 if (idx == exact_loc and open_cnt >= 1) else (0 if best_tp <= 3 else 1))
                return (tier, -(best_sc + open_cnt * 8 + l05_prim - d_p), ord_i, idx)

            if blk_u[pad_u + exact_loc] == 0 and _sc6(exact_loc, 0) is not None:
                out6.append(exact_loc)
            r_idx6 = 0
            for r06 in range(2, max_rl + 1, 4):
                r_e6 = min(max_rl, r06 + 2)
                cs6: List[Tuple[int, int, int, int]] = []
                o6 = 0
                fw6 = ((r_idx6 ^ ((exact_loc >> 1) & 1)) & 1) == 1
                for d6 in range(r06, r_e6 + 1, 2):
                    pr1 = (exact_loc + d6) if fw6 else (exact_loc - d6)
                    pr2 = (exact_loc - d6) if fw6 else (exact_loc + d6)
                    for prx in (pr1, pr2):
                        if 0 <= prx < seg_len and blk_u[pad_u + prx] == 0:
                            e_item = _sc6(prx, o6)
                            o6 += 1
                            if e_item is not None:
                                cs6.append(e_item)
                if not pure_prox:
                    cs6.sort()
                out6.extend(x[3] for x in cs6)
                r_idx6 += 1
            ord_idx = out6
        else:
            # Exact port of JS buildEdgeFirstIndices (u=2 on odd indices inside 64-step pockets)
            odd0 = 1 - ev0
            if pure_prox:
                ord_idx = [t for t in range(odd0, seg_len, 2) if blk_u[pad_u + t] == 0]
            else:
                ord_idx = []
                for p_base in range(0, seg_len, 64):
                    p_end = min(seg_len, p_base + 64)
                    pin_l: List[int] = []
                    edg_l: List[int] = []
                    inn_l: List[int] = []
                    for t in range(p_base + odd0, p_end, 2):
                        if blk_u[pad_u + t] != 0:
                            continue
                        tp0 = classify_blk_type(blk_u, pad_u, t, 2)
                        if tp0 == 1:
                            pin_l.append(t)
                        elif tp0 in (2, 3):
                            edg_l.append(t)
                        else:
                            inn_l.append(t)
                    ord_idx.extend(sort_pocket_by_moat(pin_l, blk_u, pad_u, 2, 1, seg_orig, 0))
                    ord_idx.extend(sort_pocket_by_moat(edg_l, blk_u, pad_u, 2, 0, seg_orig, 0))
                    ord_idx.extend(sort_pocket_by_moat(inn_l, blk_u, pad_u, 2, 4, seg_orig, 0))
        for s_idx in ord_idx:
            q_val = seg_orig + s_idx
            if (not centered and q_val < d_start) or blk_u[pad_u + s_idx] or q_val in forbid_set:
                continue
            xm = (3 * q_val) << m_exp
            r_ord6: List[Tuple[int, int, int]] = []
            for r_pre in range(n_rails_l):
                p_buf, p_pad, _ = blks_raw[r_pre]
                if p_buf[p_pad + s_idx]:
                    continue
                tp_pre = classify_blk_type(p_buf, p_pad, s_idx, 2)
                tr_pre = 0 if tp_pre <= 3 else 1
                sc_pre = 0 if pure_prox else score_moat_shoreline(p_buf, p_pad, s_idx, 2, tp_pre, seg_orig, 5)
                if not pure_prox and tp_pre in (2, 3):
                    sub_pre = classify_blk_subtype(p_buf, p_pad, s_idx, 2)
                    if sub_pre in (21, 31):
                        sc_pre += 26
                    elif sub_pre in (22, 32):
                        sc_pre += 12
                    aq_l = _ACTIVE_ANC_Q or {}
                    a_tp_l = int(aq_l.get("anchorSubId", 12) or 12) // 10
                    dc_il = int(aq_l.get("dc4Int", 0) or 0)
                    if "targetSign" in aq_l and aq_l["targetSign"] is not None:
                        t_sg_l = int(aq_l["targetSign"])
                        l_sg_l = int(aq_l.get("lastSign", 0) or 0)
                        if t_sg_l == 1 and tp_pre == 3:
                            sc_pre += 16
                        elif t_sg_l == -1 and tp_pre == 2:
                            sc_pre += 16
                        elif t_sg_l == 0 and ((l_sg_l == -1 and tp_pre == 2) or (l_sg_l == 1 and tp_pre == 3)):
                            sc_pre -= 14
                    elif abs(dc_il) < 243:
                        if (a_tp_l == 2 and tp_pre == 3) or (a_tp_l == 3 and tp_pre == 2):
                            sc_pre += 14
                        elif a_tp_l in (1, 4) and tp_pre in (2, 3):
                            sc_pre += 10
                if not pure_prox and _ACTIVE_ANC_Q:
                    if centered and s_idx == exact_loc and int(_ACTIVE_ANC_Q.get("l05RailIdx", -1)) == r_pre:
                        sc_pre += 22
                    elif int(_ACTIVE_ANC_Q.get("rimRailSign", 0) or 0) == 1 and (r_pre & 1) == 0:
                        sc_pre += 8
                    elif int(_ACTIVE_ANC_Q.get("rimRailSign", 0) or 0) == -1 and (r_pre & 1) == 1:
                        sc_pre += 8
                r_ord6.append((tr_pre, -sc_pre, r_pre))
            if not pure_prox and len(r_ord6) > 1:
                r_ord6.sort()

            def _pack_l05_hit(ri_h: int, a_h: int, b_h: int, cand_h: int, mr_h: int) -> Dict:
                c_buf_h, c_pad_h, _ = blks_raw[ri_h]
                tp_h = classify_blk_type(c_buf_h, c_pad_h, s_idx, 2)
                sub_h = classify_blk_subtype(c_buf_h, c_pad_h, s_idx, 2)
                tag16_h = compute_chiral16_tag(a_h, b_h)
                wire_b_h = bytes([(tag16_h >> 8) & 0xFF, tag16_h & 0xFF, 0x44 + ri_h] + encode_uleb128(m_exp) + encode_uleb128(q_val))
                free_rt2_h = (a_h % cand_h) if b_h == 1 else ((a_h * pow(b_h, -1, cand_h)) % cand_h)
                open_mask_h = 0
                for om_h in range(n_rails_l):
                    obuf_h, opad_h, _ = blks_raw[om_h]
                    if not obuf_h[opad_h + s_idx]:
                        open_mask_h |= 1 << om_h
                tbuf_tw, tpad_tw, _ = blks_raw[ri_h ^ 1]
                return {
                    "hit": True,
                    "eng": "pell_l05",
                    "bits": cand_h.bit_length(),
                    "sector": int(cand_h & 7),
                    "phase": f"Rosetta_L05_{r_names[ri_h]}{'_Pockl' if ps_arr[ri_h] == -1 else '_Lucas'}",
                    "tStep": q_val,
                    "railIdx": ri_h,
                    "openRailMask": open_mask_h,
                    "twinRailOpen": bool(not tbuf_tw[tpad_tw + s_idx]),
                    "primeStr": str(cand_h),
                    "wireHex": wire_b_h.hex(),
                    "wireBits": len(wire_b_h) * 8,
                    "tag16": tag16_h,
                    "is2D": True,
                    "coordsStr": [str(a_h), str(b_h)],
                    "freeSqrt2Str": str(free_rt2_h),
                    "mrCalls": mr_h,
                    "isProven": True,
                    "primeTypeId": tp_h,
                    "primeSubId": sub_h,
                    "primeType": PRIME_TYPE_NAMES[tp_h],
                    "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub_h],
                    "ringMasks": extract_6ring_masks(lambda b, o, l, r=ri_h: sieve_rail(r, b, o, l), q_val, 1),
                    "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
                }

            for r_oi, (_, _, ri) in enumerate(r_ord6):
                if ((q_val << 4) | ri) in forbid_set:
                    continue
                if not _passes_caliper(q_val, ri):
                    continue
                a_val = xm + a_arr[ri]
                b_val = b_arr[ri]
                cand = a_val * a_val - 2 * b_val * b_val
                if cand <= 2:
                    continue
                mrs += 1
                if pow(2, (cand - 1) >> 1, cand) == 1 and _prove_l05_deterministic(cand, q_val, ps_arr[ri]):
                    win_hit = _pack_l05_hit(ri, a_val, b_val, cand, mrs)
                    if centered and r_oi + 1 < len(r_ord6):
                        wob_rem: List[int] = []
                        for _, _, r_w in r_ord6[r_oi + 1 :]:
                            if ((q_val << 4) | r_w) in forbid_set:
                                continue
                            if r_w == (ri ^ 1):
                                wob_rem.insert(0, r_w)
                            else:
                                wob_rem.append(r_w)
                        wob_cap = 1 if bits >= 3072 else (3 if bits >= 2048 else 4)
                        wob_tested = 0
                        wob_hits: List[Dict] = []
                        for ri_w in wob_rem:
                            if wob_tested >= wob_cap:
                                break
                            if not _passes_caliper(q_val, ri_w):
                                continue
                            a_w = xm + a_arr[ri_w]
                            b_w = b_arr[ri_w]
                            cand_w = a_w * a_w - 2 * b_w * b_w
                            if cand_w <= 2:
                                continue
                            wob_tested += 1
                            if pow(2, (cand_w - 1) >> 1, cand_w) == 1 and _prove_l05_deterministic(cand_w, q_val, ps_arr[ri_w]):
                                wob_hits.append(_pack_l05_hit(ri_w, a_w, b_w, cand_w, 1))
                        if wob_hits:
                            win_hit["wobbleSiblings"] = wob_hits
                    return win_hit
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": q_val, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_orig += seg_len
        if not centered and max_mr == 0 and wraps_l < 6 and seg_orig >= 15360:
            wraps_l += 1
            if wraps_l < 6:
                d_start = (513 + (((seg_orig * 2531) + (wraps_l * 7 * 613)) % 9216)) | 1
                seg_orig = d_start & ~63


def _brent_one(n_val: int, seed_c: int, max_steps: int = 16000) -> int:
    if (n_val & 1) == 0:
        return 2
    y, c, m = 2, seed_c, 128
    g, r, q = 1, 1, 1
    x = ys = 2
    steps = 0
    while g == 1 and steps < max_steps:
        x = y
        for _ in range(r):
            y = (y * y + c) % n_val
        k = 0
        while k < r and g == 1 and steps < max_steps:
            ys = y
            lim = min(m, r - k)
            for _ in range(lim):
                y = (y * y + c) % n_val
                q = (q * abs(x - y)) % n_val
            g = math.gcd(q, n_val)
            k += m
            steps += lim
        r <<= 1
    if g == n_val:
        while steps < max_steps + 2048:
            ys = (ys * ys + c) % n_val
            g = math.gcd(abs(x - ys), n_val)
            steps += 1
            if g > 1:
                break
    return g if (1 < g < n_val) else 0


_BLS_PRIM_CACHE: Dict[int, int] = {}


def _strip_bls_small_factors(v_in: int, max_lim: int, p_map: set, f_acc: int) -> Tuple[int, int]:
    v = v_in
    while (v & 1) == 0:
        v >>= 1
        f_acc <<= 1
    if not _BLS_PRIM_CACHE:
        odds_all = get_odd_primes(131072)
        p8, p16, p32, p131 = 1, 1, 1, 1
        for q in odds_all:
            if q <= 8192:
                p8 *= q
            elif q <= 16384:
                p16 *= q
            elif q <= 32768:
                p32 *= q
            elif q <= 131072:
                p131 *= q
        _BLS_PRIM_CACHE[8192] = p8
        _BLS_PRIM_CACHE[16384] = p16
        _BLS_PRIM_CACHE[32768] = p32
        _BLS_PRIM_CACHE[131072] = p131
    tiers = [(8192, 3, 8192)]
    if max_lim >= 16384:
        tiers.append((16384, 8193, 16384))
    if max_lim >= 32768:
        tiers.append((32768, 16385, 32768))
    if max_lim >= 131072:
        tiers.append((131072, 32769, 131072))
    odds_ref = get_odd_primes(max_lim)
    for key_lim, lo_p, hi_p in tiers:
        if v <= 1:
            break
        g = math.gcd(v, _BLS_PRIM_CACHE[key_lim])
        if g > 1:
            for sp in odds_ref:
                if sp < lo_p:
                    continue
                if sp > hi_p or g <= 1:
                    break
                if g % sp == 0:
                    p_map.add(sp)
                    g //= sp
                    while v % sp == 0:
                        v //= sp
                        f_acc *= sp
    return v, f_acc


def _verify_bls_witnesses(n_val: int, p_map: set) -> bool:
    cand_wits = (3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53)
    neg_w = [w for w in cand_wits if jacobi(w, n_val) == -1]
    pos_w = [w for w in cand_wits if jacobi(w, n_val) == 1]
    wits = neg_w + [2] + pos_w
    rem_divs = list(p_map)
    nm1 = n_val - 1
    for g in wits:
        if not rem_divs:
            break
        m_prod = 1
        for qd in rem_divs:
            m_prod *= qd
        u_val = modpow(g, nm1 // m_prod, n_val)
        q0 = rem_divs[0]
        v0 = modpow(u_val, m_prod // q0, n_val)
        if modpow(v0, q0, n_val) != 1:
            return False
        nxt = []
        for idx_q, qd in enumerate(rem_divs):
            vq = v0 if idx_q == 0 else modpow(u_val, m_prod // qd, n_val)
            if vq == 1:
                nxt.append(qd)
            elif math.gcd(vq - 1, n_val) != 1:
                return False
        rem_divs = nxt
    return len(rem_divs) == 0


def _try_prove_bls75_phi40(n_val: int, y_val: int, k_val: int) -> bool:
    f_acc = y_val**4
    p_map = {2} | set(factor_small_odd(k_val))
    n_bits = n_val.bit_length()
    targ_bits = n_bits // 3
    target_f = 1 << targ_bits
    cands = [y_val - 1, y_val + 1, y_val * y_val + 1, y_val**8 + 1]
    rem_q: List[int] = []
    for ci, v0 in enumerate(cands):
        if f_acc > target_f:
            break
        v, f_acc = _strip_bls_small_factors(v0, 16384 if ci == 3 else 131072, p_map, f_acc)
        if v > 1 and ci < 3:
            if v.bit_length() <= 28 or certify_sl2_bpsw(v, False):
                p_map.add(v)
                f_acc *= v
            elif f_acc <= target_f:
                rem_q.append(v)
    rem_q.sort(key=lambda x: x.bit_length())
    max_poss = f_acc.bit_length() + sum(x.bit_length() for x in rem_q)
    b_calls = 0
    max_b = 4 if n_bits >= 1536 else 12
    while rem_q and f_acc <= target_f and max_poss >= targ_bits and b_calls < max_b:
        cur = rem_q.pop(0)
        cur_b = cur.bit_length()
        if cur_b <= 28 or certify_sl2_bpsw(cur, False):
            p_map.add(cur)
            f_acc *= cur
            continue
        seeds = (1, 3) if (n_bits >= 1536 and cur_b > 110) else (1, 3, 5, 7)
        b_steps = 2400 if (n_bits >= 1536 and cur_b > 110) else 9000
        split_ok = False
        for sd in seeds:
            if b_calls >= max_b:
                break
            b_calls += 1
            d = _brent_one(cur, sd, b_steps)
            if d > 1:
                rem_q.extend([d, cur // d])
                rem_q.sort(key=lambda x: x.bit_length())
                split_ok = True
                break
        if not split_ok:
            max_poss -= cur_b
    r_cof = (n_val - 1) // f_acc
    for qb in list(p_map):
        while r_cof % qb == 0:
            r_cof //= qb
            f_acc *= qb
    two_f = f_acc << 1
    r_rem, s_quo = r_cof % two_f, r_cof // two_f
    if n_val >= (f_acc + 1) * (2 * f_acc * f_acc + (r_rem - 1) * f_acc + 1):
        return False
    if s_quo > 0:
        disc = r_rem * r_rem - 4 * s_quo
        if disc >= 0:
            sq = math.isqrt(disc)
            if sq * sq == disc:
                return False
    return _verify_bls_witnesses(n_val, p_map)


def _try_prove_bls75_phi120(n_val: int, y_val: int, k_val: int) -> bool:
    y2 = y_val * y_val
    y4 = y2 * y2
    y8 = y4 * y4
    y12 = y8 * y4
    f_acc = y4
    p_map = {2} | set(factor_small_odd(k_val))
    target_f = 1 << (n_val.bit_length() // 3)
    cands = [y_val - 1, y_val + 1, y2 + 1, y4 + 1, y8 + 1, y12 + y8 - 1]
    rem_q: List[int] = []
    odds = get_odd_primes(32768)
    for ci, v0 in enumerate(cands):
        v = v0
        while (v & 1) == 0:
            v >>= 1
            f_acc <<= 1
        lim_p = 32768 if ci <= 3 else 8192
        for sp in odds:
            if sp > lim_p or sp * sp > v:
                break
            if v % sp == 0:
                p_map.add(sp)
                while v % sp == 0:
                    v //= sp
                    f_acc *= sp
        if v > 1 and ci <= 3:
            if v.bit_length() <= 28 or (v.bit_length() <= 220 and certify_sl2_bpsw(v, False)):
                p_map.add(v)
                f_acc *= v
            elif v.bit_length() <= 220:
                rem_q.append(v)
    rem_q.sort(key=lambda x: x.bit_length())
    b_calls = 0
    while rem_q and f_acc <= target_f and b_calls < 26:
        cur = rem_q.pop(0)
        if certify_sl2_bpsw(cur, False):
            p_map.add(cur)
            f_acc *= cur
            continue
        if cur.bit_length() > 190 and b_calls > 12:
            continue
        for sd in (1, 3, 5, 7, 11):
            b_calls += 1
            d = _brent_one(cur, sd, 18000)
            if d > 1:
                rem_q.extend([d, cur // d])
                rem_q.sort(key=lambda x: x.bit_length())
                break
    r_cof = (n_val - 1) // f_acc
    for qb in list(p_map):
        while r_cof % qb == 0:
            r_cof //= qb
            f_acc *= qb
    two_f = f_acc << 1
    r_rem, s_quo = r_cof % two_f, r_cof // two_f
    if n_val >= (f_acc + 1) * (2 * f_acc * f_acc + (r_rem - 1) * f_acc + 1):
        return False
    if s_quo > 0:
        disc = r_rem * r_rem - 4 * s_quo
        if disc >= 0:
            sq = math.isqrt(disc)
            if sq * sq == disc:
                return False
    return _verify_bls_witnesses(n_val, p_map)


def solve_phi40_silver_golden(
    bits: int,
    start_step: int = 128,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    t0 = time.perf_counter_ns()
    k_base = 513
    a_exp = max(4, round((bits - 160) / 16))
    s_lim = min(2097152, resolve_sieve_limit(bits, sieve_gear))
    wheel = get_gen_cyc_wheel(40, 16, a_exp, k_base, s_lim)
    seg_len = seg_win if (centered and seg_win and seg_win > 0) else (256 if (max_mr > 0 and centered) else (512 if max_mr > 0 else 2048))
    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    center_local = start_step - seg_base if centered else 0
    mrs = 0

    def sieve_win(buf: bytearray, origin: int, length: int) -> None:
        for p, bads in wheel:
            r_s = origin % p
            for bb in bads:
                start = (bb - r_s) if bb >= r_s else (bb + p - r_s)
                for ix in range(start, length, p):
                    buf[ix] = 1

    c_key = f"C40:{a_exp}:{s_lim}"
    while True:
        full_buf, pad, _ = sieve_corridor_cached(c_key, sieve_win, seg_base, seg_len, 1, 0)
        order = (
            build_radial_bidir_indices(full_buf, pad, seg_len, center_local, 1, seg_base, k_base, pure_prox=pure_prox)
            if centered
            else build_edge_first_indices(full_buf, pad, seg_len, 1, seg_base, k_base, use_moat=not pure_prox)
        )
        for idx in order:
            st = seg_base + idx
            if forbid and st in forbid:
                continue
            k_val = k_base + 2 * st
            y = k_val << a_exp
            y2 = y * y
            y4 = y2 * y2
            y6 = y4 * y2
            y7 = y6 * y
            y8 = y4 * y4
            phi = y8 * y8 - y8 * y4 + y8 - y4 + 1
            mrs += 1
            if modpow(2, (phi - 1) >> 1, phi) != 1:
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            is_prov = _try_prove_bls75_phi40(phi, y, k_val)
            if not is_prov and not certify_sl2_bpsw(phi, bits >= 4096):
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            tr_a, tr_b = y8 + y6 - y4 + y2 + 1, y7 + y
            tag16 = compute_chiral16_tag(tr_a, tr_b)
            wire_bytes = pack_siso_wire(0x36, a_exp, st, tag16)
            tp = classify_blk_type(full_buf, pad, idx, 1)
            sub = classify_blk_subtype(full_buf, pad, idx, 1)
            rt2 = ((y4 * y) - (y8 * y7)) % phi
            return {
                "hit": True,
                "eng": "cyc40_solinas",
                "bits": phi.bit_length(),
                "sector": 1,
                "phase": f"SilverGolden_Phi40({k_val}*2^{a_exp})",
                "tStep": st,
                "kVal": k_val,
                "primeStr": str(phi),
                "wireHex": wire_bytes.hex(),
                "wireBits": len(wire_bytes) * 8,
                "tag16": tag16,
                "is2D": True,
                "coordsStr": [str(tr_a), str(tr_b)],
                "freeSqrt2Str": str(rt2),
                "mrCalls": mrs,
                "isProven": is_prov,
                "primeTypeId": tp,
                "primeSubId": sub,
                "primeType": PRIME_TYPE_NAMES[tp],
                "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                "grooveStepUnit": 1,
                "ringMasks": extract_6ring_masks(sieve_win, st, 0),
                "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
            }
        if centered:
            return {"hit": False, "mrCalls": mrs, "lastStep": seg_base + seg_len, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def solve_phi120_pentadecet(
    bits: int,
    start_step: int = 128,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    t0 = time.perf_counter_ns()
    k_base = 513
    a_exp = max(3, round((bits - 320) / 32))
    s_lim = min(2097152, resolve_sieve_limit(bits, sieve_gear))
    wheel = get_gen_cyc_wheel(120, 32, a_exp, k_base, s_lim)
    seg_len = seg_win if (centered and seg_win and seg_win > 0) else (256 if (max_mr > 0 and centered) else (512 if max_mr > 0 else 2048))
    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    center_local = start_step - seg_base if centered else 0
    mrs = 0

    def sieve_win(buf: bytearray, origin: int, length: int) -> None:
        for p, bads in wheel:
            r_s = origin % p
            for bb in bads:
                start = (bb - r_s) if bb >= r_s else (bb + p - r_s)
                for ix in range(start, length, p):
                    buf[ix] = 1

    c_key = f"C120:{a_exp}:{s_lim}"
    while True:
        full_buf, pad, _ = sieve_corridor_cached(c_key, sieve_win, seg_base, seg_len, 1, 0)
        order = (
            build_radial_bidir_indices(full_buf, pad, seg_len, center_local, 1, seg_base, k_base, pure_prox=pure_prox)
            if centered
            else build_edge_first_indices(full_buf, pad, seg_len, 1, seg_base, k_base, use_moat=not pure_prox)
        )
        for idx in order:
            st = seg_base + idx
            if forbid and st in forbid:
                continue
            k_val = k_base + 2 * st
            y = k_val << a_exp
            y2 = y * y
            y4 = y2 * y2
            y6 = y4 * y2
            y8 = y4 * y4
            y10 = y8 * y2
            y12 = y8 * y4
            y14 = y12 * y2
            y16 = y8 * y8
            x, x3, x4 = y4, y12, y16
            phi = x4 * x4 + x4 * x3 - x4 * x - x4 - x3 + x + 1
            mrs += 1
            if modpow(2, (phi - 1) >> 1, phi) != 1:
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            is_prov = _try_prove_bls75_phi120(phi, y, k_val)
            if not is_prov and not certify_sl2_bpsw(phi, bits >= 4096):
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            tr_a = y16 + y14 + 2 * y12 + 3 * y10 + 3 * y8 + 3 * y6 + 2 * y4 + y2 + 1
            tr_b = (y14 + y12 + 2 * y10 + 2 * y8 + 2 * y6 + 2 * y4 + y2 + 1) * y
            tag16 = compute_chiral16_tag(tr_a, tr_b)
            wire_bytes = pack_siso_wire(0x37, a_exp, st, tag16)
            tp = classify_blk_type(full_buf, pad, idx, 1)
            sub = classify_blk_subtype(full_buf, pad, idx, 1)
            rt2 = (y14 * y + y4 * y - y16 * y8 * y) % phi
            return {
                "hit": True,
                "eng": "cyc120_solinas",
                "bits": phi.bit_length(),
                "sector": 1,
                "phase": f"Pentadecet_Phi120({k_val}*2^{a_exp})",
                "tStep": st,
                "kVal": k_val,
                "primeStr": str(phi),
                "wireHex": wire_bytes.hex(),
                "wireBits": len(wire_bytes) * 8,
                "tag16": tag16,
                "is2D": True,
                "coordsStr": [str(tr_a), str(tr_b)],
                "freeSqrt2Str": str(rt2),
                "mrCalls": mrs,
                "isProven": is_prov,
                "primeTypeId": tp,
                "primeSubId": sub,
                "primeType": PRIME_TYPE_NAMES[tp],
                "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                "grooveStepUnit": 1,
                "ringMasks": extract_6ring_masks(sieve_win, st, 0),
                "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
            }
        if centered:
            return {"hit": False, "mrCalls": mrs, "lastStep": seg_base + seg_len, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def _solve_rev_ba3_roots_mod_p(p: int, a_exp: int, k_base: int) -> List[int]:
    if p < 23 or (p & 7) not in (1, 7):
        return []
    rt2 = sqrt_mod_p_2(p)
    if not rt2:
        return []

    def mul_mod_f(A: Tuple[int, int, int], B: Tuple[int, int, int]) -> Tuple[int, int, int]:
        c0 = A[0] * B[0]
        c1 = A[0] * B[1] + A[1] * B[0]
        c2 = A[0] * B[2] + A[1] * B[1] + A[2] * B[0]
        c3 = A[1] * B[2] + A[2] * B[1]
        c4 = A[2] * B[2]
        c3 = (c3 + c4 * rt2) % p
        c2 = (c2 + c4 * 2) % p
        c1 = (c1 - c4 * rt2) % p
        c2 = (c2 + c3 * rt2) % p
        c1 = (c1 + c3 * 2) % p
        c0 = (c0 - c3 * rt2) % p
        return (c0 % p, c1 % p, c2 % p)

    res, base, e = (1, 0, 0), (0, 1, 0), p
    while e > 0:
        if e & 1:
            res = mul_mod_f(res, base)
        base = mul_mod_f(base, base)
        e >>= 1
    g0, g1, g2 = res[0], (res[1] - 1) % p, res[2]
    ws: List[int] = []
    if g0 == 0 and g1 == 0 and g2 == 0:
        delta = 0
        while True:
            rb, eb, rr = (delta % p, 1, 0), (p - 1) >> 1, (1, 0, 0)
            while eb > 0:
                if eb & 1:
                    rr = mul_mod_f(rr, rb)
                rb = mul_mod_f(rb, rb)
                eb >>= 1
            h0, h1, h2 = (rr[0] - 1) % p, rr[1], rr[2]
            if not (h0 == 0 and h1 == 0 and h2 == 0) and not (h1 == 0 and h2 == 0):
                break
            delta += 1
        if h2 == 0:
            w1 = (-h0 * pow(h1, -1, p)) % p
        else:
            inv_h2 = pow(h2, -1, p)
            u1, u0 = (h1 * inv_h2) % p, (h0 * inv_h2) % p
            q1 = (-rt2 - u1) % p
            rem1 = (-2 - u0 - q1 * u1) % p
            rem0 = (rt2 - q1 * u0) % p
            w1 = ((rt2 + u1) % p) if (rem1 == 0 and rem0 == 0) else ((-rem0 * pow(rem1, -1, p)) % p)
        b1_c = (w1 - rt2) % p
        c1_c = (w1 * b1_c - 2) % p
        disc_w = (b1_c * b1_c - 4 * c1_c) % p
        sd_w = 0 if disc_w == 0 else sqrt_mod_p_num(disc_w, p)
        inv_two = (p + 1) >> 1
        ws = [w1]
        if sd_w is not None:
            for wx in (((-b1_c + sd_w) * inv_two) % p, ((-b1_c - sd_w) * inv_two) % p):
                if wx not in ws:
                    ws.append(wx)
    else:
        pa = [rt2 % p, (-2) % p, (-rt2) % p, 1]
        pb = [g0, g1, g2]
        while pb and pb[-1] == 0:
            pb.pop()
        while pb:
            inv_l = pow(pb[-1], -1, p)
            while len(pa) >= len(pb):
                cf = (pa[-1] * inv_l) % p
                sh = len(pa) - len(pb)
                for gi in range(len(pb)):
                    pa[sh + gi] = (pa[sh + gi] - cf * pb[gi]) % p
                while pa and pa[-1] == 0:
                    pa.pop()
            pa, pb = pb, pa
        if len(pa) == 2:
            ws = [(-pa[0] * pow(pa[1], -1, p)) % p]
    if not ws:
        return []
    inv2_p = (p + 1) >> 1
    inv2a = pow(inv2_p, a_exp, p)
    m_b = k_base % p
    ys: set = set()
    for w0 in ws:
        for wv in (w0, (-w0) % p):
            dy = (wv * wv - 4) % p
            if dy == 0:
                y0 = (wv * inv2_p) % p
                if y0 > 0:
                    ys.add(y0)
            else:
                sy = sqrt_mod_p_num(dy, p)
                if sy is not None and sy > 0:
                    ys.add(((wv + sy) * inv2_p) % p)
                    ys.add(((wv - sy) * inv2_p) % p)
    ys.discard(0)
    roots: List[int] = []
    for y in ys:
        v = (y * inv2a) % p
        d0 = (v - m_b) % p
        roots.append(((d0 + p) >> 1) if (d0 & 1) else (d0 >> 1))
    return roots


def get_rev_ba3_wheel(a_exp: int, k_base: int, s_lim: int = 65536) -> List[Tuple[int, List[int]]]:
    lim = min(262144, s_lim or 65536)
    wk = f"RBA3:{a_exp}:{lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]
    odds = get_odd_primes(lim)
    wheel: List[Tuple[int, List[int]]] = []
    for p in odds:
        if p < 23:
            continue
        roots = _solve_rev_ba3_roots_mod_p(p, a_exp, k_base)
        if roots:
            wheel.append((p, roots))
    _WHEEL_CACHE[wk] = wheel  # type: ignore[assignment]
    return wheel


def solve_reverse_ba3_solinas(
    bits: int,
    start_step: int = 128,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    t0 = time.perf_counter_ns()
    k_base = 513
    a_exp = max(3, (bits - 120 + 6) // 12)
    s_lim = min(262144, resolve_sieve_limit(bits, sieve_gear))
    wheel = get_rev_ba3_wheel(a_exp, k_base, s_lim)
    seg_len = seg_win if (centered and seg_win and seg_win > 0) else (256 if (max_mr > 0 and centered) else (512 if max_mr > 0 else 2048))
    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    center_local = start_step - seg_base if centered else 0
    mrs = 0

    def sieve_win(buf: bytearray, origin: int, length: int) -> None:
        for p, bads in wheel:
            r_s = origin % p
            for bb in bads:
                start = (bb - r_s) if bb >= r_s else (bb + p - r_s)
                for ix in range(start, length, p):
                    buf[ix] = 1

    c_key = f"CBA3:{a_exp}:{s_lim}"
    while True:
        full_buf, pad, _ = sieve_corridor_cached(c_key, sieve_win, seg_base, seg_len, 1, 0)
        order = (
            build_radial_bidir_indices(full_buf, pad, seg_len, center_local, 1, seg_base, k_base, pure_prox=pure_prox)
            if centered
            else build_edge_first_indices(full_buf, pad, seg_len, 1, seg_base, k_base, use_moat=not pure_prox)
        )
        for idx in order:
            st = seg_base + idx
            if forbid and st in forbid:
                continue
            k_val = k_base + 2 * st
            y = k_val << a_exp
            y2 = y * y
            y4 = y2 * y2
            y6 = y4 * y2
            y8 = y4 * y4
            n3 = y8 * y4 - y8 - 2 * y6 - y4 + 1
            mrs += 1
            if modpow(2, (n3 - 1) >> 1, n3) != 1:
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            p_set = {2} | set(factor_small_odd(k_val))
            if not _verify_bls_witnesses(n3, p_set):
                if max_mr > 0 and mrs >= max_mr:
                    return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
                continue
            u3 = y6 + y4 + y2 + 1
            v3 = y4 * y + y2 * y + y
            rt2 = (u3 * ((y2 - 2) * v3 + 2 * y)) % n3
            tag16 = compute_chiral16_tag(u3, v3)
            wire_bytes = pack_siso_wire(0x38, a_exp, st, tag16)
            tp = classify_blk_type(full_buf, pad, idx, 1)
            sub = classify_blk_subtype(full_buf, pad, idx, 1)
            return {
                "hit": True,
                "eng": "rev_ba3",
                "bits": n3.bit_length(),
                "sector": 1,
                "phase": f"Proven_RevTape_Ba3({k_val}*2^{a_exp})",
                "tStep": st,
                "kVal": k_val,
                "primeStr": str(n3),
                "wireHex": wire_bytes.hex(),
                "wireBits": len(wire_bytes) * 8,
                "tag16": tag16,
                "is2D": True,
                "coordsStr": [str(u3), str(v3)],
                "freeSqrt2Str": str(rt2),
                "mrCalls": mrs,
                "isProven": True,
                "primeTypeId": tp,
                "primeSubId": sub,
                "primeType": PRIME_TYPE_NAMES[tp],
                "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                "grooveStepUnit": 1,
                "ringMasks": extract_6ring_masks(sieve_win, st, 0),
                "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
            }
        if centered:
            return {"hit": False, "mrCalls": mrs, "lastStep": seg_base + seg_len, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def get_sec4d_wheel(bits: int, sec_id: int, s_lim: int) -> Tuple[int, List[Tuple[int, int, int, int, int]]]:
    hb = bits >> 1
    odd = (bits & 1) == 1
    c_pos = {7: 2, 1: 8, 3: 38, 5: 68}.get(sec_id, 68)
    wk = f"S4D:{hb}:{int(odd)}:{sec_id}:{s_lim}"
    if wk in _WHEEL_CACHE:
        return _WHEEL_CACHE[wk]  # type: ignore[return-value]
    x_lock = _spin_lock_axial(_beam_base_x(hb, odd, 0))
    odds = get_odd_primes(s_lim)
    arr: List[Tuple[int, int, int, int, int]] = []
    for q in odds:
        if q <= 73:
            continue
        rt = sqrt_mod_p_num(c_pos, q)
        if rt is not None:
            inv_p = pow(_TOTAL_P_DRUM % q, -1, q)
            xm = x_lock % q
            f1 = (((rt - xm) % q) * inv_p) % q
            f2 = (((q - rt - xm) % q) * inv_p) % q
            arr.append((q, f1, f2, (q - f1) if f1 else 0, (q - f2) if f2 else 0))
    obj = (x_lock, arr)
    _WHEEL_CACHE[wk] = obj  # type: ignore[assignment]
    return obj


def solve_sector_4d(
    bits: int,
    sec_id: int = 5,
    start_step: int = 128,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
) -> Dict:
    t0 = time.perf_counter_ns()
    meta = {7: (0, 1, 0, -2), 1: (0, 2, 0, -8), 3: (6, 6, 1, -38), 5: (0, 5, 3, -68)}[sec_id]
    s_lim = 1048576 if bits >= 4096 else (524288 if bits >= 2048 else 262144)
    x_lock, w_arr = get_sec4d_wheel(bits, sec_id, s_lim)
    seg_len = seg_win if (centered and seg_win and seg_win > 0) else (256 if (max_mr > 0 and centered) else (512 if max_mr > 0 else 2048))
    seg_base = max(0, start_step - (seg_len >> 1)) if centered else max(0, start_step)
    center_local = start_step - seg_base if centered else 0
    mrs = 0

    def sieve_rail(is_rev: bool, buf: bytearray, origin: int, length: int) -> None:
        for q, f1, f2, r1, r2 in w_arr:
            b1, b2 = (r1, r2) if is_rev else (f1, f2)
            r_o = origin % q
            s1 = (b1 - r_o) if b1 >= r_o else (b1 + q - r_o)
            for ix in range(s1, length, q):
                buf[ix] = 1
            if b2 != b1:
                s2 = (b2 - r_o) if b2 >= r_o else (b2 + q - r_o)
                for ix in range(s2, length, q):
                    buf[ix] = 1

    ck_base = f"C4D:{bits}:{sec_id}:{s_lim}"
    while True:
        fb_f, pad_f, _ = sieve_corridor_cached(ck_base + ":F", lambda b, o, l: sieve_rail(False, b, o, l), seg_base, seg_len, 1, 0)
        fb_r, pad_r, _ = sieve_corridor_cached(ck_base + ":R", lambda b, o, l: sieve_rail(True, b, o, l), seg_base, seg_len, 1, 0)
        cands_4d: List[Tuple[int, int, int, int, int]] = []
        ord_i = 0
        for idx in range(seg_len):
            f_ok = (fb_f[pad_f + idx] == 0)
            r_ok = (fb_r[pad_r + idx] == 0)
            if not f_ok and not r_ok:
                continue
            dual = 24 if (f_ok and r_ok) else 0
            d_pen = abs(idx - center_local) * 6 if centered else 0
            for ph_id, fb_cur, pad_cur, ok_cur in ((0, fb_f, pad_f, f_ok), (1, fb_r, pad_r, r_ok)):
                if not ok_cur:
                    continue
                tp_c = classify_blk_type(fb_cur, pad_cur, idx, 1)
                tier = 0 if (pure_prox or tp_c <= 3) else 1
                sc = (-abs(idx - center_local)) if pure_prox else (score_moat_shoreline(fb_cur, pad_cur, idx, 1, tp_c, seg_base, 0) + dual - d_pen)
                cands_4d.append((tier, -sc, ord_i, idx, ph_id))
                ord_i += 1
        cands_4d.sort()
        for _, _, _, idx, ph_id in cands_4d:
            st = seg_base + idx
            if forbid and st in forbid:
                continue
            xh = (x_lock + st * _TOTAL_P_DRUM) if ph_id == 0 else (x_lock - st * _TOTAL_P_DRUM)
            if xh <= 0:
                continue
            cand = xh * xh + meta[3]
            if cand.bit_length() != bits:
                continue
            mrs += 1
            if certify_sl2_bpsw(cand, bits >= 4096):
                hdr = (((sec_id >> 1) & 3) << 2) | (ph_id & 3)
                mix = (((ph_id << 2) | ((sec_id >> 1) & 3)) * 0x9E37) & 0xFFFF
                tag16 = (compute_chiral16_tag(xh, 1) ^ mix) & 0xFFFF
                wire_bytes = pack_siso_wire(hdr, bits, st, tag16)
                fb_w, pad_w = (fb_f, pad_f) if ph_id == 0 else (fb_r, pad_r)
                tp = classify_blk_type(fb_w, pad_w, idx, 1)
                sub = classify_blk_subtype(fb_w, pad_w, idx, 1)
                ph_lbl = "8'_0deg_Fwd(+P_drum)" if ph_id == 0 else "8'_180deg_Rev(-P_drum)"
                return {
                    "hit": True,
                    "eng": f"sec4d_{sec_id}",
                    "bits": bits,
                    "sector": sec_id,
                    "phase": f"Sector_{sec_id}_{ph_lbl}",
                    "tStep": st,
                    "primeStr": str(cand),
                    "wireHex": wire_bytes.hex(),
                    "wireBits": len(wire_bytes) * 8,
                    "tag16": tag16,
                    "is2D": False,
                    "coordsStr": [str(xh), str(meta[0]), str(meta[1]), str(meta[2])],
                    "freeSqrt2Str": None,
                    "mrCalls": mrs,
                    "isProven": False,
                    "primeTypeId": tp,
                    "primeSubId": sub,
                    "primeType": PRIME_TYPE_NAMES[tp],
                    "gateEdgeStr": PRIME_SUBTYPE_GLYPHS[sub],
                    "grooveStepUnit": 1,
                    "ringMasks": extract_6ring_masks(lambda b, o, l, rv=(ph_id == 1): sieve_rail(rv, b, o, l), st, 0),
                    "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000),
                }
            if max_mr > 0 and mrs >= max_mr:
                return {"hit": False, "mrCalls": mrs, "lastStep": st, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        if centered:
            return {"hit": False, "mrCalls": mrs, "lastStep": seg_base + seg_len, "wallMs": ((time.perf_counter_ns() - t0) // 1_000_000)}
        seg_base += seg_len


def probe_engine(
    eng: str,
    bits: int,
    start_step: int,
    sieve_gear: int = 0,
    max_mr: int = 0,
    centered: bool = False,
    pure_prox: bool = False,
    forbid: Optional[set] = None,
    seg_win: Optional[int] = None,
    anc_q: Optional[Dict[str, int]] = None,
) -> Dict:
    global _ACTIVE_ANC_Q
    _ACTIVE_ANC_Q = anc_q
    try:
        if eng == "cyc120_solinas":
            return solve_phi120_pentadecet(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "cyc40_solinas":
            return solve_phi40_silver_golden(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "rev_ba3":
            return solve_reverse_ba3_solinas(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "cyc24_solinas":
            return solve_dyadic_solinas_tower(bits, 0, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "cyc384_solinas":
            return solve_dyadic_solinas_tower(bits, 4, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "cyc1536_solinas":
            return solve_dyadic_solinas_tower(bits, 6, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "proth":
            return solve_proth_prime(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "rim_both":
            return solve_rim_158(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win=seg_win)
        if eng == "pell_l05":
            return solve_pell_l05(bits, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "sec4d_5":
            return solve_sector_4d(bits, 5, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        if eng == "sec4d_3":
            return solve_sector_4d(bits, 3, start_step, sieve_gear, max_mr, centered, pure_prox, forbid, seg_win)
        raise ValueError(f"Unsupported engine: {eng}")
    finally:
        _ACTIVE_ANC_Q = None


# ============================================================================
# LAYER 3 & 4: COHERENT WAVE ROUTER, A/B HYPOTHESIS TEST & LADDER CLIMB
# ============================================================================
def killer_prime_for_engine(eng: str) -> int:
    if "1536" in eng:
        return 7681
    if "384" in eng:
        return 769
    if eng == "sec4d_5":
        return 83
    if eng == "sec4d_3":
        return 79
    if eng == "rev_ba3":
        return 23
    if "120" in eng:
        return 241
    if "40" in eng:
        return 41
    if "24" in eng:
        return 73
    if eng in ("rim_both", "pell_l05"):
        return 119
    return 1155


def killer3_for_engine(eng: str) -> int:
    if "1536" in eng:
        return 10753
    if "384" in eng:
        return 2689
    if eng == "sec4d_5":
        return 1424
    if eng == "sec4d_3":
        return 1264
    if eng == "rev_ba3":
        return 823
    if "120" in eng:
        return 601
    if "40" in eng:
        return 241
    if "24" in eng:
        return 193
    if eng == "pell_l05":
        return 952
    if eng == "rim_both":
        return 1302
    return 1365


def killer_compound_for_engine(eng: str) -> int:
    if "1536" in eng:
        return 12289
    if "384" in eng:
        return 1153
    if eng == "sec4d_5":
        return 7387
    if eng == "sec4d_3":
        return 6557
    if eng == "rev_ba3":
        return 713
    if "120" in eng:
        return 3361
    if "40" in eng:
        return 9881
    if "24" in eng:
        return 7081
    if eng == "pell_l05":
        return 2737
    if eng == "rim_both":
        return 2415
    return 2730


def wheel_scale(eng: str) -> int:
    if eng == "proth":
        return 15
    if eng in ("rim_both", "pell_l05"):
        return 2
    return 1


def wire_ceiling_for_engine(eng: str, req_bits: int = 1280) -> int:
    rb = req_bits or 1280
    if eng == "cyc384" and rb < 1792:
        return 1024
    return 15872


def wire_floor_for_engine(eng: str, req_bits: int = 1280) -> int:
    if eng == "cyc384" and (req_bits or 1280) < 1792:
        return 16
    if eng == "cyc384_solinas":
        return 1024
    if eng == "proth":
        return 111
    if eng in ("rim_both", "pell_l05"):
        return 129
    return 128


def snap_proth_groove(raw_t: int, min_st: int, ceil: int, use105: bool, forbid_map: Optional[set] = None) -> int:
    mod = 105 if use105 else 15
    half = mod >> 1
    err = ((raw_t - 6) % mod + mod) % mod
    snapped = raw_t + (-err if err <= half else (mod - err))
    if snapped < min_st:
        snapped += mod
    if ceil and snapped >= ceil:
        snapped -= mod
    if forbid_map and snapped in forbid_map:
        if snapped + mod < (ceil or 10**9) and (snapped + mod) not in forbid_map:
            snapped += mod
        elif snapped - mod >= min_st and (snapped - mod) not in forbid_map:
            snapped -= mod
    return snapped


def post_sieve_boundary_killer(eng: str, bits: int = 1280) -> int:
    b = bits or 1280
    if eng == "pell_l05":
        return 3948
    if eng == "rim_both":
        return 4226
    if eng == "proth":
        return 1995
    if eng == "cyc384" and b < 1792:
        return 192
    if "1536" in eng:
        return 7681
    if "384" in eng:
        return 3457
    if eng == "sec4d_5":
        return 8383
    if eng == "sec4d_3":
        return 8137
    if eng == "rev_ba3":
        return 4217
    if "120" in eng:
        return 2521
    if "40" in eng:
        return 3321
    return 3361


def post_sieve2_for_engine(eng: str, bits: int = 1280) -> int:
    b = bits or 1280
    if eng == "pell_l05":
        return 3906
    if eng == "rim_both":
        return 7378
    if eng == "proth":
        return 3465
    if eng == "cyc384" and b < 1792:
        return 320
    if "1536" in eng:
        return 10753
    if eng == "sec4d_5":
        return 8989
    if eng == "sec4d_3":
        return 8549
    if eng == "rev_ba3":
        return 4271
    if "120" in eng:
        return 4201
    if "40" in eng:
        return 4801
    return 4993


def wave_thresholds_for_engine(eng: str, bits: int = 1280) -> Dict[str, int]:
    u = 2 if eng in ("rim_both", "pell_l05") else 1
    w = wheel_scale(eng)
    b = bits or 1280
    is_c384 = (eng == "cyc384" and b < 1792)
    k1 = 64 if is_c384 else (killer_prime_for_engine(eng) * u)
    k3 = 128 if is_c384 else killer3_for_engine(eng)
    o512 = (256 * w) if eng == "proth" else (128 if is_c384 else (512 * w))
    return {"fineLim": k1 + 48 * u, "midLim": max(k3, o512) + 96 * u, "k1": k1, "k3": k3, "o512": o512}


def reflect_corridor_delta(t0: int, delta: int, eng: str, req_bits: int = 1280) -> int:
    ceil = wire_ceiling_for_engine(eng, req_bits)
    flr = wire_floor_for_engine(eng, req_bits)
    if t0 < flr and delta < 0:
        return -delta
    if t0 >= ceil and delta > 0 and (t0 - delta >= flr):
        return -delta
    if delta > 0 and (t0 + delta >= ceil) and (t0 - delta >= flr):
        return -delta
    if delta < 0 and (t0 + delta < flr) and (t0 - delta < ceil):
        return -delta
    return delta


def compute_coherent_wave_delta(
    t0: int,
    eng: str,
    prev_delta: int,
    wave_phase: Optional[int],
    visited: Optional[set],
    bits: int = 1280,
    anc_q: Optional[Dict[str, int]] = None,
    min_st: Optional[int] = None,
) -> int:
    u = 2 if eng in ("rim_both", "pell_l05") else 1
    wt = wave_thresholds_for_engine(eng, bits)
    is_c384 = (eng == "cyc384" and (bits or 1280) < 1792)
    q_comp = 256 if is_c384 else (killer_compound_for_engine(eng) * u)
    ps1 = post_sieve_boundary_killer(eng, bits)
    prev_d = int(prev_delta or 0)
    prev_mag = abs(prev_d)
    p_sign = -1 if prev_d < 0 else 1
    slips = int((anc_q or {}).get("slips", 0) or 0)
    w_ph = wave_phase if isinstance(wave_phase, int) else (1 if prev_mag > wt["midLim"] else (2 if prev_mag > wt["fineLim"] else 0))
    if min_st is None:
        min_st = 1 if u == 2 else 0

    if slips >= 2:
        dlt = (-p_sign) * ps1
    elif slips == 1:
        dlt = p_sign * wt["k3"]
    elif w_ph == 1:
        dlt = p_sign * wt["k3"]
    elif w_ph == 2:
        dlt = p_sign * wt["k1"]
    elif prev_mag > 0:
        turn_mag = max(q_comp, ps1)
        dlt = (-p_sign) * (turn_mag if (t0 > turn_mag + 64 or p_sign < 0) else wt["k3"])
    else:
        dlt = -wt["k1"]

    dlt = reflect_corridor_delta(t0, dlt, eng, bits)
    if t0 + dlt < min_st:
        dlt = abs(dlt)
    if eng == "proth":
        snapped0 = snap_proth_groove(t0 + dlt, min_st, wire_ceiling_for_engine(eng, bits), abs(dlt) >= 105, visited)
        dlt = snapped0 - t0
    elif eng == "pell_l05":
        snapped_l = snap_l05_groove14(t0 + dlt, min_st, wire_ceiling_for_engine(eng, bits), visited)
        dlt = snapped_l - t0
    if visited and (t0 + dlt) in visited:
        alt = reflect_corridor_delta(t0, -dlt, eng, bits)
        if t0 + alt >= min_st and (t0 + alt) not in visited:
            dlt = alt
    return dlt


def _build_silver_mean_word() -> str:
    w = "L"
    for _ in range(6):
        w = "".join("LSL" if ch == "L" else "L" for ch in w)
    return w


SILVER_MEAN_WORD = _build_silver_mean_word()


def _is_l05_pocket_used(t_val: int, fm: Optional[set]) -> bool:
    return bool(fm and (t_val in fm or (t_val - 2) in fm or (t_val + 2) in fm or (t_val - 4) in fm or (t_val + 4) in fm))


def snap_l05_groove14(raw_t: int, min_st: int = 1, ceil: int = 15872, forbid_map: Optional[set] = None) -> int:
    flr = max(1, int(min_st or 1))
    hi = (ceil or 15872) - 16
    err = ((raw_t - 7) % 14 + 14) % 14
    snapped = raw_t + (-err if err <= 7 else (14 - err))
    snapped |= 1
    if snapped < flr:
        snapped += 14
    if snapped >= hi:
        snapped -= 14
    if _is_l05_pocket_used(snapped, forbid_map):
        if snapped + 14 < hi and not _is_l05_pocket_used(snapped + 14, forbid_map):
            snapped += 14
        elif snapped - 14 >= flr and not _is_l05_pocket_used(snapped - 14, forbid_map):
            snapped -= 14
    return snapped


def silver_low_disc_t(eng: str, req_bits: int, step_idx: int) -> int:
    flr = wire_floor_for_engine(eng, req_bits)
    ceil = wire_ceiling_for_engine(eng, req_bits)
    span = max(256, ceil - flr - 256)
    frac = ((int(step_idx or 0) * 985 + 408) % 2378 + 2378) % 2378
    reb = flr + 128 + ((frac * span) // 2378)
    if eng == "rim_both":
        reb |= 1
    if eng == "pell_l05":
        reb = snap_l05_groove14(reb, flr, ceil, None)
    if eng == "proth":
        reb = snap_proth_groove(reb, flr, ceil, True, None)
    return reb


def pfd_vco_trim(int_err_now: int, eng: str, u: int = 1) -> int:
    ie = int(int_err_now or 0)
    if abs(ie) < 6:
        return 0
    if eng == "proth":
        return max(-4, min(4, -_trunc_div(ie, 12))) * 15
    return max(-4, min(4, -_trunc_div(ie, 4))) * (u or 1)


def _mod_inv_small(a: int, m: int) -> int:
    t, new_t, r, new_r = 0, 1, m, ((a % m) + m) % m
    while new_r != 0:
        q = r // new_r
        t, new_t = new_t, t - q * new_t
        r, new_r = new_r, r - q * new_r
    return 0 if r > 1 else (t + m if t < 0 else t)


def compute_dna_duplex_pinches(
    eng: str,
    bits: int,
    anchor_t: int,
    anc_q: Optional[Dict],
    min_st: int,
    eng_ceil: int,
    forbid_map: Optional[set],
    max_teeth: int = 5,
) -> List[int]:
    if not anc_q:
        return []
    is_c120 = eng == "cyc120_solinas"
    is_c40 = eng == "cyc40_solinas"
    is_c24 = eng in ("cyc24_solinas", "cyc24")
    is_ba3 = eng == "rev_ba3"
    is_l05_p = eng == "pell_l05"
    if not (is_c120 or is_c40 or is_c24 or is_ba3 or is_l05_p):
        return []
    rec = list(anc_q.get("recentPrimes") or [])
    c_l: List[int] = []
    c_r: List[int] = []
    for v_l in list(anc_q.get("strandLHist") or []):
        if int(v_l) not in c_l:
            c_l.append(int(v_l))
    for v_r in list(anc_q.get("strandRHist") or []):
        if int(v_r) not in c_r:
            c_r.append(int(v_r))
    if isinstance(anc_q.get("strandL"), int):
        v_sl = int(anc_q["strandL"])
        if v_sl in c_l:
            c_l.remove(v_sl)
        c_l.insert(0, v_sl)
    if isinstance(anc_q.get("strandR"), int):
        v_sr = int(anc_q["strandR"])
        if v_sr in c_r:
            c_r.remove(v_sr)
        c_r.insert(0, v_sr)
    if anchor_t not in c_r:
        if anchor_t in c_l:
            c_l.remove(anchor_t)
        c_l.insert(0, anchor_t)
    for rv in reversed(rec):
        if len(c_l) >= 3 and len(c_r) >= 3:
            break
        if len(c_r) < 3 and rv != anchor_t and rv not in c_r and rv not in c_l:
            c_r.append(rv)
        elif len(c_l) < 3 and rv not in c_l and rv not in c_r:
            c_l.append(rv)
    if not c_l:
        c_l.append(anchor_t)
    if not c_r:
        for rv2 in reversed(rec):
            if rv2 != anchor_t and len(c_r) < 2:
                c_r.append(rv2)
        if not c_r:
            c_r.append(anchor_t)

    if is_l05_p:
        out_l5: List[int] = []
        seen_l5: set = set()
        bias_l5: Dict[int, int] = {}
        anc_rail5 = int(anc_q.get("l05RailIdx", -1)) if isinstance(anc_q, dict) else -1
        opp_pol5 = (1 - (anc_rail5 & 1)) if anc_rail5 >= 0 else -1

        def _add_l5(pt: int, bias_v: int) -> None:
            if pt < min_st or pt >= eng_ceil - 16 or pt == anchor_t:
                return
            if forbid_map and (pt in forbid_map or _is_l05_pocket_used(pt, forbid_map)):
                return
            bk = pt >> 4
            if bk in seen_l5:
                return
            seen_l5.add(bk)
            bias_l5[pt] = bias_v
            out_l5.append(pt)

        step_595 = 595
        while step_595 < eng_ceil - 16:
            _add_l5(step_595, 0)
            step_595 += 1190
        for m_mir in (5474, 7378, 9758, 9982, 10948, 14756, 16422, 21896, 27370):
            q_mir = m_mir - anchor_t
            if (anchor_t % 7 != 0) or ((q_mir & 1) == 0):
                q_mir = snap_l05_groove14(q_mir, min_st, eng_ceil, forbid_map)
            _add_l5(q_mir, 40)
        s_min5 = [0] + (list(anc_q.get("strandMinusHist") or []) if isinstance(anc_q, dict) and anc_q.get("strandMinusHist") else list(c_l))
        s_pls5 = list(anc_q.get("strandPlusHist") or []) if isinstance(anc_q, dict) and anc_q.get("strandPlusHist") else list(c_r)
        for q_a, q_b in ((17, 23), (23, 17), (17, 31), (31, 17), (23, 31), (17, 41), (23, 41)):
            m_l = 14 * q_a * q_b
            inv14_a = _mod_inv_small(14 % q_a, q_a)
            m2_l = 14 * q_a
            inv_m2_b = _mod_inv_small(m2_l % q_b, q_b)
            if not inv14_a or not inv_m2_b:
                continue
            for q_m in s_min5[:3]:
                is_sup0 = (q_m == 0)
                for q_p in s_pls5[:3]:
                    neg_qm = 0 if is_sup0 else ((q_a - (q_m % q_a)) % q_a)
                    x1_p = 7 + ((((neg_qm - 7) % q_a) * inv14_a) % q_a) * 14
                    x_plus = (x1_p + ((((q_p - x1_p) % q_b) * inv_m2_b) % q_b) * m2_l) % m_l
                    x_minus = (m_l - x_plus) % m_l
                    bp_v = (20 if opp_pol5 == 1 else 60) if is_sup0 else (80 if opp_pol5 == 1 else 180)
                    bm_v = (20 if opp_pol5 == 0 else 60) if is_sup0 else (80 if opp_pol5 == 0 else 180)
                    cand_p = x_plus
                    while cand_p < eng_ceil - 16:
                        _add_l5(cand_p, bp_v)
                        cand_p += m_l
                    cand_m = x_minus
                    while cand_m < eng_ceil - 16:
                        _add_l5(cand_m, bm_v)
                        cand_m += m_l
        out_l5.sort(key=lambda pt: abs(pt - anchor_t) + bias_l5.get(pt, 200))
        return [pt - anchor_t for pt in out_l5[: max(max_teeth, 8)]]

    if is_c24 or is_ba3:
        pairs_crt = (
            ((23, 31), (23, 97), (23, 113), (31, 97), (23, 137))
            if is_ba3
            else ((73, 97), (97, 73), (73, 241), (241, 73), (193, 73), (73, 193), (313, 97))
        )
        out_crt: List[int] = []
        seen_crt: set = set()
        for q1, q2 in pairs_crt:
            m_prod = q1 * q2
            inv1 = _mod_inv_small(q1 % q2, q2)
            if not inv1:
                continue
            for t_a in c_l[:4]:
                for t_b in c_r[:4]:
                    if t_a == t_b:
                        continue
                    df = ((t_b - t_a) % q2 + q2) % q2
                    base = (t_a + ((df * inv1) % q2) * q1) % m_prod
                    tp24 = base
                    while tp24 < eng_ceil - 16:
                        if tp24 >= min_st and tp24 not in (anchor_t, t_a, t_b) and not (forbid_map and tp24 in forbid_map):
                            bk_key = (tp24 >> 3) if is_ba3 else tp24
                            if bk_key not in seen_crt:
                                seen_crt.add(bk_key)
                                out_crt.append(tp24)
                        tp24 += m_prod
        out_crt.sort(key=lambda pt: abs(pt - anchor_t))
        lim_crt = max_teeth if is_ba3 else max(max_teeth, 12)
        return [pt - anchor_t for pt in out_crt[:lim_crt]]

    b_mul = 4 if bits >= 4096 else (2 if bits >= 2048 else 1)
    tol = (6 if bits < 2048 else 4) * b_mul
    q_minus = (241, 1201, 1321) if is_c120 else (41, 281, 401, 521)
    q_plus = (601, 1801, 2521) if is_c120 else (241, 601, 1201)
    t_ls = c_l[:3]
    t_rs = c_r[:3]

    hits: List[Tuple[int, int, int]] = []
    seen_b: set = set()

    def add_pinch(tp_v: int, sep_v: int) -> None:
        if tp_v < min_st or tp_v >= eng_ceil - 16 or tp_v == anchor_t:
            return
        if forbid_map and tp_v in forbid_map:
            return
        bk = tp_v >> 3
        if bk in seen_b:
            return
        seen_b.add(bk)
        hits.append((sep_v, abs(tp_v - anchor_t), tp_v))

    def scan_valleys(s_a: List[int], s_b: List[int], v_a: Tuple[int, ...], v_b: Tuple[int, ...]) -> None:
        for t_l in s_a:
            for qm in v_a:
                start_m = t_l % qm
                if start_m < min_st:
                    start_m += ((min_st - start_m + qm - 1) // qm) * qm
                for t_r in s_b:
                    for qp in v_b:
                        if t_l == t_r:
                            add_pinch(t_l + qm + qp, 1)
                            add_pinch(t_l - (qm + qp), 1)
                            if abs(qp - qm) >= 32:
                                add_pinch(t_l + abs(qp - qm), 1)
                                add_pinch(t_l - abs(qp - qm), 1)
                            continue
                        u_cur = start_m
                        while u_cur < eng_ceil - 16:
                            if u_cur != t_l and u_cur != t_r:
                                rem = ((u_cur - t_r) % qp + qp) % qp
                                diff = rem if rem <= (qp >> 1) else (rem - qp)
                                sep = abs(diff)
                                if sep <= tol:
                                    add_pinch((u_cur + (u_cur - diff)) >> 1, sep)
                            u_cur += qm

    scan_valleys(t_ls, t_rs, q_minus, q_plus)
    hits.sort()
    return [h[2] - anchor_t for h in hits[:max_teeth]]


def build_exonuclease_proofread_snipers(
    eng: str,
    bits: int,
    anc_t: int,
    hot_t: Optional[int],
    anc_q: Optional[Dict],
    min_st: int,
    eng_ceil: int,
    forbid_map: Optional[set],
    already_placed: List[int],
) -> List[List[Dict]]:
    u = 2 if eng in ("rim_both", "pell_l05") else 1
    b_mul = 4 if bits >= 4096 else (2 if bits >= 2048 else 1)
    is_4d = eng in ("sec4d_5", "sec4d_3")
    sub2k = 12 if (bits < 2048 and u == 1 and not is_4d) else 8
    l05_mul = min(2, b_mul) if eng == "pell_l05" else b_mul
    sn_win = (60 * b_mul + 1) if eng == "proth" else ((48 if eng == "rim_both" else (16 if (is_4d or u == 2) else sub2k)) * l05_mul + u)
    pr_mrs = (9 if bits >= 4096 else (7 if bits >= 1536 else 6)) if eng == "pell_l05" else (6 if bits >= 4096 else (5 if bits >= 2048 else 4))

    tmpl_t = hot_t if (isinstance(hot_t, int) and hot_t != anc_t) else anc_t
    if tmpl_t == anc_t and anc_q:
        if isinstance(anc_q.get("strandR"), int) and int(anc_q["strandR"]) != anc_t:
            tmpl_t = int(anc_q["strandR"])
        elif isinstance(anc_q.get("strandL"), int) and int(anc_q["strandL"]) != anc_t:
            tmpl_t = int(anc_q["strandL"])

    if eng == "cyc120_solinas":
        chords = [842, -842, 360, -360, 1442, -1442, 1562, -1562, 1922, -1922, 2042, -2042, 241, -241, 601, -601, 1201, -1201]
    elif eng == "cyc40_solinas":
        chords = [442, -442, 322, -322, 200, -200, 562, -562, 682, -682, 1042, -1042, 41, -41, 241, -241, 281, -281, 401, -401]
    elif eng in ("cyc24_solinas", "cyc24"):
        chords = [170, -170, 266, -266, 866, -866, 864, -864, 577, -577, 601, -601, 673, -673, 769, -769, 937, -937, 73, -73, 193, -193]
    elif eng == "rev_ba3":
        chords = [54, -54, 120, -120, 128, -128, 713, -713, 823, -823, 846, -846, 23, -23, 31, -31, 97, -97, 113, -113, 137, -137]
    elif eng == "proth":
        chords = [105, -105, 315, -315, 525, -525, 735, -735, 945, -945, 1260, -1260, 1470, -1470, 1680, -1680, 1890, -1890, 2205, -2205]
    elif eng == "rim_both":
        chords = [840, -840, 1176, -1176, 1512, -1512, 2100, -2100, 2940, -2940, 3360, -3360, 3780, -3780]
    elif eng == "pell_l05":
        chords = [476, -476, 714, -714, 812, -812, 1274, -1274, 1428, -1428, 1666, -1666, 1904, -1904]
    else:
        chords = [192, -192, 320, -320, 384, -384, 576, -576, 704, -704, 832, -832, 896, -896]

    used = list(already_placed)

    def ok_t(tv: int) -> bool:
        if tv < min_st or tv >= eng_ceil - 16:
            return False
        if forbid_map and (tv in forbid_map or (eng == "pell_l05" and _is_l05_pocket_used(tv, forbid_map))):
            return False
        return all(abs(ut - tv) >= sn_win for ut in used)

    cands: List[Dict] = []
    if eng == "pell_l05":
        for m_mir in (4760, 5474, 7378, 9520, 10948, 14280, 14756, 16422, 21896, 27370):
            if len(cands) >= 5:
                break
            tv_m = m_mir - anc_t
            if (anc_t % 7 != 0) or ((tv_m & 1) == 0):
                tv_m = snap_l05_groove14(tv_m, min_st, eng_ceil, forbid_map)
            if ok_t(tv_m):
                used.append(tv_m)
                d_mir = tv_m - anc_t
                cands.append({
                    "t": tv_m, "dir": -1 if d_mir < 0 else 1, "centered": True, "mrs": pr_mrs, "seg": sn_win,
                    "label": f"shell2_exo_antiparallel({'+' if d_mir >= 0 else ''}{d_mir})",
                })
    if tmpl_t != anc_t:
        tmpl_prim = (
            [241, -241, 601, -601, 1201, -1201, 1321, -1321]
            if eng == "cyc120_solinas"
            else (
                [41, -41, 241, -241, 281, -281, 401, -401]
                if eng == "cyc40_solinas"
                else (
                    [73, -73, 97, -97, 193, -193, 241, -241, 313, -313, 337, -337]
                    if eng in ("cyc24_solinas", "cyc24")
                    else ([210, -210, 420, -420, 630, -630, 1155, -1155, 1365, -1365] if eng == "proth" else chords)
                )
            )
        )
        for d_tm in tmpl_prim:
            if len(cands) >= 7:
                break
            tv1 = tmpl_t + d_tm
            if eng == "pell_l05":
                tv1 = snap_l05_groove14(tv1, min_st, eng_ceil, forbid_map)
            elif u == 2 and (tv1 & 1) == 0:
                tv1 |= 1
            if ok_t(tv1):
                used.append(tv1)
                d_anc1 = tv1 - anc_t
                cands.append({
                    "t": tv1, "dir": -1 if d_anc1 < 0 else 1, "centered": True, "mrs": pr_mrs, "seg": sn_win,
                    "label": f"shell2_exo_template({'+' if d_anc1 >= 0 else ''}{d_anc1})",
                })
    for d_ch in chords:
        if len(cands) >= 14:
            break
        tv2 = anc_t + d_ch
        if eng == "pell_l05":
            tv2 = snap_l05_groove14(tv2, min_st, eng_ceil, forbid_map)
        elif u == 2 and (tv2 & 1) == 0:
            tv2 |= 1
        if ok_t(tv2):
            used.append(tv2)
            d_anc2 = tv2 - anc_t
            cands.append({
                "t": tv2, "dir": -1 if d_anc2 < 0 else 1, "centered": True, "mrs": pr_mrs, "seg": sn_win,
                "label": f"shell2_exo_proofread({'+' if d_anc2 >= 0 else ''}{d_anc2})",
            })
    slots: List[List[Dict]] = [[] for _ in range(7)]
    for idx_s, c_obj in enumerate(cands):
        slots[idx_s % 7].append(c_obj)
    return slots


def build_multi_shell_snipers_for_engine(
    eng: str,
    bits: int,
    s_gear: int,
    anchor_t: int,
    anchor_code: int = 0,
    min_step_floor: int = 0,
    hot_anchor_t: Optional[int] = None,
    prev_delta: int = 0,
    wave_phase: Optional[int] = None,
    anc_q: Optional[Dict[str, int]] = None,
    forbid_map: Optional[set] = None,
    sniper_mrs_override: Optional[int] = None,
) -> List[List[Dict]]:
    """
    Exact bit-for-bit Python port of web/dqf_engines.js buildMultiShellSnipersForEngine
    (v12.7 Coprime Galois Phi_24 Fan, v12.8 Split+Inert Modular Rim 15:8 Fan,
     v12.9 Rim 0.95 ceiling & +2 MR post-slip re-lock boost, 21-pocket zero-collision 3-shell Galois scheduler).
    """
    b = bits or 1280
    u = 2 if eng in ("rim_both", "pell_l05") else 1
    w = 1 if eng == "proth" else u
    is_c384 = (eng == "cyc384" and b < 1792)
    k1 = 64 if is_c384 else (killer_prime_for_engine(eng) * u)
    k3 = 128 if is_c384 else killer3_for_engine(eng)
    kp = 256 if is_c384 else (killer_compound_for_engine(eng) * u)
    pm1 = kp - u
    o64 = 64 * u
    o256 = 64 if is_c384 else (256 * w)
    o512 = 128 if is_c384 else (512 * w)
    o1024 = 192 if is_c384 else (1024 * w)
    ps1 = post_sieve_boundary_killer(eng, b)
    ps2 = post_sieve2_for_engine(eng, b)
    min_st = max(1 if u == 2 else 0, int(min_step_floor or 0))
    b_drift_mul = 4 if b >= 4096 else (2 if b >= 2048 else 1)
    is_4d_win = eng in ("sec4d_5", "sec4d_3")
    sub2k_base = 12 if (b < 2048 and u == 1 and not is_4d_win) else 8
    l05_drift_mul = min(2, b_drift_mul) if eng == "pell_l05" else b_drift_mul
    sn_win = (60 * b_drift_mul + 1) if eng == "proth" else ((48 if eng == "rim_both" else (16 if (is_4d_win or u == 2) else sub2k_base)) * l05_drift_mul + u)
    slips_now = int((anc_q or {}).get("slips", 0) or 0)
    dc4_int = int((anc_q or {}).get("dc4Int", 0) or 0)
    int_err_now = int((anc_q or {}).get("intErr", 0) or 0)
    sat_permil = int((anc_q or {}).get("satPermil", 0) or 0)
    dc_z2 = (anc_q or {}).get("dcZ2")
    has_z2 = isinstance(dc_z2, (tuple, list)) and len(dc_z2) == 2
    dc_gear_now = (
        (_cmp_z2(int(dc_z2[0]), int(dc_z2[1]), -80, 60) >= 0 or _cmp_z2(int(dc_z2[0]), int(dc_z2[1]), 80, -60) <= 0)
        if has_z2
        else (abs(dc4_int) >= 243)
    )
    sat_used = (anc_q or {}).get("satUsed")
    sat_cap = int((anc_q or {}).get("satCap", 0) or 0)
    sat_gear_now = _sat_at_least_gear_up(int(sat_used), sat_cap) if (sat_used is not None and sat_cap > 0) else (sat_permil >= 343)
    bias_trim_now = (dc_gear_now or sat_gear_now or abs(int_err_now) >= 6)
    is_multi_rail = eng in ("rim_both", "pell_l05", "sec4d_5", "sec4d_3")
    pnt_num = 14 if b >= 8192 else (12 if b >= 4096 else (11 if b >= 3072 else (10 if b >= 2048 else 8)))
    acq_num = 4 if slips_now >= 2 else (3 if (slips_now == 1 or bias_trim_now) else 2)
    is_l05_hi = (eng == "pell_l05" and b >= 1536)
    is_l05_ultra = (eng == "pell_l05" and b >= 3072)
    base1 = 10 if eng == "proth" else ((8 if slips_now > 0 else 6) if is_l05_ultra else ((7 if slips_now > 0 else 5) if is_l05_hi else ((6 if slips_now > 0 else 4) if eng in ("rim_both", "pell_l05") else (6 if is_multi_rail else (5 if "384" in eng else 4)))))
    base2 = 6 if eng == "proth" else ((6 if slips_now > 0 else 5) if is_l05_ultra else ((5 if slips_now > 0 else 4) if is_l05_hi else ((4 if slips_now > 0 else 3) if eng in ("rim_both", "pell_l05") else (4 if is_multi_rail else 3))))
    raw_sn1 = (base1 * pnt_num * acq_num + 8) // 16
    raw_sn2 = (base2 * pnt_num * acq_num + 8) // 16
    sn_mrs = sniper_mrs_override if (isinstance(sniper_mrs_override, int) and sniper_mrs_override > 0) else raw_sn1
    sh2_mrs = min(sn_mrs, raw_sn2)
    sh3_cap = 5 if is_l05_ultra else (4 if (eng == "proth" or is_l05_hi) else (3 if is_multi_rail else 2))
    sh3_mrs = sh2_mrs if slips_now >= 2 else max(1, min(sh2_mrs, sh3_cap + (1 if slips_now > 0 else 0)))
    sh4_mrs = sh3_mrs if slips_now >= 2 else max(1, sh3_mrs - 1)
    eng_ceil = wire_ceiling_for_engine(eng, b)
    near_ceiling = anchor_t > ((eng_ceil * 19) // 20 if is_multi_rail else (eng_ceil * 18) // 25)

    is_cyc24 = eng in ("cyc24_solinas", "cyc24")
    is_sol384 = eng == "cyc384_solinas" or (eng == "cyc384" and b >= 1792)
    is_cyc120 = eng == "cyc120_solinas"
    is_cyc40 = eng == "cyc40_solinas"
    is_rev_ba3 = eng == "rev_ba3"
    is_rim = eng == "rim_both"
    is_l05 = eng == "pell_l05"
    step_idx = len(forbid_map) if forbid_map else 0

    s0_delta = compute_coherent_wave_delta(anchor_t, eng, prev_delta, wave_phase, forbid_map, b, anc_q, min_st)
    if eng == "proth" and anc_q and abs(int_err_now) >= 12:
        pr_trim = pfd_vco_trim(int_err_now, eng, u)
        if pr_trim != 0:
            s0_delta = snap_proth_groove(anchor_t + s0_delta + pr_trim, min_st, eng_ceil, False, forbid_map) - anchor_t
    s0_alt = reflect_corridor_delta(anchor_t, (-k3 if s0_delta > 0 else k3), eng, b)
    if anchor_t + s0_alt < min_st:
        s0_alt = abs(s0_alt)
    s0_lbl1 = f"shell1_coherent_wave({'+' if s0_delta > 0 else ''}{s0_delta})"
    s0_lbl2 = f"shell2_coherent_echo({'+' if s0_alt > 0 else ''}{s0_alt})"

    if is_l05 or is_rim or is_cyc24 or is_sol384 or is_cyc120 or is_cyc40 or is_rev_ba3:
        sm_sym = SILVER_MEAN_WORD[step_idx % len(SILVER_MEAN_WORD)]
        d_s = 658 if is_l05 else (1470 if is_rim else (1153 if is_sol384 else (1201 if is_cyc120 else (1394 if is_cyc40 else (1426 if is_rev_ba3 else 1455)))))
        d_l = 1582 if is_l05 else (3570 if is_rim else (2689 if is_sol384 else (2892 if is_cyc120 else (3374 if is_cyc40 else (3473 if is_rev_ba3 else 3504)))))
        sm_sign = -1 if anchor_t > (eng_ceil * 18) // 25 else (1 if anchor_t < (eng_ceil * 7) // 25 else (1 if (step_idx % 2 == 0) else -1))
        s0_delta = reflect_corridor_delta(anchor_t, sm_sign * (d_l if sm_sym == "L" else d_s), eng, b)
        if anchor_t + s0_delta < min_st or anchor_t + s0_delta >= eng_ceil:
            s0_delta = -s0_delta
        if forbid_map and (anchor_t + s0_delta) in forbid_map:
            s0_delta = reflect_corridor_delta(anchor_t, -s0_delta, eng, b)
        if anchor_t + s0_delta < min_st:
            s0_delta = abs(s0_delta)
        s0_alt = reflect_corridor_delta(anchor_t, (-sm_sign) * (d_s if sm_sym == "L" else d_l), eng, b)
        if anchor_t + s0_alt < min_st or anchor_t + s0_alt >= eng_ceil:
            s0_alt = -s0_alt
        if anchor_t + s0_alt < min_st:
            s0_alt = abs(s0_alt)
        if is_l05:
            s0_delta = snap_l05_groove14(anchor_t + s0_delta, min_st, eng_ceil, forbid_map) - anchor_t
            s0_alt = snap_l05_groove14(anchor_t + s0_alt, min_st, eng_ceil, forbid_map) - anchor_t
        s0_lbl1 = f"shell1_silver_{sm_sym}({'+' if s0_delta > 0 else ''}{s0_delta})"
        s0_lbl2 = f"shell2_silver_echo({'+' if s0_alt > 0 else ''}{s0_alt})"

    slot0 = [
        {
            "t": max(min_st, min(eng_ceil - 16, anchor_t + s0_delta)),
            "dir": -1 if s0_delta < 0 else 1,
            "centered": True,
            "mrs": sn_mrs,
            "seg": sn_win,
            "label": s0_lbl1,
        },
        {
            "t": max(min_st, min(eng_ceil - 16, anchor_t + s0_alt)),
            "dir": -1 if s0_alt < 0 else 1,
            "centered": True,
            "mrs": sh2_mrs,
            "seg": sn_win,
            "label": s0_lbl2,
        },
    ]

    kp_dir = -kp if (anchor_t + kp >= eng_ceil - 256) else kp
    kp_alt = -kp if kp_dir > 0 else (o64 if (anchor_t + o64 < eng_ceil - 64) else -o64)
    rim_kp_alt = -kp if kp_dir > 0 else (210 if (anchor_t + 210 < eng_ceil - 128) else -210)
    l05_kp_alt = -kp if kp_dir > 0 else (238 if (anchor_t + 238 < eng_ceil - 128) else -238)

    if is_rev_ba3:
        raw_cores = (
            [[-23, -46], [-31, -62], [-97, -194], [-113, -137], [-713, -823], [-2231, -4217]]
            if near_ceiling
            else [
                [-23, 23],
                [-31, 31],
                [-97, 97],
                [-113, 113],
                [-823, 823],
                [-2231 if anchor_t >= 2263 else 2231, -713],
            ]
        )
    elif is_cyc120:
        raw_cores = (
            [[-241, -482], [-601, -1202], [-1201, -723], [-1321, -1801], [-2521, -2161], [-3361, -4201]]
            if near_ceiling
            else [
                [-241, 241],
                [-601, 601],
                [-1201, 1201],
                [-1321, 1321],
                [-2521 if anchor_t >= 2553 else 2521, -1801],
                [-3361 if anchor_t >= 3393 else 3361, 1801],
            ]
        )
    elif is_cyc40:
        raw_cores = (
            [[-241, -41], [-281, -82], [-401, -164], [-521, -601], [-641, -820], [-3321, -4801]]
            if near_ceiling
            else [
                [-241, 241],
                [-281, 281],
                [-401, 401],
                [-521, 521],
                [-641, 641],
                [-3321 if anchor_t >= 3353 else 3321, -820],
            ]
        )
    elif is_sol384:
        raw_cores = (
            [[-769, -1538], [-1153, -2306], [-2689, -2307], [-3457, -3076], [-4993, -3845], [-6529, -4614]]
            if near_ceiling
            else [
                [-769, 769],
                [-1153, 1153],
                [-1538, 1538],
                [-2689, 2689],
                [-3457 if anchor_t >= 3489 else 3457, -2307],
                [-4993 if anchor_t >= 5025 else 4993, 2307],
            ]
        )
    elif is_cyc24:
        raw_cores = (
            [[-kp, -97], [-511, -73], [-970, -313], [-ps1, -337], [-241, -386], [-k3, -482]]
            if near_ceiling
            else [
                [kp_dir, 97],
                [-511, 511],
                [970 if (anchor_t + 970 < eng_ceil - 64) else -970, -970],
                [-ps1 if (anchor_t >= ps1 + min_st + 32) else ps1, -97],
                [-241, 241],
                [-k3 if s0_delta > 0 else k3, k3 if s0_delta > 0 else -k3],
            ]
        )
    elif is_l05:
        raw_cores = (
            [[-k3, -238], [-1190, -322], [-2254, -434], [-3948, -574], [-kp, -658], [-3906, -3332]]
            if near_ceiling
            else [
                [-k3, k3],
                [-1190, 1190],
                [2254, -2254],
                [-3948 if anchor_t >= 3980 else 3948, -238],
                [kp_dir, l05_kp_alt],
                [-322, 322],
            ]
        )
    elif is_rim:
        raw_cores = (
            [[-k3, -210], [-966, -420], [-2310, -714], [-2982, -630], [-kp, -1050], [-1890, -3990]]
            if near_ceiling
            else [
                [-k3, k3],
                [-966, 966],
                [2310, -2310],
                [-2982 if anchor_t >= 3014 else 2982, -210],
                [kp_dir, rim_kp_alt],
                [-714, 714],
            ]
        )
    else:
        raw_cores = (
            [[-k3, -o64], [-o512, -2 * o64], [-o1024, -o256], [-ps1, -k1], [-kp, -pm1], [-o256, -2 * k3]]
            if near_ceiling
            else [
                [-k3, k3],
                [-o512, o512],
                [o1024, -o1024],
                [
                    -ps1 if (anchor_t >= ps1 + min_st + 32) else ps1,
                    (-ps2 if (anchor_t >= ps2 + min_st + 32) else ps2) if eng == "proth" else -o64,
                ],
                [kp_dir, kp_alt],
                [-o256, -pm1 if (anchor_t + pm1 >= eng_ceil - 256) else pm1],
            ]
        )

    per_slot: List[List[Dict]] = [slot0]
    for c_idx, deltas in enumerate(raw_cores):
        s_list: List[Dict] = []
        for sh, raw_d in enumerate(deltas):
            hot_stride = (
                (-313 if anchor_t > (hot_anchor_t or 0) else 313)
                if is_cyc24
                else (
                    (-434 if anchor_t > (hot_anchor_t or 0) else 434)
                    if is_l05
                    else (
                        (-630 if anchor_t > (hot_anchor_t or 0) else 630)
                        if is_rim
                        else (
                            (-769 if anchor_t > (hot_anchor_t or 0) else 769)
                            if is_sol384
                            else (
                                (-601 if anchor_t > (hot_anchor_t or 0) else 601)
                                if is_cyc120
                                else (
                                    (-281 if anchor_t > (hot_anchor_t or 0) else 281)
                                    if is_cyc40
                                    else ((-823 if anchor_t > (hot_anchor_t or 0) else 823) if is_rev_ba3 else -k3)
                                )
                            )
                        )
                    )
                )
            )
            use_hot = (isinstance(hot_anchor_t, int) and hot_anchor_t != anchor_t and c_idx == 5 and sh == 1)
            base_t = hot_anchor_t if use_hot else anchor_t
            dlt = hot_stride if use_hot else raw_d
            cand_t = base_t + dlt
            direction = -1 if dlt < 0 else 1
            if cand_t < min_st:
                dlt = abs(dlt) if (is_cyc24 or is_rim or is_l05 or is_sol384 or is_cyc120 or is_cyc40 or is_rev_ba3) else (o256 * (sh + 1) + c_idx * (16 if is_c384 else (64 * u)))
                cand_t = base_t + dlt
                direction = 1
            if base_t <= eng_ceil + 512 and cand_t >= eng_ceil and base_t - abs(dlt) >= min_st:
                dlt = -abs(dlt)
                cand_t = base_t + dlt
                direction = -1
            if forbid_map and cand_t in forbid_map:
                mir_t = base_t - dlt
                if min_st <= mir_t < eng_ceil and mir_t not in forbid_map:
                    dlt = -dlt
                    cand_t = mir_t
                    direction = -1 if dlt < 0 else 1
                else:
                    cand_t = min(
                        eng_ceil - 16,
                        cand_t
                        + (
                            73
                            if is_cyc24
                            else (
                                238
                                if is_l05
                                else (210 if is_rim else (769 if is_sol384 else (241 if (is_cyc120 or is_cyc40) else (23 if is_rev_ba3 else o64))))
                            )
                        ),
                    )
                    dlt = cand_t - base_t
                    direction = -1 if dlt < 0 else 1
            if is_l05 and (cand_t % 7 != 0):
                cand_t = snap_l05_groove14(cand_t, min_st, eng_ceil, forbid_map)
                dlt = cand_t - base_t
                direction = -1 if dlt < 0 else 1
            lbl = (
                f"shell2_hot_pivot({dlt})"
                if use_hot
                else f"shell{sh + 1}_{'back(' if direction == -1 else 'fwd(+'}{dlt})"
            )
            s_list.append({
                "t": cand_t,
                "dir": direction,
                "centered": True,
                "mrs": sn_mrs if sh == 0 else sh2_mrs,
                "seg": sn_win,
                "label": lbl,
            })
        per_slot.append(s_list)

    add_third_shell = True
    if eng == "sec4d_5":
        spares = (
            [-83, -89, -101, -103, -127, -137, -1328, -1424, -1616, -1648, -2032, -2192, -7387, -8383]
            if near_ceiling
            else [1328, -1328, 1424, -1424, 1616, -1616, 1648, -1648, 2032, -2032, 7387, -7387, 8383, -8383, 83, -83, 89, -89, 101, -101, 103, -103]
        )
    elif eng == "sec4d_3":
        spares = (
            [-79, -83, -103, -109, -127, -131, -1264, -1328, -1648, -1744, -2032, -2096, -6557, -8137]
            if near_ceiling
            else [1264, -1264, 1328, -1328, 1648, -1648, 1744, -1744, 2032, -2032, 6557, -6557, 8137, -8137, 79, -79, 83, -83, 103, -103, 109, -109]
        )
    elif eng == "proth":
        spares = (
            [-k1, -ps2, -2 * k3, -2 * k1, -420, -630, -840, -1575, -3150, -4200, -5250, -6300]
            if near_ceiling
            else [k1, -k1, ps2, -ps2, 2 * k3, -2 * k3, 2 * k1, -2 * k1, 420, -420, 630, -630, 840, -840, 1575, -1575, 3150, -3150]
        )
    elif is_cyc24:
        spares = (
            [-73, -97, -313, -337, -386, -482, -409, -433, -194, -146, -1455, -2044, -2910, -4993, -3880, -5820]
            if near_ceiling
            else [-73, 73, -313, 313, -337, 337, -386, 386, -482, 482, -409, 409, -433, 433, -1455, 1455, -2044, 2044, -kp, ps1, -4993, 4993]
        )
    elif is_l05:
        spares = (
            [-238, -434, -574, -658, -994, -1022, -1932, -2142, -2380, -2758, -3332, -3864, -3906]
            if near_ceiling
            else [-238, 238, -434, 434, -574, 574, -658, 658, -994, 994, -1022, 1022, -1932, 1932, -2142, 2142, -2380, 2380, -2758, 2758, -3332, 3332, -3864, 3864, -3906, 3906]
        )
    elif is_rim:
        spares = (
            [-210, -420, -630, -1050, -1260, -1680, -1890, -2520, -2730, -3150, -3990, -5460, -6510]
            if near_ceiling
            else [-210, 210, -420, 420, -630, 630, -1050, 1050, -1260, 1260, -1680, 1680, -1890, 1890, -2520, 2520, -2730, 2730, -3150, 3150, -3990, 3990, -5460, 5460, -6510, 6510]
        )
    elif is_cyc120:
        spares = (
            [-241, -482, -601, -723, -964, -1201, -1202, -1321, -1801, -2161, -2281, -2521, -2892, -3001, -3121, -3361, -4201]
            if near_ceiling
            else [-241, 241, -482, 482, -601, 601, -723, 723, -1201, 1201, -1202, 1202, -1321, 1321, -1801, 1801, -2161, 2161, -2281, 2281, -2521, 2521, -2892, 2892, -3001, 3001, -3361, 3361, -4201, 4201]
        )
    elif is_cyc40:
        spares = (
            [-41, -82, -164, -241, -281, -401, -521, -601, -641, -761, -820, -881, -1201, -1394, -3321, -3374, -4801]
            if near_ceiling
            else [-41, 41, -82, 82, -241, 241, -281, 281, -401, 401, -521, 521, -601, 601, -641, 641, -761, 761, -820, 820, -881, 881, -1201, 1201, -1394, 1394, -3321, 3321, -3374, 3374, -4801, 4801]
        )
    elif is_sol384:
        spares = (
            [-769, -1153, -1538, -2306, -2307, -2689, -3076, -3457, -3845, -4614, -4993, -6529, -7297, -7681]
            if near_ceiling
            else [-769, 769, -1153, 1153, -1538, 1538, -2306, 2306, -2307, 2307, -2689, 2689, -3076, 3076, -3457, 3457, -3845, 3845, -4993, 4993, -6529, 6529, -7297, 7297, -7681, 7681]
        )
    elif is_rev_ba3:
        spares = (
            [-23, -31, -46, -62, -97, -113, -137, -151, -239, -241, -713, -823, -1426, -2231, -3473, -4217, -4271]
            if near_ceiling
            else [-23, 23, -31, 31, -97, 97, -113, 113, -137, 137, -151, 151, -239, 239, -241, 241, -713, 713, -823, 823, -1426, 1426, -2231, 2231, -3473, 3473, -4217, 4217]
        )
    else:
        spares = (
            [-k1, -2 * k3, -2 * k1, -3 * k1, -ps2, -3 * o256, -1536 * w, -2048 * w, -3 * k3, -4 * k1, -5 * k1]
            if near_ceiling
            else [k1, -k1, 2 * k3, -2 * k3, 2 * k1, -2 * k1, o64, -o64, ps2, -ps2, 3 * o256, -3 * o256, 1536 * w, -1536 * w, 2048 * w, -2048 * w, 3 * k3, -3 * k3, 3 * k1, -3 * k1]
        )

    pinch_deltas = compute_dna_duplex_pinches(eng, b, anchor_t, anc_q, min_st, eng_ceil, forbid_map, 5)
    if (is_cyc24 or is_rev_ba3 or is_l05) and pinch_deltas:
        p_d24 = pinch_deltas[0]
        p_t24 = anchor_t + p_d24
        slot0[1] = {
            "t": p_t24,
            "dir": -1 if p_d24 < 0 else 1,
            "centered": True,
            "mrs": sn_mrs,
            "seg": sn_win,
            "label": f"shell1_dna_pinch({'+' if p_d24 >= 0 else ''}{p_d24})",
        }
    spares = pinch_deltas + spares

    placed: List[int] = []
    sp_idx = 0

    def is_disj(t_val: int) -> bool:
        if t_val < min_st or t_val >= eng_ceil:
            return False
        if forbid_map and (t_val in forbid_map or (is_l05 and _is_l05_pocket_used(t_val, forbid_map))):
            return False
        for pt in placed:
            if abs(pt - t_val) < sn_win:
                return False
        return True

    def next_disj() -> Optional[Tuple[int, int]]:
        nonlocal sp_idx
        while sp_idx < len(spares):
            sd = spares[sp_idx]
            sp_idx += 1
            t_fwd = snap_l05_groove14(anchor_t + sd, min_st, eng_ceil, forbid_map) if is_l05 else (anchor_t + sd)
            if is_disj(t_fwd):
                return t_fwd, t_fwd - anchor_t
            t_rev = snap_l05_groove14(anchor_t - sd, min_st, eng_ceil, forbid_map) if is_l05 else (anchor_t - sd)
            if is_disj(t_rev):
                return t_rev, t_rev - anchor_t
        step_m = max(sn_win, 128 * u)
        for m in range(1, 64):
            dp = m * step_m
            t_p1 = snap_l05_groove14(anchor_t + dp, min_st, eng_ceil, forbid_map) if is_l05 else (anchor_t + dp)
            if is_disj(t_p1):
                return t_p1, t_p1 - anchor_t
            t_p2 = snap_l05_groove14(anchor_t - dp, min_st, eng_ceil, forbid_map) if is_l05 else (anchor_t - dp)
            if is_disj(t_p2):
                return t_p2, t_p2 - anchor_t
        return None

    for sh_d in range(2):
        for sl_d in range(len(per_slot)):
            if sh_d >= len(per_slot[sl_d]):
                continue
            sn_obj = per_slot[sl_d][sh_d]
            if is_disj(sn_obj["t"]):
                placed.append(sn_obj["t"])
            else:
                rep = next_disj()
                if rep:
                    rt, rd = rep
                    sn_obj["t"] = rt
                    sn_obj["dir"] = -1 if rd < 0 else 1
                    sn_obj["label"] = f"shell{sh_d + 1}_{'back(' if rd < 0 else 'fwd(+'}{rd})"
                    placed.append(rt)

    if add_third_shell:
        for sl3 in range(len(per_slot)):
            if sl3 == 0 and (is_l05 or is_rim or is_cyc24 or is_sol384 or is_cyc120 or is_cyc40):
                jt = silver_low_disc_t(eng, b, step_idx + 1)
                if is_disj(jt):
                    jd = jt - anchor_t
                    per_slot[0].append({
                        "t": jt,
                        "dir": -1 if jd < 0 else 1,
                        "centered": True,
                        "mrs": sh3_mrs,
                        "seg": sn_win,
                        "label": f"shell2_silver_gap({'+' if jd >= 0 else ''}{jd})",
                    })
                    placed.append(jt)
                    continue
            g3 = next_disj()
            if g3:
                gt, gd = g3
                per_slot[sl3].append({
                    "t": gt,
                    "dir": -1 if gd < 0 else 1,
                    "centered": True,
                    "mrs": sh3_mrs,
                    "seg": sn_win,
                    "label": f"shell2_g3({'+' if gd >= 0 else ''}{gd})",
                })
                placed.append(gt)

    add_fourth_comb = add_third_shell and (slips_now >= 1 or bias_trim_now or b >= 1024)
    if add_fourth_comb:
        for sl4 in range(len(per_slot)):
            g4 = next_disj()
            if g4:
                gt4, gd4 = g4
                per_slot[sl4].append({
                    "t": gt4,
                    "dir": -1 if gd4 < 0 else 1,
                    "centered": True,
                    "mrs": sh4_mrs,
                    "seg": sn_win,
                    "label": f"shell2_comb4({'+' if gd4 >= 0 else ''}{gd4})",
                })
                placed.append(gt4)

    return per_slot


def extract_cyclotomic_7ring_octet(y: int, phi: int) -> Dict[str, Tuple[int, int, int]]:
    """
    Discovery 58A: Simultaneous O(1) norms & modular roots across all 7 quadratic
    subfields of Q(zeta_24) for any p = Phi_{24*2^m}(Y) = Y^8 - Y^4 + 1.
    Returns dict[ring_name] = (a, b, root_mod_p).
    """
    y2 = y * y
    y3 = y2 * y
    y4 = y2 * y2
    y5 = y4 * y
    y6 = y4 * y2
    y7 = y6 * y
    return {
        "Z[sqrt(2)]":  (y4 + y2 + 1,     y3 + y, (y3 + y - y5) % phi),
        "Z[sqrt(-2)]": (y4 - y2 + 1,     y3 - y, (y5 + y3 - y) % phi),
        "Z[i]":        (y4 - 1,          y2,     y6 % phi),
        "Z[sqrt(3)]":  (y4 + 1,          y2,     (2 * y2 - y6) % phi),
        "Z[sqrt(-3)]": (2 * y4 - 1,      1,      (2 * y4 - 1) % phi),
        "Z[sqrt(6)]":  (y4 + 3 * y2 + 1, y3 + y, (y5 + y3 + y - 2 * y7) % phi),
        "Z[sqrt(-6)]": (y4 - 3 * y2 + 1, y3 - y, (2 * y7 + y5 - y3 + y) % phi),
    }


def _syracuse_l02_counts(a: int, b: int) -> Tuple[int, int]:
    """Returns (p0_count, d_snap_odd_count) along the exact Rosetta L02 walk to (0,0)."""
    p0 = 0
    odd = 0
    ca, cb = int(a), int(b)
    while ca != 0 or cb != 0:
        if (ca & 1) == 0:
            if ca == 0:
                m0 = _ctz(cb)
                p0 += 1 + (m0 << 1)
                ca, cb = cb >> m0, 0
            elif cb == 0:
                m1 = _ctz(ca)
                p0 += m1 << 1
                ca >>= m1
            else:
                m2 = min(_ctz(ca), _ctz(cb))
                p0 += m2 << 1
                ca >>= m2
                cb >>= m2
                if (ca & 1) == 0:
                    p0 += 1
                    ca, cb = cb, ca >> 1
        else:
            s = 1 - 2 * int((ca < 0) ^ (cb <= 0))
            ca, cb = s * cb - (ca >> 1), (s * ca - cb + 1) >> 1
            odd += 1
    return p0, odd


def extract_phi120_15ring_pentadecet(y: int, phi: int) -> Dict[int, int]:
    """
    Discovery 62B (Rosetta S26): Simultaneous O(1) modular square roots across ALL 15
    quadratic subfields of Q(zeta_120) for p = Phi_120(Y).
    Returns dict[d] = root_mod_p satisfying root^2 === d (mod phi).
    """
    rt_i = pow(y, 30, phi)
    rt_2 = (pow(y, 15, phi) + pow(y, 5, phi) - pow(y, 25, phi)) % phi
    rt_3 = (2 * pow(y, 10, phi) - rt_i) % phi
    rt_5 = (1 + 2 * pow(y, 24, phi) - 2 * pow(y, 36, phi)) % phi
    rt_m2 = (rt_i * rt_2) % phi
    rt_m3 = (rt_i * rt_3) % phi
    rt_m5 = (rt_i * rt_5) % phi
    rt_6 = (rt_2 * rt_3) % phi
    rt_m6 = (rt_i * rt_6) % phi
    rt_10 = (rt_2 * rt_5) % phi
    rt_m10 = (rt_i * rt_10) % phi
    rt_15 = (rt_3 * rt_5) % phi
    rt_m15 = (rt_i * rt_15) % phi
    rt_30 = (rt_6 * rt_5) % phi
    rt_m30 = (rt_i * rt_30) % phi
    return {
        -1: rt_i, 2: rt_2, -2: rt_m2, 3: rt_3, -3: rt_m3,
        5: rt_5, -5: rt_m5, 6: rt_6, -6: rt_m6, 10: rt_10, -10: rt_m10,
        15: rt_15, -15: rt_m15, 30: rt_30, -30: rt_m30,
    }


# Pure Zero-Float Z[sqrt(2)] Norm-Sign Comparator & Dual-Register 8-Tick (*0..*7) S20 Damper:
#   Inertia (-2, 2) + Pilot (3, -2)% == (1, 0) EXACT in Z[sqrt(2)]!
#   Thresholds in 20x S20 basis: (-1, 1) -> (-20, 20), (-4, 3) -> (-80, 60), (3, -2)% -> (60, -40)
_CHIRAL_AMP_20 = {
    24: -20, 23: -15, 21: -11, 22: -8,
    13: -4, 43: -4, 14: 0, 11: 0, 41: 0, 44: 0, 12: 4, 42: 4,
    32: 8, 31: 11, 33: 15, 34: 20,
}


def _cmp_z2(a: int, b: int, c: int, d: int) -> int:
    da = a - c
    db = b - d
    if da == 0 and db == 0:
        return 0
    if da >= 0 and db >= 0:
        return 1
    if da <= 0 and db <= 0:
        return -1
    norm = da * da - 2 * db * db
    if norm == 0:
        return 0
    return (1 if norm > 0 else -1) if da > 0 else (1 if norm < 0 else -1)


def _sat_at_least_gear_up(used: int, cap: int) -> bool:
    if used >= cap:
        return True
    d = 6 * cap - used
    return (32 * cap * cap) >= (d * d)


def _dc_z2_to_centi(dc_a: int, dc_b: int) -> int:
    if dc_a == 0 and dc_b == 0:
        return 0
    sa = 10 * dc_a
    sb = 10 * dc_b
    lo, hi = -100, 100
    while lo < hi:
        mid = (lo + hi + 1) >> 1
        if _cmp_z2(sa, sb, 2 * mid - 1, 0) >= 0:
            lo = mid
        else:
            hi = mid - 1
    return lo


def _trunc_div(num: int, den: int) -> int:
    return -((-num) // den) if num < 0 else (num // den)


def _rim_rail_sign(r: Dict) -> int:
    ph = str(r.get("phase", "") or "")
    if ph.startswith("Rosetta_L05_"):
        return 1 if ")+_" in ph else (-1 if ")-_" in ph else 0)
    if "_180deg_Rev" in ph:
        return -1
    if "_0deg_Fwd" in ph:
        return 1
    return 1 if ph.startswith("15:8_Rim_mersenne") else (-1 if ph.startswith("15:8_Rim_fermat") else 0)


def _compute_quadrature_state(rungs_arr: List[Dict]) -> Dict:
    if not rungs_arr:
        return {"targetSign": 1, "chiralVel": 1, "lastSign": 0, "zeroStreak": 0, "dc4Int": 0, "dcZ2": (0, 0)}
    dc_a, dc_b = 0, 0
    for r in rungs_arr[-8:]:
        sub = int(r.get("primeSubId", 12) or 12)
        tp = int(r.get("primeTypeId", 1) or 1)
        amp20 = _CHIRAL_AMP_20.get(sub, -13 if tp == 2 else (13 if tp == 3 else 0))
        if amp20 == 0:
            rs = _rim_rail_sign(r)
            if rs:
                amp20 = rs * 3
        # (-2, 2) * (dc_a, dc_b) + (3, -2) * (amp20, 0)
        dc_a, dc_b = (-2 * dc_a + 4 * dc_b + 3 * amp20), (2 * dc_a - 2 * dc_b - 2 * amp20)
    dc_i = _dc_z2_to_centi(dc_a, dc_b) * 10
    dc_pair = (dc_a, dc_b)
    last_tp = int(rungs_arr[-1].get("primeTypeId", 1) or 1)
    last_sign = -1 if last_tp == 2 else (1 if last_tp == 3 else 0)
    last_peak = -1
    for r in reversed(rungs_arr):
        tpi = int(r.get("primeTypeId", 1) or 1)
        if tpi == 2:
            last_peak = -1
            break
        if tpi == 3:
            last_peak = 1
            break
    chiral_vel = -last_peak
    z_streak = 0
    if last_sign == 0:
        for r in reversed(rungs_arr):
            tpz = int(r.get("primeTypeId", 1) or 1)
            if tpz in (1, 4):
                z_streak += 1
            else:
                break
    if _cmp_z2(dc_a, dc_b, 80, -60) <= 0:
        return {"targetSign": 1, "chiralVel": 1, "lastSign": last_sign, "zeroStreak": z_streak, "dc4Int": dc_i, "dcZ2": dc_pair}
    if _cmp_z2(dc_a, dc_b, -80, 60) >= 0:
        return {"targetSign": -1, "chiralVel": -1, "lastSign": last_sign, "zeroStreak": z_streak, "dc4Int": dc_i, "dcZ2": dc_pair}
    if last_sign == 0:
        return {"targetSign": chiral_vel, "chiralVel": chiral_vel, "lastSign": 0, "zeroStreak": z_streak, "dc4Int": dc_i, "dcZ2": dc_pair}
    p_streak = 0
    for r in reversed(rungs_arr):
        tpp = int(r.get("primeTypeId", 1) or 1)
        sgp = -1 if tpp == 2 else (1 if tpp == 3 else 0)
        if sgp == last_sign:
            p_streak += 1
        else:
            break
    hit_pilot = (_cmp_z2(dc_a, dc_b, 60, -40) >= 0) if last_sign > 0 else (_cmp_z2(dc_a, dc_b, -60, 40) <= 0)
    next_target = (-last_sign) if (p_streak >= 2 or hit_pilot) else 0
    return {"targetSign": next_target, "chiralVel": -last_sign, "lastSign": last_sign, "zeroStreak": 0, "dc4Int": dc_i, "dcZ2": dc_pair}


def _res_quad_cost(r_obj: Dict, aq: Dict[str, int]) -> int:
    tp = int(r_obj.get("primeTypeId", 1) or 1)
    sub = int(r_obj.get("primeSubId", tp * 10 + 1) or (tp * 10 + 1))
    sg = -1 if tp == 2 else (1 if tp == 3 else 0)
    t_sg = int(aq.get("targetSign", 0))
    l_sg = int(aq.get("lastSign", 0))
    z_st = int(aq.get("zeroStreak", 0))
    c_vel = int(aq.get("chiralVel", 1))
    if t_sg in (1, -1):
        if sg == t_sg:
            base_m = 0
        elif z_st >= 2:
            base_m = 10 if sg == -t_sg else 20
        else:
            base_m = 10 if sg == 0 else 20
    else:
        base_m = 0 if sg == 0 else (10 if sg == -l_sg else 22)
    if sg == 0:
        if sub in (11, 14, 41, 44):
            base_m += 0
        elif (c_vel == 1 and sub in (12, 42)) or (c_vel == -1 and sub in (13, 43)):
            base_m += 1
        else:
            base_m += 3
    return base_m


def run_verify() -> int:
    print("=== DQF v12.46 HEADLESS ROSETTA v6.2 INVARIANT AUDIT (LAYERS 0..4) ===")
    # 1. Rosetta L02 / L04 / L11 / S09 Checks
    # L04: Phi_24(x_8) with x_8 = 256 -> (x^4+x^2+1, x^3+x) ~ x^8-x^4+1 and free sqrt(2)
    x8 = 256
    phi24 = x8**8 - x8**4 + 1
    a4, b4 = x8**4 + x8**2 + 1, x8**3 + x8
    assert a4 * a4 - 2 * b4 * b4 == phi24, "L04 norm identity failed"
    s_rt2 = (x8**3 + x8 - x8**5) % phi24
    assert (s_rt2 * s_rt2) % phi24 == 2, "L04 free sqrt(2) identity failed"
    print("  [PASS] Rosetta L04 Phi_24 norm & free sqrt(2) identity")

    # L11: Cast sum 1*(17,12) + 1*(24,17) + 2*(3,-2) == (47,25) ~ 7*137 == 959
    ca, cb = 17 + 24 + 6, 12 + 17 - 4
    assert (ca, cb) == (47, 25) and ca * ca - 2 * cb * cb == 959, "L11 cast identity failed"
    print("  [PASS] Rosetta L11 1:1:2 cast sum -> (47,25) ~ 959 = 7*137")

    # D58A: Complete 7-Ring Cyclotomic Octet for Phi_24(256)
    oct7 = extract_cyclotomic_7ring_octet(x8, phi24)
    for rname, d_val, scale in (
        ("Z[sqrt(2)]", 2, 1), ("Z[sqrt(-2)]", -2, 1), ("Z[i]", -1, 1),
        ("Z[sqrt(3)]", 3, 1), ("Z[sqrt(-3)]", -3, 4), ("Z[sqrt(6)]", 6, 1), ("Z[sqrt(-6)]", -6, 1),
    ):
        ra, rb, rt = oct7[rname]
        assert ra * ra - d_val * rb * rb == scale * phi24, f"D58A norm failed for {rname}"
        assert (rt * rt) % phi24 == d_val % phi24, f"D58A root failed for {rname}"
    print("  [PASS] Discovery 58A 7-Ring Cyclotomic Octet (all 7 norms & O(1) roots exact)")

    # D58B (S10): Constant D_snap == 9 & CRC_v2 == 8a - 16 superhighway for Phi_24(2^a)
    for a_s10 in (3, 4, 8, 16, 32):
        y_s10 = 1 << a_s10
        p0_s10, d_s10 = _syracuse_l02_counts(y_s10**4 + y_s10**2 + 1, y_s10**3 + y_s10)
        assert p0_s10 == 8 * a_s10 - 16 and d_s10 == 9, f"S10 failed at a={a_s10}"
    print("  [PASS] Discovery 58B Rosetta S10 Superhighway (D_snap==9, CRC_v2==8a-16)")

    # 2. Barrett-Solinas Trinomial Reducer vs C/GMP modpow
    a_exp = 32
    k_val = 515
    c_big = k_val**4
    c2_big = c_big * c_big
    s_half, s_full = 4 * a_exp, 8 * a_exp
    p_sol = (c2_big << s_full) - (c_big << s_half) + 1
    for base in (2, 5, 7):
        exp = (p_sol - 1) // 2
        r_ref = solinas_trinomial_pow_ref(base, exp, p_sol, s_half, s_full, c_big, c2_big)
        r_pow = modpow(base, exp, p_sol)
        assert r_ref == r_pow, f"Solinas trinomial reducer mismatch for base={base}"
    print("  [PASS] Layer-0 Barrett-Solinas trinomial reducer matches exact modpow")

    # 3. sqrt_mod_p_2 inert & split audit
    assert sqrt_mod_p_2(3) == 0 and sqrt_mod_p_2(5) == 0 and sqrt_mod_p_2(11) == 0 and sqrt_mod_p_2(13) == 0
    for p_sp in (7, 17, 23, 31, 41, 47, 71, 73, 97):
        rt = sqrt_mod_p_2(p_sp)
        assert (rt * rt) % p_sp == 2, f"sqrt_mod_p_2 failed for p={p_sp}"
    print("  [PASS] Layer-1 sqrt_mod_p_2 exact across split & inert primes")

    # 4. Live Engine Solve + Stateless Wire Decode + 100% 1-Bit Self-Healing Audit (incl. 0x36 Phi_40, 0x37 Phi_120, 0x08 4D, L04 Proth sqrt(2))
    for eng, b_tgt, st0 in (
        ("cyc120_solinas", 1024, 128),
        ("cyc40_solinas", 512, 128),
        ("rev_ba3", 384, 128),
        ("cyc24_solinas", 384, 128),
        ("proth", 384, 111),
        ("rim_both", 256, 129),
        ("pell_l05", 256, 129),
        ("sec4d_5", 384, 128),
    ):
        res = probe_engine(eng, b_tgt, st0)
        assert res["hit"], f"{eng} failed to find prime"
        raw = bytes.fromhex(res["wireHex"])
        dec = decode_siso_wire(raw)
        assert str(dec["prime"]) == res["primeStr"], f"{eng} wire decode mismatch"
        assert certify_sl2_bpsw(dec["prime"], False), f"{eng} BPSW audit failed"
        if eng == "proth":
            assert res["freeSqrt2Str"] is not None and (int(res["freeSqrt2Str"]) ** 2) % dec["prime"] == 2, "L04_EXT_PROTH_Z2 failed"
        if eng == "cyc120_solinas":
            y_p120 = int(res["kVal"]) << raw[3]
            pent = extract_phi120_15ring_pentadecet(y_p120, dec["prime"])
            for d_sub, rt_sub in pent.items():
                assert (rt_sub * rt_sub) % dec["prime"] == (d_sub % dec["prime"]), f"Pentadecet root {d_sub} failed"
        # Flip every single bit of the wire and verify 1-bit Chiral16 + prime self-healing
        healed_ok = 0
        total_bits = len(raw) * 8
        for b_i in range(len(raw)):
            for bit in range(8):
                cor = bytearray(raw)
                cor[b_i] ^= 1 << bit
                h_bytes, _, fb, fbit = heal_siso_wire(bytes(cor))
                assert h_bytes == raw and fb == b_i and fbit == bit
                healed_ok += 1
        print(
            f"  [PASS] {eng:14s} | {res['bits']}b t={res['tStep']} | MR={res['mrCalls']} "
            f"| wire=0x{res['wireHex']} ({res['wireBits']}b) | 1-bit heal {healed_ok}/{total_bits}"
        )

    # 5. v12.32 Zero-Collision Multi-Shell Comb-Aperture Sniper Audit (21 seated @ <1024b, 28 CombShell4 @ >=1024b / L12 4-Band)
    for eng, b_tgt, anc_t, aq_test, expected_pockets in (
        ("cyc24_solinas", 512, 4200, None, 21),
        ("cyc120_solinas", 1024, 4200, None, 28),
        ("cyc120_solinas", 2048, 4200, None, 28),
        ("cyc40_solinas", 1024, 4200, None, 28),
        ("cyc24_solinas", 1024, 4200, None, 28),
        ("rim_both", 1024, 4201, None, 28),
        ("pell_l05", 1024, 4201, None, 28),
        ("pell_l05", 1024, 4201, {"dc4Int": -260}, 28),
        ("proth", 1024, 4206, {"slips": 1}, 28),
        ("sec4d_5", 1024, 4200, None, 28),
        ("cyc384_solinas", 2560, 4200, None, 28),
        ("cyc384_solinas", 2048, 4200, None, 28),
        ("cyc384_solinas", 1024, 4200, None, 28),
    ):
        slots = build_multi_shell_snipers_for_engine(eng, b_tgt, 0, anc_t, 0, wire_floor_for_engine(eng, b_tgt), anc_q=aq_test)
        flat = [sn for sl in slots for sn in sl]
        sn_win = flat[0]["seg"]
        assert len(flat) == expected_pockets, f"{eng}@{b_tgt} expected {expected_pockets} pockets, got {len(flat)}"
        overlaps = 0
        for i in range(len(flat)):
            for j in range(i + 1, len(flat)):
                if abs(flat[i]["t"] - flat[j]["t"]) < sn_win:
                    overlaps += 1
        assert overlaps == 0, f"{eng}@{b_tgt} had {overlaps} pocket overlaps!"
    print("  [PASS] v12.20 Comb-Aperture Multi-Shell Sniper Scheduler (0 overlaps across 21- & 28-tooth combs)")

    print("ALL LAYER 0..2 ROSETTA & WIRE INVARIANTS PASSED.")
    return 0


def run_ab(eng: str, bits: int, anchors: int, seed: int) -> int:
    rng = random.Random(seed)
    flr = wire_floor_for_engine(eng)
    print(f"=== LAYER-3 ISOLATED A/B TEST: eng={eng} bits={bits} anchors={anchors} ===")
    moat_mrs: List[int] = []
    prox_mrs: List[int] = []
    for idx in range(anchors):
        t_anc = rng.randint(flr, 12000)
        if eng == "proth":
            t_anc = _align_proth_groove(t_anc)
        elif eng == "rim_both":
            t_anc |= 1
        r_m = probe_engine(eng, bits, t_anc, centered=True, pure_prox=False)
        r_p = probe_engine(eng, bits, t_anc, centered=True, pure_prox=True)
        if r_m.get("hit") and r_p.get("hit"):
            moat_mrs.append(r_m["mrCalls"])
            prox_mrs.append(r_p["mrCalls"])
            print(
                f"  Anchor {idx+1:2d} (t0={t_anc:5d}): Moat MR={r_m['mrCalls']:3d} ({r_m['primeType']:8s}) "
                f"vs Prox MR={r_p['mrCalls']:3d} ({r_p['primeType']:8s})"
            )
    if moat_mrs and prox_mrs:
        m_avg = sum(moat_mrs) / len(moat_mrs)
        p_avg = sum(prox_mrs) / len(prox_mrs)
        delta_pct = ((sum(moat_mrs) - sum(prox_mrs)) * 100) // max(1, sum(prox_mrs))
        print(f"SUMMARY: Moat-Shoreline mean MR={m_avg:.2f} vs Pure-Prox mean MR={p_avg:.2f} ({delta_pct:+.1f}%)")
    return 0


def run_climb(eng: str, bits: int, rungs: int, vault_out: Optional[str], csv_out: Optional[str], use_snipers: bool = True) -> int:
    cycle = ["pell_l05", "cyc24_solinas", "cyc40_solinas", "rev_ba3", "proth", "sec4d_5"]
    visited: Dict[str, set] = {}
    anchors: Dict[str, Tuple[int, int, int, int, int]] = {}
    eng_rungs: Dict[str, List[Dict]] = {}
    vault: List[Dict] = []
    shell_hits = 0
    max_slip = 0
    cur_slip = 0

    strand_l_map: Dict[str, int] = {}
    strand_r_map: Dict[str, int] = {}
    strand_l_hist_map: Dict[str, List[int]] = {}
    strand_r_hist_map: Dict[str, List[int]] = {}
    strand_min_hist_map: Dict[str, List[int]] = {}
    strand_pls_hist_map: Dict[str, List[int]] = {}
    hot_anchor_map: Dict[str, int] = {}
    wc_comp = {12: 13, 13: 12, 42: 43, 43: 42, 21: 31, 31: 21, 22: 32, 32: 22, 23: 33, 33: 23, 24: 34, 34: 24, 11: 11, 14: 14, 41: 41, 44: 44}

    def _push_hist4(hmap: Dict[str, List[int]], key: str, val: int) -> None:
        arr = hmap.setdefault(key, [])
        if val in arr:
            arr.remove(val)
        arr.insert(0, val)
        if len(arr) > 4:
            del arr[4:]

    def _vis_pair_key(eng_k: str, r_obj: Dict) -> int:
        if eng_k == "pell_l05" and isinstance(r_obj.get("railIdx"), int) and int(r_obj["railIdx"]) >= 0:
            return (int(r_obj["tStep"]) << 4) | (int(r_obj["railIdx"]) & 15)
        return int(r_obj["tStep"])

    def _push_hot_sibs(eng_k: str, vis_pair_s: set, hot_list: List[Dict], sib_list: List[Dict]) -> None:
        for sb in sib_list:
            pk = _vis_pair_key(eng_k, sb)
            if pk not in vis_pair_s and all(_vis_pair_key(eng_k, h) != pk for h in hot_list):
                hot_list.append(sb)
                if len(hot_list) > 32:
                    hot_list.pop(0)

    print(f"=== LAYER-4 DETERMINISTIC v12.46 QUADRATURE LADDER CLIMB: eng={eng} bits={bits} rungs={rungs} snipers={use_snipers} ===")
    for rung in range(1, rungs + 1):
        cur_eng = cycle[(rung - 1) % len(cycle)] if eng == "auto_cycle" else eng
        eff_bits = max(4096, bits) if cur_eng == "cyc384_solinas" else bits
        vis = visited.setdefault(cur_eng, set())
        vis_pairs = visited.setdefault(cur_eng + ":pairs", set())
        e_hist = eng_rungs.setdefault(cur_eng, [])
        flr = wire_floor_for_engine(cur_eng, eff_bits)
        ceil_eng = wire_ceiling_for_engine(cur_eng, eff_bits)
        u_step = 2 if cur_eng in ("rim_both", "pell_l05") else 1
        res = None
        stage = "seed"
        total_mrs = 0
        if cur_eng not in anchors:
            t_start = 7735 if cur_eng == "pell_l05" else flr
            prev_d, w_ph, slips, int_err = 0, 0, 0, 0
            if use_snipers and cur_eng == "pell_l05":
                seed_aq = {"strandL": t_start, "strandR": t_start, "strandLHist": [t_start], "strandRHist": [t_start], "recentPrimes": [t_start]}
                s_slots = build_multi_shell_snipers_for_engine(cur_eng, eff_bits, 0, t_start, 14, flr, t_start, 0, 0, seed_aq, vis)
                s_hits: List[Tuple[int, int, Dict]] = []
                for sl_i, sl_s in enumerate(s_slots):
                    s_bud = sum(int(x.get("mrs", 1)) for x in sl_s)
                    u_mr = 0
                    for sn_s in sl_s:
                        r_m = min(int(sn_s["mrs"]), max(0, s_bud - u_mr))
                        if r_m <= 0:
                            break
                        rs0 = probe_engine(cur_eng, eff_bits, sn_s["t"], max_mr=r_m, centered=True, pure_prox=False, forbid=vis, seg_win=sn_s.get("seg"))
                        u_mr += rs0.get("mrCalls", 0)
                        total_mrs += rs0.get("mrCalls", 0)
                        if rs0.get("hit"):
                            rs0["mrCalls"] = u_mr
                            s_hits.append((u_mr, sl_i, rs0))
                            break
                if s_hits:
                    s_hits.sort(key=lambda it: (it[0], it[1]))
                    res = s_hits[0][2]
                    hot_q0 = visited.setdefault(cur_eng + ":hot", [])  # type: ignore[assignment]
                    seed_sibs: List[Dict] = list(res.get("wobbleSiblings") or [])
                    for _, _, sib0 in s_hits[1:]:
                        seed_sibs.append(sib0)
                        seed_sibs.extend(sib0.get("wobbleSiblings") or [])
                    _push_hot_sibs(cur_eng, vis_pairs, hot_q0, seed_sibs)  # type: ignore[arg-type]
            if not (res and res.get("hit")):
                r_fb0 = probe_engine(cur_eng, eff_bits, t_start, centered=False, pure_prox=False, forbid=vis)
                total_mrs += r_fb0.get("mrCalls", 0)
                res = r_fb0
            if res and res.get("hit"):
                hot_anchor_map[cur_eng] = res["tStep"]
                tp0 = int(res.get("primeTypeId", 1) or 1)
                if tp0 == 2:
                    strand_l_map[cur_eng] = res["tStep"]
                elif tp0 == 3:
                    strand_r_map[cur_eng] = res["tStep"]
                if tp0 in (2, 1):
                    _push_hist4(strand_l_hist_map, cur_eng, res["tStep"])
                elif tp0 in (3, 4):
                    _push_hist4(strand_r_hist_map, cur_eng, res["tStep"])
                r0_idx = int(res.get("railIdx", -1))
                if r0_idx >= 0:
                    _push_hist4(strand_min_hist_map if (r0_idx & 1) == 0 else strand_pls_hist_map, cur_eng, res["tStep"])
        else:
            t_prev, prev_d, w_ph, slips, int_err = anchors[cur_eng]
            hot_t_cur = hot_anchor_map.get(cur_eng, t_prev)
            q_st = _compute_quadrature_state(e_hist)
            anc_sub_now = int(e_hist[-1].get("primeSubId", 12)) if e_hist else 12
            want_wc_sub = wc_comp.get(anc_sub_now, 0)
            aq_now = {
                "strandL": strand_l_map.get(cur_eng),
                "strandR": strand_r_map.get(cur_eng),
                "strandLHist": list(strand_l_hist_map.get(cur_eng, [])),
                "strandRHist": list(strand_r_hist_map.get(cur_eng, [])),
                "strandMinusHist": list(strand_min_hist_map.get(cur_eng, [])),
                "strandPlusHist": list(strand_pls_hist_map.get(cur_eng, [])),
                "recentPrimes": [int(x["tStep"]) for x in e_hist[-8:]],
                "slips": slips,
                "dcZ2": q_st["dcZ2"],
                "dc4Int": q_st["dc4Int"],
                "intErr": int_err,
                "rimRailSign": _rim_rail_sign(e_hist[-1]) if e_hist else 0,
                "l05RailIdx": int(e_hist[-1].get("railIdx", -1)) if e_hist else -1,
                "targetSign": q_st["targetSign"],
                "chiralVel": q_st["chiralVel"],
                "lastSign": q_st["lastSign"],
                "zeroStreak": q_st["zeroStreak"],
                "anchorSubId": anc_sub_now,
            }
            if use_snipers and cur_eng == "pell_l05":
                hot_pre = [h for h in visited.get(cur_eng + ":hot", []) if _vis_pair_key(cur_eng, h) not in vis_pairs]  # type: ignore[union-attr]
                visited[cur_eng + ":hot"] = hot_pre  # type: ignore[assignment]
                if len(hot_pre) >= 6:
                    best_w = min(range(len(hot_pre)), key=lambda i: (_res_quad_cost(hot_pre[i], aq_now), abs(hot_pre[i]["tStep"] - t_prev)))
                    hc_w = hot_pre.pop(best_w)
                    res = dict(hc_w)
                    res["mrCalls"] = 1
                    total_mrs = 1
                    hd_w = res["tStep"] - t_prev
                    stage = "shell2_wobble_reserve(+0)" if hd_w == 0 else f"shell2_hot_reserve({'+' if hd_w >= 0 else ''}{hd_w})"
                    shell_hits += 1
            if use_snipers and res is None:
                slots = build_multi_shell_snipers_for_engine(
                    cur_eng, eff_bits, 0, t_prev, 0, flr, hot_t_cur, prev_d, w_ph, aq_now, vis
                )
                sn_hits: List[Tuple[int, int, Dict, str]] = []
                for sl_idx, sl in enumerate(slots):
                    slot_budget = sum(int(x.get("mrs", 1)) for x in sl)
                    used_mr = 0
                    for sn in sl:
                        rem_mr = min(int(sn["mrs"]), max(0, slot_budget - used_mr))
                        if rem_mr <= 0:
                            break
                        r_sn = probe_engine(cur_eng, eff_bits, sn["t"], max_mr=rem_mr, centered=True, pure_prox=False, forbid=vis, seg_win=sn.get("seg"), anc_q=aq_now)
                        used_mr += r_sn.get("mrCalls", 0)
                        total_mrs += r_sn.get("mrCalls", 0)
                        if r_sn.get("hit"):
                            r_sn["mrCalls"] = used_mr
                            sn_hits.append((used_mr, sl_idx, r_sn, sn["label"]))
                            break
                if sn_hits:
                    sn_hits.sort(
                        key=lambda item: (
                            0 if item[0] <= 2 else (item[0] - 1),
                            _res_quad_cost(item[2], aq_now),
                            item[0],
                            0 if int(item[2].get("primeSubId", 0) or 0) == want_wc_sub else 1,
                            item[1],
                        )
                    )
                    _, _, res, stage = sn_hits[0]
                    shell_hits += 1
                    hot_q = visited.setdefault(cur_eng + ":hot", [])  # type: ignore[assignment]
                    all_sibs: List[Dict] = list(res.get("wobbleSiblings") or []) if cur_eng == "pell_l05" else []
                    for _, _, sib_r, _ in sn_hits[1:]:
                        all_sibs.append(sib_r)
                        if cur_eng == "pell_l05":
                            all_sibs.extend(sib_r.get("wobbleSiblings") or [])
                    _push_hot_sibs(cur_eng, vis_pairs, hot_q, all_sibs)  # type: ignore[arg-type]
                else:
                    hot_q = [h for h in visited.get(cur_eng + ":hot", []) if _vis_pair_key(cur_eng, h) not in vis_pairs and (cur_eng == "pell_l05" or h["tStep"] not in vis)]  # type: ignore[union-attr]
                    visited[cur_eng + ":hot"] = hot_q  # type: ignore[assignment]
                    if hot_q:
                        best_i = min(range(len(hot_q)), key=lambda i: (_res_quad_cost(hot_q[i], aq_now), abs(hot_q[i]["tStep"] - t_prev)))
                        hc = hot_q.pop(best_i)
                        res = dict(hc)
                        res["mrCalls"] = 1
                        total_mrs += 1
                        hd = res["tStep"] - t_prev
                        stage = "shell2_wobble_reserve(+0)" if hd == 0 else f"shell2_hot_reserve({'+' if hd >= 0 else ''}{hd})"
                        shell_hits += 1
                    else:
                        # 3'->5' Exonuclease Proofreading Wave before falling into unanchored fallback_sweep!
                        already_t = [sn["t"] for sl in slots for sn in sl]
                        exo_slots = build_exonuclease_proofread_snipers(
                            cur_eng, eff_bits, t_prev, hot_t_cur, aq_now, flr, ceil_eng, vis, already_t
                        )
                        exo_hits: List[Tuple[int, int, Dict, str]] = []
                        for e_idx, e_sl in enumerate(exo_slots):
                            if not e_sl:
                                continue
                            e_budget = sum(int(x.get("mrs", 1)) for x in e_sl)
                            e_used = 0
                            for e_sn in e_sl:
                                rem_e = min(int(e_sn["mrs"]), max(0, e_budget - e_used))
                                if rem_e <= 0:
                                    break
                                r_ex = probe_engine(cur_eng, eff_bits, e_sn["t"], max_mr=rem_e, centered=True, pure_prox=False, forbid=vis, seg_win=e_sn.get("seg"), anc_q=aq_now)
                                e_used += r_ex.get("mrCalls", 0)
                                total_mrs += r_ex.get("mrCalls", 0)
                                if r_ex.get("hit"):
                                    r_ex["mrCalls"] = e_used
                                    exo_hits.append((e_used, e_idx, r_ex, e_sn["label"]))
                                    break
                        if exo_hits:
                            exo_hits.sort(
                                key=lambda item: (
                                    _res_quad_cost(item[2], aq_now),
                                    item[0],
                                    0 if int(item[2].get("primeSubId", 0) or 0) == want_wc_sub else 1,
                                    item[1],
                                )
                            )
                            _, _, res, stage = exo_hits[0]
                            shell_hits += 1
                            hot_q2 = visited.setdefault(cur_eng + ":hot", [])  # type: ignore[assignment]
                            for _, _, sib_e, _ in exo_hits[1:]:
                                if sib_e["tStep"] not in vis and all(h["tStep"] != sib_e["tStep"] for h in hot_q2):  # type: ignore[union-attr]
                                    hot_q2.append(sib_e)  # type: ignore[attr-defined]
                                    if len(hot_q2) > 16:
                                        hot_q2.pop(0)  # type: ignore[attr-defined]
            if res is None:
                dlt = compute_coherent_wave_delta(t_prev, cur_eng, prev_d, w_ph, vis, eff_bits, aq_now, flr)
                t_start = max(flr, t_prev + dlt)
                r_fb = probe_engine(cur_eng, eff_bits, t_start, centered=False, pure_prox=False, forbid=vis, anc_q=aq_now)
                total_mrs += r_fb.get("mrCalls", 0)
                res = r_fb
                stage = "fallback_sweep"
                slips += 1
                int_err = _trunc_div(int_err, 2)
                cur_slip += 1
                if cur_slip > max_slip:
                    max_slip = cur_slip
            else:
                slips = 0
                cur_slip = 0
                if stage.startswith("shell2_hot_reserve") or stage.startswith("shell2_wobble_reserve"):
                    s_drift = 0
                else:
                    ref_base = hot_t_cur if stage.startswith("shell2_hot_pivot") else t_prev
                    lp = stage.find("(")
                    rp = stage.find(")", lp + 1) if lp >= 0 else -1
                    exp_dlt = int(stage[lp + 1 : rp]) if (lp >= 0 and rp > lp + 1) else (res["tStep"] - ref_base)
                    s_drift = (res["tStep"] - ref_base) - exp_dlt
                dec_ie = _trunc_div(int_err * 7, 12)
                int_err = max(-32, min(32, dec_ie + max(-16, min(16, s_drift))))
                if int(res.get("mrCalls", 99) or 99) <= 2 and res["tStep"] < ceil_eng:
                    hot_anchor_map[cur_eng] = res["tStep"]
                tp_win = int(res.get("primeTypeId", 1) or 1)
                if tp_win == 2:
                    strand_l_map[cur_eng] = res["tStep"]
                elif tp_win == 3:
                    strand_r_map[cur_eng] = res["tStep"]
                if res["tStep"] < ceil_eng:
                    if tp_win in (2, 1):
                        _push_hist4(strand_l_hist_map, cur_eng, res["tStep"])
                    elif tp_win in (3, 4):
                        _push_hist4(strand_r_hist_map, cur_eng, res["tStep"])
                    rw_idx = int(res.get("railIdx", -1))
                    if rw_idx >= 0:
                        _push_hist4(strand_min_hist_map if (rw_idx & 1) == 0 else strand_pls_hist_map, cur_eng, res["tStep"])
            d_step_now = res["tStep"] - t_prev
            prev_d = d_step_now if (res.get("hit") and d_step_now != 0) else prev_d
            w_ph = (w_ph + 1) % 3
        if not res or not res.get("hit"):
            print(f"  Rung {rung:2d} [{cur_eng}] no hit")
            continue
        res["totalMrCalls"] = total_mrs
        res["stage"] = stage
        vis.add(res["tStep"])
        vis_pairs.add(_vis_pair_key(cur_eng, res))
        e_hist.append(res)
        anchors[cur_eng] = (res["tStep"], prev_d, w_ph, slips, int_err)
        vault.append(res)
        print(
            f"  Rung {rung:2d} | {cur_eng:14s} | {res['bits']:4d}b | t={res['tStep']:5d} | "
            f"MR={total_mrs:3d} ({res['mrCalls']:2d}) | {res['wallMs']:6.1f}ms | {res['gateEdgeStr']} | {stage} | 0x{res['wireHex']}"
        )
    if vault:
        avg_mr = sum(e.get("totalMrCalls", e["mrCalls"]) for e in vault) / len(vault)
        w56 = sum(1 for e in vault if e["wireBits"] <= 56)
        sh_pct = (100 * shell_hits) // max(1, len(vault) - (len(cycle) if eng == "auto_cycle" else 1))
        print(f"SUMMARY: {len(vault)} rungs | avgMR={avg_mr:.2f} | Shell={sh_pct:.1f}% | MaxSlip={max_slip} | <=56b={w56}/{len(vault)}")

    if vault_out:
        with open(vault_out, "w", encoding="utf-8") as fh:
            json.dump({"suite": "dqf_ladder_headless_v1246", "count": len(vault), "entries": vault}, fh, indent=2)
        print(f"Saved Vault JSON -> {vault_out}")
    if csv_out and vault:
        fields = ["eng", "bits", "tStep", "mrCalls", "wallMs", "primeType", "gateEdgeStr", "wireHex"]
        with open(csv_out, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
            w.writeheader()
            w.writerows(vault)
        print(f"Saved CSV -> {csv_out}")
    return 0


def run_decode(hex_str: str, corrupt_test: bool) -> int:
    clean = hex_str.strip()
    if clean.lower().startswith("0x"):
        clean = clean[2:]
    raw = bytes.fromhex(clean)
    dec = decode_siso_wire(raw)
    ok = certify_sl2_bpsw(dec["prime"], dec["bits"] >= 4096)
    print(f"[STATELESS WIRE & CHIRAL16 VERIFIED] {dec['frame']}")
    print(f"  Bits   : {dec['bits']} | Step t = {dec['t_step']} | Tag16 = 0x{dec['tag16']:04X} | Certified = {ok}")
    print(f"  Prime  : {dec['prime']}")
    if corrupt_test:
        passed = 0
        total = len(raw) * 8
        for b_i in range(len(raw)):
            for bit in range(8):
                cor = bytearray(raw)
                cor[b_i] ^= 1 << bit
                h_bytes, _, fb, fbit = heal_siso_wire(bytes(cor))
                assert h_bytes == raw and fb == b_i and fbit == bit
                passed += 1
        print(f"  1-Bit Self-Heal Stress Test: {passed}/{total} single-bit flips recovered identically.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="DQF v12.46 Headless Rosetta v6.2 Prime & Wire Verification CLI")
    sub = parser.add_subparsers(dest="cmd")

    sub.add_parser("verify", help="Run Layer 0..4 Rosetta v6.2, reducer, 15-ring Pentadecet, and 1-bit wire self-healing audit")

    all_engs = ["cyc120_solinas", "cyc40_solinas", "rev_ba3", "cyc24_solinas", "cyc384_solinas", "proth", "rim_both", "pell_l05", "sec4d_5", "sec4d_3"]
    p_ab = sub.add_parser("ab", help="Run Layer-3 isolated single-rung A/B test")
    p_ab.add_argument("--eng", default="pell_l05", choices=all_engs)
    p_ab.add_argument("--bits", type=int, default=1024)
    p_ab.add_argument("--anchors", type=int, default=8)
    p_ab.add_argument("--seed", type=int, default=137)

    p_cl = sub.add_parser("climb", help="Run Layer-4 deterministic v12.46 quadrature ladder climb")
    p_cl.add_argument("--eng", default="pell_l05", choices=["auto_cycle"] + all_engs)
    p_cl.add_argument("--bits", type=int, default=1024)
    p_cl.add_argument("--rungs", type=int, default=8)
    p_cl.add_argument("--vault-out", default=None)
    p_cl.add_argument("--csv-out", default=None)
    p_cl.add_argument("--no-snipers", action="store_true", help="Disable v12.8/v12.9 multi-shell coprime snipers")

    p_dec = sub.add_parser("decode", help="Decode and verify a stateless hex wire")
    p_dec.add_argument("hex_wire")
    p_dec.add_argument("--corrupt-test", action="store_true")

    args = parser.parse_args()
    if args.cmd in (None, "verify"):
        return run_verify()
    if args.cmd == "ab":
        return run_ab(args.eng, args.bits, args.anchors, args.seed)
    if args.cmd == "climb":
        return run_climb(args.eng, args.bits, args.rungs, args.vault_out, args.csv_out, use_snipers=not args.no_snipers)
    if args.cmd == "decode":
        return run_decode(args.hex_wire, args.corrupt_test)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())