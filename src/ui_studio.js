/* ============================================================================
 * @dqf/ui-studio (src/ui_studio.js) — Brick 5B
 * 90° Read-Only Telemetry & Ergonomics Kit (Zero Kernel Coupling):
 *   1. HELIX_SIN_Q64 256-Step Zero-Trig Integer Sine/Cosine & 3D Orbit Camera
 *   2. Alt+T Dual-Audience Label Controller (Dual / Friendly / Technical)
 *   3. Tactile Spring-Loaded 1-2-3 Pull-Tab ([data-doc]) Self-Documentation Kit:
 *      - Level-1 Hover Micro-Whisper (140 ms, toggleable in Alt+D drawer)
 *      - Anchor-relative card + dynamic integer width interpolation (320..456 px)
 *      - 56% (L3) & 92% (Auto-Latch) spring gauge detents + corner pull/fold handle
 *      - Space / L mid-pull latch + Alt+Left / Alt+Right topic stepping + refreshGrips()
 *      - Theme-neutral CSS custom properties (--panel, --sub, --border, --text, --cyan...)
 *   4. Opt-In RFC-4180 CSV & Clipboard TSV Table Exporter + Headless Verify Hook
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfUiStudioModule(root) {
  "use strict";

  function install_ui_studio(DQF) {
    // 65-entry monotone quarter-wave integer sine LUT (Q1024, 256 steps/circle)
    var HELIX_SIN_Q64 = new Int32Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  461,  483,  505,  527,  549,
       570,  591,  612,  632,  652,  672,  691,  710,
       724,  741,  759,  776,  792,  808,  824,  839,
       854,  868,  882,  895,  908,  920,  932,  943,
       954,  964,  973,  982,  990,  998, 1005, 1008,
      1013, 1017, 1020, 1022, 1023, 1024, 1024, 1024, 1024
    ]);

    function sin256(step) {
      var idx = ((Math.trunc(step) % 256) + 256) & 255;
      var q = idx >>> 6, r = idx & 63;
      if (q === 0) return HELIX_SIN_Q64[r];
      if (q === 1) return HELIX_SIN_Q64[64 - r];
      if (q === 2) return -HELIX_SIN_Q64[r];
      return -HELIX_SIN_Q64[64 - r];
    }

    function cos256(step) {
      return sin256(Math.trunc(step) + 64);
    }

    function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
      var cyaw = cos256(yaw256), syaw = sin256(yaw256);
      var cp = cos256(pitch256), sp = sin256(pitch256);
      var rx = Math.trunc((xQ * cyaw - yQ * syaw) / 1024);
      var ry = Math.trunc((xQ * syaw + yQ * cyaw) / 1024);
      var rz = Math.trunc((ry * sp + zQ * cp) / 1024);
      var depth = Math.trunc((ry * cp - zQ * sp) / 1024);
      return [cx + rx, cy - rz, depth];
    }

    function polyRing256(ctx, cx, cy, rad, segments) {
      var segs = Math.max(8, Math.trunc(segments));
      var step = Math.max(1, Math.trunc(256 / segs));
      ctx.beginPath();
      for (var i = 0; i <= segs; i++) {
        var ang = i * step;
        var px = cx + Math.trunc((rad * cos256(ang)) / 1024);
        var py = cy + Math.trunc((rad * sin256(ang)) / 1024);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    function polyDot(ctx, cx, cy, rad, fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      for (var i = 0; i < 12; i++) {
        var ang = Math.trunc((i * 256) / 12);
        var px = cx + Math.trunc((rad * cos256(ang)) / 1024);
        var py = cy + Math.trunc((rad * sin256(ang)) / 1024);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    // Discrete Integer Spring Recoil Step (posPx >= 0, velPx <= 0 -> exact ground 0)
    function stepSpringRecoil(posPx, velPx) {
      if (posPx <= 0) return [0, 0];
      var accel = -Math.max(2, Math.trunc((posPx * 22) / 100));
      var nextVel = Math.trunc(((velPx + accel) * 72) / 100);
      var nextPos = posPx + nextVel;
      if (nextPos <= 1) return [0, 0];
      return [nextPos, nextVel];
    }

    function fmtPctFromBps(bps) {
      var b = Math.trunc(bps);
      var whole = Math.trunc(b / 100);
      var frac = Math.abs(b % 100);
      return whole + "." + String(frac).padStart(2, "0") + "%";
    }

    // ---- Pure RFC-4180 CSV & Clipboard TSV Table Formatters ----
    function escapeCsvCell(val) {
      var s = val === undefined || val === null ? "" : String(val);
      if (s.indexOf(",") !== -1 || s.indexOf('"') !== -1 || s.indexOf("\n") !== -1 || s.indexOf("\r") !== -1) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    }

    function escapeTsvCell(val) {
      var s = val === undefined || val === null ? "" : String(val);
      return s.replace(/[\t\r\n]+/g, " ").trim();
    }

    function formatDelimitedTable(headers, rows, sep) {
      var delim = sep === "\t" ? "\t" : ",";
      var isTsv = delim === "\t";
      var esc = isTsv ? escapeTsvCell : escapeCsvCell;
      var eol = isTsv ? "\n" : "\r\n";
      var lines = [];
      if (Array.isArray(headers) && headers.length > 0) {
        var hCells = [];
        for (var h = 0; h < headers.length; h++) hCells.push(esc(headers[h]));
        lines.push(hCells.join(delim));
      }
      var list = Array.isArray(rows) ? rows : [];
      for (var r = 0; r < list.length; r++) {
        var row = list[r] || [];
        var rCells = [];
        for (var c = 0; c < row.length; c++) rCells.push(esc(row[c]));
        lines.push(rCells.join(delim));
      }
      return lines.join(eol);
    }

    function downloadCsv(filename, headers, rows) {
      var csv = formatDelimitedTable(headers, rows, ",");
      if (typeof document !== "undefined" && typeof Blob !== "undefined" && typeof URL !== "undefined") {
        var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename || "dqf_export.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 250);
      }
      return csv;
    }

    function copyTsv(headers, rows, onDone) {
      var tsv = formatDelimitedTable(headers, rows, "\t");
      var rowCount = Array.isArray(rows) ? rows.length : 0;
      function finish(ok) {
        if (typeof onDone === "function") onDone(tsv, rowCount, ok);
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(tsv).then(function () { finish(true); }, function () { finish(false); });
      } else if (typeof document !== "undefined" && document.body) {
        var ta = document.createElement("textarea");
        ta.value = tsv;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var okExec = false;
        try { okExec = Boolean(document.execCommand("copy")); } catch (_) { okExec = false; }
        document.body.removeChild(ta);
        finish(okExec);
      } else {
        finish(false);
      }
      return tsv;
    }

    // Opt-In Table Export Controller (Alt+E CSV / Alt+C TSV bound ONLY when explicitly invoked)
    function bindTableExport(opts) {
      var cfg = opts || {};
      var getTable = cfg.getTable;
      if (typeof getTable !== "function") {
        throw new Error("DQF.ui.bindTableExport requires a getTable() provider.");
      }

      function runCsv() {
        var spec = getTable() || {};
        var csv = downloadCsv(spec.filename || "dqf_table.csv", spec.headers || [], spec.rows || []);
        if (typeof cfg.onExport === "function") cfg.onExport("csv", (spec.rows || []).length, spec.filename || "dqf_table.csv");
        return csv;
      }

      function runTsv() {
        var spec = getTable() || {};
        return copyTsv(spec.headers || [], spec.rows || [], function (tsv, count, ok) {
          if (typeof cfg.onExport === "function") cfg.onExport("tsv", count, ok ? "clipboard" : "fallback");
        });
      }

      if (cfg.csvButton && typeof cfg.csvButton.addEventListener === "function") {
        cfg.csvButton.addEventListener("click", runCsv);
      }
      if (cfg.tsvButton && typeof cfg.tsvButton.addEventListener === "function") {
        cfg.tsvButton.addEventListener("click", runTsv);
      }

      var keyHandler = null;
      if (cfg.enableShortcuts !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        keyHandler = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === "e" || e.key === "E") {
            e.preventDefault();
            runCsv();
          } else if (e.key === "c" || e.key === "C") {
            e.preventDefault();
            runTsv();
          }
        };
        window.addEventListener("keydown", keyHandler);
      }

      return {
        exportCsv: runCsv,
        copyTsv: runTsv,
        unbind: function () {
          if (keyHandler && typeof window !== "undefined") window.removeEventListener("keydown", keyHandler);
        }
      };
    }

    function registerHeadlessVerify(fn) {
      if (typeof fn === "function" && root) {
        root.__DQF_APP_VERIFY__ = fn;
      }
      return fn;
    }

    // ---- Browser DOM Controllers (Skipped cleanly in headless Node/Worker tests) ----
    function bindDualLabels(badgeEl) {
      var modes = ["dual", "friendly", "tech"];
      var labels = ["Dual (Alt+T)", "Friendly (Alt+T)", "Technical (Alt+T)"];
      var idx = 0;
      return {
        cycle: function () {
          idx = (idx + 1) % 3;
          if (typeof document !== "undefined" && document.body) {
            document.body.setAttribute("data-label-mode", modes[idx]);
          }
          if (badgeEl) badgeEl.textContent = "Labels: " + labels[idx];
          return modes[idx];
        }
      };
    }

    // Declarative Spring-Loaded 1-2-3 Pull-Tab ([data-doc="key"]) Kit
    function initSelfDocSpring(topics, liveWalkthroughFn) {
      if (typeof document === "undefined" || !document.body) return null;

      var styleEl = document.createElement("style");
      styleEl.textContent = [
        "[data-doc]{position:relative;}",
        ".dqf-pull-grip{display:inline-flex;align-items:center;padding:1px 5px;margin-left:5px;border-radius:4px;font-size:10px;color:var(--emerald,#34d399);background:rgba(52,211,153,0.1);border:1px solid rgba(52,211,153,0.34);cursor:ew-resize;user-select:none;touch-action:none;vertical-align:middle;}",
        ".dqf-pull-grip:hover{background:rgba(52,211,153,0.22);border-color:var(--emerald,#34d399);}",
        "body.dqf-doc-xray [data-doc]{outline:1px dashed var(--cyan,#22d3ee);outline-offset:3px;border-radius:6px;}",
        "@keyframes dqfDocPulse{0%{box-shadow:0 0 0 0 rgba(34,211,238,0.65);}100%{box-shadow:0 0 0 9px rgba(34,211,238,0);}}",
        ".dqf-doc-pulse{border-radius:6px;animation:dqfDocPulse 800ms ease-out 2;}",
        "#dqfL1Whisper{position:fixed;z-index:84;pointer-events:none;max-width:340px;padding:4px 9px;border-radius:7px;background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);color:var(--text,#e2e8f0);font-size:10.6px;line-height:1.38;box-shadow:0 8px 22px rgba(0,0,0,0.45);}",
        "#dqfSpringCard{position:fixed;right:16px;top:74px;z-index:85;width:366px;max-width:calc(100vw - 28px);background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);border-radius:13px;padding:12px 14px;box-shadow:0 16px 38px rgba(0,0,0,0.58);color:var(--text,#e2e8f0);font-size:12px;line-height:1.5;}",
        "@media (min-width:1040px){body.dqf-drawer-open{padding-right:406px;transition:padding-right 160ms ease-out;}body.dqf-drawer-open #dqfSpringCard{right:418px;}}",
        "#dqfDocDrawer{position:fixed;top:0;right:0;bottom:0;z-index:92;width:396px;max-width:94vw;background:var(--panel,#0b1221);border-left:1px solid var(--cyan,#22d3ee);box-shadow:-12px 0 34px rgba(0,0,0,0.55);color:var(--text,#e2e8f0);display:flex;flex-direction:column;transform:translateX(104%);transition:transform 160ms ease-out;}",
        "#dqfDocDrawer.dqf-open{transform:translateX(0);}",
        ".dqf-rel-pill{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;font-size:10px;background:rgba(34,211,238,0.1);border:1px solid rgba(34,211,238,0.35);color:var(--cyan,#22d3ee);cursor:pointer;}",
        ".dqf-rel-pill:hover{background:rgba(34,211,238,0.22);border-color:var(--cyan,#22d3ee);}",
        ".dqf-corner-grip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:6px;font-size:10px;background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);color:var(--emerald,#34d399);cursor:nwse-resize;user-select:none;}"
      ].join("");
      document.head.appendChild(styleEl);

      var whisper = document.createElement("div");
      whisper.id = "dqfL1Whisper";
      whisper.className = "hidden mono";
      document.body.appendChild(whisper);

      var card = document.createElement("div");
      card.id = "dqfSpringCard";
      card.className = "hidden";
      document.body.appendChild(card);

      var drawer = document.createElement("aside");
      drawer.id = "dqfDocDrawer";
      drawer.setAttribute("aria-label", "Docked Level-3 Architecture Reference Drawer (Alt+D)");
      document.body.appendChild(drawer);

      var topicKeys = Object.keys(topics || {});
      var st = {
        activeKey: topicKeys[0] || "",
        anchorEl: null,
        pullPx: 0,
        velPx: 0,
        latched: false,
        foldedL2: false,
        pulling: false,
        startX: 0,
        basePullPx: 24,
        rafId: 0,
        drawerOpen: false,
        hoverEnabled: true,
        hoverTimer: 0
      };

      function hideWhisper() {
        if (st.hoverTimer) {
          clearTimeout(st.hoverTimer);
          st.hoverTimer = 0;
        }
        whisper.classList.add("hidden");
      }

      function showWhisperFor(host, key) {
        if (!st.hoverEnabled || st.pulling || !card.classList.contains("hidden")) return;
        var t = topics[key];
        if (!t) return;
        var summary = String(t.short || t.l1 || t.title);
        if (summary.length > 82) summary = summary.slice(0, 80) + "...";
        whisper.textContent = "1 \u00b7 " + summary + " \u00b7 \u2af6\u25b8 pull 2/3";
        whisper.classList.remove("hidden");
        if (host && typeof host.getBoundingClientRect === "function") {
          var rect = host.getBoundingClientRect();
          var vw = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1200;
          var vh = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
          var leftPx = Math.max(10, Math.min(vw - 352, Math.trunc(rect.left)));
          var topPx = Math.trunc(rect.bottom) + 6;
          if (topPx > vh - 44) topPx = Math.max(10, Math.trunc(rect.top) - 34);
          whisper.style.left = leftPx + "px";
          whisper.style.top = topPx + "px";
        }
      }

      function levelForPull(px) {
        if (st.foldedL2) return 2;
        if (st.latched || px >= 135) return 3;
        if (px >= 10) return 2;
        return 1;
      }

      function cardWidthForPull(px) {
        if (st.foldedL2) return 348;
        if (st.latched) return 456;
        var clamped = Math.min(240, Math.max(0, Math.trunc(px)));
        return 320 + Math.trunc((clamped * 136) / 240);
      }

      function positionCardNearAnchor(widthPx) {
        card.style.width = widthPx + "px";
        if (!st.anchorEl || typeof st.anchorEl.getBoundingClientRect !== "function") {
          card.style.left = "";
          card.style.right = st.drawerOpen ? "412px" : "16px";
          card.style.top = "74px";
          return;
        }
        var rect = st.anchorEl.getBoundingClientRect();
        var vw = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
        var vh = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 820;
        var rightReserve = (st.drawerOpen && vw >= 1040) ? 412 : 16;
        var maxLeft = Math.max(12, vw - widthPx - rightReserve);
        var leftPx = Math.max(12, Math.min(maxLeft, Math.trunc(rect.left)));
        var topPx = Math.max(54, Math.min(Math.max(54, vh - 290), Math.trunc(rect.bottom) + 8));
        card.style.right = "auto";
        card.style.left = leftPx + "px";
        card.style.top = topPx + "px";
      }

      function stepTopicOffset(delta) {
        if (!topicKeys.length) return;
        var idx = topicKeys.indexOf(st.activeKey);
        if (idx < 0) idx = 0;
        var nxt = topicKeys[(idx + delta + topicKeys.length) % topicKeys.length];
        st.activeKey = nxt;
        st.anchorEl = document.querySelector('[data-doc="' + nxt + '"]');
        pulseTopicInDom(nxt);
        if (st.drawerOpen) renderDrawer();
        if (!card.classList.contains("hidden")) renderCard();
      }

      function getRelatedKeys(key) {
        var t = topics[key];
        if (!t) return [];
        if (Array.isArray(t.rel) && t.rel.length) {
          return t.rel.filter(function (rk) { return Boolean(topics[rk]); });
        }
        var idx = topicKeys.indexOf(key);
        if (idx < 0 || topicKeys.length < 2) return [];
        var out = [];
        var prev = topicKeys[(idx - 1 + topicKeys.length) % topicKeys.length];
        var next = topicKeys[(idx + 1) % topicKeys.length];
        if (prev !== key) out.push(prev);
        if (next !== key && next !== prev) out.push(next);
        return out;
      }

      function pulseTopicInDom(key) {
        if (!key) return;
        var target = document.querySelector('[data-doc="' + key + '"],[data-doc-input="' + key + '"]');
        if (!target) return;
        target.classList.remove("dqf-doc-pulse");
        void target.offsetWidth;
        target.classList.add("dqf-doc-pulse");
      }

      function formatL3Html(l3Val) {
        if (!l3Val) return "";
        if (Array.isArray(l3Val)) {
          return l3Val.map(function (p) { return '<p style="margin:0 0 8px 0;">' + p + "</p>"; }).join("");
        }
        return String(l3Val);
      }

      function renderRelPillsHtml(key) {
        var rels = getRelatedKeys(key);
        if (!rels.length) return "";
        var pills = [];
        for (var i = 0; i < rels.length; i++) {
          var rk = rels[i];
          pills.push('<button type="button" class="dqf-rel-pill mono" data-rel-topic="' + rk + '">\u21aa ' + topics[rk].title + "</button>");
        }
        return '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;padding-top:7px;border-top:1px dashed var(--border,#1d2c4a);">' + pills.join("") + "</div>";
      }

      function bindRelPillClicks(container, preferDrawer) {
        var btns = container.querySelectorAll("[data-rel-topic]");
        for (var i = 0; i < btns.length; i++) {
          (function (btn) {
            btn.onclick = function () {
              var nxtKey = btn.getAttribute("data-rel-topic");
              if (!topics[nxtKey]) return;
              st.activeKey = nxtKey;
              st.anchorEl = document.querySelector('[data-doc="' + nxtKey + '"]');
              pulseTopicInDom(nxtKey);
              if (preferDrawer || st.drawerOpen) renderDrawer();
              if (!card.classList.contains("hidden")) {
                st.latched = true;
                st.foldedL2 = false;
                st.pullPx = 220;
                renderCard();
              }
            };
          })(btns[i]);
        }
      }

      function renderDrawer() {
        if (!st.drawerOpen) {
          drawer.classList.remove("dqf-open");
          document.body.classList.remove("dqf-drawer-open");
          return;
        }
        if (!topics[st.activeKey] && topicKeys.length) st.activeKey = topicKeys[0];
        var t = topics[st.activeKey];
        if (!t) return;
        hideWhisper();
        drawer.classList.add("dqf-open");
        document.body.classList.add("dqf-drawer-open");

        var optsHtml = [];
        for (var i = 0; i < topicKeys.length; i++) {
          var k = topicKeys[i];
          optsHtml.push('<option value="' + k + '"' + (k === st.activeKey ? " selected" : "") + ">" + (i + 1) + ". " + topics[k].title + "</option>");
        }
        var liveTxt = typeof liveWalkthroughFn === "function" ? liveWalkthroughFn(st.activeKey) : "";
        drawer.innerHTML = [
          '<div style="padding:12px 14px;background:var(--sub,#050912);border-bottom:1px solid var(--border,#1d2c4a);">',
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">',
          '<strong class="mono" style="color:var(--cyan,#22d3ee);font-size:12px;">\u21e5 Docked L3 Spec (Alt+D \u2022 F1)</strong>',
          '<div style="display:flex;gap:4px;align-items:center;">',
          '<button type="button" id="dqfDrawerHoverBtn" class="dqf-rel-pill mono" title="Toggle Level-1 140 ms hover micro-whispers">L1: ' + (st.hoverEnabled ? "ON" : "OFF") + "</button>",
          '<button type="button" id="dqfDrawerLocateBtn" class="dqf-rel-pill mono" title="Highlight widget in viewport">\u25ce Locate</button>',
          '<button type="button" id="dqfDrawerCloseBtn" class="dqf-rel-pill mono" style="color:var(--rose,#fb7185);border-color:rgba(251,113,133,0.4);">\u2715 Esc</button>',
          "</div></div>",
          '<div style="display:flex;gap:5px;align-items:center;">',
          '<button type="button" id="dqfDrawerPrevBtn" class="dqf-rel-pill mono" title="Previous topic (Alt+Left)">\u25c0</button>',
          '<select id="dqfDrawerSelect" class="mono" style="flex:1;padding:6px 8px;border-radius:8px;background:var(--panel,#0b1221);color:var(--text,#e2e8f0);border:1px solid var(--border,#1d2c4a);font-size:11px;">' + optsHtml.join("") + "</select>",
          '<button type="button" id="dqfDrawerNextBtn" class="dqf-rel-pill mono" title="Next topic (Alt+Right)">\u25b6</button>',
          "</div></div>",
          '<div style="flex:1;overflow-y:auto;padding:14px 15px;font-size:12px;line-height:1.56;">',
          '<div class="mono" style="font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Level 1 \u2022 Functional Invariant</div>',
          '<div style="color:var(--text,#e2e8f0);margin-bottom:11px;">' + t.l1 + "</div>",
          (t.l2 ? ('<div style="color:var(--muted,#94a3b8);margin-bottom:10px;">' + t.l2 + "</div>") : ""),
          (t.eq ? ('<div class="mono" style="font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Level 2 \u2022 Discrete Algebraic Law</div><div class="mono" style="background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:8px 10px;color:var(--emerald,#34d399);font-size:11px;margin-bottom:11px;overflow-x:auto;">' + t.eq + "</div>") : ""),
          (liveTxt ? ('<div class="mono" style="background:rgba(34,211,238,0.08);border:1px solid rgba(34,211,238,0.32);border-radius:8px;padding:8px 10px;color:var(--cyan,#22d3ee);font-size:11px;margin-bottom:11px;">Live Register: ' + liveTxt + "</div>") : ""),
          (t.l3 ? ('<div class="mono" style="font-size:10px;color:var(--amber,#fbbf24);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:5px;">Level 3 \u2022 Architecture &amp; Implementation</div><div style="color:var(--muted,#94a3b8);font-size:11.5px;">' + formatL3Html(t.l3) + "</div>") : ""),
          renderRelPillsHtml(st.activeKey),
          "</div>"
        ].join("");

        var sel = document.getElementById("dqfDrawerSelect");
        var prevBtn = document.getElementById("dqfDrawerPrevBtn");
        var nextBtn = document.getElementById("dqfDrawerNextBtn");
        var hovBtn = document.getElementById("dqfDrawerHoverBtn");
        var locBtn = document.getElementById("dqfDrawerLocateBtn");
        var clsBtn = document.getElementById("dqfDrawerCloseBtn");
        if (sel) sel.onchange = function () { st.activeKey = sel.value; pulseTopicInDom(st.activeKey); renderDrawer(); };
        if (prevBtn) prevBtn.onclick = function () { stepTopicOffset(-1); };
        if (nextBtn) nextBtn.onclick = function () { stepTopicOffset(1); };
        if (hovBtn) hovBtn.onclick = function () { st.hoverEnabled = !st.hoverEnabled; if (!st.hoverEnabled) hideWhisper(); renderDrawer(); };
        if (locBtn) locBtn.onclick = function () { pulseTopicInDom(st.activeKey); };
        if (clsBtn) clsBtn.onclick = function () { st.drawerOpen = false; renderDrawer(); };
        bindRelPillClicks(drawer, true);
      }

      function openDockedDrawer(optKey) {
        if (optKey && topics[optKey]) st.activeKey = optKey;
        else if (!topics[st.activeKey] && topicKeys.length) st.activeKey = topicKeys[0];
        st.drawerOpen = true;
        st.latched = false;
        st.foldedL2 = false;
        st.pulling = false;
        st.pullPx = 0;
        card.classList.add("hidden");
        renderDrawer();
      }

      function toggleDockedDrawer(optKey) {
        if (optKey && topics[optKey] && (!st.drawerOpen || st.activeKey !== optKey)) {
          openDockedDrawer(optKey);
          return true;
        }
        st.drawerOpen = !st.drawerOpen;
        renderDrawer();
        return st.drawerOpen;
      }

      function renderCard() {
        var t = topics[st.activeKey];
        if (!t || (st.pullPx <= 0 && !st.latched && !st.pulling)) {
          card.classList.add("hidden");
          return;
        }
        hideWhisper();
        var lvl = levelForPull(st.pullPx);
        var widthPx = cardWidthForPull(st.pullPx);
        positionCardNearAnchor(widthPx);
        var pctFill = st.foldedL2 ? 38 : (st.latched ? 100 : Math.min(100, Math.trunc((st.pullPx * 100) / 240)));
        var liveTxt = typeof liveWalkthroughFn === "function" ? liveWalkthroughFn(st.activeKey) : "";
        var cornerLabel = (lvl >= 3 && st.latched) ? "\u2af6\u2196 Fold L2" : "\u2af6\u2198 Pull L3";
        var html = [
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">',
          '<strong class="mono" style="color:var(--cyan,#22d3ee);font-size:11.4px;">\u2af6\u25b8 L' + lvl + " \u2022 " + t.title + "</strong>",
          '<div style="display:flex;gap:4px;">',
          '<button type="button" id="dqfSpringDockBtn" class="badge mono b-cyan" title="Dock non-overlapping side drawer (Alt+D)">\u21e5 Dock</button>',
          '<button type="button" id="dqfSpringLatchBtn" class="badge mono ' + (st.latched ? "b-em" : "b-cyan") + '" title="Toggle spring lock (Space or L)">' + (st.latched ? "\ud83d\udd12 Latched" : "Latch [Space/L]") + "</button>",
          '<button type="button" id="dqfSpringCloseBtn" class="badge mono b-rose">\u2715</button>',
          "</div></div>",
          '<div style="position:relative;height:6px;border-radius:99px;background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);overflow:hidden;margin-bottom:8px;" title="Detents: 56% Level-3 Spec \u2022 92% Auto-Latch">',
          '<div style="height:100%;width:' + pctFill + '%;background:linear-gradient(90deg,var(--emerald,#34d399),var(--cyan,#22d3ee),var(--amber,#fbbf24));"></div>',
          '<span style="position:absolute;left:56%;top:0;bottom:0;width:1px;background:var(--text,#e2e8f0);opacity:0.55;"></span>',
          '<span style="position:absolute;left:92%;top:0;bottom:0;width:1px;background:var(--amber,#fbbf24);opacity:0.85;"></span>',
          "</div>",
          '<div style="color:var(--text,#e2e8f0);margin-bottom:6px;">' + t.l1 + "</div>"
        ];
        if (lvl >= 2 && t.eq) {
          html.push('<div class="mono" style="background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:6px 8px;color:var(--emerald,#34d399);font-size:10.8px;margin-bottom:6px;overflow-x:auto;">' + t.eq + "</div>");
        }
        if (lvl >= 2 && liveTxt) {
          html.push('<div class="mono" style="background:rgba(34,211,238,0.08);border:1px solid rgba(34,211,238,0.3);border-radius:8px;padding:6px 8px;color:var(--cyan,#22d3ee);font-size:10.6px;margin-bottom:6px;">Live: ' + liveTxt + "</div>");
        }
        if (lvl >= 3 && t.l3) {
          html.push('<div style="color:var(--muted,#94a3b8);font-size:11.1px;border-top:1px solid var(--border,#1d2c4a);padding-top:6px;">' + formatL3Html(t.l3) + "</div>");
          html.push(renderRelPillsHtml(st.activeKey));
        }
        html.push(
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px solid var(--border,#1d2c4a);">' +
          '<span class="mono" style="color:var(--muted,#94a3b8);font-size:9.8px;">' +
          (st.latched ? "Alt+\u2190/\u2192 step \u2022 Alt+D dock \u2022 Esc release" : "Drag \u2265135 px for L3 \u2022 Space/L lock") +
          "</span>" +
          '<button type="button" id="dqfSpringCornerBtn" class="dqf-corner-grip mono" title="Drag right or click to expand L3 / fold L2">' + cornerLabel + "</button>" +
          "</div>"
        );
        card.innerHTML = html.join("");
        card.classList.remove("hidden");

        var dBtn = document.getElementById("dqfSpringDockBtn");
        var lBtn = document.getElementById("dqfSpringLatchBtn");
        var cBtn = document.getElementById("dqfSpringCloseBtn");
        var kBtn = document.getElementById("dqfSpringCornerBtn");
        if (dBtn) dBtn.onclick = function () { openDockedDrawer(st.activeKey); };
        if (lBtn) {
          lBtn.onclick = function () {
            st.latched = !st.latched;
            st.foldedL2 = false;
            if (st.latched && st.pullPx < 220) st.pullPx = 220;
            if (!st.latched && !st.pulling) startRecoil();
            else renderCard();
          };
        }
        if (cBtn) cBtn.onclick = function () { st.latched = false; st.foldedL2 = false; st.pulling = false; startRecoil(); };
        if (kBtn) {
          kBtn.onmousedown = function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (st.latched && !st.foldedL2) {
              st.foldedL2 = true;
              st.pullPx = 80;
              renderCard();
              return;
            }
            st.foldedL2 = false;
            st.pulling = true;
            st.latched = false;
            st.startX = ev.clientX;
            st.basePullPx = Math.max(80, st.pullPx);
            renderCard();
          };
        }
        bindRelPillClicks(card, false);
      }

      function tickRecoil() {
        st.rafId = 0;
        if (st.pulling || st.latched) return;
        var nxt = stepSpringRecoil(st.pullPx, st.velPx);
        st.pullPx = nxt[0];
        st.velPx = nxt[1];
        renderCard();
        if (st.pullPx > 0) st.rafId = requestAnimationFrame(tickRecoil);
      }

      function startRecoil() {
        if (!st.rafId) st.rafId = requestAnimationFrame(tickRecoil);
      }

      function bindHostGrip(host) {
        if (!host || host.getAttribute("data-dqf-grip-bound") === "1") return;
        var key = host.getAttribute("data-doc");
        if (!key || !topics[key]) return;
        host.setAttribute("data-dqf-grip-bound", "1");

        var grip = document.createElement("span");
        grip.className = "dqf-pull-grip mono";
        grip.textContent = "\u2af6\u25b8";
        grip.title = topics[key].l1 + " (Hover L1 \u2022 Drag right L2/L3 \u2022 Click to latch)";
        host.appendChild(grip);

        function scheduleWhisper() {
          if (!st.hoverEnabled || st.pulling || !card.classList.contains("hidden")) return;
          hideWhisper();
          st.hoverTimer = setTimeout(function () {
            st.hoverTimer = 0;
            showWhisperFor(host, key);
          }, 140);
        }

        host.addEventListener("mouseenter", scheduleWhisper);
        host.addEventListener("mouseleave", hideWhisper);

        grip.addEventListener("mousedown", function (e) {
          e.preventDefault();
          e.stopPropagation();
          hideWhisper();
          st.activeKey = key;
          st.anchorEl = host;
          st.pulling = true;
          st.latched = false;
          st.foldedL2 = false;
          st.startX = e.clientX;
          st.basePullPx = 24;
          st.pullPx = 24;
          st.velPx = 0;
          renderCard();
        });
      }

      function refreshGrips(optRoot) {
        var scope = (optRoot && typeof optRoot.querySelectorAll === "function") ? optRoot : document;
        var nodes = scope.querySelectorAll("[data-doc]");
        var added = 0;
        for (var i = 0; i < nodes.length; i++) {
          if (nodes[i].getAttribute("data-dqf-grip-bound") !== "1") {
            bindHostGrip(nodes[i]);
            if (nodes[i].getAttribute("data-dqf-grip-bound") === "1") added++;
          }
        }
        return added;
      }

      refreshGrips(document);

      window.addEventListener("mousemove", function (e) {
        if (!st.pulling) return;
        var dx = Math.max(12, e.clientX - st.startX + st.basePullPx);
        st.pullPx = Math.min(260, dx);
        if (st.pullPx >= 220) st.latched = true;
        renderCard();
      });

      window.addEventListener("mouseup", function (e) {
        if (!st.pulling) return;
        var moved = Math.abs(e.clientX - st.startX);
        st.pulling = false;
        if (moved < 6) {
          st.latched = true;
          st.foldedL2 = false;
          st.pullPx = 220;
          renderCard();
          return;
        }
        if (!st.latched) startRecoil();
      });

      window.addEventListener("keydown", function (e) {
        var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
        var inField = (tag === "input" || tag === "textarea" || tag === "select");

        if (e.altKey && (e.key === "d" || e.key === "D")) {
          e.preventDefault();
          toggleDockedDrawer();
          return;
        }
        if (e.altKey && (st.drawerOpen || !card.classList.contains("hidden")) && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.preventDefault();
          stepTopicOffset(e.key === "ArrowLeft" ? -1 : 1);
          return;
        }
        if (e.key === "F1") {
          e.preventDefault();
          var act = document.activeElement;
          var host = (act && typeof act.closest === "function") ? act.closest("[data-doc],[data-doc-input]") : null;
          var fKey = host ? (host.getAttribute("data-doc") || host.getAttribute("data-doc-input")) : st.activeKey;
          openDockedDrawer(fKey && topics[fKey] ? fKey : topicKeys[0]);
          if (fKey) pulseTopicInDom(fKey);
          return;
        }
        if (!inField && !card.classList.contains("hidden") && (e.key === " " || e.key === "l" || e.key === "L")) {
          e.preventDefault();
          st.latched = !st.latched;
          st.foldedL2 = false;
          if (st.latched && st.pullPx < 220) st.pullPx = 220;
          if (!st.latched && !st.pulling) startRecoil();
          else renderCard();
          return;
        }
        if (e.key === "Escape") {
          hideWhisper();
          if (!card.classList.contains("hidden")) {
            st.latched = false;
            st.foldedL2 = false;
            st.pulling = false;
            startRecoil();
          } else if (st.drawerOpen) {
            st.drawerOpen = false;
            renderDrawer();
          }
        }
      });

      return {
        openTopic: function (key) {
          if (!topics[key]) return;
          st.activeKey = key;
          st.anchorEl = document.querySelector('[data-doc="' + key + '"]');
          if (st.drawerOpen) {
            renderDrawer();
            return;
          }
          st.latched = true;
          st.foldedL2 = false;
          st.pullPx = 220;
          renderCard();
        },
        openDrawer: openDockedDrawer,
        toggleDrawer: toggleDockedDrawer,
        isDrawerOpen: function () { return st.drawerOpen; },
        refreshGrips: refreshGrips,
        close: function () {
          hideWhisper();
          st.latched = false;
          st.foldedL2 = false;
          st.pulling = false;
          startRecoil();
          if (st.drawerOpen) {
            st.drawerOpen = false;
            renderDrawer();
          }
        },
        toggleXray: function () {
          document.body.classList.toggle("dqf-doc-xray");
        },
        refresh: function () {
          if (!card.classList.contains("hidden")) renderCard();
          if (st.drawerOpen) renderDrawer();
        }
      };
    }

    // Register a deterministic SISO verification brick for UI Q64 trig, spring physics & RFC-4180 CSV/TSV
    var uiMathBrick = {
      id: "dqf.ui_q64_trig",
      stepFwd: function (ang) { return (ang + 64) & 255; },
      stepRev: function (ang) { return (ang - 64) & 255; },
      verify: function () {
        if (sin256(0) !== 0 || sin256(64) !== 1024 || sin256(128) !== 0 || sin256(192) !== -1024) return false;
        if (cos256(0) !== 1024 || cos256(64) !== 0 || cos256(128) !== -1024) return false;
        var pos = 180, vel = 0, guard = 0;
        while (pos > 0 && guard < 40) {
          var s = stepSpringRecoil(pos, vel);
          pos = s[0]; vel = s[1]; guard++;
        }
        if (pos !== 0 || vel !== 0) return false;
        var csv = formatDelimitedTable(["Id", "Expr"], [["R_A", 'a, "b"']], ",");
        if (csv !== 'Id,Expr\r\nR_A,"a, ""b"""') return false;
        var tsv = formatDelimitedTable(["Id", "Note"], [["R_A", "line1\tline2\nline3"]], "\t");
        return tsv === "Id\tNote\nR_A\tline1 line2 line3";
      }
    };

    DQF.ui = {
      HELIX_SIN_Q64: HELIX_SIN_Q64,
      sin256: sin256,
      cos256: cos256,
      project3D: project3D,
      polyRing256: polyRing256,
      polyDot: polyDot,
      stepSpringRecoil: stepSpringRecoil,
      fmtPctFromBps: fmtPctFromBps,
      escapeCsvCell: escapeCsvCell,
      escapeTsvCell: escapeTsvCell,
      formatDelimitedTable: formatDelimitedTable,
      downloadCsv: downloadCsv,
      copyTsv: copyTsv,
      bindTableExport: bindTableExport,
      registerHeadlessVerify: registerHeadlessVerify,
      bindDualLabels: bindDualLabels,
      initSelfDocSpring: initSelfDocSpring
    };

    if (typeof DQF.registerBrick === "function") {
      DQF.registerBrick(uiMathBrick, install_ui_studio);
    }
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_studio);
  }
  if (root.DQF) root.DQF.install_ui_studio = install_ui_studio;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_studio: install_ui_studio };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
