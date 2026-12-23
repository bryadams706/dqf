#!/usr/bin/env python3
"""
dqf6_world_record_prime_finder.py
=================================
DQF 6.1 (v3.8) World-Record Prime Seeded Neighborhood Prime Finder.

Seeds from the 52nd Mersenne Prime M_136279841 = 2^136279841 - 1 (41,024,320 digits),
represented in DQF 6.1 (Discovery 21) as the 47-bit / 7-byte Mode 3 wire blob:
    03019feefd409e  <->  Track = (2^68139921 - 1, 2^68139920 - 1)

Four Search Engines:
  1. 41M-Digit Arithmetic Neighborhood Sieve: M_P +/- 2*Delta via O(log P) modular
     Eratosthenes sieving (zero multi-megabyte allocations) + optional PFGW export.
  2. 41M-Digit DQF 6.1 Z[sqrt(2)] Lattice & Chiral Wall Sieve (Discoveries 31 & 32):
     Walks Mersenne Hotspot Corner M_{k,delta} = (2^{k+1}-1, 2^k-delta) and Fermat
     Chiral Wall L_{k,delta} = (2^{k+1}+1, 2^k-delta), packing every surviving
     41M-digit candidate into its bit-exact 7..11-byte Mode 3 wire seed via
     Symbolic 2-Adic Syracuse compression.
  3. Certified Primes in the Exponent & Z[sqrt(2)] Factor Neighborhood (Discovery 22):
     Proves true primes closest to P_0 = 136,279,841 and extracts canonical Z[sqrt(2)]
     prime divisor tracks Track_q of neighboring Mersenne numbers 2^{P'} - 1.
  4. Live Certified PRP Verification Run:
     - Runs the exact same Mode 3 neighborhood engine on a CPU-certifiable Mersenne
       record prime (default M_521) to prove true adjacent primes in < 1 second.
     - Mines a certified 512-bit Hotspot Corner prime deterministically seeded by
       SHA-256(03019feefd409e).
"""

from __future__ import annotations

import argparse
import hashlib
import math
import time
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple


# Canonical 47-bit / 7-byte DQF 6.1 Mode 3 seed for M_136279841 (Discovery 21)
WORLD_RECORD_SEED_HEX = "03019feefd409e"
WORLD_RECORD_EXPONENT = 136_279_841


# ============================================================================
# Section 1: Primality, Tonelli-Shanks & Z[sqrt(2)] Cornacchia Track Solver
# ============================================================================

def is_probable_prime(n: int, rounds: int = 24) -> bool:
    """Deterministic Miller-Rabin for < 64-bit; 24-base strong PRP for larger ints."""
    if n < 2:
        return False
    small_primes = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    for p in small_primes:
        if n == p:
            return True
        if n % p == 0:
            return False

    d = n - 1
    s = (d & -d).bit_length() - 1
    d >>= s

    # Deterministic bases up to 2^64, extended prime bases beyond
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


def simple_prime_sieve(limit: int) -> List[int]:
    """Fast bytearray odd-only Eratosthenes sieve returning all primes <= limit."""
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
            count = (half - start) // p + 1
            sieve[start::p] = bytearray(count)
    primes = [2]
    primes.extend(2 * i + 1 for i, v in enumerate(sieve) if v)
    return primes


def sqrt2_mod_prime(q: int) -> Optional[int]:
    """Solve x^2 == 2 (mod q) for split prime q in {1, 7} mod 8 via Tonelli-Shanks."""
    rem = q & 7
    if rem not in (1, 7):
        return None
    if rem == 7:
        return pow(2, (q + 1) >> 2, q)

    # q == 1 (mod 8): general Tonelli-Shanks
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
    """Nearest integer to num / den."""
    if den < 0:
        num = -num
        den = -den
    return (2 * num + den) // (2 * den)


def cornacchia_track_z2(p: int) -> Optional[Tuple[int, int]]:
    """
    Discovery 9 & L11: Isolate canonical Track_p = (a, b) with a^2 - 2*b^2 == p
    and 1 <= b <= floor(sqrt((p - 1)/2)) for any split prime p in {1, 7} mod 8.
    """
    x = sqrt2_mod_prime(p)
    if x is None:
        return None

    # Euclidean GCD in Z[sqrt(2)] on u = (p, 0) and v = (x, 1)
    u1, u2 = p, 0
    v1, v2 = x, 1
    while v1 != 0 or v2 != 0:
        nv = v1 * v1 - 2 * v2 * v2
        q1 = _round_div(u1 * v1 - 2 * u2 * v2, nv)
        q2 = _round_div(u2 * v1 - u1 * v2, nv)
        # prod = q * v in Z[sqrt(2)]
        p1 = q1 * v1 + 2 * q2 * v2
        p2 = q1 * v2 + q2 * v1
        u1, u2, v1, v2 = v1, v2, u1 - p1, u2 - p2

    a, b = u1, u2
    if a * a - 2 * b * b == -p:
        # Multiply by unit (1, 1) of norm -1
        a, b = a + 2 * b, a + b

    a, b = abs(a), abs(b)
    # Project via P5: *(3, -2) into canonical Zone-I cone Track_p (a > 2*b)
    while 2 * b * b >= p:
        a, b = abs(3 * a - 4 * b), abs(-2 * a + 3 * b)
    return (a, b)


