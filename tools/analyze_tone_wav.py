#!/usr/bin/env python3
"""
analyze_tone_wav.py — Zero-Float Reference WAV Tone Harvester -> DX1/FX1 + DQF-HARVEST-V1 (ML-26).

Reads 16-bit or 24-bit signed PCM RIFF/WAVE files via Python stdlib `wave` and computes
pure-integer physical tone fingerprints:
  1. Dyadic octave/sub-band energy profile (sub, low-mid body, upper-mid bite, presence fizz)
  2. Positive vs negative half-wave crest asymmetry (Alnico/tube even-order harmonic bias in bps)
  3. Zero-crossing fundamental estimate & comb-notch pickup classification (Neck Strat / Pos-4 Quack / Bridge HB)
  4. Transient-to-sustain envelope sag (first 50 ms vs 350 ms tail in bps)
  5. Stereo Haas / chorus width (L-R side energy vs L+R mid energy in bps)

Maps the integer fingerprint to bijective 1-bit-healable `DX1` (13-bit `4096..8191`) and
`FX1` (12-bit `8192..10239`) `Chiral16` patch hex codes and emits a schema-verified
`DQF-HARVEST-V1` (`MUSIC_GENRE_ERA`) candidate suggestion packet.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import io
import json
import pathlib
import struct
import sys
import wave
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


def crc16_chiral(b0: int, b1: int) -> int:
    crc = 65535
    for byte_val in (b0 & 255, b1 & 255):
        crc ^= (byte_val << 8)
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return (crc ^ 32897) & 65535


def encode_dx13(topology: int, drive_idx: int, mid_focus: int, cab_body: int, sustain_comp: int) -> int:
    topo = max(0, min(5, int(topology)))
    drv = max(0, min(7, int(drive_idx)))
    mid = max(0, min(3, int(mid_focus)))
    cab = max(0, min(3, int(cab_body)))
    comp = max(0, min(3, int(sustain_comp)))
    return 4096 | topo | (drv << 3) | (mid << 6) | (cab << 8) | (comp << 10)


def pack_dx1_hex(code13: int) -> str:
    b0 = (code13 >> 8) & 255
    b1 = code13 & 255
    tag = crc16_chiral(b0, b1)
    return f"DX1{b0:02X}{b1:02X}{(tag >> 8) & 255:02X}{tag & 255:02X}"


def encode_fx12(chorus_mode: int, delay_subdiv: int, delay_mix: int, limiter_mode: int, routing: int) -> int:
    ch = max(0, min(3, int(chorus_mode)))
    ds = max(0, min(7, int(delay_subdiv)))
    dm = max(0, min(3, int(delay_mix)))
    lm = max(0, min(3, int(limiter_mode)))
    rt = max(0, min(3, int(routing)))
    return 8192 | ch | (ds << 2) | (dm << 5) | (lm << 7) | (rt << 9)


def pack_fx1_hex(code12: int) -> str:
    b0 = (code12 >> 8) & 255
    b1 = code12 & 255
    tag = crc16_chiral(b0, b1)
    return f"FX1{b0:02X}{b1:02X}{(tag >> 8) & 255:02X}{tag & 255:02X}"


def decode_pcm_stereo_q15(raw_bytes: bytes, sampwidth: int, nchannels: int, max_frames: int) -> Tuple[List[int], List[int]]:
    frame_bytes = sampwidth * nchannels
    if frame_bytes <= 0:
        raise ValueError("Invalid PCM frame width")
    total_frames = min(max_frames, len(raw_bytes) // frame_bytes)
    left: List[int] = []
    right: List[int] = []
    if sampwidth == 2:
        for i in range(total_frames):
            base = i * frame_bytes
            s_l = struct.unpack_from("<h", raw_bytes, base)[0]
            s_r = struct.unpack_from("<h", raw_bytes, base + 2)[0] if nchannels >= 2 else s_l
            left.append(int(s_l))
            right.append(int(s_r))
    elif sampwidth == 3:
        for i in range(total_frames):
            base = i * frame_bytes
            b0, b1, b2 = raw_bytes[base], raw_bytes[base + 1], raw_bytes[base + 2]
            v_l = b0 | (b1 << 8) | (b2 << 16)
            if (v_l & 8388608) != 0:
                v_l -= 16777216
            if nchannels >= 2:
                r0, r1, r2 = raw_bytes[base + 3], raw_bytes[base + 4], raw_bytes[base + 5]
                v_r = r0 | (r1 << 8) | (r2 << 16)
                if (v_r & 8388608) != 0:
                    v_r -= 16777216
            else:
                v_r = v_l
            left.append(v_l >> 8)
            right.append(v_r >> 8)
    else:
        raise ValueError(f"Unsupported WAV sample width {sampwidth} bytes (expected 2 or 3 for 16/24-bit PCM)")
    return left, right


def analyze_pcm_q15(left: List[int], right: List[int], sample_rate: int) -> Dict[str, Any]:
    n = len(left)
    if n < 64:
        raise ValueError("WAV clip requires at least 64 samples for tone harvesting")

    pos_peak = 1
    neg_peak = 1
    sum_abs_mid = 0
    sum_abs_side = 0
    zero_crossings = 0

    lp_sub = 0
    lp_body = 0
    lp_mid = 0
    e_sub = 1
    e_body = 1
    e_bite = 1
    e_fizz = 1

    atk_end = min(n, max(32, (sample_rate * 50) // 1000))
    tail_start = min(n - 16, max(atk_end, (sample_rate * 200) // 1000))
    tail_end = min(n, max(tail_start + 16, (sample_rate * 450) // 1000))
    atk_sum = 0
    tail_sum = 0

    prev_m = 0
    for i in range(n):
        m = (left[i] + right[i]) >> 1
        s = (left[i] - right[i]) >> 1
        if m > pos_peak:
            pos_peak = m
        if -m > neg_peak:
            neg_peak = -m
        abs_m = m if m >= 0 else -m
        abs_s = s if s >= 0 else -s
        sum_abs_mid += abs_m
        sum_abs_side += abs_s
        if i > 0 and ((prev_m < 0 and m >= 0) or (prev_m >= 0 and m < 0)):
            zero_crossings += 1
        prev_m = m

        if i < atk_end:
            atk_sum += abs_m
        if tail_start <= i < tail_end:
            tail_sum += abs_m

        # Integer 1-pole dyadic cascade (alpha = 24/1024 ~180 Hz, 96/1024 ~750 Hz, 320/1024 ~2800 Hz @ 48 kHz)
        lp_sub += ((m - lp_sub) * 24) >> 10
        lp_body += ((m - lp_body) * 96) >> 10
        lp_mid += ((m - lp_mid) * 320) >> 10

        band_sub = lp_sub
        band_body = lp_body - lp_sub
        band_bite = lp_mid - lp_body
        band_fizz = m - lp_mid

        e_sub += abs(band_sub)
        e_body += abs(band_body)
        e_bite += abs(band_bite)
        e_fizz += abs(band_fizz)

    peak_q15 = max(pos_peak, neg_peak, 1)
    mean_abs_q15 = max(1, sum_abs_mid // n)
    crest_bps = (mean_abs_q15 * 10000) // peak_q15
    asym_bps = (pos_peak * 10000) // max(1, pos_peak + neg_peak)
    stereo_width_bps = (sum_abs_side * 10000) // max(1, sum_abs_mid + sum_abs_side)

    atk_mean = atk_sum // max(1, atk_end)
    tail_mean = tail_sum // max(1, tail_end - tail_start)
    sustain_hold_bps = min(10000, (tail_mean * 10000) // max(1, atk_mean))

    total_band_e = max(1, e_sub + e_body + e_bite + e_fizz)
    sub_bps = (e_sub * 10000) // total_band_e
    body_bps = (e_body * 10000) // total_band_e
    bite_bps = (e_bite * 10000) // total_band_e
    fizz_bps = (e_fizz * 10000) // total_band_e

    est_freq_hz = max(40, (zero_crossings * sample_rate) // max(1, 2 * n))

    # Map crest & harmonic density to DX1 13-bit fields
    # crest_bps high (>= 5200) -> heavy clipped square/wall; low (< 3400) -> clean/edge-of-breakup
    if crest_bps >= 5800:
        drive_idx = 7
        topology = 3 if (sub_bps + body_bps) >= 4800 else 4
    elif crest_bps >= 4800:
        drive_idx = 5
        topology = 1 if abs(asym_bps - 5000) >= 350 else 3
    elif crest_bps >= 3800:
        drive_idx = 3
        topology = 1
    else:
        drive_idx = 1
        topology = 0

    if bite_bps >= 3600:
        mid_focus = 3
    elif bite_bps >= 2500:
        mid_focus = 2
    elif bite_bps >= 1600:
        mid_focus = 1
    else:
        mid_focus = 0

    if fizz_bps <= 1200:
        cab_body = 3
    elif fizz_bps <= 2200:
        cab_body = 2
    elif fizz_bps <= 3400:
        cab_body = 1
    else:
        cab_body = 0

    if sustain_hold_bps >= 7200:
        sustain_comp = 3
    elif sustain_hold_bps >= 4800:
        sustain_comp = 2
    elif sustain_hold_bps >= 2600:
        sustain_comp = 1
    else:
        sustain_comp = 0

    # Pickup inference: high body + low fizz -> Neck Strat (1); mid notch + bright fizz -> Pos-4 Quack (2); bite dominant -> Bridge HB (0)
    if body_bps >= 3600 and fizz_bps < 2200:
        pickup_mode = 1
    elif fizz_bps >= 2800 and bite_bps < 2600:
        pickup_mode = 2
    else:
        pickup_mode = 0

    chorus_mode = 2 if stereo_width_bps >= 2400 else (1 if stereo_width_bps >= 900 else 0)
    delay_mix = 1 if sustain_hold_bps >= 6000 else 0
    limiter_mode = 3 if crest_bps >= 5400 else 2

    dx_code = encode_dx13(topology, drive_idx, mid_focus, cab_body, sustain_comp)
    fx_code = encode_fx12(chorus_mode, 5, delay_mix, limiter_mode, 1)

    return {
        "sampleRate": int(sample_rate),
        "frameCount": int(n),
        "estimatedHz": int(est_freq_hz),
        "crestDensityBps": int(crest_bps),
        "positiveAsymmetryBps": int(asym_bps),
        "sustainHoldBps": int(sustain_hold_bps),
        "stereoWidthBps": int(stereo_width_bps),
        "bandProfileBps": {
            "subBps": int(sub_bps),
            "bodyBps": int(body_bps),
            "biteBps": int(bite_bps),
            "fizzBps": int(fizz_bps),
        },
        "recommendedPickupMode": int(pickup_mode),
        "dx1": {
            "code13": int(dx_code),
            "patchHex": pack_dx1_hex(dx_code),
            "topology": int(topology),
            "driveIdx": int(drive_idx),
            "midFocus": int(mid_focus),
            "cabBody": int(cab_body),
            "sustainComp": int(sustain_comp),
        },
        "fx1": {
            "code12": int(fx_code),
            "patchHex": pack_fx1_hex(fx_code),
            "chorusMode": int(chorus_mode),
            "delaySubdiv": 5,
            "delayMix": int(delay_mix),
            "limiterMode": int(limiter_mode),
            "routing": 1,
        },
    }


def analyze_wav_bytes(wav_bytes: bytes, max_frames: int = 240000) -> Dict[str, Any]:
    with wave.open(io.BytesIO(wav_bytes), "rb") as wf:
        nch = wf.getnchannels()
        sw = wf.getsampwidth()
        sr = wf.getframerate()
        nframes = min(max_frames, wf.getnframes())
        raw = wf.readframes(nframes)
    left, right = decode_pcm_stereo_q15(raw, sw, nch, nframes)
    return analyze_pcm_q15(left, right, sr)


def build_harvest_packet(
    fingerprint: Dict[str, Any],
    source_label: str,
    genre_id: str = "harvested_reference_tone",
) -> Dict[str, Any]:
    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    today_str = now_iso[:10]
    dx = fingerprint["dx1"]
    fx = fingerprint["fx1"]
    est_hz_tenths = max(550, min(8800, fingerprint["estimatedHz"] * 10))
    wave_mode = "wall_fuzz" if dx["topology"] == 3 else ("dqf_dist" if dx["driveIdx"] >= 3 else "chorus")
    return {
        "schema": "DQF-HARVEST-V1",
        "packetId": f"HRV-WAV-{today_str.replace('-', '')}-01",
        "generatedAt": now_iso,
        "timezone": "America/Detroit",
        "domain": "MUSIC_GENRE_ERA",
        "rule9Policy": "CANDIDATE_SUGGESTION_VET_BEFORE_MERGE",
        "sources": [
            {
                "id": "WAV1",
                "title": f"Local PCM Reference WAV Fingerprint ({source_label})",
                "url": f"file:///{source_label.replace(chr(92), '/')}",
                "accessedAt": today_str,
            }
        ],
        "entries": [
            {
                "genreId": genre_id,
                "displayName": f"Harvested Reference Rig ({dx['patchHex']} + {fx['patchHex']})",
                "tempoBpm": {"min": 84, "nominal": 120, "max": 168, "meterPulses": 8, "swingBps": 5000},
                "harmonicProfile": {
                    "tonicHzTenths": [est_hz_tenths],
                    "preferredMode": "natural_minor_aeolian",
                    "jiScaleRatios": [[1, 1], [9, 8], [6, 5], [4, 3], [3, 2], [8, 5], [9, 5]],
                },
                "instrumentationAndTone": {
                    "leadGuitar": {
                        "pickupMode": fingerprint["recommendedPickupMode"],
                        "waveMode": wave_mode,
                        "distTopology": dx["topology"],
                        "driveIdx": dx["driveIdx"],
                        "midFocus": dx["midFocus"],
                        "cabBody": dx["cabBody"],
                        "sustainComp": dx["sustainComp"],
                        "dx1PatchHex": dx["patchHex"],
                    },
                    "fxBus": {
                        "fx1PatchHex": fx["patchHex"],
                        "chorusMode": fx["chorusMode"],
                        "delayMix": fx["delayMix"],
                        "limiterMode": fx["limiterMode"],
                        "stereoWidthBps": fingerprint["stereoWidthBps"],
                    },
                    "toneTelemetryBps": fingerprint["bandProfileBps"],
                },
            }
        ],
    }


def synthesize_test_wav_bytes(saturated: bool, stereo_wide: bool) -> bytes:
    sr = 48000
    frames = 12000  # 250 ms @ 48 kHz
    buf = bytearray()
    for i in range(frames):
        p1 = (i * 147 * 256) // sr
        p2 = (i * 294 * 256) // sr
        p3 = (i * 441 * 256) // sr
        raw = (sin256_q10(p1) * 580 + sin256_q10(p2) * 340 + sin256_q10(p3) * 240) // 1024
        if saturated:
            driven = raw * 4
            shaped = (driven * 1500) // (1024 + abs(driven)) + 90
        else:
            env_q10 = max(180, 1024 - ((i * 780) // frames))
            shaped = (raw * env_q10) // 1024
        s_l = max(-30000, min(30000, shaped * 22))
        if stereo_wide:
            p_side = ((i + 28) * 147 * 256) // sr
            raw_r = (sin256_q10(p_side) * 580 - sin256_q10(p2) * 300) // 1024
            s_r = max(-30000, min(30000, raw_r * 22))
        else:
            s_r = s_l
        buf.extend(struct.pack("<hh", s_l, s_r))

    out = io.BytesIO()
    with wave.open(out, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(bytes(buf))
    return out.getvalue()


def run_self_test() -> int:
    clean_wav = synthesize_test_wav_bytes(saturated=False, stereo_wide=True)
    fuzz_wav = synthesize_test_wav_bytes(saturated=True, stereo_wide=False)

    fp_clean = analyze_wav_bytes(clean_wav)
    fp_fuzz = analyze_wav_bytes(fuzz_wav)

    if fp_fuzz["dx1"]["driveIdx"] <= fp_clean["dx1"]["driveIdx"]:
        print("SELF-TEST FAIL: saturated clip did not map to higher DX1 driveIdx than clean clip.", file=sys.stderr)
        return 1
    if fp_clean["fx1"]["chorusMode"] <= fp_fuzz["fx1"]["chorusMode"]:
        print("SELF-TEST FAIL: stereo-wide clip did not map to wider FX1 chorusMode.", file=sys.stderr)
        return 1

    pkt = build_harvest_packet(fp_fuzz, "self_test_fuzz_250ms.wav", "seattle_fuzz_harvest_test")
    errs = validate_harvest.validate_packet_obj(pkt)
    if errs:
        print(f"SELF-TEST FAIL: harvest packet failed schema check: {errs}", file=sys.stderr)
        return 1

    # Roundtrip strict integer JSON parser check
    serialized = json.dumps(pkt, indent=2)
    validate_harvest.load_harvest_packet(serialized)
    print(
        f"PASS [ML-26 WAV Tone Harvester]: clean={fp_clean['dx1']['patchHex']}/{fp_clean['fx1']['patchHex']} "
        f"fuzz={fp_fuzz['dx1']['patchHex']}/{fp_fuzz['fx1']['patchHex']} (0 floats, DQF-HARVEST-V1 valid)"
    )
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Analyze a 16/24-bit PCM WAV clip into DX1/FX1 + DQF-HARVEST-V1 JSON.")
    parser.add_argument("wav_path", nargs="?", default="", help="Path to reference .wav file")
    parser.add_argument("--genre-id", type=str, default="harvested_reference_tone", help="Genre ID slug for harvest output")
    parser.add_argument("--harvest-out", type=str, default="", help="Optional output path for DQF-HARVEST-V1 JSON packet")
    parser.add_argument("--self-test", action="store_true", help="Synthesize clean & fuzz PCM clips in-memory and verify")
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()

    if not args.wav_path:
        parser.error("Provide a .wav path or pass --self-test")

    wpath = pathlib.Path(args.wav_path).resolve()
    fp = analyze_wav_bytes(wpath.read_bytes())
    pkt = build_harvest_packet(fp, wpath.name, args.genre_id)
    errs = validate_harvest.validate_packet_obj(pkt)
    if errs:
        raise RuntimeError(f"Generated harvest packet failed validation: {errs}")

    if args.harvest_out:
        out_p = pathlib.Path(args.harvest_out)
        out_p.parent.mkdir(parents=True, exist_ok=True)
        out_p.write_text(json.dumps(pkt, indent=2) + "\n", encoding="utf-8")

    print(json.dumps({"fingerprint": fp, "harvestPacket": pkt}, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
