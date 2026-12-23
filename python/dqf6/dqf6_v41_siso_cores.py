#!/usr/bin/env python3
"""
dqf6_v41_siso_cores.py :: Dedicated Single-Function SISO Worker Cores (v4.1)
============================================================================
Part 1 of 2 of the DQF-V7 Multicore SISO Engine (`v4.1`).
Place alongside `dqf6_core.py` and `dqf6_v34_primitives.py`.

Implements DQF-V7 Sections 18.2 (Interleaved Cyclotomic Array), 20.1 (Modular SISO
Transfer Rule), and 21.1 (Write-Once, Lock-Baseline Configuration):
 - Each physical worker process compiles ONLY the modular plates for its ONE assigned
   mathematical transfer function at startup (`~35-60 ms` lightweight boot on Windows
   `spawn`, zero redundant tables across cores!) and stays resident across calls:
     * `CORE_SEC7`  (`Phi_0`): Canonical 2D Split Sector `7 mod 8` (`x^2 - 2` + `270°` Orth-)
     * `CORE_SEC1`  (`Phi_2`): Canonical 2D Split Sector `1 mod 8` (`x^2 - 8` + `*3 -> 90°` Orth+)
     * `CORE_SEC3`  (`Phi_1`): 4D Quaternion Sector `3 mod 8` (`(x,6,6,1) -> x^2 - 38`)
     * `CORE_SEC5`  (`Phi_3`): 4D Quaternion Sector `5 mod 8` (`(x,0,5,3) -> x^2 - 68`)
     * `CORE_KEY_A` (`Phi_5`): Lower-Prime 2D Factoring Bank A (`7~(3,1), 17~(5,2), 23~(5,1), 31~(7,3)`)
     * `CORE_KEY_B` (`Phi_7`): Lower-Prime 2D Factoring Bank B (`41~(7,2), 47~(7,1), 71~(11,5), 73~(9,2)`)
"""

from __future__ import annotations
import math
import multiprocessing as mp
import os
import time
from typing import Dict, List, Optional, Sequence, Tuple

import dqf6_core as dqf
from dqf6_v34_primitives import (
    QR19_MASK,
    beam_base_x,
    fast_certify_bpsw_discrete,
    fast_odd_primes_upto,
    prod_tree,
)

QR17_MASK: int = sum(1 << ((k * k) % 17) for k in range(1, 9))
DRUM_PRIMES: Tuple[int, ...] = (
    7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73
)
ORTH_DRUM_PRIMES: Tuple[int, ...] = (3, 5) + DRUM_PRIMES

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


def iter_set_bits(mask: int) -> List[int]:
    out: List[int] = []
    tmp = mask
    while tmp:
        lsb = tmp & -tmp
        out.append(lsb.bit_length() - 1)
        tmp ^= lsb
    return out


def pack_v41_siso_descriptor(
    phase_or_key: int,
    sector_or_dir: int,
    is_keystone: bool,
    target_bits: int,
    t_step: int,
    tag16: int,
) -> bytes:
    """Self-Framing 48-Bit Wire Descriptor identical across all 6 SISO cores."""
    if is_keystone:
        hdr = (phase_or_key & 7) | ((sector_or_dir & 1) << 3) | (1 << 4)
    else:
        hdr = (phase_or_key & 3) | (((sector_or_dir >> 1) & 3) << 2)
    body = dqf._encode_uleb128(target_bits) + dqf._encode_uleb128(t_step)
    return tag16.to_bytes(2, "big") + bytes([hdr]) + body


def build_universal_axial_tumblers() -> Tuple[List[Tuple[int, int, int, int]], int]:
    """Build universal 18-tumbler (`7..73`, `P_drum` = 92b) rotary drum metadata."""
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


