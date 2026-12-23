#!/usr/bin/env python3
"""
dqf6_v43_siso_transceiver_cores.py :: Unified SISO Prime-Mint & Stage-2 ECM Factor Cores (v4.3)
===============================================================================================
Part 1 of 2 of the Unified DQF-V7 `v4.3` 7-Core SISO Transceiver & Cryptographic Testbench.
Requires ONLY `dqf6_core.py` and `dqf6_v34_primitives.py` in the same folder!

Architecture (DQF-V7 Sections 18.2, 20.1, 21.1, 28.1):
 - One persistent 7-process SISO worker pool serves BOTH **Prime Minting (`MINT`)** and
   **Composite Factoring (`FACTOR`)** without ever respawning processes:
     * Core 0 (`Phi_0`): `MINT` Sector 7 (`x^2-2`)          | `FACTOR` Bit-Shift QR Coin-Fermat (`k in {1,3,5..}`)
     * Core 1 (`Phi_2`): `MINT` Sector 1 Axial (`x^2-8`)    | `FACTOR` 2D `Track_N` Coin-Sorter + `Sqrt_Pell`
     * Core 2 (`Phi_6`): `MINT` Sector 1 Orth (`90° Fermat`)| `FACTOR` `Z[sqrt(2)]` Hilbert-90 Stage 1 + Stage 2
     * Core 3 (`Phi_1`): `MINT` Sector 3 (`x^2-38`)         | `FACTOR` Orthogonal `90°` `Z[i]` Stage 1 + Stage 2
     * Core 4 (`Phi_3`): `MINT` Sector 5 (`x^2-68`)         | `FACTOR` Toroid Brent-Rho -> Stage-2 MontECM Bank C
     * Core 5 (`Phi_5`): `MINT` Lower-Prime Keystones A     | `FACTOR` Stage-2 BSGS (`D=210`) MontECM Bank A
     * Core 6 (`Phi_7`): `MINT` Lower-Prime Keystones B     | `FACTOR` Stage-2 BSGS (`D=210`) MontECM Bank B

New in `v4.3` — Zero-Inverse Projective Baby-Step / Giant-Step Stage-2 Montgomery ECM:
 - Uses a `D = 210` (`2*3*5*7`) wheel with only 24 coprime projective baby steps `[j]Q` (`1 <= j <= 103`)
   and 1 differential addition `_xadd` (`6` muls, `0` inverses) per `210`-step giant stride `[210*m]Q`.
 - Evaluates projective cross-determinants `(X_G * Z_j - Z_G * X_j) mod N` strictly at actual primes
   `p in (B1, B2]` with adaptive bit-scaled `(B1, B2)` gears up to `B2 = 1,400,000`, pushing pure-Python
   dual-safe-prime factoring cleanly into the **112-bit to 130-bit+** regime!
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


def iter_set_bits(mask: int) -> List[int]:
    out: List[int] = []
    tmp = mask
    while tmp:
        lsb = tmp & -tmp
        out.append(lsb.bit_length() - 1)
        tmp ^= lsb
    return out


def pack_v43_descriptor(
    phase_or_key: int,
    sector_or_dir: int,
    is_keystone: bool,
    target_bits: int,
    t_step: int,
    tag16: int,
) -> bytes:
    """Self-Framing 48-Bit Wire Descriptor across all direct 4D sectors & lower-prime keystones."""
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


# ==============================================================================
# PART A: DEDICATED SISO PRIME-MINTING UNITS (`SectorMintUnit` & `KeystoneMintUnit`)
# ==============================================================================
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

    def solve(self, target_bits: int, force_orth_phase: Optional[int] = None) -> Dict[str, object]:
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
            if force_orth_phase is None:
                t_base = ax_rev * w
                rf = ones
                rr = (ones & ~1) if ax_rev == 0 else ones
                df = dr = 0
                if ax_rev == 0:
                    lim = self._lim(target_bits, len(self.batches))
                    for idx_b in range(lim):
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
                            blob = pack_v43_descriptor(ph_id, self.sector_id, False, target_bits, t_step, tag16)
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
                            blob = pack_v43_descriptor(ph, self.sector_id, False, target_bits, t_step, tag16)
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

    def solve(self, target_bits: int) -> Dict[str, object]:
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
            t_base = rev_num * w
            fwd = [ones] * 4
            rev = [ones & ~1 if rev_num == 0 else ones] * 4
            df, dr = [0] * 4, [0] * 4
            cur_xf = [x_pins[k] + t_base * strides[k] for k in range(4)]
            cur_xr = [x_pins[k] - t_base * strides[k] for k in range(4)]

            for idx_b in range(lim):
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
                            blob = pack_v43_descriptor(glob_k, 1 if is_rev else 0, True, target_bits, t_step, tag16)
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


# ==============================================================================
# PART B: DEDICATED SISO FACTORING UNITS (INCLUDING STAGE-2 BSGS `D=210` MONT-ECM!)
# ==============================================================================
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
    """
    Zero-Inverse Projective `(X : Z)` Montgomery ECM with `D = 210` Wheel Baby-Step / Giant-Step
    Stage-2 Continuation (`B2` up to `1,400,000`!).
    Supports optional fast Brent-Rho preamble (`rho_preamble_iters > 0` on Core 4) before
    switching seamlessly into 3-way striped Stage-2 BSGS Montgomery ECM (`bank_id in {0, 1, 2}`)!
    """

    def __init__(self, bank_id: int, stride_banks: int, all_odd: Sequence[int], rho_preamble_limit: int = 0) -> None:
        self.bank_id = bank_id
        self.stride_banks = stride_banks
        self.rho_preamble_limit = rho_preamble_limit
        self.all_odd_ecm = [p for p in all_odd if p <= 1400000]

        # Precompile 3 adaptive `(B1, B2)` BSGS Wheel-210 schedules!
        self.schedules: Dict[int, Tuple[int, int, List[int], int, int, Dict[int, Tuple[int, ...]]]] = {}
        for tier_id, (b1, b2) in ((1, (8000, 240000)), (2, (16000, 650000)), (3, (30000, 1400000))):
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
            m_min = min(by_m)
            m_max = max(by_m)
            frozen_m = {m: tuple(js) for m, js in by_m.items()}
            self.schedules[tier_id] = (b1, b2, pp1, m_min, m_max, frozen_m)

    @staticmethod
    def _xadd(px: int, pz: int, qx: int, qz: int, dx: int, dz: int, n: int) -> Tuple[int, int]:
        u = ((px - pz) * (qx + qz)) % n
        v = ((px + pz) * (qx - qz)) % n
        upv = u + v
        umv = u - v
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

        # Core 4 runs a high-speed Toroidal Brent-Rho burst (`<= 8192` steps for >=96b, `<= 131072` for <96b)
        # and then joins Cores 5 & 6 as 3rd parallel Stage-2 BSGS MontECM engine (`Bank 2`)!
        if self.rho_preamble_limit > 0:
            r_lim = (1 << 16) if nbits <= 84 else (1 << 12)
            rho_hit = self._fast_brent_rho(n_comp, r_lim, stop_ev, t0)
            if rho_hit is not None or stop_ev.is_set():
                return rho_hit

        # Select starting adaptive tier from `nbits` and escalate up to Tier 3 (`B2 = 1.4M`) automatically!
        start_tier = 1 if nbits <= 94 else (2 if nbits <= 116 else 3)
        steps = 0
        sigma_cursor = 7 + self.bank_id

        for tier_id in range(start_tier, 4):
            b1, b2, pp1, m_min, m_max, s2_by_m = self.schedules[tier_id]
            curves_in_tier = 18 if tier_id == 1 else (32 if tier_id == 2 else 90)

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

                # --- STAGE 1 (`p <= B1`) ---
                acc1 = 1
                dead_curve = False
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
                            return {
                                "factor": gz,
                                "method": f"MontECM_B{self.bank_id}_Stage1(s={sigma},B1={b1})",
                                "steps": steps,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                            }
                        if gz == n_comp:
                            dead_curve = True
                            break
                if dead_curve:
                    continue
                gz = math.gcd(acc1, n_comp)
                if 1 < gz < n_comp:
                    return {
                        "factor": gz,
                        "method": f"MontECM_B{self.bank_id}_Stage1(s={sigma},B1={b1})",
                        "steps": steps,
                        "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                    }
                if pz == 0 or gz == n_comp:
                    continue

                # --- STAGE 2 (`B1 < p <= B2` via Zero-Inverse `D = 210` Wheel BSGS!) ---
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
                            return {
                                "factor": g2,
                                "method": f"MontECM_B{self.bank_id}_Stage2_BSGS(s={sigma},p<={m_val*210})",
                                "steps": steps,
                                "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                            }
                        if g2 == n_comp:
                            break
                    gm_nxt = self._xadd(gm_cur[0], gm_cur[1], wx, wz, gm_prev[0], gm_prev[1], n_comp)
                    gm_prev, gm_cur = gm_cur, gm_nxt

                g2 = math.gcd(acc2, n_comp)
                if 1 < g2 < n_comp:
                    return {
                        "factor": g2,
                        "method": f"MontECM_B{self.bank_id}_Stage2_BSGS(s={sigma},B2={b2})",
                        "steps": steps,
                        "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                    }
        return None


# ==============================================================================
# PERSISTENT DUAL-MODE (`MINT` + `FACTOR`) SISO WORKER ENTRYPOINT
# ==============================================================================
def unified_siso_worker_loop(
    slot_idx: int,
    core_name: str,
    mint_role: Tuple[str, int, Optional[int]],
    factor_role: Tuple[str, int],
    cmd_q: mp.Queue,
    out_q: mp.Queue,
    stop_ev,
) -> None:
    """
    Windows-`spawn`-safe Persistent SISO Worker:
    Generates the odd prime table ONCE up to `1,400,000` (`~18 ms`!) and initializes BOTH
    its assigned Prime-Minting SISO Unit and its assigned Composite-Factoring SISO Unit!
    """
    tb = time.perf_counter_ns()
    all_odd_master = fast_odd_primes_upto(1400000)
    odd_524k = [p for p in all_odd_master if p <= 524288]

    # 1. Initialize Dedicated Prime-Minting Unit
    m_type, m_param, m_force = mint_role
    if m_type == "SECTOR":
        mint_unit = SectorMintUnit(sector_id=m_param, all_odd=odd_524k)
    else:
        mint_unit = KeystoneMintUnit(bank_id=m_param, all_odd=odd_524k)

    # 2. Initialize Dedicated Composite-Factoring Unit
    f_type, f_param = factor_role
    if f_type == "COIN_FERMAT":
        factor_unit = CoinSorterFermatFactorUnit()
    elif f_type == "TRACK_Z2":
        factor_unit = TrackZ2SqrtPellFactorUnit()
    elif f_type == "HILBERT90":
        factor_unit = Hilbert90QuadRotorFactorUnit(d_rad=f_param, all_odd=odd_524k)
    elif f_type == "RHO_PLUS_ECM":
        factor_unit = Stage2BSGSMontgomeryECMUnit(bank_id=2, stride_banks=3, all_odd=all_odd_master, rho_preamble_limit=1)
    elif f_type == "STAGE2_ECM":
        factor_unit = Stage2BSGSMontgomeryECMUnit(bank_id=f_param, stride_banks=3, all_odd=all_odd_master, rho_preamble_limit=0)
    else:
        raise ValueError(f"Unknown factor role: {f_type}")

    boot_ms = ((time.perf_counter_ns() - tb) // 1_000_000)
    out_q.put(("READY", slot_idx, core_name, os.getpid(), boot_ms))

    while True:
        msg = cmd_q.get()
        if msg is None or msg[0] == "STOP":
            break
        mode = msg[0]
        if mode == "MINT":
            _, req_id, target_bits = msg
            if m_type == "SECTOR":
                res = mint_unit.solve(target_bits, force_orth_phase=m_force)
            else:
                res = mint_unit.solve(target_bits)
            out_q.put(("MINT_DONE", req_id, m_type, m_param, res))
        elif mode == "FACTOR":
            _, req_id, n_comp = msg
            res = factor_unit.solve(n_comp, stop_ev)
            if res is not None:
                res["core_name"] = core_name
                res["pid"] = os.getpid()
            out_q.put(("FACTOR_DONE", req_id, core_name, res))
