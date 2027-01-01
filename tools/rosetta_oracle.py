#!/usr/bin/env python3
"""
rosetta_oracle.py — Executable Rosetta.txt Ground-Truth & 4-Channel Seam AOT Oracle (Piece 1).

Parses `docs/DQF - Rosetta.txt` (`_dqf` canonical specification: 12 `[L01..L12]` core rungs,
`[KERNEL]`, `[L04_EXT..L12_EXT_4BAND]`, and `[S08..S39]` = 48 blocks) into an executable
algebraic symbol table and runs 4 deterministic verification passes across all live `src/*.js`
SISO bricks, `XX1` cartridges, 4-channel studio apps (`studio_v4`, `music_lab`, `rosetta_solver`,
`ui_playground`), and standalone `.html` deliverables:

  Pass 1 (Symbolic Provenance & Thresholds):
    - Flags integer-disguised permil float approximations (1414/1000, 2414/1000, 2295/1000)
    - Flags [L12_EXT_4BAND] Band-0 threshold splits (legacy 2500 bps vs (-4,3)? = 2426 bps)
    - Flags unbacked `doc.rosettaRef` claims (e.g. citing S20 without S20 recurrence) & hidden LUTs
    - Flags 90-deg controller `defineBrick` registrations, missing `installerFn`, or missing `pins`

  Pass 2 (Dual-Rail Z[sqrt(2)] Equivalence, Reachability & Physics Transfers):
    - Runs exact Python Dual-Rail Z[sqrt(2)] (`a + b*sqrt(2)` primary vs `a - b*sqrt(2)` conjugate)
      to verify `[L12_EXT_4BAND]` Bands 0..3 reachability (catching SB1 `preloadBps == 0`)
    - Analyzes finite modular state rings (`[S17]` mod 2378 CRT period-82 & parity lock) and
      verifies multi-topology branch liveness (`orbit_couple` topo 2, `RS1` seedKind 1 sub-rotor)
    - Audits QSP & Wasm invariants (`RA1` 2x decimator lag, 765 Q10 wound dispersion, P0 stride-8
      telemetry hash, and Wasm `i64` vs JS 53-bit full-scale `int24` AMDF parity)

  Pass 3 (Multi-Op `#@(0, 0)` Loop Closure, Non-Unity Bijection & Port Firewalls):
    - Sweeps all `XX1` & orbital ports for `CLASS-35` / `CLASS-39` `RangeError` enforcement
    - Model-checks `> 8`-tick `[S20]` sliding windows (`(-2,2)^8*(3,-2) == (860928, -608768)`),
      multi-op `split -> dispense -> restock -> rejoin` stack closure, and F_11 smudge bounds
    - Verifies non-unity `dqf.galois_dac` (`widthQ10 = 512`, `headroomScaleQ14 < 16384`) and
      `L1..L3` `decode(encode(cmd))` parameter preservation

  Pass 4 (4-Channel `0 / 90 / 180 / 270 deg` & Standalone HTML Seam Oracle):
    - Cross-checks `0 deg` `uiSpec` <-> `180 deg` `dqf_code_registry.json` (`socketKind`)
    - Audits `270 deg` `view.html` `<select>` integer domains (`0..2^bits - 1`), sealed `Chiral16`
      badges (`0` `0000`-CRC placeholders), `data-key` collisions, and `Alt+C` deck collisions
    - Probes `90 deg` `SOCKET_SAMPLES`, `+1` dial PCM sensitivity (`GW1` Tap 1), `RS1` Vault/bridge
      retention, `MX1` URL-hash clobbering, `(0, 1)` falsy limb handoffs, and standalone `.html`
      canonical `[L02]` `Phi_s <-> Psi_d` + `CORE+UI STRICT` compliance

Also exposes clean Python verification helpers (`build_rosetta_symbol_table`,
`compute_s20_window_cancel`, `eval_dual_rail_s20_preload_bps`, `analyze_affine_ring`)
for `tools/dqfc.py` (Piece 2 Ahead-of-Time `.dqf` Kinematic Compiler).

Hard Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import math
import pathlib
import re
import subprocess
import sys
import time
from typing import Any, Dict, List, Sequence, Tuple

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
REPO_ROOT = TOOLS_DIR.parent
RESEARCH_ROOT = REPO_ROOT.parent / "dqf-research"

sys.path.insert(0, str(TOOLS_DIR))
import compile_rosetta  # noqa: E402
import dqf_static_audit  # noqa: E402


# ============================================================================
# SECTION 1: EXECUTABLE ROSETTA.TXT GROUND-TRUTH SYMBOL TABLE & Z[SQRT(2)] ORACLE
# ============================================================================

def z2_add(p: Tuple[int, int], q: Tuple[int, int]) -> Tuple[int, int]:
    return (p[0] + q[0], p[1] + q[1])


def z2_sub(p: Tuple[int, int], q: Tuple[int, int]) -> Tuple[int, int]:
    return (p[0] - q[0], p[1] - q[1])


def z2_mul(p: Tuple[int, int], q: Tuple[int, int]) -> Tuple[int, int]:
    return compile_rosetta.py_z2_mul(p[0], p[1], q[0], q[1])


def z2_pow(base: Tuple[int, int], exp: int) -> Tuple[int, int]:
    acc = (1, 0)
    cur = base
    e = int(exp)
    while e > 0:
        if (e & 1) != 0:
            acc = z2_mul(acc, cur)
        cur = z2_mul(cur, cur)
        e >>= 1
    return acc


def z2_norm(p: Tuple[int, int]) -> int:
    return p[0] * p[0] - 2 * p[1] * p[1]


def compute_s20_window_cancel(window_ticks: int = 8) -> Tuple[int, int]:
    """Return exact Z[sqrt(2)] 8-tick sliding-window subtractor (-2, 2)^W * (3, -2)."""
    pole_w = z2_pow((-2, 2), window_ticks)
    return z2_mul(pole_w, (3, -2))


def eval_dual_rail_s20_preload_bps(dc_a: int, dc_b: int, max_amp: int = 20, window_ticks: int = 8) -> Dict[str, int]:
    """
    Evaluate both the primary real embedding |dc_a + dc_b*sqrt(2)| and Galois conjugate
    |dc_a - dc_b*sqrt(2)| via Rosetta Line-4 Pell convergent (665857, 470832), mapping
    peak 8-tick steady preload at `max_amp` to the [L12_EXT_4BAND] (-1, 1) == 4142 bps ceiling.
    """
    pell_a = 665857
    pell_b = 470832
    two_pell_b = 2 * pell_b  # 941664: since sqrt(2) ~ 941664 / 665857

    # Reference 8-tick peak on primary real rail at amp = max_amp
    ref_a, ref_b = 0, 0
    for _ in range(window_ticks):
        ref_a, ref_b = compile_rosetta.py_s20_step_fwd(ref_a, ref_b, max_amp)
    ref_real_num = abs(pell_a * ref_a + two_pell_b * ref_b)
    ref_conj_num = abs(pell_a * ref_a - two_pell_b * ref_b)

    cur_real_num = abs(pell_a * dc_a + two_pell_b * dc_b)
    cur_conj_num = abs(pell_a * dc_a - two_pell_b * dc_b)

    real_bps = (cur_real_num * 4142) // max(1, ref_real_num)
    conj_bps = (cur_conj_num * 4142) // max(1, ref_conj_num)
    if real_bps > 10000:
        real_bps = 10000
    if conj_bps > 10000:
        conj_bps = 10000

    band = 0
    if real_bps >= 4142:
        band = 3
    elif real_bps >= 3431:
        band = 2
    elif real_bps >= 2426:
        band = 1

    return {
        "realScaledNum": cur_real_num,
        "refRealScaledNum": ref_real_num,
        "conjScaledNum": cur_conj_num,
        "refConjScaledNum": ref_conj_num,
        "expectedRealBps": real_bps,
        "expectedBand": band,
        "conjugateBps": conj_bps,
    }


def analyze_affine_ring(mul_k: int, add_c: int, modulus: int) -> Dict[str, Any]:
    """Exhaustively analyze x_{t+1} = (mul_k * x_t + add_c) % modulus finite-ring orbits."""
    visited = [0] * modulus
    min_len = modulus + 1
    max_len = 0
    odd_reaches_even = False
    odd_div32_hits = 0

    for seed in range(modulus):
        if (seed & 1) == 1:
            nxt = (mul_k * seed + add_c) % modulus
            if (nxt & 1) == 0:
                odd_reaches_even = True
            if (nxt & 31) == 0:
                odd_div32_hits += 1
        if visited[seed]:
            continue
        seen_idx: Dict[int, int] = {}
        cur = seed
        step = 0
        while cur not in seen_idx:
            seen_idx[cur] = step
            visited[cur] = 1
            cur = (mul_k * cur + add_c) % modulus
            step += 1
        cyc_len = step - seen_idx[cur]
        if cyc_len < min_len:
            min_len = cyc_len
        if cyc_len > max_len:
            max_len = cyc_len

    return {
        "modulus": modulus,
        "mul": mul_k,
        "add": add_c,
        "minCycle": min_len,
        "maxCycle": max_len,
        "fullPeriod": max_len == modulus,
        "oddSeedCanReachEven": odd_reaches_even,
        "oddSeedMod32ZeroHits": odd_div32_hits,
        "additiveCoprimeFullPeriod": math.gcd(mul_k, modulus) == 1,
    }


def build_rosetta_symbol_table(spec_path: pathlib.Path = compile_rosetta.ROSETTA_PATH) -> Dict[str, Any]:
    """Extract canonical constants, ratios, thresholds, and algebraic laws from Rosetta.txt."""
    ir = compile_rosetta.parse_rosetta_spec(spec_path)
    raw = spec_path.read_text(encoding="utf-8")

    # Verify canonical literals exist directly in docs/DQF - Rosetta.txt
    required_literals = [
        "(665857,470832)",
        "(62493,30758)",
        "(239,169)",
        "(1775,702)",
        "(-4,3)?",
        "(6,-4)",
        "(-1,1)",
        "(985*k+408)%2378",
        "(-2,2)*DC",
        "(1201, 2892)",
        "(1394, 3374)",
    ]
    missing_lits = [lit for lit in required_literals if lit not in raw]
    if missing_lits:
        raise RuntimeError(f"Rosetta.txt missing expected canonical literals: {missing_lits}")

    cancel8 = compute_s20_window_cancel(8)
    s17_ring = analyze_affine_ring(985, 408, 2378)

    return {
        "ir": ir,
        "unityBps4": [5858, 2426, 1005, 711],
        "l12Ext4BandBps": [2426, 3431, 4142],
        "pellSqrt2Convergent": [665857, 470832],
        "prothNttModulus": 15 * (1 << 27) + 1,
        "s34Ratios": {
            "E3_pell7": [239, 169],
            "twoPGen": [21, 16],
            "E7_v": [1775, 702],
            "pell5_4": [41, 29],
            "pell6_5": [99, 70],
        },
        "s26Combs": {
            "comb40": [3374, 1394],
            "comb120": [2892, 1201],
        },
        "s20Cancel8": list(cancel8),
        "s17WeylRing": s17_ring,
    }


# ============================================================================
# SECTION 2: 4-PASS ORACLE AUDIT ENGINE
# ============================================================================

DISGUISED_PERMIL_RE = re.compile(r"\b(?:1414|2414|1732|1749|2295|3172|4236)\b")
LEGACY_2500_BAND_RE = re.compile(r"(?:<\s*2500\b|\bt1\s*=\s*1050000\b)")
HTML_SELECT_BLOCK_RE = re.compile(
    r"""<select\b[^>]*?\bid\s*=\s*["'](?P<id>[A-Za-z0-9_:-]+)["'][^>]*>(?P<body>[\s\S]*?)</select>""",
    re.IGNORECASE,
)
HTML_OPTION_VAL_RE = re.compile(r"""<option\b[^>]*?\bvalue\s*=\s*["'](?P<val>[^"']*)["']""", re.IGNORECASE)
HTML_DATA_KEY_RE = re.compile(
    r"""<(?P<tag>[a-z0-9]+)\b[^>]*?\bid\s*=\s*["'](?P<id>[^"']+)["'][^>]*?\bdata-key\s*=\s*["'](?P<key>[^"']+)["']"""
    r"""|<(?P<tag2>[a-z0-9]+)\b[^>]*?\bdata-key\s*=\s*["'](?P<key2>[^"']+)["'][^>]*?\bid\s*=\s*["'](?P<id2>[^"']+)["']""",
    re.IGNORECASE,
)