class SingleSectorSISOCore:
    """
    Write-Once Locked SISO Core for ONE specific sector `sector_id in {1, 3, 5, 7}`!
    Compiles ONLY the modular roots & primorial guard belonging to its single sector!
    """

    def __init__(
        self,
        sector_id: int,
        width: int = 64,
        gauge_limit: int = 131072,
        primorial_limit: int = 524288,
    ) -> None:
        self.sector_id = sector_id
        self.w = width
        self.ones = (1 << width) - 1
        self.tumblers, self.p_drum = build_universal_axial_tumblers()
        self.p_orth = 2 * math.prod(ORTH_DRUM_PRIMES)

        self.c_off, self.yq, self.zq, self.wq = {
            7: (-2, 0, 1, 0),
            1: (-8, 0, 2, 0),
            3: (-38, 6, 6, 1),
            5: (-68, 0, 5, 3),
        }[sector_id]

        all_odd = fast_odd_primes_upto(max(gauge_limit, primorial_limit))
        outer_le = [p for p in all_odd if 73 < p <= gauge_limit]
        outer_hi = [p for p in all_odd if p > gauge_limit]

        # Build ONLY this sector's outer batches!
        self.batches: List[Tuple[int, Tuple[Tuple[int, int, int, int, int], ...]]] = []
        self.orth_gauges: List[Tuple[int, int, int]] = []  # `(q, h_rt2, inv_po)` for split sectors 1 & 7
        cur_g = []
        cur_p = 1

        for p in outer_le:
            rem8 = p & 7
            rt_val: Optional[int] = None
            if sector_id in (1, 7):
                if rem8 in (1, 7):
                    rt2 = pow(2, (p + 1) >> 2, p) if rem8 == 7 else dqf.sqrt_mod_p(2, p)
                    assert rt2 is not None
                    rt_val = rt2 if sector_id == 7 else ((rt2 << 1) % p)
                    h_rt2 = (rt2 * ((p + 1) >> 1)) % p
                    self.orth_gauges.append((p, h_rt2, pow(self.p_orth % p, -1, p)))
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

        # Build ONLY this sector's high primorial GCD guard!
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
        self.prim_guard: int = prod_tree(hi_filt)
        self.gauge_count: int = len(cur_g) + sum(len(g) for _, g in self.batches) + len(hi_filt)

    def _plate_lim(self, target_bits: int, tot: int) -> int:
        if target_bits < 400:
            return min(28, tot)
        if target_bits < 768:
            return min(210, tot)
        return tot

    def solve(self, target_bits: int, force_orth_phase: Optional[int] = None) -> Dict[str, object]:
        """Execute ONE dedicated sector solve (with Tick-3 `*3` Rhombic Orthogonal Pivot!)."""
        t0 = time.perf_counter_ns()
        half_b = target_bits >> 1
        odd_t = (target_bits & 1) == 1
        x_base = beam_base_x(half_b, odd_t)
        x_locked = spin_lock_axial(x_base, self.tumblers)
        pg = self.prim_guard if target_bits >= 768 else 1
        w = self.w
        ones = self.ones

        # Optional forced orthogonal phase (`2 = 90° Fermat`, `3 = 270° Mersenne`) for 4-Core Single-Prime Race!
        k_rim = half_b + (1 if odd_t else 0)
        x_90, x_270 = (1 << k_rim) + 1, (1 << k_rim) - 1
        z_top = 1 << (k_rim - 1)
        z_init = (z_top - 1) if self.sector_id in (3, 7) else (z_top - 2)

        mr_calls = 0
        gcd_cuts = 0
        ring_state: List[List[int]] = []
        ax_rev = 0
        orth_rev = 0
        z_locks: Optional[Dict[int, int]] = None

        while True:
            # --- LOBE 1 (`8'`): Axial Rotary Drum Revolution (skipped if `force_orth_phase` set) ---
            if force_orth_phase is None:
                t_base = ax_rev * w
                rf = ones
                rr = (ones & ~1) if ax_rev == 0 else ones
                df = dr = 0
                if ax_rev == 0:
                    lim = self._plate_lim(target_bits, len(self.batches))
                    for idx_b in range(lim):
                        m_b, grp = self.batches[idx_b]
                        xb = x_locked % m_b
                        for q, inv_p, rt, st_q, w_mod in grp:
                            xm = xb % q
                            i1 = ((rt - xm) * inv_p) % q
                            i2 = ((q - rt - xm) * inv_p) % q
                            r1 = (q - i1) if i1 else 0
                            r2 = (q - i2) if i2 else 0
                            ring_state.append([q, st_q, w_mod, i1, i2, r1, r2])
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
                            blob = pack_v41_siso_descriptor(ph_id, self.sector_id, False, target_bits, t_step, tag16)
                            return {
                                "sector": self.sector_id, "phase": PHASE_LABELS[ph_id],
                                "t_step": t_step, "bits": cand.bit_length(), "prime": cand,
                                "quat_4d": (xh, self.yq, self.zq, self.wq),
                                "wire_bits": len(blob) * 8, "descriptor": blob,
                                "mr_calls": mr_calls, "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                "pid": os.getpid(),
                            }

            # --- TICK 3 (`*3`) BREAKER -> `+ *2` (`90°`) ORTHOGONAL RETURN (`&,`) ---
            if self.sector_id in (1, 7):
                phs = (force_orth_phase,) if force_orth_phase in (2, 3) else (2, 3)
                if z_locks is None:
                    z_locks = {}
                    for ph in phs:
                        xo = x_90 if ph == 2 else x_270
                        z_locks[ph] = spin_lock_orth_z(xo, z_init)[0]
                ot_base = orth_rev * w
                orth_rev += 1
                lim_o = self._plate_lim(target_bits, len(self.orth_gauges) // 4 + 1) * 4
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
                            blob = pack_v41_siso_descriptor(ph, self.sector_id, False, target_bits, t_step, tag16)
                            return {
                                "sector": self.sector_id, "phase": PHASE_LABELS[ph],
                                "t_step": t_step, "bits": cand.bit_length(), "prime": cand,
                                "quat_4d": (xo, 0, zc, 0),
                                "wire_bits": len(blob) * 8, "descriptor": blob,
                                "mr_calls": mr_calls, "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                "pid": os.getpid(),
                            }


class KeystoneBankSISOCore:
    """
    Write-Once Locked SISO Core for ONE Lower-Prime Factoring Bank (`bank_id in {0, 1}`):
    - `bank_id = 0` (`CORE_KEY_A`): Keystones `{7~(3,1), 17~(5,2), 23~(5,1), 31~(7,3)}`
    - `bank_id = 1` (`CORE_KEY_B`): Keystones `{41~(7,2), 47~(7,1), 71~(11,5), 73~(9,2)}`
    Solves `count = 1` certified lower-prime-factored 2D prime concurrently with the 4 sector cores!
    """

    def __init__(
        self,
        bank_id: int,
        width: int = 32,
        gauge_limit: int = 131072,
        primorial_limit: int = 524288,
    ) -> None:
        self.bank_id = bank_id
        self.w = width
        self.ones = (1 << width) - 1
        self.keystones = ALL_8_KEYSTONES[0::2] if bank_id == 0 else ALL_8_KEYSTONES[1::2]
        _, self.p_drum = build_universal_axial_tumblers()

        all_odd = fast_odd_primes_upto(max(gauge_limit, primorial_limit))
        split_le = [p for p in all_odd if 73 < p <= gauge_limit and (p & 7) in (1, 7)]
        split_hi = [p for p in all_odd if p > gauge_limit and (p & 7) in (1, 7)]
        q_list = [qk for _, qk, _, _ in self.keystones]

        self.batches: List[Tuple[int, Tuple[Tuple[int, int, int, Tuple[int, int, int, int]], ...]]] = []
        cur_g = []
        cur_p = 1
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

        self.prim_guard: int = prod_tree(split_hi)

    def _spin_pin(self, x_base: int, q_pin: int, r_mod_q2: int) -> Tuple[int, int]:
        q2 = q_pin * q_pin
        x = x_base
        stride = 2
        r = x % q2
        sm = 2 % q2
        c0 = 0
        while r != r_mod_q2:
            r += sm
            if r >= q2:
                r -= q2
            c0 += 1
        if c0:
            x += c0 * stride
        stride *= q2

        for q in DRUM_PRIMES:
            if q == q_pin:
                continue
            if (q & 7) in (1, 7):
                rt = pow(2, (q + 1) >> 2, q) if (q & 7) == 7 else dqf.sqrt_mod_p(2, q)
                assert rt is not None
                r1, r2 = rt, q - rt
                rq = x % q
                sq = stride % q
                cq = 0
                while rq == r1 or rq == r2:
                    rq += sq
                    if rq >= q:
                        rq -= q
                    cq += 1
                if cq:
                    x += cq * stride
            stride *= q
        return x, stride

    def solve(self, target_bits: int) -> Dict[str, object]:
        t0 = time.perf_counter_ns()
        x_base = beam_base_x(target_bits >> 1, (target_bits & 1) == 1)
        ps = [self._spin_pin(x_base, qk, rq2) for _, qk, _, rq2 in self.keystones]
        x_pins = [item[0] for item in ps]
        strides = [item[1] for item in ps]

        w = self.w
        ones = self.ones
        pg = self.prim_guard if target_bits >= 768 else 1
        lim = (
            min(28, len(self.batches))
            if target_bits < 400
            else (min(210, len(self.batches)) if target_bits < 768 else len(self.batches))
        )

        mr_calls = 0
        gcd_cuts = 0
        rev_num = 0

        while True:
            t_base = rev_num * w
            fwd = [ones] * 4
            rev = [ones & ~1 if rev_num == 0 else ones] * 4
            df = [0] * 4
            dr = [0] * 4

            cur_x_fwd = [x_pins[k] + t_base * strides[k] for k in range(4)]
            cur_x_rev = [x_pins[k] - t_base * strides[k] for k in range(4)]

            for idx_b in range(lim):
                m_b, grp = self.batches[idx_b]
                xf_m = [xf % m_b for xf in cur_x_fwd]
                xr_m = [xr % m_b for xr in cur_x_rev]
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
                            blob = pack_v41_siso_descriptor(
                                glob_k, 1 if is_rev else 0, True, target_bits, t_step, tag16
                            )
                            dir_s = "Rev" if is_rev else "Fwd"
                            return {
                                "bank_id": self.bank_id,
                                "phase": f"Keystone_{q_low}{tr_low}_{dir_s}",
                                "t_step": t_step,
                                "bits": q_norm.bit_length(),
                                "prime": q_norm,
                                "factored_out": [q_low],
                                "track_2d": tr_q,
                                "wire_bits": len(blob) * 8,
                                "descriptor": blob,
                                "mr_calls": mr_calls,
                                "gcd_cuts": gcd_cuts,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                "pid": os.getpid(),
                            }
            rev_num += 1


def siso_worker_loop(
    role_type: str,
    role_param: int,
    cmd_q: mp.Queue,
    out_q: mp.Queue,
) -> None:
    """
    Top-level Windows-`spawn`-safe SISO Worker Entrypoint:
    Builds ONLY its single assigned core at boot, signals `READY`, and serves requests!
    """
    t_b = time.perf_counter_ns()
    if role_type == "SECTOR":
        core_obj = SingleSectorSISOCore(sector_id=role_param)
    else:
        core_obj = KeystoneBankSISOCore(bank_id=role_param)
    boot_ms = ((time.perf_counter_ns() - t_b) // 1_000_000)
    out_q.put(("READY", role_type, role_param, os.getpid(), boot_ms))

    while True:
        msg = cmd_q.get()
        if msg is None or msg[0] == "STOP":
            break
        cmd = msg[0]
        if cmd == "SOLVE":
            _, req_id, target_bits, extra = msg
            if role_type == "SECTOR":
                res = core_obj.solve(target_bits, force_orth_phase=extra)
            else:
                res = core_obj.solve(target_bits)
            out_q.put(("DONE", req_id, role_type, role_param, res))
