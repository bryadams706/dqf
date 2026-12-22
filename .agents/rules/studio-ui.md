---
description: "4-channel quadrature studio UI rules (apps/*, src/ui_studio.js, src/skins/*.css), PG1 3-zone layout, #NN pin banking, and ui.lens Ctrl+Z/Ctrl+Y delta undo."
---

# 4-Channel Studio UI, Skin & Lens Rules (`90 / 180 / 270 deg`)

1. **Strict 4-Channel Quadrature Layer Seams (`CLASS-20`):**
   - **`180 deg` Data (`apps/<id>/data.js`, `atlases/*.json`):** Pure JSON-compatible integer/string trees (`NO_FUNCTION_IN_DATA_BUNDLE`), compressed via `@dqf-lz62-bundle` / `@dqf-json-slice` and `Chiral16`-sealed at boot.
   - **`270 deg` View (`apps/<id>/view.html`, `src/skins/*.css`):** Declarative `PG1` 3-zone HTML (`Zone 1` Primary Cockpit -> `Zone 2` Shaper Grid -> `Zone 3` Bench/Wire Drawers via `.v-studio-up` / `.v-bench-only`) and pure-integer CSS tokens (`0` decimal literals, `0` inline `<script>` or `on*=` attributes).
   - **`90 deg` Controller (`apps/<id>/controller.js`, `src/ui_lens.js`):** Bind `0 deg` bricks exclusively via `D.bindPort(appId, brickId)` (`0` `D.<legacyAlias>` or `D.bricks[...]` bypasses) and delegate preview/batch DSP to `0 deg` bricks.

2. **Self-Documenting Controls, `#NN` Pin Banking & Mobile Geometry (`CLASS-05..08`):**
   - Every `<button>` must carry `type="button"` and a bound click handler (`DQF.ui.auditMount(document).ok === true`).
   - Never place `title="..."` on `[data-doc]` hosts or `.dqf-pull-grip` elements (`CLASS-05`); prefer `data-doc="dqf.<brick_id>"` auto-hydration (`DQF.getBrickDoc`) and `DQF.ui.mountCartridgeSlot` (`basePin` 10-pin slot banks) for cartridge controls.
   - Keep `.cmd-bar` `<= 48 px` single-row on `1280x800` desktop and `<= 160 px` on `390x844` mobile (`CLASS-06`), and increment visible `X.Y.Z` patch versions across `view.html`, `*.template.html`, and `registerApp.title` on every rebuild (`AGENTS.md` Rule 7).

3. **Reversible Workspace Undo/Redo (`ui.lens` + `#dqf=` Seal):**
   - Route interactive workspace state changes through `ui.lens` delta receipts (`Ctrl+Z` undo / `Ctrl+Y` or `Ctrl+Shift+Z` redo, ignoring native text-editing focus inside `<input>` / `<textarea>`), and persist shareable rig snapshots via throttled `Chiral16`-sealed `host.storage.ops.{writeUrlHash,readUrlHash}`.