def make_finding(
    pass_id: str,
    severity: str,
    rule_id: str,
    target: str,
    evidence: str,
    dqfc_auto_fix: bool,
    remediation: str,
) -> Dict[str, Any]:
    return {
        "passId": pass_id,
        "severity": severity,
        "ruleId": rule_id,
        "target": target,
        "evidence": evidence,
        "dqfcAutoFix": dqfc_auto_fix,
        "remediation": remediation,
    }


def run_node_probe() -> Dict[str, Any]:
    probe_js = TOOLS_DIR / "rosetta_oracle_probe.js"
    proc = subprocess.run(
        ["node", str(probe_js)],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"rosetta_oracle_probe.js failed: {proc.stderr.strip() or proc.stdout.strip()}")
    data: Dict[str, Any] = json.loads(proc.stdout)
    return data


def run_pass1_provenance(symbols: Dict[str, Any], probe: Dict[str, Any]) -> List[Dict[str, Any]]:
    findings: List[Dict[str, Any]] = []
    del symbols

    # 1. Scan src/*.js for disguised permil irrational floats & legacy 2500 bps L12 knees
    for js_path in sorted((REPO_ROOT / "src").glob("*.js")):
        raw = js_path.read_text(encoding="utf-8")
        cleaned = dqf_static_audit.strip_js_comments_and_strings(raw)
        rel = f"src/{js_path.name}"
        raw_lines = raw.splitlines()

        permil_hits: List[str] = []
        for idx, c_ln in enumerate(cleaned.splitlines()):
            for m in DISGUISED_PERMIL_RE.finditer(c_ln):
                if "1000" in c_ln or "RATIOS" in c_ln:
                    permil_hits.append(f"L{idx + 1}:{m.group(0)} ({raw_lines[idx].strip()[:80]})")
        if permil_hits:
            findings.append(
                make_finding(
                    "PASS1_PROVENANCE",
                    "MEDIUM",
                    "DISGUISED_PERMIL_FLOAT",
                    rel,
                    "; ".join(permil_hits[:4]),
                    True,
                    "Bind exact Rosetta.txt [S34]/[S26] integer ratios (239:169, 408:169, 21:16, 1775:702, 2892:1201) via rosetta_bind().",
                )
            )

        if "3431" in cleaned and "4142" in cleaned:
            for idx, c_ln in enumerate(cleaned.splitlines()):
                if LEGACY_2500_BAND_RE.search(c_ln):
                    findings.append(
                        make_finding(
                            "PASS1_PROVENANCE",
                            "MEDIUM",
                            "L12_BAND0_THRESHOLD_SPLIT",
                            f"{rel}:L{idx + 1}",
                            f"Uses legacy 2500 bps Band-0 ceiling instead of [L12_EXT_4BAND] (-4,3)? = 2426 bps: {raw_lines[idx].strip()[:90]}",
                            True,
                            "Import Rosetta.L12_EXT_4BAND.T_k ([2426, 3431, 4142] bps) in .dqf so Band 0..3 knees never diverge.",
                        )
                    )

    # 2. Check doc.rosettaRef claims vs implementation & 0-LUT claims vs FFT LUT dependencies
    bricks_by_id = {b["id"]: b for b in probe["bricks"]}
    for b in probe["bricks"]:
        bid = b["id"]
        b_file = b["file"]
        src_txt = ""
        if b_file and (REPO_ROOT / "src" / b_file).is_file():
            src_txt = (REPO_ROOT / "src" / b_file).read_text(encoding="utf-8")

        if "S20" in b["rosettaRef"]:
            uses_s20_dep = ("dqf.s20_damper" in b["requires"]) or ("dqf.env_s20" in b["requires"])
            # For multi-brick files, check if brick is RS1 specifically or lacks any S20 call
            if bid == "dqf.rosetta_synth" and not uses_s20_dep:
                findings.append(
                    make_finding(
                        "PASS1_PROVENANCE",
                        "MEDIUM",
                        "UNBACKED_ROSETTA_REF",
                        bid,
                        "Declares 'S20' in doc.rosettaRef without binding dqf.s20_damper/dqf.env_s20 or executing (-2,2)*DC + (3,-2)*A_t.",
                        True,
                        "dqfc checks AST usage of every declared rosetta:[...] clause and wires DQF.duplexOrbit / dqf.env_s20.",
                    )
                )
            elif not uses_s20_dep and src_txt and "stepS20" not in src_txt and "(-2, 2)" not in src_txt and "-2 * " not in src_txt and "s20" not in src_txt.lower():
                findings.append(
                    make_finding(
                        "PASS1_PROVENANCE",
                        "LOW",
                        "UNBACKED_ROSETTA_REF",
                        bid,
                        "Declares 'S20' in doc.rosettaRef with no detectable S20 recurrence or damper port binding.",
                        True,
                        "Bind S20 clause explicitly via rosetta_bind(S20.DC_step) or prune unused rosettaRef tag.",
                    )
                )

        summary_and_guards = (b["summary"] + " " + " ".join(b["guards"])).lower()
        if ("0 kb" in summary_and_guards or "0-lut" in summary_and_guards or "0 lut" in summary_and_guards) and "dqf.fourier_synth" in b["requires"]:
            findings.append(
                make_finding(
                    "PASS1_PROVENANCE",
                    "MEDIUM",
                    "HIDDEN_LUT_DEPENDENCY",
                    bid,
                    "Advertises 0-LUT synthesis while requiring dqf.fourier_synth (allocates 4096-point Q22 FFT twiddle tables).",
                    True,
                    "Bind Layer-0 dqf.osc_rotor ([S36] 13-step isqrt53 half-angle Q24 bootstrap, 0 KB LUT) in .dqf.",
                )
            )

        if not b["hasPins"] and not bid.startswith("host.") and bid != "ui.lens":
            findings.append(
                make_finding(
                    "PASS1_PROVENANCE",
                    "LOW",
                    "MISSING_SISO_PIN_KEYWAYS",
                    bid,
                    f"Brick ({b['kind']}) omits explicit pins: {{ in, out }} keyway declaration (CLASS-35).",
                    True,
                    "~ spectrum declarations in .dqf emit pins: { in, out } automatically.",
                )
            )

    del bricks_by_id

    # 3. Check 90-deg apps/*/controller.js for misplaced 0-deg defineBrick registrations
    if (RESEARCH_ROOT / "apps").is_dir():
        for ctrl_path in sorted((RESEARCH_ROOT / "apps").glob("*/controller.js")):
            raw = ctrl_path.read_text(encoding="utf-8")
            cleaned = dqf_static_audit.strip_js_comments_and_strings(raw)
            for m in re.finditer(r"\b(?:DQF|D)\s*\.\s*defineBrick\s*\(", cleaned):
                ln = cleaned.count("\n", 0, m.start()) + 1
                findings.append(
                    make_finding(
                        "PASS1_PROVENANCE",
                        "HIGH",
                        "BRICK_IN_CONTROLLER_90DEG",
                        f"../dqf-research/apps/{ctrl_path.parent.name}/controller.js:L{ln}",
                        "0-deg SISO brick defined inside 90-deg UI controller with outer closures and no Worker installerFn (CLASS-20).",
                        True,
                        "Compile _ base bricks exclusively into 0-deg src/*.js modules with zero-closure installerFn.",
                    )
                )

    return findings


