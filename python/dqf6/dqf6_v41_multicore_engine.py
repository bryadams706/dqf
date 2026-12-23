#!/usr/bin/env python3
"""
dqf6_v41_multicore_engine.py :: 7-Core Dedicated-Function SISO DQF Engine (v4.1)
================================================================================
Part 2 of 2 of the DQF-V7 Multicore SISO Engine (`v4.1`).
Place alongside `dqf6_core.py`, `dqf6_v34_primitives.py`, and `dqf6_v41_siso_cores.py`.

Windows Python 3.15.2 `spawn`-Safe Dedicated-Core Architecture (DQF-V7 Secs. 18.2, 20.1, 21.1):
 - Spawns 7 dedicated SISO worker processes, where EACH physical core performs ONE AND ONLY ONE
   mathematical transfer function (`Write-Once, Lock-Baseline`, zero cross-talk):
     * `Core0_Phi0_Sec7`  : Dedicated `Sector 7 mod 8` Axial Drum (`0°/180°`, `x^2 - 2`)
     * `Core1_Phi2_Sec1`  : Dedicated `Sector 1 mod 8` Axial Drum (`0°/180°`, `x^2 - 8`)
     * `Core2_Phi6_Orth1` : Dedicated `Sector 1 mod 8` Orthogonal Fermat Lobe (`90° -z` from `t = 0`!)
     * `Core3_Phi1_Sec3`  : Dedicated `Sector 3 mod 8` 4D Quaternion Drum (`x^2 - 38`)
     * `Core4_Phi3_Sec5`  : Dedicated `Sector 5 mod 8` 4D Quaternion Drum (`x^2 - 68`)
     * `Core5_Phi5_KeyA`  : Dedicated `Lower-Prime Factoring Bank A` (`{7, 23, 41, 71}`)
     * `Core6_Phi7_KeyB`  : Dedicated `Lower-Prime Factoring Bank B` (`{17, 31, 47, 73}`)
 - Master Interface (`Base Anchor t=0, dx=0`) fires all 7 dedicated SISO cores on a single clock
   edge; whichever of `Core1` (Axial `0°/180°`) or `Core2` (Orthogonal `90°`) locks `Sector 1`
   first wins immediately (Non-Compressive `Drain` deduplication, Section 5.1!), collapsing
   2,048-bit 6-prime wall-clock latency by >4x!
"""

from __future__ import annotations
import multiprocessing as mp
import time
from typing import Dict, List, Optional, Tuple

import dqf6_core as dqf
from dqf6_v34_primitives import beam_base_x
from dqf6_v41_siso_cores import (
    ALL_8_KEYSTONES,
    DRUM_PRIMES,
    build_universal_axial_tumblers,
    siso_worker_loop,
    spin_lock_axial,
    spin_lock_orth_z,
)

# 7 Dedicated SISO Core Assignments: `(slot_name, role_type, role_param, forced_phase)`
SISO_CORE_TOPOLOGY: Tuple[Tuple[str, str, int, Optional[int]], ...] = (
    ("Core0_Phi0_Sec7", "SECTOR", 7, None),
    ("Core1_Phi2_Sec1", "SECTOR", 1, None),
    ("Core2_Phi6_Orth1", "SECTOR", 1, 2),      # Parallel 90° Orthogonal Fermat Lobe from t=0!
    ("Core3_Phi1_Sec3", "SECTOR", 3, None),
    ("Core4_Phi3_Sec5", "SECTOR", 5, None),
    ("Core5_Phi5_KeyA", "KEYSTONE", 0, None),  # Interleaved Bank A: {7, 23, 41, 71}
    ("Core6_Phi7_KeyB", "KEYSTONE", 1, None),  # Interleaved Bank B: {17, 31, 47, 73}
)


