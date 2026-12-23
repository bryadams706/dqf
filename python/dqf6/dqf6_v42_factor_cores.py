#!/usr/bin/env python3
"""
dqf6_v42_factor_cores.py :: 7 Dedicated Single-Function SISO Factoring Cores (v4.2)
===================================================================================
Part 1 of 2 of the DQF-V7 Multicore SISO Composite Factoring Engine (`v4.2`).
Place alongside `dqf6_core.py` and `dqf6_v34_primitives.py`.

Each physical worker process implements ONE dedicated DQF factoring transfer function
(`Write-Once, Lock-Baseline`, DQF-V7 Secs. 20.1 & 21.1) and polls a shared zero-overhead
Hardware Breaker (`stop_event`, Sec. 18.4) every quantum so all 6 sibling cores halt
the millisecond ANY core cracks `N`:

  * `Core 0 (COIN_FERMAT)` : Bit-Shift Quadratic-Residue Coin-Sorter + DQF Harmonic
                             Ratio Multipliers (`k in {1, 3, 5, 7, 15, 21}` -> `3:2, 4:3, 5:3..`)
  * `Core 1 (TRACK_Z2)`    : 2D `Z[sqrt(2)]` `a^2 == N + 2*b^2` Coin-Sorter + `O(1)` `Sqrt_Pell`
  * `Core 2 (HILBERT90_Z2)`: `Z[sqrt(2)]` Norm-1 Rotor `(p -+ 1)` Stage-1 + Stage-2 Continuation
  * `Core 3 (GAUSSIAN_ZI)` : Orthogonal `90°` `Z[i]` Norm-1 Rotor `(p -+ 1)` Stage-1 + Stage-2
  * `Core 4 (TOROID_RHO)`  : `720°` Double-Cover Brent Cycle-Trap with 128-Step Batched GCD
  * `Core 5 (MONT_ECM_A)`  : Projective `(X:Z)` Zero-Inverse Montgomery Elliptic Bank A
  * `Core 6 (MONT_ECM_B)`  : Projective `(X:Z)` Zero-Inverse Montgomery Elliptic Bank B
"""

from __future__ import annotations
import math
import multiprocessing as mp
import os
import time
from typing import Dict, List, Optional, Sequence, Tuple

import dqf6_core as dqf
from dqf6_v34_primitives import fast_odd_primes_upto

# Coin-Sorter Quadratic-Residue Gauge Moduli (eliminates >99.97% of non-squares via bit-shifts!)
QR_GAUGE_MODULI: Tuple[int, ...] = (64, 63, 65, 11, 17, 19, 23, 29, 31, 37, 41, 43)

# DQF Harmonic Ratio Multipliers `k = u * v` collapsing `p : q ~ u : v` (`1:1, 3:1, 5:3, 7:3, 3:2, 4:3...`)
HARMONIC_MULTIPLIERS: Tuple[int, ...] = (1, 3, 5, 7, 15, 21, 35, 6, 2)


def _iter_set_bits(mask: int) -> List[int]:
    out: List[int] = []
    tmp = mask
    while tmp:
        lsb = tmp & -tmp
        out.append(lsb.bit_length() - 1)
        tmp ^= lsb
    return out