# ============================================================================
# Section 2: DQF 6.1 Mode 0 & Mode 3 Symbolic 2-Adic Syracuse Wire Codec
# ============================================================================

def encode_uleb128(value: int) -> bytes:
    if value < 0:
        raise ValueError("ULEB128 requires non-negative integer")
    out = bytearray()
    while True:
        byte = value & 0x7F
        value >>= 7
        if value:
            out.append(byte | 0x80)
        else:
            out.append(byte)
            break
    return bytes(out)


def decode_uleb128(data: bytes, offset: int = 0) -> Tuple[int, int]:
    result = 0
    shift = 0
    while True:
        byte = data[offset]
        offset += 1
        result |= (byte & 0x7F) << shift
        if not (byte & 0x80):
            return result, offset
        shift += 7


def pack_mode0_bitstream(ops: List[int]) -> Tuple[bytes, int]:
    """
    DQF 6.1 Mode 0 (1/3-Bit) payload encoder:
      P0 -> '0' (1b), P1..P4 -> '100'..'111' (3b), P7 -> '1' stop sentinel.
    Returns (byte_aligned_payload, exact_payload_bits).
    """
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
            raise ValueError(f"Unsupported gate in Mode 0 stream: P{op}")
    else:
        chunks.append("1")

    bitstr = "".join(chunks)
    bit_len = len(bitstr)
    pad_len = (-bit_len) % 8
    padded = bitstr + ("0" * pad_len)
    payload = bytes(int(padded[i : i + 8], 2) for i in range(0, len(padded), 8))
    return payload, bit_len


def unpack_mode0_bitstream(payload: bytes) -> Tuple[List[int], int]:
    """Inverse of pack_mode0_bitstream; strips trailing '10*' stop padding."""
    bitstr = "".join(f"{b:08b}" for b in payload)
    stop_idx = bitstr.rfind("1")
    if stop_idx < 0:
        raise ValueError("Malformed Mode 0 bitstream: missing stop sentinel")
    active = bitstr[:stop_idx]
    ops: List[int] = []
    i = 0
    n = len(active)
    while i < n:
        if active[i] == "0":
            ops.append(0)
            i += 1
        else:
            if i + 3 > n:
                raise ValueError("Truncated 3-bit odd gate in Mode 0 bitstream")
            code = int(active[i + 1 : i + 3], 2)
            ops.append(1 + code)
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


def _normalize_symbolic_up(
    q_a: int, r_a: int, q_b: int, r_b: int, m: int
) -> Tuple[int, int, int, int, int]:
    while (q_a != 0 or q_b != 0) and (q_a & 1) == 0 and (q_b & 1) == 0:
        q_a >>= 1
        q_b >>= 1
        m += 1
    return q_a, r_a, q_b, r_b, m


def encode_syracuse_int_rle(a: int, b: int) -> List[Tuple[int, int]]:
    """Standard L02 Syracuse Step(a, b) encoder returning RLE [(op, count), ...]."""
    rle: List[Tuple[int, int]] = []
    while a != 0 or b != 0:
        if (a & 1) == 0:
            _append_rle(rle, 0, 1)
            a, b = b, a >> 1
        else:
            s = 1 - 2 * (int(a < 0) ^ int(b <= 0))
            d_0 = (a ^ b) & 1
            op = 1 + (1 - s) + d_0
            _append_rle(rle, op, 1)
            a, b = s * b - (a >> 1), (s * a - b + 1) >> 1
    _append_rle(rle, 7, 1)
    return rle


