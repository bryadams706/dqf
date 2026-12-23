#!/usr/bin/env python3
r"""
dqf6_stepping_stones.py
=======================
DQF 6.1 (v3.8) Sequential Stepping-Stone Prime Climber.

Each discovered prime seeds and proves/launches the next larger prime:
  1. [l05]         DQF 6.1 L05 Quadratic Doubling Stones:
                   Track_{p_{i+1}} = (2*m*p_i - 1, 1), p_{i+1} = (2*m*p_i - 1)^2 - 2.
                   100% deterministically PROVEN prime via BLS75 (N + 1) Lucas chain.
  2. [pocklington] Smooth Split-Prime Staircase (1 mod 8):
                   p_{i+1} = 8*k*p_i + 1 seeded from SHA-256(Track_{p_i}).
                   100% deterministically PROVEN prime via Pocklington's Theorem.
  3. [wire-rocket] DQF 6.1 Mode 3 Wire-Seeded Hotspot Corner Rocket:
                   Chains < 11-byte Mode 3 wire seeds upward across 2^n-bit corners
                   (supports --infinite continuous climbing until Ctrl+C).
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import time
from dataclasses import asdict, dataclass
from typing import Dict, List, Optional, Tuple


WORLD_RECORD_SEED_HEX = "03019feefd409e"
WORLD_RECORD_EXPONENT = 136_279_841


# ============================================================================
# Section 1: Number Theory Primitives, Sieves, Jacobi, Lucas & Cornacchia
# ============================================================================

def simple_prime_sieve(limit: int) -> List[int]:
    """Fast odd-only bytearray Eratosthenes sieve returning all primes <= limit."""
    if limit < 2:
        return []
    if limit == 2:
        return [2]
    half = (limit - 1) // 2
    sieve = bytearray([1]) * (half + 1)
    sieve[0] = 0
    r = int(math.isqrt(limit))
    for i in range(1, r // 2 + 1):
        if sieve[i]:
            p = 2 * i + 1
            start = (p * p - 1) // 2
            sieve[start::p] = bytearray((half - start) // p + 1)
    out = [2]
    out.extend(2 * i + 1 for i, v in enumerate(sieve) if v)
    return out


def prove_small_prime_trial(n: int) -> bool:
    """Exhaustive deterministic trial-division primality proof for small seeds."""
    if n < 2:
        return False
    if n in (2, 3):
        return True
    if (n & 1) == 0 or (n % 3) == 0:
        return False
    limit = math.isqrt(n)
    f = 5
    while f <= limit:
        if n % f == 0 or n % (f + 2) == 0:
            return False
        f += 6
    return True


def distinct_prime_factors_small(n: int) -> List[int]:
    """Exact prime factorization of small multiplier integers (e.g. 2*m)."""
    factors: List[int] = []
    if (n & 1) == 0:
        factors.append(2)
        while (n & 1) == 0:
            n >>= 1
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


def is_probable_prime(n: int, rounds: int = 24) -> bool:
    """24-base strong Miller-Rabin PRP test (tests base 2 first for fast exit)."""
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n == p:
            return True
        if n % p == 0:
            return False

    d = n - 1
    s = (d & -d).bit_length() - 1
    d >>= s

    bases = (
        2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37,
        41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89,
    )[:rounds]

    for a in bases:
        if a >= n:
            continue
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = (x * x) % n
            if x == n - 1:
                break
        else:
            return False
    return True


def jacobi_symbol(a: int, n: int) -> int:
    """Computes Jacobi symbol (a / n) for positive odd integer n."""
    if n <= 0 or (n & 1) == 0:
        raise ValueError("Jacobi symbol requires positive odd modulus n")
    a %= n
    result = 1
    while a != 0:
        while (a & 1) == 0:
            a >>= 1
            if (n & 7) in (3, 5):
                result = -result
        a, n = n, a
        if (a & 3) == 3 and (n & 3) == 3:
            result = -result
        a %= n
    return result if n == 1 else 0


def lucas_v_pair_mod(p_param: int, k: int, n: int) -> Tuple[int, int]:
    """
    Fast O(log k) binary Lucas chain returning (V_k(P, 1) mod n, V_{k+1}(P, 1) mod n).
    Note: (P^2 - 4) * U_k(P, 1) == 2 * V_{k+1}(P, 1) - P * V_k(P, 1) (mod n).
    """
    if k == 0:
        return (2 % n, p_param % n)
    v0 = 2 % n
    v1 = p_param % n
    for bit in bin(k)[2:]:
        if bit == "0":
            v0, v1 = (v0 * v0 - 2) % n, (v0 * v1 - p_param) % n
        else:
            v0, v1 = (v0 * v1 - p_param) % n, (v1 * v1 - 2) % n
    return v0, v1


def sqrt2_mod_prime(q: int) -> Optional[int]:
    """Tonelli-Shanks solver for x^2 == 2 (mod q) on split primes q in {1, 7} mod 8."""
    rem = q & 7
    if rem not in (1, 7):
        return None
    if rem == 7:
        return pow(2, (q + 1) >> 2, q)

    d = q - 1
    s = (d & -d).bit_length() - 1
    d >>= s
    z = 3
    while pow(z, (q - 1) >> 1, q) != q - 1:
        z += 2
    m = s
    c = pow(z, d, q)
    t = pow(2, d, q)
    r = pow(2, (d + 1) >> 1, q)
    while t != 1:
        i = 1
        t2 = (t * t) % q
        while t2 != 1:
            t2 = (t2 * t2) % q
            i += 1
        b = pow(c, 1 << (m - i - 1), q)
        m = i
        c = (b * b) % q
        t = (t * c) % q
        r = (r * b) % q
    return r


def _round_div(num: int, den: int) -> int:
    if den < 0:
        num, den = -num, -den
    return (2 * num + den) // (2 * den)


def cornacchia_track_z2(p: int) -> Optional[Tuple[int, int]]:
    """Discovery 9: O(log p) Z[sqrt(2)] canonical Track_p = (a, b) with a^2 - 2*b^2 == p."""
    x = sqrt2_mod_prime(p)
    if x is None:
        return None
    u1, u2 = p, 0
    v1, v2 = x, 1
    while v1 != 0 or v2 != 0:
        nv = v1 * v1 - 2 * v2 * v2
        q1 = _round_div(u1 * v1 - 2 * u2 * v2, nv)
        q2 = _round_div(u2 * v1 - u1 * v2, nv)
        p1 = q1 * v1 + 2 * q2 * v2
        p2 = q1 * v2 + q2 * v1
        u1, u2, v1, v2 = v1, v2, u1 - p1, u2 - p2

    a, b = u1, u2
    if a * a - 2 * b * b == -p:
        a, b = a + 2 * b, a + b
    a, b = abs(a), abs(b)
    while 2 * b * b >= p:
        a, b = abs(3 * a - 4 * b), abs(-2 * a + 3 * b)
    return (a, b)


# ============================================================================
# Section 2: DQF 6.1 Symbolic 2-Adic Mode 3 Wire Codec + Chiral Checksum
# ============================================================================

def encode_uleb128(val: int) -> bytes:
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


def decode_uleb128(data: bytes, idx: int = 0) -> Tuple[int, int]:
    res, shift = 0, 0
    while True:
        b = data[idx]
        idx += 1
        res |= (b & 0x7F) << shift
        if not (b & 0x80):
            return res, idx
        shift += 7


def pack_mode0_bitstream(ops: List[int]) -> Tuple[bytes, int]:
    chunks: List[str] = []
    for op in ops:
        if op == 0:
            chunks.append("0")
        elif 1 <= op <= 4:
            chunks.append(f"1{op - 1:02b}")
        elif op == 7:
            chunks.append("1")
            break
    else:
        chunks.append("1")
    bitstr = "".join(chunks)
    bit_len = len(bitstr)
    padded = bitstr + ("0" * ((-bit_len) % 8))
    return bytes(int(padded[i : i + 8], 2) for i in range(0, len(padded), 8)), bit_len


def unpack_mode0_bitstream(payload: bytes) -> Tuple[List[int], int]:
    bitstr = "".join(f"{b:08b}" for b in payload)
    stop_idx = bitstr.rfind("1")
    if stop_idx < 0:
        raise ValueError("Missing Mode 0 stop bit")
    active = bitstr[:stop_idx]
    ops: List[int] = []
    i, n = 0, len(active)
    while i < n:
        if active[i] == "0":
            ops.append(0)
            i += 1
        else:
            ops.append(1 + int(active[i + 1 : i + 3], 2))
            i += 3
    ops.append(7)
    return ops, stop_idx + 1


def _append_rle(rle: List[Tuple[int, int]], op: int, count: int = 1) -> None:
    if count <= 0:
        return
    if rle and rle[-1][0] == op:
        rle[-1] = (op, rle[-1][1] + count)
    else:
        rle.append((op, count))


def _norm_sym(
    q_a: int, r_a: int, q_b: int, r_b: int, m: int
) -> Tuple[int, int, int, int, int]:
    while (q_a != 0 or q_b != 0) and (q_a & 1) == 0 and (q_b & 1) == 0:
        q_a >>= 1
        q_b >>= 1
        m += 1
    return q_a, r_a, q_b, r_b, m


def encode_syracuse_int_rle(a: int, b: int) -> List[Tuple[int, int]]:
    rle: List[Tuple[int, int]] = []
    while a != 0 or b != 0:
        if (a & 1) == 0:
            _append_rle(rle, 0, 1)
            a, b = b, a >> 1
        else:
            s = 1 - 2 * (int(a < 0) ^ int(b <= 0))
            d_0 = (a ^ b) & 1
            _append_rle(rle, 1 + (1 - s) + d_0, 1)
            a, b = s * b - (a >> 1), (s * a - b + 1) >> 1
    _append_rle(rle, 7, 1)
    return rle


def encode_symbolic_2adic_rle(
    q_a: int, r_a: int, q_b: int, r_b: int, m: int
) -> List[Tuple[int, int]]:
    rle: List[Tuple[int, int]] = []
    while True:
        q_a, r_a, q_b, r_b, m = _norm_sym(q_a, r_a, q_b, r_b, m)
        if m > 0 and r_a == 0 and r_b == 0:
            if q_a == 0 and q_b == 0:
                break
            _append_rle(rle, 0, 2 * m)
            m = 0

        max_r_bits = max(abs(r_a).bit_length(), abs(r_b).bit_length())
        if m <= max_r_bits + 3:
            a = (q_a << m) + r_a
            b = (q_b << m) + r_b
            for op, cnt in encode_syracuse_int_rle(a, b):
                _append_rle(rle, op, cnt)
            return rle

        if (r_a & 1) == 0:
            _append_rle(rle, 0, 1)
            if (q_a & 1) == 0:
                q_a, r_a, q_b, r_b = q_b, r_b, q_a >> 1, r_a >> 1
            else:
                q_a, r_a, q_b, r_b, m = q_b << 1, r_b, q_a, r_a >> 1, m - 1
        else:
            a_lt_0 = (q_a < 0) if q_a != 0 else (r_a < 0)
            b_le_0 = (q_b < 0) if q_b != 0 else (r_b <= 0)
            s = 1 - 2 * (int(a_lt_0) ^ int(b_le_0))
            d_0 = (r_a ^ r_b) & 1
            _append_rle(rle, 1 + (1 - s) + d_0, 1)
            q_a, r_a, q_b, r_b, m = (
                2 * s * q_b - q_a,
                s * r_b - (r_a >> 1),
                s * q_a - q_b,
                (s * r_a - r_b + 1) >> 1,
                m - 1,
            )
    _append_rle(rle, 7, 1)
    return rle


def pack_rle_mode3(rle: List[Tuple[int, int]]) -> Tuple[bytes, int]:
    best_idx, best_len = -1, 0
    for idx, (op, cnt) in enumerate(rle):
        if op == 0 and cnt > best_len:
            best_len, best_idx = cnt, idx

    if best_idx < 0 or best_len < 4:
        flat = [op for op, cnt in rle for _ in range(cnt)]
        payload, p_bits = pack_mode0_bitstream(flat)
        return b"\x00" + payload, p_bits

    start_offset = sum(cnt for _, cnt in rle[:best_idx])
    spliced_ops = [
        op for idx, (op, cnt) in enumerate(rle) if idx != best_idx for _ in range(cnt)
    ]
    u_off = encode_uleb128(start_offset)
    u_len = encode_uleb128(best_len)
    spliced_bytes, spliced_bits = pack_mode0_bitstream(spliced_ops)
    return (
        b"\x03" + u_off + u_len + spliced_bytes,
        8 * (len(u_off) + len(u_len)) + spliced_bits,
    )


def unpack_mode3_to_ints(blob: bytes) -> Tuple[int, int]:
    """Exact integer round-trip decoder for Mode 0 / Mode 3 wire seeds."""
    mode = blob[0]
    if mode == 3:
        start_offset, idx = decode_uleb128(blob, 1)
        run_len, idx = decode_uleb128(blob, idx)
        spliced, _ = unpack_mode0_bitstream(blob[idx:])
        rle: List[Tuple[int, int]] = []
        for op in spliced[:start_offset]:
            _append_rle(rle, op, 1)
        _append_rle(rle, 0, run_len)
        for op in spliced[start_offset:]:
            _append_rle(rle, op, 1)
    elif mode == 0:
        ops, _ = unpack_mode0_bitstream(blob[1:])
        rle = []
        for op in ops:
            _append_rle(rle, op, 1)
    else:
        raise ValueError(f"Unsupported mode 0x{mode:02x}")

    a, b = 0, 0
    for op, count in reversed(rle):
        if op == 7:
            continue
        if op == 0:
            if (count & 1) == 1:
                a, b = 2 * b, a
            pairs = count >> 1
            if pairs:
                a <<= pairs
                b <<= pairs
        else:
            s = 1 if op in (1, 2) else -1
            d_0 = (op - 1) & 1
            for _ in range(count):
                u = 2 * a - 1
                v = 2 * b - d_0
                a, b = u + 2 * s * v, s * u + v
    return a, b


# ============================================================================
# Section 3: Ladder 1 — DQF 6.1 L05 Quadratic Doubling Stones (Proven Primes)
# ============================================================================

@dataclass
class L05ProvenStone:
    step: int
    prime: int
    bits: int
    digits: int
    m_mult: int
    lucas_p: int
    track_a: int
    track_b: int
    elapsed_ms: int


def find_lucas_witness_l05(n: int, m_mult: int, p_prev: int) -> Optional[int]:
    """
    Deterministic BLS75 (N + 1) Lucas primality prover for N = (2*m*p_prev - 1)^2 - 2.
    Here M = (N + 1)/2 = 2*m*p_prev*(m*p_prev - 1) has proven factored divisor
    F* = 2*m*p_prev > sqrt(N) + 1.
    """
    half_np1 = (n + 1) >> 1
    q_factors = distinct_prime_factors_small(2 * m_mult)
    if p_prev not in q_factors:
        q_factors.append(p_prev)

    p_param = 3
    for _ in range(64):
        # Choose P with ((P - 2)/N) == +1 and ((P + 2)/N) == -1 => ((P^2 - 4)/N) == -1
        if jacobi_symbol(p_param - 2, n) == 1 and jacobi_symbol(p_param + 2, n) == -1:
            d_disc = p_param * p_param - 4
            if math.gcd(d_disc, n) == 1:
                vm, vm1 = lucas_v_pair_mod(p_param, half_np1, n)
                # D * U_M == 2 * V_{M+1} - P * V_M (mod N)
                if (2 * vm1 - p_param * vm) % n == 0:
                    all_coprime = True
                    for q in q_factors:
                        vq, vq1 = lucas_v_pair_mod(p_param, half_np1 // q, n)
                        du_q = (2 * vq1 - p_param * vq) % n
                        if math.gcd(du_q, n) != 1:
                            all_coprime = False
                            break
                    if all_coprime:
                        return p_param
        p_param += 1
    return None


def verify_l05_lucas_chain(chain: List[L05ProvenStone]) -> bool:
    """Independent deterministic certificate auditor for an entire L05 stone chain."""
    if not chain or not prove_small_prime_trial(chain[0].prime):
        return False

    for idx in range(1, len(chain)):
        prev_p = chain[idx - 1].prime
        st = chain[idx]
        expected_a = 2 * st.m_mult * prev_p - 1
        expected_n = expected_a * expected_a - 2
        if st.track_a != expected_a or st.track_b != 1 or st.prime != expected_n:
            return False

        # Verify F* = 2 * m * prev_p > sqrt(N) + 1
        f_star = 2 * st.m_mult * prev_p
        if (f_star - 1) * (f_star - 1) <= st.prime:
            return False

        p_param = st.lucas_p
        if jacobi_symbol(p_param - 2, st.prime) != 1 or jacobi_symbol(p_param + 2, st.prime) != -1:
            return False
        if math.gcd(p_param * p_param - 4, st.prime) != 1:
            return False

        half_np1 = (st.prime + 1) >> 1
        vm, vm1 = lucas_v_pair_mod(p_param, half_np1, st.prime)
        if (2 * vm1 - p_param * vm) % st.prime != 0:
            return False

        q_factors = distinct_prime_factors_small(2 * st.m_mult)
        if prev_p not in q_factors:
            q_factors.append(prev_p)
        for q in q_factors:
            vq, vq1 = lucas_v_pair_mod(p_param, half_np1 // q, st.prime)
            if math.gcd((2 * vq1 - p_param * vq) % st.prime, st.prime) != 1:
                return False
    return True


def climb_l05_quadratic_stones(
    seed_prime: int, num_stones: int, sieve_primes: List[int]
) -> List[L05ProvenStone]:
    """
    Climbs the DQF 6.1 L05 quadratic doubling ladder starting from `seed_prime`.
    Every stone doubles in bit-length and is 100% deterministically proven prime.
    """
    if not prove_small_prime_trial(seed_prime):
        raise ValueError(f"Root seed_prime={seed_prime} failed trial-division proof")

    tr0 = cornacchia_track_z2(seed_prime) or (0, 0)
    chain: List[L05ProvenStone] = [
        L05ProvenStone(
            step=0,
            prime=seed_prime,
            bits=seed_prime.bit_length(),
            digits=len(str(seed_prime)),
            m_mult=0,
            lucas_p=0,
            track_a=tr0[0],
            track_b=tr0[1],
            elapsed_ms=0,
        )
    ]

    # Precompute sqrt(2) mod q for split sieve primes (inert primes 3,5 mod 8 never divide!)
    split_sieve: List[Tuple[int, int]] = []
    for q in sieve_primes:
        if (q & 7) in (1, 7):
            s2 = sqrt2_mod_prime(q)
            if s2 is not None:
                split_sieve.append((q, s2))

    cur_p = seed_prime
    for step in range(1, num_stones + 1):
        t0 = time.perf_counter_ns()
        window = 4_000
        m_base = 1
        found_stone: Optional[L05ProvenStone] = None

        while found_stone is None:
            alive = bytearray([1]) * window
            for q, s2 in split_sieve:
                twop_mod = (2 * (cur_p % q)) % q
                if twop_mod == 0:
                    continue
                inv_2p = pow(twop_mod, -1, q)
                # (2*m*p - 1)^2 == 2 (mod q) <=> m == (1 +/- sqrt(2)) * (2*p)^{-1} (mod q)
                for r in (((1 + s2) * inv_2p) % q, ((1 - s2) * inv_2p) % q):
                    offset = (r - m_base) % q
                    # Ensure we don't cross off q itself if N == q
                    if offset < window:
                        first_m = m_base + offset
                        cand_small = (2 * first_m * cur_p - 1) ** 2 - 2 if cur_p < q and first_m == 1 else 0
                        if cand_small == q:
                            offset += q
                        if offset < window:
                            cnt = (window - 1 - offset) // q + 1
                            alive[offset::q] = bytearray(cnt)

            for idx, ok in enumerate(alive):
                if not ok:
                    continue
                m_val = m_base + idx
                a_tr = 2 * m_val * cur_p - 1
                n_cand = a_tr * a_tr - 2
                # Fast single-base Fermat pre-filter before full Lucas certificate
                if pow(2, n_cand - 1, n_cand) != 1:
                    continue
                lucas_p = find_lucas_witness_l05(n_cand, m_val, cur_p)
                if lucas_p is not None:
                    dt_ms = ((time.perf_counter_ns() - t0) // 1_000_000)
                    found_stone = L05ProvenStone(
                        step=step,
                        prime=n_cand,
                        bits=n_cand.bit_length(),
                        digits=len(str(n_cand)),
                        m_mult=m_val,
                        lucas_p=lucas_p,
                        track_a=a_tr,
                        track_b=1,
                        elapsed_ms=dt_ms,
                    )
                    break
            m_base += window

        chain.append(found_stone)
        cur_p = found_stone.prime
    return chain


# ============================================================================
# Section 4: Ladder 2 — Pocklington Z[sqrt(2)] Smooth Split-Prime Staircase
# ============================================================================

@dataclass
class PocklingtonZ2Stone:
    step: int
    prime: int
    bits: int
    digits: int
    k_mult: int
    witness_a: int
    track_z2: Optional[Tuple[int, int]]
    elapsed_ms: int


def verify_pocklington_chain(chain: List[PocklingtonZ2Stone]) -> bool:
    """Independent deterministic auditor for a Pocklington 1-mod-8 prime chain."""
    if not chain or not prove_small_prime_trial(chain[0].prime):
        return False
    for idx in range(1, len(chain)):
        prev_p = chain[idx - 1].prime
        st = chain[idx]
        if st.prime != 8 * st.k_mult * prev_p + 1:
            return False
        if prev_p * prev_p <= st.prime:
            return False  # Requires prev_p > sqrt(N)
        u = pow(st.witness_a, 8 * st.k_mult, st.prime)
        if pow(u, prev_p, st.prime) != 1:
            return False
        if math.gcd(u - 1, st.prime) != 1:
            return False
        if st.track_z2 is not None:
            a, b = st.track_z2
            if a * a - 2 * b * b != st.prime:
                return False
    return True


def climb_pocklington_z2_staircase(
    seed_prime: int,
    target_bits: int,
    step_bits: int,
    sieve_primes: List[int],
    cornacchia_max_bits: int = 1024,
) -> List[PocklingtonZ2Stone]:
    """
    Climbs smoothly by +step_bits per stone via N = 8*k*p_i + 1 == 1 (mod 8),
    seeding k from SHA-256(Track_{p_i}) and proving 100% deterministic primality.
    """
    if not prove_small_prime_trial(seed_prime):
        raise ValueError(f"Root seed_prime={seed_prime} failed trial-division proof")

    tr0 = cornacchia_track_z2(seed_prime) if seed_prime.bit_length() <= cornacchia_max_bits else None
    chain: List[PocklingtonZ2Stone] = [
        PocklingtonZ2Stone(
            step=0,
            prime=seed_prime,
            bits=seed_prime.bit_length(),
            digits=len(str(seed_prime)),
            k_mult=0,
            witness_a=0,
            track_z2=tr0,
            elapsed_ms=0,
        )
    ]

    cur_p = seed_prime
    cur_tr = tr0
    step_idx = 0
    while cur_p.bit_length() < target_bits:
        t0 = time.perf_counter_ns()
        step_idx += 1
        max_k = max(1, (cur_p - 2) // 8)
        eff_step = min(max(1, step_bits), max(1, cur_p.bit_length() - 4))
        want_k_bits = max(1, eff_step - 3)
        seed_str = f"{cur_tr[0]}:{cur_tr[1]}" if cur_tr is not None else str(cur_p)
        h_int = int.from_bytes(hashlib.sha256(seed_str.encode("utf-8")).digest(), "big")
        k_base = (1 << (want_k_bits - 1)) | (h_int & ((1 << max(0, want_k_bits - 1)) - 1))
        if k_base > max_k:
            k_base = max(1, max_k // 2)

        odd_sieve = [q for q in sieve_primes if q > 2 and cur_p % q != 0]
        k_cur = max(1, k_base)
        found: Optional[PocklingtonZ2Stone] = None
        while found is None:
            if k_cur > max_k:
                k_cur = 1
            n_cand = 8 * k_cur * cur_p + 1
            if all(n_cand % q != 0 for q in odd_sieve[:256]):
                for a_wit in (2, 3, 5, 7, 11, 13):
                    u_val = pow(a_wit, 8 * k_cur, n_cand)
                    if u_val != 1 and pow(u_val, cur_p, n_cand) == 1 and math.gcd(u_val - 1, n_cand) == 1:
                        tr_next = cornacchia_track_z2(n_cand) if n_cand.bit_length() <= cornacchia_max_bits else None
                        dt_ms = (time.perf_counter_ns() - t0) // 1_000_000
                        found = PocklingtonZ2Stone(
                            step=step_idx,
                            prime=n_cand,
                            bits=n_cand.bit_length(),
                            digits=len(str(n_cand)),
                            k_mult=k_cur,
                            witness_a=a_wit,
                            track_z2=tr_next,
                            elapsed_ms=dt_ms,
                        )
                        break
            k_cur += 1

        chain.append(found)
        cur_p = found.prime
        cur_tr = found.track_z2
    return chain
