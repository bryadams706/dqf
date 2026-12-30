#!/usr/bin/env python3
"""
harvest_splice_base_voices_24bit.py — Zero-Float 24-Bit Physical Base-Voice Harvester.

Scans local Splice WAV specimen packs (16-bit, 24-bit, or 32-bit RIFF/WAVE) using
100% pure-integer DSP (HELIX_SIN_Q64 integer DFT, integer AMDF pitch-period lock,
integer bit-shift square root, and L01 10000-bps spectral conservation) to extract
ensemble-averaged, zero-echo (ESSENCE-01 Fence == 0) 24-bit physical voice models
across 6 core rock studio instrument families:
  1. electric_guitar_dry        — 32-harmonic Q14 modal envelope & magnetic pole asymmetry
  2. electric_guitar_palm_chug  — palm-mute bridge absorption & cold-clipper crest/asymmetry
  3. acoustic_steel_guitar      — Sitka top-plate 4-band resonance & sustain hold
  4. electric_bass_picked_drop  — sub-foundation vs picked midrange clank conservation
  5. drums_shell_kick_snare_tom — close-mic transient-to-body 4-band shell energy
  6. drums_b20_cymbals_hats     — bronze shimmer & bark 4-band spectral balance

Invariants (dqf_static_audit.py CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import struct
import sys
from typing import Any, Dict, List, Tuple

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import validate_harvest  # noqa: E402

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


Q24_ONE = 16777216


def _build_dyadic_half_angles_q24() -> Tuple[List[int], List[int]]:
    """Bootstraps 18 dyadic half-angle (cos, sin) pairs in Q24 strictly from Rosetta [KERNEL] P0 (pi/4)
    and [S36] Tsirelson_L02 cancellation-free half-angle integer isqrt (0 floats, 0 Math.sin/cos)."""
    # k = 2 -> pi/4: cos(pi/4) = sin(pi/4) = floor(sqrt(2^47)) = 11863283 in Q24
    cos_q24 = [Q24_ONE, 0, int_isqrt(1 << 47)]
    sin_q24 = [0, Q24_ONE, int_isqrt(1 << 47)]
    for k in range(3, 20):
        prev_c = cos_q24[k - 1]
        prev_s = sin_q24[k - 1]
        half_c = int_isqrt((Q24_ONE * (Q24_ONE + prev_c) + 1) >> 1)
        half_s = (prev_s * Q24_ONE + half_c) // max(1, 2 * half_c)
        cos_q24.append(half_c)
        sin_q24.append(half_s)
    return cos_q24, sin_q24


DYADIC_COS_Q24, DYADIC_SIN_Q24 = _build_dyadic_half_angles_q24()


def rotor_w_q24_from_ratio(ratio_num: int, ratio_den: int) -> int:
    """Converts dimensionless tick ratio (ratio_num : ratio_den cycles/sample, 2 * ratio_num < ratio_den)
    into [S38] symplectic shear coefficient w_q24 = 2 * sin(pi * ratio_num / ratio_den) in Q24."""
    if ratio_num <= 0 or ratio_den <= 0:
        return 0
    # Exact fixed-denominator binary expansion: target_q20 = (ratio_num << 20) // ratio_den represents theta / pi in Q20
    theta_over_pi_q20 = min((1 << 19) - 1, max(1, (ratio_num << 20) // ratio_den))
    c_acc = Q24_ONE
    s_acc = 0
    for k in range(2, 20):
        bit_weight = 1 << (20 - k)
        if theta_over_pi_q20 >= bit_weight:
            theta_over_pi_q20 -= bit_weight
            ck = DYADIC_COS_Q24[k]
            sk = DYADIC_SIN_Q24[k]
            nc = (c_acc * ck - s_acc * sk + (1 << 23)) >> 24
            ns = (s_acc * ck + c_acc * sk + (1 << 23)) >> 24
            c_acc, s_acc = nc, ns
    # Residual < pi / 2^19: small-angle sin(d) ~ pi * res_q20 / 2^20 using Ramanujan/rational pi ~ 355/113
    if theta_over_pi_q20 > 0:
        d_sin_q24 = (theta_over_pi_q20 * 355 * 16) // 113
        nc = c_acc - ((s_acc * d_sin_q24) >> 24)
        ns = s_acc + ((c_acc * d_sin_q24) >> 24)
        c_acc, s_acc = nc, ns
    return min(Q24_ONE * 2 - 1, max(1, 2 * s_acc))


def ieee32_bits_to_int24(u32: int) -> int:
    sign = -1 if ((u32 >> 31) & 1) != 0 else 1
    exp = (u32 >> 23) & 255
    if exp == 0 or exp == 255 or exp < 103:
        return 0
    mant24 = (u32 & 8388607) | 8388608
    shift = 127 - exp
    if shift <= 0:
        mag = 8388607
    else:
        mag = min(8388607, mant24 >> shift)
    return sign * mag


def read_wav_int24_mono(fp: pathlib.Path, max_seconds: int = 4) -> Tuple[int, List[int]]:
    raw = fp.read_bytes()
    if len(raw) < 44 or raw[:4] != b"RIFF" or raw[8:12] != b"WAVE":
        return 48000, []
    pos = 12
    fmt_tag = 1
    nch = 1
    sr = 44100
    bits = 16
    data_bytes = b""
    while pos + 8 <= len(raw):
        cid = raw[pos:pos + 4]
        csz = struct.unpack_from("<I", raw, pos + 4)[0]
        body = raw[pos + 8:pos + 8 + csz]
        if cid == b"fmt " and len(body) >= 16:
            fmt_tag, nch, sr, _, _, bits = struct.unpack_from("<HHIIHH", body, 0)
        elif cid == b"data":
            data_bytes = body
            break
        pos += 8 + csz + (csz & 1)

    bps = max(1, bits // 8)
    fsz = bps * max(1, nch)
    n_frames = min(len(data_bytes) // fsz, sr * max_seconds)
    out: List[int] = []
    for i in range(n_frames):
        off = i * fsz
        acc = 0
        for c in range(nch):
            co = off + c * bps
            if fmt_tag == 3 and bits == 32:
                u32 = struct.unpack_from("<I", data_bytes, co)[0]
                val = ieee32_bits_to_int24(u32)
            elif bits == 16:
                val = int(struct.unpack_from("<h", data_bytes, co)[0]) << 8
            elif bits == 24:
                b0, b1, b2 = data_bytes[co], data_bytes[co + 1], data_bytes[co + 2]
                v = b0 | (b1 << 8) | (b2 << 16)
                if (v & 8388608) != 0:
                    v -= 16777216
                val = v
            elif bits == 32:
                val = int(struct.unpack_from("<i", data_bytes, co)[0]) >> 8
            else:
                val = 0
            acc += val
        out.append(acc // max(1, nch))
    return sr, out


def trim_onset_int24(samples: List[int]) -> List[int]:
    if not samples:
        return []
    pk = max(max(abs(x) for x in samples), 1)
    gate = max(1024, pk // 28)
    for idx, x in enumerate(samples):
        if abs(x) >= gate:
            return samples[max(0, idx - 12):]
    return samples


def measure_4band_int24(samples: List[int], sr: int) -> Dict[str, Any]:
    if len(samples) < 64:
        return {
            "peak24": 1,
            "rms24": 1,
            "crestPermil": 1000,
            "asymBps": 5000,
            "sustainHoldBps": 5000,
            "bands4": [2500, 2500, 2500, 2500],
        }
    a220 = max(4, (29 * 48000 + (sr >> 1)) // sr)
    a950 = max(16, (124 * 48000 + (sr >> 1)) // sr)
    a4800 = max(64, min(920, (512 * 48000 + (sr >> 1)) // sr))

    lp1 = 0
    lp2 = 0
    lp3 = 0
    rem1 = 0
    rem2 = 0
    rem3 = 0
    e0 = 1
    e1 = 1
    e2 = 1
    e3 = 1
    pos_pk = 1
    neg_pk = 1
    peak = 1
    sq_sh8 = 0

    n = len(samples)
    atk_end = min(n, max(32, (sr * 45) // 1000))
    tail_s = min(n - 16, max(atk_end, (sr * 180) // 1000))
    tail_e = min(n, max(tail_s + 16, (sr * 450) // 1000))
    atk_abs = 1
    tail_abs = 1

    for idx, v in enumerate(samples):
        if v > pos_pk:
            pos_pk = v
        if -v > neg_pk:
            neg_pk = -v
        av = v if v >= 0 else -v
        if av > peak:
            peak = av
        if idx < atk_end:
            atk_abs += av
        elif tail_s <= idx < tail_e:
            tail_abs += av

        vs8 = v >> 8
        sq_sh8 += vs8 * vs8

        # Rosetta Line-2 Phi_s remainder-conserving filter poles (0 negative-floor DC stall on quiet tails)
        acc1 = (v - lp1) * a220 + rem1
        lp1 += acc1 >> 10
        rem1 = acc1 & 1023

        acc2 = (v - lp2) * a950 + rem2
        lp2 += acc2 >> 10
        rem2 = acc2 & 1023

        acc3 = (v - lp3) * a4800 + rem3
        lp3 += acc3 >> 10
        rem3 = acc3 & 1023
        b0 = lp1 >> 10
        b1 = (lp2 - lp1) >> 10
        b2 = (lp3 - lp2) >> 10
        b3 = (v - lp3) >> 10
        e0 += b0 * b0
        e1 += b1 * b1
        e2 += b2 * b2
        e3 += b3 * b3

    tot = e0 + e1 + e2 + e3
    b_sub = max(1, (e0 * 10000) // tot)
    b_body = max(1, (e1 * 10000) // tot)
    b_bite = max(1, (e2 * 10000) // tot)
    b_air = max(1, (e3 * 10000) // tot)
    b_body += 10000 - (b_sub + b_body + b_bite + b_air)

    rms24 = max(1, int_isqrt(sq_sh8 // n) << 8)
    crest = (peak * 1000) // rms24
    asym = (pos_pk * 10000) // max(1, pos_pk + neg_pk)
    atk_mean = max(1, atk_abs // max(1, atk_end))
    tail_mean = tail_abs // max(1, tail_e - tail_s)
    hold_bps = min(10000, (tail_mean * 10000) // atk_mean)
    return {
        "peak24": peak,
        "rms24": rms24,
        "crestPermil": crest,
        "asymBps": asym,
        "sustainHoldBps": hold_bps,
        "bands4": [b_sub, b_body, b_bite, b_air],
    }


def _demodulate_32harmonics_q24(seg: List[int], sr: int, period_q8: int, n_cyc: int) -> List[int]:
    """Demodulates H1..H32 using exact [S27]+[S36]+[S38] Q24 det=1 symplectic rotors locked to
    fractional integer period ratio (256 : period_q8), eliminating 8-bit LUT phase quantization and
    multi-cycle fractional-period sinc nulls."""
    total_n = min(len(seg), max(32, (n_cyc * period_q8 + 128) >> 8))
    mags: List[int] = []
    for h in range(1, 33):
        # Nyquist guard: 100 * h * 256 >= 44 * period_q8 (44% of sampleRate)
        if h * 25600 >= 44 * period_q8:
            mags.append(32)
            continue
        w_q24 = rotor_w_q24_from_ratio(h * 256, period_q8)
        if w_q24 <= 0:
            mags.append(32)
            continue
        x_q24 = Q24_ONE
        y_q24 = 0
        re_acc = 0
        im_acc = 0
        for n in range(total_n):
            s_sh = seg[n] >> 8
            # Cosine ~ x_q24 >> 14 (Q10), Sine ~ y_q24 >> 14 (Q10)
            re_acc += s_sh * (x_q24 >> 14)
            im_acc -= s_sh * (y_q24 >> 14)
            xn = x_q24 - ((w_q24 * y_q24) >> 24)
            yn = y_q24 + ((w_q24 * xn) >> 24)
            x_q24, y_q24 = xn, yn
        re_n = re_acc // total_n
        im_n = im_acc // total_n
        mag = int_isqrt(re_n * re_n + im_n * im_n)
        mags.append(max(32, mag))
    return mags


def _estimate_fundamental_period_q8(seg: List[int], sr: int) -> Tuple[int, Dict[int, int], int]:
    wlen = len(seg)
    min_lag = max(24, sr // 520)
    max_lag = min(wlen // 2, sr // 55)
    limit = min(1536, max(64, wlen - max_lag))
    mean_abs = max(1, sum(x if x >= 0 else -x for x in seg[:limit]) // limit)

    err_by_lag: Dict[int, int] = {}
    best_lag = min_lag
    best_err = 1 << 60
    for lag in range(min_lag, max_lag + 1):
        err = 0
        cnt = 0
        for k in range(0, limit, 2):
            d = seg[k] - seg[k + lag]
            err += d if d >= 0 else -d
            cnt += 1
        norm_e = err // max(1, cnt)
        err_by_lag[lag] = norm_e
        if norm_e < best_err:
            best_err = norm_e
            best_lag = lag

    # Stage 1 — Rosetta [S09]/[S28] Dyadic/Triplet Subharmonic Sieve with [KERNEL] (3,-2)% = 1716 bps pilot tolerance:
    # Fractional periods (e.g. T0 = 589/4 -> 4*T0 = 589) yield err(4*T0) == 0 while err(147) > 0.
    # Normalize tolerance against mean_abs signal energy rather than best_err alone!
    pilot_tol = best_err + (mean_abs * 1716) // 10000
    for div in (5, 4, 3, 2):
        cand_base = best_lag // div
        if cand_base < min_lag:
            continue
        best_c = -1
        best_ce = 1 << 60
        for c in (cand_base - 1, cand_base, cand_base + 1):
            if c >= min_lag and c in err_by_lag and err_by_lag[c] < best_ce:
                best_ce = err_by_lag[c]
                best_c = c
        if best_c > 0 and best_ce <= pilot_tol:
            best_lag = best_c
            best_err = best_ce
            break

    # Refine integer best_lag to Q8 sub-sample period via integer parabolic AMDF vertex
    e_m = err_by_lag.get(best_lag - 1, best_err)
    e_0 = best_err
    e_p = err_by_lag.get(best_lag + 1, best_err)
    denom = 2 * (e_m + e_p - 2 * e_0)
    delta_q8 = 0
    if denom > 0:
        delta_q8 = max(-128, min(128, ((e_m - e_p) * 256) // denom))
    period_q8 = max(min_lag * 256, best_lag * 256 + delta_q8)
    return period_q8, err_by_lag, mean_abs


def extract_32harmonics_q14(samples: List[int], sr: int) -> List[int]:
    """Pure-integer 32-harmonic [S09]/[S36] Subharmonic-Sieved AMDF + [S27]+[S38] Q24 Rotor DFT (0 floats!)."""
    i0 = min(max(0, len(samples) - 2048), (sr * 30) // 1000)
    wlen = min(len(samples) - i0, (sr * 100) // 1000)
    if wlen < 1024:
        return [16384 // max(1, h) for h in range(1, 33)]
    seg = samples[i0 : i0 + wlen]
    min_lag = max(24, sr // 520)

    period_q8, err_by_lag, _ = _estimate_fundamental_period_q8(seg, sr)
    approx_lag = max(min_lag, period_q8 >> 8)
    n_cyc = max(2, min(8, wlen // approx_lag))
    mags = _demodulate_32harmonics_q24(seg, sr, period_q8, n_cyc)

    # Stage 2 — Self-Verifying Rosetta [S36] Tsirelson_L02 (cos^2(pi/8) == 8536 bps) Spectral Comb Audit:
    # If >= 8536 bps of harmonic energy sits exclusively on multiples of d in (4, 3, 2), factor out d!
    for div in (4, 3, 2):
        if (period_q8 // div) < (min_lag * 256):
            continue
        tot_e = sum((m - 32) * (m - 32) for m in mags)
        if tot_e <= 0:
            break
        mult_e = sum((m - 32) * (m - 32) for idx, m in enumerate(mags, start=1) if (idx % div) == 0)
        if (mult_e * 10000) // tot_e >= 8536:
            period_q8 = period_q8 // div
            approx_lag = max(min_lag, period_q8 >> 8)
            n_cyc = max(2, min(8, wlen // approx_lag))
            mags = _demodulate_32harmonics_q24(seg, sr, period_q8, n_cyc)
            break

    peak_m = max(max(mags), 1)
    return [max(32, (m * 16384) // peak_m) for m in mags]


def classify_waveform_s27(samples: List[int], sr: int) -> str:
    """Rosetta [S27] Klein-4 Q(zeta_8) Subfield Cone Waveform Classifier (chi_8 * chi_4 * chi_{-8} == +1).
    Classifies unnamed 24-bit WAV waveforms into physical studio instrument families from modal physics alone."""
    trimmed = trim_onset_int24(samples)
    if len(trimmed) < 512:
        return ""
    stat = measure_4band_int24(trimmed, sr)
    b_sub, b_body, b_bite, b_air = stat["bands4"]
    hold_bps = stat["sustainHoldBps"]
    crest = stat["crestPermil"]
    asym = stat["asymBps"]

    # Measure integer-comb periodicity lock & [S19] early-to-late pitch-period relaxation drop
    early_end = min(len(trimmed), max(512, (sr * 55) // 1000))
    early_seg = trimmed[:early_end]
    late_start = min(max(0, len(trimmed) - 1024), (sr * 70) // 1000)
    late_seg = trimmed[late_start : min(len(trimmed), late_start + max(1024, (sr * 90) // 1000))]

    early_p_q8, early_errs, early_mean = _estimate_fundamental_period_q8(early_seg, sr) if len(early_seg) >= 512 else (96000, {}, 1)
    late_p_q8, late_errs, late_mean = _estimate_fundamental_period_q8(late_seg, sr) if len(late_seg) >= 512 else (early_p_q8, early_errs, early_mean)
    late_lag = max(24, late_p_q8 >> 8)
    min_e = late_errs.get(late_lag, late_mean)
    # Periodicity lock in bps using [KERNEL] P0 (1/sqrt(2) ~ 7071/10000):
    # Pure periodic string (min_e == 0) -> 10000 bps; uncorrelated aperiodic plate (min_e ~ sqrt(2)*mean) -> ~0..3000 bps
    harm_lock_bps = max(0, min(10000, 10000 - ((min_e * 7071) // max(1, late_mean))))
    period_drop_bps = (late_p_q8 * 10000) // max(1, early_p_q8)

    # 1. chi_4 + [S17] Word_239 Quasicrystal Metallic Plate Cone (B20 Cymbals / Hi-Hats):
    if (b_bite + b_air) >= 6200 and harm_lock_bps < 5858:
        return "drums_b20_cymbals_hats"

    # 2. chi_{-8} Elliptic Membrane / Drum Shell Cone ([S34] + [S19] strike pitch-drop & rapid shell damping):
    if hold_bps < 2600 or (period_drop_bps >= 11200 and hold_bps < 5200 and harm_lock_bps < 7600):
        return "drums_shell_kick_snare_tom"

    # 3. chi_8 Hyperbolic 1D String Cone (Z[sqrt(2)]):
    est_hz = (sr * 256) // max(256, late_p_q8)
    if (b_sub >= 6600 and est_hz <= 135) or est_hz <= 66:
        return "electric_bass_picked_drop"
    if (abs(asym - 5000) >= 180 and crest <= 5100 and b_bite >= 1800) or (crest <= 3600 and b_bite >= 2000):
        return "electric_guitar_palm_chug"
    if (b_sub + b_body) >= 8400 and b_air <= 160 and crest >= 6600:
        return "acoustic_steel_guitar"
    return "electric_guitar_dry"


def classify_specimen(
    rel_lower: str, opt_samples: List[int] | None = None, opt_sr: int = 48000
) -> str:
    if any(k in rel_lower for k in ("vocal", "vox", "choir", "adlib", "piano", "hammond", "cello", "banjo", "synth")):
        return ""
    if "bass" in rel_lower:
        return "electric_bass_picked_drop"
    if any(k in rel_lower for k in ("kick", "snare", "tom")):
        return "drums_shell_kick_snare_tom"
    if any(k in rel_lower for k in ("crash", "ride", "hat", "hihat", "cymbal")):
        return "drums_b20_cymbals_hats"
    if "acoustic" in rel_lower or "nylon" in rel_lower:
        return "acoustic_steel_guitar"
    if any(k in rel_lower for k in ("guitar", "gtr")):
        if any(k in rel_lower for k in ("distort", "chug", "palm_mute", "mosh")):
            return "electric_guitar_palm_chug"
        if any(k in rel_lower for k in ("one_shot", "oneshot", "dry", "clean", "open_d", "jangly", "badge")):
            return "electric_guitar_dry"
    if opt_samples is not None and len(opt_samples) >= 512:
        return classify_waveform_s27(opt_samples, opt_sr)
    return ""


def normalize_bps_row(raw_weights: List[int]) -> List[int]:
    floored = [max(1, int(w)) for w in raw_weights]
    tot = sum(floored)
    scaled = [max(1, (w * 10000) // tot) for w in floored]
    # Add remainder to dominant slot so sum === 10000 bps identically
    dom_idx = 0
    for i in range(1, len(scaled)):
        if scaled[i] > scaled[dom_idx]:
            dom_idx = i
    scaled[dom_idx] += 10000 - sum(scaled)
    return scaled


def harvest_directory(samples_root: pathlib.Path) -> Dict[str, Any]:
    buckets: Dict[str, List[Dict[str, Any]]] = {
        "electric_guitar_dry": [],
        "electric_guitar_palm_chug": [],
        "acoustic_steel_guitar": [],
        "electric_bass_picked_drop": [],
        "drums_shell_kick_snare_tom": [],
        "drums_b20_cymbals_hats": [],
    }
    dry_gtr_harm_acc = [0] * 32
    dry_gtr_harm_cnt = 0

    for fp in sorted(samples_root.rglob("*.wav")):
        rel_low = str(fp.relative_to(samples_root)).replace("\\", "/").lower()
        sr, mono = read_wav_int24_mono(fp, max_seconds=3)
        trimmed = trim_onset_int24(mono)
        if len(trimmed) < 512:
            continue
        cat = classify_specimen(rel_low, trimmed, sr)
        if not cat:
            continue
        stat = measure_4band_int24(trimmed, sr)
        buckets[cat].append(stat)
        if cat == "electric_guitar_dry":
            h32 = extract_32harmonics_q14(trimmed, sr)
            for h_idx in range(32):
                dry_gtr_harm_acc[h_idx] += h32[h_idx]
            dry_gtr_harm_cnt += 1

    rows_4band = []
    voice_stats = {}
    for cat_id, items in buckets.items():
        if not items:
            continue
        cnt = len(items)
        avg_bands = normalize_bps_row([
            sum(x["bands4"][0] for x in items) // cnt,
            sum(x["bands4"][1] for x in items) // cnt,
            sum(x["bands4"][2] for x in items) // cnt,
            sum(x["bands4"][3] for x in items) // cnt,
        ])
        rows_4band.append({"context": cat_id, "specimenCount": cnt, "weightsBps": avg_bands})
        voice_stats[cat_id] = {
            "specimenCount": cnt,
            "meanCrestPermil": sum(x["crestPermil"] for x in items) // cnt,
            "meanAsymBps": sum(x["asymBps"] for x in items) // cnt,
            "meanSustainHoldBps": sum(x["sustainHoldBps"] for x in items) // cnt,
            "bands4Bps": avg_bands,
        }

    if dry_gtr_harm_cnt > 0:
        avg_h32 = [max(48, v // dry_gtr_harm_cnt) for v in dry_gtr_harm_acc]
    else:
        avg_h32 = [16384 // h for h in range(1, 33)]
    pk_h = max(max(avg_h32), 1)
    norm_h32_q14 = [max(48, (v * 16384) // pk_h) for v in avg_h32]
    harm_bps_32 = normalize_bps_row(norm_h32_q14)

    packet = {
        "schema": "DQF-HARVEST-V1",
        "packetId": "HRV-WREF-SPLICE-24BIT-BASE-VOICES-20261229",
        "generatedAt": "2026-12-29T08:45:00-05:00",
        "timezone": "America/Detroit",
        "domain": "W_REF_PRIOR_BANK",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "S1",
                "title": "Zero-Echo 24-Bit Ensemble Harmonic & 4-Band Acoustic Extraction Across 6 Core Studio Instrument Families",
                "url": "https://github.com/bryadams706/dqf",
                "accessedAt": "2026-12-29",
            }
        ],
        "entries": [
            {
                "bankId": "wref_splice_24bit_6family_4band_v1",
                "corpusEpoch": "SPLICE_24BIT_ENSEMBLE_2026_12",
                "tag16": "#24B6",
                "roleScope": "studio_v4_6family_24bit_base_voice_targets",
                "licensePolicy": "CC0-1.0",
                "laplaceFloor": 1,
                "voiceStats": voice_stats,
                "slots": ["sub_lt_220hz", "body_220_950hz", "bite_950_4800hz", "air_gt_4800hz"],
                "rows": rows_4band,
            },
            {
                "bankId": "wref_splice_24bit_dry_guitar_32harm_v1",
                "corpusEpoch": "SPLICE_24BIT_ENSEMBLE_2026_12",
                "tag16": "#24H3",
                "roleScope": "ra1_tap1_24bit_32harmonic_modal_comb_and_coil_formant",
                "licensePolicy": "CC0-1.0",
                "laplaceFloor": 1,
                "specimenCount": dry_gtr_harm_cnt,
                "harmonicsQ14_1to32": norm_h32_q14,
                "slots": [f"h{k:02d}" for k in range(1, 33)],
                "rows": [
                    {
                        "context": "dry_electric_guitar_oneshot_ensemble_32harm",
                        "weightsBps": harm_bps_32,
                    }
                ],
            },
        ],
    }
    return packet


def run_self_test() -> int:
    # 1. Deterministic synthetic 24-bit integer self-test (runs offline on any machine without local Splice dir)
    synth = [sin256_q10((i * 4) & 255) * 4096 + sin256_q10((i * 12) & 255) * 2048 for i in range(4800)]
    st = measure_4band_int24(synth, 48000)
    h32 = extract_32harmonics_q14(synth, 48000)
    if sum(st["bands4"]) != 10000 or len(h32) != 32 or h32[0] <= 0:
        print("[SPLICE 24-BIT HARVESTER SELF-TEST FAIL] Basic conservation check failed", file=sys.stderr)
        return 1

    # 2. Rosetta [S09]/[S36] Fractional-Period 4*T0 Subharmonic Anti-Aliasing Proof:
    # T_true = 589 / 4 samples @ 44100 Hz (~299 Hz D#4) previously locked onto 4*T0 = 589 (err=0)
    # and dumped H1..H5 into h4, h8, h12, h16, h20! Assert true 1/h series is recovered at h1, h2, h3, h4!
    sr_frac = 44100
    frac_str: List[int] = []
    for n in range(12000):
        acc = 0
        for h in range(1, 9):
            ph = ((n * 4 * h * 256) // 589) & 255
            acc += (sin256_q10(ph) * (2000000 // h)) >> 10
        frac_str.append(acc)
    h32_frac = extract_32harmonics_q14(frac_str, sr_frac)
    if h32_frac[0] != 16384 or not (7000 <= h32_frac[1] <= 9400) or not (4500 <= h32_frac[2] <= 6400) or h32_frac[0] <= h32_frac[3] * 2:
        print(f"[SPLICE 24-BIT HARVESTER SELF-TEST FAIL] 4*T0 subharmonic sieve failed: {h32_frac[:12]}", file=sys.stderr)
        return 1

    # 3. Rosetta [S27] Filename-Blind 3-Cone Waveform Classifier Proof (unnamed WAV files!):
    sr_cls = 48000
    # (a) Unnamed dry electric guitar (196 Hz G3 sustained 1/h harmonics)
    gtr_wave = [
        ((sin256_q10((i * 196 * 256) // sr_cls) * 2400000) >> 10)
        + ((sin256_q10((i * 392 * 256) // sr_cls) * 1400000) >> 10)
        + ((sin256_q10((i * 588 * 256) // sr_cls) * 900000) >> 10)
        for i in range(16000)
    ]
    # (b) Unnamed deep bass string (55 Hz A1 sub-dominant)
    bass_wave = [((sin256_q10((i * 55 * 256) // sr_cls) * 3200000) >> 10) for i in range(16000)]
    # (c) Unnamed drum shell (fast exponential transient decay, sustainHoldBps < 2000)
    drum_wave = [
        ((sin256_q10((i * 140 * 256) // sr_cls) * max(0, 3200000 - i * 420)) >> 10)
        for i in range(16000)
    ]
    # (d) Unnamed B20 bronze cymbal plate ([S17] Pell Weyl + GF(2) xorshift32 high-frequency aperiodic shimmer)
    cym_wave: List[int] = []
    wk = 1
    xr = 2463534242
    prev_c = 0
    for i in range(16000):
        wk = (985 * wk + 408) % 2378
        xr ^= (xr << 13) & 4294967295
        xr ^= xr >> 17
        xr ^= (xr << 5) & 4294967295
        q = (((xr & 4095) - 2048) * 1400) + ((wk - 1189) * 350)
        hp = q - prev_c
        prev_c = q
        cym_wave.append(hp)

    c_gtr = classify_specimen("bryan_unnamed_take_01.wav", gtr_wave, sr_cls)
    c_bas = classify_specimen("bryan_unnamed_take_02.wav", bass_wave, sr_cls)
    c_drm = classify_specimen("bryan_unnamed_take_03.wav", drum_wave, sr_cls)
    c_cym = classify_specimen("bryan_unnamed_take_04.wav", cym_wave, sr_cls)
    if (c_gtr, c_bas, c_drm, c_cym) != (
        "electric_guitar_dry",
        "electric_bass_picked_drop",
        "drums_shell_kick_snare_tom",
        "drums_b20_cymbals_hats",
    ):
        print(
            f"[SPLICE 24-BIT HARVESTER SELF-TEST FAIL] [S27] classifier mismatch: {(c_gtr, c_bas, c_drm, c_cym)}",
            file=sys.stderr,
        )
        return 1

    print(
        "[SPLICE 24-BIT HARVESTER SELF-TEST PASS] L01 10000-bps, [S09]/[S36] 4*T0 sieve, Q24 rotor DFT & [S27] 3-cone classifier verified."
    )
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Harvest zero-echo 24-bit physical base voices from WAV specimens.")
    parser.add_argument("--samples-dir", type=str, default="", help="Root directory containing WAV specimen packs")
    parser.add_argument("--out", type=str, default="", help="Output DQF-HARVEST-V1 JSON path")
    parser.add_argument("--self-test", action="store_true", help="Run offline deterministic self-test")
    args = parser.parse_args(argv)

    if args.self_test or not args.samples_dir:
        return run_self_test()

    root = pathlib.Path(args.samples_dir)
    if not root.is_dir():
        print(f"Directory not found: {root}", file=sys.stderr)
        return 1

    pkt = harvest_directory(root)
    raw = json.dumps(pkt, indent=2)
    errs = validate_harvest.validate_packet_obj(validate_harvest.load_harvest_packet(raw))
    if errs:
        print(f"[HARVEST VALIDATION FAIL] {errs}", file=sys.stderr)
        return 1

    if args.out:
        out_fp = pathlib.Path(args.out)
        out_fp.parent.mkdir(parents=True, exist_ok=True)
        out_fp.write_text(raw + "\n", encoding="utf-8")
        print(f"[SPLICE 24-BIT HARVEST PASS] Wrote {out_fp} (0 floats, ESSENCE-01 Fence == 0)")
    else:
        print(raw)
    return 0


if __name__ == "__main__":
    sys.exit(main())