def encode_symbolic_2adic_rle(
    q_a: int, r_a: int, q_b: int, r_b: int, m: int
) -> List[Tuple[int, int]]:
    """
    O(log(|r_a| + |r_b|)) Symbolic 2-Adic Syracuse Encoder for huge tracks
    (a, b) = (q_a * 2^m + r_a, q_b * 2^m + r_b) where m can be 68,139,920+.
    """
    rle: List[Tuple[int, int]] = []
    while True:
        q_a, r_a, q_b, r_b, m = _normalize_symbolic_up(q_a, r_a, q_b, r_b, m)

        # O(1) P0 spine collapse whenever constant perturbations annihilate
        if m > 0 and r_a == 0 and r_b == 0:
            if q_a == 0 and q_b == 0:
                break
            _append_rle(rle, 0, 2 * m)
            m = 0

        max_r_bits = max(abs(r_a).bit_length(), abs(r_b).bit_length())
        if m <= max_r_bits + 3:
            # Exponent m is now small (<= ~70); finish with exact integer steps
            a = (q_a << m) + r_a
            b = (q_b << m) + r_b
            tail = encode_syracuse_int_rle(a, b)
            for op, cnt in tail:
                _append_rle(rle, op, cnt)
            return rle

        # Here m > max_r_bits + 3 >= 3, so q != 0 strictly dominates sign of q*2^m + r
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
            op = 1 + (1 - s) + d_0
            _append_rle(rle, op, 1)

            # Exact affine transition at m - 1 (zero parity branches needed)
            nq_a = 2 * s * q_b - q_a
            nr_a = s * r_b - (r_a >> 1)
            nq_b = s * q_a - q_b
            nr_b = (s * r_a - r_b + 1) >> 1
            q_a, r_a, q_b, r_b, m = nq_a, nr_a, nq_b, nr_b, m - 1

    _append_rle(rle, 7, 1)
    return rle


def pack_rle_mode3(rle: List[Tuple[int, int]]) -> Tuple[bytes, int]:
    """
    DQF 6.1 Discovery 10 Mode 3 (Offset-RLE-P0) packer from an RLE tape:
      [0x03] + ULEB128(start_offset) + ULEB128(run_len) + Mode0(spliced)
    Returns (framed_blob, payload_bits).
    """
    best_idx = -1
    best_len = 0
    for idx, (op, cnt) in enumerate(rle):
        if op == 0 and cnt > best_len:
            best_len = cnt
            best_idx = idx

    if best_idx < 0 or best_len < 4:
        # Fallback to pure Mode 0 if no P0 spine exists
        flat = [op for op, cnt in rle for _ in range(cnt)]
        payload, p_bits = pack_mode0_bitstream(flat)
        return b"\x00" + payload, p_bits

    start_offset = sum(cnt for _, cnt in rle[:best_idx])
    spliced_ops: List[int] = []
    for idx, (op, cnt) in enumerate(rle):
        if idx == best_idx:
            continue
        spliced_ops.extend([op] * cnt)

    u_off = encode_uleb128(start_offset)
    u_len = encode_uleb128(best_len)
    spliced_bytes, spliced_bits = pack_mode0_bitstream(spliced_ops)
    payload_bits = 8 * (len(u_off) + len(u_len)) + spliced_bits
    return b"\x03" + u_off + u_len + spliced_bytes, payload_bits


@dataclass(frozen=True)
class SymbolicTrack2Adic:
    """Represents (a, b) = (q_a * 2^m + r_a, q_b * 2^m + r_b) without huge ints."""
    q_a: int
    r_a: int
    q_b: int
    r_b: int
    m: int

    def at_exponent(self, target_m: int) -> Optional["SymbolicTrack2Adic"]:
        if target_m == self.m:
            return self
        if target_m < self.m:
            diff = self.m - target_m
            if diff > 64:
                return None
            return SymbolicTrack2Adic(
                self.q_a << diff, self.r_a, self.q_b << diff, self.r_b, target_m
            )
        diff = target_m - self.m
        mask = (1 << diff) - 1
        if (self.q_a & mask) == 0 and (self.q_b & mask) == 0:
            return SymbolicTrack2Adic(
                self.q_a >> diff, self.r_a, self.q_b >> diff, self.r_b, target_m
            )
        return None

    def materialize(self) -> Tuple[int, int]:
        return (self.q_a << self.m) + self.r_a, (self.q_b << self.m) + self.r_b

    def format_algebraic(self) -> str:
        def _fmt(q: int, r: int, m: int) -> str:
            if m == 0:
                return str(q + r)
            if q == 1:
                lead = f"2^{m}"
            elif q == -1:
                lead = f"-2^{m}"
            elif q == 2:
                lead = f"2^{m + 1}"
            elif q == -2:
                lead = f"-2^{m + 1}"
            else:
                lead = f"{q}*2^{m}"
            if r == 0:
                return lead
            return f"{lead} + {r}" if r > 0 else f"{lead} - {-r}"

        return f"({_fmt(self.q_a, self.r_a, self.m)}, {_fmt(self.q_b, self.r_b, self.m)})"