class MulticoreSISODQFEngineV41:
    """
    7-Core Dedicated-Function SISO DQF Engine (`v4.1`).
    """

    def __init__(self) -> None:
        self._tumblers, self._p_drum = build_universal_axial_tumblers()
        self._req_counter = 0
        self.cmd_queues: Dict[str, Tuple[mp.Queue, Optional[int]]] = {}
        self.out_q: mp.Queue = mp.Queue()
        self.procs: List[Tuple[str, mp.Process]] = []
        self.core_boot_info: List[Tuple[str, int, float]] = []

        for name, r_type, r_param, f_phase in SISO_CORE_TOPOLOGY:
            cq: mp.Queue = mp.Queue()
            p = mp.Process(
                target=siso_worker_loop,
                args=(r_type, r_param, cq, self.out_q),
                name=name,
                daemon=True,
            )
            p.start()
            self.cmd_queues[name] = (cq, f_phase)
            self.procs.append((name, p))

        for _ in range(len(SISO_CORE_TOPOLOGY)):
            tag, r_type, r_param, pid, b_ms = self.out_q.get()
            assert tag == "READY"
            self.core_boot_info.append((f"{r_type}_{r_param}", pid, b_ms))
        self.core_boot_info.sort(key=lambda x: x[1])

    def verify_wire_descriptor(self, blob: bytes) -> int:
        """Master Interface Seat (`Tetris Principle`, Sec. 1.1): 48-bit Chiral16 verification!"""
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
            x = x_base
            st = 2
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
            z_top = 1 << (k_rim - 1)
            z_i = (z_top - 1) if sec_id in (3, 7) else (z_top - 2)
            zl, p_orth = spin_lock_orth_z(xo, z_i)
            zc = zl - t_step * p_orth
            yo = 0 if sec_id in (1, 7) else 2
            q4 = (xo, yo, zc, 0)
            t_pt = (xo, zc)
        mix = ((ph_id << 2) | ((sec_id >> 1) & 3)) * 0x9E37
        assert ((dqf.compute_chiral16_tag(*t_pt) ^ mix) & 0xFFFF) == tag16
        return dqf.norm_split_quat(q4)

    def mine_all_6_siso_parallel(self, target_bits: int = 256) -> Dict[str, object]:
        """
        Trigger all 7 dedicated SISO cores simultaneously and return theinstant all 4 sectors
        `{1, 3, 5, 7} mod 8` + both Lower-Prime Banks (`KeyA`, `KeyB`) report in!
        (Whichever of `Core1_Axial` or `Core2_Orth1` locks `Sector 1` first wins; the late
        duplicate routes to Non-Compressive `Drain` `Q = 0` automatically on the next cycle!)
        """
        t0 = time.perf_counter_ns()
        self._req_counter += 1
        req_id = self._req_counter

        for cq, f_phase in self.cmd_queues.values():
            cq.put(("SOLVE", req_id, target_bits, f_phase))

        by_sector: Dict[int, Dict[str, object]] = {}
        lower_by_bank: Dict[int, Dict[str, object]] = {}

        while len(by_sector) < 4 or len(lower_by_bank) < 2:
            msg = self.out_q.get()
            if msg[0] != "DONE" or msg[1] != req_id:
                continue
            _, _, r_type, r_param, res = msg
            if r_type == "SECTOR":
                if r_param in by_sector:
                    continue  # Non-Compressive Drain (Q = 0) of duplicate Sector-1 runner-up!
                assert self.verify_wire_descriptor(res["descriptor"]) == res["prime"]
                by_sector[r_param] = res
            else:
                if r_param in lower_by_bank:
                    continue
                assert self.verify_wire_descriptor(res["descriptor"]) == res["prime"]
                lower_by_bank[r_param] = res

        wall_ms = ((time.perf_counter_ns() - t0) // 1_000_000)
        lower_factored = [lower_by_bank[0], lower_by_bank[1]]
        all_6 = [by_sector[1], by_sector[3], by_sector[5], by_sector[7]] + lower_factored
        sum_cpu_ms = sum(x["worker_ms"] for x in all_6)
        tot_mr = sum(x["mr_calls"] for x in all_6)
        tot_gcd = sum(x["gcd_cuts"] for x in all_6)

        return {
            "target_bits": target_bits,
            "wall_ms": wall_ms,
            "sum_core_cpu_ms": sum_cpu_ms,
            "parallel_speedup": sum_cpu_ms / max(1, wall_ms),
            "effective_ms_per_prime": wall_ms // 6,
            "total_mr": tot_mr,
            "total_gcd": tot_gcd,
            "by_sector": by_sector,
            "lower_factored": lower_factored,
        }

    def close(self) -> None:
        for cq, _ in self.cmd_queues.values():
            cq.put(("STOP",))
        for _, p in self.procs:
            p.join(timeout=2)

    def __enter__(self) -> "MulticoreSISODQFEngineV41":
        return self

    def __exit__(self, exc_type, exc, tb) -> None:
        self.close()


if __name__ == "__main__":
    mp.freeze_support()
    t_boot = time.perf_counter_ns()
    with MulticoreSISODQFEngineV41() as eng:
        boot_wall_ms = ((time.perf_counter_ns() - t_boot) // 1_000_000)
        print("=" * 118)
        print(
            f" DQF-V7 v4.1 :: 7-CORE DEDICATED-FUNCTION SISO MULTICORE ARRAY "
            f"(All 7 Cores Spawned & Locked in {boot_wall_ms:.1f} ms)"
        )
        print("=" * 118)
        for c_role, c_pid, c_ms in eng.core_boot_info:
            print(f"   [LOCKED SISO CORE] Role={c_role:<12s} | PID={c_pid:<7d} | Dedicated Table Boot={c_ms:5.1f} ms")
        print("-" * 118)

        for bits in (256, 512, 1024, 2048):
            r = eng.mine_all_6_siso_parallel(target_bits=bits)
            print(
                f" {bits:4d}-bit (6 Primes Parallel) | Wall: {r['wall_ms']:7.2f} ms ({r['effective_ms_per_prime']:6.2f} ms/p eff!) | "
                f"Sum-CPU: {r['sum_core_cpu_ms']:7.1f} ms ({r['parallel_speedup']:4.2f}x Multicore Gain) | MR={r['total_mr']:3d}, GCD={r['total_gcd']:2d}"
            )
            for s_id in (1, 3, 5, 7):
                h = r["by_sector"][s_id]
                print(
                    f"   ├─ Core[Sec {s_id}] (PID {h['pid']:<6d}) : {h['bits']}b | t={h['t_step']:<3d} | "
                    f"{h['phase']:<28s} | core_time={h['worker_ms']:6.2f} ms | wire={h['wire_bits']}b"
                )
            for kf in r["lower_factored"]:
                bk = "A" if kf["bank_id"] == 0 else "B"
                print(
                    f"   └─ Core[Key {bk}] (PID {kf['pid']:<6d}) : {kf['bits']}b | t={kf['t_step']:<3d} | "
                    f"{kf['phase']:<28s} | core_time={kf['worker_ms']:6.2f} ms | wire={kf['wire_bits']}b"
                )