def run_pass2_reachability(symbols: Dict[str, Any], probe: Dict[str, Any]) -> List[Dict[str, Any]]:
    findings: List[Dict[str, Any]] = []
    p2 = probe.get("pass2", {})

    # 1. Dual-Rail Z[sqrt(2)] SB1 Preload & Band 0..3 Reachability Check
    sb_sweep = p2.get("sb1PreloadSweep")
    if sb_sweep:
        samples = sb_sweep.get("samples", [])
        max_sample = samples[-1] if samples else None
        if max_sample:
            oracle_eval = eval_dual_rail_s20_preload_bps(max_sample["dcA"], max_sample["dcB"], max_amp=max_sample["amp"])
            if sb_sweep["reachableBands"] != [0, 1, 2, 3] or abs(max_sample["peakPreloadBps"] - oracle_eval["expectedRealBps"]) > 250:
                findings.append(
                    make_finding(
                        "PASS2_REACHABILITY",
                        "HIGH",
                        "DUAL_RAIL_BAND_UNREACHABLE",
                        "dqf.sieve_kitter.computeLine4PreloadBps",
                        (
                            f"8 ticks @ amp={max_sample['amp']} (DC=({max_sample['dcA']},{max_sample['dcB']})): "
                            f"live JS returned {max_sample['peakPreloadBps']} bps (reachableBands={sb_sweep['reachableBands']}), "
                            f"Rosetta Line-4 primary rail expects {oracle_eval['expectedRealBps']} bps (Band {oracle_eval['expectedBand']}; "
                            f"real/conjugate denominator mismatch)."
                        ),
                        True,
                        "rosetta_bind(L12_EXT_4BAND.T_k, proj: L04.Sqrt_Pell_665857) normalizes against primary rail refRealScaledNum = 10362900.",
                    )
                )

    # 2. [S17] stepWeyl2378 CRT Period-82 & dqf.orbit_couple coupleTopology === 2 Dead Scatter Gate
    s17_ring = symbols["s17WeylRing"]
    oc_probe = p2.get("orbitCoupleTopo2OddSeed")
    if oc_probe and oc_probe["mode1ScatterDivergenceTicks"] == 0:
        findings.append(
            make_finding(
                "PASS2_REACHABILITY",
                "HIGH",
                "DEAD_RING_BRANCH_PARITY_LOCK",
                "dqf.orbit_couple (coupleTopology === 2)",
                (
                    f"[S17] (985*k+408)%2378 has max CRT cycle {s17_ring['maxCycle']}/2378 and oddSeedMod32ZeroHits="
                    f"{s17_ring['oddSeedMod32ZeroHits']}; across {oc_probe['ticks']} ticks from datum weylK={oc_probe['startWeylK']}, "
                    f"90-deg bronze scatter executed 0 times."
                ),
                True,
                "Gate 90-deg scatter on (wordW % 17 == 0 and AMMANN_239[wordW] == 1) and use full-period (k + 985) % 2378 <-> (k + 1393) % 2378.",
            )
        )

    # 3. RS1 seedKind === 1 Dead Sub-Octave Rotor Branch
    rs_hashes = p2.get("rs1SeedHashes")
    if rs_hashes and rs_hashes.get("seed0EqualsSeed1"):
        h0 = rs_hashes["hashes"][0]["fnvA"]
        findings.append(
            make_finding(
                "PASS2_REACHABILITY",
                "HIGH",
                "DEAD_TOPOLOGY_BRANCH",
                "dqf.rosetta_synth (seedKind === 1)",
                f"seedKind=1 (1:2 Sub-Rotor) produced 0-LSB identical PCM to seedKind=0 (FNV32={h0}) due to hoisted v===0 loop check.",
                True,
                "dqfc ! breaker dial_perturbation enforces distinct FNV32 output across every # lattice enum step.",
            )
        )

    # 4. RA1 Physics & Telemetry Checks
    ra_phys = p2.get("ra1Physics")
    if ra_phys:
        if ra_phys.get("has2xDecimatorHalfSampleLag"):
            findings.append(
                make_finding(
                    "PASS2_REACHABILITY",
                    "HIGH",
                    "DECIMATOR_HALF_SAMPLE_LAG",
                    "dqf.ref_amp (processTap2El34PreampInt24 & renderIdealBassSvtInt24)",
                    "2x oversampled [1,2,1]/4 decimator stores cHalf24 (t - 1/2, lag 3) instead of cFull24 (t, lag 2), leaking -6 dB at 48 kHz Nyquist.",
                    False,
                    "Store cFull24 / cFull so H(z_96) = (1 + 2*z^-1 + z^-2)/4 places an exact double zero H(-1) == 0 at 48 kHz.",
                )
            )
        if ra_phys.get("hasWoundAllpass296Detune"):
            findings.append(
                make_finding(
                    "PASS2_REACHABILITY",
                    "MEDIUM",
                    "WOUND_ALLPASS_DELAY_DRIFT",
                    "dqf.ref_amp (renderPhysicalGuitarEventInt24)",
                    "Wound-string dispersion allpass (a=148/1024) subtracts 296 Q10 delay units instead of exact round(1024*(1024-148)/(1024+148)) = 765 Q10 (-44 dc flat).",
                    False,
                    "Update dispersion phase-delay compensation from 296 to 765 Q10 units and assert <1 cent pitch lock across 266 Hz boundary.",
                )
            )
        if ra_phys.get("p0FnvEqualsZeroBuffer"):
            findings.append(
                make_finding(
                    "PASS2_REACHABILITY",
                    "MEDIUM",
                    "POWER_OF_2_TELEMETRY_BLINDNESS",
                    "dqf.ref_amp.measureTapTelemetryInt24",
                    f"P0 quadrature carrier (peak={ra_phys['p0CarrierPeak']}) hashes identically to an all-zero buffer under (i & 7) === 0 stride (CLASS-03).",
                    True,
                    "Sample odd coprime stride (i % 7 === 0) and fold all 3 int24 bytes into FNV32 / Chiral16 telemetry.",
                )
            )

    # 5. Wasm i64 vs JS 53-Bit Full-Scale int24 AMDF Parity
    wasm_amdf = p2.get("wasmAmdf53Bit")
    if wasm_amdf and wasm_amdf.get("hasWasm") and not wasm_amdf.get("parityOk"):
        findings.append(
            make_finding(
                "PASS2_REACHABILITY",
                "MEDIUM",
                "WASM_I32_WRAP_PARITY_DRIFT",
                "dqf.wasm_qsp_int24.amdfPitchPeriod",
                f"Full-scale int24 AMDF drifted: Wasm=(period={wasm_amdf['wasmPeriod']}, minDiff={wasm_amdf['wasmMinDiff']}) vs JS=(period={wasm_amdf['jsPeriod']}, minDiff={wasm_amdf['jsMinDiff']}).",
                False,
                "Raise i64 sentinel to 2^60 and export 53-bit [lo32, hi21] minDiff instead of i32.wrap_i64 (CLASS-01/10).",
            )
        )

    return findings


