# DQF `PG1` Use-Case-First Page Cartridge & Relevance-Ranking Specification (`UI-03` / `ARC-03`)

Canonical 4-Channel (`0 / 90 / 180 / 270 deg`) web layout contract governing how interactive DQF studios, transducing workbenches, and mobile PWAs organize controls by **primary user intent** and **relevance descending down the page**, backed by **`dqf.page_cartridge`** ([src/ui_page_layout.js](../src/ui_page_layout.js), `PG1` `28672..32767`) and **`DQF.ui.mountPageModules`** ([src/ui_studio.js](../src/ui_studio.js)).

---

## 1. Two Core Design Principles

1. **Use-Case-First Architecture (Job-to-Be-Done Before Controls):**
   - Every page or tab begins by declaring its primary user job via one of the **8 `PG1` Page Archetypes** (`0..7`):
     - `0` — **Studio Player & Composer** (`Play + Style/Length + Live Scope`, e.g., Music Lab Tab 1)
     - `1` — **Solver & Transducer Workbench** (`Input + Invert/Encode + Output Proof`, e.g., Rosetta Studio Tabs 1 & 4)
     - `2` — **Interactive Board & Coach** (`Board + Difficulty/New + S20 Review`, e.g., DQF Chess)
     - `3` — **Daily Meal / Habit Planner** (`Today Plan + Quick Swap + Checklist`, e.g., Nourish & Move)
     - `4` — **Signal & Socket Inspector** (`Target Brick + Probe + Telemetry`, e.g., UI Playground Tab 4)
     - `5` — **Single-Discipline Application Note** (`Abstract + Interactive Figure + Proof`, e.g., `AN-01..AN-03`)
     - `6` — **Multi-Cartridge Deck Hub** (`App Switcher + Active Stage + Wiring`, e.g., `dqf_deck.html`)
     - `7` — **Guided Step-by-Step Flow** (`Step Goal + Primary Action + Receipt`)
2. **Strict Relevance & Frequency Ranking Down the Page (`[5858, 2426, 1005, 711]` bps Unity Partition):**
   - Controls are ranked deterministically by `dqf.page_cartridge.ops.rankControlsByUseCase(controls, pgSpec)` (`tier` `1..3` ASC -> `usageBps` `0..10000` DESC -> `workflowOrder` ASC) so high-value everyday actions always sit above the fold while technical parameters and raw `Chiral16` hex wires progressively disclose inside `<details>` drawers lower on the page:

| Progressive Zone | DOM Attribute | Rosetta Unity Tap | What Lives Here | Hard Invariants (`auditPageZones` & `auditHtmlFormat`) |
| --- | --- | --- | --- | --- |
| **Zone 1 — Cockpit** | `data-zone="1-cockpit"` | `5858 bps` `(2,-1)\` | Primary transport/action button, top `<= 6` (`4/5/6/8` per `PG1`) everyday controls in natural left-to-right workflow order, and primary output/scope | Must appear **before** Zones 2 & 3; **`0` raw `*PatchHex` inputs allowed** |
| **Zone 2 — Shapers** | `data-zone="2-shapers"` | `2426 bps` `(-4,3)?` | High-leverage preset bars, quick lens/skin switches, and secondary mixers (`1..4` columns) | Must appear after Zone 1 and before Zone 3; **`0` raw `*PatchHex` inputs** |
| **Zone 3 — Drawers** | `data-zone="3-drawers"` | `1005 bps` `(10,-7)?` | Collapsible `<details>` deep cartridge module slots (`[data-dqf-slot]`), `Z[sqrt(2)]` register traces, 1-bit wire healers, and raw `XX1` `Chiral16` patch hex inputs | Houses all raw `*PatchHex` wires and deep technical diagnostics |
| **Zone 4 — Feedback** | `data-zone="4-feedback"` | `711 bps` `(-7,5)%` | 1-click `(+/-)` `FBK1` thumbs ratings, `[Email]` / `[Share]` Handoff Ingest export, cross-cartridge handoff bridges, and `Alt+F` wiring inspector | Sealed with 16-bit `TAG16` / 32-bit `FBK1` 1-bit self-healing checksums |

---

## 2. Plug-and-Play Module Cartridge Workflow (Highest Efficiency, Lowest Error Risk)

Instead of hand-wiring `<select>` / `<input>` DOM listeners across four files whenever a brick gains or changes a dial, DQF separates **declarative `0 deg` brick `uiSpec` metadata** from **`270 / 90 deg` DOM mounting**:

1. **Declare `uiSpec` Once Inside the `0 deg` SISO Brick (`src/*.js`):**
   - Pure JSON-like integer descriptor (`socketKind`, `title`, `patchPrefix`, `controls: [{ key, label, kind, offset, min, max, def, options }]`). Zero `document.*` calls, so the brick stays 100% Web-Worker `.toString()` serializable and Node-verifiable.
2. **Generate or Stamp the `270 deg` `PG1` Page Shell (`compileModulePageHtml` or `view.html`):**
   - Call `dqf.page_cartridge.ops.compileModulePageHtml(blueprint)` to emit a complete `PG1`-sealed `<section data-pg1="PG1...">` with ranked `1-cockpit` -> `2-shapers` -> `3-drawers` (`[data-dqf-slot]` containers) -> `4-feedback`, OR place `<div data-dqf-slot="my_slot" data-socket-kind="..." data-default-brick="dqf.fx_rack" data-base-pin="90"></div>` inside a Zone-3 `<details>` drawer in `apps/<id>/view.html`.
3. **Hydrate All Plug-In Modules in One `90 deg` Call (`DQF.ui.mountPageModules`):**
   ```js
   var pageMods = UI.mountPageModules({
     rootEl: document.getElementById("tab-main"),
     pgSpec: { archetype: 1, cockpitCapIdx: 1, shaperColsIdx: 1, drawerPolicy: 0 },
     pinCtrl: pinCtrl,
     springDocs: springDocs,
     onSlotChange: function (ev) {
       // ev = { slotId, brickId, patchHex, fields, undone }
       recomputeStudioFromPatch(ev.slotId, ev.patchHex);
     }
   });
   ```
   - Automatically discovers every `[data-dqf-slot]` container (plus any explicit `cartridgeSlots` array), assigns **disjoint 10-pin `#NNN` banks** so sibling modules never collide on `#Pin` numbers, binds `1-2-3` Spring Pull-Tabs from `DQF.getBrickDoc(brickId)`, wires per-slot `ui.lens` `stepRev` undo + `#dqf=` URL-hash sharing, and exposes `pageMods.audit()` + `pageMods.getPatchBundle()`.

---

## 3. Automated 4-Gate Verification (Zero Silent Layout Drift)

Every `PG1` page and module slot is continuously verified without manual visual guesswork:

1. **Static & Preflight Scorecard (`< 180 ms`):** `node tools/preflight_context.js <appId>` and `node tools/diagnose_fault.js --ui-format <appId>` run `dqf.page_cartridge.ops.auditHtmlFormat(viewHtml)` to report `readinessBps` (`10000 bps` == all panels `CONVERTED_PG1` or `COMPACT_ARCHETYPE_OK`), zone-order inversions, and exposed `*PatchHex` leaks.
2. **SISO Seam & Layer-Purity Gate (`python tests/run_bench.py --changed`):** `tools/dqf_static_audit.py --check-css-dom` enforces `FloatLiteral == 0` in JS/CSS/HTML, `NO_DOM_IN_LOGIC_BRICK`, `NO_INLINE_SCRIPT_IN_VIEW`, `NO_FUNCTION_IN_DATA_BUNDLE`, and `0` missing DOM IDs.
3. **Live Mount & Option-Key Whitelist Gate (`DQF.ui.auditMount` & `assertKnownKeys`):** Catches typos in `DQF.ui.*` options immediately and verifies every `<button>` has `type="button"` + a bound listener and zero `[data-doc]` native `title` collisions (`CLASS-05`).
4. **Gear-3 Headless Chromium `390x844` & `1280x800` Geometry Gate (`tests/verify_ui_cdp.js`):** Runs `auditPageZones(document)` and `auditMount(document)` live in headless Chromium, hit-tests every visible button against occlusion/squishing at `390x844` mobile, and enforces `<= 48 px` desktop command bars with `0 px` horizontal overflow.