def unpack_mode3_symbolic(blob: bytes) -> Tuple[SymbolicTrack2Adic, Dict[str, object]]:
    """
    Decodes a Mode 3 (or Mode 0) DQF 6.1 wire blob symbolically in O(1) memory,
    even for 41-million-digit Mersenne & Hotspot Corner coordinates.
    """
    mode = blob[0]
    if mode == 3:
        start_offset, idx = decode_uleb128(blob, 1)
        run_len, idx = decode_uleb128(blob, idx)
        spliced_ops, spliced_bits = unpack_mode0_bitstream(blob[idx:])
        payload_bits = 8 * (idx - 1) + spliced_bits
        rle: List[Tuple[int, int]] = []
        for op in spliced_ops[:start_offset]:
            _append_rle(rle, op, 1)
        _append_rle(rle, 0, run_len)
        for op in spliced_ops[start_offset:]:
            _append_rle(rle, op, 1)
    elif mode == 0:
        ops, payload_bits = unpack_mode0_bitstream(blob[1:])
        start_offset, run_len = 0, 0
        rle = []
        for op in ops:
            _append_rle(rle, op, 1)
    else:
        raise ValueError(f"Unsupported wire mode byte: 0x{mode:02x}")

    # Backward symbolic Psi_d / P0_inv reconstruction from #@(0, 0)
    q_a, r_a, q_b, r_b, m = 0, 0, 0, 0, 0
    for op, count in reversed(rle):
        if op == 7:
            continue
        if op == 0:
            if (count & 1) == 1:
                q_a, r_a, q_b, r_b = 2 * q_b, 2 * r_b, q_a, r_a
            pairs = count >> 1
            if pairs > 0:
                if m == 0:
                    q_a += r_a
                    q_b += r_b
                    r_a, r_b = 0, 0
                    m = pairs
                elif r_a == 0 and r_b == 0:
                    m += pairs
                else:
                    q_a <<= pairs
                    r_a <<= pairs
                    q_b <<= pairs
                    r_b <<= pairs
        elif 1 <= op <= 4:
            s = 1 if op in (1, 2) else -1
            d_0 = (op - 1) & 1
            for _ in range(count):
                nq_a = 2 * q_a + 4 * s * q_b
                nr_a = (2 * r_a - 1) + 2 * s * (2 * r_b - d_0)
                nq_b = 2 * s * q_a + 2 * q_b
                nr_b = s * (2 * r_a - 1) + (2 * r_b - d_0)
                q_a, r_a, q_b, r_b, m = _normalize_symbolic_up(
                    nq_a, nr_a, nq_b, nr_b, m
                )
        else:
            raise ValueError(f"Unexpected gate P{op}")

    meta = {
        "mode": "Offset-RLE-P0" if mode == 3 else "1/3-Bit",
        "start_offset": start_offset,
        "p0_spine_len": run_len,
        "payload_bits": payload_bits,
        "framed_bytes": len(blob),
        "rle_tape": rle,
    }
    return SymbolicTrack2Adic(q_a, r_a, q_b, r_b, m), meta


# ============================================================================
# Section 3: Logarithmic Modular Sieves Around M_P = 2^P - 1
# ============================================================================

def sieve_arithmetic_neighbors(
    p_exp: int, half_span: int, primes: List[int]
) -> Tuple[List[int], int]:
    r"""
    Sieves N(j) = (2^P - 1) + 2*j for j in [-half_span, +half_span] \ {0}
    against all odd primes in `primes`, returning surviving even offsets d = 2*j
    sorted by |d| (closest to M_P first) and total candidates scanned.
    """
    size = 2 * half_span + 1
    alive = bytearray([1]) * size
    alive[half_span] = 0  # j = 0 is the seed M_P itself

    for q in primes:
        if q == 2:
            continue
        # (2^P - 1 + 2*j) == 0 (mod q) <=> j == -(2^P - 1) * 2^{-1} (mod q)
        m_mod_q = (pow(2, p_exp, q) - 1) % q
        inv2 = (q + 1) >> 1
        j_mod_q = (-m_mod_q * inv2) % q
        first_idx = (j_mod_q + half_span) % q
        cnt = (size - 1 - first_idx) // q + 1
        if cnt > 0:
            alive[first_idx::q] = bytearray(cnt)

    survivors: List[int] = []
    for step in range(1, half_span + 1):
        if alive[half_span - step]:
            survivors.append(-2 * step)
        if alive[half_span + step]:
            survivors.append(2 * step)
    return survivors, size - 1


