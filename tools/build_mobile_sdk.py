#!/usr/bin/env python3
"""
build_mobile_sdk.py — Zero-Drift Gemini Mobile Developer SDK Generator & Drive Sync.

Generates 100% live, code-derived reference packs in `.cache/mobile_sdk/` and
delta-syncs them to the dedicated `DQF - Gemini Mobile SDK` Google Drive folder
(`1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF`) so Mobile Gemini (Web/App/Gems/NotebookLM)
can build, extend, or debug DQF 4-channel cartridges and standalone `.html`
studios with zero stale documentation, zero guessed `DQF.ui.*` option keys, and
zero kernel/lexicon context bloat:

  00_README_FOR_MOBILE_GEMINI.md
  01_DQF_Gemini_Mobile_Primer.md
  02_DQF_Live_SISO_Catalog_and_UI_API.md  (auto-generated from DQF.catalog(), ui_studio.js, workbench.css)
  03_DQF_4Channel_Cartridge_Template.md   (canonical 4-channel defineBrick + bindPort + registerApp skeleton)
  04_Source_Rosetta_Studio.txt            (kernel-free canonical 4-channel source)
  05_Source_Music_Lab_2_3.txt             (kernel-free canonical 4-channel source)
  06_Source_UI_Playground.txt             (kernel-free canonical 4-channel source)

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import os
import pathlib
import re
import subprocess
import sys
from typing import Any, Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
SDK_OUT_DIR = REPO_ROOT / ".cache" / "mobile_sdk"
SDK_CACHE_FILE = REPO_ROOT / ".cache" / "mobile_sdk_sync_hashes.json"
DEFAULT_SDK_DRIVE_FOLDER_ID = "1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF"
MOBILE_HTML_DRIVE_FOLDER_ID = "1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP"

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import sync_drive_html  # noqa: E402

UI_KEYS_RE = re.compile(r"var\s+(KEYS_[A-Z0-9_]+)\s*=\s*\[([^\]]*)\]\s*;")
UI_API_BLOCK_RE = re.compile(r"var\s+uiApi\s*=\s*\{([\s\S]*?)\};")
UI_API_KEY_RE = re.compile(r"^\s*([A-Za-z0-9_]+)\s*:", re.MULTILINE)
CSS_ROOT_RE = re.compile(r":root\s*\{([\s\S]*?)\}")
CSS_VAR_RE = re.compile(r"(--[a-z0-9-]+)\s*:\s*([^;]+);")


def query_live_siso_catalog() -> Dict[str, Any]:
    inspector = REPO_ROOT / "tools" / "inspect_siso_catalog.js"
    proc = subprocess.run(
        ["node", str(inspector), "--json", "--with-apps"],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"inspect_siso_catalog.js failed: {proc.stderr.strip() or proc.stdout.strip()}")
    data = json.loads(proc.stdout)
    if not isinstance(data, dict):
        raise RuntimeError("Unexpected JSON payload from inspect_siso_catalog.js")
    return data


def extract_ui_studio_contract() -> Tuple[List[str], List[Tuple[str, List[str]]]]:
    ui_text = (REPO_ROOT / "src" / "ui_studio.js").read_text(encoding="utf-8")
    methods: List[str] = []
    m_api = UI_API_BLOCK_RE.search(ui_text)
    if m_api:
        for km in UI_API_KEY_RE.finditer(m_api.group(1)):
            methods.append(km.group(1))

    key_map_names = {
        "KEYS_INIT_THEME": "DQF.ui.initTheme(opts)",
        "KEYS_INIT_VIEWS": "DQF.ui.initViews(opts)",
        "KEYS_INIT_PIN": "DQF.ui.initPinOverlay(opts)",
        "KEYS_INIT_SHORTCUTS": "DQF.ui.initShortcuts(opts)",
        "KEYS_MOUNT_ECC": "DQF.ui.mountEccStrip(opts)",
        "KEYS_ORBIT_VP": "DQF.ui.createOrbitViewport(opts)",
        "KEYS_PRELOAD_GAUGE": "DQF.ui.mountPreloadGauge(opts)",
    }
    whitelists: List[Tuple[str, List[str]]] = []
    for km in UI_KEYS_RE.finditer(ui_text):
        const_name = km.group(1)
        raw_items = km.group(2)
        parsed_keys = [s.strip().strip('"').strip("'") for s in raw_items.split(",") if s.strip()]
        whitelists.append((key_map_names.get(const_name, const_name), parsed_keys))
    return methods, whitelists


def extract_workbench_css_tokens() -> List[Tuple[str, str]]:
    css_text = (REPO_ROOT / "src" / "skins" / "workbench.css").read_text(encoding="utf-8")
    m_root = CSS_ROOT_RE.search(css_text)
    if not m_root:
        return []
    return [(vm.group(1), vm.group(2).strip()) for vm in CSS_VAR_RE.finditer(m_root.group(1))]


def build_readme_md(brick_count: int, app_count: int) -> str:
    return "\n".join(
        [
            "# DQF — Gemini Mobile Developer SDK (Zero-Drift Live Pack)",
            "",
            "This folder is **auto-generated directly from the live `dqf-private` & `dqf-research` source tree** by `tools/build_mobile_sdk.py` on every standalone build so Mobile Gemini chats, Gems, and NotebookLM sessions never read drifted contracts or truncated ~900 KB compiled HTML files.",
            "",
            "## Folder Contents & When to Read Each File",
            "",
            "| File | Purpose |",
            "| :--- | :--- |",
            "| `01_DQF_Gemini_Mobile_Primer.md` | Mathematical & architectural primer: `Z[sqrt(2)]` integer pairs `(a, b)`, `L02` `P0..P7` codec, `S20` 24-bit 8-tap damper, `Chiral16` 1-bit wire healing, and Rung 7A 15-Op Bilingual Term Bridge. |",
            f"| `02_DQF_Live_SISO_Catalog_and_UI_API.md` | **Live machine-extracted API contract**: all `{brick_count}` `DQF.defineBrick` SISO ports (`requires`, `optional`, `.ops`, `in`/`out`), all `{app_count}` `DQF.registerApp` cartridges, exact `DQF.ui.*` `assertKnownKeys` option whitelists, and `workbench.css` CSS tokens & responsive view-tier classes. |",
            "| `03_DQF_4Channel_Cartridge_Template.md` | Copy-pasteable 4-channel (`template.html`, `data.js`, `view.html`, `controller.js`) starter blueprint for creating or extending a DQF Studio cartridge that compiles to both standalone `file://` `.html` and the unified `dqf_deck.html` shell. |",
            "| `04_Source_Rosetta_Studio.txt` | Kernel-free 4-channel canonical source of **DQF Rosetta Studio** (`rosetta_solver`). |",
            "| `05_Source_Music_Lab_2_3.txt` | Kernel-free 4-channel canonical source of **DQF Music Lab 2.3** (`dqf_music_lab`, plus `src/music_lattice.js` summary). |",
            "| `06_Source_UI_Playground.txt` | Kernel-free 4-channel canonical source of **DQF UI & Control Playground** (`dqf_ui_playground`). |",
            "",
            "*(Compiled single-file `.html` deliverables ready to open on mobile live in sibling Google Drive folder **`DQF - Mobile HTML`** `1uuWkDTa2sq19NQ0tBYoOlfJx3dazyZOP`.)*",
            "",
            "## Non-Negotiable `CORE+UI STRICT` Invariants (`tools/dqf_static_audit.py`)",
            "",
            "1. **Zero Floating-Point & Zero Continuous Math (`ContinuousMath == 0`, `FloatLiteral == 0`):**",
            "   - Never write decimal literals in JS, Python, CSS, or SVG (forbidden: `12.5px`, `0.2s`, `1.5rem`, `rgba(0,0,0,0.4)`, `0.5`).",
            "   - Use integer `px`, `%`, `ms`, `fr`, integer SVG coordinates, and 8-digit `#RRGGBBAA` hex alpha (`#34d39924`).",
            "   - Never call `Math.sqrt`, `Math.sin`, `Math.cos`, `Math.log`, `Math.pow`, `Math.PI`, `Math.SQRT2`, `Math.random`, `parseFloat`, or `.toFixed()`.",
            "2. **Zero Native `BigInt` (`BigInt == 0`) & 53-Bit Square Ceiling:**",
            "   - Never write `123n`, `BigInt(...)`, or `BigUint64Array`. Keep JS `Number` products within `94,906,265^2 <= 2^53 - 1`, or promote to `zint.uleb128` (`Uint32Array` / `WasmALU`).",
            "3. **Zero External Dependencies (`ExternalDeps == 0`):**",
            "   - Every compiled `.html` file must run 100% offline over `file://` with zero `<script src=\"https://...\">`, Google Fonts, or CDN links.",
            "4. **Strict Base (`_`) + Interface (`|`) SISO Port Isolation (`SISO-Seams == 0`):**",
            "   - Inside `src/*.js` bricks, always register with `DQF.defineBrick({ id, requires, optional, doc, datum, create }, installerFn)` (never `DQF.registerBrick`).",
            "   - Inside bricks and app controllers, bind ports once at mount via `D.bindPort(callerId, portId)` or `ports[portId]` / `ports.optional(portId)`—never reach into `DQF.<sibling>` globals or call raw `localStorage` / `FileReader` / `AudioContext` outside `host.*` edge ports.",
            "5. **Strict UI Studio Option Keys & View-Tier Classes (`AUD-01`):**",
            "   - `DQF.ui.*` methods enforce runtime `assertKnownKeys` whitelists (listed verbatim in `02_DQF_Live_SISO_Catalog_and_UI_API.md`).",
            "   - Responsive density classes are `.v-studio-up` and `.v-bench-only` (never legacy `.studio-only` or `.bench-only`).",
            "   - Every `[data-doc=\"key\"]` element must have a matching key in `UI.initSelfDocSpring(topics)` so `UI.auditMount(stageRoot)` passes with `0` faults.",
            "",
        ]
    )


def build_live_catalog_md() -> Tuple[str, int, int]:
    cat = query_live_siso_catalog()
    bricks: List[Dict[str, Any]] = cat.get("bricks", [])
    apps: List[Dict[str, Any]] = cat.get("apps", [])
    ui_methods, ui_whitelists = extract_ui_studio_contract()
    css_tokens = extract_workbench_css_tokens()

    lines: List[str] = [
        "# DQF Live SISO Brick Catalog, `DQF.ui` Whitelists & `workbench.css` Contract",
        "",
        f"> Auto-generated from live code (`{len(bricks)}` SISO bricks, `{len(apps)}` modular studio cartridges).",
        "",
        "## 1. Core `DQF.defineBrick` SISO Port Pinouts (`src/*.js`)",
        "",
        "Bind any port once at brick/app mount via `var port = D.bindPort('app.my_id', '<portId>');` (or `requires: ['<portId>']` inside `DQF.defineBrick`).",
        "- **Codec ports** expose `port.encode(x)` and `port.decode(y)`.",
        "- **Stepper ports** expose `port.stepFwd(s)` and `port.stepRev(s)`.",
        "- **Domain helpers** live on frozen `port.ops.<method>(...)`.",
        "",
        "| Port ID | Kind | `requires` | `optional` | Summary |",
        "| :--- | :--- | :--- | :--- | :--- |",
    ]
    for b in bricks:
        req = ", ".join(f"`{r}`" for r in b.get("requires", [])) or "—"
        opt = ", ".join(f"`{o}`" for o in b.get("optional", [])) or "—"
        summary = str(b.get("doc", {}).get("summary", "")).replace("|", "\\|")
        lines.append(f"| `{b['id']}` | `{b['kind']}` | {req} | {opt} | {summary} |")

    lines.extend(["", "### Detailed Brick Datasheets (`in` / `out` / `.ops`)", ""])
    for b in bricks:
        doc = b.get("doc", {})
        ops_list = b.get("ops", [])
        ops_str = ", ".join(f"`{k}`" for k in ops_list) if ops_list else "*(pure codec/stepper)*"
        lines.extend(
            [
                f"#### `{b['id']}` (`{b['kind']}`)",
                f"- **Summary:** {doc.get('summary', '')}",
                f"- **Input (`in`):** `{doc.get('in', '')}`",
                f"- **Output (`out`):** `{doc.get('out', '')}`",
                f"- **Requires:** `{b.get('requires', [])}` | **Optional:** `{b.get('optional', [])}`",
                f"- **`port.ops` keys:** {ops_str}",
                "",
            ]
        )

    lines.extend(
        [
            "## 2. Registered Modular App Cartridges (`DQF.registerApp`)",
            "",
        ]
    )
    for a in apps:
        adoc = a.get("doc", {})
        acts = ", ".join(f"`{k}`" for k in a.get("actions", [])) or "—"
        lines.extend(
            [
                f"- **`{a['id']}`** — *{a.get('title', '')}*",
                f"  - Summary: {adoc.get('summary', '')}",
                f"  - Actions (`stepFwd` intents): {acts}",
            ]
        )

    lines.extend(
        [
            "",
            "## 3. `DQF.ui` (`src/ui_studio.js`) Methods & Strict `assertKnownKeys` Whitelists",
            "",
            "**CRITICAL (`AUD-01`):** Passing any option key outside the exact lists below throws an immediate runtime Error during `mount()` and headless verification!",
            "",
            "### Public `DQF.ui` Methods (`NO_UNKNOWN_UI_STUDIO_METHOD` enforced statically)",
            "",
            ", ".join(f"`DQF.ui.{m}`" for m in ui_methods),
            "",
            "### Exact Allowed `opts` Keys per `DQF.ui` Initializer",
            "",
        ]
    )
    for fn_sig, keys in ui_whitelists:
        key_fmt = ", ".join(f"`{k}`" for k in keys)
        lines.append(f"- **`{fn_sig}`**: {key_fmt}")

    lines.extend(
        [
            "",
            "## 4. `src/skins/workbench.css` Tokens, Layout Classes & `#N` Pin Zones",
            "",
            "### `:root` Zero-Float CSS Custom Properties",
            "",
        ]
    )
    for k, v in css_tokens:
        lines.append(f"- `{k}: {v};`")

    lines.extend(
        [
            "",
            "### Canonical Layout, Command-Bar & View-Tier Classes",
            "",
            "- **Responsive Density Tiers (`Alt+1` Focus / `Alt+2` Studio / `Alt+3` Bench):**",
            "  - `.v-studio-up` — hidden in `Focus`, visible in `Studio` and `Bench`.",
            "  - `.v-bench-only` — visible ONLY in `Bench` (deep hex/ZLQ-12/limb diagnostics).",
            "  - *(Never use legacy `.studio-only` or `.bench-only` — blocked by `NO_LEGACY_VIEW_TIER_CLASS`.)*",
            "- **Sticky Command Bar (`<= 760 px` mobile full-width wrap-safe):**",
            "  - `<div class=\"cmd-bar\"><div class=\"wrap cmd-inner\"><div class=\"cmd-cluster\"><nav class=\"cmd-tabs\" role=\"tablist\">...</nav></div><div class=\"cmd-right\">...</div></div></div>`",
            "  - Tab buttons: `<button type=\"button\" class=\"tab-btn active\" data-tab=\"main\" data-pin=\"11\">...</button>`",
            "  - View segmented switch: `<div class=\"view-seg\"><button type=\"button\" class=\"view-btn\" data-dqf-setview=\"focus\">Focus</button>...</div>`",
            "- **Cards, Grids & Buttons:** `.wrap`, `.grid-2`, `.card`, `.card-hd`, `.subbox`, `.btn`, `.btn-em`, `.btn-cy`, `.btn-am`, `.btn-ro`, `.badge`, `.b-em`, `.b-cyan`, `.b-amb`, `.b-rose`, `.mono`, `.hidden`.",
            "- **`#N` Set-of-Mark `data-pin` Zone Convention (`Alt+N` overlay & `#NN` 2-digit key chords):**",
            "  - `00..19` (Zone 0): Header, Skin, Theme, View Tier, Tab Navigation, `#Pins`, `Ctrl+K`.",
            "  - `20..39` (Zone 1): Primary Inputs, Preset Selectors, Core Action Buttons.",
            "  - `40..59` (Zone 2): Canvas Scopes, Output Views, Export / Copy Controls.",
            "  - `60..79` (Zone 3): Bench Diagnostics, 1-Bit `Chiral16` ECC Strip, Self-Check.",
            "",
        ]
    )
    return "\n".join(lines), len(bricks), len(apps)


def build_cartridge_template_md() -> str:
    return "\n".join(
        [
            "# DQF 4-Channel Studio Cartridge Blueprint (`template.html` + `data.js` + `view.html` + `controller.js`)",
            "",
            "Every modern DQF studio separates cleanly into 4 files under `apps/<studio_id>/` (plus `web_vault/templates/<studio_id>.template.html`) so the exact same cartridge compiles into:",
            "1. A 100% offline `file://` single-file `.html` deliverable (`web/<studio_id>.html`), AND",
            "2. A hot-swappable `<template id=\"tpl-app-app.<studio_id>\">` inside the unified **DQF Cartridge Deck** (`web/dqf_deck.html`).",
            "",
            "## Channel 1: `apps/<studio_id>/data.js` (Pure Zero-Float Data & `data-doc` Pull-Tab Topics)",
            "",
            "```javascript",
            "(function initMyStudioData(root) {",
            '  "use strict";',
            "  var D = root.DQF;",
            "  if (!D) return;",
            "  D.myStudioData = {",
            "    PRESETS: [",
            '      { id: "pell_17_12", label: "Anchor (17, 12)", pair: [17, 12] },',
            '      { id: "grad_15_8",  label: "Gradient (15, 8)", pair: [15, 8] }',
            "    ],",
            "    DOC_TOPICS: {",
            "      main_card: {",
            '        title: "Quadrature Stepper",',
            '        l1: "Exact integer-pair state transition in Z[sqrt(2)].",',
            '        l2: "Applies P0..P6 reversible micro-ops with zero floating-point drift.",',
            '        l3: "N(a, b) = a^2 - 2*b^2 invariant across unit steps."',
            "      }",
            "    }",
            "  };",
            "})(typeof globalThis !== \"undefined\" ? globalThis : window);",
            "```",
            "",
            "## Channel 2: `apps/<studio_id>/view.html` (Zero-Float DOM Partial — Mounted Inside `<main>` or Deck `<template>`)",
            "",
            "```html",
            '<header>',
            '  <div class="wrap hdr-row">',
            '    <div class="brand">',
            '      <div class="logo mono">DQF</div>',
            '      <div>',
            '        <h1>My DQF Studio</h1>',
            '        <div class="badges">',
            '          <span class="badge b-em mono" id="myVerifyBadge">SISO Ready</span>',
            '        </div>',
            '      </div>',
            '    </div>',
            '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">',
            '      <select id="hdrSkinSelect" class="btn" data-pin="02" aria-label="Domain Skin"></select>',
            '      <button type="button" class="btn" id="btnTheme" data-pin="04" data-key="Alt+M">Theme</button>',
            '      <button type="button" class="btn" id="btnPins" data-pin="05" data-key="Alt+N">#Pins</button>',
            '      <button type="button" class="btn" id="btnCmdK" data-pin="06" data-key="Ctrl+K">Ctrl+K</button>',
            '    </div>',
            '  </div>',
            '</header>',
            '<div class="cmd-bar">',
            '  <div class="wrap cmd-inner">',
            '    <div class="cmd-cluster">',
            '      <nav class="cmd-tabs" role="tablist" aria-label="Studio Sections">',
            '        <button type="button" class="tab-btn active" data-tab="main" data-pin="11">1. Workspace</button>',
            '        <button type="button" class="tab-btn v-bench-only" data-tab="wire" data-pin="12">2. Wire &amp; ECC</button>',
            '      </nav>',
            '    </div>',
            '    <div class="cmd-right">',
            '      <div class="view-seg" role="group" aria-label="View Density Tier">',
            '        <button type="button" class="view-btn" data-dqf-setview="focus" data-pin="07">Focus</button>',
            '        <button type="button" class="view-btn active" data-dqf-setview="studio" data-pin="08">Studio</button>',
            '        <button type="button" class="view-btn" data-dqf-setview="bench" data-pin="09">Bench</button>',
            '      </div>',
            '    </div>',
            '  </div>',
            '</div>',
            '<main class="wrap" style="margin-top:14px;">',
            '  <section class="card" id="secMain" data-doc="main_card">',
            '    <div class="card-hd"><h2>Exact Z[sqrt(2)] State</h2></div>',
            '    <div style="display:flex;gap:8px;align-items:center;margin-top:8px;">',
            '      <button type="button" class="btn btn-em" id="btnStepFwd" data-pin="21">Step Forward</button>',
            '      <button type="button" class="btn" id="btnStepRev" data-pin="22">Rewind</button>',
            '      <code class="mono" id="outPair">(17, 12)</code>',
            '    </div>',
            '    <div id="myPreloadBox" class="v-studio-up" style="margin-top:12px;"></div>',
            '  </section>',
            '  <section class="card hidden v-bench-only" id="secWire" style="margin-top:14px;">',
            '    <div id="myEccBox"></div>',
            '  </section>',
            '</main>',
            "```",
            "",
            "## Channel 3: `apps/<studio_id>/controller.js` (`D.bindPort` + `D.registerApp` + `UI.auditMount`)",
            "",
            "```javascript",
            "(function initMyStudioController(root) {",
            '  "use strict";',
            "  var D = root.DQF;",
            "  if (!D || typeof D.registerApp !== \"function\") return;",
            "",
            '  var APP_ID = "app.my_studio";',
            '  var l02Port = D.bindPort(APP_ID, "dqf.l02_tape");',
            '  var r5Port  = D.bindPort(APP_ID, "wire.radix5_48");',
            '  var skinPort = D.bindPort(APP_ID, "dqf.domain_skin");',
            "",
            "  D.registerApp({",
            "    id: APP_ID,",
            '    title: "My DQF Studio",',
            "    doc: {",
            '      summary: "Reversible Z[sqrt(2)] cartridge starter demonstrating strict SISO port binding.",',
            '      in: "user intent or preset pair [a, b]",',
            '      out: "L02 gate tape & 48-bit 0xR5 self-healing frame"',
            "    },",
            "    datum: function () {",
            '      return { tab: "main", pair: [17, 12], skin: "ece" };',
            "    },",
            "    actions: {",
            "      STEP_P0: function (state) {",
            "        var p = state.pair;",
            "        return { tab: state.tab, pair: [2 * p[1], p[0]], skin: state.skin };",
            "      }",
            "    },",
            "    mount: function (stageEl, app) {",
            "      var UI = D.ui;",
            "      var Data = D.myStudioData || { DOC_TOPICS: {} };",
            "      var scope = (stageEl && stageEl.querySelector) ? stageEl : document;",
            "      function $(id) { return scope.querySelector(\"[id='\" + id + \"']\") || document.getElementById(id); }",
            "",
            "      var themeCtrl = UI.initTheme({ buttonEl: $(\"btnTheme\"), storageKey: \"dqf_mystudio_theme\" });",
            "      var viewCtrl  = UI.initViews({ defaultView: \"studio\", storageKey: \"dqf_mystudio_view\" });",
            "      var pinCtrl   = UI.initPinOverlay({ buttonEl: $(\"btnPins\"), rootEl: scope, viewCtrl: viewCtrl });",
            "      var shortCtrl = UI.initShortcuts({ paletteBtnEl: $(\"btnCmdK\"), pinCtrl: pinCtrl, viewCtrl: viewCtrl });",
            "      var skinCtrl  = skinPort.ops.bindDomSkin({ selectEl: $(\"hdrSkinSelect\"), defaultSkin: \"ece\" });",
            "      var docCtrl   = UI.initSelfDocSpring(Data.DOC_TOPICS);",
            "      if (docCtrl && stageEl) docCtrl.refreshGrips(stageEl);",
            "      var gauge     = UI.mountPreloadGauge({ containerEl: $(\"myPreloadBox\"), ceilingBps: 4142 });",
            "      var ecc       = UI.mountEccStrip({ containerEl: $(\"myEccBox\"), initialHex: r5Port.encode([17, 12]) });",
            "",
            "      function render() {",
            "        var outEl = $(\"outPair\");",
            "        if (outEl) outEl.textContent = \"(\" + app.state.pair[0] + \", \" + app.state.pair[1] + \")\";",
            "        gauge.update({ loadBps: 1716, streakTicks: 0, taps: [3, -2, 3, -2, 0, 0, 0, 0] });",
            "      }",
            "      var btnFwd = $(\"btnStepFwd\");",
            "      if (btnFwd) btnFwd.addEventListener(\"click\", function () { app.dispatch(\"STEP_P0\"); render(); });",
            "      render();",
            "",
            "      var audit = UI.auditMount(scope);",
            "      var badge = $(\"myVerifyBadge\");",
            "      if (badge) badge.textContent = audit.ok ? \"SISO Verified\" : (\"Fault: \" + audit.faults[0]);",
            "",
            "      return function teardown() {",
            "        shortCtrl.unbind(); pinCtrl.unbind(); viewCtrl.unbind(); themeCtrl.unbind(); skinCtrl.unbind();",
            "        if (ecc && ecc.unbind) ecc.unbind();",
            "      };",
            "    },",
            "    verify: function () {",
            "      var tape = l02Port.encode([17, 12]);",
            "      var back = l02Port.decode(tape);",
            "      return back[0] === 17 && back[1] === 12;",
            "    }",
            "  });",
            "})(typeof globalThis !== \"undefined\" ? globalThis : window);",
            "```",
            "",
        ]
    )


def build_app_source_bundle(title: str, tpl_rel: str, app_dir_rel: str, extra_rels: List[str] | None = None) -> str:
    research_root = REPO_ROOT.parent / "dqf-research"
    if not research_root.is_dir():
        research_root = REPO_ROOT / "research_private"
    if not research_root.is_dir():
        return ""

    parts: List[str] = [
        f"================================================================================",
        f"DQF KERNEL-FREE 4-CHANNEL STUDIO SOURCE BUNDLE: {title}",
        f"(Excludes inlined ~830 KB core kernel & ~147 KB JSON lexicon; see 02_DQF_Live_SISO_Catalog_and_UI_API.md)",
        f"================================================================================",
        "",
    ]
    rel_files: List[Tuple[str, pathlib.Path]] = [
        (tpl_rel, research_root / tpl_rel),
        (f"{app_dir_rel}/data.js", research_root / app_dir_rel / "data.js"),
        (f"{app_dir_rel}/view.html", research_root / app_dir_rel / "view.html"),
        (f"{app_dir_rel}/controller.js", research_root / app_dir_rel / "controller.js"),
    ]
    if extra_rels:
        for er in extra_rels:
            rel_files.append((er, REPO_ROOT / er))

    found_any = False
    for label, fpath in rel_files:
        if not fpath.is_file():
            continue
        found_any = True
        body = fpath.read_text(encoding="utf-8")
        parts.extend(
            [
                f"/* ==================== FILE: {label} ({len(body):,} chars) ==================== */",
                body.rstrip(),
                "",
            ]
        )
    return "\n".join(parts) if found_any else ""


def build_and_sync_mobile_sdk(
    out_dir: pathlib.Path = SDK_OUT_DIR,
    folder_id: str = "",
    sync_drive: bool = True,
    require_gdrive: bool = False,
    force: bool = False,
) -> Tuple[List[pathlib.Path], int]:
    out_dir.mkdir(parents=True, exist_ok=True)
    written: List[pathlib.Path] = []

    def write_if_changed(filename: str, content: str) -> pathlib.Path:
        dest = out_dir / filename
        norm = content.rstrip() + "\n"
        if not dest.is_file() or dest.read_text(encoding="utf-8") != norm:
            dest.write_text(norm, encoding="utf-8")
        written.append(dest)
        return dest

    catalog_md, brick_cnt, app_cnt = build_live_catalog_md()
    write_if_changed("00_README_FOR_MOBILE_GEMINI.md", build_readme_md(brick_cnt, app_cnt))

    primer_src = REPO_ROOT / "docs" / "DQF_GEMINI_MOBILE_PRIMER.md"
    if primer_src.is_file():
        write_if_changed("01_DQF_Gemini_Mobile_Primer.md", primer_src.read_text(encoding="utf-8"))

    write_if_changed("02_DQF_Live_SISO_Catalog_and_UI_API.md", catalog_md)
    write_if_changed("03_DQF_4Channel_Cartridge_Template.md", build_cartridge_template_md())

    studio_specs = [
        (
            "04_Source_Rosetta_Studio.txt",
            "DQF Rosetta Studio (app.rosetta_solver)",
            "web_vault/templates/rosetta_solver.template.html",
            "apps/rosetta_solver",
            [],
        ),
        (
            "05_Source_Music_Lab_2_3.txt",
            "DQF Music Lab 2.3 (app.music_lab + src/music_lattice.js)",
            "web_vault/templates/music_lab.template.html",
            "apps/music_lab",
            ["src/music_lattice.js"],
        ),
        (
            "06_Source_UI_Playground.txt",
            "DQF UI & Control Playground (app.ui_playground)",
            "web_vault/templates/ui_playground.template.html",
            "apps/ui_playground",
            [],
        ),
    ]
    for out_name, title, tpl_rel, app_rel, extras in studio_specs:
        bundle_txt = build_app_source_bundle(title, tpl_rel, app_rel, extras)
        if bundle_txt:
            write_if_changed(out_name, bundle_txt)

    print(
        f"[DQF MOBILE SDK] Built {len(written)} SDK pack(s) ({brick_cnt} bricks, {app_cnt} apps) -> {out_dir}"
    )

    rc = 0
    if sync_drive:
        target_folder = (
            folder_id.strip()
            or os.environ.get("DQF_DRIVE_SDK_FOLDER_ID", "").strip()
            or DEFAULT_SDK_DRIVE_FOLDER_ID
        )
        rc = sync_drive_html.sync_drive_files(
            paths=written,
            folder_id=target_folder,
            allowed_exts={".md", ".txt"},
            cache_path=SDK_CACHE_FILE,
            label="Mobile-SDK",
            require_gdrive=require_gdrive,
            force=force,
        )
    return written, rc


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build and sync the DQF - Gemini Mobile SDK Google Drive reference pack.")
    parser.add_argument("--out-dir", type=pathlib.Path, default=SDK_OUT_DIR, help="Local output directory for generated SDK files")
    parser.add_argument("--folder-id", type=str, default="", help="Override Google Drive folder ID")
    parser.add_argument("--no-drive-sync", action="store_true", help="Generate local SDK files without uploading to Google Drive")
    parser.add_argument("--force", action="store_true", help="Force upload all SDK files even if SHA-256 matches local cache")
    parser.add_argument("--require-gdrive", action="store_true", help="Fail if gdrive CLI is missing or Drive upload fails")
    args = parser.parse_args(argv)

    _files, rc = build_and_sync_mobile_sdk(
        out_dir=args.out_dir,
        folder_id=args.folder_id,
        sync_drive=not args.no_drive_sync,
        require_gdrive=args.require_gdrive,
        force=args.force,
    )
    return rc


if __name__ == "__main__":
    sys.exit(main())
