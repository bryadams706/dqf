# Use-Case-First Page Cartridge Template & `Alt+F` Feedback Guide (`UI-03` / `ARC-03`)

Canonical page design blueprint backed by SISO brick `dqf.page_cartridge` ([ui_page_layout.js](file:///C:/dev/dqf-private/src/ui_page_layout.js), `PG1` `28672..32767`, `32/32` 1-bit `Chiral16` self-healing).

---

## 1. Two Core UI Design Laws

1. **Use-Case-First Workflow Ordering:**
   - Identify the #1 goal 90% of visitors open the app to accomplish (e.g., *generate, listen to, shape, and export a 2-minute guitar song* in Music Lab; *play or review a game* in Chess; *pick tonight's 25-minute meal & grocery list* in Nourish & Move).
   - Open directly on that primary tab/view at boot and arrange its top bar in the natural left-to-right order a person performs the task (`Play / Roll New` -> `Style / Genre` -> `Length` -> `Form` -> `Tempo / Meter` -> `Live Progress & Mix`).
2. **Relevance-Ordered Progressive Disclosure (Most Used -> Least Used):**
   - **Zone 1 (`data-zone="1-cockpit"`, Above the Fold — Always in View):** Primary transport buttons (`Play`, `Random`, `Replay`, `Stop`, `Feedback [Alt+F]`), the 4–5 everyday selectors, live visual feedback (progress bar + Riff Highway / scope), and 4-stem quick mute/solo mixer.
   - **Zone 2 (`data-zone="2-shapers"`, Mid-Fold — Frequent Presets):** High-impact character presets (`Guitar Rig & Tone Preset`, `Verse Arpeggio & Chug Build`, `Double-Kick & Fill Mode`, `Chord Progression Pills`, `Quick Song Presets & Chain`).
   - **Zone 3 (`data-zone="3-drawers"`, Below the Fold — Collapsible `<details class="sub dqf-cart-drawer">`):** Fine micro-dials, `Chiral16` patch hex codes (`DX1`, `FX1`, `CY1`, `GX1`, `PX1`, `AX1`, `BX1`, `PG1`), section-by-section ledger tables, and raw `ZLQ-12` score tapes. Collapsed by default with live summary badges on `<summary>` so power users are 1 click away while everyday view stays clean.

---

## 2. How to Use the Built-In Feedback & Default-Suggestion Tool (`★ Feedback` / `Alt+F`)

Every DQF studio includes a live **Default-Diff & Feedback Inspector** (`DQF.ui.initDebugInspector`) so you can dial in your favorite settings right on the page and send them back in 10 seconds:

1. **Tweak Any Controls on the Page First:**
   - Dial in the exact sound, length, tempo, stem mix, or preset you like right in the app UI.
2. **Click `★ Feedback [Alt+F]` (or press `Alt+F` on keyboard):**
   - Opens the slide-out **Live Feedback, Default-Diff & Wiring Drawer**.
   - **Tab 1 (`Tweaks & Feedback`)** automatically lists every single control you changed compared to the current factory defaults (e.g., `selSongDur: 30 -> 120`, `selStudioRig: piano_lead -> genre_native`)!
3. **Tag `+ Keep` / `- Tweak`, Add a Quick Note & Copy `FBK1`:**
   - Click **`+ Keep`** (promote my current settings as the new default!) or **`- Tweak`** (needs adjustment), type a short note (e.g., *"Make this 2-minute guitar rig the default and brighten snare"*), and click **`Copy FBK1 Packet`**.
   - Paste that `FBK1...` block here in chat (or into `antigravity-todo.md`) — `tools/ingest_fbk1.py` heals 1-bit copy typos and hands me your exact control IDs and values!

---

## 3. Starter 4-Channel Page Cartridge Blueprint (`PG170489A4B`)

Generate programmatically via `DQF.bricks["dqf.page_cartridge"].ops.compilePageTemplateHtml(spec)` or start from this zero-float `view.html` template:

```html
<!-- PG1 Page Cartridge Blueprint (Zone 1 Cockpit -> Zone 2 Shapers -> Zone 3 Drawers) -->
<section class="grid-12" data-pg1="PG170489A4B">
  <!-- ZONE 1: ABOVE-THE-FOLD PRIMARY USE-CASE COCKPIT -->
  <div class="col-12 card" data-zone="1-cockpit">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div class="lbl-pair" data-doc="app_cockpit">
        <h2 class="f-lbl" style="color:var(--emerald);">Primary Use-Case Cockpit</h2>
        <span class="t-sub">Everyday controls &amp; live visual feedback in immediate view</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" id="btnPrimaryGo" class="btn-pri btn-go mono">▶ Start / Synthesize</button>
        <button type="button" id="btnPrimaryRoll" class="btn-sec mono">Random [R]</button>
        <button type="button" id="btnPrimaryStop" class="btn-stop mono">■ Stop</button>
        <button type="button" id="btnOpenFeedback" class="btn-sec btn-latch mono" data-zone="4-feedback">★ Feedback [Alt+F]</button>
      </div>
    </div>
    <div class="row-4 mono">
      <!-- Top 4-5 most-used controls ordered left-to-right by user workflow -->
    </div>
  </div>

  <!-- ZONE 2: FREQUENT PRESET & MIX SHAPERS -->
  <div class="col-6 card" data-zone="2-shapers">
    <!-- High-impact tone / mode presets -->
  </div>
  <div class="col-6 card" data-zone="2-shapers">
    <!-- Quick library cards / active queue -->
  </div>

  <!-- ZONE 3: PROGRESSIVE-DISCLOSURE DEEP CARTRIDGE DRAWERS -->
  <div class="col-12 card" data-zone="3-drawers">
    <details class="sub dqf-cart-drawer">
      <summary class="mono" style="cursor:pointer;font-weight:700;color:var(--cyan);">
        Advanced Cartridge Dials &amp; Chiral16 Patch Wires (DX1 / FX1 / PG1)
      </summary>
      <div class="row-4 mono" style="margin-top:8px;">
        <!-- Micro-dials, hex patch codes, ledger tables & raw wire packets -->
      </div>
    </details>
  </div>
</section>
```
