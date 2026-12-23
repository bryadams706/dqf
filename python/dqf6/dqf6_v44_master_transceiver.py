#!/usr/bin/env python3
"""
dqf6_v44_master_transceiver.py :: Unified Standalone 7-Core SISO Transceiver & 4096b Suite (v4.4)
=================================================================================================
Single-File Standalone Master Release (`v4.4`) for Python 3.12 - 3.15+ (Windows `spawn`-safe).
Drop this SINGLE file into any folder (uses `dqf6_core.py` automatically if present, or runs
100% standalone via its built-in exact integer fallback!).

Four Live Modes Executed on ONE Persistent 7-Core SISO Pool (Zero Process Respawning!):
  [MODE A] Parallel All-Sector + Lower-Prime Factoring Suite (`256b`, `512b`, `1024b`, `2048b` x 6p)
  [MODE B] 7-Core First-Lock `4,096-Bit` Prime Race (`512` bytes -> `6` bytes = `85.33 : 1` wire ratio!)
  [MODE C] Alice <-> Bob `12-Byte (96-Bit)` Wire Key-Exchange reconstructing a `4,096-Bit` Modulus `N = p*q`
  [MODE D] 7-Core Multi-Geometry + 3-Way Striped Wheel-210 BSGS Stage-2 MontECM Factoring (`88b..512b`,
           topped by `120-bit` & `128-bit` Hard Dual-Safe-Prime Semiprimes!)
"""

from __future__ import annotations
import math
import multiprocessing as mp
import os
import time
from typing import Dict, List, Optional, Sequence, Tuple

# ------------------------------------------------------------------------------
# SECTION 1: CORE RING ALGEBRA (`dqf6_core` auto-import with standalone fallback)
# ------------------------------------------------------------------------------
try:
    import dqf6_core as dqf
except ImportError:
    class _StandaloneDQFCore:
        @staticmethod
        def mul_z2(u: Tuple[int, int], v: Tuple[int, int]) -> Tuple[int, int]:
            return (u[0] * v[0] + 2 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])

        @staticmethod
        def conj_z2(u: Tuple[int, int]) -> Tuple[int, int]:
            return (u[0], -u[1])

        @staticmethod
        def norm_z2(u: Tuple[int, int]) -> int:
            return u[0] * u[0] - 2 * u[1] * u[1]

        @staticmethod
        def norm_split_quat(q: Tuple[int, int, int, int]) -> int:
            return q[0] * q[0] + q[1] * q[1] - 2 * (q[2] * q[2] + q[3] * q[3])

        @classmethod
        def reduce_to_track(cls, a: int, b: int) -> Tuple[int, int]:
            n = a * a - 2 * b * b
            if n == 0:
                return (0, 0)
            if n < 0:
                a, b = cls.mul_z2((a, b), (1, 1))
            if a < 0:
                a, b = -a, -b
            while 2 * b >= a:
                a, b = cls.mul_z2((a, b), (3, -2))
            while 2 * b <= -a:
                a, b = cls.mul_z2((a, b), (3, 2))
            if b < 0:
                b = -b
            return (a, b)

        @classmethod
        def divmod_z2(cls, u: Tuple[int, int], v: Tuple[int, int]) -> Tuple[Tuple[int, int], Tuple[int, int]]:
            nv = cls.norm_z2(v)
            num0 = u[0] * v[0] - 2 * u[1] * v[1]
            num1 = u[1] * v[0] - u[0] * v[1]
            if nv < 0:
                num0, num1, nv = -num0, -num1, -nv
            q0 = (2 * num0 + nv) // (2 * nv) if num0 >= 0 else -((2 * (-num0) + nv) // (2 * nv))
            q1 = (2 * num1 + nv) // (2 * nv) if num1 >= 0 else -((2 * (-num1) + nv) // (2 * nv))
            q = (q0, q1)
            qv = cls.mul_z2(q, v)
            return q, (u[0] - qv[0], u[1] - qv[1])

        @staticmethod
        def _encode_uleb128(val: int) -> bytes:
            out = bytearray()
            while True:
                b = val & 0x7F
                val >>= 7
                if val:
                    out.append(b | 0x80)
                else:
                    out.append(b)
                    break
            return bytes(out)

        @staticmethod
        def _decode_uleb128(blob: bytes, pos: int = 0) -> Tuple[int, int]:
            val, shift = 0, 0
            while True:
                b = blob[pos]
                pos += 1
                val |= (b & 0x7F) << shift
                if (b & 0x80) == 0:
                    return val, pos
                shift += 7

        @staticmethod
        def _int_to_naf2_sparse(x: int) -> List[Tuple[int, int]]:
            nz: List[Tuple[int, int]] = []
            pos = 0
            while x != 0:
                if (x & 1) == 0:
                    m = (x & -x).bit_length() - 1
                    x >>= m
                    pos += m
                c = 2 - (x & 3)
                nz.append((pos, c))
                x = (x - c) >> 1
                pos += 1
            return nz

        @classmethod
        def compute_chiral16_tag(cls, a: int, b: int) -> int:
            p0_cnt, odd_cnt, lspin_cnt = 0, 0, 0
            gate_poly, cursor_idx = 0x5A3C, 0
            ca, cb = a, b
            while ca != 0 or cb != 0:
                if (ca & 1) == 0 and (cb & 1) == 0:
                    ma = (ca & -ca).bit_length() - 1 if ca != 0 else cb.bit_length() + 1
                    mb = (cb & -cb).bit_length() - 1 if cb != 0 else ca.bit_length() + 1
                    m = ma if ma < mb else mb
                    if m > 0:
                        ca >>= m
                        cb >>= m
                        p0_cnt += 2 * m
                        cursor_idx += 2 * m
                        continue
                if (ca & 1) == 0:
                    ca, cb = cb, ca >> 1
                    p0_cnt += 1
                    cursor_idx += 1
                else:
                    s = 1 - 2 * ((ca < 0) ^ (cb <= 0))
                    d0 = (ca ^ cb) & 1
                    op = 1 + (1 - s) + d0
                    ca, cb = s * cb - (ca >> 1), (s * ca - cb + 1) >> 1
                    odd_cnt += 1
                    if op >= 3:
                        lspin_cnt += 1
                    gate_poly = ((gate_poly * 131) ^ ((cursor_idx + 1) * (op + 3))) & 0xFFFFFFFF
                    cursor_idx += 1

            na_sp = cls._int_to_naf2_sparse(a)
            nb_sp = cls._int_to_naf2_sparse(b)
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
            return ((h & 0x3FFF) << 2) | ((lspin_cnt & 1) << 1) | (p0_cnt & 1)

        @staticmethod
        def sqrt_mod_p(a: int, p: int) -> Optional[int]:
            a %= p
            if a == 0:
                return 0
            if pow(a, (p - 1) >> 1, p) != 1:
                return None
            if (p & 3) == 3:
                return pow(a, (p + 1) >> 2, p)
            if (p & 7) == 5:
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

    dqf = _StandaloneDQFCore()  # type: ignore[assignment]


# ------------------------------------------------------------------------------
# SECTION 2: DISCRETE SIEVE, KARATSUBA TREE, HALF-EUCLID & BPSW CERTIFICATION
# ------------------------------------------------------------------------------
QR17_MASK: int = sum(1 << ((k * k) % 17) for k in range(1, 9))
QR19_MASK: int = sum(1 << ((k * k) % 19) for k in range(1, 10))
DRUM_PRIMES: Tuple[int, ...] = (7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73)
ORTH_DRUM_PRIMES: Tuple[int, ...] = (3, 5) + DRUM_PRIMES
QR_GAUGE_MODULI: Tuple[int, ...] = (64, 63, 65, 11, 17, 19, 23, 29, 31, 37, 41, 43)
HARMONIC_MULTIPLIERS: Tuple[int, ...] = (1, 3, 5, 7, 15, 21, 35, 6, 2)

ALL_8_KEYSTONES: Tuple[Tuple[int, int, Tuple[int, int], int], ...] = (
    (0, 7, (3, 1), 3),
    (1, 17, (5, 2), 11),
    (2, 23, (5, 1), 5),
    (3, 31, (7, 3), 23),
    (4, 41, (7, 2), 65),
    (5, 47, (7, 1), 7),
    (6, 71, (11, 5), 59),
    (7, 73, (9, 2), 41),
)

PHASE_LABELS: Tuple[str, ...] = (
    "8'_0deg_Fwd(+P_drum)",
    "8'_180deg_Rev(-P_drum)",
    "&,_90deg_Orth+(Fermat_z)",
    "&,_270deg_Orth-(Mersenne_z)",
)


def fast_odd_primes_upto(limit: int) -> List[int]:
    if limit < 3:
        return []
    half = (limit - 1) >> 1
    sieve = bytearray([1]) * (half + 1)
    sieve[0] = 0
    r = math.isqrt(limit)
    for i in range(1, (r >> 1) + 1):
        if sieve[i]:
            p = (i << 1) | 1
            start = (p * p) >> 1
            sieve[start::p] = bytearray(len(range(start, half + 1, p)))
    return [(i << 1) | 1 for i, v in enumerate(sieve) if v]


