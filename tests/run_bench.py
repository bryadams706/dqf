#!/usr/bin/env python3
"""
run_bench.py — Unified 3-Gear DQF Verification & Regression Test Harness.

Gears:
  Gear 1 (<50 ms) : Static Architectural & CSS/DOM-ID Gate (`tools/dqf_static_audit.py --check-css-dom`)
  Gear 2 (~1.2 s) : SISO Brick Seams & `@dqf/prng-weyl` Property Fuzzer (`tests/verify_siso_bricks.js`)
                    (`--fast` or `--brick=<id>` for rapid inner-loop; default/`--full` for all 12 suites)
  Gear 3 (~1.5 s) : Real Headless Chromium `file://` Boot & Mobile `390x844` Bounding-Box Gate
                    (`tests/verify_ui_headless.py`; skipped in `--fast` unless `--with-ui` is passed)

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import pathlib
import subprocess
import sys
import time
from typing import List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


def run_step(label: str, cmd: List[str]) -> int:
    t0 = int(time.monotonic_ns() // 1000000)
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), check=False)
    dt = int(time.monotonic_ns() // 1000000) - t0
    if proc.returncode != 0:
        print(f"[DQF BENCH FAIL] {label} exited with code {proc.returncode} ({dt} ms)", file=sys.stderr)
        return proc.returncode
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run the 3-Gear DQF Verification & Regression Test Bench.")
    parser.add_argument("--fast", action="store_true", help="Fast inner-loop check (Gear 1 + Gear 2 --fast, ~1.3 s)")
    parser.add_argument("--brick", type=str, default="", help="Targeted single-brick check (e.g. --brick=lexicon, ~300 ms)")
    parser.add_argument("--with-ui", action="store_true", help="Also run Gear 3 headless mobile/desktop browser check in --fast mode")
    parser.add_argument("--all-sandboxes", action="store_true", help="Include all dqf-research/web/*.html sandboxes in Gear 3")
    args = parser.parse_args(argv)

    t_start = int(time.monotonic_ns() // 1000000)

    # Gear 1: Static CORE+UI STRICT + CSS Float + DOM-ID Audit
    audit_targets: List[str] = [
        str(REPO_ROOT / "src"),
        str(REPO_ROOT / "tools"),
        str(REPO_ROOT / "tests"),
        str(REPO_ROOT / "web"),
    ]
    for ro_cand in [
        REPO_ROOT / "research_private" / "web" / "rosetta_solver.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "rosetta_solver.html",
    ]:
        if ro_cand.is_file():
            audit_targets.append(str(ro_cand))
            break

    rc = run_step(
        "Gear 1 (Static CORE+UI STRICT + CSS + DOM-ID Gate)",
        [sys.executable, str(REPO_ROOT / "tools" / "dqf_static_audit.py"), "--check-css-dom", *audit_targets],
    )
    if rc != 0:
        return rc

    # Gear 2: Node SISO Bricks + @dqf/prng-weyl Property Fuzzer
    node_cmd = ["node", str(REPO_ROOT / "tests" / "verify_siso_bricks.js")]
    if args.brick:
        node_cmd.append(f"--brick={args.brick}")
    elif args.fast:
        node_cmd.append("--fast")
    rc = run_step("Gear 2 (SISO Seams & @dqf/prng-weyl Property Fuzzer)", node_cmd)
    if rc != 0:
        return rc

    # Gear 3: Headless Chromium file:// & Mobile 390x844 Geometry Gate
    if (not args.fast and not args.brick) or args.with_ui:
        ui_cmd = [sys.executable, str(REPO_ROOT / "tests" / "verify_ui_headless.py")]
        if args.all_sandboxes:
            ui_cmd.append("--all-sandboxes")
        rc = run_step("Gear 3 (Headless Chromium file:// & 390x844 Mobile UI Gate)", ui_cmd)
        if rc != 0:
            return rc

    total_ms = int(time.monotonic_ns() // 1000000) - t_start
    mode_lbl = f"brick={args.brick}" if args.brick else ("FAST" if args.fast else "FULL 3-GEAR")
    print(f"[DQF BENCH ALL PASS] Mode={mode_lbl} completed cleanly in {total_ms} ms.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
