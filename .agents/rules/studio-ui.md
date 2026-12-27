---
trigger: glob
globs: "apps/**/*,src/ui_*.js,src/skins/**/*.css,web/*.html"
description: "4-channel quadrature studio UI rules (apps/*, src/ui_studio.js, src/skins/*.css), PG1 3-zone layout, #NN pin banking, and ui.lens Ctrl+Z/Ctrl+Y delta undo."
---

# 4-Channel Studio UI, Skin & Lens Rules (`90 / 180 / 270 deg`)

1. **Strict 4-Channel Quadrature Layer Seams (`CLASS-20`):**
   - **`180 deg` Data (`apps/<id>/data.js`, `atlases/*.json`):** Pure JSON-compatible integer/string trees (`NO_FUNCTION_IN_DATA_BUNDLE`), compressed via `@dqf-lz62-bundle` / `@dqf-json-slice` and `Chiral16`-sealed at boot.
   - **`270 deg` View (`apps/<id>/view.html`, `src/skins/*.css`):** Declarative `PG1` 3-zone HTML (`Zone 1` Primary Cockpit -> `Zone 2` Shaper Grid -> `Zone 3` Bench/Wire Drawers via `.v-studio-up` / `.v-bench-only`) and pure-integer CSS tokens (`0` decimal literals, `0` inline `<script>` or `on*=` attributes).
   - **`90 deg` Controller (`apps/<id>/controller.js`, `src/ui_lens.js`):** Bind `0 deg` bricks exclusively via `D.bindPort(appId, brickId)` (`0` `D.<legacyAlias>` or `D.bricks[...]` bypasses), declare `doc.wiring` (`buses`, `chains`, `stateOwners`, `patchPorts`, plus `ownsRoles` on composite stages like `dqf.s31_band_turnaround` so `Gate 3W` `CLASS-31` blocks duplicate amp/cab/room chaining), contract oversized cross-app `(a, b)` pairs along coupled `L02.stepFwd` paths (`CLASS-41`), and delegate preview/batch DSP to `0 deg` bricks.

2. **Self-Documenting Controls, `#NN` Pin Banking & Mobile Geometry (`CLASS-05..08`):**
   - Every `<button>` must carry `type="button"` and a bound click handler (`DQF.ui.auditMount(document).ok === true`).
   - Never place `title="..."` on `[data-doc]` hosts or `.dqf-pull-grip` elements (`CLASS-05`); prefer `data-doc="dqf.<brick_id>"` auto-hydration (`DQF.getBrickDoc`) and `DQF.ui.mountCartridgeSlot` (`basePin` 10-pin slot banks) for cartridge controls.
   - Keep `.cmd-bar` `<= 48 px` single-row on `1280x800` desktop and `<= 160 px` on `390x844` mobile (`CLASS-06`), and increment visible `X.Y.Z` patch versions across `view.html`, `*.template.html`, and `registerApp.title` on every rebuild (`AGENTS.md` Rule 7).

3. **Reversible Workspace Undo/Redo (`ui.lens` + `#dqf=` Seal):**
   - Route interactive workspace state changes through `ui.lens` delta receipts (`Ctrl+Z` undo / `Ctrl+Y` or `Ctrl+Shift+Z` redo, ignoring native text-editing focus inside `<input>` / `<textarea>`), and persist shareable rig snapshots via throttled `Chiral16`-sealed `host.storage.ops.{writeUrlHash,readUrlHash}`.

4. **Two-Tier `PG1` Use-Case UI Format & Conversion Gate (`UI-03` / `dqf.page_cartridge`):**
   - **4 Progressive Zones:** Structure multi-control workbenches into `data-zone="1-cockpit"` (primary transport + top `<= 6` everyday use-case controls + live visual feedback; **`0` raw `*PatchHex` inputs**), `data-zone="2-shapers"` (secondary presets/mixers), `data-zone="3-drawers"` (`<details>` deep cartridge racks, `DQF.ui.mountCartridgeSlot` `uiSpec` slots, and `XX1` hex wires), and `data-zone="4-feedback"` (`Alt+F` beacon/inspector & `FBK1` share).
   - **8 `PG1` Page Archetypes:** Match each page to its natural `PG1` archetype (`0: Studio Composer`, `1: Solver Workbench`, `2: Board & Coach`, `3: Daily Planner`, `4: Socket Inspector`, `5: Single-Discipline Note`, `6: Multi-Cartridge Deck`, `7: Guided Step Flow`) rather than forcing compact boards/PWAs into heavy multi-rack layouts.
   - **Automated Check (`node tools/diagnose_fault.js --ui-format`) & Plug-and-Play Spec (`docs/DQF_PAGE_CARTRIDGE_LAYOUT.md`):** Converted `data-zone` tabs are hard-locked in `tests/verify_ui_cdp.js` and `diagnose_fault.js` (`CLASS-20`); legacy/partial tabs exceeding `14` undrawered controls (`24` on standalone board/planner screens) or exposing raw `*PatchHex` inputs are flagged automatically in `preflight_context.js` and `--ui-format` for incremental conversion. Use `dqf.page_cartridge.ops.compileModulePageHtml` + `DQF.ui.mountPageModules` (see `docs/DQF_PAGE_CARTRIDGE_LAYOUT.md`) to plug `uiSpec`-equipped SISO bricks into Zone-3 `[data-dqf-slot]` drawers with auto-disjoint 10-pin `#NNN` banks and `ui.lens` undo.