def prod_tree(items: Sequence[int]) -> int:
    n = len(items)
    if n == 0:
        return 1
    if n == 1:
        return items[0]
    if n == 2:
        return items[0] * items[1]
    lvl = list(items)
    while len(lvl) > 1:
        nxt = [lvl[i] * lvl[i + 1] for i in range(0, len(lvl) - 1, 2)]
        if len(lvl) & 1:
            nxt.append(lvl[-1])
        lvl = nxt
    return lvl[0]


def beam_base_x(half_bits: int, odd_target: bool = False) -> int:
    if half_bits < 3:
        return 5 if odd_target else 3
    if not odd_target:
        return (3 << (half_bits - 2)) | 3
    return ((43 << (half_bits - 5)) if half_bits >= 6 else ((5 << (half_bits - 2)) + 1)) | 1


def _jacobi(a: int, n: int) -> int:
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


def fast_certify_bpsw_discrete(n: int) -> bool:
    if n < 2:
        return False
    if n in (2, 3, 5, 7):
        return True
    if (n & 1) == 0 or (n % 3) == 0:
        return False
    d = n - 1
    s = (d & -d).bit_length() - 1
    d >>= s
    x = pow(2, d, n)
    if x != 1 and x != n - 1:
        for _ in range(s - 1):
            x = (x * x) % n
            if x == n - 1:
                break
        else:
            return False
    dd = 5
    while True:
        j = _jacobi(dd, n)
        if j == 0:
            return abs(dd) == n
        if j == -1:
            break
        dd = -(dd + 2) if dd > 0 else -(dd - 2)
    q_param = (1 - dd) >> 2
    m = n + 1
    s_l = (m & -m).bit_length() - 1
    d_l = m >> s_l
    u, v, qk = 1, 1, q_param % n
    inv2 = (n + 1) >> 1
    for bit in range(d_l.bit_length() - 2, -1, -1):
        u = (u * v) % n
        v = (v * v - (qk << 1)) % n
        qk = (qk * qk) % n
        if (d_l >> bit) & 1:
            u, v = ((u + v) * inv2) % n, ((v + dd * u) * inv2) % n
            qk = (qk * q_param) % n
    if u == 0 or v == 0:
        return True
    for _ in range(s_l - 1):
        v = (v * v - (qk << 1)) % n
        if v == 0:
            return True
        qk = (qk * qk) % n
    return False


def fast_cornacchia_half_euclid(p: int) -> Tuple[int, int]:
    r = pow(2, (p + 1) >> 2, p) if (p & 7) == 7 else dqf.sqrt_mod_p(2, p)
    assert r is not None
    if (r << 1) > p:
        r = p - r
    a, b = p, r
    lim = math.isqrt(p)
    while b > lim:
        a, b = b, a % b
    rem = p - b * b
    c = math.isqrt(rem >> 1)
    return dqf.reduce_to_track(b, c)


def iter_set_bits(mask: int) -> List[int]:
    out: List[int] = []
    tmp = mask
    while tmp:
        lsb = tmp & -tmp
        out.append(lsb.bit_length() - 1)
        tmp ^= lsb
    return out


# ------------------------------------------------------------------------------
# SECTION 3: 48-BIT WIRE CODEC & 21-PRIME VERNIER DRUMS (`8'` & `&,`)
# ------------------------------------------------------------------------------
def pack_v44_descriptor(
    phase_or_key: int,
    sector_or_dir: int,
    is_keystone: bool,
    target_bits: int,
    t_step: int,
    tag16: int,
) -> bytes:
    if is_keystone:
        hdr = (phase_or_key & 7) | ((sector_or_dir & 1) << 3) | (1 << 4)
    else:
        hdr = (phase_or_key & 3) | (((sector_or_dir >> 1) & 3) << 2)
    body = dqf._encode_uleb128(target_bits) + dqf._encode_uleb128(t_step)
    return tag16.to_bytes(2, "big") + bytes([hdr]) + body


def build_universal_axial_tumblers() -> Tuple[List[Tuple[int, int, int, int]], int]:
    tumblers: List[Tuple[int, int, int, int]] = []
    stride = 2
    for q in DRUM_PRIMES:
        bad = 0
        for c_pos in (2, 8, 38, 68):
            rm = c_pos % q
            if rm == 0:
                bad |= 1
            else:
                rt = dqf.sqrt_mod_p(rm, q)
                if rt is not None:
                    bad |= (1 << rt) | (1 << ((q - rt) % q))
        tumblers.append((q, stride, stride % q, bad))
        stride *= q
    return tumblers, stride


def spin_lock_axial(x_base: int, tumblers: Sequence[Tuple[int, int, int, int]]) -> int:
    x = x_base
    for q, stride, s_mod, bad in tumblers:
        r = x % q
        clicks = 0
        while (bad >> r) & 1:
            r += s_mod
            if r >= q:
                r -= q
            clicks += 1
        if clicks:
            x += clicks * stride
    return x


def spin_lock_orth_z(x_orth: int, z_init: int) -> Tuple[int, int]:
    z = z_init
    stride = 2
    for q in ORTH_DRUM_PRIMES:
        xm = x_orth % q
        inv2 = (q + 1) >> 1
        bad = 0
        if xm == 0:
            bad |= 1
        else:
            rta = dqf.sqrt_mod_p((xm * xm * inv2) % q, q)
            if rta is not None:
                bad |= (1 << rta) | (1 << ((q - rta) % q))
        rhs_b = ((xm * xm + 4) * inv2) % q
        if rhs_b == 0:
            bad |= 1
        else:
            rtb = dqf.sqrt_mod_p(rhs_b, q)
            if rtb is not None:
                bad |= (1 << rtb) | (1 << ((q - rtb) % q))
        r = z % q
        sm = stride % q
        clicks = 0
        while (bad >> r) & 1:
            r -= sm
            if r < 0:
                r += q
            clicks += 1
        if clicks:
            z -= clicks * stride
        stride *= q
    return z, stride