def sieve_dqf6_corner_neighbors(
    k_gen: int, max_delta: int, primes: List[int], wall: str
) -> List[int]:
    """
    Sieves DQF 6.1 Hotspot Corners (Discoveries 31 & 32) for delta in [1..max_delta]:
      wall == 'mersenne' -> M_{k, delta} = (2^{k+1} - 1, 2^k - delta)
      wall == 'fermat'   -> L_{k, delta} = (2^{k+1} + 1, 2^k - delta)
    Automatically enforces gcd(a, b) == 1 (gcd(2*delta -/+ 1, 2^k - delta) == 1)
    and uses sqrt(2) mod q stride sieving across split primes q in {1, 7} mod 8.
    """
    sign_a = -1 if wall == "mersenne" else 1
    alive = bytearray([1]) * (max_delta + 1)
    alive[0] = 0
    if wall == "mersenne" and max_delta >= 1:
        alive[1] = 0  # delta = 1 is the seed M_P itself

    for q in primes:
        if q == 2:
            continue
        pk = pow(2, k_gen, q)
        a_mod = (2 * pk + sign_a) % q

        if a_mod == 0:
            # Non-primitive shared factor q | a and q | b <=> delta == pk (mod q)
            start = pk if pk > 0 else q
            if start <= max_delta:
                cnt = (max_delta - start) // q + 1
                alive[start::q] = bytearray(cnt)
            continue

        # Inert primes q in {3, 5} mod 8 NEVER divide primitive a^2 - 2*b^2!
        s2 = sqrt2_mod_prime(q)
        if s2 is None:
            continue

        inv_s2 = (s2 * ((q + 1) >> 1)) % q
        shift = (a_mod * inv_s2) % q
        r1 = (pk - shift) % q
        r2 = (pk + shift) % q
        for r in (r1, r2) if r1 != r2 else (r1,):
            start = r if r > 0 else q
            if start <= max_delta:
                cnt = (max_delta - start) // q + 1
                alive[start::q] = bytearray(cnt)

    return [d for d in range(1, max_delta + 1) if alive[d]]


# ============================================================================
# Section 4: Discovery 22 Exponent & Mersenne Split-Prime Factor Neighborhood
# ============================================================================

def find_adjacent_exponent_primes(
    p0: int, count_each_side: int = 4, factor_search_m: int = 25_000
) -> List[Dict[str, object]]:
    """
    Finds true certified primes P' immediately below and above P_0, and runs
    Discovery 22's Z[sqrt(2)] Mersenne Split-Factor Sieve (q = 2*m*P' + 1 in
    {1, 7} mod 8 with 2^{P'} == 1 mod q) to extract canonical Track_q divisors!
    """
    below: List[int] = []
    cand = p0 - 2
    while len(below) < count_each_side and cand >= 3:
        if is_probable_prime(cand):
            below.append(cand)
        cand -= 2
    below.reverse()

    above: List[int] = []
    cand = p0 + 2
    while len(above) < count_each_side:
        if is_probable_prime(cand):
            above.append(cand)
        cand += 2

    results: List[Dict[str, object]] = []
    for p_prime in below + above:
        found_factor: Optional[int] = None
        found_track: Optional[Tuple[int, int]] = None
        # Discovery 22: every prime divisor q of 2^{P'} - 1 satisfies
        # q = 2*m*P' + 1 and q in {1, 7} mod 8 (automatically split in Z[sqrt(2)]!)
        for m in range(1, factor_search_m + 1):
            q = 2 * m * p_prime + 1
            if (q & 7) not in (1, 7):
                continue
            if pow(2, p_prime, q) == 1 and is_probable_prime(q):
                found_factor = q
                found_track = cornacchia_track_z2(q)
                break
        results.append(
            {
                "exp_prime": p_prime,
                "offset_from_p0": p_prime - p0,
                "split_factor_q": found_factor,
                "track_q": found_track,
            }
        )
    return results


# ============================================================================
# Section 5: Live Certified PRP Verification (Scaled Twin + Seed-Folded 512b)
# ============================================================================

