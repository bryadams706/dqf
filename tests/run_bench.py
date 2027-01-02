#!/usr/bin/env python3
"""
run_bench.py — Unified 3-Tier / 3-Gear DQF Verification & Regression Test Harness.

Verification Cadence Tiers:
  Tier 1 (`--changed`, ~300 ms) : Per-edit incremental SISO check — audits only git-modified
                                  files and runs `.verify()` + seam smoke checks only on
                                  modified `src/*.js` SISO bricks and their direct dependents.
  Tier 2 (`--fast`, ~1200 ms)   : Pre-commit checkpoint — audits all repo files, runs all 42+
                                  SISO brick `.verify()` hooks, 25/25 structural boundary 1-bit
                                  wire heals across all 5 rails, and 128 Weyl property fuzz trials.
  Tier 3 (`--full`, default)    : PR offboarding & release seal — exhaustive 6,016/6,016 1-bit
                                  wire sweep, 2,762 L02 preimages, AN-01..AN-03 2048-bit proofs,
                                  and Gear-3 headless mobile/desktop Chromium geometry gate.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import pathlib
import subprocess
import sys
import time
from typing import Dict, List, Set, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent

# Direct downstream SISO dependency map for incremental `--changed` verification
SISO_IMPACT_MAP: Dict[str, Tuple[str, ...]] = {
    "siso_bus.js": ("z2", "l02", "wire_ecc", "domain_skin", "host.", "ui.lens"),
    "host_bridge.js": ("host.", "sfx_cartridge", "ambient_loop", "vision_peel"),
    "audio_sfx.js": ("sfx_cartridge", "ambient_loop"),
    "ui_lens.js": ("ui.lens",),
    "z2_alu.js": ("z2", "l02", "s20_damper", "lattice", "problem_solver"),
    "prng_weyl.js": ("prng_weyl", "bare_prose"),
    "zint_wasm.js": ("zint", "nafrho", "l02", "wire_ecc", "prime"),
    "nafrho.js": ("nafrho", "wire_ecc", "prime"),
    "l02_tape.js": ("l02", "wire_ecc", "bare_prose"),
    "lattice_cover.js": ("lattice", "env_persona"),
    "vec_expr.js": ("vec_expr",),
    "pll_stencil.js": ("s20_damper", "bare_prose", "agent_turn"),
    "lz62_bundle.js": ("lz62", "pack_", "kinematic_lexicon", "wire_ecc"),
    "domain_skin_data.pack.js": ("pack_domain_skin", "domain_skin", "wire_ecc"),
    "kinematic_lexicon_data.pack.js": ("pack_kinematic_lexicon", "kinematic_lexicon", "bare_prose", "wire_ecc"),
    "bare_prose_data.pack.js": ("pack_bare_prose", "bare_prose", "kinematic_twin", "wire_ecc"),
    "style_harvester_data.pack.js": ("pack_style_harvester", "style_harvester"),
    "kinematic_lexicon.js": ("kinematic_lexicon", "bare_prose", "wire_ecc", "agent_0xdb"),
    "variation_gravity.js": ("variation_gravity", "bare_prose", "kinematic_twin", "wire_ecc"),
    "bare_prose.js": ("bare_prose", "kinematic_twin", "wire_ecc", "agent_0xdb"),
    "kinematic_twin.js": ("kinematic_twin",),
    "domain_skin.js": ("domain_skin", "wire_ecc", "agent_0xdb"),
    "fermat_ecc48.js": ("fermat_ecc48", "q64_canvas"),
    "wire_ecc.js": ("wire_ecc", "problem_solver", "agent_0xdb"),
    "csv_cartridge.js": ("csv_cartridge", "wire_ecc"),
    "problem_solver.js": ("problem_solver", "domain_skin", "wire_ecc"),
    "agent_link.js": ("agent_turn", "agent_0xdb", "dc_manifold", "wire_ecc"),
    "dc_manifold.js": ("dc_manifold_orbit", "dc_manifold"),
    "env_persona.js": ("env_persona_orbit", "env_persona", "pressure_timelapse", "vision_peel"),
    "pressure_timelapse.js": ("pressure_timelapse",),
    "reckless_sculptor.js": ("reckless_sculptor_orbit", "reckless_sculptor", "writers_room"),
    "music_core.js": ("music_core", "osc_rotor", "env_s20", "air_s17", "galois_dac", "lead_vocal", "tone_forge", "music_lattice", "orbital_song"),
    "rosetta_atoms.js": ("osc_rotor", "env_s20", "air_s17", "galois_dac", "rosetta_synth", "sub_transient_air", "sub_periodic_attack", "sub_periodic_sustain", "sub_dual_decay", "base_string", "base_glottis", "base_membrane", "base_plate"),
    "rosetta_seeds.js": ("sub_transient_air", "sub_periodic_attack", "sub_periodic_sustain", "sub_dual_decay", "base_string", "base_glottis", "base_membrane", "base_plate", "poly_string_deck", "vocal_tract_l2", "drum_shell_snare_l2", "bronze_cymbal_l2"),
    "rosetta_bodies.js": ("poly_string_deck", "vocal_tract_l2", "drum_shell_snare_l2", "bronze_cymbal_l2", "l12_amp_cabinet", "s26_timber_room", "s31_band_turnaround"),
    "rosetta_modifiers.js": ("l12_amp_cabinet", "s26_timber_room", "s31_band_turnaround"),
    "wasm_qsp_int24.js": ("wasm_qsp_int24", "tone_forge"),
    "music_arrangement.js": ("guitar_arranger", "orbital_song", "midi_ji"),
    "music_generators.js": ("gravity_baseline", "part_generators", "interest_scanner", "orbital_song"),
    "music_interest.js": ("channel_interest", "interest_scanner", "writers_room", "orbital_song"),
    "music_band_field.js": ("orbital_band_field", "macro_song_form", "orbital_song"),
    "music_full_band.js": ("full_band_kit", "orbital_song"),
    "music_vocal_harmonics.js": ("vocal_harmonics", "orbital_song", "midi_ji"),
    "music_acoustic_unplugged.js": ("acoustic_unplugged", "orbital_song"),
    "music_chamber_palette.js": ("chamber_rock_palette", "orbital_song"),
    "music_harmony_solo.js": ("harmony_solo", "lead_vocal", "orbital_song", "midi_ji"),
    "music_lead_vocal.js": ("lead_vocal", "orbital_song", "midi_ji"),
    "music_guitar_waveguide.js": ("guitar_waveguide", "music_lattice", "orbital_song"),
    "music_guitar_tab.js": ("guitar_tab",),
    "music_vocal_coach.js": ("vocal_coach", "tone_forge"),
    "music_tone_forge.js": ("tone_forge", "music_lattice", "orbital_song"),
    "music_fourier_synth.js": ("fourier_synth", "ref_amp", "vocal_harmonics", "lead_vocal", "cymbal_cartridge", "music_lattice", "orbital_song"),
    "rosetta_synth.js": ("rosetta_synth", "ref_amp", "music_lattice", "orbital_song"),
    "orbital_stacked_voice.js": ("orbital_stacked_voice", "ref_amp", "music_lattice", "orbital_song"),
    "svt_bass.js": ("svt_bass", "ref_amp", "music_lattice", "orbital_song"),
    "music_ref_amp.js": ("ref_amp", "music_lattice", "orbital_song"),
    "music_writers_room.js": ("writers_room", "orbital_song"),
    "music_style_harvester.js": ("style_harvester",),
    "music_qsp_filter.js": ("qsp_filter", "distortion_cartridge", "fx_rack", "cymbal_cartridge", "chord_progression", "music_lattice", "orbital_song"),
    "music_distortion.js": ("distortion_cartridge", "music_lattice", "orbital_song"),
    "music_fx_rack.js": ("fx_rack", "orbital_song"),
    "music_cymbal.js": ("cymbal_cartridge", "music_lattice", "orbital_song"),
    "music_lattice.js": ("music_lattice", "gravity_cartridge", "chord_progression", "genre_cartridge", "song_producer", "orbital_song", "midi_ji", "guitar_tab"),
    "music_gravity.js": ("gravity_cartridge", "genre_cartridge", "song_producer", "orbital_song"),
    "music_chord_progression.js": ("chord_progression", "orbital_song", "midi_ji"),
    "music_genre.js": ("genre_cartridge", "riff_album", "song_producer", "orbital_song", "midi_ji"),
    "music_song_producer.js": ("song_producer", "orbital_song"),
    "music_orbital_song.js": ("orbital_song", "midi_ji", "guitar_tab", "vocal_coach", "tone_forge", "writers_room", "style_harvester"),
    "prime_kernel.js": ("prime",),
    "feedback_seal.js": ("feedback_seal", "ui_q64_trig"),
    "ui_math_q64.js": ("ui_math_q64", "ui_q64_trig"),
    "ui_studio.js": ("ui_q64_trig", "domain_skin"),
    "ui_page_layout.js": ("page_cartridge",),
    "sieve_kitter.js": ("sieve_kitter",),
    "synchro_transmission.js": ("synchro_gear_frame", "synchro_transmission"),
}


def run_step(label: str, cmd: List[str], timings_out: List[Tuple[str, int]]) -> int:
    t0 = int(time.monotonic_ns() // 1000000)
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), check=False)
    dt = int(time.monotonic_ns() // 1000000) - t0
    timings_out.append((label, dt))
    if proc.returncode != 0:
        print(f"[DQF BENCH FAIL] {label} exited with code {proc.returncode} ({dt} ms)", file=sys.stderr)
        return proc.returncode
    return 0


def print_bench_timing_report(mode_lbl: str, timings: List[Tuple[str, int]], total_ms: int) -> None:
    safe_total = max(1, total_ms)
    slowest_name = "none"
    slowest_ms = -1
    print(f"\n=== DQF BENCH TIMING REPORT ({mode_lbl}) ===")
    print(f"  {'Gear / Stage':<52} | {'Time (ms)':>10} | {'Share':>6} | Flag")
    print("  " + ("-" * 80))
    for name, ms in timings:
        pct = (ms * 100) // safe_total
        flag = "[>5s]" if ms >= 5000 else "OK"
        print(f"  {name:<52} | {ms:>7} ms | {pct:>5}% | {flag}")
        if ms > slowest_ms:
            slowest_ms = ms
            slowest_name = name
    print("  " + ("-" * 80))
    slow_pct = (max(0, slowest_ms) * 100) // safe_total
    print(f"  TOTAL: {total_ms} ms | Slowest Gear: {slowest_name} ({slowest_ms} ms, {slow_pct}%)")


def detect_git_changed() -> Tuple[List[str], List[str]]:
    """Returns (touched_audit_files, impacted_brick_tokens) across dqf-private & sibling dqf-research."""
    audit_files: List[str] = []
    seen_paths: Set[str] = set()
    bricks: List[str] = []
    seen_bricks: Set[str] = set()

    def add_brick(tok: str) -> None:
        if tok not in seen_bricks:
            seen_bricks.add(tok)
            bricks.append(tok)

    roots = [REPO_ROOT]
    sib_research = REPO_ROOT.parent / "dqf-research"
    if sib_research.is_dir():
        roots.append(sib_research)

    for root in roots:
        proc = subprocess.run(
            ["git", "-C", str(root), "status", "--porcelain"],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode != 0:
            continue
        for raw_ln in proc.stdout.splitlines():
            if len(raw_ln) < 4:
                continue
            rel = raw_ln[3:].strip()
            if " -> " in rel:
                rel = rel.split(" -> ", 1)[1].strip()
            rel = rel.strip('"')
            fpath = (root / rel).resolve()
            if not fpath.is_file():
                continue
            ext = fpath.suffix.lower()
            if ext in {".js", ".py", ".html", ".css"}:
                fstr = str(fpath)
                if fstr not in seen_paths:
                    seen_paths.add(fstr)
                    audit_files.append(fstr)
            if ext == ".dqf":
                dqf_js = fpath.name.split(".", 1)[0] + ".js"
                if dqf_js in SISO_IMPACT_MAP:
                    for b_tok in SISO_IMPACT_MAP[dqf_js]:
                        add_brick(b_tok)
                else:
                    add_brick("sieve_kitter")
            elif fpath.parent.name == "src" and fpath.name in SISO_IMPACT_MAP:
                for b_tok in SISO_IMPACT_MAP[fpath.name]:
                    add_brick(b_tok)
            elif "rosetta" in fpath.name.lower():
                add_brick("domain_skin")
                add_brick("wire_ecc")
            elif "an03" in fpath.name.lower():
                add_brick("prime")
            elif "an01" in fpath.name.lower() or "an02" in fpath.name.lower():
                add_brick("s20_damper")
            elif "studio_v4" in fpath.name.lower():
                add_brick("ref_amp")

    if not bricks and audit_files:
        add_brick("z2")
        add_brick("domain_skin")
    return audit_files, bricks


def default_audit_targets() -> List[str]:
    targets: List[str] = [
        str(REPO_ROOT / "src"),
        str(REPO_ROOT / "packs"),
        str(REPO_ROOT / "tools"),
        str(REPO_ROOT / "tests"),
        str(REPO_ROOT / "web"),
        str(REPO_ROOT / "python"),
        str(REPO_ROOT / "docs"),
    ]
    for ro_dir in [
        REPO_ROOT / "research_private" / "apps",
        REPO_ROOT.parent / "dqf-research" / "apps",
    ]:
        if ro_dir.is_dir():
            targets.append(str(ro_dir))
            break
    for ro_cand in [
        REPO_ROOT / "research_private" / "web" / "rosetta_solver.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "rosetta_solver.html",
    ]:
        if ro_cand.is_file():
            targets.append(str(ro_cand))
            break
    return targets


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run the 3-Tier / 3-Gear DQF Verification & Regression Test Bench.")
    parser.add_argument("--changed", action="store_true", help="Tier 1 (~300 ms): audit & verify only git-modified files and impacted SISO bricks")
    parser.add_argument("--fast", action="store_true", help="Tier 2 (~1200 ms): whole-repo audit + all SISO bricks + 5-rail boundary heals")
    parser.add_argument("--full", action="store_true", help="Tier 3 (~50 s): full PR offboarding exhaustive 6,016-bit wire sweep + AN-01..03 + UI")
    parser.add_argument("--brick", type=str, default="", help="Targeted single/comma-separated brick check (e.g. --brick=domain_skin,wire_ecc)")
    parser.add_argument("--with-ui", action="store_true", help="Also run Gear 3 headless mobile/desktop browser check in --changed/--fast mode")
    parser.add_argument("--all-sandboxes", action="store_true", help="Include all dqf-research/web/*.html sandboxes in Gear 3")
    args = parser.parse_args(argv)

    t_start = int(time.monotonic_ns() // 1000000)
    gear_timings: List[Tuple[str, int]] = []

    ack_path = REPO_ROOT / ".cache" / "preflight_ack.json"
    if args.changed and not ack_path.is_file():
        print(
            "[DQF PREFLIGHT NOTICE] No .cache/preflight_ack.json receipt found — run `node tools/preflight_context.js <target>` (AGENTS.md Rule 10).",
            file=sys.stderr,
        )

    brick_arg = args.brick.strip()
    if args.changed and not args.full:
        changed_files, changed_bricks = detect_git_changed()
        audit_targets = changed_files if changed_files else [str(REPO_ROOT / "src")]
        if not brick_arg:
            brick_arg = ",".join(changed_bricks) if changed_bricks else "z2"
    else:
        audit_targets = default_audit_targets()

    # Gear 1: Static CORE+UI STRICT + CSS Float + DOM-ID + SISO-Seams Audit
    rc = run_step(
        "Gear_1_Static_CORE+UI_CSS_DOM_SISO_Seams",
        [sys.executable, str(REPO_ROOT / "tools" / "dqf_static_audit.py"), "--check-css-dom", "--check-siso-seams", *audit_targets],
        gear_timings,
    )
    if rc != 0:
        return rc

    # Gear 1B: DQFC Ahead-of-Time (.dqf -> src/*.js) Zero-Drift & Rosetta.txt Proof Gate
    dqfc_path = REPO_ROOT / "tools" / "dqfc.py"
    if dqfc_path.is_file():
        rc = run_step(
            "Gear_1B_DQFC_AOT_Source_Sync",
            [sys.executable, str(dqfc_path), "check"],
            gear_timings,
        )
        if rc != 0:
            return rc

    # Gear 2: Node SISO Bricks + Seam / Fuzzer Verification
    node_cmd = ["node", str(REPO_ROOT / "tests" / "verify_siso_bricks.js")]
    if brick_arg:
        node_cmd.append(f"--brick={brick_arg}")
    elif args.fast and not args.full:
        node_cmd.append("--fast")
    rc = run_step("Gear_2_SISO_Bricks_Seams_&_Property_Fuzz", node_cmd, gear_timings)
    if rc != 0:
        return rc

    if not args.changed and not brick_arg:
        rc = run_step(
            "Gear_2B_Headless_5_Gate_Build_Verifier",
            ["node", str(REPO_ROOT / "tools" / "dqf_build_gate.js")],
            gear_timings,
        )
        if rc != 0:
            return rc
        rc = run_step(
            "Gear_2C_Golden_Wire_&_PCM_Hash_Lock",
            ["node", str(REPO_ROOT / "tools" / "dqf_golden_lock.js")],
            gear_timings,
        )
        if rc != 0:
            return rc
        rc = run_step(
            "Gear_2R_Rosetta_Spec_Golden_Proofs",
            ["node", str(REPO_ROOT / "tests" / "verify_rosetta_spec.js")],
            gear_timings,
        )
        if rc != 0:
            return rc

    # Gear 3: Headless Chromium file:// & Mobile 390x844 Geometry Gate
    run_ui = args.with_ui or (not args.fast and not args.changed and not brick_arg)
    if run_ui:
        ui_cmd = [sys.executable, str(REPO_ROOT / "tests" / "verify_ui_headless.py")]
        if args.with_ui:
            ui_cmd.append("--require-browser")
        if args.all_sandboxes:
            ui_cmd.append("--all-sandboxes")
        rc = run_step("Gear_3_Headless_Chromium_Desktop_&_390x844_UI", ui_cmd, gear_timings)
        if rc != 0:
            return rc

    dt_total = int(time.monotonic_ns() // 1000000) - t_start
    mode_lbl = (
        f"CHANGED({brick_arg})"
        if (args.changed and not args.full)
        else (f"brick={brick_arg}" if brick_arg else ("FAST" if (args.fast and not args.full) else "FULL"))
    )
    print_bench_timing_report(mode_lbl, gear_timings, dt_total)
    print(f"[DQF BENCH ALL PASS] Mode={mode_lbl} completed cleanly in {dt_total} ms.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