# ------------------------------------------------------------------------------
# SECTION 4: DEDICATED SISO PRIME-MINTING UNITS (WITH FIRST-LOCK BREAKER SUPPORT)
# ------------------------------------------------------------------------------
class SectorMintUnit:
    def __init__(self, sector_id: int, all_odd: Sequence[int], width: int = 64, gauge_limit: int = 131072) -> None:
        self.sector_id = sector_id
        self.w = width
        self.ones = (1 << width) - 1
        self.tumblers, self.p_drum = build_universal_axial_tumblers()
        self.p_orth = 2 * math.prod(ORTH_DRUM_PRIMES)
        self.c_off, self.yq, self.zq, self.wq = {
            7: (-2, 0, 1, 0), 1: (-8, 0, 2, 0), 3: (-38, 6, 6, 1), 5: (-68, 0, 5, 3)
        }[sector_id]

        outer_le = [p for p in all_odd if 73 < p <= gauge_limit]
        outer_hi = [p for p in all_odd if p > gauge_limit]
        self.batches: List[Tuple[int, Tuple[Tuple[int, int, int, int, int], ...]]] = []
        self.orth_gauges: List[Tuple[int, int, int]] = []
        cur_g, cur_p = [], 1

        for p in outer_le:
            rem8 = p & 7
            rt_val: Optional[int] = None
            if sector_id in (1, 7):
                if rem8 in (1, 7):
                    rt2 = pow(2, (p + 1) >> 2, p) if rem8 == 7 else dqf.sqrt_mod_p(2, p)
                    assert rt2 is not None
                    rt_val = rt2 if sector_id == 7 else ((rt2 << 1) % p)
                    self.orth_gauges.append((p, (rt2 * ((p + 1) >> 1)) % p, pow(self.p_orth % p, -1, p)))
            elif sector_id == 3:
                p_qr19 = bool((QR19_MASK >> (p % 19)) & 1)
                if (rem8 in (1, 7)) == (p_qr19 if (p & 3) == 1 else (not p_qr19)):
                    rt_val = pow(38, (p + 1) >> 2, p) if (p & 3) == 3 else dqf.sqrt_mod_p(38, p)
            else:
                if (QR17_MASK >> (p % 17)) & 1:
                    r17 = pow(17, (p + 1) >> 2, p) if (p & 3) == 3 else dqf.sqrt_mod_p(17, p)
                    assert r17 is not None
                    rt_val = (r17 << 1) % p
            if rt_val is None:
                continue
            st_p = 0
            if p <= width:
                for pos in range(0, width, p):
                    st_p |= 1 << pos
            inv_p = pow(self.p_drum % p, -1, p)
            if cur_p * p >= (1 << 61):
                self.batches.append((cur_p, tuple(cur_g)))
                cur_g, cur_p = [], 1
            cur_g.append((p, inv_p, rt_val, st_p, width % p))
            cur_p *= p
        if cur_g:
            self.batches.append((cur_p, tuple(cur_g)))

        hi_filt = []
        for p in outer_hi:
            rem8 = p & 7
            if sector_id in (1, 7) and rem8 in (1, 7):
                hi_filt.append(p)
            elif sector_id == 3:
                p_qr19 = bool((QR19_MASK >> (p % 19)) & 1)
                if (rem8 in (1, 7)) == (p_qr19 if (p & 3) == 1 else (not p_qr19)):
                    hi_filt.append(p)
            elif sector_id == 5 and ((QR17_MASK >> (p % 17)) & 1):
                hi_filt.append(p)
        self.prim_guard = prod_tree(hi_filt)

    def _lim(self, bits: int, tot: int) -> int:
        return min(28, tot) if bits < 400 else (min(210, tot) if bits < 768 else tot)

    def solve(
        self, target_bits: int, force_orth_phase: Optional[int] = None, race_stop_ev=None
    ) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        half_b = target_bits >> 1
        odd_t = (target_bits & 1) == 1
        x_base = beam_base_x(half_b, odd_t)
        x_locked = spin_lock_axial(x_base, self.tumblers)
        pg = self.prim_guard if target_bits >= 768 else 1
        w, ones = self.w, self.ones
        k_rim = half_b + (1 if odd_t else 0)
        x_90, x_270 = (1 << k_rim) + 1, (1 << k_rim) - 1
        z_init = (1 << (k_rim - 1)) - (1 if self.sector_id in (3, 7) else 2)

        mr_calls = gcd_cuts = ax_rev = orth_rev = 0
        ring_state: List[List[int]] = []
        z_locks: Optional[Dict[int, int]] = None

        while True:
            if race_stop_ev is not None and race_stop_ev.is_set():
                return None
            if force_orth_phase is None:
                t_base = ax_rev * w
                rf = ones
                rr = (ones & ~1) if ax_rev == 0 else ones
                df = dr = 0
                if ax_rev == 0:
                    lim = self._lim(target_bits, len(self.batches))
                    for idx_b in range(lim):
                        if race_stop_ev is not None and (idx_b & 63) == 0 and race_stop_ev.is_set():
                            return None
                        m_b, grp = self.batches[idx_b]
                        xb = x_locked % m_b
                        for q, inv_p, rt, st_q, w_mod in grp:
                            xm = xb % q
                            i1 = ((rt - xm) * inv_p) % q
                            i2 = ((q - rt - xm) * inv_p) % q
                            ring_state.append([q, st_q, w_mod, i1, i2, (q - i1) if i1 else 0, (q - i2) if i2 else 0])
                else:
                    for e in ring_state:
                        q, wm = e[0], e[2]
                        e[3] = (e[3] - wm) + (q if e[3] < wm else 0)
                        e[4] = (e[4] - wm) + (q if e[4] < wm else 0)
                        e[5] = (e[5] - wm) + (q if e[5] < wm else 0)
                        e[6] = (e[6] - wm) + (q if e[6] < wm else 0)

                for q, st_q, _, i1, i2, r1, r2 in ring_state:
                    if st_q:
                        rf &= ~(((st_q << i1) | (st_q << i2)) & ones)
                        rr &= ~(((st_q << r1) | (st_q << r2)) & ones)
                    else:
                        if i1 < w: df |= 1 << i1
                        if i2 < w: df |= 1 << i2
                        if r1 < w: dr |= 1 << r1
                        if r2 < w: dr |= 1 << r2
                rf &= ~df
                rr &= ~dr
                ax_rev += 1

                for idx in iter_set_bits(rf | rr):
                    if race_stop_ev is not None and race_stop_ev.is_set():
                        return None
                    bit_i = 1 << idx
                    t_step = t_base + idx
                    for ph_id, mask_r in ((0, rf), (1, rr)):
                        if not (mask_r & bit_i):
                            continue
                        xh = (x_locked + t_step * self.p_drum) if ph_id == 0 else (x_locked - t_step * self.p_drum)
                        if xh <= 7:
                            continue
                        cand = xh * xh + self.c_off
                        if cand.bit_length() != target_bits:
                            continue
                        if pg > 1 and math.gcd(cand, pg) != 1:
                            gcd_cuts += 1
                            continue
                        mr_calls += 1
                        if fast_certify_bpsw_discrete(cand):
                            mix = ((ph_id << 2) | ((self.sector_id >> 1) & 3)) * 0x9E37
                            tag16 = (dqf.compute_chiral16_tag(xh, 1) ^ mix) & 0xFFFF
                            blob = pack_v44_descriptor(ph_id, self.sector_id, False, target_bits, t_step, tag16)
                            return {
                                "sector": self.sector_id, "phase": PHASE_LABELS[ph_id], "t_step": t_step,
                                "bits": cand.bit_length(), "prime": cand,
                                "quat_4d": (xh, self.yq, self.zq, self.wq),
                                "wire_bits": len(blob) * 8, "descriptor": blob,
                                "mr_calls": mr_calls, "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000), "pid": os.getpid(),
                            }

            if self.sector_id in (1, 7):
                phs = (force_orth_phase,) if force_orth_phase in (2, 3) else (2, 3)
                if z_locks is None:
                    z_locks = {ph: spin_lock_orth_z(x_90 if ph == 2 else x_270, z_init)[0] for ph in phs}
                ot_base = orth_rev * w
                orth_rev += 1
                lim_o = self._lim(target_bits, len(self.orth_gauges) // 4 + 1) * 4
                o_rails = {ph: ones for ph in phs}
                for q, h_rt2, inv_po in self.orth_gauges[:lim_o]:
                    p2 = pow(2, k_rim - 1, q)
                    for ph in phs:
                        xm = (((p2 << 1) + 1) if ph == 2 else ((p2 << 1) - 1)) % q
                        zb1 = (xm * h_rt2) % q
                        zb2 = (q - zb1) if zb1 else 0
                        zlm = (z_locks[ph] - ot_base * self.p_orth) % q
                        i1 = ((zlm - zb1) * inv_po) % q
                        i2 = ((zlm - zb2) * inv_po) % q
                        if i1 < w: o_rails[ph] &= ~(1 << i1)
                        if i2 < w: o_rails[ph] &= ~(1 << i2)

                union_o = 0
                for rv in o_rails.values():
                    union_o |= rv
                for idx in iter_set_bits(union_o):
                    if race_stop_ev is not None and race_stop_ev.is_set():
                        return None
                    bit_i = 1 << idx
                    t_step = ot_base + idx
                    for ph in phs:
                        if not (o_rails[ph] & bit_i):
                            continue
                        xo = x_90 if ph == 2 else x_270
                        zc = z_locks[ph] - t_step * self.p_orth
                        if zc < 1:
                            continue
                        cand = xo * xo - ((zc * zc) << 1)
                        if cand.bit_length() != target_bits:
                            continue
                        if pg > 1 and math.gcd(cand, pg) != 1:
                            gcd_cuts += 1
                            continue
                        if math.gcd(xo, zc) != 1:
                            continue
                        mr_calls += 1
                        if fast_certify_bpsw_discrete(cand):
                            mix = ((ph << 2) | ((self.sector_id >> 1) & 3)) * 0x9E37
                            tag16 = (dqf.compute_chiral16_tag(xo, zc) ^ mix) & 0xFFFF
                            blob = pack_v44_descriptor(ph, self.sector_id, False, target_bits, t_step, tag16)
                            return {
                                "sector": self.sector_id, "phase": PHASE_LABELS[ph], "t_step": t_step,
                                "bits": cand.bit_length(), "prime": cand, "quat_4d": (xo, 0, zc, 0),
                                "wire_bits": len(blob) * 8, "descriptor": blob,
                                "mr_calls": mr_calls, "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000), "pid": os.getpid(),
                            }


class KeystoneMintUnit:
    def __init__(self, bank_id: int, all_odd: Sequence[int], width: int = 32, gauge_limit: int = 131072) -> None:
        self.bank_id = bank_id
        self.w = width
        self.ones = (1 << width) - 1
        self.keystones = ALL_8_KEYSTONES[0::2] if bank_id == 0 else ALL_8_KEYSTONES[1::2]
        _, self.p_drum = build_universal_axial_tumblers()

        split_le = [p for p in all_odd if 73 < p <= gauge_limit and (p & 7) in (1, 7)]
        split_hi = [p for p in all_odd if p > gauge_limit and (p & 7) in (1, 7)]
        q_list = [qk for _, qk, _, _ in self.keystones]

        self.batches: List[Tuple[int, Tuple[Tuple[int, int, int, Tuple[int, int, int, int]], ...]]] = []
        cur_g, cur_p = [], 1
        for p in split_le:
            rt2 = pow(2, (p + 1) >> 2, p) if (p & 7) == 7 else dqf.sqrt_mod_p(2, p)
            assert rt2 is not None
            inv_p = pow(self.p_drum % p, -1, p)
            invs4 = tuple((inv_p * pow(qk, -1, p)) % p for qk in q_list)
            st_p = 0
            if p <= width:
                for pos in range(0, width, p):
                    st_p |= 1 << pos
            if cur_p * p >= (1 << 61):
                self.batches.append((cur_p, tuple(cur_g)))
                cur_g, cur_p = [], 1
            cur_g.append((p, rt2, st_p, invs4))
            cur_p *= p
        if cur_g:
            self.batches.append((cur_p, tuple(cur_g)))
        self.prim_guard = prod_tree(split_hi)

    def _spin_pin(self, x_base: int, q_pin: int, r_mod_q2: int) -> Tuple[int, int]:
        q2 = q_pin * q_pin
        x, stride = x_base, 2
        while x % q2 != r_mod_q2:
            x += stride
        stride *= q2
        for q in DRUM_PRIMES:
            if q == q_pin:
                continue
            if (q & 7) in (1, 7):
                rt = pow(2, (q + 1) >> 2, q) if (q & 7) == 7 else dqf.sqrt_mod_p(2, q)
                assert rt is not None
                while (x % q) in (rt, q - rt):
                    x += stride
            stride *= q
        return x, stride

    def solve(self, target_bits: int, race_stop_ev=None) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        x_base = beam_base_x(target_bits >> 1, (target_bits & 1) == 1)
        ps = [self._spin_pin(x_base, qk, rq2) for _, qk, _, rq2 in self.keystones]
        x_pins = [item[0] for item in ps]
        strides = [item[1] for item in ps]
        w, ones = self.w, self.ones
        pg = self.prim_guard if target_bits >= 768 else 1
        lim = min(28, len(self.batches)) if target_bits < 400 else (min(210, len(self.batches)) if target_bits < 768 else len(self.batches))

        mr_calls = gcd_cuts = rev_num = 0
        while True:
            if race_stop_ev is not None and race_stop_ev.is_set():
                return None
            t_base = rev_num * w
            fwd = [ones] * 4
            rev = [ones & ~1 if rev_num == 0 else ones] * 4
            df, dr = [0] * 4, [0] * 4
            cur_xf = [x_pins[k] + t_base * strides[k] for k in range(4)]
            cur_xr = [x_pins[k] - t_base * strides[k] for k in range(4)]

            for idx_b in range(lim):
                if race_stop_ev is not None and (idx_b & 63) == 0 and race_stop_ev.is_set():
                    return None
                m_b, grp = self.batches[idx_b]
                xf_m = [xf % m_b for xf in cur_xf]
                xr_m = [xr % m_b for xr in cur_xr]
                for p, rt2, st_p, invs4 in grp:
                    for k_i in range(4):
                        inv_pk = invs4[k_i]
                        xmf = xf_m[k_i] % p
                        i1 = ((rt2 - xmf) * inv_pk) % p
                        i2 = ((p - rt2 - xmf) * inv_pk) % p
                        xmr = xr_m[k_i] % p
                        r1 = ((xmr - rt2) * inv_pk) % p
                        r2 = ((xmr + rt2) * inv_pk) % p
                        if st_p:
                            fwd[k_i] &= ~(((st_p << i1) | (st_p << i2)) & ones)
                            rev[k_i] &= ~(((st_p << r1) | (st_p << r2)) & ones)
                        else:
                            if i1 < w: df[k_i] |= 1 << i1
                            if i2 < w: df[k_i] |= 1 << i2
                            if r1 < w: dr[k_i] |= 1 << r1
                            if r2 < w: dr[k_i] |= 1 << r2

            union_m = 0
            for k_i in range(4):
                fwd[k_i] &= ~df[k_i]
                rev[k_i] &= ~dr[k_i]
                union_m |= fwd[k_i] | rev[k_i]

            for idx in iter_set_bits(union_m):
                if race_stop_ev is not None and race_stop_ev.is_set():
                    return None
                bit_t = 1 << idx
                t_step = t_base + idx
                for loc_i, (glob_k, q_low, tr_low, _) in enumerate(self.keystones):
                    xp, st_k = x_pins[loc_i], strides[loc_i]
                    for is_rev, rail_k in ((False, fwd[loc_i]), (True, rev[loc_i])):
                        if not (rail_k & bit_t):
                            continue
                        xt = (xp - t_step * st_k) if is_rev else (xp + t_step * st_k)
                        if xt <= q_low:
                            continue
                        quo_pt, rem_pt = dqf.divmod_z2((xt, 1), tr_low)
                        assert rem_pt == (0, 0)
                        q_norm = abs(dqf.norm_z2(quo_pt))
                        if q_norm <= 2 or (q_norm & 1) == 0:
                            continue
                        if pg > 1 and math.gcd(q_norm, pg) != 1:
                            gcd_cuts += 1
                            continue
                        mr_calls += 1
                        if fast_certify_bpsw_discrete(q_norm):
                            tr_q = dqf.reduce_to_track(*quo_pt)
                            tag16 = dqf.compute_chiral16_tag(*tr_q)
                            blob = pack_v44_descriptor(glob_k, 1 if is_rev else 0, True, target_bits, t_step, tag16)
                            dir_s = "Rev" if is_rev else "Fwd"
                            return {
                                "bank_id": self.bank_id, "phase": f"Keystone_{q_low}{tr_low}_{dir_s}",
                                "t_step": t_step, "bits": q_norm.bit_length(), "prime": q_norm,
                                "factored_out": [q_low], "track_2d": tr_q,
                                "wire_bits": len(blob) * 8, "descriptor": blob,
                                "mr_calls": mr_calls, "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000), "pid": os.getpid(),
                            }
            rev_num += 1


# ------------------------------------------------------------------------------
# SECTION 5: DEDICATED SISO FACTORING UNITS + STAGE-2 WHEEL-210 BSGS MONT-ECM
# ------------------------------------------------------------------------------
class CoinSorterFermatFactorUnit:
    def __init__(self, width: int = 512) -> None:
        self.w = width
        self.ones = (1 << width) - 1
        self.qr_plates: List[Tuple[int, Tuple[int, ...]]] = []
        for m in QR_GAUGE_MODULI:
            sq_set = {(x * x) % m for x in range(m)}
            by_kn = []
            for kn_m in range(m):
                base_m = 0
                for r in range(m):
                    if ((r * r - kn_m) % m) in sq_set:
                        base_m |= 1 << r
                tiled, pos = 0, 0
                while pos < width + m:
                    tiled |= base_m << pos
                    pos += m
                by_kn.append(tiled)
            self.qr_plates.append((m, tuple(by_kn)))

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        w, ones = self.w, self.ones
        states = []
        for k in HARMONIC_MULTIPLIERS:
            kn = k * n_comp
            a0 = math.isqrt(kn)
            if a0 * a0 < kn:
                a0 += 1
            if a0 * a0 == kn:
                g = math.gcd(a0, n_comp)
                if 1 < g < n_comp:
                    return {"factor": g, "method": f"CoinFermat(k={k},exact)", "steps": 1, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
            states.append([k, kn, a0, tuple((m, tbl[kn % m]) for m, tbl in self.qr_plates)])

        steps = 0
        for r_idx in range(500):
            if stop_ev.is_set():
                return None
            for s_idx in (0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8):
                if stop_ev.is_set():
                    return None
                k, kn, a_cur, p_masks = states[s_idx]
                rail = ones
                for m, tiled in p_masks:
                    rail &= (tiled >> (a_cur % m)) & ones
                if rail:
                    for off in iter_set_bits(rail):
                        steps += 1
                        a_try = a_cur + off
                        y2 = a_try * a_try - kn
                        y = math.isqrt(y2)
                        if y * y == y2:
                            g = math.gcd(a_try - y, n_comp)
                            if 1 < g < n_comp:
                                return {
                                    "factor": g, "method": f"CoinSorter_Fermat(k={k},off={r_idx*w+off})",
                                    "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                }
                states[s_idx][2] = a_cur + w
        return None


class TrackZ2SqrtPellFactorUnit:
    def __init__(self, width: int = 512) -> None:
        self.w = width
        self.b_plates: List[Tuple[int, Tuple[int, ...]]] = []
        for m in QR_GAUGE_MODULI:
            sq_set = {(x * x) % m for x in range(m)}
            by_nm = []
            for nm in range(m):
                base_m = 0
                for b_r in range(m):
                    if ((nm + 2 * b_r * b_r) % m) in sq_set:
                        base_m |= 1 << b_r
                tiled, pos = 0, 0
                while pos < width + m:
                    tiled |= base_m << pos
                    pos += m
                by_nm.append(tiled)
            self.b_plates.append((m, tuple(by_nm)))

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        if (n_comp & 7) not in (1, 7):
            return None
        t0 = time.perf_counter_ns()
        w = self.w
        b_max = math.isqrt((n_comp - 1) >> 1)
        p_masks = tuple((m, tbl[n_comp % m]) for m, tbl in self.b_plates)
        tracks: List[Tuple[int, int]] = []
        b_cur, b_top, steps = 1, max(1, b_max - w + 1), 0

        for _ in range(700):
            if stop_ev.is_set() or b_cur > b_max:
                return None
            for b_start in ((b_cur, b_top) if b_top > b_cur + w else (b_cur,)):
                span = min(w, b_max - b_start + 1)
                if span <= 0:
                    continue
                rail = (1 << span) - 1
                for m, tiled in p_masks:
                    rail &= (tiled >> (b_start % m))
                for off in iter_set_bits(rail):
                    b_try = b_start + off
                    a2 = n_comp + ((b_try * b_try) << 1)
                    steps += 1
                    a_try = math.isqrt(a2)
                    if a_try * a_try == a2:
                        g0 = math.gcd(a_try, b_try)
                        if g0 > 1:
                            gn = math.gcd(g0, n_comp)
                            if 1 < gn < n_comp:
                                return {"factor": gn, "method": "TrackZ2_NonPrimitiveRay", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                            continue
                        pt = (a_try, b_try)
                        if pt not in tracks:
                            tracks.append(pt)
                            if len(tracks) >= 2:
                                (a1, b1), (a2_t, b2_t) = tracks[0], tracks[-1]
                                for cd in (abs(a1 * b2_t - a2_t * b1), a1 * b2_t + a2_t * b1):
                                    g = math.gcd(cd, n_comp)
                                    if 1 < g < n_comp:
                                        return {"factor": g, "method": "TrackZ2_CrossDet+SqrtPell", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
            b_cur += w
            b_top = max(1, b_top - w)
        return None


class Hilbert90QuadRotorFactorUnit:
    def __init__(self, d_rad: int, all_odd: Sequence[int], b1: int = 50000, b2: int = 450000) -> None:
        self.d_rad = d_rad
        self.b1 = b1
        self.p_stage1 = [2] + [p for p in all_odd if p <= b1]
        self.p_stage2 = [p for p in all_odd if b1 < p <= b2]
        self.gears = ((3, 1), (4, 3), (5, 2), (7, 3)) if d_rad == 2 else ((2, 1), (3, 2), (4, 1), (5, 2))
        self.label = "Hilbert90_Z[sqrt2]" if d_rad == 2 else "Orth90_Gaussian_Z[i]"

    def _mul_q(self, u: Tuple[int, int], v: Tuple[int, int], mod: int) -> Tuple[int, int]:
        d = self.d_rad
        return ((u[0] * v[0] + d * u[1] * v[1]) % mod, (u[0] * v[1] + u[1] * v[0]) % mod)

    def _pow_q(self, base: Tuple[int, int], exp: int, mod: int) -> Tuple[int, int]:
        r0, r1 = 1, 0
        b0, b1 = base
        d, e = self.d_rad, exp
        while e > 0:
            if e & 1:
                r0, r1 = (r0 * b0 + d * r1 * b1) % mod, (r0 * b1 + r1 * b0) % mod
            b0, b1 = (b0 * b0 + d * b1 * b1) % mod, ((b0 * b1) << 1) % mod
            e >>= 1
        return (r0, r1)

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        d = self.d_rad
        rotors: List[Tuple[int, int]] = []
        for a, b in self.gears:
            ng = (a * a - d * b * b) % n_comp
            g = math.gcd(ng, n_comp)
            if 1 < g < n_comp:
                return {"factor": g, "method": f"{self.label}_GearNorm", "steps": 1, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
            if g < n_comp:
                inv_ng = pow(ng, -1, n_comp)
                rotors.append((((a * a + d * b * b) * inv_ng) % n_comp, (2 * a * b * inv_ng) % n_comp))
        if not rotors:
            return None

        acc, steps = 1, 0
        for idx, q in enumerate(self.p_stage1, 1):
            if (idx & 15) == 0 and stop_ev.is_set():
                return None
            lim = max(self.b1, 1 << 20) if q == 2 else self.b1
            eh = q
            while eh * q <= lim:
                eh *= q
            for r_i in range(len(rotors)):
                un = self._pow_q(rotors[r_i], eh, n_comp)
                rotors[r_i] = un
                if un[1]:
                    acc = (acc * un[1]) % n_comp
            steps += 1
            if (idx & 63) == 0:
                g = math.gcd(acc, n_comp)
                if 1 < g < n_comp:
                    return {"factor": g, "method": f"{self.label}_Stage1(q<={q})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                if g == n_comp:
                    for uc in rotors:
                        g2 = math.gcd(uc[1], n_comp)
                        if 1 < g2 < n_comp:
                            return {"factor": g2, "method": f"{self.label}_Stage1", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                    acc = 1

        g = math.gcd(acc, n_comp)
        if 1 < g < n_comp:
            return {"factor": g, "method": f"{self.label}_Stage1_End", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}

        if not self.p_stage2 or stop_ev.is_set():
            return None
        u_base = rotors[0]
        u_sq = self._mul_q(u_base, u_base, n_comp)
        diff_cache: Dict[int, Tuple[int, int]] = {2: u_sq}
        cur_d = u_sq
        for de in range(4, 256, 2):
            cur_d = self._mul_q(cur_d, u_sq, n_comp)
            diff_cache[de] = cur_d

        prev_p = self.p_stage2[0]
        cur_u = self._pow_q(u_base, prev_p, n_comp)
        acc2 = cur_u[1] if cur_u[1] else 1
        for idx2, p_cur in enumerate(self.p_stage2[1:], 1):
            if (idx2 & 31) == 0 and stop_ev.is_set():
                return None
            gap = p_cur - prev_p
            sp = diff_cache.get(gap)
            if sp is None:
                sp = self._pow_q(u_base, gap, n_comp)
                diff_cache[gap] = sp
            cur_u = self._mul_q(cur_u, sp, n_comp)
            prev_p = p_cur
            if cur_u[1]:
                acc2 = (acc2 * cur_u[1]) % n_comp
            steps += 1
            if (idx2 & 255) == 0:
                g2 = math.gcd(acc2, n_comp)
                if 1 < g2 < n_comp:
                    return {"factor": g2, "method": f"{self.label}_Stage2(p<={p_cur})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                if g2 == n_comp:
                    g3 = math.gcd(cur_u[1], n_comp)
                    if 1 < g3 < n_comp:
                        return {"factor": g3, "method": f"{self.label}_Stage2", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                    acc2 = 1

        g2 = math.gcd(acc2, n_comp)
        if 1 < g2 < n_comp:
            return {"factor": g2, "method": f"{self.label}_Stage2_End", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
        return None


class Stage2BSGSMontgomeryECMUnit:
    def __init__(self, bank_id: int, stride_banks: int, all_odd: Sequence[int], rho_preamble_limit: int = 0) -> None:
        self.bank_id = bank_id
        self.stride_banks = stride_banks
        self.rho_preamble_limit = rho_preamble_limit
        self.all_odd_ecm = [p for p in all_odd if p <= 1600000]

        self.schedules: Dict[int, Tuple[int, int, List[int], int, int, Dict[int, Tuple[int, ...]]]] = {}
        for tier_id, (b1, b2) in ((1, (8000, 240000)), (2, (16000, 650000)), (3, (32000, 1600000))):
            pp1: List[int] = []
            for q in [2] + [p for p in self.all_odd_ecm if p <= b1]:
                eh = q
                while eh * q <= b1:
                    eh *= q
                pp1.append(eh)
            by_m: Dict[int, List[int]] = {}
            for p in self.all_odd_ecm:
                if b1 < p <= b2:
                    m = (p + 105) // 210
                    by_m.setdefault(m, []).append(abs(p - 210 * m))
            m_min, m_max = min(by_m), max(by_m)
            self.schedules[tier_id] = (b1, b2, pp1, m_min, m_max, {m: tuple(js) for m, js in by_m.items()})

    @staticmethod
    def _xadd(px: int, pz: int, qx: int, qz: int, dx: int, dz: int, n: int) -> Tuple[int, int]:
        u = ((px - pz) * (qx + qz)) % n
        v = ((px + pz) * (qx - qz)) % n
        upv, umv = u + v, u - v
        return (dz * upv * upv) % n, (dx * umv * umv) % n

    @staticmethod
    def _xdbl(px: int, pz: int, a24: int, n: int) -> Tuple[int, int]:
        u = ((px + pz) * (px + pz)) % n
        v = ((px - pz) * (px - pz)) % n
        diff = (u - v) % n
        return (u * v) % n, (diff * (v + a24 * diff)) % n

    @classmethod
    def _xmul(cls, k: int, px: int, pz: int, a24: int, n: int) -> Tuple[int, int]:
        if k == 1:
            return px, pz
        if k == 2:
            return cls._xdbl(px, pz, a24, n)
        r0x, r0z = px, pz
        r1x, r1z = cls._xdbl(px, pz, a24, n)
        for bit in range(k.bit_length() - 2, -1, -1):
            if (k >> bit) & 1:
                r0x, r0z = cls._xadd(r0x, r0z, r1x, r1z, px, pz, n)
                r1x, r1z = cls._xdbl(r1x, r1z, a24, n)
            else:
                r1x, r1z = cls._xadd(r0x, r0z, r1x, r1z, px, pz, n)
                r0x, r0z = cls._xdbl(r0x, r0z, a24, n)
        return r0x, r0z

    def _fast_brent_rho(self, n_comp: int, max_r: int, stop_ev, t0: float) -> Optional[Dict[str, object]]:
        iters = 0
        for c_off in (1, 3, 5):
            y, r, q_prod = 2, 1, 1
            while r <= max_r:
                if stop_ev.is_set():
                    return None
                x = y
                for _ in range(r):
                    y = (y * y + c_off) % n_comp
                k = 0
                while k < r:
                    if stop_ev.is_set():
                        return None
                    ys = y
                    ms = min(128, r - k)
                    for _ in range(ms):
                        y = (y * y + c_off) % n_comp
                        d = x - y
                        if d:
                            q_prod = (q_prod * abs(d)) % n_comp
                    iters += ms
                    g = math.gcd(q_prod, n_comp)
                    k += ms
                    if g > 1:
                        if g < n_comp:
                            return {"factor": g, "method": f"Toroid_BrentRho(c={c_off})", "steps": iters, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                        yb = ys
                        for _ in range(ms):
                            yb = (yb * yb + c_off) % n_comp
                            gb = math.gcd(abs(x - yb), n_comp)
                            if gb > 1:
                                if gb < n_comp:
                                    return {"factor": gb, "method": f"Toroid_BrentRho_BT(c={c_off})", "steps": iters, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                                break
                        break
                r <<= 1
        return None

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        nbits = n_comp.bit_length()
        if self.rho_preamble_limit > 0:
            r_lim = (1 << 16) if nbits <= 84 else (1 << 12)
            rho_hit = self._fast_brent_rho(n_comp, r_lim, stop_ev, t0)
            if rho_hit is not None or stop_ev.is_set():
                return rho_hit

        start_tier = 1 if nbits <= 94 else (2 if nbits <= 116 else 3)
        steps = 0
        sigma_cursor = 7 + self.bank_id

        for tier_id in range(start_tier, 4):
            b1, b2, pp1, m_min, m_max, s2_by_m = self.schedules[tier_id]
            curves_in_tier = 18 if tier_id == 1 else (32 if tier_id == 2 else 120)

            for _ in range(curves_in_tier):
                if stop_ev.is_set():
                    return None
                sigma = sigma_cursor
                sigma_cursor += self.stride_banks

                u = (sigma * sigma - 5) % n_comp
                v = (4 * sigma) % n_comp
                u3 = (u * u * u) % n_comp
                vmu = (v - u) % n_comp
                den = (16 * u3 * v) % n_comp
                g = math.gcd(den, n_comp)
                if 1 < g < n_comp:
                    return {"factor": g, "method": f"MontECM_B{self.bank_id}_Init(s={sigma})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                if g == n_comp:
                    continue
                a24 = ((vmu * vmu * vmu * (3 * u + v)) * pow(den, -1, n_comp)) % n_comp
                px, pz = u3, (v * v * v) % n_comp

                acc1, dead = 1, False
                for idx, eh in enumerate(pp1, 1):
                    if (idx & 15) == 0 and stop_ev.is_set():
                        return None
                    px, pz = self._xmul(eh, px, pz, a24, n_comp)
                    steps += 1
                    if pz:
                        acc1 = (acc1 * pz) % n_comp
                    if (idx & 127) == 0:
                        gz = math.gcd(acc1, n_comp)
                        if 1 < gz < n_comp:
                            return {"factor": gz, "method": f"MontECM_B{self.bank_id}_Stage1(s={sigma},B1={b1})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                        if gz == n_comp:
                            dead = True
                            break
                if dead:
                    continue
                gz = math.gcd(acc1, n_comp)
                if 1 < gz < n_comp:
                    return {"factor": gz, "method": f"MontECM_B{self.bank_id}_Stage1(s={sigma},B1={b1})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                if pz == 0 or gz == n_comp:
                    continue

                q2x, q2z = self._xdbl(px, pz, a24, n_comp)
                q3x, q3z = self._xadd(q2x, q2z, px, pz, px, pz, n_comp)
                babies: Dict[int, Tuple[int, int]] = {1: (px, pz), 3: (q3x, q3z)}
                prev2, prev1 = (px, pz), (q3x, q3z)
                for j_odd in range(5, 105, 2):
                    nxt = self._xadd(prev1[0], prev1[1], q2x, q2z, prev2[0], prev2[1], n_comp)
                    if math.gcd(j_odd, 210) == 1:
                        babies[j_odd] = nxt
                    prev2, prev1 = prev1, nxt

                wx, wz = self._xmul(210, px, pz, a24, n_comp)
                gm_prev = self._xmul(210 * (m_min - 1), px, pz, a24, n_comp)
                gm_cur = self._xmul(210 * m_min, px, pz, a24, n_comp)

                acc2 = 1
                for step_m, m_val in enumerate(range(m_min, m_max + 1), 1):
                    if (step_m & 31) == 0 and stop_ev.is_set():
                        return None
                    js = s2_by_m.get(m_val)
                    if js is not None:
                        gx, gz_c = gm_cur
                        for j_c in js:
                            bx, bz = babies[j_c]
                            cross = (gx * bz - gz_c * bx) % n_comp
                            if cross:
                                acc2 = (acc2 * cross) % n_comp
                    steps += 1
                    if (step_m & 127) == 0:
                        g2 = math.gcd(acc2, n_comp)
                        if 1 < g2 < n_comp:
                            return {"factor": g2, "method": f"MontECM_B{self.bank_id}_Stage2_BSGS(s={sigma},p<={m_val*210})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                        if g2 == n_comp:
                            break
                    gm_nxt = self._xadd(gm_cur[0], gm_cur[1], wx, wz, gm_prev[0], gm_prev[1], n_comp)
                    gm_prev, gm_cur = gm_cur, gm_nxt

                g2 = math.gcd(acc2, n_comp)
                if 1 < g2 < n_comp:
                    return {"factor": g2, "method": f"MontECM_B{self.bank_id}_Stage2_BSGS(s={sigma},B2={b2})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
        return None


# ------------------------------------------------------------------------------
# SECTION 6: PERSISTENT DUAL-MODE SISO WORKER & UNIFIED TRANSCEIVER CONTROLLER
# ------------------------------------------------------------------------------
UNIFIED_7CORE_TOPOLOGY = (
    (0, "Core0_Phi0[Sec7|CoinFermat]", ("SECTOR", 7, None), ("COIN_FERMAT", 0)),
    (1, "Core1_Phi2[Sec1|TrackZ2]", ("SECTOR", 1, None), ("TRACK_Z2", 0)),
    (2, "Core2_Phi6[Orth1|Hilbert90Z2]", ("SECTOR", 1, 2), ("HILBERT90", 2)),
    (3, "Core3_Phi1[Sec3|GaussianZi]", ("SECTOR", 3, None), ("HILBERT90", -1)),
    (4, "Core4_Phi3[Sec5|Rho+MontECM_C]", ("SECTOR", 5, None), ("RHO_PLUS_ECM", 2)),
    (5, "Core5_Phi5[KeyA|MontECM_S2_A]", ("KEYSTONE", 0, None), ("STAGE2_ECM", 0)),
    (6, "Core6_Phi7[KeyB|MontECM_S2_B]", ("KEYSTONE", 1, None), ("STAGE2_ECM", 1)),
)


def unified_siso_worker_loop(
    slot_idx: int,
    core_name: str,
    mint_role: Tuple[str, int, Optional[int]],
    factor_role: Tuple[str, int],
    cmd_q: mp.Queue,
    out_q: mp.Queue,
    stop_ev,
) -> None:
    tb = time.perf_counter_ns()
    all_odd_master = fast_odd_primes_upto(1600000)
    odd_524k = [p for p in all_odd_master if p <= 524288]

    m_type, m_param, m_force = mint_role
    mint_unit = SectorMintUnit(m_param, odd_524k) if m_type == "SECTOR" else KeystoneMintUnit(m_param, odd_524k)

    f_type, f_param = factor_role
    if f_type == "COIN_FERMAT":
        factor_unit = CoinSorterFermatFactorUnit()
    elif f_type == "TRACK_Z2":
        factor_unit = TrackZ2SqrtPellFactorUnit()
    elif f_type == "HILBERT90":
        factor_unit = Hilbert90QuadRotorFactorUnit(f_param, odd_524k)
    elif f_type == "RHO_PLUS_ECM":
        factor_unit = Stage2BSGSMontgomeryECMUnit(2, 3, all_odd_master, rho_preamble_limit=1)
    else:
        factor_unit = Stage2BSGSMontgomeryECMUnit(f_param, 3, all_odd_master, rho_preamble_limit=0)

    out_q.put(("READY", slot_idx, core_name, os.getpid(), ((time.perf_counter_ns() - tb) // 1_000_000)))

    while True:
        msg = cmd_q.get()
        if msg is None or msg[0] == "STOP":
            break
        mode = msg[0]
        if mode == "MINT":
            _, req_id, target_bits = msg
            res = mint_unit.solve(target_bits, m_force) if m_type == "SECTOR" else mint_unit.solve(target_bits)
            out_q.put(("MINT_DONE", req_id, m_type, m_param, res))
        elif mode == "MINT_RACE":
            _, req_id, target_bits = msg
            res = mint_unit.solve(target_bits, m_force, race_stop_ev=stop_ev) if m_type == "SECTOR" else mint_unit.solve(target_bits, race_stop_ev=stop_ev)
            if res is not None:
                res["core_name"] = core_name
            out_q.put(("RACE_DONE", req_id, core_name, res))
        elif mode == "FACTOR":
            _, req_id, n_comp = msg
            res = factor_unit.solve(n_comp, stop_ev)
            if res is not None:
                res["core_name"] = core_name
                res["pid"] = os.getpid()
            out_q.put(("FACTOR_DONE", req_id, core_name, res))


class DQFMasterTransceiverV44:
    """
    Consolidated Standalone 7-Core SISO Transceiver (`v4.4`):
    - `mint_all_6_primes(bits)`      : Parallel all-sector + lower-prime factoring (`256b..2048b+`)
    - `mint_first_lock_prime(bits)`  : 7-Core First-Lock Race for `4,096-bit` primes (`85.33:1` wire ratio!)
    - `decode_wire_descriptor(blob)` : Sub-millisecond deterministic 48b -> 2048b/4096b reconstruction
    - `factor_composite(N)`          : 7-Core Multi-Geometry + 3-Way Striped Wheel-210 BSGS Stage-2 ECM
    """

    def __init__(self, primorial_gate_limit: int = 262144) -> None:
        self._tumblers, self._p_drum = build_universal_axial_tumblers()
        self.primorial_gate = prod_tree(fast_odd_primes_upto(primorial_gate_limit))

        self._req_id = 0
        self.stop_ev = mp.Event()
        self.cmd_queues: Dict[str, mp.Queue] = {}
        self.out_q: mp.Queue = mp.Queue()
        self.procs: List[Tuple[str, mp.Process]] = []
        self.boot_ledger: List[Tuple[int, str, int, float]] = []

        for slot_i, c_name, m_role, f_role in UNIFIED_7CORE_TOPOLOGY:
            cq: mp.Queue = mp.Queue()
            p = mp.Process(
                target=unified_siso_worker_loop,
                args=(slot_i, c_name, m_role, f_role, cq, self.out_q, self.stop_ev),
                name=c_name,
                daemon=True,
            )
            p.start()
            self.cmd_queues[c_name] = cq
            self.procs.append((c_name, p))

        for _ in range(len(UNIFIED_7CORE_TOPOLOGY)):
            tag, slot_i, c_name, pid, b_ms = self.out_q.get()
            assert tag == "READY"
            self.boot_ledger.append((slot_i, c_name, pid, b_ms))
        self.boot_ledger.sort(key=lambda x: x[0])

    def decode_wire_descriptor(self, blob: bytes) -> int:
        """Deterministically reconstruct & verify any 48-bit Chiral16 prime descriptor in < 0.2 ms!"""
        tag16 = int.from_bytes(blob[:2], "big")
        hdr = blob[2]
        is_ks = bool((hdr >> 4) & 1)
        pos = 3
        target_bits, pos = dqf._decode_uleb128(blob, pos)
        t_step, _ = dqf._decode_uleb128(blob, pos)
        half_b = target_bits >> 1
        odd_t = (target_bits & 1) == 1
        x_base = beam_base_x(half_b, odd_t)

        if is_ks:
            k_idx = hdr & 7
            is_rev = bool((hdr >> 3) & 1)
            _, q_low, tr_low, r_q2 = ALL_8_KEYSTONES[k_idx]
            q2 = q_low * q_low
            x, st = x_base, 2
            while x % q2 != r_q2:
                x += st
            st *= q2
            for q in DRUM_PRIMES:
                if q == q_low:
                    continue
                if (q & 7) in (1, 7):
                    rt = pow(2, (q + 1) >> 2, q) if (q & 7) == 7 else dqf.sqrt_mod_p(2, q)
                    assert rt is not None
                    while (x % q) in (rt, q - rt):
                        x += st
                st *= q
            xt = (x - t_step * st) if is_rev else (x + t_step * st)
            quo_pt, rem_pt = dqf.divmod_z2((xt, 1), tr_low)
            assert rem_pt == (0, 0)
            tr_q = dqf.reduce_to_track(*quo_pt)
            assert dqf.compute_chiral16_tag(*tr_q) == tag16
            return dqf.norm_z2(tr_q)

        ph_id = hdr & 3
        sec_id = (((hdr >> 2) & 3) << 1) | 1
        if ph_id in (0, 1):
            xl = spin_lock_axial(x_base, self._tumblers)
            xh = (xl + t_step * self._p_drum) if ph_id == 0 else (xl - t_step * self._p_drum)
            q4 = {7: (xh, 0, 1, 0), 1: (xh, 0, 2, 0), 3: (xh, 6, 6, 1), 5: (xh, 0, 5, 3)}[sec_id]
            t_pt = (xh, 1)
        else:
            k_rim = half_b + (1 if odd_t else 0)
            xo = ((1 << k_rim) + 1) if ph_id == 2 else ((1 << k_rim) - 1)
            z_i = (1 << (k_rim - 1)) - (1 if sec_id in (3, 7) else 2)
            zl, p_orth = spin_lock_orth_z(xo, z_i)
            zc = zl - t_step * p_orth
            yo = 0 if sec_id in (1, 7) else 2
            q4 = (xo, yo, zc, 0)
            t_pt = (xo, zc)
        mix = ((ph_id << 2) | ((sec_id >> 1) & 3)) * 0x9E37
        assert ((dqf.compute_chiral16_tag(*t_pt) ^ mix) & 0xFFFF) == tag16
        return dqf.norm_split_quat(q4)

    def mint_all_6_primes(self, target_bits: int = 256) -> Dict[str, object]:
        t0 = time.perf_counter_ns()
        self._req_id += 1
        req_id = self._req_id
        for cq in self.cmd_queues.values():
            cq.put(("MINT", req_id, target_bits))

        by_sector: Dict[int, Dict[str, object]] = {}
        lower_by_bank: Dict[int, Dict[str, object]] = {}
        replies, wall_done_ms = 0, 0

        while replies < len(UNIFIED_7CORE_TOPOLOGY):
            msg = self.out_q.get()
            if msg[0] != "MINT_DONE" or msg[1] != req_id:
                continue
            replies += 1
            _, _, m_type, m_param, res = msg
            if m_type == "SECTOR":
                if m_param not in by_sector:
                    assert self.decode_wire_descriptor(res["descriptor"]) == res["prime"]
                    by_sector[m_param] = res
            else:
                if m_param not in lower_by_bank:
                    assert self.decode_wire_descriptor(res["descriptor"]) == res["prime"]
                    lower_by_bank[m_param] = res
            if wall_done_ms == 0 and len(by_sector) == 4 and len(lower_by_bank) == 2:
                wall_done_ms = ((time.perf_counter_ns() - t0) // 1_000_000)

        if wall_done_ms == 0:
            wall_done_ms = ((time.perf_counter_ns() - t0) // 1_000_000)
        lower_factored = [lower_by_bank[0], lower_by_bank[1]]
        all_6 = [by_sector[1], by_sector[3], by_sector[5], by_sector[7]] + lower_factored
        sum_cpu = sum(x["worker_ms"] for x in all_6)
        return {
            "target_bits": target_bits, "wall_ms": wall_done_ms,
            "effective_ms_per_prime": wall_done_ms // 6,
            "parallel_speedup": sum_cpu / max(1, wall_done_ms),
            "total_mr": sum(x["mr_calls"] for x in all_6),
            "by_sector": by_sector, "lower_factored": lower_factored,
        }

    def mint_first_lock_prime(self, target_bits: int = 4096) -> Dict[str, object]:
        """
        7-Core First-Lock Prime Race (ideal for `4,096-bit` primes!):
        Fires all 7 dedicated SISO cores simultaneously; the instant ANY core certifies a
        `target_bits` prime, `stop_ev.set()` trips the Hardware Breaker across the other 6 cores!
        """
        t0 = time.perf_counter_ns()
        self.stop_ev.clear()
        self._req_id += 1
        req_id = self._req_id
        # Launch the 5 direct-sector SISO cores (`Sec 7, Sec 1 Axial, Sec 1 Orth, Sec 3, Sec 5`)
        direct_cores = [c_name for _, c_name, (mt, _, _), _ in UNIFIED_7CORE_TOPOLOGY if mt == "SECTOR"]
        for c_name in direct_cores:
            self.cmd_queues[c_name].put(("MINT_RACE", req_id, target_bits))

        winner: Optional[Dict[str, object]] = None
        wall_hit_ms = 0
        replies = 0
        while replies < len(direct_cores):
            msg = self.out_q.get()
            if msg[0] != "RACE_DONE" or msg[1] != req_id:
                continue
            replies += 1
            _, _, _, res = msg
            if winner is None and res is not None:
                self.stop_ev.set()
                assert self.decode_wire_descriptor(res["descriptor"]) == res["prime"]
                winner = res
                wall_hit_ms = ((time.perf_counter_ns() - t0) // 1_000_000)

        assert winner is not None
        winner["wall_ms"] = wall_hit_ms
        winner["compression_ratio"] = winner["bits"] // max(1, int(winner["wire_bits"]))
        return winner

    def _resolve_tracks(self, f1: int, f2: int) -> Dict[int, Optional[Tuple[int, int]]]:
        return {
            f: (fast_cornacchia_half_euclid(f) if ((f & 7) in (1, 7) and fast_certify_bpsw_discrete(f)) else None)
            for f in (f1, f2)
        }

    def factor_composite(self, n_comp: int) -> Dict[str, object]:
        t0 = time.perf_counter_ns()
        if (n_comp & 1) == 0:
            return {"n": n_comp, "bits": n_comp.bit_length(), "factors": (2, n_comp >> 1), "winning_core": "Master_Parity", "method": "Even", "pid": os.getpid(), "wall_ms": 0, "factor_tracks_2d": {}}

        g0 = math.gcd(n_comp, self.primorial_gate)
        if 1 < g0 < n_comp:
            f1, f2 = sorted((g0, n_comp // g0))
            return {
                "n": n_comp, "bits": n_comp.bit_length(), "factors": (f1, f2),
                "winning_core": "Master_PrimorialGate", "method": "Primorial_262K_GCD",
                "pid": os.getpid(), "wall_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                "factor_tracks_2d": self._resolve_tracks(f1, f2),
            }

        self.stop_ev.clear()
        self._req_id += 1
        req_id = self._req_id
        for cq in self.cmd_queues.values():
            cq.put(("FACTOR", req_id, n_comp))

        winner: Optional[Dict[str, object]] = None
        wall_hit_ms, replies = 0, 0
        while replies < len(UNIFIED_7CORE_TOPOLOGY):
            msg = self.out_q.get()
            if msg[0] != "FACTOR_DONE" or msg[1] != req_id:
                continue
            replies += 1
            _, _, _, res = msg
            if winner is None and res is not None:
                g = int(res["factor"])
                if 1 < g < n_comp and (n_comp % g) == 0:
                    self.stop_ev.set()
                    winner = res
                    wall_hit_ms = ((time.perf_counter_ns() - t0) // 1_000_000)

        if winner is None:
            raise RuntimeError(f"All 7 SISO Factoring Cores exhausted bounds on N={n_comp}")
        g = int(winner["factor"])
        f1, f2 = sorted((g, n_comp // g))
        assert f1 * f2 == n_comp
        return {
            "n": n_comp, "bits": n_comp.bit_length(), "factors": (f1, f2),
            "winning_core": winner["core_name"], "pid": winner["pid"],
            "method": winner["method"], "steps": winner["steps"],
            "wall_ms": wall_hit_ms, "factor_tracks_2d": self._resolve_tracks(f1, f2),
        }

    def close(self) -> None:
        self.stop_ev.set()
        for cq in self.cmd_queues.values():
            cq.put(("STOP",))
        for _, p in self.procs:
            p.join(timeout=2)

    def __enter__(self) -> "DQFMasterTransceiverV44":
        return self

    def __exit__(self, exc_type, exc, tb) -> None:
        self.close()


def _next_safe_prime(start_odd: int) -> int:
    q = start_odd | 1
    while True:
        if fast_certify_bpsw_discrete(q):
            p = (q << 1) + 1
            if fast_certify_bpsw_discrete(p):
                return p
        q += 2


def _build_v44_factor_suite() -> List[Tuple[str, int, Tuple[int, int]]]:
    cases: List[Tuple[str, int, Tuple[int, int]]] = []

    p256 = (1 << 255) + 957
    while not fast_certify_bpsw_discrete(p256): p256 += 2
    q256 = p256 + (1 << 133) + 4096
    while not fast_certify_bpsw_discrete(q256): q256 += 2
    cases.append(("512b Near-Cone RSA-Shape (|p-q|~2^133)", p256 * q256, (p256, q256)))

    q128 = (1 << 127) + 145
    while not fast_certify_bpsw_discrete(q128): q128 += 2
    p128_3x = 3 * q128 + 24002
    while not fast_certify_bpsw_discrete(p128_3x): p128_3x += 2
    cases.append(("258b DQF Harmonic 3:1 Ratio Semiprime", p128_3x * q128, (q128, p128_3x)))

    sc = (1 << 18) * (3**6) * (5**3) * 7 * 11 * 13 * 17 * 19 * 23
    mm = 29
    while not fast_certify_bpsw_discrete(sc * mm - 1): mm += 2
    q_safe80 = _next_safe_prime(1 << 80)
    cases.append(("164b Inert (p+1)-Smooth Semiprime", (sc * mm - 1) * q_safe80, tuple(sorted((sc * mm - 1, q_safe80)))))

    bs2 = (1 << 16) * (3**5) * 5 * 7 * 11 * 13 * 17 * 179429
    ks2 = 3
    while not fast_certify_bpsw_discrete(bs2 * ks2 + 1): ks2 += 2
    cases.append(("162b Hilbert-90 Stage-2 Semiprime", (bs2 * ks2 + 1) * q_safe80, tuple(sorted((bs2 * ks2 + 1, q_safe80)))))

    sp44_a, sp44_b = _next_safe_prime((1 << 42) + 777777), _next_safe_prime((1 << 43) + 3333333)
    cases.append(("88b Dual-Safe-Prime Semiprime", sp44_a * sp44_b, (sp44_a, sp44_b)))

    sp56_a, sp56_b = _next_safe_prime((1 << 54) + 1357911), _next_safe_prime((1 << 55) + 2468101)
    cases.append(("112b Hard Dual-Safe-Prime (Stage-2 ECM)", sp56_a * sp56_b, (sp56_a, sp56_b)))

    sp60_a, sp60_b = _next_safe_prime((1 << 58) + 314159), _next_safe_prime((1 << 59) + 2718281)
    cases.append(("120b Hard Dual-Safe-Prime (Stage-2 ECM)", sp60_a * sp60_b, (sp60_a, sp60_b)))

    sp64_a, sp64_b = _next_safe_prime((1 << 62) + 1357913), _next_safe_prime((1 << 63) + 2468107)
    cases.append(("128b Hard Dual-Safe-Prime (Stage-2 ECM)", sp64_a * sp64_b, (sp64_a, sp64_b)))

    return cases


if __name__ == "__main__":
    mp.freeze_support()
    t_boot = time.perf_counter_ns()
    with DQFMasterTransceiverV44() as trx:
        boot_ms = ((time.perf_counter_ns() - t_boot) // 1_000_000)
        print("=" * 124)
        print(
            f" DQF-V7 v4.4 :: STANDALONE SINGLE-FILE 7-CORE SISO MASTER TRANSCEIVER (256b..4096b MINT + 128b S2-ECM) "
            f"[Boot: {boot_ms:.1f} ms]"
        )
        print("=" * 124)
        for slot_i, c_name, pid, b_ms in trx.boot_ledger:
            print(f"   [LOCKED SISO CORE {slot_i}] {c_name:<35s} | PID={pid:<7d} | Boot={b_ms:5.1f} ms")

        print("-" * 124)
        print(" [MODE A] PARALLEL 48-BIT WIRE-COMPRESSED ALL-SECTOR PRIME MINTING (256b, 512b, 1024b, 2048b):")
        m2048 = None
        for bits in (256, 512, 1024, 2048):
            m_res = trx.mint_all_6_primes(target_bits=bits)
            if bits == 2048:
                m2048 = m_res
            wires = [m_res["by_sector"][s]["wire_bits"] for s in (1, 3, 5, 7)] + [k["wire_bits"] for k in m_res["lower_factored"]]
            print(
                f"   {bits:4d}-bit (6 Certified Primes) | Wall: {m_res['wall_ms']:7.2f} ms ({m_res['effective_ms_per_prime']:6.2f} ms/p) | "
                f"Multicore Gain: {m_res['parallel_speedup']:4.2f}x | MR={m_res['total_mr']:3d} | Wires={wires}b"
            )

        print("-" * 124)
        print(" [MODE B] 7-CORE FIRST-LOCK 4,096-BIT PRIME RACE (512-BYTE PRIME -> 6-BYTE / 48-BIT WIRE DESCRIPTOR):")
        p4096 = trx.mint_first_lock_prime(target_bits=4096)
        print(
            f"   4096-bit Certified Prime      | Wall: {p4096['wall_ms']:7.2f} ms | Winner: {p4096['core_name']} (Sec {p4096['sector']}, t={p4096['t_step']}, {p4096['phase']}) | "
            f"Wire: {p4096['wire_bits']}b ({p4096['compression_ratio']:.2f}:1 Compression!)"
        )

        print("-" * 124)
        print(" [MODE C] ALICE -> BOB 12-BYTE (96-BIT) WIRE PAYLOAD -> 4,096-BIT MODULUS RECONSTRUCTION:")
        assert m2048 is not None
        wire_packet_12B = m2048["by_sector"][7]["descriptor"] + m2048["by_sector"][1]["descriptor"]
        t_rx = time.perf_counter_ns()
        p_bob = trx.decode_wire_descriptor(wire_packet_12B[:6])
        q_bob = trx.decode_wire_descriptor(wire_packet_12B[6:])
        n_4096_mod = p_bob * q_bob
        rx_ms = ((time.perf_counter_ns() - t_rx) // 1_000_000)
        assert p_bob == m2048["by_sector"][7]["prime"] and q_bob == m2048["by_sector"][1]["prime"]
        print(
            f"   Alice Wire Frame: {wire_packet_12B.hex()} ({len(wire_packet_12B)} bytes / {len(wire_packet_12B)*8} bits) -> "
            f"Bob Reconstructed {n_4096_mod.bit_length()}-bit Modulus N=p*q in {rx_ms:.3f} ms ({n_4096_mod.bit_length()/(len(wire_packet_12B)*8):.2f}:1 Ratio!)"
        )

        print("-" * 124)
        print(" [MODE D] PARALLEL 7-CORE COMPOSITE FACTORING + STAGE-2 BSGS (D=210) MONTGOMERY ECM (88b..512b):")
        for label, n_val, expected in _build_v44_factor_suite():
            f_res = trx.factor_composite(n_val)
            assert f_res["factors"] == expected, f"Mismatch on {label}"
            tr_cnt = sum(1 for v in f_res["factor_tracks_2d"].values() if v is not None)
            print(
                f"   {label:<39s} | {f_res['bits']:3d}b | Wall: {f_res['wall_ms']:7.2f} ms | "
                f"{f_res['winning_core']:<33s} | {f_res['method']} [{tr_cnt}/2 2D-Tr]"
            )
        print("=" * 124)