def run_pass3_loops_and_bijection(symbols: Dict[str, Any], probe: Dict[str, Any]) -> List[Dict[str, Any]]:
    findings: List[Dict[str, Any]] = []
    p3 = probe.get("pass3", {})
    cancel8 = symbols["s20Cancel8"]

    # 1. CLASS-35 / CLASS-39 Port Gate Silent Coercion on XX1 Codecs
    coercions = p3.get("xx1SilentCoercions", [])
    if coercions:
        summary = ", ".join(f"{c['prefix']}({c['brickId']})" for c in coercions[:8])
        extra = f" (+{len(coercions) - 8} more)" if len(coercions) > 8 else ""
        findings.append(
            make_finding(
                "PASS3_LOOP_BIJECTION",
                "MEDIUM",
                "PORT_GATE_SILENT_COERCION",
                f"{len(coercions)} XX1 bricks",
                f"Silently coerce out-of-keyway integers, floats, -0, or foreign hex without RangeError (CLASS-35/39): {summary}{extra}",
                True,
                "Harden DQF.createXx1Codec with assertOrbitalPort + Number.isSafeInteger / !Object.is(x,-0) and migrate hand-rolled codecs.",
            )
        )

    # 2. SB1 Loop Closure Checks
    sb_loops = p3.get("sb1Loops")
    if sb_loops:
        if not sb_loops.get("tick9ContinuousOk"):
            findings.append(
                make_finding(
                    "PASS3_LOOP_BIJECTION",
                    "MEDIUM",
                    "S20_WINDOW_TICK9_OVERFLOW",
                    "dqf.sieve_kitter.stepSieveSplitFwd",
                    f"Continuous >8-item stream fails on Tick 9: {sb_loops['tick9Error']}",
                    True,
                    f"% ? DAMPER sliding 8-slot ring subtracts exact (-2,2)^8*(3,-2) == ({cancel8[0]}, {cancel8[1]}) * u_old (even {cancel8[0]} preserves dcA & 1 parity!).",
                )
            )
        if not sb_loops.get("bomDispenseRestockRejoinOk"):
            findings.append(
                make_finding(
                    "PASS3_LOOP_BIJECTION",
                    "HIGH",
                    "LOOP_LIFO_PERMUTATION_CRASH",
                    "dqf.sieve_kitter (split -> dispenseBomKit -> restockBomKit -> rejoin)",
                    f"Closed BOM loop on [10,14,13,17] pulling [10,13] failed #@(0,0) return: err='{sb_loops['bomError']}', rejoined={sb_loops['bomRejoined']}",
                    True,
                    "$ becklin pulledSlots delta receipt in dispenseBomKit + reverse-order splice in restockBomKit restores exact LIFO parity stack.",
                )
            )
        if sb_loops.get("f11FreeRollSmudgeFalseFlips", 0) > 0:
            ex = sb_loops["f11SampleFalseFlip"]
            findings.append(
                make_finding(
                    "PASS3_LOOP_BIJECTION",
                    "MEDIUM",
                    "F11_FREE_ROLL_SMUDGE_ALIAS",
                    "dqf.sieve_kitter.decodeOrHealToolBands4 (driveAnchor === 0)",
                    (
                        f"{sb_loops['f11FreeRollSmudgeFalseFlips']}/{sb_loops['f11TotalTools']} upright tools alias an inverted codeword under a -2 (mod 11) "
                        f"check-band smudge when driveAnchor=0 (e.g. {ex['upright']} bands {ex['encodedBands']} -> smudged {ex['smudgedBands']} decoded ok:1 as {ex['decodedAs']})."
                    ),
                    True,
                    "Bound free-roll tool size domain (or require b2 in 4..10 / ambiguousFlip flag when driveAnchor === 0) so d_min >= 2.",
                )
            )

    # 3. Galois DAC Non-Unity Datum & Headroom Scale Inversion
    gd = p3.get("galoisDac")
    if gd and (not gd.get("datumWidth512Exact") or not gd.get("hotScaleInvertedExact")):
        findings.append(
            make_finding(
                "PASS3_LOOP_BIJECTION",
                "MEDIUM",
                "GALOIS_NON_UNITY_LSB_LOSS",
                "dqf.galois_dac.decode",
                (
                    f"At default widthQ10=512, railB {gd['datumWidth512RailBIn']} decoded as {gd['datumWidth512RailBOut']}; "
                    f"at hot headroomScaleQ14={gd['hotHeadroomScaleQ14']}, railA[1]={gd['hotRailAIn1']} decoded as {gd['hotRailAOut1']}."
                ),
                True,
                "Store compact $ becklin parity/scale remainder or expose exact regRailA/regRailB inverse contract in .dqf.",
            )
        )

    # 4. Layer 1..3 Codec Round-Trip Metadata & Silent Nyquist Clamp
    l13 = p3.get("layer1To3", {})
    if l13.get("subAttackPreservesPitchMultQ14") is False or l13.get("polyStringPreservesVoiceFreqs") is False:
        findings.append(
            make_finding(
                "PASS3_LOOP_BIJECTION",
                "MEDIUM",
                "CODEC_CMD_METADATA_DROP",
                "src/rosetta_seeds.js & src/rosetta_bodies.js",
                f"decode(encode(cmd)) drops optional overrides (subAttack.pitchMultQ14={l13.get('subAttackPreservesPitchMultQ14')}, polyString.voiceFreqsTenths={l13.get('polyStringPreservesVoiceFreqs')}).",
                True,
                "dqfc auto-generates complete command-frame round-trip serialization from ~ spectrum field schemas.",
            )
        )
    if l13.get("orbitalTransducerOvertoneNyquistThrows") is False:
        findings.append(
            make_finding(
                "PASS3_LOOP_BIJECTION",
                "MEDIUM",
                "SILENT_NYQUIST_RATIO_CLAMP",
                "dqf.orbital_wave_transducer.createOrbitFromSpec",
                "seedTopology=1 with ratio 2:5 (239:169 overtone = 478:845 >= 1:2 Nyquist) silently clamps rotor to 45% sr instead of throwing RangeError (CLASS-39).",
                True,
                "| interface port precondition in .dqf rejects or mutes above-Nyquist overtones explicitly without collapsing distinct modes.",
            )
        )
    if l13.get("s31WithinInt24FullScale") is False:
        findings.append(
            make_finding(
                "PASS3_LOOP_BIJECTION",
                "LOW",
                "PRE_DAC_RAIL_HEADROOM_EXCEEDED",
                "dqf.s31_band_turnaround",
                f"Raw Z2_RAIL_BUS peak {l13.get('s31TurnaroundPeak24')} exceeds int24 full-scale 8,388,607 prior to Galois DAC regulation.",
                True,
                "^ incline interval bounds regulate composite rail sums <= 8,388,607.",
            )
        )

    return findings


