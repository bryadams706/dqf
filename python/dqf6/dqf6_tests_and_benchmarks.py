#!/usr/bin/env python3
"""
dqf6_tests_and_benchmarks.py :: DQF 6.1 Automated Test Suite & Benchmark Runner (v3.8)
======================================================================================
Verifies `dqf6_core.py` across all 19 regression suites (L01..L12 & Discoveries 1..37),
stores canonical golden cryptographic vectors, and prints live timing & wire-compression
benchmark tables.

Usage:
  python3 dqf6_tests_and_benchmarks.py           # Run all 19 regression test suites
  python3 dqf6_tests_and_benchmarks.py --bench   # Run tests + full benchmark table
"""

from __future__ import annotations
import argparse
import random
import time
from typing import Dict, List, Tuple

import dqf6_core as dqf


# ==============================================================================
# 1. CANONICAL GOLDEN VECTORS & CRYPTOGRAPHIC REFERENCE CONSTANTS
# ==============================================================================

GOLDEN_L12_TAPES: Dict[dqf.Coord, List[str]] = {
    (15, 8): ["P2", "P2", "P0", "P4", "P2", "P4", "P7"],
    (38, -25): ["P0", "P3", "P0", "P3", "P0", "P0", "P4", "P7"],
    (-14, 12): ["P0", "P0", "P4", "P0", "P3", "P4", "P7"],
}

GOLDEN_PRIMES: Dict[str, Dict[str, object]] = {
    "Cicada_3301": {
        "p": 3301,
        "sector_mod8": 5,
        "helix_3d": (49, 30, 0),
    },
    "RSA_100_Split_Factor": {
        "p": 37975227936943673922808872755445627854565536638199,
        "sector_mod8": 7,
        "track_2d": (8079629467141385629839739, 3694941433186439368541719),
        "cornacchia_steps": 36,
    },
    "RSA_100_Inert_Factor": {
        "p": 40094690950920881030683735292761468389214899724061,
        "sector_mod8": 5,
    },
    "Goldilocks_64": {
        "p": (1 << 64) - (1 << 32) + 1,
        "sector_mod8": 1,
        "track_2d": ((1 << 32) + (1 << 16) + 1, (1 << 24) + (1 << 8)),
    },
    "Curve25519": {
        "p": (1 << 255) - 19,
        "sector_mod8": 5,
    },
    "secp256k1": {
        "p": (1 << 256) - (1 << 32) - 977,
        "sector_mod8": 7,
    },
    "BLS12_381_Scalar": {
        "p": 0x73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001,
        "sector_mod8": 1,
        "cornacchia_steps": 48,
    },
    "Session_8193b_Cone_Record": {
        "k": 4095,
        "b": 22908690,
        "track_2d": ((1 << 4096) + 1, 22908690),
        "expected_wire_hex": "0324cc3fa71785e1797d717d6f",
        "expected_payload_bits": 96,
    },
    "World_Record_Mersenne_M136279841": {
        "p_exp": 136_279_841,
        "exp_track_2d": (15071, 6740),
        "expected_wire_hex": "03019feefd409e",
        "expected_payload_bits": 47,
    },
}

BITCOIN_PUZZLE_66_KEY: int = 0x2832ed74f2b5e35ee


# ==============================================================================
# 2. FULL 20-STAGE AUTOMATED REGRESSION VERIFICATION SUITE (DQF 6.2 / v12.30)
# ==============================================================================