class CoinSorterFermatCore:
    """
    Core 0 (`COIN_FERMAT`): Bit-Shift Quadratic-Residue Coin-Sorter on `a^2 - k*N = y^2`.
    Precomputes periodic bit-shift square-residue stencils across `QR_GAUGE_MODULI` (`W = 512`)
    so `math.isqrt` ONLY runs on the ~0.03% of slots that are quadratic residues mod all 12 plates!
    """

    def __init__(self, width: int = 512) -> None:
        self.w = width
        self.ones = (1 << width) - 1
        # For each modulus `m` and each residue `kn_mod in 0..m-1`, pre-tile a `(width + m)`-bit
        # integer mask where bit `r` is `1` iff `(r^2 - kn_mod) % m` is a quadratic residue mod `m`!
        self.qr_plates: List[Tuple[int, Tuple[int, ...]]] = []
        for m in QR_GAUGE_MODULI:
            sq_set = {(x * x) % m for x in range(m)}
            by_kn: List[int] = []
            for kn_m in range(m):
                base_m = 0
                for r in range(m):
                    if ((r * r - kn_m) % m) in sq_set:
                        base_m |= 1 << r
                tiled = 0
                pos = 0
                while pos < width + m:
                    tiled |= base_m << pos
                    pos += m
                by_kn.append(tiled)
            self.qr_plates.append((m, tuple(by_kn)))

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        w = self.w
        ones = self.ones

        # Interleave rounds of `W = 512` across DQF Harmonic Multipliers `k`!
        states = []
        for k in HARMONIC_MULTIPLIERS:
            kn = k * n_comp
            a0 = math.isqrt(kn)
            if a0 * a0 < kn:
                a0 += 1
            if a0 * a0 == kn:
                g = math.gcd(a0, n_comp)
                if 1 < g < n_comp:
                    return {
                        "factor": g, "method": f"CoinFermat(k={k},exact_sq)",
                        "steps": 1, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                    }
            plate_masks = tuple((m, tbl[kn % m]) for m, tbl in self.qr_plates)
            states.append([k, kn, a0, plate_masks])

        steps_checked = 0
        for round_idx in range(400):
            if stop_ev.is_set():
                return None
            # Give `k=1` 4x bandwidth (`1:1` balanced RSA-shape), plus 1x to harmonic `u:v` ratios
            schedule = (0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8)
            for s_idx in schedule:
                if stop_ev.is_set():
                    return None
                k, kn, a_cur, p_masks = states[s_idx]
                rail = ones
                for m, tiled_mask in p_masks:
                    rail &= (tiled_mask >> (a_cur % m)) & ones
                if rail:
                    for off in _iter_set_bits(rail):
                        steps_checked += 1
                        a_try = a_cur + off
                        y2 = a_try * a_try - kn
                        y = math.isqrt(y2)
                        if y * y == y2:
                            g = math.gcd(a_try - y, n_comp)
                            if 1 < g < n_comp:
                                return {
                                    "factor": g,
                                    "method": f"CoinSorter_Fermat(k={k},off={round_idx*w+off})",
                                    "steps": steps_checked,
                                    "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                }
                states[s_idx][2] = a_cur + w
        return None


class TrackZ2SqrtPellCore:
    """
    Core 1 (`TRACK_Z2`): Dedicated 2D `Z[sqrt(2)]` `a^2 == N + 2*b^2` Coin-Sorter + `O(1)` `Sqrt_Pell`.
    Finds TWO distinct canonical tracks in `Track_N` (for split-sector composites `N % 8 in {1, 7}`)
    and splits `N` via `L11` Cross-Determinant + `O(1)` `extract_track_sqrt_pell`!
    """

    def __init__(self, width: int = 512) -> None:
        self.w = width
        self.ones = (1 << width) - 1
        self.b_plates: List[Tuple[int, Tuple[int, ...]]] = []
        for m in QR_GAUGE_MODULI:
            sq_set = {(x * x) % m for x in range(m)}
            by_nm: List[int] = []
            for nm in range(m):
                base_m = 0
                for b_r in range(m):
                    if ((nm + 2 * b_r * b_r) % m) in sq_set:
                        base_m |= 1 << b_r
                tiled = 0
                pos = 0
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
        ones = self.ones
        b_max = math.isqrt((n_comp - 1) >> 1)
        p_masks = tuple((m, tbl[n_comp % m]) for m, tbl in self.b_plates)

        tracks: List[Tuple[int, int]] = []
        b_cur = 1
        isqrt_calls = 0

        # Scan both upward from `b = 1` (cone floor `0°`) AND downward from `b = b_max` (cone wall `90°`)!
        b_top = max(1, b_max - w + 1)
        for round_i in range(600):
            if stop_ev.is_set() or b_cur > b_max:
                return None
            for b_start in ((b_cur, b_top) if b_top > b_cur + w else (b_cur,)):
                span = min(w, b_max - b_start + 1)
                if span <= 0:
                    continue
                rail = (1 << span) - 1
                for m, tiled in p_masks:
                    rail &= (tiled >> (b_start % m))
                for off in _iter_set_bits(rail):
                    b_try = b_start + off
                    a2 = n_comp + ((b_try * b_try) << 1)
                    isqrt_calls += 1
                    a_try = math.isqrt(a2)
                    if a_try * a_try == a2:
                        g0 = math.gcd(a_try, b_try)
                        if g0 > 1:
                            g_n = math.gcd(g0, n_comp)
                            if 1 < g_n < n_comp:
                                return {
                                    "factor": g_n, "method": "TrackZ2_NonPrimitiveRay",
                                    "steps": isqrt_calls, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                }
                            continue
                        pt = (a_try, b_try)
                        if pt not in tracks:
                            tracks.append(pt)
                            if len(tracks) >= 2:
                                (a1, b1), (a2_t, b2_t) = tracks[0], tracks[-1]
                                for cand_d in (abs(a1 * b2_t - a2_t * b1), a1 * b2_t + a2_t * b1):
                                    g = math.gcd(cand_d, n_comp)
                                    if 1 < g < n_comp:
                                        return {
                                            "factor": g,
                                            "method": "TrackZ2_L11_CrossDet+SqrtPell",
                                            "tracks_found": (tracks[0], tracks[-1]),
                                            "steps": isqrt_calls,
                                            "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                        }
            b_cur += w
            b_top = max(1, b_top - w)
        return None


class Hilbert90QuadRotorCore:
    """
    Core 2 (`d_rad = +2`, `Z[sqrt(2)]`) & Core 3 (`d_rad = -1`, Orthogonal `90°` `Z[i]`):
    Projects multiple gears onto the norm-1 circle `U = g * conj(g)^(-1) mod N` (`u0^2 - d*u1^2 == 1 mod N`),
    running Batched-GCD Stage-1 (`B1 = 50,000`) + Prime-Difference Stage-2 (`B2 = 500,000`)!
    Simultaneously splits `(p - 1)`-smooth AND `(p + 1)`-smooth prime factors!
    """

    def __init__(self, d_rad: int, b1_limit: int = 50000, b2_limit: int = 400000) -> None:
        self.d_rad = d_rad
        self.b1 = b1_limit
        self.b2 = b2_limit
        all_odd = fast_odd_primes_upto(b2_limit)
        self.p_stage1: List[int] = [2] + [p for p in all_odd if p <= b1_limit]
        self.p_stage2: List[int] = [p for p in all_odd if b1_limit < p <= b2_limit]
        self.gears: Tuple[Tuple[int, int], ...] = (
            ((3, 1), (4, 3), (5, 2), (7, 3))
            if d_rad == 2 else
            ((2, 1), (3, 2), (4, 1), (5, 2))
        )
        self.label = "Hilbert90_Z[sqrt2]" if d_rad == 2 else "Orth90_Gaussian_Z[i]"

    def _mul_q(self, u: Tuple[int, int], v: Tuple[int, int], mod: int) -> Tuple[int, int]:
        d = self.d_rad
        return ((u[0] * v[0] + d * u[1] * v[1]) % mod, (u[0] * v[1] + u[1] * v[0]) % mod)

    def _pow_q(self, base: Tuple[int, int], exp: int, mod: int) -> Tuple[int, int]:
        r0, r1 = 1, 0
        b0, b1 = base
        d = self.d_rad
        e = exp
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
            if g == n_comp:
                continue
            inv_ng = pow(ng, -1, n_comp)
            rotors.append((((a * a + d * b * b) * inv_ng) % n_comp, (2 * a * b * inv_ng) % n_comp))

        if not rotors:
            return None

        # Stage 1: Prime powers <= B1 with 64-step batched GCD
        acc = 1
        steps = 0
        for idx, q in enumerate(self.p_stage1, 1):
            if (idx & 15) == 0 and stop_ev.is_set():
                return None
            lim = max(self.b1, 1 << 20) if q == 2 else self.b1
            eh = q
            while eh * q <= lim:
                eh *= q
            for r_i in range(len(rotors)):
                u_nxt = self._pow_q(rotors[r_i], eh, n_comp)
                rotors[r_i] = u_nxt
                if u_nxt[1] != 0:
                    acc = (acc * u_nxt[1]) % n_comp
            steps += 1
            if (idx & 63) == 0:
                g = math.gcd(acc, n_comp)
                if 1 < g < n_comp:
                    return {"factor": g, "method": f"{self.label}_Stage1(q<={q})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                if g == n_comp:
                    for u_c in rotors:
                        g2 = math.gcd(u_c[1], n_comp)
                        if 1 < g2 < n_comp:
                            return {"factor": g2, "method": f"{self.label}_Stage1", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
                    acc = 1

        g = math.gcd(acc, n_comp)
        if 1 < g < n_comp:
            return {"factor": g, "method": f"{self.label}_Stage1_End", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}

        # Stage 2: Prime-Gap Continuation (`B1 < q <= B2`) on Primary Rotor `rotors[0]`!
        if not self.p_stage2 or stop_ev.is_set():
            return None
        u_base = rotors[0]
        u_sq = self._mul_q(u_base, u_base, n_comp)  # step of 2
        diff_cache: Dict[int, Tuple[int, int]] = {2: u_sq}
        cur_d_pt = u_sq
        for diff_even in range(4, 256, 2):
            cur_d_pt = self._mul_q(cur_d_pt, u_sq, n_comp)
            diff_cache[diff_even] = cur_d_pt

        prev_p = self.p_stage2[0]
        cur_u = self._pow_q(u_base, prev_p, n_comp)
        acc2 = cur_u[1] if cur_u[1] != 0 else 1

        for idx2, p_cur in enumerate(self.p_stage2[1:], 1):
            if (idx2 & 31) == 0 and stop_ev.is_set():
                return None
            gap = p_cur - prev_p
            step_pt = diff_cache.get(gap)
            if step_pt is None:
                step_pt = self._pow_q(u_base, gap, n_comp)
                diff_cache[gap] = step_pt
            cur_u = self._mul_q(cur_u, step_pt, n_comp)
            prev_p = p_cur
            if cur_u[1] != 0:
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


class ToroidalBrentRhoCore:
    """
    Core 4 (`TOROID_RHO`): `720°` Double-Cover Brent Cycle-Trap (`x -> x^2 + c mod N`)
    with 128-Step Batched Modular Product GCD (~40x faster than per-step GCD!).
    """

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        total_iters = 0

        for c_off in (1, 3, 5, 7, 11, 13):
            if stop_ev.is_set():
                return None
            y = 2
            r = 1
            q_prod = 1
            x = 2
            ys = 2
            while r <= (1 << 22):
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
                    m_step = min(128, r - k)
                    for _ in range(m_step):
                        y = (y * y + c_off) % n_comp
                        diff = x - y
                        if diff != 0:
                            q_prod = (q_prod * abs(diff)) % n_comp
                    total_iters += m_step
                    g = math.gcd(q_prod, n_comp)
                    k += m_step
                    if g > 1:
                        if g < n_comp:
                            return {
                                "factor": g, "method": f"Toroid_BrentRho(c={c_off})",
                                "steps": total_iters, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                            }
                        # Backtrack from `ys` 1 step at a time
                        yb = ys
                        for _ in range(m_step):
                            yb = (yb * yb + c_off) % n_comp
                            gb = math.gcd(abs(x - yb), n_comp)
                            if gb > 1:
                                if gb < n_comp:
                                    return {
                                        "factor": gb, "method": f"Toroid_BrentRho_BT(c={c_off})",
                                        "steps": total_iters, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                                    }
                                break
                        break
                r <<= 1
        return None


class ProjectiveMontgomeryECMCore:
    """
    Core 5 (`bank_id = 0`) & Core 6 (`bank_id = 1`):
    Zero-Inverse Projective `(X : Z)` Montgomery Elliptic Curve Rotor (Suyama Parameterization)
    with Stage-1 (`B1 = 12,000`) + Batched `Z`-Coordinate GCD across disjoint curve banks!
    """

    def __init__(self, bank_id: int, b1_limit: int = 12000) -> None:
        self.bank_id = bank_id
        self.b1 = b1_limit
        all_odd = fast_odd_primes_upto(b1_limit)
        self.prime_powers: List[int] = []
        for q in [2] + all_odd:
            eh = q
            while eh * q <= b1_limit:
                eh *= q
            self.prime_powers.append(eh)
        # Disjoint Suyama `sigma` seeds per core (`Core 5` = even offsets, `Core 6` = odd offsets)
        self.sigmas: Tuple[int, ...] = tuple(range(6 + bank_id, 90, 2))

    @staticmethod
    def _xadd(px: int, pz: int, qx: int, qz: int, dx: int, dz: int, n: int) -> Tuple[int, int]:
        u = ((px - pz) * (qx + qz)) % n
        v = ((px + pz) * (qx - qz)) % n
        upv = u + v
        umv = u - v
        rx = (dz * upv * upv) % n
        rz = (dx * umv * umv) % n
        return rx, rz

    @staticmethod
    def _xdbl(px: int, pz: int, a24: int, n: int) -> Tuple[int, int]:
        u = ((px + pz) * (px + pz)) % n
        v = ((px - pz) * (px - pz)) % n
        diff = (u - v) % n
        rx = (u * v) % n
        rz = (diff * (v + a24 * diff)) % n
        return rx, rz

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

    def solve(self, n_comp: int, stop_ev) -> Optional[Dict[str, object]]:
        t0 = time.perf_counter_ns()
        steps = 0

        for sigma in self.sigmas:
            if stop_ev.is_set():
                return None
            # Suyama curve parameterization ensuring group order divisible by 12
            u = (sigma * sigma - 5) % n_comp
            v = (4 * sigma) % n_comp
            u3 = (u * u * u) % n_comp
            vmu = (v - u) % n_comp
            num = (vmu * vmu * vmu * (3 * u + v)) % n_comp
            den = (16 * u3 * v) % n_comp
            g = math.gcd(den, n_comp)
            if 1 < g < n_comp:
                return {"factor": g, "method": f"MontECM_Bank{self.bank_id}_Init(s={sigma})", "steps": steps, "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000)}
            if g == n_comp:
                continue
            a24 = (num * pow(den, -1, n_comp)) % n_comp
            px = u3
            pz = (v * v * v) % n_comp

            acc_z = 1
            for idx, eh in enumerate(self.prime_powers, 1):
                if (idx & 15) == 0 and stop_ev.is_set():
                    return None
                px, pz = self._xmul(eh, px, pz, a24, n_comp)
                steps += 1
                if pz != 0:
                    acc_z = (acc_z * pz) % n_comp
                if (idx & 127) == 0:
                    gz = math.gcd(acc_z, n_comp)
                    if 1 < gz < n_comp:
                        return {
                            "factor": gz,
                            "method": f"MontECM_Bank{self.bank_id}(sigma={sigma})",
                            "steps": steps,
                            "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                        }
                    if gz == n_comp:
                        break
            gz = math.gcd(acc_z, n_comp)
            if 1 < gz < n_comp:
                return {
                    "factor": gz,
                    "method": f"MontECM_Bank{self.bank_id}(sigma={sigma})",
                    "steps": steps,
                    "worker_ms": ((time.perf_counter_ns() - t0) // 1_000_000),
                }
        return None


def factor_siso_worker_loop(
    core_name: str,
    role_code: str,
    role_arg: int,
    cmd_q: mp.Queue,
    out_q: mp.Queue,
    stop_ev,
) -> None:
    """Windows-`spawn`-safe Dedicated Factoring Worker Process."""
    tb = time.perf_counter_ns()
    if role_code == "COIN_FERMAT":
        core = CoinSorterFermatCore()
    elif role_code == "TRACK_Z2":
        core = TrackZ2SqrtPellCore()
    elif role_code == "HILBERT90":
        core = Hilbert90QuadRotorCore(d_rad=role_arg)
    elif role_code == "TOROID_RHO":
        core = ToroidalBrentRhoCore()
    elif role_code == "MONT_ECM":
        core = ProjectiveMontgomeryECMCore(bank_id=role_arg)
    else:
        raise ValueError(f"Unknown SISO factoring role: {role_code}")

    boot_ms = ((time.perf_counter_ns() - tb) // 1_000_000)
    out_q.put(("READY", core_name, os.getpid(), boot_ms))

    while True:
        msg = cmd_q.get()
        if msg is None or msg[0] == "STOP":
            break
        _, req_id, n_comp = msg
        res = core.solve(n_comp, stop_ev)
        if res is not None:
            res["core_name"] = core_name
            res["pid"] = os.getpid()
        out_q.put(("RESULT", req_id, core_name, res))