def audit_view_selects_and_shortcuts() -> List[Dict[str, Any]]:
    findings: List[Dict[str, Any]] = []
    if not (RESEARCH_ROOT / "apps").is_dir():
        return findings

    # Known XX1 bitfield <select> bindings in Music Lab view.html -> expected bit width
    music_view = RESEARCH_ROOT / "apps" / "music_lab" / "view.html"
    if music_view.is_file():
        m_html = music_view.read_text(encoding="utf-8")
        selects: Dict[str, List[str]] = {}
        for sm in HTML_SELECT_BLOCK_RE.finditer(m_html):
            sid = sm.group("id")
            vals = [om.group("val") for om in HTML_OPTION_VAL_RE.finditer(sm.group("body"))]
            selects[sid] = vals

        expected_domains = [
            ("selTfBodyWood", 8, "TF1.bodyWood (3-bit 0..7)"),
            ("selTfMidBite", 8, "TF1.midBite (3-bit 0..7)"),
            ("selDistDrive", 8, "DX1.driveIdx (3-bit 0..7)"),
        ]
        for sel_id, span, label in expected_domains:
            if sel_id in selects:
                present = {int(v) for v in selects[sel_id] if v.isdigit()}
                missing = [k for k in range(span) if k not in present]
                if missing:
                    findings.append(
                        make_finding(
                            "PASS4_FOUR_CHANNEL_SEAMS",
                            "HIGH",
                            "VIEW_SELECT_DOMAIN_GAP",
                            f"../dqf-research/apps/music_lab/view.html#{sel_id}",
                            f"{label} <select> is missing integer <option> steps {missing}, silently corrupting presets/profiles on load.",
                            True,
                            "# lattice u3 field in .dqf emits complete 0..7 <option> tags directly from one schema.",
                        )
                    )

        if 'id="inpSx1PatchHex"' in m_html and 'value="MX1C2009C9F"' in m_html:
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "PREFILLED_URL_HASH_CLOBBER",
                    "../dqf-research/apps/music_lab/view.html#inpSx1PatchHex",
                    "Pre-filled value='MX1C2009C9F' is pushed into #dqf= slots[0] on unrelated cartridge edits, overwriting tonic/genre/BPM on reload.",
                    True,
                    "> gradient url_wire in .dqf serializes only active user-latched rig slots and suppresses mid-hydration hash writes.",
                )
            )

    # Check data-key collisions & Alt+C deck collision across all 4 studio views
    deck_reserved_alt = {"alt+c", "alt+f"}
    for view_path in sorted((RESEARCH_ROOT / "apps").glob("*/view.html")):
        app_dir = view_path.parent.name
        v_txt = view_path.read_text(encoding="utf-8")
        seen_keys: Dict[str, str] = {}
        for km in HTML_DATA_KEY_RE.finditer(v_txt):
            el_id = km.group("id") or km.group("id2") or ""
            k_raw = (km.group("key") or km.group("key2") or "").strip()
            if not k_raw:
                continue
            k_norm = k_raw.lower()
            if k_norm in deck_reserved_alt:
                findings.append(
                    make_finding(
                        "PASS4_FOUR_CHANNEL_SEAMS",
                        "MEDIUM",
                        "DECK_SHORTCUT_COLLISION",
                        f"../dqf-research/apps/{app_dir}/view.html#{el_id}",
                        f"Element claims data-key='{k_raw}', colliding with Unified Cartridge Deck global shortcut.",
                        True,
                        "dqfc --page checks cross-deck key uniqueness across all mounted deck_slot:true pages.",
                    )
                )
            if len(k_raw) == 1 and k_norm in seen_keys and seen_keys[k_norm] != el_id:
                findings.append(
                    make_finding(
                        "PASS4_FOUR_CHANNEL_SEAMS",
                        "MEDIUM",
                        "CASE_INSENSITIVE_KEY_COLLISION",
                        f"../dqf-research/apps/{app_dir}/view.html",
                        f"Single-letter shortcut '{k_raw}' on #{el_id} collides case-insensitively with #{seen_keys[k_norm]}.",
                        True,
                        "@ lens shortcut table in .dqf enforces case-normalized per-tab key uniqueness.",
                    )
                )
            seen_keys[k_norm] = el_id

    # Check Studio v4 Vault/Bridge RS1 retention & Music Lab (0, 1) falsy limb coercion
    sv4_ctrl = RESEARCH_ROOT / "apps" / "studio_v4" / "controller.js"
    if sv4_ctrl.is_file():
        s_txt = sv4_ctrl.read_text(encoding="utf-8")
        if "function sendActiveVoiceToMusicLab" in s_txt:
            m_fn = re.search(r"(\n[ \t]*)function\s+sendActiveVoiceToMusicLab\s*\([\s\S]*?\1\}", s_txt)
            if m_fn and "rsCode12" not in m_fn.group(0) and "rsPatchHex" not in m_fn.group(0):
                findings.append(
                    make_finding(
                        "PASS4_FOUR_CHANNEL_SEAMS",
                        "HIGH",
                        "BRIDGE_DROPS_ACTIVE_SOCKET_ENGINE",
                        "../dqf-research/apps/studio_v4/controller.js (sendActiveVoiceToMusicLab)",
                        "Send Voice to Music Lab [U] omits rsCode12 / rsPatchHex when engineMode === 3 (RS1) is mounted in #slotTap1Source.",
                        True,
                        "> gradient lab_bridge = handoff(app.music_lab, payload:[tap1_src, vf_eq]) serializes whichever cartridge is mounted in tap1_src.",
                    )
                )
        if "fadeOutSamples: 240" in s_txt and "loopActive" in s_txt:
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "MEDIUM",
                    "LOOP_SEAM_FADE_DROPOUT",
                    "../dqf-research/apps/studio_v4/controller.js (projectRailsViaGaloisDac)",
                    "Hardcodes fadeInSamples:24, fadeOutSamples:240 on Tabs 2..5 L0..L3 renders, carving a 5 ms dropout on continuous/palindrome loops.",
                    True,
                    "/ wedge transport (fade_on_loop: 0) disables buffer-edge fades during active loops.",
                )
            )

    ml_ctrl = RESEARCH_ROOT / "apps" / "music_lab" / "controller.js"
    if ml_ctrl.is_file():
        ml_txt = ml_ctrl.read_text(encoding="utf-8")
        if re.search(r"Number\s*\(\s*crossMotif\.pair\[0\]\s*\)\s*\|\|", ml_txt):
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "FALSY_ZERO_LIMB_BRIDGE_COERCION",
                    "../dqf-research/apps/music_lab/controller.js (crossMotif.pair)",
                    "Number(crossMotif.pair[0]) || 3 treats 0-limb Z[sqrt(2)] coordinates (0, 1) and (1, 0) as falsy, corrupting them to (3, 1) / (1, 2).",
                    True,
                    "> gradient cross-app deserializer uses Number.isSafeInteger(v) without truthy || coercion.",
                )
            )
        if "function collectBarTargetNotesForDojo" in ml_txt:
            m_dojo = re.search(r"(\n[ \t]*)function\s+collectBarTargetNotesForDojo\s*\([\s\S]*?\1\}", ml_txt)
            if m_dojo and ("resolveMelodicRatioWithGravity" not in m_dojo.group(0) or "overdubChannel === 6" not in m_dojo.group(0)):
                findings.append(
                    make_finding(
                        "PASS4_FOUR_CHANNEL_SEAMS",
                        "HIGH",
                        "VOCAL_DOJO_UNTRANSPOSED_TARGETS",
                        "../dqf-research/apps/music_lab/controller.js (collectBarTargetNotesForDojo)",
                        "Computes Vocal Dojo target pitches against home tonic without resolveMelodicRatioWithGravity (up to 498..702 cents off on IV/V chords).",
                        False,
                        "Route VC1 target extraction through M.resolveMelodicRatioWithGravity and exclude overdubChannel === 6 harmonies.",
                    )
                )

    return findings