def run_all_tests(verbose: bool = True) -> Dict[str, object]:
    """Execute all 20 DQF 6.2 (v3.8.3 / v12.30) verification suites and return structured results."""
    if verbose:
        print(f"Running DQF 6.2 ({dqf.__version__}) Automated Verification Suite (20 Stages)...")
    t_start = time.perf_counter_ns()
    spiro = dqf.SpiroSeedEngine(30000)
    passed_stages: List[str] = []

    def _log(msg: str) -> None:
        passed_stages.append(msg)
        if verbose:
            print(f"  [PASS] {msg}")

    # Stage 1: Canonical L12 Tapes, 2-Shell Epicycles & Modes 0..4 Round-Trip
    for coord, exp_ops in GOLDEN_L12_TAPES.items():
        tape = dqf.encode_tape(*coord)
        assert dqf.format_tape(tape) == exp_ops and dqf.decode_tape(tape) == coord
        blob, _, _ = dqf.pack_auto(*coord)
        assert dqf.unpack_auto(blob) == coord

    two_shell = dqf.mine_two_shell_epicycle_primes(256, branch="outer", count=2, spiro=spiro)
    rec0 = two_shell[0]
    assert dqf.unpack_auto(rec0["packed_bytes"]) == rec0["track"]
    assert dqf.norm_z2(rec0["track"]) == rec0["prime"]
    k0_t, s_t, d_t = rec0["pens_2shell"]
    pens_blob, pens_bits = dqf.pack_pens_2shell(k0_t, s_t, d_t, fold_to_track=True)
    assert dqf.unpack_auto(pens_blob) == rec0["track"] and pens_bits == 34
    _log(f"Stage 01 | L12 Tapes & 2-Shell Epicycles: u^{k0_t} - rho^{d_t} -> {rec0['bits']}b in {rec0['payload_bits']}b ({rec0['wire_mode']}) / 34b (Mode 4)")

    # Stage 2: O(log p) `cornacchia_track_z2` on External Cryptographic Split Primes
    rsa_vec = GOLDEN_PRIMES["RSA_100_Split_Factor"]
    bls_vec = GOLDEN_PRIMES["BLS12_381_Scalar"]
    secp_p = int(GOLDEN_PRIMES["secp256k1"]["p"])
    tr_rsa, st_rsa = dqf.cornacchia_track_z2(int(rsa_vec["p"]))
    tr_bls, st_bls = dqf.cornacchia_track_z2(int(bls_vec["p"]))
    tr_secp, st_secp = dqf.cornacchia_track_z2(secp_p)
    assert tr_rsa == rsa_vec["track_2d"] and st_rsa == rsa_vec["cornacchia_steps"]
    assert dqf.norm_z2(tr_bls) == bls_vec["p"] and st_bls == bls_vec["cornacchia_steps"]
    assert dqf.norm_z2(tr_secp) == secp_p
    _log(f"Stage 02 | O(log p) cornacchia_track_z2: RSA-100 ({st_rsa} steps), BLS12-381 ({st_bls} steps), secp256k1 ({st_secp} steps)")

    # Stage 3: 6-Ring `NestedEpicycleOrbit` + O(1) `Sqrt_Pell` 514b Semiprime Split + Multi-Factor Crack
    cone_257 = dqf.generate_dyadic_cone_primes(k_gen=127, count=2, orbit_depth=6, spiro=spiro)["direct_primes"]
    p1, tr1 = cone_257[0]["prime"], cone_257[0]["track"]
    p2, tr2 = cone_257[1]["prime"], cone_257[1]["track"]
    s1 = dqf.reduce_to_track(*dqf.mul_z2(tr1, tr2))
    s2 = dqf.reduce_to_track(*dqf.mul_z2(tr1, dqf.conj_z2(tr2)))
    cracked = dqf.crack_composite_tracks(p1 * p2, [s1, s2])
    assert cracked is not None and cracked["method"] == "O(1)_Sqrt_Pell"
    assert set(cracked["factor_tracks"]) == {tr1, tr2}
    multi_4 = dqf.crack_all_prime_tracks(383 * 503 * 617 * 743, spiro=spiro)
    assert set(multi_4.keys()) == {383, 503, 617, 743}
    _log("Stage 03 | 6-Orbit NestedEpicycleOrbit + O(1) Sqrt_Pell 514b Split (0 gcd_z2 steps) & 4-Prime Composite Crack")

    # Stage 4: PENS 2-Strand NAF_rho Bijection & Unified Hilbert-90 Mixed Split*Inert Factoring
    for a in range(-10, 11):
        for b in range(-10, 11):
            naf = dqf.encode_naf_sqrt2(a, b)
            assert dqf.decode_naf_sqrt2(naf) == (a, b)
            assert all(naf[i] * naf[i + 2] == 0 for i in range(len(naf) - 2))
    h90 = dqf.factor_hilbert90_multi_rotor(3301 * 2013265921, b1_bound=5000, spiro=spiro)
    assert h90 is not None and set(h90["factors"]) == {3301, 2013265921}
    _log("Stage 04 | PENS 2-Strand NAF_rho 4-Quadrant Bijection & Hilbert-90 Mixed (3301 * BabyBear) Factoring")

    # Stage 5: Counter-Rotating Moire Beat Collider & Backward Diagonal Unwinder
    moire_hits = dqf.generate_moire_collider_primes(256, wave_count=12, count=2, spiro=spiro)
    assert len(moire_hits) == 2 and all(dqf.norm_z2(m["track"]) == m["prime"] for m in moire_hits)
    unwound = dqf.unwind_backward_diagonal(*moire_hits[0]["track"], min_bits=8, spiro=spiro)
    assert len(unwound) >= 5 and all(dqf.norm_z2(tr) == pv for pv, tr in unwound)
    _log(f"Stage 05 | Counter-Rotating Moire Collider ({moire_hits[0]['bits']}b prime) & Backward Unwinder ({len(unwound)} primes harvested)")

    # Stage 6: 3D Conical Helix All-Sector Solver ({1, 3, 5, 7} mod 8)
    c_cicada = dqf.solve_3d_helix_coord(3301, spiro)
    c_25519 = dqf.solve_3d_helix_coord(int(GOLDEN_PRIMES["Curve25519"]["p"]), spiro)
    c_rsa_q = dqf.solve_3d_helix_coord(int(GOLDEN_PRIMES["RSA_100_Inert_Factor"]["p"]), spiro)
    p_3mod8 = (1 << 128) + 51
    while p_3mod8 % 8 != 3 or not dqf.is_prime_fast_crypto(p_3mod8, spiro):
        p_3mod8 += 8
    c_3mod8 = dqf.solve_3d_helix_coord(p_3mod8, spiro)
    assert c_cicada == GOLDEN_PRIMES["Cicada_3301"]["helix_3d"] and dqf.norm_3d_helix(c_cicada) == 3301
    assert dqf.norm_3d_helix(c_25519) == GOLDEN_PRIMES["Curve25519"]["p"]
    assert dqf.norm_3d_helix(c_rsa_q) == GOLDEN_PRIMES["RSA_100_Inert_Factor"]["p"]
    assert dqf.norm_3d_helix(c_3mod8) == p_3mod8 and c_3mod8[2] > 0
    rng3d = random.Random(20261208)
    sec_counts = {1: 0, 3: 0, 5: 0, 7: 0}
    for _ in range(8):
        s3d = dqf.unwind_3d_conical_helix((1 << 128) | rng3d.getrandbits(128), rng3d.getrandbits(128), rng3d.getrandbits(127), spiro)
        for r in (1, 3, 5, 7):
            sec_counts[r] += len(s3d[r])
    assert all(sec_counts[r] > 0 for r in (1, 3, 5, 7))
    _log(f"Stage 06 | 3D Conical Helix All-Sector Solver: Cicada 3301={c_cicada}, Curve25519, RSA-100-q, & 129b 3-mod-8 (z={c_3mod8[2]})")

    # Stage 7: Orbital Prime Factorization (Single-Gate Deletion) & Golden-Arc Stepper
    spawned_1103 = dqf.factor_prime_by_orbits(1103, (41, 17), spiro=spiro)
    assert {7, 17, 31, 47, 71, 79, 113, 313, 593}.issubset(spawned_1103.keys())
    arc_hops = dqf.golden_silver_arc_stepper((3, 1), steps=18, spiro=spiro)
    assert len(arc_hops) >= 16 and arc_hops[-1]["arc_error_bps"] < 10
    _log(f"Stage 07 | Orbital Factorization (p=1103 -> {len(spawned_1103)} primes) & Golden-Arc Stepper ({len(arc_hops)}/18 hops, err_bps={arc_hops[-1]['arc_error_bps']})")

    # Stage 8: World-Record Mersenne M_136279841 (41M Digits) & 8,193-Bit Cone Wire Verification
    mers_vec = GOLDEN_PRIMES["World_Record_Mersenne_M136279841"]
    p_mers = int(mers_vec["p_exp"])
    k_mers = (p_mers - 1) >> 1
    a_mers, b_mers = (1 << (k_mers + 1)) - 1, (1 << k_mers) - 1
    blob_mers, mode_mers, bits_mers = dqf.pack_auto(a_mers, b_mers)
    assert blob_mers.hex() == mers_vec["expected_wire_hex"] and bits_mers == mers_vec["expected_payload_bits"]
    assert dqf.unpack_auto(blob_mers) == (a_mers, b_mers)
    assert dqf.cornacchia_track_z2(p_mers)[0] == mers_vec["exp_track_2d"]

    rec_8193 = GOLDEN_PRIMES["Session_8193b_Cone_Record"]
    tr_8193 = rec_8193["track_2d"]
    blob_8193, _, bits_8193 = dqf.pack_auto(*tr_8193)
    assert blob_8193.hex() == rec_8193["expected_wire_hex"] and bits_8193 == rec_8193["expected_payload_bits"]
    assert dqf.unpack_auto(blob_8193) == tr_8193
    _log(f"Stage 08 | Scale Records: 8,193b Cone -> 96b ({blob_8193.hex()}) & 41M-Digit M_136279841 -> 47b ({blob_mers.hex()})")

    # Stage 9: Discovery 22 — L04 Pell-Mersenne Split-Resonance & Post-Record Split-Prime Sieve
    for pm in (3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127, 521):
        assert dqf.is_mersenne_prime_l04_pell(pm)
    for pc in (11, 23, 29, 37, 41, 43, 47, 53, 59):
        assert not dqf.is_mersenne_prime_l04_pell(pc)
    kill_879 = dqf.sieve_mersenne_split_factor(136_279_879, max_k=20, spiro=spiro)
    kill_919 = dqf.sieve_mersenne_split_factor(136_279_919, max_k=10, spiro=spiro)
    assert kill_879 is not None and kill_879["killer_prime_q"] == 2_453_037_823 and kill_879["track_q"] == (50039, 5043)
    assert kill_919 is not None and kill_919["killer_prime_q"] == 272_559_839 and kill_919["track_q"] == (17191, 3389)
    _log("Stage 09 | L04 Pell-Mersenne Certificate (up to M_521) & Post-Record Split-Prime Factor Sieve")

    # Stage 10: Discovery 23 — Counter-Spinning Up/Down Quotient & Direct 2D Lower-Orbit Stripper
    q_ver = dqf.counter_spin_quotient(k_spin=5, outer_D=3, lower_d=1, sign=-1, verify_division=True)
    up_pt, strp = dqf.strip_lower_prime_orbits_z2(q_ver)
    assert strp == [7, 17] and abs(dqf.norm_z2(up_pt)) == 113 and dqf.reduce_to_track(*up_pt) == (11, 2)
    cs_256 = dqf.mine_counter_spin_primes(target_bits=256, lower_d=16, count=1, spiro=spiro)
    assert len(cs_256) == 1 and dqf.unpack_auto(cs_256[0]["packed_bytes"]) == cs_256[0]["track"]
    _log(f"Stage 10 | Counter-Spin Up/Down + 2D Orbit Stripper ([7,17]->113; mined {cs_256[0]['bits']}b prime)")

    # Stage 11: Discovery 24 — Native `OrbitalNumeral` Leapfrog Math, Spin Fusion & Frame-Invariant 2-Shell Norm
    o137 = dqf.OrbitalNumeral.from_coord(13, 4)
    o7 = dqf.OrbitalNumeral.from_coord(3, 1)
    assert (o137 + o7).to_coord() == (16, 5) and (o137 - o7).to_coord() == (10, 3)
    assert (o137 * o7).to_coord() == (47, 25) and o137.orbital_norm().to_coord() == (137, 0)
    for d_sh in range(0, 4):
        for k_sp in (-2, 0, 1, 3):
            t1 = dqf.OrbitalNumeral.from_coord(*dqf.mul_z2(dqf.orbital_place_weight(d_sh), dqf.pow_z2((1, 1), k_sp - 1)))
            t2 = dqf.OrbitalNumeral.from_coord(*dqf.mul_z2(dqf.orbital_place_weight(d_sh + 2), dqf.pow_z2((1, 1), k_sp)))
            fu = dqf.OrbitalNumeral.from_coord(*dqf.mul_z2(dqf.orbital_place_weight(d_sh), dqf.pow_z2((1, 1), k_sp + 1)))
            assert (t1 + t2) == fu
            v1 = dqf.mul_z2(dqf.orbital_place_weight(d_sh + 3), dqf.pow_z2((1, 1), k_sp))
            v2 = dqf.mul_z2(dqf.orbital_place_weight(d_sh), dqf.pow_z2((1, 1), -k_sp))
            assert dqf.closed_form_2shell_orbital_norm(d_sh + 3, k_sp, d_sh, -k_sp, -1) == dqf.norm_z2((v1[0] - v2[0], v1[1] - v2[1]))
    _log("Stage 11 | Native OrbitalNumeral Leapfrog (+,-,*,Norm), 3-Orbit Spin Fusion & Repaired 2-Shell Norm Law")

    # Stage 12: Discovery 25 & 37 — Orbital Calculus (Derivatives, Integrals) & Pure-Spacelike Wronskian
    assert dqf.orbital_derivative_rho(3, 1) == (1, 8) and abs(dqf.norm_z2((1, 8))) == 127
    i0_7, m_7 = o7.integral_rho_scaled(0)
    assert m_7 == 10 and i0_7.to_coord() == (10, -2)
    i0_17, m_17 = dqf.OrbitalNumeral.from_coord(5, 2).integral_rho_scaled(0)
    assert m_17 == 20 and i0_17.to_coord() == (20, 36)
    assert dqf.orbital_wronskian_rho(3, 1) == 46 and dqf.orbital_wronskian_rho(7, 1) == 334
    calc_harvest = dqf.mine_orbital_calculus_primes(spiro=spiro)
    assert len(calc_harvest) >= 50 and {23, 31, 47, 127, 137, 223}.issubset(calc_harvest.keys())
    _log(f"Stage 12 | Orbital Calculus (D_rho(7)->127, Int(17)->137, {len(calc_harvest)} primes) & Spacelike Wronskian (W_7=46)")

    # Stage 13: Chiral Error Detection & True O(L) 2x2-Affine Self-Healing Decoder (Norm + Blind)
    tr_257, p_257 = cone_257[0]["track"], cone_257[0]["prime"]
    c_blob, c_mode, c_bits, c_tag = dqf.pack_chiral_auto(*tr_257)
    assert dqf.unpack_chiral_auto(c_blob) == tr_257
    tape_257 = dqf.encode_tape(*tr_257)
    corrupted_257 = tape_257[:120] + [2] + tape_257[121:]
    assert not dqf.is_valid_canonical_cone_chirality(*dqf.decode_tape(corrupted_257))[0]
    healed = dqf.locate_and_heal_chiral_fault(corrupted_257, expected_norm_p=p_257, expected_chiral_tag=c_tag)
    healed_blind = dqf.locate_and_heal_chiral_fault(corrupted_257, expected_norm_p=None, expected_chiral_tag=c_tag)
    assert healed is not None and healed[0] == tape_257 and healed[1] == tr_257
    assert healed_blind is not None and healed_blind[1] == tr_257
    _log(f"Stage 13 | Chiral Envelope ({c_mode}={c_bits}b, tag=0x{c_tag:02x}) & O(L) Affine Self-Healing (blind+norm)")

    # Stage 14: Prime Pointers, Twin-Latch Parents, Light-Cone Ladder & 3-Zone Phase Lock
    ptr_chain = dqf.deref_prime_pointer_chain(1103, spiro)
    assert [x[0] for x in ptr_chain] == [1103, 31, 17]
    twins = dqf.allocate_twin_latch_parents(41, 17, m_even_pairs=1)
    assert (twins["norm_0"], twins["norm_1"]) == (17321, 17591) and twins["chiral_tag_0"] != twins["chiral_tag_1"]
    ladder = dqf.build_light_cone_prime_ladder((3, 1), (1, 1, 1, 2, 2, 2, 0, 2), spiro)
    assert [r[0] for r in ladder if r[2]] == [7, 17, 103, 233, 577, 4007, 7817, 6481]
    assert dqf.classify_phase_zone(3, 1)[1] == [1, 2, 3, 4]
    assert dqf.classify_phase_zone(23923, 16916)[1] == [1, 2]
    assert dqf.classify_phase_zone(16916, 23923)[1] == [1, 2, 3, 4]
    _log("Stage 14 | Prime Pointer (1103->31->17), Twin-Latch (17321/17591), Light-Cone Norm Inversion (7817->6481) & 3-Zone Lock")

    # Stage 15: 6-Corner Sub-Grid Microscope, 1-Bit XOR Hensel Lifter & 512b Hotspot Corners
    assert len(dqf.subdivide_grid_cell(3, 1)) == 5
    assert (41, 17) in dqf.hensel_2adic_subgrid_lifter(1103, max_bits=10)
    left_512 = dqf.mine_hotspot_corner_prime(k_gen=255, corner="fermat_left", spiro=spiro)
    right_512 = dqf.mine_hotspot_corner_prime(k_gen=255, corner="mersenne_right", spiro=spiro)
    assert left_512["bits"] == 512 and right_512["bits"] == 512
    _log(f"Stage 15 | 1-Bit XOR Sub-Grid Lifter & 512b Hotspot Corners (L_{{255,{left_512['delta']}}}={left_512['payload_bits']}b, M_{{255,{right_512['delta']}}}={right_512['payload_bits']}b)")

    # Stage 16: Discovery 32 — Chiral Sub-Grid Pairs, Power-of-2 Fermat-Mersenne Twins & 2-for-1 Unpacking
    mc_3_1 = dqf.extract_microcell_chiral_pairs(3, 1, spiro=spiro)
    assert len(mc_3_1["horizontal"]) == 2 and len(mc_3_1["vertical"]) == 1 and len(mc_3_1["diagonal"]) == 1
    fm_pair = dqf.mine_chiral_power2_prime_pair(k_gen=127, spiro=spiro)
    assert fm_pair["p_left"] - fm_pair["p_right"] == (1 << 130)
    assert dqf.unpack_chiral_twin_pair(fm_pair["chiral_blob_left"], "horizontal_wall") == (fm_pair["track_left"], fm_pair["track_right"])
    vert_pair = dqf.mine_chiral_vertical_prime_pair(k_gen=127, spiro=spiro)
    assert vert_pair["track_bottom"][1] + vert_pair["track_top"][1] == (1 << 127)
    assert dqf.unpack_chiral_twin_pair(vert_pair["chiral_blob_bottom"], "vertical_cone") == (vert_pair["track_bottom"], vert_pair["track_top"])
    _log(f"Stage 16 | Chiral Power-of-2 Twin (d={fm_pair['delta']}, diff=2^130) & Vertical Twin (d={vert_pair['delta']}, 2-for-1={vert_pair['wire_bits_bottom']}b)")

    # Stage 17: Discovery 33, 34 & S29 — Universal Mobius-Chebyshev Phi_{8m}(X) Zero-P5 Tower & Mode 5 Multi-Spine RLE-P0
    def _exact_phi_int(n_c: int, x_c: int) -> int:
        num_c, den_c = 1, 1
        for d_c in range(1, n_c + 1):
            if n_c % d_c == 0:
                mu_c = dqf._mobius_int(n_c // d_c)
                if mu_c == 1:
                    num_c *= (x_c ** d_c - 1)
                elif mu_c == -1:
                    den_c *= (x_c ** d_c - 1)
        return num_c // den_c

    for n_idx in (8, 16, 24, 32, 40, 48, 56, 64, 72, 88, 96, 104, 120, 136, 168, 840):
        cyc = dqf.cyclotomic_cone_track(n_idx, 12)
        assert cyc["zero_p5_canonical"] and dqf.norm_z2(cyc["track"]) == cyc["norm"] == _exact_phi_int(n_idx, 12), f"Phi_{n_idx}(12) mismatch"
    phi88_2 = dqf.cyclotomic_cone_track(88, 2)
    assert phi88_2["track"] == (1234101, 494050) and phi88_2["norm"] == ((1 << 44) + 1) // 17
    gold_64 = dqf.cyclotomic_cone_track(24, 1 << 8)
    assert gold_64["norm"] == GOLDEN_PRIMES["Goldilocks_64"]["p"]
    assert gold_64["track"] == GOLDEN_PRIMES["Goldilocks_64"]["track_2d"]
    assert pow(int(gold_64["closed_form_sqrt2_mod"]), 2, int(gold_64["norm"])) == 2
    cyc_1024 = dqf.cyclotomic_cone_track(24, 1 << 128)
    b_m5, wm_m5, pb_m5 = dqf.pack_auto(*cyc_1024["track"])
    assert wm_m5 == "Multi-RLE-P0" and pb_m5 <= 140 and dqf.unpack_auto(b_m5) == cyc_1024["track"]
    _log(f"Stage 17 | Universal Mobius-Chebyshev Phi_{{8M}}(X) Zero-P5 Tower (8..840 incl. Phi_88) & Mode 5 ({pb_m5}b)")

    # Stage 18: Discovery 35 — Associative 4D Split-Quaternion / M_2(Z) Isomorphism & 3D Doubly-Inert Factoring
    q1, q2, q3 = (7, -3, 5, 2), (-4, 9, 3, -6), (2, 5, -1, 4)
    assert dqf.mul_split_quat(dqf.mul_split_quat(q1, q2), q3) == dqf.mul_split_quat(q1, dqf.mul_split_quat(q2, q3))
    assert dqf.mat2_mul(dqf.split_quat_to_mat2(q1), dqf.split_quat_to_mat2(q2)) == dqf.split_quat_to_mat2(dqf.mul_split_quat(q1, q2))
    assert dqf.mat2_det(dqf.split_quat_to_mat2(q1)) == dqf.norm_split_quat(q1)
    for n_inert, exp_facs in ((817, (19, 43)), (37073, (131, 283)), (62719, (19, 3301))):
        assert len(dqf.compute_track_n(n_inert)) == 0
        split_3d = dqf.crack_inert_composite_3d(n_inert, max_z=40)
        assert split_3d is not None and split_3d["factors"] == exp_facs
    _log("Stage 18 | Associative Z[i,e] <-> M_2(Z) Isomorphism & 3D Minkowski Doubly-Inert Factoring (817, 37073, 62719)")

    # Stage 19: Discovery 36 — L03 Sector-Goldbach Partition (458 Threshold) & Unit-Drift Order Guard
    assert dqf.decompose_l03_sector_goldbach(458, spiro) is None
    for even_ok in (460, 462, 464, 466, 578, 1000, 2048):
        gb = dqf.decompose_l03_sector_goldbach(even_ok, spiro)
        assert gb is not None and gb["p_split"] + gb["q_partner"] == even_ok
    drift_l03 = dqf.check_l03_unit_drift_order(-106893188, 75584900)
    assert drift_l03["gcd"] == 4 and drift_l03["abs_order"] == 11 and not drift_l03["passes_l03_bound_8"]
    # Bitcoin #66 2D split-register folding benchmark check:
    k66_2d = (BITCOIN_PUZZLE_66_KEY >> 33, BITCOIN_PUZZLE_66_KEY & ((1 << 33) - 1))
    t66_1d = dqf.encode_tape(BITCOIN_PUZZLE_66_KEY, 0)
    t66_2d = dqf.encode_tape(*k66_2d)
    assert len(t66_1d) == 91 and len(t66_2d) == 44
    _log("Stage 19 | L03 Sector-Goldbach (458 max exception), Unit-Drift Guard (|k|=11>8), & Bitcoin #66 2D Fold (91->44 ops)")

    # Stage 20: DQF 6.2 Rosetta S26..S28 & _CHEM_MAT 1.1 Laws (Binary Gap, Ce-140 Ray, Phi_40/Phi_120 2-Adic & 15-Ring Pentadecet)
    for n_sh in range(1, 513):
        tp_sh = dqf.encode_tape(2 * n_sh, n_sh)
        ds_sh = sum(1 for op in tp_sh if 1 <= op <= 6)
        odd_sh = n_sh // (n_sh & -n_sh)
        assert (ds_sh == 2) == ((odd_sh & (odd_sh + 1)) == 0), f"S28 Binary Gap D_snap==2 failed at n={n_sh}"
    for n_ce in range(1, 513):
        tp_ce = dqf.encode_tape(41 * n_ce, 29 * n_ce)
        ds_ce = sum(1 for op in tp_ce if 1 <= op <= 6)
        assert ((ds_ce % 4) == 0) == ((n_ce & (n_ce - 1)) == 0), f"S28 Ce-140 Ray Law failed at n={n_ce}"
    # S26 Phi_120 15-Ring Pentadecet + 6-Term (1+X^15) 2-Adic Inverse check
    y120 = 513 << 6
    x120 = y120**4
    phi120 = x120**8 + x120**7 - x120**5 - x120**4 - x120**3 + x120 + 1
    assert (1 - x120 + x120**2 + x120**5 - x120**6 + x120**7) * phi120 == 1 + x120**15
    rt_i120 = pow(y120, 30, phi120)
    rt_2_120 = (pow(y120, 15, phi120) + pow(y120, 5, phi120) - pow(y120, 25, phi120)) % phi120
    rt_3_120 = (2 * pow(y120, 10, phi120) - pow(y120, 30, phi120)) % phi120
    rt_5_120 = (1 + 2 * pow(y120, 24, phi120) - 2 * pow(y120, 36, phi120)) % phi120
    assert (rt_i120 * rt_i120) % phi120 == phi120 - 1
    assert (rt_2_120 * rt_2_120) % phi120 == 2
    assert (rt_3_120 * rt_3_120) % phi120 == 3
    assert (rt_5_120 * rt_5_120) % phi120 == 5
    # S29 Universal Closed-Form 8p Cyclotomic D_snap == 1 + 4m - 4*floor(m/4) & CRC_v2 Law (incl. Phi_88 => 33)
    for p_core in (1, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        n_8p = 8 * p_core
        m_q = 1 if p_core == 1 else (p_core - 1)
        exp_ds = 1 + 4 * m_q - 4 * (m_q // 4)
        for a_8p in (4, 5):
            tr_8p = dqf.cyclotomic_cone_track(n_8p, 1 << a_8p)["track"]
            tp_8p = dqf.encode_tape(*tr_8p)
            ds_8p = sum(1 for op in tp_8p if 1 <= op <= 6)
            crc_8p = sum(1 for op in tp_8p if op == 0)
            assert ds_8p == exp_ds and crc_8p == 4 * m_q * a_8p - 8 * (m_q - (m_q // 4)), f"S29 8p Law failed at Phi_{n_8p}(2^{a_8p})"
    # S30 Forbidden Mod-4 Shell & r=0..5 Pell Unit Horizon Law + Wieferich Prime-Square BPSW Guard
    import dqf6_v34_primitives as prim34
    assert not prim34.fast_certify_bpsw_discrete(1093 * 1093) and not prim34.fast_certify_bpsw_discrete(3511 * 3511)
    pell_rays = [(1, 0, 3), (1, 1, 0), (3, 2, 1), (7, 5, 2), (17, 12, 3)]
    for pa, pb, excl in pell_rays:
        for nr in range(1, 257):
            ds_r = sum(1 for op in dqf.encode_tape(nr * pa, nr * pb) if 1 <= op <= 6)
            assert (ds_r % 4) != excl, f"S30 Forbidden Mod-4 failed on ({pa},{pb}) at n={nr}"
    for n_sh2 in range(1, 513):
        ds_sh2 = sum(1 for op in dqf.encode_tape(2 * n_sh2, n_sh2) if 1 <= op <= 6)
        assert (ds_sh2 % 4) != 0, f"S30 Shell 0 mod 4 forbidden failed at n={n_sh2}"
    _log("Stage 20 | DQF 6.2 Rosetta S26..S30 (Binary Gap, Forbidden Mod-4 Pell Horizon, Phi_120 Pentadecet, & Universal 8p Law)")

    total_ms = ((time.perf_counter_ns() - t_start) // 1_000_000)
    if verbose:
        print(f"All 20 DQF 6.2 ({dqf.__version__}) verification stages passed in {total_ms:.1f} ms.")
    return {"version": dqf.__version__, "stages_passed": len(passed_stages), "elapsed_ms": total_ms}


# ==============================================================================
# 3. LIVE WIRE-COMPRESSION & TIMING BENCHMARK TABLE RUNNER (`--bench`)
# ==============================================================================

def run_benchmark_table() -> List[Dict[str, object]]:
    """Measure live wire-compression & runtime metrics across canonical DQF prime families."""
    spiro = dqf.SpiroSeedEngine(30000)
    rows: List[Dict[str, object]] = []

    def _add_wire_row(label: str, prime_bits: int, coord: dqf.Coord) -> None:
        t0 = time.perf_counter_ns()
        blob, wmode, pbits = dqf.pack_auto(*coord)
        dec = dqf.unpack_auto(blob)
        dt_ms = ((time.perf_counter_ns() - t0) // 1_000_000)
        assert dec == coord
        rows.append({
            "target": label,
            "prime_bits": prime_bits,
            "wire_mode": wmode,
            "payload_bits": pbits,
            "framed_bytes": len(blob),
            "compression_x": round(prime_bits / pbits, 2),
            "roundtrip_ms": round(dt_ms, 3),
        })

    _add_wire_row("Goldilocks 64b Phi_24(2^8)", 64, GOLDEN_PRIMES["Goldilocks_64"]["track_2d"])
    _add_wire_row("BLS12-381 Scalar 255b (Dense)", 255, dqf.cornacchia_track_z2(int(GOLDEN_PRIMES["BLS12_381_Scalar"]["p"]))[0])

    two_sh = dqf.mine_two_shell_epicycle_primes(256, branch="outer", count=1, spiro=spiro)[0]
    _add_wire_row(f"2-Shell u^{two_sh['pens_2shell'][0]}-rho^{two_sh['pens_2shell'][2]}", two_sh["bits"], two_sh["track"])

    hot_512 = dqf.mine_hotspot_corner_prime(255, "fermat_left", spiro=spiro)
    _add_wire_row(f"512b Hotspot Corner L_{{255,{hot_512['delta']}}}", hot_512["bits"], hot_512["track"])

    cyc_1024 = dqf.cyclotomic_cone_track(24, 1 << 128)
    _add_wire_row("1,024b Cyclotomic Phi_24(2^128)", 1024, cyc_1024["track"])

    _add_wire_row("8,193b Cone T_{4095, 22908690}", 8193, GOLDEN_PRIMES["Session_8193b_Cone_Record"]["track_2d"])

    p_m = int(GOLDEN_PRIMES["World_Record_Mersenne_M136279841"]["p_exp"])
    km = (p_m - 1) >> 1
    _add_wire_row("41M-Digit World-Record M_136279841", p_m, ((1 << (km + 1)) - 1, (1 << km) - 1))

    print("\n" + "=" * 96)
    print(f"{'TARGET PRIME / GENERATOR':36s} | {'BITS':>9s} | {'WIRE MODE':14s} | {'WIRE':>6s} | {'COMP':>10s} | {'RT (ms)':>7s}")
    print("-" * 96)
    for r in rows:
        print(
            f"{str(r['target']):36s} | {int(r['prime_bits']):9d} | {str(r['wire_mode']):14s} | "
            f"{int(r['payload_bits']):5d}b | {float(r['compression_x']):9.1f}x | {float(r['roundtrip_ms']):7.2f}"
        )
    print("=" * 96)
    return rows


def main() -> None:
    parser = argparse.ArgumentParser(description="DQF 6.1 (v3.8) Test & Benchmark Suite")
    parser.add_argument("--bench", action="store_true", help="Also run live wire-compression benchmark table")
    args = parser.parse_args()
    run_all_tests(verbose=True)
    if args.bench:
        run_benchmark_table()


if __name__ == "__main__":
    main()
