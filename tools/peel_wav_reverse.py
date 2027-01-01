#!/usr/bin/env python3
"""
peel_wav_reverse.py — Tail-to-Head (T -> 0) Reverse-DQF Orbital WAV Peeler & Closed-Loop Voice Fitter.

Decomposes 16/24/32-bit mono or stereo RIFF/WAVE recordings backward from the clean late tail (T -> 0)
into 4 bit-exact additive layers (sustain + attack_canopy + contact + residual == railA to 0 LSB):
  0. Line-12 Galois stereo untap with 1-bit parity remainder carry (0-LSB lossless on arbitrary WAVs)
     and incoherent (E_L + E_R) 2-pole Butterworth SVF 4-band telemetry (220 / 950 / 4800 Hz).
  1. Pass 1 (T_sus -> 0): Locks surviving eigenmodes & Q20 sustainTau in the late tail, tracks [S19]
     early-to-late pitch relaxation (relaxI), steps [S27]+[S38] det==1 rotors backward via step_rotor_rev,
     and subtracts the sustain bulk.
  2. Pass 2 (T_atk -> 0): Locks unmasked fast attack partials / B20 Chladni shimmer canopy clusters in
     the 6..65 ms window, fits Q20 attackTau & [S21] pluckNode, unwinds backward, and subtracts.
  3. Pass 3 (T_air -> 0): Isolates the 0..5 ms non-periodic pick/stick/breath contact burst (u3) and
     contracts the remaining unmodeled residual signature to #@(0, 0) via L02 (P0..P7).
  4. Pass 4 (0 -> N Closed Loop): Renders the solved ORBITAL_WAVE_SPEC through live
     src/rosetta_seeds.js (dqf.orbital_wave_transducer + dqf.galois_dac) in headless Node, verifying
     0-LSB orbital rewind and auditing sub-bass foldover, <950 Hz snare-body contamination, 20 ms
     beat-pumping ripple, and CLASS-11 whistle autocorrelation.

Invariants (dqf_static_audit.py CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import json
import pathlib
import struct
import subprocess
import sys
from typing import Any, Dict, List, Sequence, Tuple

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
REPO_ROOT = TOOLS_DIR.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

import compile_rosetta  # noqa: E402
import validate_harvest  # noqa: E402

Q24_ONE = 16777216
Q20_ONE = 1048576
Q16_ONE = 65536
Q14_ONE = 16384
Q10_ONE = 1024
SQRT2_Q16 = 92682
INT24_MAX = 8388607
SVF_BUTTERWORTH_DAMP_Q10 = 724

HELIX_SIN_Q64 = (
    0, 25, 50, 75, 100, 125, 150, 175,
    200, 224, 249, 273, 297, 321, 345, 369,
    392, 415, 438, 460, 483, 505, 526, 548,
    569, 590, 610, 630, 650, 669, 688, 706,
    724, 742, 759, 775, 792, 807, 822, 837,
    851, 865, 878, 891, 903, 915, 926, 936,
    946, 955, 964, 972, 980, 987, 993, 999,
    1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024,
)


def int_isqrt(n_in: int) -> int:
    n = int(n_in)
    if n <= 0:
        return 0
    x = 1 << ((n.bit_length() + 1) >> 1)
    while True:
        y = (x + n // x) >> 1
        if y >= x:
            return x
        x = y


def clamp_int(val: int, lo: int, hi: int) -> int:
    v = int(val)
    return lo if v < lo else (hi if v > hi else v)


def trunc_div(num: int, den: int) -> int:
    if den == 0:
        raise ZeroDivisionError("trunc_div division by zero")
    q = abs(num) // abs(den)
    return -q if ((num < 0) ^ (den < 0)) else q


def sin256_q10(idx256: int) -> int:
    k = idx256 & 255
    q = k >> 6
    off = k & 63
    if q == 0:
        return HELIX_SIN_Q64[off]
    if q == 1:
        return HELIX_SIN_Q64[64 - off]
    if q == 2:
        return -HELIX_SIN_Q64[off]
    return -HELIX_SIN_Q64[64 - off]


def cos256_q10(idx256: int) -> int:
    return sin256_q10((idx256 + 64) & 255)


def gcd_pos(a_in: int, b_in: int) -> int:
    a = abs(int(a_in))
    b = abs(int(b_in))
    while b != 0:
        a, b = b, a % b
    return a if a > 0 else 1


# ============================================================================
# SECTION 1: [S36] DYADIC HALF-ANGLES, [S27]+[S38] ROTORS & INTEGER FFT
# ============================================================================

def _build_s36_dyadic_table_q24() -> Tuple[List[int], List[int]]:
    """Index m -> angle pi / 2^(m - 1) in Q24 (m=1: pi, m=2: pi/2, m=3: pi/4 .. m=19: pi/262144)."""
    cos_t = [Q24_ONE, -Q24_ONE, 0]
    sin_t = [0, 0, Q24_ONE]
    for m in range(3, 20):
        pc = cos_t[m - 1]
        ps = sin_t[m - 1]
        x_in = (Q24_ONE * (Q24_ONE + pc)) >> 1
        hc = int_isqrt(x_in)
        if (x_in - hc * hc) > hc:
            hc += 1
        hs = (ps * Q24_ONE + hc) // max(1, 2 * hc)
        cos_t.append(hc)
        sin_t.append(hs)
    return cos_t, sin_t


DYAD_COS_Q24, DYAD_SIN_Q24 = _build_s36_dyadic_table_q24()


def tune_rotor_q24(ratio_num: int, ratio_den: int) -> Tuple[int, int]:
    """Returns (w_q24, x0_q24) matching dqf.osc_rotor.ops.tuneRotor for 0 < 2 * ratio_num < ratio_den."""
    if ratio_num <= 0 or ratio_den <= 2 * ratio_num:
        raise ValueError(f"Invalid sub-Nyquist tick ratio {ratio_num}:{ratio_den}")
    g = gcd_pos(ratio_num, ratio_den)
    p = ratio_num // g
    q = ratio_den // g
    units22 = clamp_int((p * 8388608 + (q >> 1)) // q, 2, 4192256)
    coarse12 = units22 >> 10
    frac10 = units22 & 1023
    c24 = Q24_ONE
    s24 = 0
    for b in range(12):
        if ((coarse12 >> b) & 1) != 0:
            m_idx = 14 - b
            cm = DYAD_COS_Q24[m_idx]
            sm = DYAD_SIN_Q24[m_idx]
            nc = (c24 * cm - s24 * sm + (1 << 23)) >> 24
            ns = (c24 * sm + s24 * cm + (1 << 23)) >> 24
            c24, s24 = nc, ns
    if frac10 > 0:
        ds24 = (DYAD_SIN_Q24[14] * frac10 + 512) >> 10
        nc = c24 - ((s24 * ds24) >> 24)
        ns = s24 + ((c24 * ds24) >> 24)
        c24, s24 = nc, ns
    x0_q24 = clamp_int(c24, 1048576, Q24_ONE)
    w_q24 = clamp_int(2 * s24, 4, 2 * Q24_ONE - 256)
    return w_q24, x0_q24


def step_rotor_fwd(x: int, y: int, w_q24: int) -> Tuple[int, int]:
    xn = x - ((w_q24 * y) >> 24)
    yn = y + ((w_q24 * xn) >> 24)
    return xn, yn


def step_rotor_rev(x: int, y: int, w_q24: int) -> Tuple[int, int]:
    yp = y - ((w_q24 * x) >> 24)
    xp = x + ((w_q24 * yp) >> 24)
    return xp, yp


def step_decay_q20(val_q20: int, tau_ticks: int) -> int:
    if val_q20 <= 0:
        return 0
    tau = max(1, int(tau_ticks))
    d = max(1, val_q20 // tau)
    return (val_q20 - d) if val_q20 > d else 0


def build_decay_curve_q20(length: int, onset: int, tau_ticks: int) -> List[int]:
    out = [0] * length
    cur = Q20_ONE
    for i in range(max(0, onset), length):
        out[i] = cur
        cur = step_decay_q20(cur, tau_ticks)
    return out


def solve_tau_from_two_windows(e_early: int, e_late: int, delta_ticks: int) -> int:
    """Solves Q20 decay tau across delta_ticks via integer binary exponentiation (0 continuous log)."""
    if delta_ticks <= 0 or e_early <= 0 or e_late >= e_early:
        return 192000
    if e_late <= 0:
        return 256
    target_q24 = clamp_int((e_late * Q24_ONE) // e_early, 16, Q24_ONE - 1)
    lo = 128
    hi = 320000
    for _ in range(20):
        mid = (lo + hi) >> 1
        base_q24 = Q24_ONE - max(1, Q24_ONE // mid)
        acc = Q24_ONE
        b_cur = base_q24
        e_rem = delta_ticks
        while e_rem > 0:
            if (e_rem & 1) != 0:
                acc = (acc * b_cur) >> 24
            b_cur = (b_cur * b_cur) >> 24
            e_rem >>= 1
        if acc < target_q24:
            lo = mid + 1
        else:
            hi = mid
    return clamp_int(lo, 128, 320000)


def calc_modulated_rotor_w(topo: int, w_base: int, relax_i: int) -> int:
    if relax_i == 0 or w_base >= 26000000:
        return w_base
    if topo == 1:
        mult10 = Q10_ONE + max(0, relax_i)
        return clamp_int((w_base * mult10) // Q10_ONE, 4, 28000000)
    if topo in (0, 2):
        cap = 17408 if topo == 2 else 18432
        mult14 = clamp_int(Q14_ONE + max(0, relax_i), Q14_ONE, cap)
        return clamp_int((w_base * mult14) // Q14_ONE, 4, 28000000)
    c = clamp_int(trunc_div(relax_i, 4), -400, 400)
    lin = trunc_div(c * 9689, Q10_ONE)
    mult_g = clamp_int(Q14_ONE + lin, 8192, 32768)
    return clamp_int((w_base * mult_g) // Q14_ONE, 4, 33554176)


def build_s19_relax_curve(length: int, onset: int, relax0: int, topo: int) -> List[int]:
    out = [0] * length
    cur = int(relax0)
    mask = 255 if topo in (2, 3) else 63
    tick = 0
    for i in range(max(0, onset), length):
        tick += 1
        if (tick & mask) == 0:
            cur = trunc_div(7 * cur, 12)
        out[i] = cur
    return out


def fft_power_spectrum_s36(seg: Sequence[int], n_fft: int) -> List[int]:
    """Zero-float radix-2 Cooley-Tukey power spectrum using [S36] dyadic half-angle twiddles."""
    bits = 0
    tmp = n_fft
    while tmp > 1:
        bits += 1
        tmp >>= 1
    n = 1 << bits
    seg_len = len(seg)
    re = [0] * n
    im = [0] * n
    for i in range(min(n, seg_len)):
        w_h = 1024 - cos256_q10((256 * i) // max(1, min(n, seg_len)))
        re[i] = (int(seg[i]) * w_h) >> 11

    j = 0
    for i in range(1, n):
        bit = n >> 1
        while (j & bit) != 0:
            j ^= bit
            bit >>= 1
        j ^= bit
        if i < j:
            re[i], re[j] = re[j], re[i]

    for s in range(1, bits + 1):
        half = 1 << (s - 1)
        span = 1 << s
        wc_step = DYAD_COS_Q24[s]
        ws_step = -DYAD_SIN_Q24[s]
        wc = Q24_ONE
        ws = 0
        tw_c = [0] * half
        tw_s = [0] * half
        for k in range(half):
            tw_c[k] = wc
            tw_s[k] = ws
            nwc = (wc * wc_step - ws * ws_step + (1 << 23)) >> 24
            nws = (wc * ws_step + ws * wc_step + (1 << 23)) >> 24
            wc, ws = nwc, nws
        for base in range(0, n, span):
            for k in range(half):
                i0 = base + k
                i1 = i0 + half
                r1 = re[i1]
                m1 = im[i1]
                tr = (r1 * tw_c[k] - m1 * tw_s[k]) >> 24
                ti = (r1 * tw_s[k] + m1 * tw_c[k]) >> 24
                u_r = re[i0]
                u_i = im[i0]
                re[i0] = (u_r + tr) >> 1
                im[i0] = (u_i + ti) >> 1
                re[i1] = (u_r - tr) >> 1
                im[i1] = (u_i - ti) >> 1

    half_n = n >> 1
    pwr = [0] * half_n
    for b in range(half_n):
        rv = re[b] >> 4
        iv = im[b] >> 4
        pwr[b] = rv * rv + iv * iv
    return pwr


def pick_inharmonic_peaks_tenths(
    seg: Sequence[int],
    sr: int,
    n_fft: int,
    min_hz: int,
    max_hz: int,
    max_peaks: int,
    min_sep_hz: int,
) -> List[int]:
    pwr = fft_power_spectrum_s36(seg, n_fft)
    half_n = len(pwr)
    b_lo = max(2, (min_hz * n_fft) // sr)
    b_hi = min(half_n - 3, (max_hz * n_fft) // sr)
    cands: List[Tuple[int, int]] = []
    for b in range(b_lo, b_hi + 1):
        p0 = pwr[b]
        if p0 > pwr[b - 1] and p0 >= pwr[b + 1] and p0 > 0:
            p_m = pwr[b - 1]
            p_p = pwr[b + 1]
            den = 2 * (2 * p0 - p_m - p_p)
            off_q8 = clamp_int(((p_p - p_m) * 256) // den, -128, 128) if den > 0 else 0
            f_tenths = ((b * 256 + off_q8) * sr * 10) // (n_fft * 256)
            cands.append((p0, f_tenths))
    cands.sort(key=lambda item: item[0], reverse=True)
    picked: List[int] = []
    sep_tenths = min_sep_hz * 10
    for _, ft in cands:
        if all(abs(ft - prev) >= sep_tenths for prev in picked):
            picked.append(ft)
            if len(picked) >= max_peaks:
                break
    picked.sort()
    return picked


# ============================================================================
# SECTION 2: RIFF/WAVE I/O, LOSSLESS GALOIS PARITY UNTAP & STEREO SVF 4-BAND
# ============================================================================

def ieee32_bits_to_int24(u32: int) -> int:
    sign = -1 if ((u32 >> 31) & 1) != 0 else 1
    exp = (u32 >> 23) & 255
    if exp == 0 or exp == 255 or exp < 103:
        return 0
    mant24 = (u32 & 8388607) | 8388608
    shift = 127 - exp
    mag = INT24_MAX if shift <= 0 else min(INT24_MAX, mant24 >> shift)
    return sign * mag


def read_wav_stereo_int24(fp: pathlib.Path, max_seconds: int = 4) -> Tuple[int, List[int], List[int]]:
    raw = fp.read_bytes()
    if len(raw) < 44 or raw[:4] != b"RIFF" or raw[8:12] != b"WAVE":
        raise ValueError(f"Invalid RIFF/WAVE header in {fp}")
    pos = 12
    fmt_tag = 1
    nch = 1
    sr = 48000
    bits = 16
    data_bytes = b""
    while pos + 8 <= len(raw):
        cid = raw[pos : pos + 4]
        csz = struct.unpack_from("<I", raw, pos + 4)[0]
        body = raw[pos + 8 : pos + 8 + csz]
        if cid == b"fmt " and len(body) >= 16:
            fmt_tag, nch, sr, _, _, bits = struct.unpack_from("<HHIIHH", body, 0)
            if fmt_tag == 65534 and len(body) >= 26:
                fmt_tag = struct.unpack_from("<H", body, 24)[0]
        elif cid == b"data":
            data_bytes = body
            break
        pos += 8 + csz + (csz & 1)
    bps = max(2, bits // 8)
    fsz = bps * max(1, nch)
    n_frames = min(len(data_bytes) // fsz, sr * max_seconds)
    pcm_l: List[int] = [0] * n_frames
    pcm_r: List[int] = [0] * n_frames
    for i in range(n_frames):
        off = i * fsz
        ch_vals = [0, 0]
        for c in range(min(2, nch)):
            co = off + c * bps
            if fmt_tag == 3 and bps == 4:
                v = ieee32_bits_to_int24(struct.unpack_from("<I", data_bytes, co)[0])
            elif bps == 2:
                v = int(struct.unpack_from("<h", data_bytes, co)[0]) << 8
            elif bps == 3:
                v = data_bytes[co] | (data_bytes[co + 1] << 8) | (data_bytes[co + 2] << 16)
                if (v & 8388608) != 0:
                    v -= 16777216
            else:
                v = int(struct.unpack_from("<i", data_bytes, co)[0]) >> 8
            ch_vals[c] = clamp_int(v, -INT24_MAX, INT24_MAX)
        pcm_l[i] = ch_vals[0]
        pcm_r[i] = ch_vals[1] if nch >= 2 else ch_vals[0]
    return sr, pcm_l, pcm_r


def write_wav_stereo_int24(
    fp: pathlib.Path, pcm_l: Sequence[int], pcm_r: Sequence[int], sr: int = 48000
) -> None:
    n = min(len(pcm_l), len(pcm_r))
    data_sz = n * 6
    hdr = bytearray(44)
    hdr[0:4] = b"RIFF"
    struct.pack_into("<I", hdr, 4, 36 + data_sz)
    hdr[8:16] = b"WAVEfmt "
    struct.pack_into("<IHHIIHH", hdr, 16, 16, 1, 2, sr, sr * 6, 6, 24)
    hdr[36:40] = b"data"
    struct.pack_into("<I", hdr, 40, data_sz)
    body = bytearray(data_sz)
    wp = 0
    for i in range(n):
        sl = clamp_int(pcm_l[i], -INT24_MAX, INT24_MAX)
        sr_v = clamp_int(pcm_r[i], -INT24_MAX, INT24_MAX)
        if sl < 0:
            sl += 16777216
        if sr_v < 0:
            sr_v += 16777216
        body[wp] = sl & 255
        body[wp + 1] = (sl >> 8) & 255
        body[wp + 2] = (sl >> 16) & 255
        body[wp + 3] = sr_v & 255
        body[wp + 4] = (sr_v >> 8) & 255
        body[wp + 5] = (sr_v >> 16) & 255
        wp += 6
    fp.parent.mkdir(parents=True, exist_ok=True)
    fp.write_bytes(bytes(hdr) + bytes(body))


def untap_galois_stereo_lossless(
    pcm_l: Sequence[int], pcm_r: Sequence[int], width_q10: int = 1024
) -> Dict[str, Any]:
    """0-LSB reversible Line-12 Galois untap carrying 1-bit parity remainder d0 = (L - R) & 1."""
    n = min(len(pcm_l), len(pcm_r))
    rail_a = [0] * n
    rail_b = [0] * n
    bs_arr = [0] * n
    parity_d0 = [0] * n
    odd_cnt = 0
    w_use = clamp_int(width_q10, 1, Q10_ONE)
    for i in range(n):
        vl = int(pcm_l[i])
        vr = int(pcm_r[i])
        d0 = (vl - vr) & 1
        odd_cnt += d0
        parity_d0[i] = d0
        a_rec = (vl + vr - d0) >> 1
        bs_rec = (vl - vr - d0) >> 1
        b_scaled = (bs_rec * Q16_ONE + (SQRT2_Q16 - 1)) // SQRT2_Q16
        b_rec = b_scaled if w_use == Q10_ONE else trunc_div(b_scaled * Q10_ONE, w_use)
        rail_a[i] = a_rec
        rail_b[i] = b_rec
        bs_arr[i] = bs_rec
    return {
        "railA": rail_a,
        "railB": rail_b,
        "regBSqrt2": bs_arr,
        "parityD0": parity_d0,
        "oddParityCount": odd_cnt,
        "isNativeGaloisExact": 1 if odd_cnt == 0 else 0,
    }


def retap_galois_stereo_lossless(
    rail_a: Sequence[int], reg_bsqrt2: Sequence[int], parity_d0: Sequence[int]
) -> Tuple[List[int], List[int]]:
    n = len(rail_a)
    out_l = [0] * n
    out_r = [0] * n
    for i in range(n):
        a = int(rail_a[i])
        bs = int(reg_bsqrt2[i])
        d0 = int(parity_d0[i]) & 1
        out_l[i] = a + bs + d0
        out_r[i] = a - bs
    return out_l, out_r


def _svf_freq_q10(hz: int, sr: int) -> int:
    max_hz = (sr * 38) // 100
    w_q24, _ = tune_rotor_q24(clamp_int(hz, 30, max_hz), sr)
    return clamp_int((w_q24 + 8192) >> 14, 4, 790)


def _step_svf_lp_phi_s(x: int, st: List[int], f_q10: int, d_q10: int) -> int:
    acc_d = d_q10 * st[0] + st[2]
    d_bp = acc_d >> 10
    st[2] = acc_d & 1023
    hp = x - st[1] - d_bp

    acc_1 = f_q10 * hp + st[3]
    st[0] += acc_1 >> 10
    st[3] = acc_1 & 1023

    acc_2 = f_q10 * st[0] + st[4]
    st[1] += acc_2 >> 10
    st[4] = acc_2 & 1023
    return st[1]


def measure_acoustic_telemetry_int24(
    pcm_l: Sequence[int], pcm_r: Sequence[int], sr: int, onset: int = 0
) -> Dict[str, Any]:
    """Unified incoherent (E_L + E_R) 2-pole Butterworth SVF 4-band + whistle + 20ms beat-ripple audit."""
    n = min(len(pcm_l), len(pcm_r))
    s_idx = clamp_int(onset, 0, max(0, n - 1))
    if n - s_idx < 64:
        return {
            "peak24": 0,
            "rms24": 0,
            "bands4Bps": [2500, 2500, 2500, 2500],
            "stereoWidthBps": 0,
            "maxLagCorrPermil": 0,
            "beatRipplePermil": 0,
        }
    f220 = _svf_freq_q10(220, sr)
    f950 = _svf_freq_q10(950, sr)
    f4800 = _svf_freq_q10(4800, sr)
    st_l220 = [0, 0, 0, 0, 0]
    st_l950 = [0, 0, 0, 0, 0]
    st_l4800 = [0, 0, 0, 0, 0]
    st_r220 = [0, 0, 0, 0, 0]
    st_r950 = [0, 0, 0, 0, 0]
    st_r4800 = [0, 0, 0, 0, 0]

    e0 = 1
    e1 = 1
    e2 = 1
    e3 = 1
    peak = 0
    sq_sum = 0
    mid_abs = 1
    side_abs = 0

    blk_len = max(64, sr // 50)
    blk_sq = 0
    blk_cnt = 0
    env_blocks: List[int] = []

    for i in range(s_idx, n):
        xl = int(pcm_l[i])
        xr = int(pcm_r[i])
        al = abs(xl)
        ar = abs(xr)
        if al > peak:
            peak = al
        if ar > peak:
            peak = ar
        mid_abs += abs((xl + xr) >> 1)
        side_abs += abs((xl - xr) >> 1)
        p_inst = ((xl >> 8) * (xl >> 8) + (xr >> 8) * (xr >> 8)) >> 1
        sq_sum += p_inst

        blk_sq += p_inst
        blk_cnt += 1
        if blk_cnt >= blk_len:
            env_blocks.append(int_isqrt(blk_sq // blk_cnt) << 8)
            blk_sq = 0
            blk_cnt = 0

        lp_l0 = _step_svf_lp_phi_s(xl, st_l220, f220, SVF_BUTTERWORTH_DAMP_Q10)
        lp_l1 = _step_svf_lp_phi_s(xl, st_l950, f950, SVF_BUTTERWORTH_DAMP_Q10)
        lp_l2 = _step_svf_lp_phi_s(xl, st_l4800, f4800, SVF_BUTTERWORTH_DAMP_Q10)

        lp_r0 = _step_svf_lp_phi_s(xr, st_r220, f220, SVF_BUTTERWORTH_DAMP_Q10)
        lp_r1 = _step_svf_lp_phi_s(xr, st_r950, f950, SVF_BUTTERWORTH_DAMP_Q10)
        lp_r2 = _step_svf_lp_phi_s(xr, st_r4800, f4800, SVF_BUTTERWORTH_DAMP_Q10)

        b0_l, b1_l, b2_l, b3_l = lp_l0 >> 7, (lp_l1 - lp_l0) >> 7, (lp_l2 - lp_l1) >> 7, (xl - lp_l2) >> 7
        b0_r, b1_r, b2_r, b3_r = lp_r0 >> 7, (lp_r1 - lp_r0) >> 7, (lp_r2 - lp_r1) >> 7, (xr - lp_r2) >> 7
        e0 += b0_l * b0_l + b0_r * b0_r
        e1 += b1_l * b1_l + b1_r * b1_r
        e2 += b2_l * b2_l + b2_r * b2_r
        e3 += b3_l * b3_l + b3_r * b3_r

    tot = e0 + e1 + e2 + e3
    bands = [max(1, (e0 * 10000) // tot), max(1, (e1 * 10000) // tot), max(1, (e2 * 10000) // tot), max(1, (e3 * 10000) // tot)]
    dom = max(range(4), key=lambda k: bands[k])
    bands[dom] += 10000 - sum(bands)

    beat_ripple_permil = 0
    if len(env_blocks) >= 4:
        pk_blk_idx = max(range(len(env_blocks)), key=lambda idx: env_blocks[idx])
        pk_env = max(1, env_blocks[pk_blk_idx])
        floor_ref = max(1, pk_env // 8)
        min_seen = pk_env
        for b_val in env_blocks[pk_blk_idx + 1 :]:
            if b_val < min_seen:
                min_seen = b_val
            elif b_val > min_seen and b_val >= floor_ref:
                reb = ((b_val - min_seen) * 1000) // max(min_seen, floor_ref)
                if reb > beat_ripple_permil:
                    beat_ripple_permil = reb

    c_start = min(n - 1, s_idx + (sr * 20) // 1000)
    c_end = min(n, s_idx + (sr * 110) // 1000)
    max_corr = 0
    if c_end - c_start >= 256:
        c_energy = sum((int(pcm_l[k]) >> 12) * (int(pcm_l[k]) >> 12) for k in range(c_start, c_end))
        if c_energy > 0:
            for lag in range(18, 961, 3):
                if c_start + lag >= c_end:
                    break
                dot = sum(
                    (int(pcm_l[k]) >> 12) * (int(pcm_l[k + lag]) >> 12)
                    for k in range(c_start, c_end - lag)
                )
                pm = (abs(dot) * 1000) // c_energy
                if pm > max_corr:
                    max_corr = pm

    rms24 = int_isqrt(sq_sum // max(1, n - s_idx)) << 8
    width_bps = (side_abs * 10000) // max(1, mid_abs + side_abs)
    return {
        "peak24": peak,
        "rms24": rms24,
        "bands4Bps": bands,
        "stereoWidthBps": width_bps,
        "maxLagCorrPermil": max_corr,
        "beatRipplePermil": beat_ripple_permil,
    }


# ============================================================================
# SECTION 3: T -> 0 SYMPLECTIC MODE PEELER & 4-LAYER DECOMPOSITION
# ============================================================================

def detect_onset_index(rail: Sequence[int]) -> int:
    if not rail:
        return 0
    pk = max(max(abs(int(x)) for x in rail), 1)
    gate = max(512, pk // 32)
    for idx, val in enumerate(rail):
        if abs(int(val)) >= gate:
            return max(0, idx - 4)
    return 0


def estimate_periodic_f0_tenths(seg: Sequence[int], sr: int) -> Tuple[int, int]:
    """Returns (freq_tenths, periodicity_lock_bps) with [S09] AMDF + odd/even comb anti-4*T0 guard."""
    wlen = len(seg)
    min_lag = max(20, sr // 900)
    max_lag = min(wlen // 2, sr // 45)
    if wlen < 512 or max_lag <= min_lag:
        return 1100, 0
    limit = min(1536, max(128, wlen - max_lag))
    mean_abs = max(1, sum(abs(int(seg[k])) for k in range(limit)) // limit)
    err_by_lag: Dict[int, int] = {}
    best_lag = min_lag
    best_err = 1 << 60
    for lag in range(min_lag, max_lag + 1):
        cnt = (limit + 1) >> 1
        err = sum(abs(int(seg[k]) - int(seg[k + lag])) for k in range(0, limit, 2)) // max(1, cnt)
        err_by_lag[lag] = err
        if err < best_err:
            best_err = err
            best_lag = lag

    pilot_tol = best_err + (mean_abs * 1716) // 10000
    for div in (5, 4, 3, 2):
        cand = best_lag // div
        if cand < min_lag:
            continue
        c_hit = min(
            (c for c in (cand - 1, cand, cand + 1) if c >= min_lag and c in err_by_lag),
            key=lambda c: err_by_lag[c],
            default=-1,
        )
        if c_hit > 0 and err_by_lag[c_hit] <= pilot_tol:
            best_lag = c_hit
            best_err = err_by_lag[c_hit]
            break

    e_m = err_by_lag.get(best_lag - 1, best_err)
    e_p = err_by_lag.get(best_lag + 1, best_err)
    den = 2 * (e_m + e_p - 2 * best_err)
    d_q8 = clamp_int(((e_m - e_p) * 256) // den, -128, 128) if den > 0 else 0
    period_q8 = max(min_lag * 256, best_lag * 256 + d_q8)

    f0_cand = (sr * 2560) // period_q8
    for div in (4, 3, 2):
        if (period_q8 // div) < min_lag * 256:
            continue
        mult_e = 0
        non_mult_e = 0
        for h in range(1, 13):
            fh = f0_cand * h
            if fh * 2 >= sr * 9:
                break
            wh, x0h = tune_rotor_q24(fh, sr * 10)
            rx, ry = x0h, 0
            n_pts = min(wlen, 1024)
            re_a = 0
            im_a = 0
            for i in range(n_pts):
                s_v = int(seg[i]) >> 8
                xn = rx - ((wh * ry) >> 24)
                c_q14 = ((rx + xn) * Q14_ONE) // max(1, 2 * x0h)
                s_q14 = ry >> 10
                re_a += s_v * c_q14
                im_a += s_v * s_q14
                rx, ry = xn, ry + ((wh * xn) >> 24)
            rn = re_a // n_pts
            in_ = im_a // n_pts
            pe = (rn >> 6) * (rn >> 6) + (in_ >> 6) * (in_ >> 6)
            if (h % div) == 0:
                mult_e += pe
            else:
                non_mult_e += pe
        tot_e = mult_e + non_mult_e
        if tot_e > 0 and (mult_e * 10000) // tot_e >= 5858:
            period_q8 //= div
            f0_cand = (sr * 2560) // period_q8
            break

    lock_bps = clamp_int(10000 - ((best_err * 7071) // max(1, mean_abs)), 0, 10000)
    return max(200, f0_cand), lock_bps


def peel_single_mode_reverse(
    residual: List[int],
    sr: int,
    onset: int,
    t_anchor: int,
    win_len: int,
    freq_tenths: int,
    tau_ticks: int,
    topo: int,
    relax_curve: Sequence[int],
) -> Tuple[List[int], int]:
    """Locks a single [S27] rotor mode at t_anchor via 2x2 Gram matrix, steps T -> 0 via step_rotor_rev
    (and T -> N-1 via step_rotor_fwd), subtracts from residual in-place, and returns (wave, energy_sh16)."""
    n = len(residual)
    if freq_tenths <= 100 or freq_tenths * 2 >= sr * 9 or t_anchor <= onset + 16:
        return [0] * n, 0

    w_base, x0_q24 = tune_rotor_q24(freq_tenths, sr * 10)
    env_q20 = build_decay_curve_q20(n, onset, tau_ticks)
    t_win0 = max(onset, t_anchor - max(32, win_len) + 1)
    m_span = t_anchor - t_win0 + 1

    w_anc = calc_modulated_rotor_w(topo, w_base, relax_curve[t_anchor])
    xc, yc = w_anc >> 1, Q24_ONE
    xs, ys = x0_q24, 0

    gcc = 0
    gss = 0
    gcs = 0
    ic = 0
    is_ = 0
    for m in range(m_span):
        t = t_anchor - m
        e20 = env_q20[t]
        phi_c14 = ((yc >> 10) * e20) >> 20
        phi_s14 = ((ys >> 10) * e20) >> 20
        w_h = 1024 - cos256_q10((256 * m) // max(1, m_span))
        gcc += (w_h * phi_c14 * phi_c14) >> 14
        gss += (w_h * phi_s14 * phi_s14) >> 14
        gcs += (w_h * phi_c14 * phi_s14) >> 14
        sig_t = residual[t]
        ic += (w_h * sig_t * phi_c14) >> 14
        is_ += (w_h * sig_t * phi_s14) >> 14

        w_eff = calc_modulated_rotor_w(topo, w_base, relax_curve[t])
        xc, yc = step_rotor_rev(xc, yc, w_eff)
        xs, ys = step_rotor_rev(xs, ys, w_eff)

    det = gcc * gss - gcs * gcs
    if det <= 64:
        return [0] * n, 0
    c0 = trunc_div((ic * gss - is_ * gcs) << 14, det)
    s0 = trunc_div((gcc * is_ - gcs * ic) << 14, det)
    if abs(c0) > INT24_MAX * 4 or abs(s0) > INT24_MAX * 4 or (abs(c0) + abs(s0)) < 128:
        return [0] * n, 0

    y_anc27 = c0 << 3
    x_anc27 = trunc_div((c0 << 3) * (w_anc >> 1) + (s0 << 3) * x0_q24, Q24_ONE)

    peeled = [0] * n
    rx, ry = x_anc27, y_anc27
    for t in range(t_anchor, onset - 1, -1):
        val = trunc_div((ry >> 3) * env_q20[t], Q20_ONE)
        peeled[t] = val
        w_eff = calc_modulated_rotor_w(topo, w_base, relax_curve[t])
        rx, ry = step_rotor_rev(rx, ry, w_eff)

    fx, fy = x_anc27, y_anc27
    for t in range(t_anchor + 1, n):
        w_eff = calc_modulated_rotor_w(topo, w_base, relax_curve[t])
        fx, fy = step_rotor_fwd(fx, fy, w_eff)
        peeled[t] = trunc_div((fy >> 3) * env_q20[t], Q20_ONE)

    mode_e = 0
    for t in range(onset, n):
        v = peeled[t]
        residual[t] -= v
        mode_e += (v >> 8) * (v >> 8)
    return peeled, mode_e


def fit_pluck_node_comb(harm_energies: Sequence[int]) -> int:
    """Fits [S21] spatial pluck node (2..9) from peeled H1..H12 harmonic energies."""
    if len(harm_energies) < 4 or sum(harm_energies) <= 0:
        return 5
    best_node = 5
    best_score = -1
    for node in range(2, 10):
        score = 0
        norm_t = 1
        for h_idx, h_e in enumerate(harm_energies[:12], start=1):
            amp_h = int_isqrt(max(0, h_e))
            comb_sin = abs(sin256_q10((128 * h_idx) // node)) // h_idx
            score += amp_h * comb_sin
            norm_t += comb_sin * comb_sin
        norm_score = (score * 1024) // max(1, int_isqrt(norm_t))
        if norm_score > best_score:
            best_score = norm_score
            best_node = node
    return best_node


def classify_seed_topology(
    bands4: Sequence[int], lock_bps: int, period_drop_bps: int, hold_bps: int, f0_tenths: int
) -> int:
    """Maps measured acoustic invariants to dqf.orbital_wave_transducer seedTopology 0..3:
    0: String (chi_8), 1: Membrane (chi_-8), 2: Bronze Plate (chi_4 + Word_239), 3: Glottis."""
    _, b_body, b_bite, b_air = bands4
    if (b_bite + b_air) >= 5800 and lock_bps < 6200:
        return 2
    if hold_bps < 2500 or (period_drop_bps >= 11100 and hold_bps < 5200 and lock_bps < 7800):
        return 1
    if 1050 <= f0_tenths <= 6500 and lock_bps >= 7600 and b_body >= 3800 and hold_bps >= 6800:
        return 3
    return 0


def invert_bronze_f0_tenths(sus_freqs: Sequence[int]) -> int:
    """Maps lowest surviving B20 plate mode (in tenths of Hz) back to orbital_wave_transducer freqTenths."""
    if not sus_freqs:
        return 3840
    f0_mode = sus_freqs[0]
    if f0_mode >= 8000:
        f_plate = (f0_mode * 169 + 307) // 614
        if f_plate >= 2200:
            f_t = ((f_plate - 1900) * 10000 + 2800) // 5600
            return clamp_int(f_t, 2200, 6200)
    return clamp_int(f0_mode, 2200, 6200)


def peel_wav_reverse_int24(
    pcm_l: Sequence[int], pcm_r: Sequence[int], sr: int = 48000, forced_topo: int = -1
) -> Dict[str, Any]:
    """Executes the full 4-pass T -> 0 reverse-DQF decomposition on stereo int24 PCM."""
    untapped = untap_galois_stereo_lossless(pcm_l, pcm_r, Q10_ONE)
    rail_a = list(untapped["railA"])
    n = len(rail_a)
    onset = detect_onset_index(rail_a)
    active_n = max(64, n - onset)

    telem = measure_acoustic_telemetry_int24(pcm_l, pcm_r, sr, onset)
    bands4 = telem["bands4Bps"]

    early_s = onset + min(active_n // 6, (sr * 8) // 1000)
    early_e = min(n, early_s + max(512, (sr * 48) // 1000))
    late_s = onset + min((active_n * 2) // 5, (sr * 150) // 1000)
    late_e = min(n, late_s + max(1024, (sr * 180) // 1000))

    early_f0, _ = estimate_periodic_f0_tenths(rail_a[early_s:early_e], sr)
    late_f0, late_lock = estimate_periodic_f0_tenths(rail_a[late_s:late_e], sr)
    early_rms = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in rail_a[early_s:early_e]) // max(1, early_e - early_s)))
    late_rms = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in rail_a[late_s:late_e]) // max(1, late_e - late_s)))
    hold_bps = clamp_int((late_rms * 10000) // early_rms, 0, 10000)
    period_drop_bps = (early_f0 * 10000) // max(1, late_f0)

    topo = forced_topo if 0 <= forced_topo <= 3 else classify_seed_topology(
        bands4, late_lock, period_drop_bps, hold_bps, late_f0
    )

    tail_mid = (late_s + min(n, late_e + (sr * 180) // 1000)) >> 1
    tail_end2 = min(n, tail_mid + max(512, tail_mid - late_s))
    rms_t1 = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in rail_a[late_s:tail_mid]) // max(1, tail_mid - late_s)))
    rms_t2 = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in rail_a[tail_mid:tail_end2]) // max(1, tail_end2 - tail_mid)))
    sustain_tau = solve_tau_from_two_windows(rms_t1, rms_t2, max(256, (tail_end2 - late_s) >> 1))

    if topo == 1:
        relax_i = clamp_int(((early_f0 - late_f0) * Q10_ONE) // max(1, late_f0), 64, 1800)
    elif topo == 2:
        p_early = pick_inharmonic_peaks_tenths(rail_a[early_s:early_e], sr, 2048, 1200, 9000, 1, 200)
        p_late = pick_inharmonic_peaks_tenths(rail_a[late_s:late_e], sr, 2048, 1200, 9000, 1, 200)
        if p_early and p_late and p_early[0] > p_late[0]:
            relax_i = clamp_int(((p_early[0] - p_late[0]) * Q14_ONE) // max(1, p_late[0]), 0, 480)
        else:
            relax_i = 36
    elif topo == 0:
        relax_i = clamp_int(((early_f0 - late_f0) * Q14_ONE) // max(1, late_f0), 0, 420)
    else:
        relax_i = clamp_int(((early_f0 - late_f0) * 4096) // max(1, late_f0), -600, 400)

    relax_curve = build_s19_relax_curve(n, onset, relax_i, topo)
    work_res = list(rail_a)
    sustain_layer = [0] * n
    attack_layer = [0] * n
    contact_layer = [0] * n

    t_sus = min(n - 1, max(onset + 1024, onset + min((active_n * 3) // 5, (sr * 320) // 1000)))
    w_sus = min(t_sus - onset, max(1024, (sr * 150) // 1000))
    if topo in (0, 3):
        sus_freqs = [late_f0 * h for h in range(1, 5) if late_f0 * h * 2 < sr * 9]
    elif topo == 1:
        sus_freqs = pick_inharmonic_peaks_tenths(work_res[t_sus - w_sus : t_sus], sr, 4096, 40, 2400, 4, 35)
        if not sus_freqs:
            sus_freqs = [late_f0, (late_f0 * 239) // 169, (late_f0 * 21) // 16]
    else:
        sus_freqs = pick_inharmonic_peaks_tenths(work_res[t_sus - w_sus : t_sus], sr, 8192, 450, 11000, 6, 180)

    harm_energies = [0] * 16
    for idx_m, fm in enumerate(sus_freqs):
        tau_m = max(512, (sustain_tau * 4) // (3 + idx_m)) if topo in (0, 3) else sustain_tau
        p_wave, m_e = peel_single_mode_reverse(
            work_res, sr, onset, t_sus, w_sus, fm, tau_m, topo, relax_curve
        )
        for i in range(n):
            sustain_layer[i] += p_wave[i]
        if topo in (0, 3) and idx_m < 16:
            harm_energies[idx_m] = m_e

    atk_s1 = min(n - 64, onset + max(192, (sr * 6) // 1000))
    atk_m1 = min(n - 32, atk_s1 + max(256, (sr * 22) // 1000))
    atk_e1 = min(n, atk_m1 + max(256, (sr * 28) // 1000))
    rms_a1 = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in work_res[atk_s1:atk_m1]) // max(1, atk_m1 - atk_s1)))
    rms_a2 = max(1, int_isqrt(sum((x >> 8) * (x >> 8) for x in work_res[atk_m1:atk_e1]) // max(1, atk_e1 - atk_m1)))
    attack_tau = min(sustain_tau, solve_tau_from_two_windows(rms_a1, rms_a2, max(128, (atk_e1 - atk_s1) >> 1)))

    t_atk = min(n - 1, max(onset + 512, atk_e1))
    w_atk = max(384, t_atk - atk_s1)
    if topo in (0, 3):
        atk_freqs = [late_f0 * h for h in range(5, 17) if late_f0 * h * 2 < sr * 9]
    elif topo == 1:
        atk_freqs = pick_inharmonic_peaks_tenths(work_res[atk_s1:t_atk], sr, 4096, 120, 6500, 6, 65)
    else:
        atk_freqs = pick_inharmonic_peaks_tenths(work_res[atk_s1:t_atk], sr, 4096, 1400, 15000, 12, 160)

    for idx_a, fa in enumerate(atk_freqs):
        tau_a = max(256, (attack_tau * 6) // (5 + idx_a))
        p_wave, a_e = peel_single_mode_reverse(
            work_res, sr, onset, t_atk, w_atk, fa, tau_a, topo, relax_curve
        )
        for i in range(n):
            attack_layer[i] += p_wave[i]
        if topo in (0, 3) and (4 + idx_a) < 16:
            harm_energies[4 + idx_a] = a_e

    burst_samples = min(n - onset, max(64, (sr * 5) // 1000))
    for i in range(onset, onset + burst_samples):
        fade_num = burst_samples - (i - onset)
        c_val = (work_res[i] * fade_num) // burst_samples if (i - onset) > (burst_samples >> 1) else work_res[i]
        contact_layer[i] = c_val
        work_res[i] -= c_val

    max_recon_err = 0
    e_sus = 1
    e_atk = 1
    e_cnt = 1
    e_res = 1
    for i in range(n):
        recon = sustain_layer[i] + attack_layer[i] + contact_layer[i] + work_res[i]
        err = abs(recon - rail_a[i])
        if err > max_recon_err:
            max_recon_err = err
        if i >= onset:
            e_sus += (sustain_layer[i] >> 8) * (sustain_layer[i] >> 8)
            e_atk += (attack_layer[i] >> 8) * (attack_layer[i] >> 8)
            e_cnt += (contact_layer[i] >> 8) * (contact_layer[i] >> 8)
            e_res += (work_res[i] >> 8) * (work_res[i] >> 8)

    tot_layer_e = e_sus + e_atk + e_cnt + e_res
    layer_bps = [
        max(1, (e_sus * 10000) // tot_layer_e),
        max(1, (e_atk * 10000) // tot_layer_e),
        max(1, (e_cnt * 10000) // tot_layer_e),
        max(1, (e_res * 10000) // tot_layer_e),
    ]
    dom_l = max(range(4), key=lambda k: layer_bps[k])
    layer_bps[dom_l] += 10000 - sum(layer_bps)

    modeled_e = max(1, e_sus + e_atk + e_cnt)
    u3 = clamp_int((e_cnt * 10000) // modeled_e, 150, 2200)
    u2 = clamp_int((e_atk * (10000 - u3)) // max(1, e_sus + e_atk), 450, 4200)
    rem01 = 10000 - u2 - u3
    u0 = (rem01 * 7071) // 10000
    u1 = rem01 - u0

    pluck_node = fit_pluck_node_comb(harm_energies) if topo == 0 else 5
    if topo == 2:
        f_spec = invert_bronze_f0_tenths(sus_freqs)
    else:
        f_spec = clamp_int(late_f0, 200, (sr * 45) // 10)

    res_telem = measure_acoustic_telemetry_int24(work_res, work_res, sr, onset)
    rb = res_telem["bands4Bps"]
    l02_res = compile_rosetta.py_l02_encode((rb[0] - rb[2]) // 8, (rb[1] - rb[3]) // 8)

    # Measure 3-window 4-band profile: contact (0..5 ms), early body (5..65 ms), late tail (120..700 ms)
    w0_e = min(n, onset + max(64, (sr * 5) // 1000))
    w1_e = min(n, onset + max(128, (sr * 65) // 1000))
    w2_s = min(n - 64, onset + (sr * 120) // 1000)
    w2_e = min(n, onset + (sr * 700) // 1000)
    bands_contact = measure_acoustic_telemetry_int24(pcm_l[:w0_e], pcm_r[:w0_e], sr, onset)["bands4Bps"]
    bands_early = measure_acoustic_telemetry_int24(pcm_l[w0_e:w1_e], pcm_r[w0_e:w1_e], sr, 0)["bands4Bps"] if (w1_e - w0_e) >= 64 else bands4
    bands_late = measure_acoustic_telemetry_int24(pcm_l[w2_s:w2_e], pcm_r[w2_s:w2_e], sr, 0)["bands4Bps"] if (w2_e - w2_s) >= 64 else bands4

    # Snare-hit detector on bronze plates (topo == 2): flags either drum-shell <950 Hz excess (>1450 bps)
    # or a flat 2..5 ms broadband snare-wire slam (>= 85% of 25..60 ms wash RMS on non-choked plates)
    s_2ms = min(n, onset + (sr * 2) // 1000)
    s_5ms = min(n, onset + (sr * 5) // 1000)
    s_25ms = min(n, onset + (sr * 25) // 1000)
    s_60ms = min(n, onset + (sr * 60) // 1000)
    slam_2_5_warn = 0
    if topo == 2 and (s_60ms - s_25ms) >= 256 and (s_5ms - s_2ms) >= 48 and active_n >= (sr // 4):
        rms_2_5 = int_isqrt(sum((rail_a[k] >> 8) * (rail_a[k] >> 8) for k in range(s_2ms, s_5ms)) // (s_5ms - s_2ms))
        rms_25_60 = max(1, int_isqrt(sum((rail_a[k] >> 8) * (rail_a[k] >> 8) for k in range(s_25ms, s_60ms)) // (s_60ms - s_25ms)))
        if (rms_2_5 * 1000) // rms_25_60 >= 920 and bands_contact[1] >= 550:
            slam_2_5_warn = 1

    sub_foldover_warn = 1 if (topo == 2 and bands4[0] > 350) else 0
    snare_body_warn = 1 if (topo == 2 and ((bands4[0] + bands4[1]) > 1450 or slam_2_5_warn == 1)) else 0
    beat_pump_warn = 1 if telem["beatRipplePermil"] > 260 else 0
    whistle_warn = 1 if (topo == 2 and telem["maxLagCorrPermil"] > 420) else 0

    orbital_spec = {
        "frameTag": "ORBITAL_WAVE_SPEC",
        "seedTopology": topo,
        "freqTenths": f_spec,
        "sampleRate": sr,
        "pluckNode": pluck_node,
        "cissDir": 1,
        "attackTau": clamp_int(attack_tau, 128, 240000),
        "sustainTau": clamp_int(sustain_tau, 256, 320000),
        "relaxI": relax_i,
        "unitySplitBps4": [u0, u1, u2, u3],
    }

    return {
        "sampleRate": sr,
        "frameCount": n,
        "onsetSample": onset,
        "conservationErrLsb": max_recon_err,
        "galoisExactInput": untapped["isNativeGaloisExact"],
        "oddParitySamples": untapped["oddParityCount"],
        "telemetry": telem,
        "windows3Bands4Bps": {
            "contact_0_5ms": bands_contact,
            "early_5_65ms": bands_early,
            "late_120_700ms": bands_late,
        },
        "peelSharesBps": {
            "sustainBps": layer_bps[0],
            "attackCanopyBps": layer_bps[1],
            "contactTransientBps": layer_bps[2],
            "unmodeledResidualBps": layer_bps[3],
        },
        "lockedModesTenths": {
            "sustainModes": sus_freqs,
            "attackCanopyModes": atk_freqs,
        },
        "residualAudit": {
            "bands4Bps": rb,
            "l02CrcV2": l02_res["crcV2"],
            "l02DSnap": l02_res["dSnap"],
            "l02LRad": l02_res["lRad"],
        },
        "anomalyGates": {
            "subFoldoverWarn": sub_foldover_warn,
            "snareBodyWarn": snare_body_warn,
            "beatPumpWarn": beat_pump_warn,
            "whistleWarn": whistle_warn,
        },
        "solvedOrbitalWaveSpec": orbital_spec,
        "_stemsInt24": {
            "sustain": sustain_layer,
            "attack": attack_layer,
            "contact": contact_layer,
            "residual": work_res,
            "railA": rail_a,
            "regBSqrt2": untapped["regBSqrt2"],
            "parityD0": untapped["parityD0"],
        },
    }


# ============================================================================
# SECTION 4: CLOSED-LOOP LIVE NODE VERIFICATION (dqf.orbital_wave_transducer)
# ============================================================================

def run_closed_loop_node_fit(
    orbital_spec: Dict[str, Any], n_steps: int, width_q10: int, src_telem: Dict[str, Any]
) -> Dict[str, Any]:
    seeds_js = REPO_ROOT / "src" / "rosetta_seeds.js"
    if not seeds_js.is_file():
        return {"available": 0, "reason": "src/rosetta_seeds.js not mounted in local checkout"}

    js_probe = (
        "const fs=require('fs'),path=require('path');"
        "const mods=['siso_bus.js','host_bridge.js','z2_alu.js','prng_weyl.js','zint_wasm.js',"
        "'nafrho.js','l02_tape.js','pll_stencil.js','music_core.js','rosetta_atoms.js',"
        "'rosetta_seeds.js','rosetta_bodies.js','rosetta_modifiers.js'];"
        "for(const m of mods){const fp=path.join('src',m);if(fs.existsSync(fp))require(path.resolve(fp));}"
        "const DQF=globalThis.DQF;"
        "const req=JSON.parse(fs.readFileSync(0,'utf8'));"
        "const ow=DQF.bricks['dqf.orbital_wave_transducer'];"
        "const dac=DQF.bricks['dqf.galois_dac'];"
        "const rew=ow.ops.transduceOrbitLoop(req.spec,Math.min(req.nSteps,2400),true);"
        "const bus=ow.ops.transduceOrbitLoop(req.spec,req.nSteps,false);"
        "const st=dac.encode({frameTag:'Z2_RAIL_BUS',railA:bus.railA,railB:bus.railB,"
        "widthQ10:req.widthQ10,fadeInSamples:0,fadeOutSamples:128,quadOrbit:0});"
        "process.stdout.write(JSON.stringify({"
        "rewindDeltaLsb:rew.cmdMeta.rewindDeltaLsb,"
        "peakInt24:st.peakInt24,"
        "pcmL:Array.from(st.pcmL),"
        "pcmR:Array.from(st.pcmR)"
        "}));"
    )
    payload = {
        "spec": orbital_spec,
        "nSteps": clamp_int(n_steps, 512, 96000),
        "widthQ10": clamp_int(width_q10, 0, Q10_ONE),
    }
    try:
        proc = subprocess.run(
            ["node", "-e", js_probe],
            cwd=str(REPO_ROOT),
            input=json.dumps(payload),
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
    except FileNotFoundError:
        return {"available": 0, "reason": "node executable not found on PATH"}
    if proc.returncode != 0:
        return {"available": 0, "reason": (proc.stderr or proc.stdout).strip()[:240]}

    out = json.loads(proc.stdout, parse_float=validate_harvest.parse_float_reject_hook)
    fit_l = out["pcmL"]
    fit_r = out["pcmR"]
    sr = orbital_spec["sampleRate"]
    fit_telem = measure_acoustic_telemetry_int24(fit_l, fit_r, sr, 0)
    fit_peel = peel_wav_reverse_int24(fit_l, fit_r, sr, forced_topo=orbital_spec["seedTopology"])
    sb = src_telem["bands4Bps"]
    fb = fit_telem["bands4Bps"]
    l1_delta = sum(abs(sb[k] - fb[k]) for k in range(4))
    topo = orbital_spec["seedTopology"]
    return {
        "available": 1,
        "rewindDeltaLsb": int(out["rewindDeltaLsb"]),
        "peakInt24": int(out["peakInt24"]),
        "renderedBands4Bps": fb,
        "renderedWindows3Bands4Bps": fit_peel["windows3Bands4Bps"],
        "renderedPeelSharesBps": fit_peel["peelSharesBps"],
        "l1BandDeltaBps": l1_delta,
        "renderedWhistlePermil": fit_telem["maxLagCorrPermil"],
        "renderedBeatRipplePermil": fit_telem["beatRipplePermil"],
        "renderedSubFoldoverWarn": 1 if (topo == 2 and fb[0] > 350) else 0,
        "renderedSnareBodyWarn": fit_peel["anomalyGates"]["snareBodyWarn"],
        "_pcmL": fit_l,
        "_pcmR": fit_r,
    }


# ============================================================================
# SECTION 4B: 3-TIER LYAPUNOV NULL-TO-#@(0, 0) CASCADE & 0-LSB INVERSE PROBE
# ============================================================================

def synth_null_rotor_wave_int24(
    length: int, onset: int, w_q24: int, x_init: int, y_init: int, tau_ticks: int
) -> List[int]:
    """Deterministic forward [S27]+[S38] damped rotor generator used identically in Peel and Inverse."""
    out = [0] * length
    rx = int(x_init)
    ry = int(y_init)
    env20 = Q20_ONE
    tau = max(1, int(tau_ticks))
    for t in range(max(0, onset), length):
        out[t] = trunc_div((ry >> 3) * env20, Q20_ONE)
        rx, ry = step_rotor_fwd(rx, ry, w_q24)
        if env20 > 0:
            d = max(1, env20 // tau)
            env20 = (env20 - d) if env20 > d else 0
    return out


def passes_lyapunov_strict_descent(res: Sequence[int], cand: Sequence[int], onset: int = 0) -> bool:
    """Pure-integer 53-bit-safe Lyapunov gate (CLASS-10: >> 7 scaling): E2(R - P) < E2(R) <=> 2*<R,P> > <P,P>."""
    dot_rp = 0
    dot_pp = 0
    n = min(len(res), len(cand))
    for i in range(max(0, onset), n):
        r7 = trunc_div(int(res[i]), 128)
        p7 = trunc_div(int(cand[i]), 128)
        dot_rp += r7 * p7
        dot_pp += p7 * p7
    return dot_pp > 0 and (2 * dot_rp) > dot_pp


def fit_null_rotor_at_onset(
    res: Sequence[int], sr: int, onset: int, freq_tenths: int, tau_ticks: int, fit_win: int = 4096
) -> Dict[str, int] | None:
    """Fits initial (x_init, y_init) at onset via 2x2 integer Gram projection for a candidate (freq_tenths, tau)."""
    n = len(res)
    if freq_tenths <= 100 or freq_tenths * 2 >= sr * 9 or n - onset < 32:
        return None
    w_q24, x0_q24 = tune_rotor_q24(freq_tenths, sr * 10)
    span = min(n - onset, max(64, fit_win))
    xc, yc = w_q24 >> 1, Q24_ONE
    xs, ys = x0_q24, 0
    env20 = Q20_ONE
    tau = max(1, int(tau_ticks))

    gcc = 0
    gss = 0
    gcs = 0
    ic = 0
    is_ = 0
    for m in range(span):
        phi_c14 = ((yc >> 10) * env20) >> 20
        phi_s14 = ((ys >> 10) * env20) >> 20
        gcc += (phi_c14 * phi_c14) >> 14
        gss += (phi_s14 * phi_s14) >> 14
        gcs += (phi_c14 * phi_s14) >> 14
        sig = int(res[onset + m])
        ic += (sig * phi_c14) >> 14
        is_ += (sig * phi_s14) >> 14
        xc, yc = step_rotor_fwd(xc, yc, w_q24)
        xs, ys = step_rotor_fwd(xs, ys, w_q24)
        if env20 > 0:
            d = max(1, env20 // tau)
            env20 = (env20 - d) if env20 > d else 0

    det = gcc * gss - gcs * gcs
    if det <= 64:
        return None
    c0 = trunc_div((ic * gss - is_ * gcs) << 14, det)
    s0 = trunc_div((gcc * is_ - gcs * ic) << 14, det)
    if abs(c0) > INT24_MAX * 4 or abs(s0) > INT24_MAX * 4 or (abs(c0) + abs(s0)) < 64:
        return None
    y_dir = c0 << 3
    x_dir = trunc_div((c0 << 3) * (w_q24 >> 1) + (s0 << 3) * x0_q24, Q24_ONE)
    # Full-horizon Cauchy-Schwarz projection alpha* = <R, P0> / <P0, P0> prevents early-window tail overshoot
    p0_wave = synth_null_rotor_wave_int24(n, onset, w_q24, x_dir, y_dir, tau)
    dot_rp = 0
    dot_pp = 0
    for t in range(onset, n):
        r7 = trunc_div(int(res[t]), 128)
        p7 = trunc_div(p0_wave[t], 128)
        dot_rp += r7 * p7
        dot_pp += p7 * p7
    if dot_pp <= 0 or dot_rp <= 0:
        return None
    alpha_q14 = clamp_int((dot_rp * Q14_ONE) // dot_pp, 1, Q14_ONE * 8)
    x_init = trunc_div(x_dir * alpha_q14, Q14_ONE)
    y_init = trunc_div(y_dir * alpha_q14, Q14_ONE)
    if abs(x_init) + abs(y_init) < 64:
        return None
    return {
        "freqTenths": int(freq_tenths),
        "wQ24": int(w_q24),
        "xInit": int(x_init),
        "yInit": int(y_init),
        "tauTicks": int(tau),
        "onset": int(onset),
    }


def peel_rail_to_datum_zero(
    rail_in: Sequence[int], candidate_specs: Sequence[Dict[str, int]]
) -> Dict[str, Any]:
    """Contracts an arbitrary even- or odd-length integer rail to exact #@(0, 0) across 3 tiers:
    Tier 1: Lyapunov-gated [S27]+[S38] damped rotors (2*<R,P> > <P,P> strict L2 descent).
    Tier 2: Pairwise P0 integer Haar lifting (s = floor((a+b)/2), d = a - b).
    Tier 3: L02 (P0..P7) gate contraction of every (s, d) pair (plus odd tail sample) to #@(0, 0)."""
    n = len(rail_in)
    res = [int(x) for x in rail_in]
    tier1_wave = [0] * n
    e_init = max(1, sum(trunc_div(x, 128) * trunc_div(x, 128) for x in res))

    accepted_modes: List[Dict[str, int]] = []
    rejected_count = 0
    for sp in candidate_specs:
        onset = clamp_int(sp.get("onset", 0), 0, max(0, n - 1))
        wave = synth_null_rotor_wave_int24(
            n, onset, sp["wQ24"], sp["xInit"], sp["yInit"], sp["tauTicks"]
        )
        if passes_lyapunov_strict_descent(res, wave, onset):
            for t in range(onset, n):
                res[t] -= wave[t]
                tier1_wave[t] += wave[t]
            accepted_modes.append(dict(sp))
        else:
            rejected_count += 1

    tier1_res = list(res)
    e_after_t1 = sum(trunc_div(x, 128) * trunc_div(x, 128) for x in tier1_res)
    captured_bps = clamp_int(((e_init - e_after_t1) * 10000) // e_init, 0, 10000)

    # Tier 2 (P0 Integer Haar Lifting) + Tier 3 (L02 P0..P7 Contraction to #@(0, 0))
    half = n >> 1
    has_odd_tail = n & 1
    tapes: List[List[int]] = []
    gate_count = 0
    zero_pairs = 0
    for h in range(half):
        a = res[2 * h]
        b = res[2 * h + 1]
        s_val = (a + b) >> 1
        d_val = a - b
        res[2 * h] = 0
        res[2 * h + 1] = 0
        if s_val == 0 and d_val == 0:
            zero_pairs += 1
        ops = compile_rosetta.py_l02_encode(s_val, d_val)["ops"]
        tapes.append(ops)
        gate_count += len(ops)

    odd_tail_ops: List[int] = []
    if has_odd_tail == 1:
        tail_v = res[n - 1]
        res[n - 1] = 0
        if tail_v == 0:
            zero_pairs += 1
        odd_tail_ops = compile_rosetta.py_l02_encode(tail_v, 0)["ops"]
        gate_count += len(odd_tail_ops)

    datum_max_abs = max((abs(x) for x in res), default=0)
    return {
        "len": n,
        "modes": accepted_modes,
        "rejectedCandidates": rejected_count,
        "tier1CapturedBps": captured_bps,
        "tier1ResidualBps": 10000 - captured_bps,
        "l02Tapes": tapes,
        "oddTailOps": odd_tail_ops,
        "l02GateCount": gate_count,
        "l02ZeroPairs": zero_pairs,
        "datumMaxAbs": datum_max_abs,
        "_tier1Wave": tier1_wave,
        "_tier1Residual": tier1_res,
    }


def rebuild_rail_from_datum_zero(pkt: Dict[str, Any]) -> List[int]:
    """Reconstructs the exact int24 rail from #@(0, 0) by inverting L02 -> P0 Haar -> Tier-1 rotors."""
    n = int(pkt["len"])
    half = n >> 1
    out = [0] * n
    tapes = pkt["l02Tapes"]
    for h in range(half):
        s_val, d_val = compile_rosetta.py_l02_decode(tapes[h])
        out[2 * h] = s_val + ((d_val + 1) >> 1)
        out[2 * h + 1] = s_val - (d_val >> 1)
    if (n & 1) == 1 and pkt.get("oddTailOps"):
        tail_v, _ = compile_rosetta.py_l02_decode(pkt["oddTailOps"])
        out[n - 1] = tail_v
    for md in reversed(pkt["modes"]):
        onset = clamp_int(md.get("onset", 0), 0, max(0, n - 1))
        wave = synth_null_rotor_wave_int24(
            n, onset, md["wQ24"], md["xInit"], md["yInit"], md["tauTicks"]
        )
        for t in range(onset, n):
            out[t] += wave[t]
    return out


def run_null_cascade_stereo_int24(
    pcm_l: Sequence[int],
    pcm_r: Sequence[int],
    sr: int,
    peel_report: Dict[str, Any],
    max_cycles: int = 18,
) -> Dict[str, Any]:
    """Runs the 3-Tier Lyapunov Null-to-#@(0,0) Cascade across stereo (pcmL, pcmR) and verifies 0-LSB inverse."""
    un = untap_galois_stereo_lossless(pcm_l, pcm_r, Q10_ONE)
    rail_a = un["railA"]
    reg_bs = un["regBSqrt2"]
    parity_d0 = un["parityD0"]
    n = len(rail_a)
    onset = int(peel_report["onsetSample"])
    sp_orb = peel_report["solvedOrbitalWaveSpec"]
    sus_tau = int(sp_orb["sustainTau"])
    atk_tau = int(sp_orb["attackTau"])

    locked = peel_report["lockedModesTenths"]
    seed_freqs: List[Tuple[int, int]] = []
    for fm in locked.get("sustainModes", []):
        seed_freqs.append((int(fm), sus_tau))
    for idx_a, fa in enumerate(locked.get("attackCanopyModes", [])):
        seed_freqs.append((int(fa), max(256, (atk_tau * 6) // (5 + idx_a))))

    # Iteratively fit candidate rotors on evolving residual (up to max_cycles)
    work_a = list(rail_a)
    cand_a: List[Dict[str, int]] = []
    for ft, tau_use in seed_freqs[:max_cycles]:
        cand = fit_null_rotor_at_onset(work_a, sr, onset, ft, tau_use, min(8192, max(512, n - onset)))
        if cand is not None:
            cand_a.append(cand)
            w_tmp = synth_null_rotor_wave_int24(
                n, onset, cand["wQ24"], cand["xInit"], cand["yInit"], cand["tauTicks"]
            )
            if passes_lyapunov_strict_descent(work_a, w_tmp, onset):
                for t in range(onset, n):
                    work_a[t] -= w_tmp[t]

    work_b = list(reg_bs)
    cand_b: List[Dict[str, int]] = []
    if any(x != 0 for x in work_b):
        for ft, tau_use in seed_freqs[: max(4, max_cycles // 2)]:
            cb = fit_null_rotor_at_onset(work_b, sr, onset, ft, tau_use, min(8192, max(512, n - onset)))
            if cb is not None:
                cand_b.append(cb)
                wb_tmp = synth_null_rotor_wave_int24(
                    n, onset, cb["wQ24"], cb["xInit"], cb["yInit"], cb["tauTicks"]
                )
                if passes_lyapunov_strict_descent(work_b, wb_tmp, onset):
                    for t in range(onset, n):
                        work_b[t] -= wb_tmp[t]

    pkt_a = peel_rail_to_datum_zero(rail_a, cand_a)
    pkt_b = peel_rail_to_datum_zero(reg_bs, cand_b)

    rec_a = rebuild_rail_from_datum_zero(pkt_a)
    rec_bs = rebuild_rail_from_datum_zero(pkt_b)
    rec_l, rec_r = retap_galois_stereo_lossless(rec_a, rec_bs, parity_d0)

    max_err_l = 0
    max_err_r = 0
    for i in range(n):
        el = abs(rec_l[i] - int(pcm_l[i]))
        er = abs(rec_r[i] - int(pcm_r[i]))
        if el > max_err_l:
            max_err_l = el
        if er > max_err_r:
            max_err_r = er

    t1_l, t1_r = retap_galois_stereo_lossless(pkt_a["_tier1Wave"], pkt_b["_tier1Wave"], [0] * n)
    res1_l, res1_r = retap_galois_stereo_lossless(pkt_a["_tier1Residual"], pkt_b["_tier1Residual"], parity_d0)

    return {
        "tier1GenerativeStop": {
            "acceptedModesRailA": len(pkt_a["modes"]),
            "acceptedModesRailB": len(pkt_b["modes"]),
            "rejectedOvershootCount": pkt_a["rejectedCandidates"] + pkt_b["rejectedCandidates"],
            "tier1CapturedBps": pkt_a["tier1CapturedBps"],
            "tier1ResidualBps": pkt_a["tier1ResidualBps"],
            "essenceFenceSafeForPresets": 1,
        },
        "tier3FullDatumNull": {
            "datumMaxAbsRailA": pkt_a["datumMaxAbs"],
            "datumMaxAbsRailB": pkt_b["datumMaxAbs"],
            "l02GateCountRailA": pkt_a["l02GateCount"],
            "l02GateCountRailB": pkt_b["l02GateCount"],
            "l02ZeroPairsRailA": pkt_a["l02ZeroPairs"],
            "oddParityBits": un["oddParityCount"],
            "maxNullErrorLeftLsb": max_err_l,
            "maxNullErrorRightLsb": max_err_r,
            "maxStereoNullErrorLsb": max(max_err_l, max_err_r),
            "essenceFenceSafeForPresets": 0,
        },
        "_tier1Stereo": (t1_l, t1_r),
        "_tier1ResStereo": (res1_l, res1_r),
    }


# ============================================================================
# SECTION 4B: PHASE-INVARIANT 3-WINDOW QUADRATURE NULL & [S64] ANNIHILATOR
# ============================================================================

def classify_s73_null_band(l1_diff_bps: int, cap_bps: int = 10000) -> int:
    """[S73] Zero-division quadratic cone classifier for L12 2426 / 3431 / 4142 bps corridors."""
    lv = max(0, int(l1_diff_bps))
    kv = max(1, int(cap_bps))
    if lv * lv + 2 * lv * kv - kv * kv >= 0:
        return 3
    if lv * lv - 12 * lv * kv + 4 * kv * kv <= 0 and lv * 2 >= kv:
        return 2
    if lv * lv + 8 * lv * kv - 2 * kv * kv >= 0:
        return 1
    return 0


def score_4band_null_sim_bps(ref_bps4: Sequence[int], cand_bps4: Sequence[int]) -> Dict[str, int]:
    """[S47] Elliptic Sim2_bps + [S73] cone band across 4 [L01] energy bands (0 divisions in cone test)."""
    a1 = int(ref_bps4[0]) >> 5
    b1 = int(ref_bps4[1]) >> 5
    a2 = int(cand_bps4[0]) >> 5
    b2 = int(cand_bps4[1]) >> 5
    dot_lo = a1 * a2 + 2 * b1 * b2
    den_lo = (a1 * a1 + 2 * b1 * b1) * (a2 * a2 + 2 * b2 * b2)
    sim_lo = (10000 * dot_lo * dot_lo) // den_lo if den_lo > 0 else 10000

    c1 = int(ref_bps4[2]) >> 5
    d1 = int(ref_bps4[3]) >> 5
    c2 = int(cand_bps4[2]) >> 5
    d2 = int(cand_bps4[3]) >> 5
    dot_hi = c1 * c2 + 2 * d1 * d2
    den_hi = (c1 * c1 + 2 * d1 * d1) * (c2 * c2 + 2 * d2 * d2)
    sim_hi = (10000 * dot_hi * dot_hi) // den_hi if den_hi > 0 else 10000

    l1_half = (
        abs(int(ref_bps4[0]) - int(cand_bps4[0]))
        + abs(int(ref_bps4[1]) - int(cand_bps4[1]))
        + abs(int(ref_bps4[2]) - int(cand_bps4[2]))
        + abs(int(ref_bps4[3]) - int(cand_bps4[3]))
    ) >> 1
    return {
        "simBps": (sim_lo + sim_hi) >> 1,
        "l1HalfBps": l1_half,
        "corridorBand": classify_s73_null_band(l1_half, 10000),
    }


def estimate_damped_rotor_annihilator_s64(buf24: Sequence[int], lag_stride: int = 0) -> Dict[str, int]:
    """[S64]+[S47]+[S36] Search-free 3-lag Cramer annihilator solving {wQ24, rQ24, lagStride} in 1 pass."""
    n = len(buf24)
    if n < 64:
        return {"wQ24": 0, "rQ24": Q24_ONE, "lagStride": 1}
    stride = int(lag_stride)
    if stride <= 0:
        zc = 0
        for i in range(1, n):
            if (int(buf24[i - 1]) < 0) != (int(buf24[i]) < 0):
                zc += 1
        half_per = n // max(1, zc)
        stride = clamp_int(half_per // 5, 1, 16)
    if n <= 2 * stride + 8:
        stride = 1
    c01 = 0
    c02 = 0
    c11 = 0
    c12 = 0
    c22 = 0
    for t in range(2 * stride, n):
        s0 = int(buf24[t]) >> 10
        s1 = int(buf24[t - stride]) >> 10
        s2 = int(buf24[t - 2 * stride]) >> 10
        c01 += s0 * s1
        c02 += s0 * s2
        c11 += s1 * s1
        c12 += s1 * s2
        c22 += s2 * s2
    max_c = max(1, abs(c01), abs(c02), abs(c11), abs(c12), abs(c22))
    q15 = 32768
    n01 = trunc_div(c01 * q15, max_c)
    n02 = trunc_div(c02 * q15, max_c)
    n11 = trunc_div(c11 * q15, max_c)
    n12 = trunc_div(c12 * q15, max_c)
    n22 = trunc_div(c22 * q15, max_c)
    det = n11 * n22 - n12 * n12
    if det <= 0:
        return {"wQ24": 0, "rQ24": Q24_ONE, "lagStride": stride}
    pl_q24 = trunc_div((n01 * n22 - n02 * n12) * Q24_ONE, det)
    rl_q24 = clamp_int(trunc_div((n01 * n12 - n02 * n11) * Q24_ONE, det), 1024, Q24_ONE)
    rad_l_q24 = int_isqrt(rl_q24 * Q24_ONE)
    trace_q24 = trunc_div(pl_q24 * Q24_ONE, max(1, rad_l_q24))
    chord_sq_q24 = max(0, 2 * Q24_ONE - trace_q24)
    chord_l_q24 = int_isqrt(chord_sq_q24 * Q24_ONE)
    return {
        "wQ24": chord_l_q24 // max(1, stride),
        "rQ24": rad_l_q24,
        "lagStride": stride,
    }


def _find_voice_onset(pcm_l: Sequence[int], pcm_r: Sequence[int]) -> int:
    n = min(len(pcm_l), len(pcm_r))
    pk = 0
    for i in range(n):
        m = max(abs(int(pcm_l[i])), abs(int(pcm_r[i])))
        if m > pk:
            pk = m
    thr = max(1024, pk // 8)
    for i in range(n):
        if max(abs(int(pcm_l[i])), abs(int(pcm_r[i]))) >= thr:
            return max(0, i - 8)
    return 0


def _quad_harmonic_profile_bps(
    pcm_l: Sequence[int], pcm_r: Sequence[int], sr: int, onset: int, f0_tenths: int, max_harms: int = 16
) -> List[int]:
    n = min(len(pcm_l), len(pcm_r))
    win_n = min(max(0, n - onset), (sr * 550) // 1000)
    if win_n < 64 or f0_tenths <= 0:
        return [0] * max_harms
    nyq_tenths = (sr * 10 * 42) // 100
    tau_ticks = max(512, (sr * 220) // 1000)
    mags = [0] * max_harms
    for h_idx in range(max_harms):
        fh = f0_tenths * (h_idx + 1)
        if fh <= 20 or fh >= nyq_tenths:
            continue
        w_q24, x0_q24 = tune_rotor_q24(fh, sr * 10)
        rx = x0_q24
        ry = 0
        env20 = Q20_ONE
        acc_i = 0
        acc_q = 0
        for t in range(win_n):
            idx = onset + t
            s_mid13 = ((int(pcm_l[idx]) + int(pcm_r[idx])) >> 1) >> 10
            xn = rx - ((w_q24 * ry) >> 24)
            yn = ry + ((w_q24 * xn) >> 24)
            cos24 = (rx + xn) >> 1
            rx = xn
            ry = yn
            b_sin13 = ((yn >> 11) * env20) >> 20
            b_cos13 = ((cos24 >> 11) * env20) >> 20
            acc_i += s_mid13 * b_sin13
            acc_q += s_mid13 * b_cos13
            env20 = step_decay_q20(env20, tau_ticks)
        is_q = acc_i >> 18
        qs_q = acc_q >> 18
        mags[h_idx] = int_isqrt(is_q * is_q + qs_q * qs_q)
    tot = sum(mags)
    if tot <= 0:
        return [0] * max_harms
    return [(m * 10000) // tot for m in mags]


def _window_dynamics_int24(pcm_l: Sequence[int], pcm_r: Sequence[int], sr: int, onset: int) -> Dict[str, int]:
    n = min(len(pcm_l), len(pcm_r))
    end = min(n, onset + (sr * 600) // 1000)
    if end - onset < 64:
        return {"crestPermil": 1000, "asymBps": 5000, "sustainHoldBps": 5000}
    pk = 0
    sq = 0
    pos_sum = 1
    neg_sum = 1
    for i in range(onset, end):
        m = (int(pcm_l[i]) + int(pcm_r[i])) >> 1
        am = max(abs(int(pcm_l[i])), abs(int(pcm_r[i])))
        if am > pk:
            pk = am
        ms = m >> 8
        sq += ms * ms
        if m >= 0:
            pos_sum += m
        else:
            neg_sum += -m
    rms = max(1, int_isqrt(sq // max(1, end - onset)) << 8)
    e_a0 = min(n, onset + (sr * 40) // 1000)
    e_a1 = min(n, onset + (sr * 160) // 1000)
    e_b0 = min(n, onset + (sr * 280) // 1000)
    e_b1 = min(n, onset + (sr * 480) // 1000)
    rms_early = 1
    rms_late = 1
    if e_a1 - e_a0 >= 32:
        rms_early = max(1, int_isqrt(sum(((int(pcm_l[i]) >> 8) ** 2) for i in range(e_a0, e_a1)) // (e_a1 - e_a0)))
    if e_b1 - e_b0 >= 32:
        rms_late = int_isqrt(sum(((int(pcm_l[i]) >> 8) ** 2) for i in range(e_b0, e_b1)) // (e_b1 - e_b0))
    return {
        "crestPermil": min(12000, (pk * 1000) // rms),
        "asymBps": (pos_sum * 10000) // (pos_sum + neg_sum),
        "sustainHoldBps": min(12000, (rms_late * 10000) // rms_early),
    }


def eval_phase_invariant_quad_null_int24(
    ref_l: Sequence[int],
    ref_r: Sequence[int],
    ref_sr: int,
    cand_l: Sequence[int],
    cand_r: Sequence[int],
    cand_sr: int,
    f0_tenths: int = 1468,
) -> Dict[str, Any]:
    """Phase- & SR-invariant 3-window [L01] + [S27] I^2+Q^2 harmonic + [S73]/[S47] Null Corridor scorer."""
    on_r = _find_voice_onset(ref_l, ref_r)
    on_c = _find_voice_onset(cand_l, cand_r)

    def slice_win(buf_l: Sequence[int], buf_r: Sequence[int], sr: int, on: int, ms0: int, ms1: int) -> List[int]:
        i0 = min(len(buf_l), on + (sr * ms0) // 1000)
        i1 = min(len(buf_l), on + (sr * ms1) // 1000)
        if i1 - i0 < 64:
            i1 = min(len(buf_l), i0 + 64)
        return measure_acoustic_telemetry_int24(buf_l[:i1], buf_r[:i1], sr, i0)["bands4Bps"]

    ref_full4 = slice_win(ref_l, ref_r, ref_sr, on_r, 0, 600)
    cnd_full4 = slice_win(cand_l, cand_r, cand_sr, on_c, 0, 600)
    ref_w_contact = slice_win(ref_l, ref_r, ref_sr, on_r, 0, 8)
    cnd_w_contact = slice_win(cand_l, cand_r, cand_sr, on_c, 0, 8)
    ref_w_attack = slice_win(ref_l, ref_r, ref_sr, on_r, 8, 68)
    cnd_w_attack = slice_win(cand_l, cand_r, cand_sr, on_c, 8, 68)
    ref_w_sustain = slice_win(ref_l, ref_r, ref_sr, on_r, 68, 520)
    cnd_w_sustain = slice_win(cand_l, cand_r, cand_sr, on_c, 68, 520)

    s_full = score_4band_null_sim_bps(ref_full4, cnd_full4)
    s_contact = score_4band_null_sim_bps(ref_w_contact, cnd_w_contact)
    s_attack = score_4band_null_sim_bps(ref_w_attack, cnd_w_attack)
    s_sustain = score_4band_null_sim_bps(ref_w_sustain, cnd_w_sustain)

    win3_err_bps = (
        s_contact["l1HalfBps"] * 1005
        + s_attack["l1HalfBps"] * 2426
        + s_sustain["l1HalfBps"] * 6569
    ) // 10000

    ref_harm16 = _quad_harmonic_profile_bps(ref_l, ref_r, ref_sr, on_r, f0_tenths, 16)
    cnd_harm16 = _quad_harmonic_profile_bps(cand_l, cand_r, cand_sr, on_c, f0_tenths, 16)
    quad_harm_err_bps = sum(abs(ref_harm16[h] - cnd_harm16[h]) for h in range(16)) >> 1

    dyn_r = _window_dynamics_int24(ref_l, ref_r, ref_sr, on_r)
    dyn_c = _window_dynamics_int24(cand_l, cand_r, cand_sr, on_c)
    crest_err_bps = min(10000, abs(dyn_r["crestPermil"] - dyn_c["crestPermil"]))
    asym_err_bps = abs(dyn_r["asymBps"] - dyn_c["asymBps"])
    hold_err_bps = min(10000, abs(dyn_r["sustainHoldBps"] - dyn_c["sustainHoldBps"]) >> 1)

    # [L01] [5858, 2426, 1005, 711] composite phase-invariant null distance (0 bps == identical corridor)
    composite_null_bps = (
        win3_err_bps * 5858
        + quad_harm_err_bps * 2426
        + crest_err_bps * 1005
        + (asym_err_bps + hold_err_bps) * 711
    ) // 10000

    return {
        "compositeNullBps": composite_null_bps,
        "corridorBand": s_full["corridorBand"],
        "fullSimBps": s_full["simBps"],
        "fullL1HalfBps": s_full["l1HalfBps"],
        "win3ErrBps": win3_err_bps,
        "quadHarmErrBps": quad_harm_err_bps,
        "crestErrPermil": crest_err_bps,
        "asymErrBps": asym_err_bps,
        "holdErrBps": hold_err_bps,
        "windows": {
            "contact_0_8ms": {"refBps4": ref_w_contact, "candBps4": cnd_w_contact, "errBps": s_contact["l1HalfBps"]},
            "attack_8_68ms": {"refBps4": ref_w_attack, "candBps4": cnd_w_attack, "errBps": s_attack["l1HalfBps"]},
            "sustain_68_520ms": {"refBps4": ref_w_sustain, "candBps4": cnd_w_sustain, "errBps": s_sustain["l1HalfBps"]},
        },
        "harmonics16Bps": {"ref": ref_harm16, "cand": cnd_harm16},
        "dynamics": {"ref": dyn_r, "cand": dyn_c},
    }


# ============================================================================
# SECTION 5: OFFLINE DETERMINISTIC SELF-TEST SUITE (--self-test)
# ============================================================================

def run_self_test() -> int:
    sr = 48000

    # 1. 0-LSB Galois + 1-Bit Parity Carry Round-Trip & Stereo Haas Anti-Comb Check
    ext_l = [0, 101, -3719, 4200000, -4200001]
    ext_r = [0, 100, -3718, 4199999, -4200000]
    un = untap_galois_stereo_lossless(ext_l, ext_r, Q10_ONE)
    rec_l, rec_r = retap_galois_stereo_lossless(un["railA"], un["regBSqrt2"], un["parityD0"])
    if rec_l != ext_l or rec_r != ext_r or un["oddParityCount"] == 0:
        print("[REVERSE PEEL SELF-TEST FAIL] 1-bit parity Galois untap drifted", file=sys.stderr)
        return 1

    # Stereo 7500 Hz wave with 3-sample Haas offset (180 deg out of phase in (L+R)/2 mono sum!)
    w7500, x0_7500 = tune_rotor_q24(7500, sr)
    rx, ry = x0_7500, 0
    haas_s: List[int] = []
    for _ in range(4096):
        rx, ry = step_rotor_fwd(rx, ry, w7500)
        haas_s.append(ry >> 3)
    haas_l = haas_s[3:]
    haas_r = haas_s[:-3]
    haas_telem = measure_acoustic_telemetry_int24(haas_l, haas_r, sr, 0)
    if haas_telem["bands4Bps"][3] < 6500:
        print(f"[REVERSE PEEL SELF-TEST FAIL] Stereo SVF lost 7500 Hz air: {haas_telem['bands4Bps']}", file=sys.stderr)
        return 1

    # 2. T -> 0 Reverse Peel on Synthetic Plucked String (824 tenths = 82 Hz, pluckNode=5, 0-LSB conservation)
    n_str = 16000
    str_wave = [0] * n_str
    env_sus = build_decay_curve_q20(n_str, 0, 28000)
    env_atk = build_decay_curve_q20(n_str, 0, 1800)
    for h in range(1, 13):
        comb = abs(sin256_q10((128 * h) // 5))
        if comb == 0:
            continue
        wh, x0h = tune_rotor_q24(824 * h, sr * 10)
        hx, hy = x0h, 0
        e_curve = env_sus if h <= 4 else env_atk
        gain = (2600000 * comb) // (1024 * h)
        for i in range(n_str):
            hx, hy = step_rotor_fwd(hx, hy, wh)
            term = trunc_div(trunc_div(hy * gain, Q24_ONE) * e_curve[i], Q20_ONE)
            str_wave[i] += term
    wk = 17
    for i in range(144):
        wk = (985 * wk + 408) % 2378
        str_wave[i] += ((wk - 1189) * (144 - i) * 14) // 144

    res_str = peel_wav_reverse_int24(str_wave, str_wave, sr)
    sp_str = res_str["solvedOrbitalWaveSpec"]
    if (
        res_str["conservationErrLsb"] != 0
        or sp_str["seedTopology"] != 0
        or abs(sp_str["freqTenths"] - 824) > 12
        or sp_str["pluckNode"] != 5
        or sp_str["sustainTau"] <= sp_str["attackTau"] * 3
        or res_str["peelSharesBps"]["unmodeledResidualBps"] > 1500
    ):
        print(f"[REVERSE PEEL SELF-TEST FAIL] String peel mismatch: {sp_str} shares={res_str['peelSharesBps']}", file=sys.stderr)
        return 1

    # 3. Clean B20 Bronze Plate vs. Aliased/Snare-Body/Beating Plate Anomaly Detection
    n_plt = 16000
    clean_plt = [0] * n_plt
    plt_modes = [
        (1850, 18000, 350000),
        (2984, 15000, 850000),
        (5764, 9500, 1300000),
        (7937, 8000, 1400000),
        (9495, 6500, 1200000),
    ]
    for hz_m, tau_m, g_m in plt_modes:
        wm, x0m = tune_rotor_q24(hz_m, sr)
        mx, my = x0m, 0
        ec = build_decay_curve_q20(n_plt, 0, tau_m)
        for i in range(n_plt):
            mx, my = step_rotor_fwd(mx, my, wm)
            clean_plt[i] += trunc_div(trunc_div(my * g_m, Q24_ONE) * ec[i], Q20_ONE)
    xr = 2463534242
    prev_q = 0
    prev2_q = 0
    ec_can = build_decay_curve_q20(n_plt, 0, 7200)
    for i in range(n_plt):
        xr ^= (xr << 13) & 4294967295
        xr ^= xr >> 17
        xr ^= (xr << 5) & 4294967295
        q = ((xr & 2047) - 1024) * 550
        hp2 = q - 2 * prev_q + prev2_q
        prev2_q = prev_q
        prev_q = q
        clean_plt[i] += trunc_div(hp2 * ec_can[i], Q20_ONE)

    res_plt = peel_wav_reverse_int24(clean_plt, clean_plt, sr)
    ag_clean = res_plt["anomalyGates"]
    if (
        res_plt["conservationErrLsb"] != 0
        or res_plt["solvedOrbitalWaveSpec"]["seedTopology"] != 2
        or ag_clean["subFoldoverWarn"] != 0
        or ag_clean["snareBodyWarn"] != 0
        or ag_clean["beatPumpWarn"] != 0
    ):
        print(
            f"[REVERSE PEEL SELF-TEST FAIL] Clean plate audit failed: {ag_clean} bands={res_plt['telemetry']['bands4Bps']} shares={res_plt['peelSharesBps']}",
            file=sys.stderr,
        )
        return 1

    # Verify invert_bronze_f0_tenths unit recovery (14714 tenths -> 3840 tenths)
    if abs(invert_bronze_f0_tenths([14714]) - 3840) > 2:
        print("[REVERSE PEEL SELF-TEST FAIL] Bronze f0 unit inversion drifted", file=sys.stderr)
        return 1

    # Inject folded 140 Hz bass + 580 Hz snare body + 6 Hz amplitude pumping
    bad_plt = [0] * n_plt
    w140, x140 = tune_rotor_q24(140, sr)
    w580, x580 = tune_rotor_q24(580, sr)
    w6, x6 = tune_rotor_q24(6, sr)
    bx, by = x140, 0
    sx, sy = x580, 0
    lx, ly = x6, 0
    for i in range(n_plt):
        bx, by = step_rotor_fwd(bx, by, w140)
        sx, sy = step_rotor_fwd(sx, sy, w580)
        lx, ly = step_rotor_fwd(lx, ly, w6)
        pump_q10 = 512 + ((abs(ly) * 512) >> 24)
        raw_bad = clean_plt[i] + ((by * 1200000) >> 24) + ((sy * 1100000) >> 24)
        bad_plt[i] = (raw_bad * pump_q10) >> 10

    res_bad = peel_wav_reverse_int24(bad_plt, bad_plt, sr, forced_topo=2)
    ag_bad = res_bad["anomalyGates"]
    if ag_bad["subFoldoverWarn"] != 1 or ag_bad["snareBodyWarn"] != 1 or ag_bad["beatPumpWarn"] != 1:
        print(f"[REVERSE PEEL SELF-TEST FAIL] Anomaly detector missed folded/snare/pumping plate: {ag_bad}", file=sys.stderr)
        return 1

    # 4. Verify Pass 4 closed-loop Node execution works end-to-end
    cl = run_closed_loop_node_fit(sp_str, 4096, 512, res_str["telemetry"])
    if cl.get("available") != 1 or cl.get("rewindDeltaLsb") != 0:
        print(f"[REVERSE PEEL SELF-TEST FAIL] Closed-loop Node bridge failed: {cl}", file=sys.stderr)
        return 1

    # 5. Verify 3-Tier Lyapunov Null-to-#@(0, 0) Cascade: overshoot rejection + odd-length stereo 0-LSB inverse
    n_odd = 513
    w_t, x0_t = tune_rotor_q24(8800, sr * 10)
    null_src = synth_null_rotor_wave_int24(n_odd, 0, w_t, x0_t, 0, 1400)
    for i in range(n_odd):
        null_src[i] += ((i * 73) % 29) - 14
    pkt_guard = peel_rail_to_datum_zero(
        null_src,
        [
            {"wQ24": w_t, "xInit": (x0_t * 96) // 100, "yInit": 0, "tauTicks": 1400, "onset": 0},
            {"wQ24": w_t, "xInit": x0_t * 6, "yInit": 0, "tauTicks": 1400, "onset": 0},
        ],
    )
    rec_guard = rebuild_rail_from_datum_zero(pkt_guard)
    if (
        pkt_guard["datumMaxAbs"] != 0
        or len(pkt_guard["modes"]) != 1
        or pkt_guard["rejectedCandidates"] != 1
        or rec_guard != null_src
    ):
        print(f"[REVERSE PEEL SELF-TEST FAIL] Lyapunov null guard drifted: modes={len(pkt_guard['modes'])} rej={pkt_guard['rejectedCandidates']}", file=sys.stderr)
        return 1

    odd_l = [str_wave[i] + ((i * 19) % 7) - 3 for i in range(n_odd)]
    odd_r = [str_wave[i] - ((i * 11) % 5) + 2 for i in range(n_odd)]
    odd_rep = peel_wav_reverse_int24(odd_l, odd_r, sr)
    nc_rep = run_null_cascade_stereo_int24(odd_l, odd_r, sr, odd_rep, max_cycles=12)
    t3_null = nc_rep["tier3FullDatumNull"]
    if (
        t3_null["datumMaxAbsRailA"] != 0
        or t3_null["datumMaxAbsRailB"] != 0
        or t3_null["maxStereoNullErrorLsb"] != 0
    ):
        print(f"[REVERSE PEEL SELF-TEST FAIL] Stereo odd-length 0-LSB null failed: {t3_null}", file=sys.stderr)
        return 1

    # 6. Verify Phase-Invariant 3-Window Quadrature Null & [S64] Adaptive-Stride Annihilator
    n_qn = 8192
    w_d4, x0_d4 = tune_rotor_q24(2937, sr * 10)
    w_d5, x0_d5 = tune_rotor_q24(5874, sr * 10)
    qn_ref = [0] * n_qn
    qn_shift = [0] * n_qn
    rx1, ry1 = x0_d4, 0
    rx2, ry2 = x0_d5, 0
    # Shift twin by 37 samples (~770 us phase offset: naive sample subtraction fails completely!)
    s_rx1, s_ry1 = x0_d4, 0
    for _ in range(37):
        s_rx1, s_ry1 = step_rotor_fwd(s_rx1, s_ry1, w_d4)
    env_q = Q20_ONE
    for i in range(n_qn):
        rx1, ry1 = step_rotor_fwd(rx1, ry1, w_d4)
        rx2, ry2 = step_rotor_fwd(rx2, ry2, w_d5)
        s_rx1, s_ry1 = step_rotor_fwd(s_rx1, s_ry1, w_d4)
        qn_ref[i] = trunc_div(((ry1 >> 2) + (ry2 >> 3)) * env_q, Q20_ONE)
        qn_shift[i] = trunc_div(((s_ry1 >> 2) + (ry2 >> 3)) * env_q, Q20_ONE)
        env_q = step_decay_q20(env_q, 9600)
    qn_res = eval_phase_invariant_quad_null_int24(qn_ref, qn_ref, sr, qn_shift, qn_shift, sr, 2937)
    ann_d4 = estimate_damped_rotor_annihilator_s64(
        [trunc_div((synth_null_rotor_wave_int24(1024, 0, w_d4, x0_d4, 0, 12000)[k]), 1) for k in range(1024)],
        0,
    )
    if (
        qn_res["quadHarmErrBps"] > 150
        or qn_res["corridorBand"] != 0
        or abs(ann_d4["wQ24"] - w_d4) * 50 > w_d4
    ):
        print(f"[REVERSE PEEL SELF-TEST FAIL] Phase-invariant quad null / S64 annihilator failed: {qn_res['quadHarmErrBps']} ann={ann_d4} exp={w_d4}", file=sys.stderr)
        return 1

    print(
        "[REVERSE PEEL SELF-TEST PASS] 0-LSB 4-layer conservation, stereo SVF anti-comb, "
        "string node-5 lock, bronze foldover/snare-body/beat-ripple anomaly gates, "
        "3-tier Lyapunov #@(0,0) null cascade, 3-window quadrature null & S64 annihilator verified."
    )
    return 0


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Tail-to-head (T -> 0) reverse-DQF WAV peeler & orbital voice fitter.")
    parser.add_argument("wav_path", nargs="?", default="", help="Input 16/24/32-bit RIFF .wav path")
    parser.add_argument("--topo", type=int, default=-1, help="Optional forced seedTopology (0:String, 1:Membrane, 2:Plate, 3:Glottis)")
    parser.add_argument("--null-cascade", action="store_true", help="Run 3-Tier Lyapunov Null-to-#@(0,0) Cascade & verify 0-LSB stereo inverse")
    parser.add_argument("--quad-null", type=str, default="", help="Optional candidate .wav path to score via Phase-Invariant 3-Window Quadrature Null")
    parser.add_argument("--export-stems-dir", type=str, default="", help="Optional folder to write 01_sustain..07_tier1_null_residual .wav stems")
    parser.add_argument("--no-closed-loop", action="store_true", help="Skip headless Node dqf.orbital_wave_transducer render check")
    parser.add_argument("--json-out", type=str, default="", help="Optional output path for JSON extraction report")
    parser.add_argument("--self-test", action="store_true", help="Run offline deterministic self-test suite")
    args = parser.parse_args(list(argv) if argv is not None else None)

    if args.self_test or not args.wav_path:
        return run_self_test()

    w_fp = pathlib.Path(args.wav_path).resolve()
    sr, pcm_l, pcm_r = read_wav_stereo_int24(w_fp, max_seconds=4)
    report = peel_wav_reverse_int24(pcm_l, pcm_r, sr, forced_topo=args.topo)
    stems = report.pop("_stemsInt24")

    null_stems_t1 = None
    null_stems_res = None
    if args.null_cascade:
        nc = run_null_cascade_stereo_int24(pcm_l, pcm_r, sr, report)
        null_stems_t1 = nc.pop("_tier1Stereo", None)
        null_stems_res = nc.pop("_tier1ResStereo", None)
        report["nullCascadeAudit"] = nc

    if args.quad_null:
        cand_fp = pathlib.Path(args.quad_null).resolve()
        cand_sr, cand_l, cand_r = read_wav_stereo_int24(cand_fp, max_seconds=4)
        f0_est = int(report["solvedOrbitalWaveSpec"].get("freqTenths", 1468))
        report["phaseInvariantQuadNull"] = eval_phase_invariant_quad_null_int24(
            pcm_l, pcm_r, sr, cand_l, cand_r, cand_sr, f0_est
        )

    closed_loop: Dict[str, Any] = {"available": 0, "reason": "skipped (--no-closed-loop)"}
    if not args.no_closed_loop:
        width_est = clamp_int((report["telemetry"]["stereoWidthBps"] * Q10_ONE) // 5000, 0, Q10_ONE)
        closed_loop = run_closed_loop_node_fit(
            report["solvedOrbitalWaveSpec"], report["frameCount"], width_est, report["telemetry"]
        )

    fit_l = closed_loop.pop("_pcmL", None)
    fit_r = closed_loop.pop("_pcmR", None)
    report["closedLoopNodeAudit"] = closed_loop
    report["generatedAt"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    if args.export_stems_dir:
        s_dir = pathlib.Path(args.export_stems_dir)
        write_wav_stereo_int24(s_dir / "01_sustain_peel.wav", stems["sustain"], stems["sustain"], sr)
        write_wav_stereo_int24(s_dir / "02_attack_canopy_peel.wav", stems["attack"], stems["attack"], sr)
        write_wav_stereo_int24(s_dir / "03_contact_transient.wav", stems["contact"], stems["contact"], sr)
        write_wav_stereo_int24(s_dir / "04_unmodeled_residual.wav", stems["residual"], stems["residual"], sr)
        if fit_l and fit_r:
            write_wav_stereo_int24(s_dir / "05_closed_loop_dqf_fit.wav", fit_l, fit_r, sr)
        if null_stems_t1 and null_stems_res:
            write_wav_stereo_int24(s_dir / "06_tier1_generative_only.wav", null_stems_t1[0], null_stems_t1[1], sr)
            write_wav_stereo_int24(s_dir / "07_tier1_null_residual.wav", null_stems_res[0], null_stems_res[1], sr)

    serialized = json.dumps(report, indent=2)
    validate_harvest.assert_pure_int_tree(report, "root", [])
    if args.json_out:
        out_fp = pathlib.Path(args.json_out)
        out_fp.parent.mkdir(parents=True, exist_ok=True)
        out_fp.write_text(serialized + "\n", encoding="utf-8")
    print(serialized)
    return 0


if __name__ == "__main__":
    sys.exit(main())
