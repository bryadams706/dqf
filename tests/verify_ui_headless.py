#!/usr/bin/env python3
"""
verify_ui_headless.py — Gear 3 Real `file://` Browser & Mobile Geometry Gate for DQF.

Opens compiled standalone `.html` deliverables over `file://` inside headless Chromium
at both Mobile (`390 x 844`) and Desktop (`1280 x 800`) viewports to verify:
  1. Zero uncaught `pageerror` exceptions and zero `console.error` messages
  2. Live in-browser SISO verification (`__DQF_APP_VERIFY__`, `AN01_API`, `AN02_API`)
  3. Mobile `390 x 844` bounding-box geometry (no crushed checkboxes or squished flex labels
     inside interactive modals such as `#lexiconModal`, and no horizontal root overflow)

If `playwright` is not installed on a machine, skips cleanly with exit code 0 unless
`--require-browser` is passed.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import pathlib
import subprocess
import sys
import time
from typing import Any, Dict, List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


def discover_default_html_targets(include_all_sandboxes: bool = False) -> List[pathlib.Path]:
    candidates = [
        REPO_ROOT / "web" / "an01_z2_dsp_datapath.html",
        REPO_ROOT / "web" / "an02_z2_rollback_physics.html",
        REPO_ROOT / "web" / "an03_z2_special_form_primes.html",
        REPO_ROOT / "research_private" / "web" / "rosetta_solver.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "rosetta_solver.html",
        REPO_ROOT / "research_private" / "web" / "dqf_music_lab.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_music_lab.html",
        REPO_ROOT / "research_private" / "web" / "dqf_ui_playground.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_ui_playground.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_studio_v4.html",
        REPO_ROOT / "research_private" / "web" / "dqf_deck.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_deck.html",
        REPO_ROOT / "research_private" / "web" / "dqf_chess.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_chess.html",
        REPO_ROOT / "research_private" / "web" / "dqf_nourish_move.html",
        REPO_ROOT.parent / "dqf-research" / "web" / "dqf_nourish_move.html",
    ]
    if include_all_sandboxes:
        for sb_dir in [
            REPO_ROOT / "research_private" / "web",
            REPO_ROOT.parent / "dqf-research" / "web",
        ]:
            if sb_dir.is_dir():
                for hp in sorted(sb_dir.glob("*.html")):
                    candidates.append(hp)
                break

    seen_names: set[str] = set()
    targets: List[pathlib.Path] = []
    for p in candidates:
        resolved = p.resolve()
        if resolved.is_file() and resolved.name not in seen_names:
            seen_names.add(resolved.name)
            targets.append(resolved)
    return targets


def verify_single_page(browser: Any, html_path: pathlib.Path) -> str:
    file_url = html_path.as_uri()
    page_errors: List[str] = []
    console_errors: List[str] = []

    context = browser.new_context(viewport={"width": 390, "height": 844})
    page = context.new_page()
    page.on("pageerror", lambda err: page_errors.append(str(err)))
    page.on(
        "console",
        lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
    )

    try:
        page.goto(file_url, wait_until="load", timeout=15000)

        if page_errors:
            raise AssertionError(f"Uncaught pageerror on boot: {page_errors[0]}")
        if console_errors:
            raise AssertionError(f"Console error on boot: {console_errors[0]}")

        boot_info: Dict[str, Any] = page.evaluate(
            """() => {
              const docEl = document.documentElement;
              const overflowPx = Math.round(docEl.scrollWidth - docEl.clientWidth);
              let verifyOk = true;
              let verifyNote = "dom-boot";
              if (typeof window.__DQF_APP_VERIFY__ === "function") {
                const r = window.__DQF_APP_VERIFY__();
                verifyOk = Boolean(r && r.allOk);
                verifyNote = "SISO=" + (r ? r.count : 0);
              } else if (window.AN01_API && typeof window.AN01_API.runSelfCheck === "function") {
                const r = window.AN01_API.runSelfCheck();
                verifyOk = Boolean(r && r.pass);
                verifyNote = "AN01_API";
              } else if (window.AN02_API && typeof window.AN02_API.runSelfCheck === "function") {
                const r = window.AN02_API.runSelfCheck();
                verifyOk = Boolean(r && r.pass);
                verifyNote = "AN02_API";
              } else if (window.AN03_API && typeof window.AN03_API.runSelfCheck === "function") {
                const r = window.AN03_API.runSelfCheck();
                verifyOk = Boolean(r && r.pass);
                verifyNote = "AN03_API";
              }
              return { overflowPx: overflowPx, verifyOk: verifyOk, verifyNote: verifyNote };
            }"""
        )

        if not boot_info.get("verifyOk"):
            raise AssertionError(f"In-browser self-check failed ({boot_info.get('verifyNote')})")

        extra_notes: List[str] = [str(boot_info.get("verifyNote"))]

        # Action-First <= 48 px command bar & #N pinMap check (when ui_studio v2 cmd-bar is mounted)
        cmd_geom: Dict[str, Any] = page.evaluate(
            """() => {
              const hdr = document.querySelector("header.cmd-bar");
              if (!hdr) return { present: false };
              const h = Math.round(hdr.getBoundingClientRect().height);
              const pins = (window.DQF && window.DQF.ui && typeof window.DQF.ui.pinMap === "function")
                ? window.DQF.ui.pinMap().length
                : 0;
              return { present: true, heightPx: h, pinCount: pins, view: document.body.getAttribute("data-dqf-view") || "" };
            }"""
        )
        if cmd_geom.get("present"):
            bar_h = int(cmd_geom.get("heightPx", 0))
            if bar_h > 50:
                raise AssertionError(f"Action-first header.cmd-bar exceeded 48 px ceiling ({bar_h} px)")
            extra_notes.append(f"cmd-bar={bar_h}px/{cmd_geom.get('view')}/{cmd_geom.get('pinCount')}pins")

        # Rosetta-specific mobile modal & 6-subset checkbox bounding-box check at 390x844
        has_lex_btn = page.evaluate("""() => Boolean(document.getElementById("btnLoadLexicon"))""")
        if has_lex_btn:
            badge_text = page.locator("#btnLoadLexicon").inner_text()
            page.click("#btnLoadLexicon")
            modal_geom: Dict[str, Any] = page.evaluate(
                """() => {
                  const modal = document.getElementById("lexiconModal");
                  if (!modal || modal.classList.contains("hidden")) {
                    return { open: false };
                  }
                  const boxes = Array.from(modal.querySelectorAll('input[type="checkbox"]'));
                  const boxWidths = boxes.map((el) => Math.round(el.getBoundingClientRect().width));
                  const textSpans = boxes.map((el) => {
                    const sib = el.nextElementSibling;
                    return sib ? Math.round(sib.getBoundingClientRect().width) : 0;
                  });
                  return {
                    open: true,
                    count: boxes.length,
                    minBoxW: boxWidths.length ? Math.min.apply(null, boxWidths) : 0,
                    maxBoxW: boxWidths.length ? Math.max.apply(null, boxWidths) : 0,
                    minTextW: textSpans.length ? Math.min.apply(null, textSpans) : 0
                  };
                }"""
            )
            if not modal_geom.get("open"):
                raise AssertionError("Rosetta #lexiconModal did not open on click at 390x844")
            if int(modal_geom.get("count", 0)) < 6:
                raise AssertionError(f"Expected 6 embedded Atlas checkboxes, found {modal_geom.get('count')}")
            max_box_w = int(modal_geom.get("maxBoxW", 0))
            min_box_w = int(modal_geom.get("minBoxW", 0))
            min_txt_w = int(modal_geom.get("minTextW", 0))
            if min_box_w < 10 or max_box_w > 32:
                raise AssertionError(
                    f"Mobile checkbox width out of bounds ({min_box_w}..{max_box_w} px; expected 10..32 px)"
                )
            if min_txt_w < 180:
                raise AssertionError(
                    f"Mobile pack label column squished ({min_txt_w} px < 180 px minimum)"
                )
            extra_notes.append(f"390x844 modal={modal_geom['count']} packs ({max_box_w}px chk / {min_txt_w}px txt)")
            if "7799" in badge_text:
                extra_notes.append("7799-stem Atlas")

        # Rosetta Tab-4 @dqf/problem-solver & DQF.registerApp datum check
        slv_info: Dict[str, Any] = page.evaluate(
            """() => {
              const tab4 = document.querySelector('button.tab-btn[data-tab="solver"]');
              if (!tab4 || !document.getElementById("slvStepsBox")) return { present: false };
              tab4.click();
              const app = window.DQF && window.DQF.activeApp;
              if (!app || app.id !== "app.rosetta_solver") return { present: true, ok: false };
              const slv = app.state && app.state.lastSlv;
              const steps = document.querySelectorAll("#slvStepsBox .sub").length;
              const terms = document.querySelectorAll("#slvTerminalsBox .sub").length;
              return {
                present: true,
                ok: Boolean(slv && slv.afterBps < slv.beforeBps && steps === 3 && terms === 4),
                gate: slv ? slv.recommendedGate : "",
                beforeBps: slv ? slv.beforeBps : 0,
                afterBps: slv ? slv.afterBps : 0
              };
            }"""
        )
        if slv_info.get("present"):
            if not slv_info.get("ok"):
                raise AssertionError("Rosetta Tab-4 @dqf/problem-solver verification failed")
            extra_notes.append(f"Tab4={slv_info['gate']}({slv_info['beforeBps']}->{slv_info['afterBps']}bps)")

        # Rosetta Tab-5 @dqf/agent-link 0xDB handshake, Tick-3 breaker, S20 stepRev & ZLQ-12 Tab-1 decode check
        ag_info: Dict[str, Any] = page.evaluate(
            """() => {
              const tab5 = document.querySelector('button.tab-btn[data-tab="agent"]');
              if (!tab5 || !document.getElementById("agLedgerBox")) return { present: false };
              tab5.click();
              const app = window.DQF && window.DQF.activeApp;
              if (!app || !app.state || !Array.isArray(app.state.agentHistory)) return { present: true, ok: false };
              if (app.state.agentHistory.length !== 1 || app.state.agentState.hop !== 1) return { present: true, ok: false };
              const sendBtn = document.getElementById("btnAgSend");
              const revBtn = document.getElementById("btnAgRollback");
              const toDecBtn = document.getElementById("btnAgZ12ToDec");
              sendBtn.click(); sendBtn.click();
              const hopAt3 = app.state.agentState.hop;
              sendBtn.click();
              const badgeAfter4 = (document.getElementById("agHopBadge").textContent || "");
              const blockedAt3 = app.state.agentHistory.length === 3 && badgeAfter4.indexOf("BREAKER") >= 0;
              revBtn.click();
              const rolledBack = app.state.agentHistory.length === 2 && app.state.agentState.hop === 2;
              toDecBtn.click();
              const decOut = (document.getElementById("decOutput").textContent || "");
              return {
                present: true,
                ok: Boolean(hopAt3 === 3 && blockedAt3 && rolledBack && decOut.indexOf("0xDB ZERO-LETTER ZLQ-12 CAUSAL AGENT TURN") >= 0)
              };
            }"""
        )
        if ag_info.get("present"):
            if not ag_info.get("ok"):
                raise AssertionError("Rosetta Tab-5 @dqf/agent-link verification failed")
            extra_notes.append("Tab5=0xDB(Tick3+S20+Z12)")

        # Quick Desktop 1280x800 resize check
        page.set_viewport_size({"width": 1280, "height": 800})
        desk_overflow = int(
            page.evaluate(
                """() => Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)"""
            )
        )
        if desk_overflow > 4:
            raise AssertionError(f"Desktop 1280x800 horizontal overflow ({desk_overflow} px)")

        if page_errors:
            raise AssertionError(f"Uncaught pageerror during UI interaction: {page_errors[0]}")

        return ", ".join(extra_notes)
    finally:
        context.close()


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Gear 3 Headless Chromium file:// & Mobile 390x844 UI Geometry Gate")
    parser.add_argument("files", nargs="*", type=pathlib.Path, help="Optional specific .html files to test")
    parser.add_argument("--all-sandboxes", action="store_true", help="Also boot all dqf-research/web/*.html sandboxes")
    parser.add_argument("--require-browser", action="store_true", help="Fail if Playwright/Chromium is unavailable")
    args = parser.parse_args(argv)

    targets = [p.resolve() for p in args.files if p.is_file()] if args.files else discover_default_html_targets(args.all_sandboxes)
    if not targets:
        print("[DQF UI BENCH SKIP] No HTML targets found.")
        return 0

    cdp_script = pathlib.Path(__file__).resolve().parent / "verify_ui_cdp.js"
    if cdp_script.is_file():
        cdp_cmd = ["node", str(cdp_script)]
        if args.require_browser:
            cdp_cmd.append("--require-browser")
        for t in targets:
            cdp_cmd.append(str(t))
        proc = subprocess.run(cdp_cmd, check=False)
        return proc.returncode

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        if args.require_browser:
            print("[DQF UI BENCH FAIL] Neither verify_ui_cdp.js nor playwright is available.", file=sys.stderr)
            return 1
        print("[DQF UI BENCH SKIP] Browser harness unavailable locally; skipping Gear 3 browser geometry check.")
        return 0

    t0_ms = int(time.monotonic_ns() // 1000000)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        try:
            for html_file in targets:
                summary = verify_single_page(browser, html_file)
                print(f"[DQF UI BENCH PASS] {html_file.name} ({summary})")
        finally:
            browser.close()

    elapsed_ms = int(time.monotonic_ns() // 1000000) - t0_ms
    print(f"[DQF GEAR-3 HEADLESS UI PASS] {len(targets)} standalone file:// app(s) verified at 390x844 & 1280x800 in {elapsed_ms} ms.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