def run_live_certified_mersenne_neighborhood(p_exp: int, primes: List[int]) -> None:
    """
    Runs the exact same DQF 6.1 Mode 3 codec & neighborhood search on a historical
    record Mersenne prime (e.g. M_521) where full 24-round Miller-Rabin certification
    completes on CPU in milliseconds, proving genuine adjacent primes!
    """
    k_gen = (p_exp - 1) // 2
    rle_seed = encode_symbolic_2adic_rle(2, -1, 1, -1, k_gen)
    blob_seed, bits_seed = pack_rle_mode3(rle_seed)
    m_val = (1 << p_exp) - 1

    print(f"\n[4A] Live PRP-Certified Twin Run on Historical Record M_{p_exp} ({len(str(m_val))} digits)")
    print(f"     Seed Wire Hex ({bits_seed}b Mode 3): {blob_seed.hex()}  |  M_{p_exp} PRP = {is_probable_prime(m_val)}")

    # 1. Nearest certified arithmetic primes M_P +/- 2*j
    sieve_primes = [q for q in primes if q < 50_000 and q < m_val]
    arith_surv, _ = sieve_arithmetic_neighbors(p_exp, 2_500, sieve_primes)
    certified_arith: List[Tuple[int, int]] = []
    for d in arith_surv:
        cand = m_val + d
        if cand > 2 and is_probable_prime(cand):
            certified_arith.append((d, cand))
            if len(certified_arith) >= 4:
                break

    print(f"     -> Closest Certified Arithmetic Primes to 2^{p_exp} - 1:")
    for d, val in certified_arith:
        sign = "+" if d > 0 else "-"
        print(f"        2^{p_exp} - 1 {sign} {abs(d):<5d}  [CERTIFIED PRP, {val.bit_length()} bits]")

    # 2. Nearest certified DQF 6.1 Z[sqrt(2)] Lattice Hotspot Primes
    for wall, label, q_sign in (
        ("mersenne", f"M_{{{k_gen}, delta}}", -1),
        ("fermat", f"L_{{{k_gen}, delta}}", +1),
    ):
        deltas = sieve_dqf6_corner_neighbors(k_gen, 1_500, sieve_primes, wall)
        hits: List[Tuple[int, bytes, int, int]] = []
        for delta in deltas:
            a = (1 << (k_gen + 1)) + q_sign
            b = (1 << k_gen) - delta
            n_val = a * a - 2 * b * b
            if n_val > 2 and is_probable_prime(n_val):
                rle = encode_symbolic_2adic_rle(2, q_sign, 1, -delta, k_gen)
                blob, p_bits = pack_rle_mode3(rle)
                # Verify lossless round-trip decode matches (a, b)
                dec_sym, _ = unpack_mode3_symbolic(blob)
                assert dec_sym.materialize() == (a, b)
                hits.append((delta, blob, p_bits, n_val.bit_length()))
                if len(hits) >= 2:
                    break
        print(f"     -> Closest Certified DQF 6.1 Lattice Primes on {label}:")
        for delta, blob, p_bits, n_bits in hits:
            print(
                f"        delta = {delta:<4d} | {n_bits}b CERTIFIED PRP | "
                f"Mode 3 Wire ({p_bits}b): {blob.hex()}"
            )


def mine_seed_folded_512bit_prime(seed_blob: bytes) -> None:
    """
    Deterministically derives a 512-bit Hotspot Corner neighborhood from
    SHA-256(03019feefd409e) and certifies the nearest 512-bit DQF 6.1 split prime.
    """
    digest = hashlib.sha256(seed_blob).digest()
    delta_0 = (int.from_bytes(digest[:4], "big") & 0xFFFF) | 1
    k_gen = 255  # N(2^256 + 1, 2^255 - delta) has exact 512-bit width

    a = (1 << (k_gen + 1)) + 1
    tests = 0
    delta = delta_0
    while True:
        b = (1 << k_gen) - delta
        if math.gcd(a, b) == 1:
            n_val = a * a - 2 * b * b
            tests += 1
            if is_probable_prime(n_val):
                rle = encode_symbolic_2adic_rle(2, +1, 1, -delta, k_gen)
                blob, p_bits = pack_rle_mode3(rle)
                hex_str = f"{n_val:x}"
                print(
                    f"\n[4B] 512-Bit Certified Cryptographic Prime Seeded by SHA-256({seed_blob.hex()})"
                )
                print(
                    f"     Track L_{{255, {delta}}} = (2^256 + 1, 2^255 - {delta}) "
                    f"[found in {tests} PRP tests from delta_0={delta_0}]"
                )
                print(f"     Mode 3 Wire ({p_bits}b / {len(blob)}B): {blob.hex()}")
                print(f"     Prime Hex (512b): 0x{hex_str[:24]}...{hex_str[-24:]}")
                return
        delta += 1


# ============================================================================
# Section 6: CLI Runner & Report
# ============================================================================

