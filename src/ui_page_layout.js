/* ============================================================================
 * @dqf/page-cartridge (src/ui_page_layout.js) -- Brick 7B (UI-03 / ARC-03)
 * Bijective 12-Bit Use-Case-First Page Cartridge Layout & Relevance-Ordering Engine
 * (dqf.page_cartridge, PG1 28672..32767, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   Zone 1 (1-cockpit) : Primary Use-Case Actions, Top Everyday Controls & Live Scope
 *   Zone 2 (2-shapers) : High-Leverage Presets, Mixers & Quick Selectors
 *   Zone 3 (3-drawers) : Collapsible <details> Deep Cartridge Racks, Hex Wires & Ledgers
 *   Zone 4 (4-feedback): 1-Click Live Feedback & Default-Diff Trigger (Alt+F / FBK1)
 * Zero-Closure Factory (Worker & Headless Node Safe, Zero Emojis per CLASS-09).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfPageCartridgeModule(root) {
  "use strict";

  function install_ui_page_layout(DQF) {
    var CEIL_SQ53 = 94906265;

    function crc16Pg1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 50531) & 65535;
    }

    function toHex8Upper(u32) {
      var h = (u32 >>> 0).toString(16).toUpperCase();
      while (h.length < 8) h = "0" + h;
      return h;
    }

    function escHtml(s) {
      return String(s === undefined || s === null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\x22/g, "&quot;");
    }

    DQF.defineBrick({
      id: "dqf.page_cartridge",
      legacyAlias: "pageCartridge",
      requires: ["z2.p0_quadrature"],
      doc: {
        title: "12-Bit Use-Case Page Layout & Zone Budget Ranker (PG1)",
        summary: "Bijective 12-bit PG1 Use-Case-First Page Cartridge Layout & Relevance-Ordering Brick (28672..32767): partitions controls into Zone 1 Above-the-Fold Cockpit, Zone 2 Daily Shapers, and Zone 3 Progressive-Disclosure Cartridge Drawers with 32/32 1-bit PG1 healing.",
        in: "12-bit PG1 spec {archetype, cockpitCapIdx, shaperColsIdx, drawerPolicy, feedbackPlacement, mobileStackFirst} or control relevance manifest",
        out: "Relevance-ordered 3-zone control partitions, zero-float HTML page cartridge skeletons, DOM zone hierarchy audits & 32-bit PG1 patch hex",
        l1: "Allocates {{skin_tap}} to Zone-1 Cockpit, {{conn_tap}} to Zone-2 Shapers, {{mod_tap}} to Zone-3 Drawers, and {{kern_tap}} to Zone-4 Feedback.",
        eq: "code12 = 28672 | archetype | (cap << 3) | (cols << 5) | (drawer << 7) | (fbk << 9) | (mobile << 11)",
        l3: "Freezes #NN pins during live sessions while surfacing PG1 frequency promotions in Alt+F, sealed with {{ecc_chiral16}}.",
        patch: {
          prefix: "PG1",
          base: 28672,
          span: 4096,
          fields: [
            ["archetype", 3],
            ["cockpitCapIdx", 2],
            ["shaperColsIdx", 2],
            ["drawerPolicy", 2],
            ["feedbackPlacement", 2],
            ["mobileStackFirst", 1]
          ]
        },
        specRef: "PROC-02",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0 (CLASS-09)",
          "Maintain 4096-state bijection across [28672..32767] and 32/32 MSB-first 1-bit PG1 healing",
          "Keep Zone 1 focused on primary use-case transport, top everyday dials, and live visual feedback; house raw Chiral16 patch hex inputs in Zone 3 drawers"
        ]
      },
      uiSpec: {
        socketKind: "layout_shaper",
        title: "PG1 Page Layout & Zone Budget",
        patchPrefix: "PG1",
        controls: [
          { key: "archetype", label: "Page Archetype", kind: "select", offset: 0, def: 0, options: [[0, "Studio Composer"], [1, "Solver Workbench"], [2, "Board & Coach"], [3, "Daily Planner"], [4, "Socket Inspector"], [5, "Single-Discipline Note"], [6, "Multi-Cartridge Deck"], [7, "Guided Step Flow"]] },
          { key: "cockpitCapIdx", label: "Zone-1 Cockpit Cap", kind: "select", offset: 1, def: 1, options: [[0, "4 Primary Controls"], [1, "5 Primary Controls"], [2, "6 Primary Controls"], [3, "8 Primary Controls"]] },
          { key: "shaperColsIdx", label: "Zone-2 Shaper Cols", kind: "select", offset: 2, def: 1, options: [[0, "1 Column"], [1, "2 Columns"], [2, "3 Columns"], [3, "4 Columns"]] },
          { key: "drawerPolicy", label: "Zone-3 Drawer Mode", kind: "range", offset: 3, min: 0, max: 3, def: 0 }
        ]
      },
      create: function () {
        var ARCHETYPE_NAMES_8 = [
          "0 - Studio Player & Composer (Play + Style/Length + Live Scope)",
          "1 - Solver & Transducer Workbench (Input + Solve + Output Proof)",
          "2 - Interactive Board & Coach (Board + Difficulty/New + S20 Review)",
          "3 - Daily Meal / Habit Planner (Today Plan + Quick Swap + Checklist)",
          "4 - Signal & Socket Inspector (Target Brick + Probe + Telemetry)",
          "5 - Single-Discipline App Note (Abstract + Interactive Figure + Proof)",
          "6 - Multi-Cartridge Deck Hub (App Switcher + Active Stage + Wiring)",
          "7 - Guided Step-by-Step Flow (Step Goal + Primary Action + Receipt)"
        ];

        var COCKPIT_CAPS_4 = [4, 5, 6, 8];
        var SHAPER_COLS_4 = [1, 2, 3, 4];

        var PAGE_PRESETS_4 = [
          {
            id: "music_studio_cockpit",
            label: "Music Studio Cockpit (5 Primary Dials + 2-Col Shapers + Collapsed Deep Racks)",
            spec: { archetype: 0, cockpitCapIdx: 1, shaperColsIdx: 1, drawerPolicy: 0, feedbackPlacement: 0, mobileStackFirst: 1 }
          },
          {
            id: "family_daily_planner",
            label: "Family Mobile Planner (4 Primary Actions + 1-Col Cards + Sticky Feedback)",
            spec: { archetype: 3, cockpitCapIdx: 0, shaperColsIdx: 0, drawerPolicy: 0, feedbackPlacement: 2, mobileStackFirst: 1 }
          },
          {
            id: "board_coach_arena",
            label: "Game & Coach Arena (4 Primary Controls + 2-Col Review + Collapsed Engine Stats)",
            spec: { archetype: 2, cockpitCapIdx: 0, shaperColsIdx: 1, drawerPolicy: 0, feedbackPlacement: 1, mobileStackFirst: 1 }
          },
          {
            id: "engineering_bench_open",
            label: "Engineering Socket Bench (8 Primary Controls + 2-Col Shapers + Open Drawers)",
            spec: { archetype: 4, cockpitCapIdx: 3, shaperColsIdx: 1, drawerPolicy: 3, feedbackPlacement: 0, mobileStackFirst: 0 }
          }
        ];

        function encodePg12(specIn) {
          var s = specIn || {};
          var arch = Math.max(0, Math.min(7, Math.trunc(s.archetype === undefined ? 0 : s.archetype)));
          var cap  = Math.max(0, Math.min(3, Math.trunc(s.cockpitCapIdx === undefined ? 1 : s.cockpitCapIdx)));
          var cols = Math.max(0, Math.min(3, Math.trunc(s.shaperColsIdx === undefined ? 1 : s.shaperColsIdx)));
          var drw  = Math.max(0, Math.min(3, Math.trunc(s.drawerPolicy === undefined ? 0 : s.drawerPolicy)));
          var fbk  = Math.max(0, Math.min(3, Math.trunc(s.feedbackPlacement === undefined ? 0 : s.feedbackPlacement)));
          var mob  = Math.max(0, Math.min(1, Math.trunc(s.mobileStackFirst === undefined ? 1 : s.mobileStackFirst)));
          var bits12 = arch | (cap << 3) | (cols << 5) | (drw << 7) | (fbk << 9) | (mob << 11);
          return 28672 | (bits12 & 4095);
        }

        function decodePg12(codeIn) {
          var w = Math.trunc(Number(codeIn) || 0);
          if (w < 28672 || w >= 32768) {
            throw new RangeError("dqf.page_cartridge.decode: expected 12-bit PG1 word in [28672..32767], got " + String(codeIn));
          }
          var b = w & 4095;
          var arch = b & 7;
          var cap  = (b >>> 3) & 3;
          var cols = (b >>> 5) & 3;
          var drw  = (b >>> 7) & 3;
          var fbk  = (b >>> 9) & 3;
          var mob  = (b >>> 11) & 1;
          return {
            code: w,
            archetype: arch,
            archetypeName: ARCHETYPE_NAMES_8[arch],
            cockpitCapIdx: cap,
            maxCockpitDials: COCKPIT_CAPS_4[cap],
            shaperColsIdx: cols,
            shaperColumns: SHAPER_COLS_4[cols],
            drawerPolicy: drw,
            feedbackPlacement: fbk,
            mobileStackFirst: mob
          };
        }

        function packPatchHex(codeOrSpec) {
          var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodePg12(codeOrSpec);
          decodePg12(w);
          var tag = crc16Pg1(w);
          var u32 = (((w & 65535) << 16) | (tag & 65535)) >>> 0;
          return "PG1" + toHex8Upper(u32);
        }

        function unpackAndHealPatchHex(rawHex) {
          var clean = String(rawHex || "").trim().toUpperCase().replace(/^0X/, "");
          if (clean.indexOf("PG1") === 0) clean = clean.slice(3);
          if (!/^[0-9A-F]{8}$/.test(clean)) {
            throw new Error("PG1 patch expected PG1 + 8 hex digits");
          }
          var u32 = parseInt(clean, 16) >>> 0;
          var w0 = (u32 >>> 16) & 65535;
          var t0 = u32 & 65535;
          if (w0 >= 28672 && w0 < 32768 && crc16Pg1(w0) === t0) {
            var dPg0 = decodePg12(w0);
            return { ok: true, valid: 1, healed: false, healedBit: -1, flippedBit: -1, code: w0, spec: dPg0, decoded: dPg0, hex: "PG1" + toHex8Upper(u32) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mask = (1 << (31 - bit)) >>> 0;
            var cand = (u32 ^ mask) >>> 0;
            var cw = (cand >>> 16) & 65535;
            var ct = cand & 65535;
            if (cw >= 28672 && cw < 32768 && crc16Pg1(cw) === ct) {
              var dPgc = decodePg12(cw);
              return { ok: true, valid: 1, healed: true, healedBit: bit, flippedBit: bit, code: cw, spec: dPgc, decoded: dPgc, hex: "PG1" + toHex8Upper(cand) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in PG1 patch hex");
        }

        // Deterministic Use-Case & Relevance Sorter:
        // Orders controls by workflowStep/useCaseTier ASC, then usageBps (0..10000) DESC, then index ASC,
        // and partitions into Zone 1 Cockpit, Zone 2 Shapers, and Zone 3 Deep Cartridge Drawers.
        function rankControlsByUseCase(controlsIn, pgCodeOrSpec) {
          var cfg = typeof pgCodeOrSpec === "number"
            ? decodePg12(pgCodeOrSpec)
            : decodePg12(encodePg12(pgCodeOrSpec || {}));
          var list = Array.isArray(controlsIn) ? controlsIn : [];
          var indexed = [];
          for (var i = 0; i < list.length; i++) {
            var c = list[i] || {};
            var isHexWire = Boolean(c.isPatchWire || /PatchHex$/i.test(String(c.id || "")));
            var tier = isHexWire ? 3 : Math.max(1, Math.min(3, Math.trunc(c.tier === undefined ? 2 : c.tier)));
            var usage = Math.max(0, Math.min(10000, Math.trunc(c.usageBps === undefined ? 5000 : c.usageBps)));
            var step = Math.max(0, Math.trunc(c.workflowOrder === undefined ? i : c.workflowOrder));
            indexed.push({
              id: String(c.id || ("ctrl_" + i)),
              label: String(c.label || c.id || ("Control " + i)),
              role: String(c.role || "dial"),
              tier: tier,
              usageBps: usage,
              workflowOrder: step,
              isPatchWire: isHexWire,
              origIdx: i
            });
          }
          indexed.sort(function (a, b) {
            if (a.tier !== b.tier) return a.tier - b.tier;
            if (a.usageBps !== b.usageBps) return b.usageBps - a.usageBps;
            if (a.workflowOrder !== b.workflowOrder) return a.workflowOrder - b.workflowOrder;
            return a.origIdx - b.origIdx;
          });

          var z1Actions = [];
          var z1Dials = [];
          var z2Shapers = [];
          var z3Drawers = [];
          for (var k = 0; k < indexed.length; k++) {
            var item = indexed[k];
            if (item.tier === 1 && item.role === "action") {
              z1Actions.push(item);
            } else if (item.tier === 1 && z1Dials.length < cfg.maxCockpitDials) {
              z1Dials.push(item);
            } else if (item.tier <= 2 && !item.isPatchWire) {
              z2Shapers.push(item);
            } else {
              z3Drawers.push(item);
            }
          }
          // Within Zone 1 dials, sort by natural user workflow order (e.g. Style -> Length -> Form -> Tempo -> Meter)
          z1Dials.sort(function (a, b) {
            if (a.workflowOrder !== b.workflowOrder) return a.workflowOrder - b.workflowOrder;
            return b.usageBps - a.usageBps;
          });
          return {
            pgCode12: cfg.code,
            pgHex: packPatchHex(cfg.code),
            zone1Actions: z1Actions,
            zone1Dials: z1Dials,
            zone2Shapers: z2Shapers,
            zone3Drawers: z3Drawers
          };
        }

        function auditPageZones(rootEl) {
          if (!rootEl || typeof rootEl.querySelectorAll !== "function") {
            return { ok: true, headless: true, zoneCount: 0, issues: [] };
          }
          var zones = rootEl.querySelectorAll("[data-zone]");
          var issues = [];
          var lastRank = 0;
          var prevPanel = null;
          for (var i = 0; i < zones.length; i++) {
            var zEl = zones[i];
            var curPanel = typeof zEl.closest === "function" ? zEl.closest("[id^=\x27tab-\x27], [data-pg1]") : null;
            if (curPanel !== prevPanel) {
              lastRank = 0;
              prevPanel = curPanel;
            }
            var zAttr = String(zEl.getAttribute("data-zone") || "");
            var rank = zAttr.indexOf("1-") === 0 ? 1 : (zAttr.indexOf("2-") === 0 ? 2 : (zAttr.indexOf("3-") === 0 ? 3 : 4));
            if (rank < lastRank && rank <= 3 && lastRank <= 3) {
              issues.push("Zone order inversion: " + zAttr + " appeared after higher zone " + lastRank);
            }
            if (rank === 1) {
              var hexInputs = zEl.querySelectorAll("input[id$=\x27PatchHex\x27]");
              if (hexInputs && hexInputs.length > 0) {
                issues.push("Zone 1 Cockpit contains " + hexInputs.length + " raw PatchHex input(s); move deep hex wires to Zone 3 drawers");
              }
            }
            if (rank <= 3) lastRank = rank;
          }
          return { ok: issues.length === 0, headless: false, zoneCount: zones.length, issues: issues };
        }

        function countControlsInHtml(chunk) {
          var s = String(chunk || "");
          var btns = (s.match(/<button\b[^>]*>/gi) || []).length;
          var sels = (s.match(/<select\b[^>]*>/gi) || []).length;
          var txts = (s.match(/<textarea\b[^>]*>/gi) || []).length;
          var rawInps = s.match(/<input\b[^>]*>/gi) || [];
          var inps = 0;
          for (var i = 0; i < rawInps.length; i++) {
            if (!/\btype\s*=\s*[\x22\x27]hidden[\x22\x27]/i.test(rawInps[i])) inps++;
          }
          return btns + sels + txts + inps;
        }

        function stripClosedTagBlocks(htmlStr, tagName) {
          var out = String(htmlStr || "");
          var re = new RegExp("<" + tagName + "\\b[^>]*>[\\s\\S]*?<\\/" + tagName + ">", "gi");
          var prev = "";
          var guard = 0;
          while (out !== prev && guard < 8) {
            prev = out;
            out = out.replace(re, " ");
            guard++;
          }
          return out;
        }

        // Static / Headless Two-Tier PG1 UI Format & Conversion Readiness Auditor:
        //   1. Hard regression gate on converted data-zone tabs (monotonic 1->2->3 order + 0 Zone-1 PatchHex leaks).
        //   2. Objective conversion detector flagging legacy / partial tabs exceeding compact undrawered control budgets.
        function auditHtmlFormat(htmlIn, optSpec) {
          var cfg = optSpec || {};
          var maxUndrawered = Math.max(4, Math.min(32, Math.trunc(cfg.maxUndrawered === undefined ? 14 : cfg.maxUndrawered)));
          var clean = String(htmlIn || "")
            .replace(/<!--[\s\S]*?-->/g, " ")
            .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
            .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
          // Exclude top global command bar, tab strip, and modal overlays from per-tab cockpit density
          var bodyOnly = clean
            .replace(/<header\b[^>]*class\s*=\s*[\x22\x27][^\x22\x27]*\bcmd-bar\b[\s\S]*?<\/header>/gi, " ")
            .replace(/<nav\b[^>]*class\s*=\s*[\x22\x27][^\x22\x27]*\bcmd-tabs\b[\s\S]*?<\/nav>/gi, " ");

          var tabRe = /<(?:section|div)\b[^>]*\bid\s*=\s*[\x22\x27](tab-[A-Za-z0-9_-]+)[\x22\x27][^>]*>/gi;
          var starts = [];
          var m;
          while ((m = tabRe.exec(bodyOnly)) !== null) {
            starts.push({ id: m[1], idx: m.index });
          }

          var panels = [];
          if (starts.length > 0) {
            for (var s = 0; s < starts.length; s++) {
              var endIdx = (s + 1 < starts.length) ? starts[s + 1].idx : bodyOnly.length;
              var sliceRaw = bodyOnly.slice(starts[s].idx, endIdx);
              var modalIdx = sliceRaw.search(/<(?:div|section)\b[^>]*\bclass\s*=\s*[\x22\x27][^\x22\x27]*\bmodal-backdrop\b/i);
              if (modalIdx > 0) sliceRaw = sliceRaw.slice(0, modalIdx);
              panels.push({ id: starts[s].id, html: sliceRaw });
            }
          } else {
            var mainMatch = bodyOnly.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
            panels.push({ id: "main", html: mainMatch ? mainMatch[1] : bodyOnly });
          }

          var hardIssues = [];
          var panelReports = [];
          var convertedCount = 0;
          var compactOkCount = 0;
          var needsConversionCount = 0;

          for (var p = 0; p < panels.length; p++) {
            var pan = panels[p];
            var h = pan.html;
            var pg1Match = h.match(/\bdata-pg1\s*=\s*[\x22\x27](PG1[0-9A-Fa-f]{8})[\x22\x27]/);
            var pg1Hex = pg1Match ? pg1Match[1].toUpperCase() : "";

            var zoneRe = /\bdata-zone\s*=\s*[\x22\x27]([^\x22\x27]+)[\x22\x27]/gi;
            var zm;
            var z1 = 0, z2 = 0, z3 = 0, z4 = 0;
            var lastRank = 0;
            var orderOk = true;
            while ((zm = zoneRe.exec(h)) !== null) {
              var zv = zm[1];
              var r = zv.indexOf("1-") === 0 ? 1 : (zv.indexOf("2-") === 0 ? 2 : (zv.indexOf("3-") === 0 ? 3 : 4));
              if (r === 1) z1++;
              else if (r === 2) z2++;
              else if (r === 3) z3++;
              else z4++;
              if (r < lastRank && r <= 3 && lastRank <= 3) {
                orderOk = false;
                hardIssues.push(pan.id + ": zone order inversion (" + zv + " after zone " + lastRank + ")");
              }
              if (r <= 3) lastRank = r;
            }

            var undrawered = stripClosedTagBlocks(h, "details");
            var totalControls = countControlsInHtml(h);
            var undraweredControls = countControlsInHtml(undrawered);
            var drawerCount = (h.match(/<details\b[^>]*>/gi) || []).length;
            var exposedHexInputs = (undrawered.match(/<input\b[^>]*\bid\s*=\s*[\x22\x27][^\x22\x27]*PatchHex[\x22\x27][^>]*>/gi) || []).length;
            var semanticBtns = (h.match(/\bbtn-(?:go|stop|latch|warn)\b/g) || []).length;
            var dataDocCount = (h.match(/\bdata-doc\s*=\s*[\x22\x27]dqf\./gi) || []).length;

            if (z1 > 0 && exposedHexInputs > 0) {
              hardIssues.push(pan.id + ": " + exposedHexInputs + " raw *PatchHex input(s) exposed outside Zone-3 <details> drawers");
            }

            var status = "COMPACT_ARCHETYPE_OK";
            var recs = [];
            if (!orderOk || (z1 > 0 && exposedHexInputs > 0)) {
              status = "PG1_ZONE_VIOLATION";
              needsConversionCount++;
              recs.push("Restore monotonic 1-cockpit -> 2-shapers -> 3-drawers order and move *PatchHex inputs into Zone-3 <details>.");
            } else if (z1 > 0) {
              status = "CONVERTED_PG1";
              convertedCount++;
              if (!pg1Hex) recs.push("Optional: stamp data-pg1=\x22PG1...\x22 on tab root to lock cockpit dial cap.");
            } else if ((z2 + z3 + z4) > 0) {
              status = "PARTIAL_PG1";
              needsConversionCount++;
              recs.push("Wrap primary transport + top <= 6 everyday controls in data-zone=\x221-cockpit\x22 and secondary controls in data-zone=\x222-shapers\x22.");
            } else if (undraweredControls > maxUndrawered || exposedHexInputs > 0) {
              status = "NEEDS_PG1_CONVERSION";
              needsConversionCount++;
              recs.push("Partition " + undraweredControls + " undrawered controls into 1-cockpit (<= 6 dials), 2-shapers, and 3-drawers (<details>).");
              if (exposedHexInputs > 0) {
                recs.push("Move " + exposedHexInputs + " raw *PatchHex wire input(s) into a collapsed Zone-3 <details> drawer.");
              }
            } else {
              compactOkCount++;
            }

            panelReports.push({
              panelId: pan.id,
              status: status,
              pg1Hex: pg1Hex,
              zones: { z1: z1, z2: z2, z3: z3, z4: z4 },
              totalControls: totalControls,
              undraweredControls: undraweredControls,
              drawerCount: drawerCount,
              exposedHexInputs: exposedHexInputs,
              semanticBtns: semanticBtns,
              dataDocCount: dataDocCount,
              needsConversion: (status === "PARTIAL_PG1" || status === "NEEDS_PG1_CONVERSION" || status === "PG1_ZONE_VIOLATION"),
              recommendations: recs
            });
          }

          var readyPanels = convertedCount + compactOkCount;
          var readinessBps = panels.length > 0 ? Math.trunc((readyPanels * 10000) / panels.length) : 10000;

          return {
            ok: hardIssues.length === 0,
            hardIssues: hardIssues,
            panelCount: panels.length,
            convertedCount: convertedCount,
            compactOkCount: compactOkCount,
            needsConversionCount: needsConversionCount,
            readinessBps: readinessBps,
            panels: panelReports
          };
        }

        function compilePageTemplateHtml(specIn) {
          var s = specIn || {};
          var title = escHtml(s.title || "DQF Use-Case Studio");
          var primaryLabel = escHtml(s.primaryActionLabel || "Run Primary Action");
          var ranked = rankControlsByUseCase(s.controls || [], s.pgSpec || PAGE_PRESETS_4[0].spec);
          var cfg = decodePg12(ranked.pgCode12);
          var openAttr = cfg.drawerPolicy === 3 ? " open" : "";

          var z1Html = [];
          for (var i = 0; i < ranked.zone1Dials.length; i++) {
            var d = ranked.zone1Dials[i];
            z1Html.push("        <div><label class=\x22lbl\x22 for=\x22" + escHtml(d.id) + "\x22>" + escHtml(d.label) + "</label><select id=\x22" + escHtml(d.id) + "\x22></select></div>");
          }
          var z2Html = [];
          for (var j = 0; j < ranked.zone2Shapers.length; j++) {
            var sh = ranked.zone2Shapers[j];
            z2Html.push("      <div><label class=\x22lbl\x22 for=\x22" + escHtml(sh.id) + "\x22>" + escHtml(sh.label) + "</label><select id=\x22" + escHtml(sh.id) + "\x22></select></div>");
          }
          var z3Html = [];
          for (var m = 0; m < ranked.zone3Drawers.length; m++) {
            var dr = ranked.zone3Drawers[m];
            z3Html.push("      <div><label class=\x22lbl\x22 for=\x22" + escHtml(dr.id) + "\x22>" + escHtml(dr.label) + "</label><input type=\x22text\x22 id=\x22" + escHtml(dr.id) + "\x22 /></div>");
          }

          return [
            "<!-- PG1 Page Cartridge Blueprint (" + ranked.pgHex + ") -->",
            "<section class=\x22grid-12\x22 data-pg1=\x22" + ranked.pgHex + "\x22>",
            "  <!-- ZONE 1: ABOVE-THE-FOLD PRIMARY USE-CASE COCKPIT -->",
            "  <div class=\x22col-12 card\x22 data-zone=\x221-cockpit\x22>",
            "    <div style=\x22display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;\x22>",
            "      <h2>" + title + "</h2>",
            "      <div style=\x22display:flex;gap:6px;flex-wrap:wrap;\x22>",
            "        <button type=\x22button\x22 id=\x22btnPrimaryGo\x22 class=\x22btn-go mono\x22>" + primaryLabel + "</button>",
            "        <button type=\x22button\x22 id=\x22btnPrimaryStop\x22 class=\x22btn-stop mono\x22>Stop</button>",
            "        <button type=\x22button\x22 id=\x22btnOpenFeedback\x22 class=\x22btn-latch mono\x22 data-zone=\x224-feedback\x22>Feedback [Alt+F]</button>",
            "      </div>",
            "    </div>",
            "    <div class=\x22row-4 mono\x22>",
            z1Html.join("\n"),
            "    </div>",
            "  </div>",
            "  <!-- ZONE 2: FREQUENT SHAPERS & PRESETS -->",
            "  <div class=\x22col-12 card\x22 data-zone=\x222-shapers\x22>",
            "    <div class=\x22row-" + Math.min(4, Math.max(2, cfg.shaperColumns)) + " mono\x22>",
            z2Html.join("\n"),
            "    </div>",
            "  </div>",
            "  <!-- ZONE 3: PROGRESSIVE-DISCLOSURE DEEP CARTRIDGE DRAWERS -->",
            "  <div class=\x22col-12 card\x22 data-zone=\x223-drawers\x22>",
            "    <details class=\x22sub dqf-cart-drawer\x22" + openAttr + ">",
            "      <summary class=\x22mono\x22>Advanced Cartridge Parameters &amp; Chiral16 Patch Wires</summary>",
            "      <div class=\x22row-3 mono\x22 style=\x22margin-top:8px;\x22>",
            z3Html.join("\n"),
            "      </div>",
            "    </details>",
            "  </div>",
            "</section>"
          ].join("\n");
        }

        // Plug-and-Play Module Page Compiler:
        // Compiles a 4-Zone PG1-sealed page/tab HTML shell with relevance-ranked controls
        // AND declarative [data-dqf-slot] uiSpec module sockets ready for 1-call hydration
        // by DQF.ui.mountPageModules({ rootEl, pinCtrl, springDocs }).
        function compileModulePageHtml(blueprintIn) {
          var bp = blueprintIn || {};
          var secIdAttr = bp.sectionId ? (" id=\x22" + escHtml(bp.sectionId) + "\x22") : "";
          var title = escHtml(bp.title || "DQF Plug-and-Play Studio");
          var subtitle = bp.subtitle ? escHtml(bp.subtitle) : "";
          var goId = escHtml(bp.primaryActionId || "btnPrimaryGo");
          var primaryLabel = escHtml(bp.primaryActionLabel || "Run Primary Action");
          var stopId = escHtml(bp.stopActionId || "btnPrimaryStop");
          var includeFeedback = bp.includeFeedback !== false;
          var ranked = rankControlsByUseCase(bp.controls || [], bp.pgSpec || PAGE_PRESETS_4[0].spec);
          var cfg = decodePg12(ranked.pgCode12);
          var openDefault = cfg.drawerPolicy === 3 ? " open" : "";
          var basePinCursor = Math.max(20, Math.trunc(bp.basePinStart === undefined ? 90 : bp.basePinStart));

          function renderRankedCtrl(ctrl, defaultKind) {
            var cid = escHtml(ctrl.id);
            var clbl = escHtml(ctrl.label);
            if (ctrl.isPatchWire || defaultKind === "text") {
              return "        <div><label class=\x22lbl\x22 for=\x22" + cid + "\x22>" + clbl + "</label><input type=\x22text\x22 id=\x22" + cid + "\x22 class=\x22mono\x22 /></div>";
            }
            return "        <div><label class=\x22lbl\x22 for=\x22" + cid + "\x22>" + clbl + "</label><select id=\x22" + cid + "\x22 class=\x22mono\x22></select></div>";
          }

          var z1ExtraBtns = [];
          for (var a = 0; a < ranked.zone1Actions.length; a++) {
            var act = ranked.zone1Actions[a];
            z1ExtraBtns.push("        <button type=\x22button\x22 id=\x22" + escHtml(act.id) + "\x22 class=\x22btn-sec mono\x22>" + escHtml(act.label) + "</button>");
          }

          var z1DialsHtml = [];
          for (var i = 0; i < ranked.zone1Dials.length; i++) {
            z1DialsHtml.push(renderRankedCtrl(ranked.zone1Dials[i], "select"));
          }

          var z2ShapersHtml = [];
          for (var j = 0; j < ranked.zone2Shapers.length; j++) {
            z2ShapersHtml.push(renderRankedCtrl(ranked.zone2Shapers[j], "select"));
          }

          var slotList = Array.isArray(bp.cartridgeSlots) ? bp.cartridgeSlots : [];
          var z3DrawersHtml = [];
          for (var s = 0; s < slotList.length; s++) {
            var sl = slotList[s] || {};
            var slotId = String(sl.slotId || ("slot_" + s)).replace(/[^A-Za-z0-9_-]/g, "_");
            var sockKind = escHtml(sl.socketKind || "any");
            var defBid = escHtml(sl.defaultBrickId || "");
            var slotTitle = escHtml(sl.title || ("Cartridge Module: " + (sl.defaultBrickId || slotId)));
            var slotPin = Math.max(10, Math.trunc(sl.basePin === undefined ? (basePinCursor + s * 10) : sl.basePin));
            var slotOpen = sl.open === true ? " open" : (sl.open === false ? "" : openDefault);
            z3DrawersHtml.push(
              "    <details class=\x22sub dqf-cart-drawer\x22" + slotOpen + ">\n" +
              "      <summary class=\x22mono\x22>" + slotTitle + "</summary>\n" +
              "      <div id=\x22dqfModuleSlot_" + escHtml(slotId) + "\x22 data-dqf-slot=\x22" + escHtml(slotId) + "\x22 data-socket-kind=\x22" + sockKind + "\x22 data-default-brick=\x22" + defBid + "\x22 data-base-pin=\x22" + slotPin + "\x22 style=\x22margin-top:8px;\x22></div>\n" +
              "    </details>"
            );
          }

          if (ranked.zone3Drawers.length > 0) {
            var z3Ctrls = [];
            for (var m = 0; m < ranked.zone3Drawers.length; m++) {
              z3Ctrls.push(renderRankedCtrl(ranked.zone3Drawers[m], "text"));
            }
            z3DrawersHtml.push(
              "    <details class=\x22sub dqf-cart-drawer\x22" + openDefault + ">\n" +
              "      <summary class=\x22mono\x22>Advanced Telemetry &amp; Chiral16 Patch Wires</summary>\n" +
              "      <div class=\x22row-3 mono\x22 style=\x22margin-top:8px;\x22>\n" +
              z3Ctrls.join("\n") + "\n" +
              "      </div>\n" +
              "    </details>"
            );
          }

          var lines = [
            "<!-- PG1 Plug-and-Play Module Page (" + ranked.pgHex + ") -->",
            "<section" + secIdAttr + " class=\x22grid-12\x22 data-pg1=\x22" + ranked.pgHex + "\x22>",
            "  <!-- ZONE 1: ABOVE-THE-FOLD PRIMARY USE-CASE COCKPIT -->",
            "  <div class=\x22col-12 card\x22 data-zone=\x221-cockpit\x22>",
            "    <div style=\x22display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;\x22>",
            "      <div><h2>" + title + "</h2>" + (subtitle ? ("<div class=\x22mono\x22 style=\x22font-size:11px;color:var(--muted);\x22>" + subtitle + "</div>") : "") + "</div>",
            "      <div style=\x22display:flex;gap:6px;flex-wrap:wrap;\x22>",
            "        <button type=\x22button\x22 id=\x22" + goId + "\x22 class=\x22btn-go mono\x22>" + primaryLabel + "</button>",
            "        <button type=\x22button\x22 id=\x22" + stopId + "\x22 class=\x22btn-stop mono\x22>Stop</button>"
          ];
          for (var eb = 0; eb < z1ExtraBtns.length; eb++) lines.push(z1ExtraBtns[eb]);
          lines.push("      </div>", "    </div>");
          if (z1DialsHtml.length > 0) {
            lines.push("    <div class=\x22row-4 mono\x22>", z1DialsHtml.join("\n"), "    </div>");
          }
          lines.push("  </div>");

          if (z2ShapersHtml.length > 0) {
            lines.push(
              "  <!-- ZONE 2: FREQUENT SHAPERS & PRESETS -->",
              "  <div class=\x22col-12 card\x22 data-zone=\x222-shapers\x22>",
              "    <div class=\x22row-" + Math.min(4, Math.max(2, cfg.shaperColumns)) + " mono\x22>",
              z2ShapersHtml.join("\n"),
              "    </div>",
              "  </div>"
            );
          }

          if (z3DrawersHtml.length > 0) {
            lines.push(
              "  <!-- ZONE 3: PLUG-IN CARTRIDGE MODULE SLOTS & DEEP HEX DRAWERS -->",
              "  <div class=\x22col-12 card\x22 data-zone=\x223-drawers\x22>",
              z3DrawersHtml.join("\n"),
              "  </div>"
            );
          }

          if (includeFeedback) {
            lines.push(
              "  <!-- ZONE 4: 1-CLICK FBK1 FEEDBACK & ALT+F WIRING INSPECTOR -->",
              "  <div class=\x22col-12 card\x22 data-zone=\x224-feedback\x22>",
              "    <div data-dqf-feedback-mount=\x221\x22 style=\x22display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;\x22>",
              "      <span class=\x22mono\x22 style=\x22font-size:11px;color:var(--muted);\x22>Rate Output or Inspect Live SISO Wiring (Alt+F)</span>",
              "      <button type=\x22button\x22 id=\x22btnOpenFeedback\x22 class=\x22btn-latch mono\x22>Feedback &amp; Wiring [Alt+F]</button>",
              "    </div>",
              "  </div>"
            );
          }

          lines.push("</section>");
          return lines.join("\n");
        }

        return {
          kind: "codec",
          encode: encodePg12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodePg12(codeOrHex);
          },
          ops: {
            ARCHETYPE_NAMES_8: ARCHETYPE_NAMES_8,
            PAGE_PRESETS_4: PAGE_PRESETS_4,
            encodePg12: encodePg12,
            decodePg12: decodePg12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            rankControlsByUseCase: rankControlsByUseCase,
            auditPageZones: auditPageZones,
            auditHtmlFormat: auditHtmlFormat,
            compilePageTemplateHtml: compilePageTemplateHtml,
            compileModulePageHtml: compileModulePageHtml
          },
          verify: function () {
            if (CEIL_SQ53 !== 94906265) return false;
            for (var c = 28672; c < 32768; c++) {
              if (encodePg12(decodePg12(c)) !== c) return false;
            }
            var sample = encodePg12(PAGE_PRESETS_4[0].spec);
            var hx = packPatchHex(sample);
            var rawU = parseInt(hx.slice(3), 16) >>> 0;
            for (var b = 0; b < 32; b++) {
              var bad = "PG1" + toHex8Upper((rawU ^ ((1 << (31 - b)) >>> 0)) >>> 0);
              var h = unpackAndHealPatchHex(bad);
              if (!h.healed || h.healedBit !== b || h.hex !== hx) return false;
            }
            var ranked = rankControlsByUseCase([
              { id: "inpDistPatchHex", label: "DX1 Hex", tier: 1, usageBps: 9900 },
              { id: "selSongDur", label: "Song Length", tier: 1, usageBps: 9200, workflowOrder: 2 },
              { id: "selGenrePreset", label: "Style & Genre", tier: 1, usageBps: 9600, workflowOrder: 1 },
              { id: "selFxChorus", label: "Chorus Depth", tier: 2, usageBps: 4200, workflowOrder: 8 }
            ], sample);
            if (ranked.zone1Dials.length !== 2 || ranked.zone1Dials[0].id !== "selGenrePreset" || ranked.zone3Drawers.length !== 1) {
              return false;
            }
            var tpl = compilePageTemplateHtml({ title: "Test Studio", controls: [{ id: "selGenre", label: "Genre", tier: 1 }, { id: "inpDistPatchHex", label: "DX1 Hex", tier: 3 }] });
            var audGood = auditHtmlFormat("<section id=\x22tab-main\x22>" + tpl + "</section>");
            if (!audGood.ok || audGood.convertedCount !== 1 || audGood.needsConversionCount !== 0) return false;
            var legacyControls = [];
            for (var li = 0; li < 16; li++) legacyControls.push("<button type=\x22button\x22 id=\x22b" + li + "\x22>B</button>");
            var audLegacy = auditHtmlFormat("<section id=\x22tab-legacy\x22>" + legacyControls.join("") + "</section>");
            if (!audLegacy.ok || audLegacy.panels[0].status !== "NEEDS_PG1_CONVERSION") return false;
            var audBadOrder = auditHtmlFormat("<section id=\x22tab-bad\x22><div data-zone=\x223-drawers\x22></div><div data-zone=\x221-cockpit\x22></div></section>");
            if (audBadOrder.ok || audBadOrder.panels[0].status !== "PG1_ZONE_VIOLATION") return false;
            var modHtml = compileModulePageHtml({
              sectionId: "tab-plug",
              title: "Plug-and-Play Studio",
              controls: [
                { id: "selPrimaryStyle", label: "Style", tier: 1, usageBps: 9800, workflowOrder: 1 },
                { id: "selQuickPreset", label: "Preset", tier: 2, usageBps: 6500, workflowOrder: 2 },
                { id: "inpRawPatchHex", label: "Raw Patch Hex", tier: 1, usageBps: 9900 }
              ],
              cartridgeSlots: [
                { slotId: "main_fx", title: "FX1 Studio Rack", socketKind: "studio_fx", defaultBrickId: "dqf.fx_rack", basePin: 90 }
              ]
            });
            var audMod = auditHtmlFormat(modHtml);
            if (!audMod.ok || audMod.readinessBps !== 10000 || audMod.convertedCount !== 1 || modHtml.indexOf("data-dqf-slot=\x22main_fx\x22") < 0) {
              return false;
            }
            return tpl.indexOf("data-zone=\x221-cockpit\x22") >= 0 && tpl.indexOf("data-zone=\x223-drawers\x22") >= 0;
          }
        };
      }
    }, install_ui_page_layout);
  }

  install_ui_page_layout._dqfInstallId = "install_ui_page_layout";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_page_layout);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_ui_page_layout(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_ui_page_layout = install_ui_page_layout;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_page_layout: install_ui_page_layout };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
