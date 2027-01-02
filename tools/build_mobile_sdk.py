#!/usr/bin/env python3
"""
build_mobile_sdk.py — Zero-Drift Gemini Mobile Developer SDK Generator & Drive Sync.

Generates 100% live, code-derived reference packs in `.cache/mobile_sdk/` and
delta-syncs them to the dedicated `DQF - Gemini Mobile SDK` Google Drive folder
(`1H7FZ5LsBiohIBxybZJh8JOyVnZUuKSVF`) so Mobile Gemini (Web/App/Gems/NotebookLM)
can build, extend, or debug DQF 4-channel cartridges and standalone `.html`
studios with zero stale documentation, zero guessed `DQF.ui.*` option keys, and
zero kernel/lexicon context bloat:

  00_README_FOR_MOBILE_GEMINI.md          (deliverable format contract: .dqf AOT vs 4-channel UI + file index)
  01_DQF_Gemini_Mobile_Primer.md
  01A_DQF_Rosetta_Ground_Truth.txt        (verbatim 277-line / 98-section docs/DQF - Rosetta.txt _dqf 7.1 executable spec)
  02_DQF_Live_SISO_Catalog_and_UI_API.md  (auto-generated from DQF.catalog(), ui_studio.js, workbench.css)
  02B_Mobile_1Page_Guardrail_Card.md      (1-page .dqf deliverable fence, CLASS-01..66, ROSETTA-ENCODE & orbital-duplex card)
  03_DQF_4Channel_Cartridge_Template.md   (canonical Channel-0 v3 .cart.dqf/.base.dqf + 4-channel UI-SISO skeleton)
  04_Source_Rosetta_Studio.txt            (kernel-free canonical 4-channel source)
  05A_Digest_Music_Lab_State_and_DOM_IDs.md (fast 1-read state/DOM/pin & 31-cartridge hex digest)
  05_Source_Music_Lab_2_3.txt             (kernel-free canonical 4-channel source)
  06_Source_UI_Playground.txt             (kernel-free canonical 4-channel source)
  07_Source_Studio_v4.txt                 (kernel-free Studio v4 + L0..L3 wave stack + SB1 sieve_kitter)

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
        "KEYS_INIT_DEBUG": "DQF.ui.initDebugInspector(opts)",
        "KEYS_MOUNT_ECC": "DQF.ui.mountEccStrip(opts)",
        "KEYS_ORBIT_VP": "DQF.ui.createOrbitViewport(opts)",
        "KEYS_PRELOAD_GAUGE": "DQF.ui.mountPreloadGauge(opts)",
        "KEYS_FEEDBACK_STRIP": "DQF.ui.mountFeedbackStrip(opts)",
        "KEYS_CARTRIDGE_SLOT": "DQF.ui.mountCartridgeSlot(opts)",
        "KEYS_PAGE_MODULES": "DQF.ui.mountPageModules(opts)",
        "KEYS_WORKSPACE_UNDO": "DQF.ui.initWorkspaceUndo(opts)",
        "KEYS_WAVE_MICROSCOPE": "DQF.ui.mountWaveMicroscope(opts)",
        "KEYS_TRANSPORT_STRIP": "DQF.ui.mountTransportStrip(opts)",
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


def build_readme_md(brick_count: int, app_count: int, unit_count: int = 128, js_mod_count: int = 60) -> str:
    return "\n".join(
        [
            "# DQF — Gemini Mobile Developer SDK (Zero-Drift Live Pack)",
            "",
            "This folder is **auto-generated directly from the live `dqf-private` & `dqf-research` source tree** by `tools/build_mobile_sdk.py` on every standalone build so Mobile Gemini chats, Gems, and NotebookLM sessions never read drifted contracts or truncated ~900 KB compiled HTML files.",
            "",
            "## MANDATORY DELIVERABLE FORMAT CONTRACT (`100%` `.dqf` AOT Source-of-Truth — Zero Hand-Edited `src/*.js`)",
            "",
            f"**CRITICAL — READ BEFORE EMITTING ANY CODE:** `100%` of `src/*.js` (`{js_mod_count}/{js_mod_count}` modules) and `packs/*.pack.js` (`4/4` Native Data Packs) are **READ-ONLY `@dqf-generated-from` compiler artifacts** produced by `python tools/dqfc.py` (`RAW_BLOCK == 0`). Direct edits to `src/*.js`, `packs/*.pack.js`, or compiled `web/*.html` are rejected by `tools/dqf_static_audit.py` (`DIRECT_GENERATED_JS_EDIT`) and `python tools/dqfc.py check`.",
            "",
            "| Target Layer / Deliverable Type | AUTHORITATIVE FORMAT TO EMIT (`EDIT / DELIVER THIS`) | READ-ONLY COMPILER OUTPUTS (`NEVER EMIT OR EDIT`) |",
            "| :--- | :--- | :--- |",
            "| **1. `0 deg` Core SISO Bricks, QSP, Solvers & Codecs** (`dqf-private`) | **`dqfc v3` `.dqf` units:** `src/dqf/<name>.cart.dqf` (+ `src/dqf/bases/<name>.base.dqf` & `src/dqf/orbits/<name>.orbit.dqf` when adding a new rail atom; see `03` & `08` + `*.dqf.txt`, `RAW_BLOCK == 0`) | `src/<name>.js`, `web/dqf_core.js` (`@dqf-generated-from` via `python tools/dqfc.py seal` + `compile --verify-rosetta`) |",
            "| **2. `180 deg` Static Native Data Packs** (`dqf-private`) | **`PACK` `.dqf` units:** `src/dqf/packs/<name>.pack.dqf` (`BUNDLE_LZ62` + `Chiral16` `SEAL`) | `packs/<name>.pack.js` (`@dqf-generated-from` via `python tools/dqfc.py`) |",
            "| **3. `90 / 180 / 270 deg` 4-Channel Studio UI Shell** (`dqf-research`) | `apps/<studio>/data.js` (`180 deg` zero-function `@dqf-lz62-bundle`), `apps/<studio>/view.html` (`270 deg` declarative `PG1` DOM), `apps/<studio>/controller.js` (`90 deg` `D.bindPort` + `ui.lens`), `web_vault/templates/<studio>.template.html`, plus `src/dqf/pages/<studio>.page.dqf` & `src/dqf/systems/<studio>.sys.dqf` | Compiled single-file `web/dqf_*.html` & `web/rosetta_solver.html` (`python tools/build_standalone.py`) |",
            "| **4. `Rosetta.txt` Algebraic Discoveries** (`dqf-private`) | Exact `[Sxx :: Title]` clause blocks matching `01A_DQF_Rosetta_Ground_Truth.txt` + integer proof assertions for `tests/verify_rosetta_spec.js` | — |",
            "",
            "- **When designing or upgrading any `0 deg` brick:** Open the matching `*.cart.dqf.txt` file in this folder (or `08_Source_DQF_AOT_Language_and_Units.txt` + Channel 0 of `03_DQF_4Channel_Cartridge_Template.md`) and **write your deliverable directly in `dqfc v3` `.dqf` syntax** (`CARTRIDGE`, `MOUNT_BASE`, `/ wedge`, `@ anchor datum #@(0, 0)`, `~ spectrum`, `> gradient` with `LET / SET / IF / FOR / WHILE_BOUNDED / FLOOR_DIV_POW2 / TRUNC_DIV / STEP_CHAMBER_FWD / STEP_CHAMBER_REV / ASSERT_PORT`, and `! breaker`). Omit or leave a placeholder `SEAL` line—the desktop compiler stamps the exact `BLK:256` `Chiral16` `SEAL` via `python tools/dqfc.py seal`.",
            "- **Only if the user explicitly asks for a quick runnable JS scratchpad prototype in chat:** Stamp line 1 with `/* CONCEPTUAL JS SPEC ONLY — DO NOT WRITE TO src/*.js; TRANSLATE TO src/dqf/<name>.cart.dqf */` and list the target `.cart.dqf` unit + `> gradient` names alongside it so there is zero ambiguity during desktop integration.",
            "",
            "## Folder Contents & When to Read Each File",
            "",
            "| File | Purpose |",
            "| :--- | :--- |",
            "| `01_DQF_Gemini_Mobile_Primer.md` | Mathematical & architectural primer: Rung 0.5 First-Principles Charter (`<rho, u>` half-bit shift origin, `P1..P5`, `Ceilings31/53/63`), `Z[sqrt(2)]` integer pairs `(a, b)`, `L02` `P0..P7` codec, Rung 3B closed bidirectional orbital loops (`[S27]+[S38]+[S89]` symplectic rotors/lifting SVFs + `DQF.duplexOrbit` + `dqf.micro_orbit`), `S20` damper, `Chiral16` 1-bit wire healing, and Rung 7A 15-Op Bilingual Term Bridge. |",
            "| `01A_DQF_Rosetta_Ground_Truth.txt` | **Verbatim 277-line (98-section) executable algebraic ground-truth specification (`docs/DQF - Rosetta.txt`, `_dqf 7.1`)**: `L01..L12` core micro-ops, `[KERNEL]` `[5858, 2426, 1005, 711] bps` unity budget & `Ceilings53`, `[S08..S89]` theorems, and `[L12_EXT_4BAND]` cushion laws. Always slice and synthesize new bricks directly from this file (`ROSETTA-FIRST`). |",
            f"| `02_DQF_Live_SISO_Catalog_and_UI_API.md` | **Live machine-extracted API contract**: all `{brick_count}` `DQF.defineBrick` SISO ports (`rosettaRef`, `pins`, `requires`, `optional`, `.ops`, `in`/`out`), all `{app_count}` `DQF.registerApp` cartridges, exact `DQF.ui.*` `assertKnownKeys` option whitelists, and `workbench.css` CSS tokens & responsive view-tier classes. |",
            "| `02B_Mobile_1Page_Guardrail_Card.md` | **Fast 1-page mobile guardrail card (~16 KB)**: `CLASS-01..66` traps, Rule 14 `ROSETTA-ENCODE` (`ORB-10` Entropy Accounting Ledger), closed bidirectional orbital law (`DQF.duplexOrbit` + `DQF.assertOrbitalPort`), domain-blind Layer-0 atoms, 3-tier 53-bit `Z[sqrt(2)]` sub-ceilings, `UI-02` semantic tokens, and `DQF.ui.*` `assertKnownKeys` cheat card. |",
            "| `03_DQF_4Channel_Cartridge_Template.md` | Copy-pasteable **Channel 0 (`0 deg` `dqfc v3` `*.base.dqf` + `*.cart.dqf` bidirectional orbital `stepper` with `STEP_CHAMBER_FWD/REV` & `ASSERT_PORT`)** and **4-channel (`template.html`, `data.js`, `view.html`, `controller.js` + `*.page.dqf` / `*.sys.dqf` with `PG1` `data-zone` & `ui.lens` `0`-snapshot `stepFwd`/`stepRev` undo)** starter blueprints. |",
            "| `04_Source_Rosetta_Studio.txt` | Kernel-free 4-channel canonical source of **DQF Rosetta Studio** (`rosetta_solver`). |",
            "| `05A_Digest_Music_Lab_State_and_DOM_IDs.md` | **Fast 1-read Music Lab 3.8 summary (~28 KB)**: all DOM `id`s, `data-pin`s, `data-doc` topics, `createMusicDatum()` keys, and `DX1..SB1` `Chiral16` preset hex tables (read this first to save tool steps before opening the full `05_Source` bundle!). |",
            "| `05_Source_Music_Lab_2_3.txt` | Full kernel-free 4-channel canonical source of **DQF Music Lab 3.8** (`dqf_music_lab`, plus `src/music_lattice.js`). |",
            "| `06_Source_UI_Playground.txt` | Kernel-free 4-channel canonical source of **DQF UI & Control Playground** (`dqf_ui_playground`). |",
            "| `07_Source_Studio_v4.txt` | Kernel-free 4-channel canonical source of **DQF Reference Rock Studio v4** (`studio_v4`) + the 4-tier `L0..L3` `Rosetta.txt` wave-processing stack (`rosetta_atoms.js`..`rosetta_modifiers.js`), `RS1` `rosetta_synth.js`, and `SB1` `sieve_kitter.js`. |",
            f"| `08_Source_DQF_AOT_Language_and_Units.txt` | **Complete `.dqf` AOT 9-Tier Unsigned-Rail Grammar (`docs/DQF_LANGUAGE_GRAMMAR.md`) + all `{unit_count}` `Chiral16`-sealed `.dqf` units** (`KERNEL -> EDGE -> PACK -> ORBIT -> MODULE -> BASE -> CARTRIDGE -> PAGE -> SYSTEM`, `100%` `@dqf-generated-from` repo JS coverage) in one consolidated `.txt` bundle for Gems & NotebookLM. |",
            "| `*.kernel.dqf.txt` / `*.edge.dqf.txt` / `*.pack.dqf.txt` / `*.orbit.dqf.txt` / `*.mod.dqf.txt` / `*.base.dqf.txt` / `*.cart.dqf.txt` / `*.page.dqf.txt` / `*.sys.dqf.txt` | **Exact byte-preserving `.txt` exports of every individual `src/dqf/**/*.dqf` unit** (including live `Chiral16` `SEAL` footers) for direct 1-tap mobile Drive viewing and attachment. |",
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
            "4. **`.dqf` AOT Source-of-Truth & Strict Base (`_`) + Interface (`|`) SISO Port Isolation (`RAW_BLOCK == 0`, `SISO-Seams == 0`):**",
            "   - Author every `0 deg` brick as a `CARTRIDGE` in `src/dqf/<name>.cart.dqf` (and `180 deg` packs as `PACK` in `src/dqf/packs/<name>.pack.dqf`) — **never emit or hand-edit `@dqf-generated-from` `src/*.js` or `packs/*.pack.js` files** (`dqfc.py` compiles `.cart.dqf` into `DQF.defineBrick` modules automatically).",
            "   - Inside `.cart.dqf` units, bind sibling ports via `/ wedge myPort = bind(\"<portId>\");` (and inside `90 deg` `apps/<studio>/controller.js`, bind once at mount via `D.bindPort(appId, portId)`)—never reach into `DQF.<sibling>` globals or call raw `localStorage` / `FileReader` / `AudioContext` outside `host.*` edge ports.",
            "5. **Strict UI Studio Option Keys & View-Tier Classes (`AUD-01`):**",
            "   - `DQF.ui.*` methods enforce runtime `assertKnownKeys` whitelists (listed verbatim in `02_DQF_Live_SISO_Catalog_and_UI_API.md`).",
            "   - Responsive density classes are `.v-studio-up` and `.v-bench-only` (never legacy `.studio-only` or `.bench-only`).",
            "   - Every `[data-doc=\"key\"]` element must have a matching key in `UI.initSelfDocSpring(topics)` (with zero native `title` attribute!) so `UI.auditMount(stageRoot)` passes with `0` faults.",
            "6. **Proposal Vetting First & In-Cartridge `doc.guards` (`AGENTS.md` Rules 9–10):**",
            "   - Treat every user snippet, prompt, or `Ingest/` drop as a candidate suggestion—vet every line against `CORE+UI STRICT` and each brick's `doc.guards` (staged `>> 10` shifts, Q20 envelopes > `250 ms`, `\\x22`/`\\x27` regex hygiene, `390 px` mobile header budget) before emitting code; never output non-compliant constructs.",
            "7. **Mandatory `Rosetta.txt`-First Native Synthesis (`ROSETTA-FIRST` / `AGENTS.md` Rule 12):**",
            "   - Always derive new bricks, QSP engines, filters, and solvers directly from `docs/DQF - Rosetta.txt` algebraic primitives (`[KERNEL]` `L01` `[5858, 2426, 1005, 711] bps` unity taps, `L02` `Phi_s` remainder-conserving shifts, `[S20]` reversible dampers, `[S27]+[S38]` `det == 1` symplectic rotors & Chebyshev standing-wave harmonics, `[S17]` `Word_239` quasicrystal scatter, `[L12_EXT_4BAND]` 4-band cushion routers, Line 12 Galois `(a, +-b)` conjugation) rather than integer-wrapping conventional textbook continuous methods.",
            "8. **Closed Bidirectional Orbital Architecture, `DQF.duplexOrbit`, Strict `DQF.assertOrbitalPort` Gates & Domain-Blind Layer-0 Atoms (`ORBITAL-DUPLEX` / `AGENTS.md` Rule 13 / `CLASS-39..41`):**",
            "   - Model waves, control loops, sieves, and state machines as bidirectional orbital transducers (`#@(0,0) <-> Orbit <-> #@(0,0)`: `dqf.orbital_wave_transducer`, `dqf.orbit_couple`, `DQF.duplexLoop`, `DQF.duplexOrbit` where `CLK_beta` `(3,-2)%` `1716 bps` `S20` pilot feedback steers `plantState` and rewinds via `state.dc` with `0` snapshots, and `SB1` `dqf.sieve_kitter` zero-bitmask `dcA % 2` parity sieves).",
            "   - Keep Layer-0 atoms (`src/rosetta_atoms.js`) 100% domain-blind (`ratioNum : ratioDen`, `0` domain nouns, `0` `dqf.music_*` deps, `CLASS-40`) and validate all external port inputs via `DQF.assertOrbitalPort` (`RangeError` on out-of-range integers, floats, `NaN`, or `-0`; `0` silent `clampInt` coercion).",
            "9. **Mandatory `ROSETTA-ENCODE` & Conservation of Entropy (`AGENTS.md` Rule 14 / `CLASS-66` / `ORB-10`):**",
            "   - Whenever asked to **encode, compress, distill, or tighten** DQF code, perform **lossless entropy relocation to `#@(0, 0)`—NEVER feature deletion, code minification, or UI flag bit-packing**: peel `5858 bps` `(2,-1)\\\\` domain nouns & `IF/ELIF` recipes out of `0 deg` into domain-blind `711 bps` `(-7,5)%` `*.orbit.dqf` / `*.base.dqf` chambers; evacuate static entropy to `180 deg` `^ incline` microcode/seed tables or `*.pack.dqf`, dynamic per-tick remainders/receipts to `$` Becklin wires (`0-LSB` `stepRev`), and units/nouns to outer skin adapters; forbid entropy deletion (`[S20]` dual-rate decay, `[S17]` contact air, comb notches, `railB`), double-clipping seams (`CLASS-31`), and deadened defaults; and emit a 4-column **Entropy Accounting Ledger** (`ORB-10`) before editing any `.dqf` unit.",
            "",
        ]
    )


def query_live_l02_music_cheatsheet() -> Dict[str, Any]:
    js_code = (
        "require('./src/siso_bus.js');"
        "require('./src/z2_alu.js');"
        "require('./src/prng_weyl.js');"
        "require('./src/l02_tape.js');"
        "require('./src/zint_wasm.js');"
        "require('./src/nafrho.js');"
        "require('./src/lattice_cover.js');"
        "require('./src/vec_expr.js');"
        "require('./src/pll_stencil.js');"
        "require('./src/lz62_bundle.js');"
        "require('./packs/domain_skin_data.pack.js');"
        "require('./packs/kinematic_lexicon_data.pack.js');"
        "require('./packs/bare_prose_data.pack.js');"
        "require('./packs/style_harvester_data.pack.js');"
        "require('./src/kinematic_lexicon.js');"
        "require('./src/variation_gravity.js');"
        "require('./src/bare_prose.js');"
        "require('./src/kinematic_twin.js');"
        "require('./src/domain_skin.js');"
        "require('./src/fermat_ecc48.js');"
        "require('./src/wire_ecc.js');"
        "require('./src/problem_solver.js');"
        "require('./src/agent_link.js');"
        "require('./src/music_core.js');"
        "require('./src/rosetta_atoms.js');"
        "require('./src/synchro_transmission.js');"
        "require('./src/rosetta_seeds.js');"
        "require('./src/rosetta_bodies.js');"
        "require('./src/wasm_qsp_int24.js');"
        "require('./src/music_fourier_synth.js');"
        "require('./src/rosetta_synth.js');"
        "require('./src/orbital_stacked_voice.js');"
        "require('./src/svt_bass.js');"
        "require('./src/music_arrangement.js');"
        "require('./src/music_generators.js');"
        "require('./src/music_interest.js');"
        "require('./src/music_band_field.js');"
        "require('./src/music_full_band.js');"
        "require('./src/music_vocal_harmonics.js');"
        "require('./src/music_acoustic_unplugged.js');"
        "require('./src/music_chamber_palette.js');"
        "require('./src/music_harmony_solo.js');"
        "require('./src/music_lead_vocal.js');"
        "require('./src/music_guitar_waveguide.js');"
        "require('./src/music_ref_amp.js');"
        "require('./src/music_qsp_filter.js');"
        "require('./src/music_distortion.js');"
        "require('./src/music_fx_rack.js');"
        "require('./src/music_cymbal.js');"
        "require('./src/music_lattice.js');"
        "require('./src/music_gravity.js');"
        "require('./src/music_chord_progression.js');"
        "require('./src/music_genre.js');"
        "require('./src/music_song_producer.js');"
        "require('./src/music_orbital_song.js');"
        "require('./src/music_guitar_tab.js');"
        "require('./src/music_vocal_coach.js');"
        "require('./src/music_tone_forge.js');"
        "require('./src/music_writers_room.js');"
        "require('./src/music_style_harvester.js');"
        "require('./src/ui_page_layout.js');"
        "require('./src/sieve_kitter.js');"
        "require('./src/dc_manifold.js');"
        "require('./src/env_persona.js');"
        "require('./src/reckless_sculptor.js');"
        "const B = globalThis.DQF.bricks;"
        "const Arr = B['dqf.guitar_arranger'].ops;"
        "const Bx = B['dqf.gravity_baseline'].ops;"
        "const M = B['dqf.music_lattice'].ops;"
        "const G = B['dqf.genre_cartridge'].ops;"
        "const P = B['dqf.chord_progression'].ops;"
        "const Dist = B['dqf.distortion_cartridge'].ops;"
        "const Fx = B['dqf.fx_rack'].ops;"
        "const Cym = B['dqf.cymbal_cartridge'].ops;"
        "const Grav = B['dqf.gravity_cartridge'].ops;"
        "const Prod = B['dqf.song_producer'].ops;"
        "const Wx = B['dqf.writers_room'].ops;"
        "const Kx = B['dqf.full_band_kit'].ops;"
        "const Lx = B['dqf.vocal_harmonics'].ops;"
        "const Yx = B['dqf.acoustic_unplugged'].ops;"
        "const Zx = B['dqf.chamber_rock_palette'].ops;"
        "const Hx = B['dqf.harmony_solo'].ops;"
        "const Lv = B['dqf.lead_vocal'].ops;"
        "const Vc = B['dqf.vocal_coach'].ops;"
        "const Gw = B['dqf.guitar_waveguide'].ops;"
        "const Tb = B['dqf.guitar_tab'].ops;"
        "const Tf = B['dqf.tone_forge'].ops;"
        "const Ra = B['dqf.ref_amp'].ops;"
        "const Fs = B['dqf.fourier_synth'].ops;"
        "const Vf = B['dqf.voice_foundry'].ops;"
        "const Rs = B['dqf.rosetta_synth'].ops;"
        "const Ov = B['dqf.orbital_stacked_voice'].ops;"
        "const Sb = B['dqf.sieve_kitter'].ops;"
        "const Tx = B['dqf.synchro_transmission'].ops;"
        "const Dm = B['dqf.dc_manifold'].ops;"
        "const Ex = B['dqf.env_persona'].ops;"
        "const Rx = B['dqf.reckless_sculptor'].ops;"
        "const Ix = B['dqf.channel_interest'].ops;"
        "const Song = B['dqf.orbital_song'].ops;"
        "const intervals = M.CANONICAL_18.map((it, idx) => ({"
        "  bit: idx, name: it.name, pair: it.pair, ratio: it.ratio,"
        "  centsTenths: (it.pair[0]===2 && it.pair[1]===1) ? 12000 : M.centsTenthsFromRatio(it.ratio[0], it.ratio[1])"
        "}));"
        "const progs = P.PROGRESSION_LIBRARY_8.map((pr) => {"
        "  const c0 = P.compileChordProgression(pr.seed, 0);"
        "  return { id: pr.id, seed: pr.seed, style: pr.style, summary: c0.summary, ops: c0.l02Ops };"
        "});"
        "const genres = G.GENRE_LIBRARY_9.map((g) => ({"
        "  id: g.id, title: g.title, tonicHz: g.tonicHz, scaleMask18: g.scaleMask18,"
        "  voicingMode: g.voicingMode, ampProfile: g.ampProfile, drumGroove: g.drumGroove,"
        "  code29Hex: '0x' + (G.encodeCartridge29(g) >>> 0).toString(16).toUpperCase()"
        "}));"
        "const dx1 = Dist.DISTORTION_PRESETS_6.map((p) => ({ id: p.id, hex: Dist.packPatchHex(p) }));"
        "const fx1 = Fx.FX_PRESETS_6.map((p) => ({ id: p.id, hex: Fx.packPatchHex(p) }));"
        "const cy1 = Cym.CYMBAL_PRESETS_6.map((p) => ({ id: p.id, hex: Cym.packPatchHex(p) }));"
        "const gx1 = Grav.GRAVITY_PRESETS_8.map((p) => ({ id: p.id, hex: Grav.packPatchHex(p.spec) }));"
        "const px1 = Prod.PRODUCER_PRESETS_6.map((p) => ({ id: p.id, hex: Prod.packPatchHex(p.spec) }));"
        "const ax1 = Object.entries(Arr.ARRANGER_PRESETS_6).map(([k, p]) => ({ id: p.id || k, hex: Arr.packPatchHex(p.spec || p) }));"
        "const bx1 = Bx.BASELINE_PRESETS_6.map((p) => ({ id: p.id, hex: Bx.packPatchHex(p.spec) }));"
        "const wx1 = Wx.WRITERS_PRESETS_6.map((p) => ({ id: p.id, hex: Wx.packPatchHex(p.spec) }));"
        "const kx1 = Kx.KX_PRESETS_6.map((p) => ({ id: p.id, hex: Kx.packPatchHex(p.spec) }));"
        "const lx1 = Lx.LX_PRESETS_6.map((p) => ({ id: p.id, hex: Lx.packPatchHex(p.spec) }));"
        "const yx1 = Yx.YX_PRESETS_6.map((p) => ({ id: p.id, hex: Yx.packPatchHex(p.spec) }));"
        "const zx1 = Zx.ZX_PRESETS_6.map((p) => ({ id: p.id, hex: Zx.packPatchHex(p.spec) }));"
        "const hx1 = Hx.HX_PRESETS_6.map((p) => ({ id: p.id, hex: Hx.packPatchHex(p.spec) }));"
        "const lv1 = Lv.LV_PRESETS_6.map((p) => ({ id: p.id, hex: Lv.packPatchHex(p.spec) }));"
        "const vc1 = Vc.VC_PRESETS_6.map((p) => ({ id: p.id, hex: Vc.packPatchHex(p.spec) }));"
        "const gw1 = Gw.GW_PRESETS_6.map((p) => ({ id: p.id, hex: Gw.packPatchHex(p.spec) }));"
        "const tb1 = Tb.TB_PRESETS_6.map((p) => ({ id: p.id, hex: Tb.packPatchHex(p.spec) }));"
        "const tf1 = Tf.TF_PRESETS_6.map((p) => ({ id: p.id, hex: Tf.packPatchHex(p.spec) }));"
        "const ra1 = (Ra.RA_PRESETS_8 || []).map((p) => ({ id: p.id, hex: Ra.packPatchHex(p.spec) }));"
        "const fs1 = (Fs.FS_PRESETS_6 || []).map((p) => ({ id: p.id, hex: Fs.packPatchHex(p.spec) }));"
        "const vf1 = (Vf.VF_PRESETS_6 || []).map((p) => ({ id: p.id, hex: Vf.packPatchHex(p.spec) }));"
        "const rs1 = (Rs.RS_PRESETS_6 || []).map((p) => ({ id: p.id, hex: Rs.packPatchHex(p.spec) }));"
        "const ov1 = (Ov.PRESETS || []).map((p) => ({ id: p.id, hex: Ov.packPatchHex(p.spec) }));"
        "const sb1 = (Sb.PRESETS || []).map((p) => ({ id: p.id, hex: Sb.packPatchHex(p.spec) }));"
        "const tx1 = (Tx.TX_PRESETS_4 || Tx.PRESETS || []).map((p) => ({ id: p.id, hex: Tx.packPatchHex(p.spec) }));"
        "const dm1 = (Dm.PRESETS || []).map((p) => ({ id: p.id, hex: Dm.packPatchHex(p.spec) }));"
        "const ex1 = (Ex.PRESETS || []).map((p) => ({ id: p.id, hex: Ex.packPatchHex(p.spec) }));"
        "const rx1 = (Rx.PRESETS || []).map((p) => ({ id: p.id, hex: Rx.packPatchHex(p.spec) }));"
        "const ix1 = Ix.IX_PRESETS_6.map((p) => ({ id: p.id, hex: Ix.packPatchHex(p.spec) }));"
        "const forms = (Song.SONG_FORMS_14 || Song.SONG_FORMS_8).map((f) => ({ id: f.id, label: f.shortTitle || f.title || f.id }));"
        "const songWiringAscii = typeof globalThis.DQF.formatWiringMapAscii === 'function' ? globalThis.DQF.formatWiringMapAscii('dqf.orbital_song') : '';"
        "console.log(JSON.stringify({ intervals, progs, genres, dx1, fx1, cy1, gx1, px1, ax1, bx1, wx1, kx1, lx1, yx1, zx1, hx1, lv1, vc1, gw1, tb1, tf1, ra1, fs1, vf1, rs1, ov1, sb1, tx1, dm1, ex1, rx1, ix1, forms, songWiringAscii }));"
    )
    proc = subprocess.run(
        ["node", "-e", js_code],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"query_live_l02_music_cheatsheet failed: {proc.stderr.strip()}")
    parsed = json.loads(proc.stdout)
    if not isinstance(parsed, dict) or not parsed.get("genres") or not parsed.get("dx1") or not parsed.get("ax1") or not parsed.get("forms"):
        raise RuntimeError("query_live_l02_music_cheatsheet returned empty preset tables for 05A digest")
    return parsed


def build_music_lab_digest_md(cheat: Dict[str, Any], apps_list: List[Dict[str, Any]] | None = None) -> str:
    research_root = REPO_ROOT.parent / "dqf-research"
    if not research_root.is_dir():
        research_root = REPO_ROOT / "research_private"
    view_path = research_root / "apps" / "music_lab" / "view.html"
    data_path = research_root / "apps" / "music_lab" / "data.js"
    ctrl_path = research_root / "apps" / "music_lab" / "controller.js"
    if not view_path.is_file():
        return ""

    view_txt = view_path.read_text(encoding="utf-8")
    dom_ids = sorted(set(re.findall(r'\bid="([^"]+)"', view_txt)))
    pins = sorted(
        re.findall(r'\b(?:id="([^"]+)"[^>]*data-pin="(\d+)"|data-pin="(\d+)"[^>]*id="([^"]+)")', view_txt),
        key=lambda t: int(t[1] or t[2]),
    )
    doc_keys: List[str] = []
    if data_path.is_file():
        doc_keys = re.findall(r'"(music_[a-z0-9_]+)"\s*:', data_path.read_text(encoding="utf-8"))

    datum_block = ""
    if ctrl_path.is_file():
        m_dat = re.search(r"function createMusicDatum\(\)\s*\{[\s\S]*?\n  \}", ctrl_path.read_text(encoding="utf-8"))
        if m_dat:
            datum_block = m_dat.group(0)

    app_titles = [
        f"`{a.get('id')}`: {a.get('title')}"
        for a in (apps_list or [])
        if a.get("id") in ("app.music_lab", "app.studio_v4")
    ]
    lines: List[str] = [
        "# DQF Music Lab & Studio v4 — Compact 1-Read Architecture, State & DOM Digest (`05A`)",
        "",
        *(["- **Live Builds:** " + " • ".join(app_titles), ""] if app_titles else []),
        "> Read this lightweight ~10 KB digest first to design Music Lab features in 1 tool step without loading the full ~400 KB `05_Source` bundle.",
        "",
        "## 1. `app.music_lab` Ground-State Datum (`createMusicDatum()`)",
        "",
        "```javascript",
        datum_block or "// see apps/music_lab/controller.js",
        "```",
        "",
        "## 2. Registered `[data-doc]` Self-Doc Spring Topics (`apps/music_lab/data.js`)",
        "",
        ", ".join(f"`{k}`" for k in doc_keys) or "—",
        "",
        "## 3. Assigned `#N` `data-pin` Controls (Keep New Pins Collision-Free!)",
        "",
    ]
    for id1, p1, p2, id2 in pins:
        lines.append(f"- `#{(p1 or p2)}` -> `#{id1 or id2}`")

    lines.extend(
        [
            "",
            f"## 4. All {len(dom_ids)} DOM Element IDs in `apps/music_lab/view.html`",
            "",
            ", ".join(f"`#{d}`" for d in dom_ids),
            "",
            "## 5. Live 29-Bit Genre Cartridges (`dqf.genre_cartridge`)",
            "",
            "| Genre ID | Tonic Hz | `scaleMask18` | `voicing` | `amp` | `drum` | 29-Bit Hex |",
            "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
        ]
    )
    for g in cheat.get("genres", []):
        lines.append(
            f"| `{g['id']}` | `{g['tonicHz']}` | `{g['scaleMask18']}` | `{g['voicingMode']}` | `{g['ampProfile']}` | `{g['drumGroove']}` | `{g['code29Hex']}` |"
        )
    lines.extend(
        [
            "",
            "## 6. Pre-Verified `Chiral16` Self-Healing Cartridge Hex Codes (`DX1..SB1`) & 14 Whole-Bar Song Forms (`SDK-02`)",
            "",
            "- **`SONG_FORMS_14` IDs:** " + (", ".join(f"`{f['id']}` ({f['label']})" for f in cheat.get("forms", [])) or "—"),
            "- **`DX1` Distortion Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("dx1", [])) or "—"),
            "- **`FX1` FX Rack Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("fx1", [])) or "—"),
            "- **`CY1` B20 Bronze Plate Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("cy1", [])) or "—"),
            "- **`GX1` Dual-Well Gravity Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("gx1", [])) or "—"),
            "- **`PX1` Staged 3-Pass Producer Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("px1", [])) or "—"),
            "- **`AX1` Let-Ring Arranger & 8-Fill Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("ax1", [])) or "—"),
            "- **`BX1` Per-Part Gravity Baseline & Double-Kick Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("bx1", [])) or "—"),
            "- **`WX1` Songwriters' Room & Melody-First 12-Take Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("wx1", [])) or "—"),
            "- **`KX1` Galois Stereo Wall & Drum Articulation Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("kx1", [])) or "—"),
            "- **`LX1` Climax Choir, Gang-Vocal & Formant Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("lx1", [])) or "—"),
            "- **`YX1` Acoustic Dreadnought, Felt-Keys & Dynamic Contrast Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("yx1", [])) or "—"),
            "- **`ZX1` Chamber Strings, Tonewheel Drawbars, Picked Bass & Pluck Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("zx1", [])) or "—"),
            "- **`HX1` Twin-Lead, Counter-Hook, Swell/Chime & L02 Bridge Solo Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("hx1", [])) or "—"),
            "- **`LV1` Rosetta Prosody Lead Vocal, Talkbox & 2-Bar Breathing Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("lv1", [])) or "—"),
            "- **`VC1` Call-and-Response Vocal Dojo, AMDF Strobe & Take-Delta Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("vc1", [])) or "—"),
            "- **`GW1` Sub-Cent Pitch-Locked Dispersive Steel-String Resonator Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("gw1", [])) or "—"),
            "- **`TB1` 6-String Guitar & 4-String Bass DP Tablature Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("tb1", [])) or "—"),
            "- **`TF1` Tone Forge, Algebraic 128-Tap Q14 Tone-Match & Guitar Profiler Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("tf1", [])) or "—"),
            "- **`RA1` Studio v4 3-Tap Reference Amp & Baseline Vault Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("ra1", [])) or "—"),
            "- **`FS1` 24-Bit Analytical Harmonic Synth Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("fs1", [])) or "—"),
            "- **`VF1` Voice Foundry Mid-Scoop/Tilt EQ & Cycle Microscope Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("vf1", [])) or "—"),
            "- **`RS1` Pure Rosetta 3-Seed `[S27]+[S38]` Symplectic Rotor Synth Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("rs1", [])) or "—"),
            "- **`OV1` Clean-Room `strictOrbital` 3-Shell Stacked-Orbit Voice Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("ov1", [])) or "—"),
            "- **`SB1` Zero-Bitmask `[S20]` Parity Sieve, Reverse `Becklin $` BOM Kitter & `F_11` Chiral Tool Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("sb1", [])) or "—"),
            "- **`TX1` Zero-Cross `P0` Synchro-Gearbox & Operational Neutral Pre-Charge Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("tx1", [])) or "—"),
            "- **`DM1` Infinite-Horizon `[S72]` Two-AI `DC-Bias Manifold` Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("dm1", [])) or "—"),
            "- **`EX1` Zero-PII `[S72]` Environment Persona & Coalition Router Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("ex1", [])) or "—"),
            "- **`RX1` `[S19]` Reckless Ignition, Quarter-Wave Bridge & `#@(0,0)` Crafty-Snap Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("rx1", [])) or "—"),
            "- **`IX1` 5-Channel Interest Mixer & S20 Learning Presets:** " + (", ".join(f"`{p['id']}={p['hex']}`" for p in cheat.get("ix1", [])) or "—"),
            "",
        ]
    )
    if cheat.get("songWiringAscii"):
        lines.extend(
            [
                "## 7. Live 8-Bus & Signal-Chain Wiring Schematic (`doc.wiring` • Gate 3W Enforced)",
                "",
                "```text",
                str(cheat["songWiringAscii"]),
                "```",
                "",
            ]
        )
    return "\n".join(lines)


def build_one_page_guardrail_card_md(ui_whitelists: List[Tuple[str, List[str]]]) -> str:
    lines: List[str] = [
        "# DQF 1-Page Mobile Guardrail & Zero-Drift Cheat Card (`02B` • `SDK-02`)",
        "",
        "Read this 1-page card before writing or proposing any `.dqf` unit, 4-channel UI file, or `Rosetta.txt` theorem:",
        "",
        "## 0A. Deliverable Format Fence (`100%` `.dqf` AOT Source-of-Truth & Runtime `SEAL16` Lock — NEVER Propose Edits to `src/*.js`)",
        "- **`0 deg` Bricks & `180 deg` Packs MUST Be Delivered as `.dqf` (`RAW_BLOCK == 0`, Runtime `SEAL16` Enforced):** Every `src/*.js` and `packs/*.pack.js` file is a **read-only `@dqf-generated-from` AOT output** of `python tools/dqfc.py` carrying a runtime `SEAL16` (`LEN + CRC16-CCITT + F257 + F65537`) function-source lock + cross-registry `DQF.registerAotSealManifest` pin — **any 1-byte hand-edit to compiled JS throws `[! DQF RUNTIME TAMPER BREAKER]` at boot**. Always author new or updated `0 deg` bricks in `src/dqf/<name>.cart.dqf` (or clean-room `src/dqf/orbital/<name>.cart.dqf` with `strictOrbital: true`, `<= 350` gradient lines, `0` `.ops.*` DSP side-doors) using `dqfc v3` typed statements (`LET`, `SET`, `IF/ELIF/ELSE`, `FOR ... IN`, `WHILE_BOUNDED`, `FLOOR_DIV_POW2`, `TRUNC_DIV`, `STEP_CHAMBER_FWD/REV`, `ASSERT_PORT`, `! breaker`) — **never emit raw `src/*.js` replacements**.",
        "- **`90/180/270 deg` Studio UI Shell:** Edit `apps/<studio>/{data.js, view.html, controller.js}` + `web_vault/templates/<studio>.template.html` (+ `*.page.dqf` / `*.sys.dqf`), never compiled `web/*.html`.",
        "",
        "## 0B. `Rosetta.txt`-First (`_dqf 7.1`), Closed Bidirectional Orbital Architecture & `ROSETTA-ENCODE` (`AGENTS.md` Rules 12-14 / `CLASS-39..41, 66` / `ORB-01..10`)",
        "- **Closed Bidirectional Loop (`#@(0, 0) <-> Orbit <-> #@(0, 0)`):** DQF is an orbital loop architecture, never a 1-way linear pipeline. Every state transducer (`dqf.orbital_wave_transducer`, `dqf.orbit_couple`, `DQF.duplexLoop`, `DQF.duplexOrbit` where `CLK_beta` `(3,-2)%` `1716 bps` `S20` feedback steers `plantState`, and `SB1` `dqf.sieve_kitter` zero-bitmask `dcA % 2` parity sieves) runs forward (`stepFwd`/`encode`) AND backward (`stepRev`/`decode`) to `0 LSB` with compact delta receipts (`0` state snapshots, `0` lossy `decode()` stub resets) and strict `DQF.assertOrbitalPort` `RangeError` domain bounds (`0` silent `clampInt` input swallowing).",
        "- **`ROSETTA-FIRST` Native Synthesis:** Derive every brick, QSP voice, filter, and solver directly from `docs/DQF - Rosetta.txt` (`_dqf 7.1`, `[KERNEL]` `L01` `[5858, 2426, 1005, 711] bps` unity splits & `Ceilings53`, `L02` `Phi_s` remainder-conserving shifts, `[S20]` reversible dampers, `[S27]+[S38]+[S89]` `det == 1` symplectic rotors, staged `L02` lifting poles & 3-shear triangular SVFs, `[S17]` `Word_239` quasicrystal scatter, `[S44]` 0-bit `Z^4` Householder scatter, `[S50]/[S51]/[S88]` coprime Penning gear & `2^30` Cubic Bernstein 4-shell cascade, `[L12_EXT_4BAND]` 4-band cushion folding, Line 12 Galois `(a, +-b)` conjugation) — never wrap legacy textbook continuous methods in integer casts.",
        "- **`ROSETTA-ENCODE` Conservation of Entropy (`Rule 14` / `CLASS-66` / `ORB-10`):** Encoding/compressing DQF code is **lossless entropy relocation to `#@(0, 0)`—never feature deletion or minification**. Peel `5858 bps` `(2,-1)\\\\` domain nouns/recipes out of `0 deg` into `711 bps` `(-7,5)%` `*.orbit.dqf` / `*.base.dqf` pressure chambers; evacuate static structure to `180 deg` `^ incline` microcode/seed tables, dynamic remainders/receipts to `$` Becklin wires (`0-LSB` `stepRev`), and units/nouns to outer skin adapters; never delete `[S20]` dual-rate decay, `[S17]` contact air, comb notches, `railB`, or outer `L02` prefixes; never cascade two `[L12]` clippers (`CLASS-31`); and always emit the 4-column **Entropy Accounting Ledger** (`ORB-10`) before editing any `.dqf` unit.",
        "",
        "## 1. Hard `CORE+UI STRICT` Invariants (`0` Tolerance)",
        "- **`FloatLiteral == 0` & `ContinuousMath == 0`:** Zero decimals anywhere in JS, CSS, or SVG (use integer `px`, `%`, `ms`, `fr`, `bps`, `tenths`, and 8-digit `#RRGGBBAA` hex alpha; zero `Math.sin/cos/sqrt/log/pow/PI/SQRT2/random`, `parseFloat`, `.toFixed`).",
        "- **`BigInt == 0` & 3-Tier 53-Bit Sub-Ceilings (`CLASS-10`):**",
        "  - Single square `a^2 <= 2^53 - 1`: `|a| <= 94,906,265` (`CEIL_SQ53`)",
        "  - Doubled norm term `2*b^2 <= 2^53 - 1`: `|b| <= 67,108,863` (`CEIL_B_NORM53`)",
        "  - Uniform `Z[sqrt(2)]` product `a*c + 2*b*d`: `max(|a|,|b|,|c|,|d|) <= 54,794,158` (`CEIL_MUL53`) — promote above via `zint.uleb128`!",
        "- **`ExternalDeps == 0` & `Closures == 0`:** 100% offline `file://` execution; zero outer closures inside `DQF.defineBrick` factories.",
        "",
        "## 2. Structural Trap Guards (`CLASS-01..66`)",
        "- **`CLASS-01` (`Int32` Shift Wrap):** Never write `(a * b * c) >> 20` — stage into two `>> 10` shifts: `(((a * b) >> 10) * c) >> 10`.",
        "- **`CLASS-02` (Long Decay Truncation):** Use `Q20` (`1,048,576 == 1`) with `env20 -= Math.max(1, Math.trunc(env20 / tau))` for tails `> 250 ms`.",
        "- **`CLASS-03` (Regex Quote Hygiene):** Never put raw `\"` or `'` inside `/regex/` literals — always write `\\x22` and `\\x27`.",
        "- **`CLASS-04` (Block-Slope Peak Ceiling):** Use the `32x16` (`512`-sample) block-slope envelope + `680`-sample sub-bass hold (`maxPinnedRun <= 2`).",
        "- **`CLASS-05` (`[data-doc]` & Buttons):** Never put `title=\"...\"` on `[data-doc]` elements; every `<button>` must have `type=\"button\"` + bound click listener.",
        "- **`CLASS-06` (`390x844` Mobile Header):** Wrap optional brand prefixes in `<span class=\"hide-xs\">` (`<= 48 px` desktop, `<= 160 px` mobile).",
        "- **`CLASS-09` (Outward IEEE Front Doors):** Zero emojis in `src/*.js` or `AN-01..AN-03`.",
        "- **`CLASS-11` & `CLASS-12` (Audio Consonance):** Zero narrowband crash comb ringing (`corrPermil <= 420`) and zero `< 89`-cent simultaneous stem rubs.",
        "- **`CLASS-17` (Decoder `.code` & Pin Uniqueness):** Every cartridge `decode*` must echo `code: w`; keep `data-pin` numbers unique per scope.",
        "- **`CLASS-18` (`ESSENCE-01` Zero-Echo Fence):** Peel `5858 bps` surface skin (0 proper nouns/lyrics/melodies) and verify 4 gates (Bijection, 1-Bit Heal, Zero-Echo, Weyl Divergence).",
        "- **`CLASS-19` (`SISO-Seams == 0`):** Bind all sibling/UI bricks via `D.bindPort(appId, portId)` (`0` `D.<legacyAlias>` or `D.bricks[...]` reaches; route all host I/O via `host.*`).",
        "- **`CLASS-20` (`0/90/180/270 deg` Quadrature Seams):** Keep `0 deg` `src/*.js` DOM-free, `180 deg` `data.js` function-free (`@dqf-lz62-bundle`), `270 deg` `view.html` script/handler-free, and `XX1` patch prefixes unique (`MX1` for style rigs, `SX1` for SFX).",
        "- **`CLASS-21` (`stepper` Bijection & Pre-Bus Stem Cache):** Every `stepper`/`duplex` brick must satisfy `stepRev(stepFwd(x)) === x` using compact transition deltas (`0` full-state snapshots); run 4:3 subtractive stem diffs strictly on dry pre-bus buffers.",
        "- **`CLASS-24..28` (Band Datum, Cab FIR128 & Live Stem Mixer):** Keep `LV1`/`LX1` defaulted Off on the instrumental guitar-band datum (`CLASS-24`), enforce exact `128`-tap Q14 Cabinet FIRs + zero-click re-pick damping (`CLASS-27`), and keep live WebAudio 8-bus solo/mute sample-locked (`CLASS-28`).",
        "- **`CLASS-29..31` (Latency Budget & Exclusive Signal-Chain Roles):** Keep every `.verify()` `<= 5500 ms` (`CLASS-29`), guard exclusive `doc.wiring` roles (`cabinet_ir`, `console_eq`, `limiter`, `<= 2` un-attenuated `narrow_bp`, `forbidRoles: [\"lfo_chorus\"]` on driven leads — `CLASS-31`).",
        "- **`CLASS-32..34` (Unconditional Chorus Bypass, Pitch-Locked String Loop & Universal `XX1` Contract):** Bypass chorus modulation unconditionally on driven leads (`decayPct < 55`, `CLASS-32`), compensate dispersive string loop + fractional allpass + stiffness delay within `+-3 cents` across `82..880 Hz` (`CLASS-33`), and enforce Universal `XX1` `.encode(spec) -> int`, dual `.decode(int|hex) -> { code, ... }`, and normalized `unpackAndHealPatchHex` across all cartridges (`Gate 3S` / `CLASS-34`).",
        "- **`CLASS-35` (Physically Keyed SISO Bus, Non-Overlapping `XX1` Keyspaces & Sealed `DQF.bricks`):** Keep all `37/37` `XX1` integer ranges globally disjoint (`RS1: 102400..106495`, `SB1: 106496..110591`, `TX1: 110592..114687`, `DM1: 114688..118783`, `OV1: 118784..122879`, `EX1: 122880..126975`, `RX1: 126976..131071`, `GX1: 131072..196607`, `CX1: 196608..262143`, `MX1: 262144..327679`, `FBK1: 327680..344063`, `SV1: 344064..348159`; next free 12-bit window `348160..352255`) throwing `RangeError` on foreign codes, declare `pins: { in, out }` keyways on every brick (`DQF.assertKeyedSeam`), forbid `socketKind: \"any\"` outside `app.ui_playground`, and bind all ports via namespaced `D.bindPort(callerId, portId)` (`DQF.bricks` is write-sealed).",
        "- **`CLASS-36..38` (Zero-Loss Wave Stack, `[S36]` Half-Angle Division, `Phi_s` Householder Carry & Pre-Regulated Galois Stereo):** Bootstrap `[S36]` `Q24` half-angles via `sin(theta) / (2 * cos(theta/2))` (`0 KB` LUTs), project state-local midpoint cosine `(xCur + xNext) / (2 * x0)`, carry 1-bit `Phi_s` parity remainders in `[S26]` `{226, 416, 626, 761}` cavities (`tailMaxAbs === 0`), keep Layer 1 & Layer 2 strictly linear (`nonlinearCount === 0`), and regulate joint `|a| + |b*sqrt(2)| <= 8388607` headroom before Galois projection.",
        "- **`CLASS-39` (Closed Bidirectional Orbital Transducer, Strict `assertOrbitalPort` `RangeError` Gates & `0-LSB` Galois `railB` Inverse):** Model dynamic seeds via bidirectional `dqf.orbital_wave_transducer` (`stepRev(stepFwd(s)) === s` across String/Membrane/Plate/Glottis), forbid silent `clampInt` coercion on external port inputs (`DQF.assertOrbitalPort` throws `RangeError` on out-of-domain integers, non-`10000` unity tuples, `NaN`, or `-0`), preserve command metadata on codec `decode(encode(cmd))` (`Gate 3C`), and invert Galois `bSqrt2` to `0 LSB` via `floor((65536 * y + 92681) / 92682)`.",
        "- **`CLASS-40` (Domain-Blind Layer-0 Bare-Seed Pressure Fence):** Keep Layer-0 pressure atoms (`rosetta_atoms.js`: `dqf.osc_rotor`, `dqf.env_s20`, `dqf.air_s17`, `dqf.orbit_couple`, `dqf.galois_dac`) 100% free of domain nouns (`freqTenths`, `sampleRate`, `bpm`, `pluckNode`, `drumKind`, `vowelId`) and `dqf.music_*` dependencies — tune strictly by dimensionless integer tick ratios `ratioNum : ratioDen` (`0 < 2 * ratioNum < ratioDen`) and translate domain units at outer skin adapters (`dqf.music_core.ops.hzTenthsToTickRatio`).",
        "- **`CLASS-41` (Closed-Feedback `DQF.duplexOrbit`, Canonical `[L02]` Standalone Parity & Zero-Bitmask `[S20]` Sieve/Kitter):** Use `DQF.duplexOrbit` whenever `CLK_beta` `(3,-2)%` (`1716 bps`) `S20` pilot feedback steers live `plantState` (`0-LSB` reversible via `state.dc` with `0` receipt snapshots); keep standalone `reduceL02` implementations 100% canonical `[L02]` `Phi_s <-> Psi_d` (`L02(172,120) -> crc=5, leadP0=4, dsnap=4`, never greedy `+-1` search); and reconstruct `SB1` (`106496..110591`, `dqf.sieve_kitter`) parity-split arrival sequences from `dcA % 2` + `[S38]` rewind with `0` bitmask arrays.",
        "- **`CLASS-42` (Quarter-Wave `HELIX_SIN_Q64[65]` Out-of-Bounds `NaN` & Keyed `pcm_source_int24` vs `pcm_insert_int24` Sockets):** Clamp upper interpolation index `i0 < 64 ? i0 + 1 : 64` at $90^\\circ$/$270^\\circ$ quadrant peaks (`idx === 4096`), separate Tap-1 wave sources (`pcm_source_int24`: `FS1`, `RS1`, `GW1`) from post-source modifiers (`pcm_insert_int24`: `VF1`, `RA1`, `DX1`, `TF1`), and gate `mountTransportStrip` on `DQF.isVerifyPass()` headless dry-runs.",
        "- **`CLASS-43` (Harvester `[S09]/[S36]` `4*T0` Subharmonic Comb Sieve, 24-Bit `Phi_s` Filter Carry, Duplex `Phi_s`/`Psi_d` `L02` Miner & Universal `ESSENCE-01` Fence):** Factor out `d in {5,4,3,2}` AMDF subharmonics via `[KERNEL]` `1716 bps` + `[S36]` `8536 bps` comb gates + `Q24` rotor DFT (`[S27]` 3-cone waveform fallback on unnamed WAVs), carry `Phi_s` remainders on all integer crossover poles (`10000 bps` `L01` sum), index `L02` progressions across both `Phi_s` & `Psi_d` + `[S31]` `(4,4)` + `MX1R` lossless wires, and enforce `ESSENCE-01` recursively across all 8 `DQF-HARVEST-V1` domains.",
        "- **`CLASS-44` (Hot-Swappable Socket Active-Brick Field Projection):** Because `mountCartridgeSlot` preserves inactive bricks' fields inside `ui.lens` `store.getState().fields` for `0`-snapshot `stepRev` undo across brick swaps, always project `fieldsObj` onto the active brick's `doc.patch.fields` / `uiSpec.controls` whitelist before calling `activeBrick.encode(spec)` so strict `assertOrbitalPort` schemas never receive foreign sibling keys.",
        "- **`CLASS-45` (Zero-Closure `SELF_CTX()` Receiver-Bound Method Dispatch & Handle `.bind` Guard):** Never extract detached method references (`var fn = bpInfo.formatInProfile`) from zero-closure `SELF_CTX()` objects inside `.dqf` units (`dqfc.py` AST firewall Check `#21`); on public `90-deg` UI, `ui.lens`, and `host.*` handles returned to external app controllers, bind every `SELF_CTX()` method via `.bind(handle)` at handle construction so external detached calls (`var proj = cam.project; proj(...)`) preserve receiver state with `Closures == 0`.",
        "- **`CLASS-46` (Module-Stem CommonJS `install_<stem>` Export & `180 deg` `packs/*.pack.js` CLI Loaders):** Every `src/<stem>.js` exports `install_<stem>` derived from its output file stem (`Gate 1D` + `dqfc.py` Check `#22`), and every Node/CLI loader consuming `domain_skin`, `bare_prose`, `kinematic_lexicon`, or `music_style_harvester` must load `src/lz62_bundle.js` + `packs/*.pack.js` before `src/*.js`.",
        "- **`CLASS-47` (Bare-ECMAScript VM `TextEncoder` / `TextDecoder` UTF-8 Fallback):** Guard `UTF8_ENCODE` / `UTF8_DECODE` (`emit_utf8_v3_helpers_js` in `dqfc.py` Check `#32`) with a pure-integer RFC-3629 UTF-8 fallback when `typeof TextEncoder === \"undefined\"` so `AN-01..AN-03` and embedded bare-ECMAScript sandboxes run with zero WHATWG host dependencies.",
        "- **`CLASS-48` (Rolling-Window `createVoiceBank()` Prefetch & Linear `[S26]` `L01` Multi-Tap B20 Plate):** Share `createVoiceBank()` across `renderLiveBarWindowDeck` (`_skipMasterMix`, `2..6`-bar windows `< 1,600 ms` WebAudio cushion) so `>= 180 s` songs stream with `0` pauses, and tap `[S26]` `{226, 416, 626, 761}` cavities across 4 `[KERNEL]` `L01` `[5858, 2426, 1005, 711] bps` sub-Haas radial zones (`nonlinearCount == 0`, `0` cyclic slapback echo).",
        "- **`CLASS-49` & `CLASS-50` (Zero Percussive Amp Bleed, Reverse-Peel Null Audit & Fant Lip-Baffle Vocal Radiation):** Keep B20 plate fundamentals `>= 1.45 kHz` (`< 750 Hz` energy `< 450 bps`, bypassing guitar EL34/4x12 coloration on percussive families `{5, 6}`), verify synthesized voices by direct `.wav` listening + `tools/peel_wav_reverse.py`, and radiate 4-pole all-pole vocal tracts through spherical-baffle `(1 - z^-1)` lip pressure + palatal skirt restoration (`340 < earlyHfBps < 900`, `lateHfBps >= earlyHfBps + 180` on `OO -> EE`).",
        "- **`CLASS-51` (`[L01]` `5858:4142` Hybrid Multi-Stage `DX1` Amp, `83%` Stereo Wall, Acoustic Chorus Bypass & 5-Limit Chord Consonance):** Forward full `DX1` topologies `1..5` into `RA1` (`5858:4142` `FS1` + dispersive physical waveguide, `crossPan10 = 204`, `effDist`-keyed cache), bypass `FX1` LFO chorus on quiet `YX1` Sitka intros and driven leads (`allowVibrato`-gated `FS1` vibrato, default `busCompMode: 2` `4:1 SSL`), and voice 5-limit `V7` with `[16, 9]` (`4:3`) and `vMode == 2` minor tonic `i` as `[1, 1]-[3, 2]-[2, 1]` (`0` `#IV°`/`bII` clashes).",
        "- **`CLASS-60..66` (`53`-Bit `FLOOR_DIV_POW2` on `int24 * Q10`, Rhythm-Matched `Ch 1`, Runtime `SEAL16`, `ORB-01..10` Execution Laws, Lexical `LET` + Cross-Port Check `#36` & Rule 14 `ROSETTA-ENCODE`):** Never use 32-bit `SAR_I32(..., 10)` on `int24 * Q10` products (`CLASS-60`); never hijack `Ch 1` Lead with secret `verseLeadDistCode`, `+1` octave escalations, or sibling `decode + encode` `XX1` patch rewrites (`CLASS-61` / `ORB-09`); enforce `ORB-01..10` on all new/`strictOrbital: true` bricks (`0` `NEW_I32` in `diverge_view`, `0` 1-pole integer IIRs, `0` cosmetic `CHAMBER_BLOCK_FWD+REV` no-ops, `0` inline AGC, `< 25%` receipt bit-width, `0` `^ incline` mutations, `4,096`-step `[50%..200%]` True Orbit Persistence + `0-LSB` LIFO rewind, pin-only `ops: {}` facades, `CLASS-62`); keep `0-cent` double-track pitch parity + `8 ms` monophonic re-strum chokes (`CLASS-64`); scale coupled-rotor recoil `k^2 < wCar * wBody` at low pitches with compile-time lexical `LET` & cross-port `/ wedge` typechecking (`CLASS-65`, Checks `#35..36`); and obey Rule 14 `ROSETTA-ENCODE` lossless entropy evacuation + mandatory 4-column **Entropy Accounting Ledger** (`CLASS-66` / `ORB-10`).",
        "",
        "## 3. `UI-02` 5-Role WCAG-AA Semantic Control Tokens (`workbench.css`)",
        "- **GO / CONFIRM:** `--act-go` / `.btn-go` • **STOP / RESET:** `--act-stop` / `.btn-stop` • **EDITABLE INPUT:** `--act-edit` focus ring • **LATCH / ACTIVE:** `--act-latch` / `.btn-latch` • **SECONDARY:** `--act-neutral` / `.btn-neutral`.",
        "",
        "## 4. Exact `DQF.ui.*` `assertKnownKeys` Option Whitelists",
    ]
    for fn_sig, keys in ui_whitelists:
        lines.append(f"- **`{fn_sig}`**: " + ", ".join(f"`{k}`" for k in keys))
    lines.append("")
    return "\n".join(lines)


def build_live_catalog_md() -> Tuple[str, int, int, Dict[str, Any]]:
    cat = query_live_siso_catalog()
    cheat = query_live_l02_music_cheatsheet()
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
        guards_list = doc.get("guards", [])
        rosetta_refs = doc.get("rosettaRef", [])
        pins_obj = b.get("pins") or doc.get("pins") or {}
        lines.extend(
            [
                f"#### `{b['id']}` (`{b['kind']}`)",
                f"- **Summary:** {doc.get('summary', '')}",
                f"- **Input (`in`):** `{doc.get('in', '')}`",
                f"- **Output (`out`):** `{doc.get('out', '')}`",
                f"- **Requires:** `{b.get('requires', [])}` | **Optional:** `{b.get('optional', [])}`",
                f"- **`port.ops` keys:** {ops_str}",
            ]
        )
        if rosetta_refs:
            lines.append("- **`Rosetta.txt` Ground-Truth Citations (`rosettaRef` in `01A`):** " + ", ".join(f"`{r}`" for r in rosetta_refs))
        if isinstance(pins_obj, dict) and (pins_obj.get("in") or pins_obj.get("out")):
            lines.append(f"- **Keyed SISO Pin Keyways (`pins`):** `in={pins_obj.get('in', '—')}` -> `out={pins_obj.get('out', '—')}`")
        if guards_list:
            lines.append("- **In-Cartridge Guards (`doc.guards`):** " + " • ".join(guards_list))
        w_spec = doc.get("wiring")
        if isinstance(w_spec, dict) and w_spec.get("chains"):
            c_names = ", ".join(f"`{c.get('id', '')}`" for c in w_spec.get("chains", []))
            lines.append(f"- **Signal-Chain Wiring (`doc.wiring`):** `{len(w_spec.get('buses', []))}` buses, `{len(w_spec.get('chains', []))}` chains ({c_names}), `{len(w_spec.get('stateOwners', []))}` state owners")
        lines.append("")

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

    if cheat.get("intervals") or cheat.get("progs"):
        lines.extend(
            [
                "## 5. Pre-Verified `L02` Musical Intervals & Single-Coordinate Chord Progressions",
                "",
                "**Never guess `L02` `(A_c, B_c)` coordinates mentally** — pick from these code-verified coordinates (or note clearly when a coordinate needs Node `L02` mining):",
                "",
                "### `CANONICAL_18` Bit-Index Table (Bits `0..17` of `scaleMask18`)",
                "",
                "| Bit | Interval Name | `Z[sqrt(2)]` Pair | Ratio | Tenths-of-Cents |",
                "| :--- | :--- | :--- | :--- | :--- |",
            ]
        )
        for it in cheat.get("intervals", []):
            lines.append(
                f"| `{it['bit']}` | {it['name']} | `({it['pair'][0]}, {it['pair'][1]})` | `{it['ratio'][0]}:{it['ratio'][1]}` | `{it['centsTenths']}` |"
            )
        lines.extend(
            [
                "",
                "### Empirically Verified `L02` Chord Progression Coordinates (`dqf.chord_progression`)",
                "",
                "| Preset ID | Exact `(A_c, B_c)` Seed | Unwound `L02` Progression (`voicingMode=0`) | `L02` Tape |",
                "| :--- | :--- | :--- | :--- |",
            ]
        )
        for pr in cheat.get("progs", []):
            ops_str = "[" + ",".join(f"P{op}" for op in pr.get("ops", [])) + "]"
            lines.append(
                f"| `{pr['id']}` | `({pr['seed'][0]}, {pr['seed'][1]})` | {pr['summary']} | `{ops_str}` |"
            )
        lines.append("")

    return "\n".join(lines), len(bricks), len(apps), cheat


def build_cartridge_template_md() -> str:
    return "\n".join(
        [
            "# DQF `.dqf` Orbital SISO Cartridge & 4-Channel Studio Blueprint (`03`)",
            "",
            "Every DQF feature is built as **closed bidirectional orbital loops (`#@(0, 0) <-> stepFwd <-> stepRev <-> #@(0, 0)`)** with strict `ASSERT_PORT` / `DQF.assertOrbitalPort` `RangeError` ingress gates (`0` silent `clampInt`, `0` lossy `decode()` stubs, `0` state-snapshot receipts) and separated cleanly across:",
            "- **Channel 0 (`0 deg` Core Logic in `dqf-private`):** Authored **exclusively in `dqfc v3` `.dqf` units** (`src/dqf/<name>.cart.dqf` mounting `src/dqf/bases/<name>.base.dqf` over `src/dqf/orbits/*.orbit.dqf`, `RAW_BLOCK == 0`), which `python tools/dqfc.py` seals and compiles into read-only `@dqf-generated-from` `src/<name>.js`.",
            "- **Channels 1..4 (`90/180/270 deg` Studio UI Shell in `dqf-research`):** `template.html` + `data.js` + `view.html` + `controller.js` (cross-locked by declarative `src/dqf/pages/<studio>.page.dqf` & `src/dqf/systems/<studio>.sys.dqf`).",
            "",
            "> **DELIVERABLE RULE:** Never emit hand-written `src/<my_brick>.js` files for Channel 0. Always deliver `.dqf` units using the exact `v3` template below (omit or leave a placeholder `SEAL` line; desktop `python tools/dqfc.py seal` computes the `BLK:256` `Chiral16` footer).",
            "",
            "## Channel 0A: `src/dqf/bases/my_rotor_chamber.base.dqf` (`b3` Unsigned-Rail Chamber Mounting `s27_rotor_shear.orbit.dqf`)",
            "",
            "```text",
            "# Tier-3 Enclosing b3 Chamber: [S27]+[S38] Symplectic Rotor Shear Chamber (R = 54794158)",
            "BASE dqf.base.my_rotor_chamber",
            "  MOUNT_BASE    dqf.my_orbital_rotor",
            "  RAIL          u27_mul_rail",
            "  POLARITY      +1",
            "  ROSETTA       S27 S38",
            "  DATUM         (54794158, 54794158, 54794158)",
            "  LATTICE       1 : 1",
            "",
            "  BULKHEAD_IN   rot_in  | Wx: u27, Wy: u27, WkQ24: u27 | POLARITY +1",
            "  BULKHEAD_OUT  rot_out | WxOut: u27, WyOut: u27, WkOut: u27 | POLARITY +1",
            "",
            "  REF_ORBIT     shear = \"../orbits/s27_rotor_shear.orbit.dqf\"",
            "",
            "  CLAMP_CHAIN   SELF.rot_in -> shear -> SELF.rot_out",
            "  -- Stamped on desktop via: python tools/dqfc.py seal src/dqf/bases/my_rotor_chamber.base.dqf",
            "END",
            "```",
            "",
            "## Channel 0B: `src/dqf/my_orbital_rotor.cart.dqf` (`0 deg` `dqfc v3` `CARTRIDGE` -> Compiles Read-Only `src/my_orbital_rotor.js`)",
            "",
            "Derive every `0 deg` brick directly from `01A_DQF_Rosetta_Ground_Truth.txt` (`rosetta: [...]`), mount its enclosed `*.base.dqf` chamber (`live_fwd >= 1` and `live_rev >= 1`), enforce typed `~ spectrum` port gates via `inParam` / `schema` / `ASSERT_PORT`, and prove `0-LSB` forward/reverse return to `#@(0, 0)` in `! breaker`:",
            "",
            "```text",
            "-- ============================================================================",
            "-- src/dqf/my_orbital_rotor.cart.dqf — Receipt-Free [S27]+[S38] Symplectic Rotor",
            "-- Compiles via: python tools/dqfc.py seal src/dqf/my_orbital_rotor.cart.dqf",
            "--               python tools/dqfc.py compile src/dqf/my_orbital_rotor.cart.dqf --verify-rosetta",
            "-- Authoritative dqfc v3 Zero-Raw-JS Source (RAW_BLOCK == 0, Closures == 0).",
            "-- ============================================================================",
            "",
            "CARTRIDGE dqf.my_orbital_rotor (",
            "  layer: 0,",
            "  kind: \"stepper\",",
            "  out: \"src/my_orbital_rotor.js\",",
            "  installer: \"install_my_orbital_rotor\",",
            "  requires: [\"dqf.s20_damper\"],",
            "  inPin: \"ROTOR_ORBIT_REG\",",
            "  outPin: \"ROTOR_ORBIT_REG\",",
            "  rosetta: [\"KERNEL\", \"S20\", \"S27\", \"S38\"]",
            ") {",
            "  doc {",
            "    summary: \"Receipt-free [S27]+[S38] det==1 symplectic rotor routing live through u27_mul_rail chamber.\",",
            "    in: \"ROTOR_ORBIT_REG { frameTag: 'ROTOR_ORBIT_REG', x, y, wQ24 }\",",
            "    out: \"ROTOR_ORBIT_REG { frameTag: 'ROTOR_ORBIT_REG', x, y, wQ24 } with stepRev(stepFwd(s)) === s to 0 LSB\",",
            "    guards: [",
            "      \"Reject out-of-range wQ24/x/y, floats, NaN, or -0 via ASSERT_PORT (CLASS-39); stepRev(stepFwd(s)) === s to 0 LSB.\",",
            "      \"Route bounded |x|,|y| <= 18000000 steps live through STEP_CHAMBER_FWD / STEP_CHAMBER_REV on rot_bus.\"",
            "    ]",
            "  }",
            "",
            "  MOUNT_BASE rot_bus = \"./bases/my_rotor_chamber.base.dqf\";",
            "",
            "  / wedge s20Port = bind(\"dqf.s20_damper\");",
            "  / wedge rS20    = rosetta_bind(S20.Window8_Cancel);",
            "",
            "  ^ incline ONE_Q24           : int[1..16777216] (export: true) = 16777216;",
            "  ^ incline CHAMBER_SAFE_LIM  : int[1..18000000] = 18000000;",
            "  ^ incline ROTOR_SCRATCH3    : i32Table = [0, 0, 0];",
            "",
            "  @ anchor datum #@(0, 0) {",
            "    frameTag: \"ROTOR_ORBIT_REG\",",
            "    x: 16777216,",
            "    y: 0,",
            "    wQ24: 1048576",
            "  }",
            "",
            "  ~ spectrum SCHEMA_ROTOR_ORBIT (tag: \"ROTOR_ORBIT_REG\") {",
            "    x    : int[-33554432..33554432] (required),",
            "    y    : int[-33554432..33554432] (required),",
            "    wQ24 : int[4..33554176] (required)",
            "  }",
            "",
            "  > gradient stepRotorFwd (inParam: \"s\", schema: \"SCHEMA_ROTOR_ORBIT\", tag: \"ROTOR_ORBIT_REG\", role: \"reversible_fwd\", primary: \"stepFwd\") {",
            "    + TORQUE {",
            "      LET x1 = 0;",
            "      LET y1 = 0;",
            "      IF (ABS_INT(s.x) <= CHAMBER_SAFE_LIM && ABS_INT(s.y) <= CHAMBER_SAFE_LIM) {",
            "        SET ROTOR_SCRATCH3[0] = s.x;",
            "        SET ROTOR_SCRATCH3[1] = s.y;",
            "        SET ROTOR_SCRATCH3[2] = s.wQ24;",
            "        CALL CHAMBER_BLOCK_FWD(rot_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);",
            "        SET x1 = ROTOR_SCRATCH3[0];",
            "        IF (ABS_INT(x1) <= CHAMBER_SAFE_LIM) {",
            "          SET ROTOR_SCRATCH3[0] = s.y;",
            "          SET ROTOR_SCRATCH3[1] = x1;",
            "          SET ROTOR_SCRATCH3[2] = s.wQ24;",
            "          CALL CHAMBER_BLOCK_REV(rot_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);",
            "          SET y1 = ROTOR_SCRATCH3[0];",
            "        } ELSE {",
            "          SET y1 = CLEAN_ZERO(s.y + FLOOR_DIV_POW2(s.wQ24 * x1, ONE_Q24));",
            "        }",
            "      } ELSE {",
            "        SET x1 = CLEAN_ZERO(s.x - FLOOR_DIV_POW2(s.wQ24 * s.y, ONE_Q24));",
            "        SET y1 = CLEAN_ZERO(s.y + FLOOR_DIV_POW2(s.wQ24 * x1, ONE_Q24));",
            "      }",
            "      RETURN { frameTag: \"ROTOR_ORBIT_REG\", x: x1, y: y1, wQ24: s.wQ24 };",
            "    }",
            "  }",
            "",
            "  > gradient stepRotorRev (inParam: \"sNext\", schema: \"SCHEMA_ROTOR_ORBIT\", tag: \"ROTOR_ORBIT_REG\", role: \"reversible_rev\", primary: \"stepRev\") {",
            "    + TORQUE {",
            "      LET y0 = 0;",
            "      LET x0 = 0;",
            "      IF (ABS_INT(sNext.x) <= CHAMBER_SAFE_LIM && ABS_INT(sNext.y) <= CHAMBER_SAFE_LIM) {",
            "        SET ROTOR_SCRATCH3[0] = sNext.y;",
            "        SET ROTOR_SCRATCH3[1] = sNext.x;",
            "        SET ROTOR_SCRATCH3[2] = sNext.wQ24;",
            "        CALL CHAMBER_BLOCK_FWD(rot_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);",
            "        SET y0 = ROTOR_SCRATCH3[0];",
            "        IF (ABS_INT(y0) <= CHAMBER_SAFE_LIM) {",
            "          SET ROTOR_SCRATCH3[0] = sNext.x;",
            "          SET ROTOR_SCRATCH3[1] = y0;",
            "          SET ROTOR_SCRATCH3[2] = sNext.wQ24;",
            "          CALL CHAMBER_BLOCK_REV(rot_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);",
            "          SET x0 = ROTOR_SCRATCH3[0];",
            "        } ELSE {",
            "          SET x0 = CLEAN_ZERO(sNext.x + FLOOR_DIV_POW2(sNext.wQ24 * y0, ONE_Q24));",
            "        }",
            "      } ELSE {",
            "        SET y0 = CLEAN_ZERO(sNext.y - FLOOR_DIV_POW2(sNext.wQ24 * sNext.x, ONE_Q24));",
            "        SET x0 = CLEAN_ZERO(sNext.x + FLOOR_DIV_POW2(sNext.wQ24 * y0, ONE_Q24));",
            "      }",
            "      RETURN { frameTag: \"ROTOR_ORBIT_REG\", x: x0, y: y0, wQ24: sNext.wQ24 };",
            "    }",
            "  }",
            "",
            "  ! breaker my_orbital_rotor_bijection_and_port_proofs {",
            "    runtime_checks {",
            "      LET s0 = { frameTag: \"ROTOR_ORBIT_REG\", x: ONE_Q24, y: 0, wQ24: 1048576 };",
            "      LET cur = s0;",
            "      FOR i IN 0 ..< 64 {",
            "        SET cur = stepRotorFwd(cur);",
            "      }",
            "      FOR j IN 0 ..< 64 {",
            "        SET cur = stepRotorRev(cur);",
            "      }",
            "      ASSERT(cur.x == s0.x && cur.y == s0.y);",
            "      ASSERT(s20Port != null);",
            "      LET rejected = false;",
            "      TRY {",
            "        CALL stepRotorFwd({ frameTag: \"ROTOR_ORBIT_REG\", x: ONE_Q24, y: 0, wQ24: -5 });",
            "      } CATCH (errRange) {",
            "        SET rejected = errRange INSTANCEOF RangeError;",
            "      }",
            "      ASSERT(rejected);",
            "    }",
            "  }",
            "  -- Stamped on desktop via: python tools/dqfc.py seal src/dqf/my_orbital_rotor.cart.dqf",
            "}",
            "```",
            "",
            "---",
            "",
            "## Channel 1..4: 4-Channel Studio Cartridge (`template.html` + `data.js` + `view.html` + `controller.js` + `*.page.dqf` / `*.sys.dqf`)",
            "",
            "Every modern DQF studio separates cleanly into 4 files under `apps/<studio_id>/` (plus `web_vault/templates/<studio_id>.template.html`) so the exact same cartridge compiles into:",
            "1. A 100% offline `file://` single-file `.html` deliverable (`web/<studio_id>.html`), AND",
            "2. A hot-swappable `<template id=\"tpl-app-app.<studio_id>\">` inside the unified **DQF Cartridge Deck** (`web/dqf_deck.html`).",
            "",
            "### Channel 1: `apps/<studio_id>/data.js` (`180 deg` Pure Zero-Function Sealed Data Bundle)",
            "",
            "```javascript",
            "/* @dqf-lz62-bundle-begin */",
            "DQF.registerData(\"data.my_studio\", {",
            "  \"PRESETS\": [",
            "    { \"id\": \"pell_17_12\", \"label\": \"Anchor (17, 12)\", \"pair\": [17, 12] },",
            "    { \"id\": \"grad_15_8\",  \"label\": \"Gradient (15, 8)\", \"pair\": [15, 8] }",
            "  ],",
            "  \"DOC_TOPICS\": {",
            "    \"main_card\": {",
            "      \"title\": \"Bidirectional Quadrature Orbit\",",
            "      \"l1\": \"Exact integer-pair state orbit in Z[sqrt(2)] running forward (Phi_s) and reverse (Psi_d).\",",
            "      \"l2\": \"Dispatches 0-snapshot ui.lens field deltas so Rewind (stepRev / Ctrl+Z) inverts every step bit-for-bit.\",",
            "      \"l3\": \"N(a, b) = a^2 - 2*b^2 invariant across unit steps returning to #@(0, 0).\"",
            "    }",
            "  }",
            "});",
            "/* @dqf-lz62-bundle-end */",
            "```",
            "",
            "### Channel 2: `apps/<studio_id>/view.html` (`270 deg` Declarative `PG1` `data-zone` DOM Partial — Zero Inline Scripts/Handlers)",
            "",
            "```html",
            '<header class="cmd-bar">',
            '  <div class="wrap cmd-inner">',
            '    <div class="cmd-cluster">',
            '      <span class="cmd-brand mono"><span class="hide-xs">_dqf </span>MyStudio <span style="color:var(--amber);font-size:10px;">1.0.1</span></span>',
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
            '      <select id="hdrSkinSelect" class="btn" data-pin="02" aria-label="Domain Skin"></select>',
            '      <button type="button" class="btn" id="btnTheme" data-pin="04" data-key="Alt+M">Theme</button>',
            '      <button type="button" class="btn" id="btnPins" data-pin="05" data-key="Alt+N">#Pins</button>',
            '      <button type="button" class="btn" id="btnCmdK" data-pin="06" data-key="Ctrl+K">Ctrl+K</button>',
            '    </div>',
            '  </div>',
            '</header>',
            '<main class="wrap" style="margin-top:14px;">',
            '  <section class="card" id="secMain" data-zone="1-cockpit" data-doc="main_card">',
            '    <div class="card-hd"><h2>Bidirectional Z[sqrt(2)] Orbit</h2><span class="badge b-em mono" id="myVerifyBadge">SISO Ready</span></div>',
            '    <div style="display:flex;gap:8px;align-items:center;margin-top:8px;">',
            '      <button type="button" class="btn btn-go" id="btnStepFwd" data-pin="21">Step Forward (P6_inv)</button>',
            '      <button type="button" class="btn btn-neutral" id="btnStepRev" data-pin="22">Step Reverse (P6)</button>',
            '      <button type="button" class="btn btn-stop" id="btnResetDatum" data-pin="23">Reset #@(0,0)</button>',
            '      <code class="mono" id="outPair">(17, 12)</code>',
            '    </div>',
            '    <div id="myPreloadBox" class="v-studio-up" style="margin-top:12px;"></div>',
            '  </section>',
            '  <section class="card hidden v-bench-only" id="secWire" data-zone="3-drawers" style="margin-top:14px;">',
            '    <div id="myEccBox"></div>',
            '  </section>',
            '</main>',
            "```",
            "",
            "### Channel 3: `apps/<studio_id>/controller.js` (`90 deg` Pure `D.bindPort` + Reversible `ui.lens` Intents + `UI.auditMount`)",
            "",
            "```javascript",
            "(function initMyStudioController(root) {",
            '  "use strict";',
            "  var D = root.DQF;",
            "  if (!D || typeof D.registerApp !== \"function\") return;",
            "",
            '  var APP_ID   = "app.my_studio";',
            '  var l02Port  = D.bindPort(APP_ID, "dqf.l02_tape");',
            '  var r5Port   = D.bindPort(APP_ID, "wire.radix5_48");',
            '  var skinPort = D.bindPort(APP_ID, "dqf.domain_skin");',
            '  var lensPort = D.bindPort(APP_ID, "ui.lens");',
            '  var uiPort   = D.bindPort(APP_ID, "dqf.ui_q64_trig");',
            "  var UI       = uiPort.ops;",
            "",
            "  var INTENT_SCHEMA = {",
            "    frameTag: { kind: \"tag\", required: true },",
            "    pairA:    { kind: \"int\", required: true, min: -54794158, max: 54794158 },",
            "    pairB:    { kind: \"int\", required: true, min: -54794158, max: 54794158 }",
            "  };",
            "",
            "  function createRouter() {",
            "    return lensPort.ops.createStore({ tab: \"main\", pairA: 17, pairB: 12, skin: \"ece\" });",
            "  }",
            "",
            "  D.registerApp({",
            "    id: APP_ID,",
            '    title: "My DQF Studio 1.0.1",',
            "    doc: {",
            '      summary: "Bidirectional Z[sqrt(2)] cartridge starter with 0-snapshot ui.lens stepFwd/stepRev undo.",',
            '      in: "UI_PAIR_INTENT { frameTag, pairA, pairB }",',
            '      out: "L02 gate tape & 48-bit 0xR5 self-healing frame",',
            '      rosettaRef: ["KERNEL", "L02", "S20"],',
            '      guards: ["Bind all sibling ports via D.bindPort (CLASS-19), gate intents via DQF.assertOrbitalPort (CLASS-39), and bump X.Y.Z on rebuilds (Rule 7)."]',
            "    },",
            "    datum: function () {",
            '      return { tab: "main", pairA: 17, pairB: 12, skin: "ece" };',
            "    },",
            "    mount: function (stageEl) {",
            "      var Data = (typeof D.getData === \"function\" ? D.getData(\"data.my_studio\") : null) || { DOC_TOPICS: {} };",
            "      var scope = (stageEl && stageEl.querySelector) ? stageEl : document;",
            "      function $(id) { return scope.querySelector(\"[id='\" + id + \"']\") || document.getElementById(id); }",
            "      var store = createRouter();",
            "",
            "      var themeCtrl = UI.initTheme({ buttonEl: $(\"btnTheme\"), storageKey: \"dqf_mystudio_theme\" });",
            "      var viewCtrl  = UI.initViews({ defaultView: \"studio\", storageKey: \"dqf_mystudio_view\" });",
            "      var pinCtrl   = UI.initPinOverlay({ buttonEl: $(\"btnPins\"), rootEl: scope, viewCtrl: viewCtrl });",
            "      var shortCtrl = UI.initShortcuts({ paletteBtnEl: $(\"btnCmdK\"), pinCtrl: pinCtrl, viewCtrl: viewCtrl });",
            "      var skinCtrl  = skinPort.ops.bindDomSkin({ selectEl: $(\"hdrSkinSelect\"), defaultSkin: \"ece\", populateSelect: true });",
            "      var docCtrl   = UI.initSelfDocSpring(Data.DOC_TOPICS);",
            "      if (docCtrl) docCtrl.refreshGrips(scope);",
            "      var gauge     = UI.mountPreloadGauge({ containerEl: $(\"myPreloadBox\"), ceilingBps: 4142 });",
            "      var ecc       = UI.mountEccStrip({ containerEl: $(\"myEccBox\"), initialHex: r5Port.encode([17, 12]) });",
            "",
            "      function dispatchPair(nextA, nextB) {",
            "        D.assertOrbitalPort(APP_ID, { frameTag: \"UI_PAIR_INTENT\", pairA: nextA, pairB: nextB }, \"UI_PAIR_INTENT\", INTENT_SCHEMA);",
            "        store.dispatch({ type: \"BATCH\", patches: { pairA: nextA, pairB: nextB } });",
            "      }",
            "      function render() {",
            "        var st = store.getState();",
            "        var outEl = $(\"outPair\");",
            "        if (outEl) outEl.textContent = \"(\" + st.pairA + \", \" + st.pairB + \")\";",
            "        gauge.update({ loadBps: 1716, streakTicks: 0, taps: [3, -2, 3, -2, 0, 0, 0, 0] });",
            "      }",
            "      // P6_inv *(1, 1) forward <-> exact P6 *(-1, 1) or ui.lens 0-snapshot undo reverse",
            "      var btnFwd = $(\"btnStepFwd\");",
            "      if (btnFwd) btnFwd.addEventListener(\"click\", function () {",
            "        var st = store.getState();",
            "        dispatchPair(st.pairA + 2 * st.pairB, st.pairA + st.pairB);",
            "        render();",
            "      });",
            "      var btnRev = $(\"btnStepRev\");",
            "      if (btnRev) btnRev.addEventListener(\"click\", function () {",
            "        if (!store.undo()) {",
            "          var st = store.getState();",
            "          dispatchPair(2 * st.pairB - st.pairA, st.pairA - st.pairB);",
            "        }",
            "        render();",
            "      });",
            "      var btnDatum = $(\"btnResetDatum\");",
            "      if (btnDatum) btnDatum.addEventListener(\"click\", function () { dispatchPair(17, 12); render(); });",
            "      render();",
            "",
            "      var undoCtrl = UI.initWorkspaceUndo({ rootEl: scope });",
            "      var audit = UI.auditMount(scope);",
            "      var badge = $(\"myVerifyBadge\");",
            "      if (badge) badge.textContent = audit.ok ? \"SISO Verified\" : (\"Fault: \" + audit.faults[0]);",
            "",
            "      return function teardown() {",
            "        if (undoCtrl) undoCtrl.destroy();",
            "        shortCtrl.unbind(); pinCtrl.unbind(); viewCtrl.unbind(); themeCtrl.unbind(); skinCtrl.unbind();",
            "        if (ecc && ecc.unbind) ecc.unbind();",
            "      };",
            "    },",
            "    verify: function () {",
            "      var store = createRouter();",
            "      store.dispatch({ type: \"BATCH\", patches: { pairA: 41, pairB: 29 } });",
            "      store.undo();",
            "      var st = store.getState();",
            "      var tape = l02Port.encode([st.pairA, st.pairB]);",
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
        f"DELIVERABLE RULE: Any src/*.js file included below is a READ-ONLY @dqf-generated-from compiler artifact",
        f"shown solely for runtime context. NEVER propose direct edits to src/*.js — always author 0-deg brick",
        f"deliverables in the matching *.cart.dqf.txt unit (see 00_README, 03, and 08_Source_DQF_AOT_Language_and_Units.txt)!",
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
        file_note = (
            " [READ-ONLY @dqf-generated-from — DELIVER CHANGES IN src/dqf/*.dqf, NEVER EDIT THIS .js FILE]"
            if label.startswith("src/") and label.endswith(".js")
            else ""
        )
        parts.extend(
            [
                f"/* ==================== FILE: {label} ({len(body):,} chars){file_note} ==================== */",
                body.rstrip(),
                "",
            ]
        )
    return "\n".join(parts) if found_any else ""


def collect_dqf_unit_files() -> List[pathlib.Path]:
    dqf_root = REPO_ROOT / "src" / "dqf"
    if not dqf_root.is_dir():
        return []

    def tier_sort_key(p: pathlib.Path) -> Tuple[int, str]:
        name = p.name
        if name.endswith(".kernel.dqf"):
            rank = 0
        elif name.endswith(".edge.dqf"):
            rank = 1
        elif name.endswith(".pack.dqf"):
            rank = 2
        elif name.endswith(".orbit.dqf"):
            rank = 3
        elif name.endswith(".mod.dqf"):
            rank = 4
        elif name.endswith(".base.dqf"):
            rank = 5
        elif name.endswith(".cart.dqf"):
            rank = 6
        elif name.endswith(".page.dqf"):
            rank = 7
        elif name.endswith(".sys.dqf"):
            rank = 8
        else:
            rank = 9
        return (rank, p.relative_to(dqf_root).as_posix())

    return sorted((p for p in dqf_root.rglob("*.dqf") if p.is_file()), key=tier_sort_key)


def build_dqf_language_and_units_bundle(dqf_files: List[pathlib.Path]) -> str:
    grammar_path = REPO_ROOT / "docs" / "DQF_LANGUAGE_GRAMMAR.md"
    parts: List[str] = [
        "================================================================================",
        f"DQF AOT 9-TIER UNSIGNED-RAIL LANGUAGE GRAMMAR & {len(dqf_files)} CHIRAL16-SEALED .DQF UNITS",
        "(Ordered topologically: KERNEL -> EDGE -> PACK -> ORBIT -> MODULE -> BASE -> CARTRIDGE -> PAGE -> SYSTEM)",
        "================================================================================",
        "",
    ]
    if grammar_path.is_file():
        g_body = grammar_path.read_text(encoding="utf-8")
        parts.extend(
            [
                f"/* ==================== FILE: docs/DQF_LANGUAGE_GRAMMAR.md ({len(g_body):,} chars) ==================== */",
                g_body.rstrip(),
                "",
            ]
        )
    for dp in dqf_files:
        rel = dp.relative_to(REPO_ROOT).as_posix()
        body = dp.read_text(encoding="utf-8")
        parts.extend(
            [
                f"/* ==================== FILE: {rel} ({len(body):,} chars) ==================== */",
                body.rstrip(),
                "",
            ]
        )
    return "\n".join(parts)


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

    dqf_files = collect_dqf_unit_files()
    js_mod_cnt = len(list((REPO_ROOT / "src").glob("*.js")))
    catalog_md, brick_cnt, app_cnt, cheat = build_live_catalog_md()
    write_if_changed("00_README_FOR_MOBILE_GEMINI.md", build_readme_md(brick_cnt, app_cnt, len(dqf_files), js_mod_cnt))

    primer_src = REPO_ROOT / "docs" / "DQF_GEMINI_MOBILE_PRIMER.md"
    if primer_src.is_file():
        write_if_changed("01_DQF_Gemini_Mobile_Primer.md", primer_src.read_text(encoding="utf-8"))

    rosetta_spec_src = REPO_ROOT / "docs" / "DQF - Rosetta.txt"
    if rosetta_spec_src.is_file():
        write_if_changed("01A_DQF_Rosetta_Ground_Truth.txt", rosetta_spec_src.read_text(encoding="utf-8"))

    _, ui_whitelists = extract_ui_studio_contract()
    write_if_changed("02_DQF_Live_SISO_Catalog_and_UI_API.md", catalog_md)
    write_if_changed("02B_Mobile_1Page_Guardrail_Card.md", build_one_page_guardrail_card_md(ui_whitelists))
    write_if_changed("03_DQF_4Channel_Cartridge_Template.md", build_cartridge_template_md())

    cat_full = query_live_siso_catalog()
    music_digest = build_music_lab_digest_md(cheat, cat_full.get("apps", []))
    if music_digest:
        write_if_changed("05A_Digest_Music_Lab_State_and_DOM_IDs.md", music_digest)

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
            "DQF Music Lab 3.8 (app.music_lab + src/music_core.js + src/music_tone_forge.js + src/music_lattice.js)",
            "web_vault/templates/music_lab.template.html",
            "apps/music_lab",
            ["src/music_core.js", "src/music_arrangement.js", "src/music_generators.js", "src/music_interest.js", "src/music_band_field.js", "src/music_harmony_solo.js", "src/music_lead_vocal.js", "src/music_guitar_waveguide.js", "src/music_qsp_filter.js", "src/music_distortion.js", "src/music_fx_rack.js", "src/music_cymbal.js", "src/music_lattice.js", "src/music_gravity.js", "src/music_chord_progression.js", "src/music_genre.js", "src/music_song_producer.js", "src/music_orbital_song.js", "src/music_guitar_tab.js", "src/music_vocal_coach.js", "src/music_tone_forge.js", "src/music_writers_room.js", "src/music_style_harvester.js"],
        ),
        (
            "06_Source_UI_Playground.txt",
            "DQF UI & Control Playground (app.ui_playground)",
            "web_vault/templates/ui_playground.template.html",
            "apps/ui_playground",
            [],
        ),
        (
            "07_Source_Studio_v4.txt",
            "DQF Reference Rock Studio v4 (app.studio_v4 + L0..L3 Rosetta Wave Stack + RS1 src/rosetta_synth.js + SB1 src/sieve_kitter.js)",
            "web_vault/templates/studio_v4.template.html",
            "apps/studio_v4",
            ["src/rosetta_atoms.js", "src/synchro_transmission.js", "src/rosetta_seeds.js", "src/rosetta_bodies.js", "src/rosetta_modifiers.js", "src/rosetta_synth.js", "src/orbital_stacked_voice.js", "src/svt_bass.js", "src/sieve_kitter.js"],
        ),
    ]
    for out_name, title, tpl_rel, app_rel, extras in studio_specs:
        bundle_txt = build_app_source_bundle(title, tpl_rel, app_rel, extras)
        if bundle_txt:
            write_if_changed(out_name, bundle_txt)

    dqf_files = collect_dqf_unit_files()
    if dqf_files:
        write_if_changed("08_Source_DQF_AOT_Language_and_Units.txt", build_dqf_language_and_units_bundle(dqf_files))
        seen_txt_names: Dict[str, int] = {}
        for dp in dqf_files:
            base_txt = f"{dp.name}.txt"
            if base_txt in seen_txt_names:
                rel_slug = dp.relative_to(REPO_ROOT / "src" / "dqf").as_posix().replace("/", "__")
                base_txt = f"{rel_slug}.txt"
            seen_txt_names[base_txt] = 1
            dest_txt = out_dir / base_txt
            exact_norm = dp.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
            if not dest_txt.is_file() or dest_txt.read_text(encoding="utf-8") != exact_norm:
                dest_txt.write_text(exact_norm, encoding="utf-8", newline="\n")
            written.append(dest_txt)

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
        if primer_src.is_file():
            primer_txt = out_dir / "DQF_Gemini_Mobile_Primer.txt"
            p_norm = primer_src.read_text(encoding="utf-8").rstrip() + "\n"
            if not primer_txt.is_file() or primer_txt.read_text(encoding="utf-8") != p_norm:
                primer_txt.write_text(p_norm, encoding="utf-8")
            sync_drive_html.sync_drive_files(
                paths=[primer_txt],
                folder_id=MOBILE_HTML_DRIVE_FOLDER_ID,
                allowed_exts={".txt"},
                cache_path=SDK_CACHE_FILE,
                label="Mobile-Primer-Txt",
                require_gdrive=False,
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