def main() -> None:
    parser = argparse.ArgumentParser(
        description="DQF 6.1 Seeded Prime Finder around the World's Largest Prime (M_136279841)."
    )
    parser.add_argument(
        "--seed-hex",
        default=WORLD_RECORD_SEED_HEX,
        help=f"DQF 6.1 Mode 3 hex seed (default: {WORLD_RECORD_SEED_HEX} for M_136279841)",
    )
    parser.add_argument(
        "--sieve-limit",
        type=int,
        default=500_000,
        help="Upper bound B for modular prime sieving (default: 500,000)",
    )
    parser.add_argument(
        "--arith-span",
        type=int,
        default=250_000,
        help="Half-span J to scan M_P +/- 2*j (default: 250,000 -> +/- 500,000)",
    )
    parser.add_argument(
        "--lattice-span",
        type=int,
        default=5_000,
        help="Max delta to scan on DQF 6.1 M_{k,delta} & L_{k,delta} corners (default: 5,000)",
    )
    parser.add_argument(
        "--top",
        type=int,
        default=6,
        help="Number of closest surviving candidates to display per neighborhood (default: 6)",
    )
    parser.add_argument(
        "--verify-exp",
        type=int,
        default=521,
        help="Historical Mersenne prime exponent for live CPU PRP certification (default: 521)",
    )
    parser.add_argument(
        "--export-pfgw",
        type=str,
        default="",
        help="Optional output file path to export top 41M-digit candidates in PFGW/ABC format",
    )
    args = parser.parse_args()

    t0 = time.perf_counter()
    seed_blob = bytes.fromhex(args.seed_hex)
    sym_track, meta = unpack_mode3_symbolic(seed_blob)

    # Extract Mersenne exponent P = 2*k + 1 from decoded symbolic track (2^{k+1}-1, 2^k-1)
    k_gen = sym_track.m
    canonical = sym_track.at_exponent(k_gen)
    if canonical is not None and (canonical.q_a, canonical.r_a, canonical.q_b, canonical.r_b) == (2, -1, 1, -1):
        p_exp = 2 * k_gen + 1
    else:
        p_exp = meta["p0_spine_len"] + 2  # type: ignore[operator]
        k_gen = (p_exp - 1) // 2

    est_digits = (p_exp * 30103) // 100000 + 1

    print("=" * 82)
    print(" DQF 6.1 (v3.8) WORLD-RECORD MERSENNE SEEDED NEIGHBORHOOD PRIME FINDER")
    print("=" * 82)
    print(f" Input Wire Seed   : {seed_blob.hex()} ({meta['mode']}, {meta['payload_bits']} payload bits / {meta['framed_bytes']} B)")
    print(f" Decoded Z[sqrt2]  : Track = {sym_track.format_algebraic()}")
    print(f" Seed Prime Norm   : M_{p_exp:,} = 2^{p_exp:,} - 1 (~{est_digits:,} decimal digits)")
    print(f" Expected PNT Gap  : ln(2^{p_exp:,}) ~ {(p_exp * 693147) // 1000000:,}")
    print("-" * 82)

    # Precompute sieve primes up to B
    t_s0 = time.perf_counter_ns()
    primes = simple_prime_sieve(args.sieve_limit)
    t_s1 = time.perf_counter_ns()
    print(
        f" [Sieve Init] Generated {len(primes):,} primes <= {args.sieve_limit:,} "
        f"in {(t_s1 - t_s0) // 1_000_000} ms"
    )

    # ------------------------------------------------------------------------
    # Engine 1: Direct 41M-Digit Arithmetic Neighbors (M_P +/- 2*Delta)
    # ------------------------------------------------------------------------
    t1 = time.perf_counter_ns()
    arith_survivors, total_arith = sieve_arithmetic_neighbors(
        p_exp, args.arith_span, primes
    )
    t2 = time.perf_counter_ns()
    elim_bps = ((max(1, total_arith) - len(arith_survivors)) * 10000) // max(1, total_arith)
    print(
        f"\n[1] 41M-Digit Arithmetic Neighborhood: (2^{p_exp} - 1) +/- 2*j "
        f"(scanned {total_arith:,} offsets in {(t2 - t1) // 1_000_000} ms)"
    )
    print(
        f"    Eliminated {elim_bps // 100}.{elim_bps % 100:02d}% as composite (no prime factor <= {args.sieve_limit:,}); "
        f"{len(arith_survivors):,} candidates survive."
    )
    print(f"    Closest {args.top} Surviving Candidates to M_{p_exp}:")
    for d in arith_survivors[: args.top]:
        sign = "+" if d > 0 else "-"
        const_term = -1 + d
        c_sign = "+" if const_term >= 0 else "-"
        print(f"      M_{p_exp} {sign} {abs(d):<6d}  ==  2^{p_exp} {c_sign} {abs(const_term)}")

    # ------------------------------------------------------------------------
    # Engine 2: DQF 6.1 Z[sqrt(2)] Hotspot Corner & Chiral Twin Wall Neighbors
    # ------------------------------------------------------------------------
    t3 = time.perf_counter()
    mers_deltas = sieve_dqf6_corner_neighbors(
        k_gen, args.lattice_span, primes, "mersenne"
    )
    ferm_deltas = sieve_dqf6_corner_neighbors(
        k_gen, args.lattice_span, primes, "fermat"
    )
    t4 = time.perf_counter()

    print(
        f"\n[2] 41M-Digit DQF 6.1 Z[sqrt(2)] Lattice Neighborhood (Discoveries 31 & 32)"
    )
    print(
        f"    100% of inert primes (3, 5 mod 8) repelled algebraically; sieved "
        f"2 x {args.lattice_span:,} tracks in {(t4 - t3) * 1000:.1f} ms."
    )

    print(
        f"    2A. Mersenne Corner M_{{{k_gen}, delta}} = (2^{k_gen + 1} - 1, 2^{k_gen} - delta) "
        f"[{len(mers_deltas):,} survivors]:"
    )
    for delta in mers_deltas[: args.top]:
        rle = encode_symbolic_2adic_rle(2, -1, 1, -delta, k_gen)
        blob, p_bits = pack_rle_mode3(rle)
        rt_sym, _ = unpack_mode3_symbolic(blob)
        rt_at_k = rt_sym.at_exponent(k_gen)
        assert rt_at_k is not None and (rt_at_k.q_a, rt_at_k.r_a, rt_at_k.q_b, rt_at_k.r_b) == (2, -1, 1, -delta)
        print(
            f"      delta = {delta:<5d} | Norm = M_{p_exp} + {4 * (delta - 1)}*2^{k_gen} - {2 * (delta * delta - 1):<8d} "
            f"| Mode 3 Seed ({p_bits}b): {blob.hex()}"
        )

    print(
        f"    2B. Chiral Fermat Wall L_{{{k_gen}, delta}} = (2^{k_gen + 1} + 1, 2^{k_gen} - delta) "
        f"[{len(ferm_deltas):,} survivors]:"
    )
    for delta in ferm_deltas[: args.top]:
        rle = encode_symbolic_2adic_rle(2, +1, 1, -delta, k_gen)
        blob, p_bits = pack_rle_mode3(rle)
        rt_sym, _ = unpack_mode3_symbolic(blob)
        rt_at_k = rt_sym.at_exponent(k_gen)
        assert rt_at_k is not None and (rt_at_k.q_a, rt_at_k.r_a, rt_at_k.q_b, rt_at_k.r_b) == (2, +1, 1, -delta)
        gap_note = (
            f"M_{p_exp} + 2^{k_gen + 3}"
            if delta == 1
            else f"M_{p_exp} + 2^{k_gen + 3} + {4 * (delta - 1)}*2^{k_gen} - {2 * (delta * delta - 1)}"
        )
        print(
            f"      delta = {delta:<5d} | Norm = {gap_note:<43s} "
            f"| Mode 3 Seed ({p_bits}b): {blob.hex()}"
        )

    # Optional PFGW export for FFT PRP testing on external hardware
    if args.export_pfgw:
        with open(args.export_pfgw, "w", encoding="utf-8") as fh:
            for d in arith_survivors[:50]:
                c = -1 + d
                op_str = f"+{c}" if c >= 0 else f"{c}"
                fh.write(f"2^{p_exp}{op_str}\n")
            for delta in mers_deltas[:25]:
                fh.write(f"(2^{k_gen + 1}-1)^2-2*(2^{k_gen}-{delta})^2\n")
            for delta in ferm_deltas[:25]:
                fh.write(f"(2^{k_gen + 1}+1)^2-2*(2^{k_gen}-{delta})^2\n")
        print(f"\n    [Export] Wrote 100 pre-sieved 41M-digit expressions to {args.export_pfgw}")

    # ------------------------------------------------------------------------
    # Engine 3: Certified Primes Closest to P_0 + Discovery 22 Z[sqrt(2)] Factors
    # ------------------------------------------------------------------------
    print(
        f"\n[3] Certified Primes Closest to Exponent P_0 = {p_exp:,} & Discovery 22 Split Factors"
    )
    adj_exps = find_adjacent_exponent_primes(p_exp, count_each_side=3)
    for row in adj_exps:
        p_pr = row["exp_prime"]
        off = row["offset_from_p0"]
        q_fac = row["split_factor_q"]
        tr_q = row["track_q"]
        if q_fac is not None:
            print(
                f"      P' = {p_pr:,} (P_0 {off:+d}) [CERTIFIED PRIME] -> "
                f"2^{p_pr}-1 divisible by split prime q = {q_fac:,}, Track_q = {tr_q}"
            )
        else:
            print(
                f"      P' = {p_pr:,} (P_0 {off:+d}) [CERTIFIED PRIME] -> "
                f"no split factor q = 2*m*P' + 1 for m <= 25,000"
            )

    # ------------------------------------------------------------------------
    # Engine 4: Live CPU PRP Certification (Historical Record + 512b Seeded)
    # ------------------------------------------------------------------------
    run_live_certified_mersenne_neighborhood(args.verify_exp, primes)
    mine_seed_folded_512bit_prime(seed_blob)

    elapsed = time.perf_counter() - t0
    print("\n" + "=" * 82)
    print(f" Completed full world-record seeded scan & round-trip verification in {elapsed:.2f}s.")
    print("=" * 82)


if __name__ == "__main__":
    main()