def audit_standalone_html_deliverables() -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Audit standalone HTML apps (completing the Page-24 standalone sweep mechanically)."""
    findings: List[Dict[str, Any]] = []
    summaries: List[Dict[str, Any]] = []

    candidates = [
        REPO_ROOT / "web" / "an01_z2_dsp_datapath.html",
        REPO_ROOT / "web" / "an02_z2_rollback_physics.html",
        REPO_ROOT / "web" / "an03_z2_special_form_primes.html",
        RESEARCH_ROOT / "web" / "dqf_chess.html",
        RESEARCH_ROOT / "web" / "dqf_orbital_planner.html",
        RESEARCH_ROOT / "web" / "dqf_kinematic_trainer.html",
        RESEARCH_ROOT / "web" / "dqf_spin_bond_scope.html",
        RESEARCH_ROOT / "web" / "dqf_nourish_move.html",
        RESEARCH_ROOT / "web" / "dqf_molecular_workbench.html",
    ]
    for html_path in candidates:
        if not html_path.is_file():
            continue
        rel = f"../{html_path.parent.parent.name}/{html_path.parent.name}/{html_path.name}" if html_path.parent.parent != REPO_ROOT else f"web/{html_path.name}"
        raw = html_path.read_text(encoding="utf-8")
        violations = dqf_static_audit.audit_file(
            html_path,
            strict_float_literals=True,
            check_css_dom=True,
            check_siso_seams=False,
        )
        has_greedy_l02 = ("cand1A" in raw) or ("ia - 1" in raw and "reduceL02" in raw)
        has_verify_hook = ("__DQF_APP_VERIFY__" in raw) or ("runSelfCheck" in raw) or ("DQF.verifyAll" in raw)

        summaries.append(
            {
                "file": rel,
                "staticViolations": len(violations),
                "hasCanonicalL02": not has_greedy_l02,
                "hasSelfVerifyHook": has_verify_hook,
            }
        )
        if violations:
            v0 = violations[0]
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "STANDALONE_STATIC_AUDIT_VIOLATION",
                    f"{rel}:L{v0.line_no}",
                    f"{len(violations)} CORE+UI STRICT violation(s); first={v0.rule_id} ({v0.token})",
                    True,
                    "Recompile standalone deliverable through dqfc / build_standalone.py.",
                )
            )
        if has_greedy_l02:
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "NON_CANONICAL_STANDALONE_L02",
                    rel,
                    "Contains non-canonical greedy +-1 odd reduction instead of Rosetta [L02] Phi_s <-> Psi_d (CLASS-41).",
                    True,
                    "Import canonical [L02] kernel from Rosetta.txt AOT compiler.",
                )
            )

    return findings, summaries


def run_pass4_seams(probe: Dict[str, Any]) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    findings: List[Dict[str, Any]] = []
    p4 = probe.get("pass4", {})

    # 1. Registry socketKind & metadata drift
    for rd in p4.get("registryDrifts", []):
        findings.append(
            make_finding(
                "PASS4_FOUR_CHANNEL_SEAMS",
                "MEDIUM",
                "REGISTRY_SOCKET_KIND_DRIFT",
                f"lexicons/dqf_code_registry.json ({rd['prefix']} / {rd['brickId']})",
                f"{rd['issue']}: live uiSpec='{rd.get('liveUiSpecSocketKind', '')}' vs registry='{rd.get('registrySocketKind', '')}' (CLASS-42).",
                True,
                "dqfc emits lexicons/dqf_code_registry.json directly from _ base (socket: ...) declarations.",
            )
        )

    # 2. Studio v4 GW1 +1 Dial Perturbation & RS1 Corridor Snap Eviction
    sv4 = p4.get("studioV4EngineSeams")
    if sv4:
        if not sv4.get("gw1DialPerturbationAltersTap1Pcm"):
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "DEAD_DIAL_NO_PCM_EFFECT",
                    "app.studio_v4 / dqf.ref_amp (GW1 engineMode === 0)",
                    f"Perturbing all 6 GW1 dials 0->3 produced bit-identical Tap-1 PCM (FNV32={sv4['gw1HashA']} === {sv4['gw1HashB']}).",
                    True,
                    "dqfc > gradient audio_chain wires mounted tap1_src spec into RA1 Tap-1 synthesis & #dqf= hash.",
                )
            )
        if not sv4.get("snapCorridorPreservesEngineMode3"):
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "MEDIUM",
                    "CORRIDOR_SNAP_EVICTS_RS1",
                    "dqf.ref_amp (snapToAcousticCorridor / evolveVoiceFoundryTakes4)",
                    "Calling Corridor Snap [S] with engineMode=3 (RS1) clamps engineMode to 0..2 and evicts RS1.",
                    True,
                    "Derive engineMode range [0..len(tap1_src.allow)] from socket declaration rather than hardcoded 0..2.",
                )
            )

    # 3. UI Playground SOCKET_SAMPLES, classifyBrickCat & undefined handler
    uip = p4.get("uiPlaygroundSeams")
    if uip:
        if uip.get("hasUndefinedPlayTactileWavClick"):
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "HIGH",
                    "UNDEFINED_UI_CALLBACK",
                    "../dqf-research/apps/ui_playground/controller.js (#feelPresetBar)",
                    "Calls undefined playTactileWavClick(528, 45) when Audio: int24 ON is enabled (throws ReferenceError).",
                    True,
                    "Route tactile feedback strictly through bound playTactileCue('ui_tick').",
                )
            )
        for sf in uip.get("socketSampleFaults", []):
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "MEDIUM",
                    "SOCKET_SAMPLE_CONTRACT_FAIL",
                    f"app.ui_playground SOCKET_SAMPLES['{sf['brickId']}']",
                    sf["error"],
                    True,
                    "dqfc auto-generates SOCKET_SAMPLES from each brick's verified datum() / # lattice defaults.",
                )
            )
        misfiled = uip.get("misfiledHostBricks", [])
        if misfiled:
            findings.append(
                make_finding(
                    "PASS4_FOUR_CHANNEL_SEAMS",
                    "LOW",
                    "SOCKET_CATEGORY_MISFILED",
                    "../dqf-research/apps/ui_playground/controller.js (classifyBrickCat)",
                    f"{len(misfiled)} domain bricks fall through to Host/UI filter: {', '.join(misfiled)}",
                    True,
                    "Derive Socket Bench category from brick doc/layer metadata rather than ad-hoc ID regexes.",
                )
            )

    # 4. Unsealed 0000-CRC HTML badges
    unsealed = p4.get("unsealedHtmlBadges", [])
    if unsealed:
        summary = ", ".join(f"{u['token']} ({u['file']} -> {u['reason']})" for u in unsealed)
        findings.append(
            make_finding(
                "PASS4_FOUR_CHANNEL_SEAMS",
                "MEDIUM",
                "VIEW_UNSEALED_CRC_BADGE",
                f"{len(unsealed)} HTML patch badge(s)",
                summary,
                True,
                "dqfc pre-computes Chiral16-sealed datumHex strings at build time (0 '0000' placeholders).",
            )
        )

    # 5. View <select> domains, shortcuts, studio bridges & standalone HTML sweep
    findings.extend(audit_view_selects_and_shortcuts())
    sa_findings, sa_summaries = audit_standalone_html_deliverables()
    findings.extend(sa_findings)

    return findings, sa_summaries


# ============================================================================
# SECTION 3: SELF-TEST & CLI ENTRYPOINT
# ============================================================================

def run_self_test() -> Dict[str, Any]:
    t0 = time.perf_counter_ns()
    symbols = build_rosetta_symbol_table()

    # 1. Verify [L01] Partition of Unity & Pilot Reciprocity
    if sum(symbols["unityBps4"]) != 10000:
        raise AssertionError("L01 unityBps4 sum != 10000")
    if z2_mul((3, 2), (3, -2)) != (1, 0):
        raise AssertionError("Pilot reciprocity (3,2)*(3,-2) != (1,0)")

    # 2. Verify [S20] + [S38] 8-tick exact cancellation (-2, 2)^8 * (3, -2) == (860928, -608768)
    c8 = symbols["s20Cancel8"]
    if c8 != [860928, -608768] or (c8[0] & 1) != 0:
        raise AssertionError(f"Unexpected S20 8-tick cancellation pair: {c8}")

    # Prove 16-tick sliding ring stays bounded inside int24 and preserves dc_a & 1 == u_t & 1!
    dc_a, dc_b = 0, 0
    ring8 = [0] * 8
    stream16 = [20, 19, 18, 17, 20, 15, 14, 13, 20, 11, 20, 9, 20, 7, 20, 5]
    for tick, item in enumerate(stream16):
        old_u = ring8[tick % 8]
        ring8[tick % 8] = item
        dc_a, dc_b = compile_rosetta.py_s20_step_fwd(dc_a, dc_b, item)
        if old_u != 0:
            dc_a -= c8[0] * old_u
            dc_b -= c8[1] * old_u
        if abs(dc_a) > 8388607 or abs(dc_b) > 8388607:
            raise AssertionError(f"Sliding 8-tick S20 exceeded int24 at tick {tick}: ({dc_a}, {dc_b})")
        if (dc_a & 1) != (item & 1):
            raise AssertionError(f"Sliding 8-tick S20 lost parity bit at tick {tick}")

    # 3. Verify Dual-Rail S20 Preload reaches 4142 bps (Band 3) at 8 ticks of amp=20 and 0 bps at DC=(0,0)
    z0 = eval_dual_rail_s20_preload_bps(0, 0)
    pk_a, pk_b = 0, 0
    for _ in range(8):
        pk_a, pk_b = compile_rosetta.py_s20_step_fwd(pk_a, pk_b, 20)
    z_pk = eval_dual_rail_s20_preload_bps(pk_a, pk_b)
    if z0["expectedRealBps"] != 0 or z_pk["expectedRealBps"] != 4142 or z_pk["expectedBand"] != 3:
        raise AssertionError(f"Dual-rail preload calibration fault: z0={z0}, z_pk={z_pk}")

    # 4. Verify [S17] mod 2378 CRT ring properties
    ring = symbols["s17WeylRing"]
    if ring["maxCycle"] != 82 or ring["oddSeedCanReachEven"] or not ring["additiveCoprimeFullPeriod"]:
        raise AssertionError(f"Unexpected S17 Weyl ring CRT structure: {ring}")

    # 5. Verify [S32] C_stem full-adder carry & Rumer_Flip involution across all 8 bit triples
    for s1 in (0, 1):
        for s2 in (0, 1):
            for r2 in (0, 1):
                c_stem = (s1 & s2) | ((s1 ^ s2) & r2)
                ns1, ns2, nr2 = 1 - s1, 1 - s2, 1 - r2
                c_flip = (ns1 & ns2) | ((ns1 ^ ns2) & nr2)
                if c_flip != 1 - c_stem:
                    raise AssertionError("S32 Rumer_Flip involution failed")

    elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
    return {
        "ok": True,
        "elapsedMs": elapsed_ms,
        "rosettaBlocks": symbols["ir"]["totalBlocks"],
        "s20Cancel8": c8,
        "refRealScaledNum8x20": z_pk["refRealScaledNum"],
        "s17MaxCycle": ring["maxCycle"],
    }


def run_full_oracle_audit(only_pass: int = 0, brick_filter: str = "") -> Dict[str, Any]:
    t0 = time.perf_counter_ns()
    symbols = build_rosetta_symbol_table()
    probe = run_node_probe()

    findings: List[Dict[str, Any]] = []
    standalone_summaries: List[Dict[str, Any]] = []

    if only_pass in (0, 1):
        findings.extend(run_pass1_provenance(symbols, probe))
    if only_pass in (0, 2):
        findings.extend(run_pass2_reachability(symbols, probe))
    if only_pass in (0, 3):
        findings.extend(run_pass3_loops_and_bijection(symbols, probe))
    if only_pass in (0, 4):
        p4_findings, standalone_summaries = run_pass4_seams(probe)
        findings.extend(p4_findings)

    if brick_filter:
        bf_low = brick_filter.lower()
        findings = [f for f in findings if bf_low in f["target"].lower() or bf_low in f["evidence"].lower()]

    by_sev = {"HIGH": 0, "MEDIUM": 0, "LOW": 0}
    by_pass: Dict[str, int] = {}
    auto_fix_count = 0
    for f in findings:
        by_sev[f["severity"]] = by_sev.get(f["severity"], 0) + 1
        by_pass[f["passId"]] = by_pass.get(f["passId"], 0) + 1
        if f["dqfcAutoFix"]:
            auto_fix_count += 1

    elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
    return {
        "schema": "DQF-ROSETTA-ORACLE-REPORT-V1",
        "rosettaBanner": symbols["ir"]["banner"],
        "rosettaSha256": symbols["ir"]["sha256"],
        "rosettaBlocks": symbols["ir"]["totalBlocks"],
        "brickCount": probe["brickCount"],
        "standaloneCount": len(standalone_summaries),
        "elapsedMs": elapsed_ms,
        "findingCount": len(findings),
        "dqfcAutoFixCount": auto_fix_count,
        "bySeverity": by_sev,
        "byPass": by_pass,
        "standaloneSummaries": standalone_summaries,
        "findings": findings,
    }


def format_human_report(rep: Dict[str, Any]) -> str:
    lines: List[str] = [
        f"=== DQF ROSETTA.TXT & 4-CHANNEL SEAM AOT ORACLE ({rep['elapsedMs']} ms) ===",
        f"Spec Ground Truth : {rep['rosettaBanner']} ({rep['rosettaBlocks']} blocks, sha256={rep['rosettaSha256'][:12]})",
        f"Targets Audited   : {rep['brickCount']} SISO bricks + 4 modular 4-channel studios + {rep['standaloneCount']} standalone HTML apps",
        (
            f"Findings Summary  : {rep['findingCount']} total "
            f"(HIGH={rep['bySeverity'].get('HIGH', 0)}, MEDIUM={rep['bySeverity'].get('MEDIUM', 0)}, LOW={rep['bySeverity'].get('LOW', 0)}) "
            f"| dqfc Auto-Eliminated={rep['dqfcAutoFixCount']}/{rep['findingCount']}"
        ),
        "",
    ]
    if rep["standaloneSummaries"]:
        clean_sa = sum(1 for s in rep["standaloneSummaries"] if s["staticViolations"] == 0 and s["hasCanonicalL02"])
        lines.append(
            f"Standalone HTML Sweep (Page-24 Completion): {clean_sa}/{len(rep['standaloneSummaries'])} pass CORE+UI STRICT + Canonical [L02]"
        )
        for s in rep["standaloneSummaries"]:
            status = "PASS" if (s["staticViolations"] == 0 and s["hasCanonicalL02"]) else "DRIFT"
            lines.append(
                f"  - [{status}] {s['file']} (staticViolations={s['staticViolations']}, canonicalL02={s['hasCanonicalL02']}, selfVerify={s['hasSelfVerifyHook']})"
            )
        lines.append("")

    for idx, f in enumerate(rep["findings"], start=1):
        auto_tag = "DQFC-AUTO" if f["dqfcAutoFix"] else "PHYSICS-BREAKER"
        lines.append(f"[{idx:02d}] [{f['severity']}] [{f['passId']} :: {f['ruleId']}] [{auto_tag}] {f['target']}")
        lines.append(f"     Evidence   : {f['evidence']}")
        lines.append(f"     Resolution : {f['remediation']}")
    return "\n".join(lines)


def main(argv: Sequence[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Executable Rosetta.txt Ground-Truth & 4-Channel Seam AOT Oracle")
    ap.add_argument("--self-test", action="store_true", help="Run algebraic Rosetta.txt oracle self-tests and exit 0/1")
    ap.add_argument("--audit-all", action="store_true", help="Run all 4 oracle passes across 97 bricks, 4 studios & standalone apps")
    ap.add_argument("--pass", dest="only_pass", type=int, choices=[1, 2, 3, 4], default=0, help="Run a single oracle pass (1..4)")
    ap.add_argument("--brick", type=str, default="", help="Filter findings by brick/app/file substring")
    ap.add_argument("--json", action="store_true", help="Emit machine-readable JSON report")
    ap.add_argument("--strict", action="store_true", help="Exit non-zero if any HIGH/MEDIUM findings remain")
    args = ap.parse_args(argv)

    if args.self_test:
        st = run_self_test()
        if args.json:
            print(json.dumps(st, indent=2))
        else:
            print(
                f"[ROSETTA ORACLE SELF-TEST PASS] {st['rosettaBlocks']} Rosetta.txt blocks verified | "
                f"S20 8-tick cancel={st['s20Cancel8']} | refReal8x20={st['refRealScaledNum8x20']} | "
                f"S17 maxCycle={st['s17MaxCycle']} ({st['elapsedMs']} ms)"
            )
        return 0

    rep = run_full_oracle_audit(only_pass=args.only_pass, brick_filter=args.brick)
    if args.json:
        print(json.dumps(rep, indent=2))
    else:
        print(format_human_report(rep))

    if args.strict and (rep["bySeverity"].get("HIGH", 0) > 0 or rep["bySeverity"].get("MEDIUM", 0) > 0):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
