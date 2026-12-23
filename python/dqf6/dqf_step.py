#!/usr/bin/env python3
r"""
dqf6_titan_prime_engine.py :: Multi-Core Vectorized DQF 6.1 (v3.8.2) Titan Prime Engine
=======================================================================================
Combines Discovery 31's 46%-density Fermat-Rim Hotspot L_{k, delta} = (2^(k+1)+1, 2^k-delta),
a 2,000,000-bound vectorized bytearray split-spoke stride sieve, speculative multi-core
wave execution, and `dqf6_core.py` (v3.8.2) Chiral-16 wire self-healing.
"""

from __future__ import annotations

import argparse
from concurrent.futures import FIRST_COMPLETED, ProcessPoolExecutor, wait
import json
import math
import os
from pathlib import Path
import sys
import time
from typing import Dict, List, Optional, Sequence, Tuple

if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)

try:
    import gmpy2  # type: ignore
    HAS_GMPY2 = True
except ImportError:
    gmpy2 = None
    HAS_GMPY2 = False

import dqf6_core as dqf


# ============================================================================
# IDLE Quick-Tuning Knobs (Edit here & press F5 in Windows IDLE!)
# ============================================================================
TITAN_BIT_TARGETS = (2048, 4096, 8192, 16384, 32768)  # Add 65536 for a 19,729-digit prime!
PRIMES_PER_SIZE = 1            # Number of Titan primes to find at each bit-width
CORNER_FAMILY = "fermat_left"  # "fermat_left" (46% hotspot), "mersenne_right", or "chiral_twin"
VECTOR_SIEVE_LIMIT = 2_000_000 # Vectorized split-prime spoke sieve bound
MAX_WORKERS = 0                # 0 = use all logical CPU cores (os.cpu_count())


# ============================================================================
# Section 1: Startup Vectorized Split-Prime Table & Fast Bytearray Stride Sieve
# ============================================================================

def build_split_sieve_table(limit: int) -> Tuple[List[Tuple[int, int]], List[int]]:
    """
    Odd-only bytearray Eratosthenes sieve up to `limit`, returning:
      - `split_inv_rt2`: [(q, sqrt(2)^(-1) mod q), ...] for all split primes q in {1, 7} mod 8
        using the zero-inversion identity r^(-1) == r * ((q + 1) // 2) (mod q)!
      - `inert_small`  : small inert primes q <= 20,000 to pre-strip any gcd(a, b) > 1.
    """
    half = (limit - 1) // 2
    sieve = bytearray([1]) * (half + 1)
    sieve[0] = 0
    for i in range(1, int(math.isqrt(limit)) // 2 + 1):
        if sieve[i]:
            p = 2 * i + 1
            start = (p * p - 1) // 2
            sieve[start::p] = bytearray((half - start) // p + 1)

    split_table: List[Tuple[int, int]] = []
    inert_small: List[int] = []
    for i, ok in enumerate(sieve):
        if not ok:
            continue
        q = 2 * i + 1
        rem8 = q & 7
        if rem8 == 7:
            rt2 = pow(2, (q + 1) >> 2, q)
            inv_rt2 = (rt2 * ((q + 1) >> 1)) % q
            split_table.append((q, inv_rt2))
        elif rem8 == 1:
            rt2_opt = dqf.sqrt_mod_p(2, q)
            if rt2_opt is not None:
                inv_rt2 = (rt2_opt * ((q + 1) >> 1)) % q
                split_table.append((q, inv_rt2))
        elif q <= 20_000:
            inert_small.append(q)
    return split_table, inert_small


def sieve_delta_window_vectorized(
    k_gen: int,
    delta_start: int,
    window: int,
    family: str,
    split_table: Sequence[Tuple[int, int]],
    inert_small: Sequence[int],
) -> List[int]:
    """Crosses off all composite spokes in `[delta_start .. delta_start + window - 1]` via slice strides."""
    alive = bytearray([1]) * window
    signs = (1, -1) if family == "chiral_twin" else ((-1,) if family == "mersenne_right" else (1,))

    for sgn in signs:
        for q_in in inert_small:
            bm = pow(2, k_gen, q_in)
            if (2 * bm + sgn) % q_in == 0:
                off = (bm - delta_start) % q_in
                if off < window:
                    alive[off::q_in] = bytearray((window - 1 - off) // q_in + 1)

    for q, inv_rt2 in split_table:
        bm = pow(2, k_gen, q)
        for sgn in signs:
            am = (2 * bm + sgn) % q
            if am == 0:
                off = (bm - delta_start) % q
                if off < window:
                    alive[off::q] = bytearray((window - 1 - off) // q + 1)
            else:
                sp = (am * inv_rt2) % q
                r1 = (bm - sp) % q
                r2 = (bm + sp) % q
                off1 = (r1 - delta_start) % q
                if off1 < window:
                    alive[off1::q] = bytearray((window - 1 - off1) // q + 1)
                if r2 != r1:
                    off2 = (r2 - delta_start) % q
                    if off2 < window:
                        alive[off2::q] = bytearray((window - 1 - off2) // q + 1)

    return [delta_start + idx for idx, ok in enumerate(alive) if ok]


# ============================================================================
# Section 2: Top-Level Multi-Core Worker (Zero stdout / Tiny 3-Int IPC)
# ============================================================================

def _strong_prp_bases(n: int, bases: Tuple[int, ...]) -> bool:
    d = n - 1
    s = (d & -d).bit_length() - 1
    d >>= s
    if HAS_GMPY2:
        n_m, d_m = gmpy2.mpz(n), gmpy2.mpz(d)
        nm1 = n_m - 1
        for a in bases:
            x = gmpy2.powmod(a, d_m, n_m)
            if x == 1 or x == nm1:
                continue
            for _ in range(s - 1):
                x = (x * x) % n_m
                if x == nm1:
                    break
            else:
                return False
        return True

    for a in bases:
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


def _worker_titan_test(task: Tuple[int, int, int]) -> Optional[Tuple[int, float]]:
    """
    Worker task: `(k_gen, mode_code, delta)` where mode_code:
      0 = fermat_left L_{k, delta}, 1 = mersenne_right M_{k, delta}, 2 = chiral_twin (both!)
    """
    t0 = time.perf_counter_ns()
    k_gen, mode_code, delta = task
    b_val = (1 << k_gen) - delta
    if b_val < 1:
        return None

    lead = 1 << (2 * k_gen + 1)
    mid_sh = k_gen + 2
    two_d2_m1 = 2 * delta * delta - 1

    if mode_code in (0, 2):
        a_l = (1 << (k_gen + 1)) + 1
        if math.gcd(a_l, b_val) != 1:
            return None
        p_l = lead + ((delta + 1) << mid_sh) - two_d2_m1
        if not _strong_prp_bases(p_l, (2, 3, 5)):
            return None

    if mode_code in (1, 2):
        a_m = (1 << (k_gen + 1)) - 1
        if math.gcd(a_m, b_val) != 1:
            return None
        p_m = lead + ((delta - 1) << mid_sh) - two_d2_m1
        if not _strong_prp_bases(p_m, (2, 3, 5)):
            return None

    return delta, ((time.perf_counter_ns() - t0) // 1_000_000)


# ============================================================================
# Section 3: Speculative Multi-Core Wave Dispatcher & v3.8.2 Chiral Packaging
# ============================================================================

def pack_and_verify_v382(a_val: int, b_val: int, p_val: int, run_wire_heal: bool) -> Dict[str, object]:
    """Packs with v3.8.2 `pack_chiral16_auto` (or `pack_chiral_auto` fallback) + optional wire heal."""
    if hasattr(dqf, "pack_chiral16_auto"):
        c_blob, c_mode, c_bits, c_tag = dqf.pack_chiral16_auto(a_val, b_val)
        assert dqf.unpack_chiral16_auto(c_blob, require_prime=False) == (a_val, b_val)
        tag_hex = f"0x{c_tag:04x}"
        heal_status = "skipped(>4096b)"
        if run_wire_heal and hasattr(dqf, "heal_chiral_wire_blob"):
            mut = bytearray(c_blob)
            mut[min(3, len(mut) - 1)] ^= 0x10
            h_blob, h_tr, _ = dqf.heal_chiral_wire_blob(
                bytes(mut), expected_norm_p=p_val, chiral_bits=16, require_prime=False
            )
            assert h_blob == c_blob and h_tr == (a_val, b_val)
            heal_status = "1-Bit Wire Heal=OK"
    else:
        c_blob, c_mode, c_bits, c_tag = dqf.pack_chiral_auto(a_val, b_val)
        assert dqf.unpack_chiral_auto(c_blob) == (a_val, b_val)
        tag_hex = f"0x{c_tag:02x}"
        heal_status = "Chiral-8=OK"

    runs = dqf.encode_rle_runs(a_val, b_val)
    tot_ops = sum(cnt for _, cnt in runs)
    p0_ops = sum(cnt for op, cnt in runs if op == 0)
    return {
        "wire_mode": c_mode,
        "wire_bits": c_bits,
        "wire_hex": c_blob.hex(),
        "wire_bytes_len": len(c_blob),
        "tag_hex": tag_hex,
        "heal_status": heal_status,
        "p0_ops": p0_ops,
        "total_ops": tot_ops,
        "p0_pct": (100 * p0_ops) // max(1, tot_ops),
    }


def hunt_titan_primes_parallel(
    pool: Optional[ProcessPoolExecutor],
    workers: int,
    target_bits: int,
    count: int,
    family: str,
    split_table: Sequence[Tuple[int, int]],
    inert_small: Sequence[int],
) -> List[Dict[str, object]]:
    k_gen = (target_bits >> 1) - 1
    mode_code = 2 if family == "chiral_twin" else (1 if family == "mersenne_right" else 0)
    est_digits = (target_bits * 30103) // 100000 + 1

    print(
        f"\n  [Launching {target_bits:,}-bit (~{est_digits:,}-digit) wave across {workers} cores...]",
        flush=True,
    )

    t_s0 = time.perf_counter_ns()
    window = 65_536
    delta_cursor = 1
    survivors = sieve_delta_window_vectorized(
        k_gen, delta_cursor, window, family, split_table, inert_small
    )
    delta_cursor += window
    sieve_ms = ((time.perf_counter_ns() - t_s0) // 1_000_000)

    results: List[Dict[str, object]] = []
    surv_idx = 0
    t_wave0 = time.perf_counter_ns()

    while len(results) < count:
        if surv_idx >= len(survivors):
            survivors.extend(
                sieve_delta_window_vectorized(k_gen, delta_cursor, window, family, split_table, inert_small)
            )
            delta_cursor += window

        win_delta: Optional[int] = None
        worker_pow_ms = 0
        dispatched = 0

        if pool is None or workers <= 1:
            while surv_idx < len(survivors):
                d_cand = survivors[surv_idx]
                surv_idx += 1
                dispatched += 1
                hit = _worker_titan_test((k_gen, mode_code, d_cand))
                if hit is not None:
                    win_delta, worker_pow_ms = hit
                    break
        else:
            in_flight = set()
            wave_width = max(workers, workers * 2 if target_bits <= 4096 else workers)
            while len(in_flight) < wave_width and surv_idx < len(survivors):
                d_cand = survivors[surv_idx]
                surv_idx += 1
                dispatched += 1
                in_flight.add(pool.submit(_worker_titan_test, (k_gen, mode_code, d_cand)))

            while in_flight:
                done, in_flight = wait(in_flight, return_when=FIRST_COMPLETED)
                for fut in done:
                    res = fut.result()
                    if res is not None and (win_delta is None or res[0] < win_delta):
                        win_delta, worker_pow_ms = res
                if win_delta is not None:
                    for fut in in_flight:
                        fut.cancel()
                    break
                while len(in_flight) < wave_width and surv_idx < len(survivors):
                    d_cand = survivors[surv_idx]
                    surv_idx += 1
                    dispatched += 1
                    in_flight.add(pool.submit(_worker_titan_test, (k_gen, mode_code, d_cand)))

        if win_delta is not None:
            wall_ms = ((time.perf_counter_ns() - t_wave0) // 1_000_000)
            sgn = -1 if mode_code == 1 else 1
            a_val = (1 << (k_gen + 1)) + sgn
            b_val = (1 << k_gen) - win_delta
            p_val = (1 << (2 * k_gen + 1)) + ((win_delta + sgn) << (k_gen + 2)) - (2 * win_delta * win_delta - 1)
            assert p_val == a_val * a_val - 2 * b_val * b_val

            wire_meta = pack_and_verify_v382(a_val, b_val, p_val, run_wire_heal=(target_bits <= 4096))
            p_str = str(p_val)
            lbl = (
                f"Twin L/M_{{{k_gen}, {win_delta}}}"
                if mode_code == 2
                else f"{'M' if mode_code == 1 else 'L'}_{{{k_gen}, {win_delta}}}"
            )
            results.append({
                "label": lbl,
                "k": k_gen,
                "delta": win_delta,
                "bits": p_val.bit_length(),
                "digits": len(p_str),
                "prime": p_val,
                "prime_str": p_str,
                "formula": f"2^{2 * k_gen + 1} + {win_delta + sgn}*2^{k_gen + 2} - {2 * win_delta * win_delta - 1}",
                "sieve_ms": sieve_ms,
                "worker_pow_ms": worker_pow_ms,
                "wall_ms": wall_ms,
                "dispatched": dispatched,
                **wire_meta,
            })
            t_wave0 = time.perf_counter_ns()

    return results


# ============================================================================
# Section 4: CLI / IDLE Main Runner
# ============================================================================

def main() -> None:
    parser = argparse.ArgumentParser(description="Multi-Core Vectorized DQF 6.1 (v3.8.2) Titan Prime Engine")
    parser.add_argument("--bits", type=int, nargs="*", default=list(TITAN_BIT_TARGETS))
    parser.add_argument("--count", type=int, default=PRIMES_PER_SIZE)
    parser.add_argument("--family", choices=("fermat_left", "mersenne_right", "chiral_twin"), default=CORNER_FAMILY)
    parser.add_argument("--sieve", type=int, default=VECTOR_SIEVE_LIMIT)
    parser.add_argument("--workers", type=int, default=MAX_WORKERS)
    args, _ = parser.parse_known_args()

    base_dir = Path(__file__).resolve().parent if "__file__" in globals() else Path.cwd()
    txt_out = base_dir / "titan_primes_found.txt"
    json_out = base_dir / "titan_primes_ledger.json"

    workers = args.workers if args.workers > 0 else (os.cpu_count() or 4)
    backend = "gmpy2 C-FFT" if HAS_GMPY2 else "Pure-Python"
    ver = getattr(dqf, "__version__", "6.1")

    print("=" * 96)
    print(f" DQF 6.1 ({ver}) MULTI-CORE VECTORIZED TITAN PRIME ENGINE")
    print("=" * 96)
    t_init = time.perf_counter_ns()
    split_table, inert_small = build_split_sieve_table(args.sieve)
    init_ms = ((time.perf_counter_ns() - t_init) // 1_000_000)
    print(f" CPU Workers : {workers} cores  |  Backend: {backend}  |  Corner Family: {args.family}")
    print(f" Spoke Sieve : {len(split_table):,} split primes <= {args.sieve:,} precomputed in {init_ms:.1f} ms")
    print(f" Output Files: {txt_out.name}  &  {json_out.name}")
    print("-" * 96)

    pool: Optional[ProcessPoolExecutor] = None
    try:
        if workers > 1:
            pool = ProcessPoolExecutor(max_workers=workers)
    except Exception:
        pool = None

    ledger: List[Dict[str, object]] = []
    t_all = time.perf_counter_ns()
    try:
        for b_target in args.bits:
            hits = hunt_titan_primes_parallel(
                pool, workers, b_target, args.count, args.family, split_table, inert_small
            )
            for h in hits:
                ps: str = h["prime_str"]  # type: ignore[assignment]
                comp = h["bits"] / h["wire_bits"]  # type: ignore[operator]
                print(
                    f"  TITAN HIT: {h['label']:<17s} | {h['bits']:,} bits ({h['digits']:,} exact decimal digits)\n"
                    f"    Equation   : p = {h['formula']}\n"
                    f"    Digits     : {ps[:24]} ... [{h['digits'] - 48:,} middle digits] ... {ps[-24:]}\n"
                    f"    ChiralWire : {h['wire_bits']}b ({h['wire_bytes_len']}B, Tag={h['tag_hex']}, {comp:.1f}x comp): "
                    f"{h['wire_hex']} [{h['heal_status']}]\n"
                    f"    Telemetry  : Sieve={h['sieve_ms']:.1f} ms | 1-Pow={h['worker_pow_ms']/1000:.2f}s | "
                    f"Wall={h['wall_ms']/1000:.2f}s ({h['dispatched']} parallel tasks)"
                )
                with open(txt_out, "a", encoding="utf-8") as fh:
                    fh.write(
                        f"=== {h['label']} | {h['bits']} bits ({h['digits']} digits) | "
                        f"ChiralWire={h['wire_hex']} ===\nFormula: {h['formula']}\n{ps}\n\n"
                    )
                rec = {k: v for k, v in h.items() if k not in ("prime", "prime_str")}
                ledger.append(rec)
                json_out.write_text(json.dumps(ledger, indent=2), encoding="utf-8")
    except KeyboardInterrupt:
        print("\n  [Interrupted] Stopping cleanly — all completed Titan primes are saved to disk!")
    finally:
        if pool is not None:
            pool.shutdown(wait=False, cancel_futures=True)

    print("\n" + "=" * 96)
    print(f" Completed Titan Prime sweep in {(time.perf_counter_ns() - t_all) // 1_000_000} ms -> Saved full digits to {txt_out.name}")
    print("=" * 96)


if __name__ == "__main__":
    main()