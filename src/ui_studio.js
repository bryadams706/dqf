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
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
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
        return '"' + s.replace(/\x22/g, '""') + '"';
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

    var uiOptResolver = null;
    var uiMemStore = Object.create(null);

    function uiReadStore(key, fallbackVal) {
      if (!key) return fallbackVal;
      var sPort = uiOptResolver ? uiOptResolver("host.storage") : null;
      if (sPort && sPort.ops && typeof sPort.ops.get === "function") {
        return sPort.ops.get(key, fallbackVal);
      }
      return uiMemStore[key] !== undefined ? uiMemStore[key] : fallbackVal;
    }

    function uiWriteStore(key, val) {
      if (!key) return;
      uiMemStore[key] = val;
      var sPort = uiOptResolver ? uiOptResolver("host.storage") : null;
      if (sPort && sPort.ops && typeof sPort.ops.set === "function") {
        try { sPort.ops.set(key, val); } catch (_) {}
      }
    }

    function uiCopyText(txt) {
      var cPort = uiOptResolver ? uiOptResolver("host.clipboard") : null;
      if (cPort && cPort.ops && typeof cPort.ops.copy === "function") {
        cPort.ops.copy(txt);
        return true;
      }
      return false;
    }

    function downloadCsv(filename, headers, rows) {
      var csv = formatDelimitedTable(headers, rows, ",");
      var fPort = uiOptResolver ? uiOptResolver("host.file_io") : null;
      if (fPort && fPort.ops && typeof fPort.ops.download === "function") {
        fPort.ops.download(filename || "dqf_export.csv", "text/csv;charset=utf-8", "\uFEFF" + csv);
      }
      return csv;
    }

    function copyTsv(headers, rows, onDone) {
      var tsv = formatDelimitedTable(headers, rows, "\t");
      var rowCount = Array.isArray(rows) ? rows.length : 0;
      var ok = uiCopyText(tsv);
      if (typeof onDone === "function") onDone(tsv, rowCount, ok);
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
      var g = typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : (typeof window !== "undefined" ? window : null));
      if (typeof fn === "function" && g) {
        g.__DQF_APP_VERIFY__ = fn;
      }
      return fn;
    }

    function isEditableTarget(el) {
      var tag = el && el.tagName ? String(el.tagName).toLowerCase() : "";
      return tag === "input" || tag === "textarea" || tag === "select" || Boolean(el && el.isContentEditable);
    }

    // ---- 0. Strict Option-Key Whitelisting, Element Listener Stamp & Live Mount Integrity Guard (AUD-01 + UI-01) ----
    if (
      typeof Element !== "undefined" &&
      Element.prototype &&
      typeof Element.prototype.addEventListener === "function" &&
      !Element.prototype.__dqfListenerStamped
    ) {
      var origElemAddListener = Element.prototype.addEventListener;
      Element.prototype.addEventListener = function (type, listener, options) {
        if (this && this.nodeType === 1 && typeof this.setAttribute === "function") {
          if (type === "click" || type === "pointerdown" || type === "mousedown" || type === "change" || type === "input") {
            this.setAttribute("data-dqf-bound", "1");
          }
        }
        return origElemAddListener.call(this, type, listener, options);
      };
      Element.prototype.__dqfListenerStamped = 1;
    }

    function assertKnownKeys(fnName, opts, allowedList) {
      if (!opts || typeof opts !== "object") return;
      var keys = Object.keys(opts);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (allowedList.indexOf(k) < 0) {
          throw new Error("DQF.ui." + fnName + ": unknown option key '" + k + "' (allowed: " + allowedList.join(", ") + ").");
        }
      }
    }

    function auditMount(optRoot) {
      if (typeof document === "undefined" || !document.querySelectorAll) {
        return { ok: true, headless: true, faults: [], docCount: 0, boundDocCount: 0, legacyTierCount: 0, buttonCount: 0, boundButtonCount: 0 };
      }
      var scope = (optRoot && typeof optRoot.querySelectorAll === "function") ? optRoot : document;
      var faults = [];
      var docNodes = scope.querySelectorAll("[data-doc]");
      var boundDocs = 0;
      for (var i = 0; i < docNodes.length; i++) {
        if (docNodes[i].getAttribute("data-dqf-grip-bound") === "1") {
          boundDocs++;
          if (docNodes[i].getAttribute("title")) {
            faults.push("DOC_HOST_NATIVE_TITLE_LEAK:" + (docNodes[i].getAttribute("data-doc") || "?"));
          }
        } else {
          faults.push("UNBOUND_DATA_DOC:" + (docNodes[i].getAttribute("data-doc") || "?"));
        }
      }
      var gripTitles = scope.querySelectorAll(".dqf-pull-grip[title]");
      if (gripTitles.length > 0) {
        faults.push("DOC_GRIP_NATIVE_TITLE_LEAK:" + gripTitles.length);
      }
      var legacyTiers = scope.querySelectorAll(".studio-only, .bench-only");
      if (legacyTiers.length > 0) {
        faults.push("LEGACY_VIEW_TIER_CLASS:" + legacyTiers.length);
      }
      var skinSel = scope.querySelector("[id='hdrSkinSelect']") || document.querySelector("[id='hdrSkinSelect']");
      var skinTerms = scope.querySelectorAll("[data-dqf-term], [data-dqf-op]");
      if (skinSel && skinTerms.length > 0 && (!skinSel.options || skinSel.options.length < 2)) {
        faults.push("UNBOUND_SKIN_SELECT");
      }
      var isPlaygroundDiag = Boolean((DQF.activeApp && DQF.activeApp.id === "app.ui_playground") || scope.querySelector("[id='tab-sockets']"));
      var slotNodes = scope.querySelectorAll("[data-dqf-slot]");
      for (var sn = 0; sn < slotNodes.length; sn++) {
        var skAttr = String(slotNodes[sn].getAttribute("data-socket-kind") || "").trim();
        var sName = slotNodes[sn].getAttribute("data-dqf-slot") || ("slot#" + sn);
        if (!skAttr || (skAttr === "any" && !isPlaygroundDiag)) {
          faults.push("UNKEYED_SOCKET_KIND:" + sName);
        }
      }
      var btnNodes = scope.querySelectorAll("button");
      var boundBtns = 0;
      for (var b = 0; b < btnNodes.length; b++) {
        var btn = btnNodes[b];
        var bIdent = btn.id || btn.getAttribute("data-pin") || (btn.textContent || "").trim().slice(0, 24) || ("btn#" + b);
        if (!btn.getAttribute("type")) {
          faults.push("BUTTON_MISSING_TYPE:" + bIdent);
        }
        var isBound = (
          btn.disabled ||
          btn.getAttribute("data-static") === "1" ||
          btn.getAttribute("data-dqf-bound") === "1" ||
          typeof btn.onclick === "function" ||
          Boolean(btn.getAttribute("onclick")) ||
          Boolean(btn.closest && btn.closest("[data-dqf-bound='1']"))
        );
        if (isBound) {
          boundBtns++;
        } else {
          faults.push("UNBOUND_BUTTON:" + bIdent);
        }
      }
      return {
        ok: faults.length === 0,
        faults: faults,
        docCount: docNodes.length,
        boundDocCount: boundDocs,
        legacyTierCount: legacyTiers.length,
        buttonCount: btnNodes.length,
        boundButtonCount: boundBtns
      };
    }

    var KEYS_INIT_THEME = ["buttonEl", "defaultTheme", "enableShortcuts", "formatLabel", "onChange", "shortcutKey", "storageKey"];
    var KEYS_MOUNT_ECC = ["byteBoxes", "containerEl", "emptyMessage", "enableKeys", "getFallbackHex", "getHex", "healBtn", "healFn", "initialHex", "isActive", "maxBytes", "nextBtn", "onUpdate", "prevBtn", "setHex"];
    var KEYS_ORBIT_VP = ["canvasEl", "centerOffsetY", "enableKeys", "initialPitch", "initialYaw", "isActive", "maxPitch", "minPitch", "onDraw", "pitchStepKey", "yawStepKey"];
    var KEYS_PRELOAD_GAUGE = ["ceilingBps", "containerEl", "title"];
    var KEYS_INIT_VIEWS = ["buttons", "defaultView", "enableShortcuts", "onChange", "storageKey"];
    var KEYS_INIT_PIN = ["buttonEl", "enableShortcuts", "initialOpen", "onChange", "rootEl", "viewCtrl"];
    var KEYS_INIT_SHORTCUTS = ["commands", "enableDebugInspector", "enableSlash", "onExecute", "paletteBtnEl", "pinCtrl", "shortcutsTableBodyEl", "viewCtrl"];
    var KEYS_INIT_DEBUG = ["appId", "buttonEl", "enableShortcuts", "initialOpen", "shortcutKey", "storagePrefix"];

    // ---- 1. Shared Theme Controller (Obsidian / Paper, Alt+M, localStorage) ----
    function initTheme(opts) {
      assertKnownKeys("initTheme", opts, KEYS_INIT_THEME);
      var cfg = opts || {};
      var storageKey = cfg.storageKey || "dqf_workbench_theme_v1";
      var defaultTheme = cfg.defaultTheme === "paper" ? "paper" : "obsidian";
      var shortcutKey = cfg.shortcutKey !== undefined ? String(cfg.shortcutKey || "").toLowerCase() : "m";
      var curTheme = defaultTheme;

      if (storageKey) {
        var saved = uiReadStore(storageKey, null);
        if (saved === "paper" || saved === "obsidian") curTheme = saved;
      }

      function formatButtonText(t) {
        if (typeof cfg.formatLabel === "function") return cfg.formatLabel(t);
        var title = t === "paper" ? "Paper" : "Obsidian";
        var keyHint = shortcutKey ? (" [Alt+" + shortcutKey.toUpperCase() + "]") : "";
        return "Theme: " + title + keyHint;
      }

      function apply(nextTheme, silent) {
        curTheme = nextTheme === "paper" ? "paper" : "obsidian";
        if (typeof document !== "undefined" && document.body) {
          document.body.classList.toggle("theme-paper", curTheme === "paper");
          document.body.classList.toggle("theme-obsidian", curTheme === "obsidian");
          document.body.setAttribute("data-theme", curTheme);
        }
        if (cfg.buttonEl) {
          cfg.buttonEl.textContent = formatButtonText(curTheme);
        }
        if (storageKey) {
          uiWriteStore(storageKey, curTheme);
        }
        if (!silent && typeof cfg.onChange === "function") {
          cfg.onChange(curTheme);
        }
        return curTheme;
      }

      function toggle() {
        return apply(curTheme === "paper" ? "obsidian" : "paper", false);
      }

      apply(curTheme, true);

      var onBtnClick = null;
      if (cfg.buttonEl && typeof cfg.buttonEl.addEventListener === "function") {
        onBtnClick = function () { toggle(); };
        cfg.buttonEl.addEventListener("click", onBtnClick);
      }

      var onKeyDown = null;
      if (cfg.enableShortcuts !== false && shortcutKey && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onKeyDown = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey) return;
          if (String(e.key || "").toLowerCase() === shortcutKey) {
            e.preventDefault();
            toggle();
          }
        };
        window.addEventListener("keydown", onKeyDown);
      }

      return {
        getTheme: function () { return curTheme; },
        setTheme: function (t, silent) { return apply(t, Boolean(silent)); },
        toggle: toggle,
        unbind: function () {
          if (onBtnClick && cfg.buttonEl) cfg.buttonEl.removeEventListener("click", onBtnClick);
          if (onKeyDown && typeof window !== "undefined") window.removeEventListener("keydown", onKeyDown);
        }
      };
    }

    // ---- 2. Interactive Chiral16 / FermatECC16 Bit-Flip & 1-Bit Self-Healer Strip ----
    function parseWireHexForStrip(rawStr) {
      var clean = String(rawStr || "").trim();
      if (/^0xR5[0-9a-fA-F]{12}$/i.test(clean)) {
        var bodyR5 = clean.slice(4);
        var bR5 = new Uint8Array(6);
        for (var i = 0; i < 6; i++) bR5[i] = parseInt(bodyR5.slice(i * 2, i * 2 + 2), 16);
        return { prefix: "0xR5", bytes: bR5, isR5: true };
      }
      if (/^0x[0-9a-fA-F]+$/.test(clean) && (clean.length & 1) === 0 && clean.length >= 4) {
        var body = clean.slice(2);
        var n = body.length >>> 1;
        var b = new Uint8Array(n);
        for (var j = 0; j < n; j++) b[j] = parseInt(body.slice(j * 2, j * 2 + 2), 16);
        return { prefix: "0x", bytes: b, isR5: false };
      }
      return null;
    }

    function encodeStripBytesHex(prefix, bytes) {
      var out = [];
      for (var i = 0; i < bytes.length; i++) {
        out.push((bytes[i] & 255).toString(16).padStart(2, "0"));
      }
      return (prefix || "0x") + out.join("");
    }

    function mountEccStrip(opts) {
      assertKnownKeys("mountEccStrip", opts, KEYS_MOUNT_ECC);
      var cfg = opts || {};
      var maxBytes = Math.max(1, Math.trunc(cfg.maxBytes || 24));
      var byteBoxes = Boolean(cfg.byteBoxes);
      var emptyMsg = cfg.emptyMessage || "Paste a 0x... hex wire to arm interactive bit-level fault injection.";
      var internalHex = cfg.initialHex ? String(cfg.initialHex) : "";
      var st = {
        faultBit: -1,
        healedBit: -1,
        cursorBit: -1
      };

      function readHex() {
        if (typeof cfg.getHex === "function") return String(cfg.getHex() || "").trim();
        return String(internalHex || "").trim();
      }

      function writeHex(nextHex) {
        internalHex = String(nextHex || "");
        if (typeof cfg.setHex === "function") cfg.setHex(internalHex);
      }

      function render(optHex) {
        var raw = optHex !== undefined ? String(optHex || "").trim() : readHex();
        var parsed = parseWireHexForStrip(raw);
        var box = cfg.containerEl;
        if (!box) return parsed;
        if (!parsed) {
          box.innerHTML = '<span style="font-size:10px;color:var(--muted,#6b7280);">' + emptyMsg + "</span>";
          return null;
        }
        var bytes = parsed.bytes;
        var lim = Math.min(bytes.length, maxBytes);
        var html = [];
        for (var bIdx = 0; bIdx < lim; bIdx++) {
          if (byteBoxes) {
            var bHex = (bytes[bIdx] & 255).toString(16).toUpperCase().padStart(2, "0");
            html.push('<div class="byte-box"><div class="byte-hdr"><span>B' + bIdx + "</span><span>0x" + bHex + '</span></div><div class="byte-bits">');
          }
          for (var bit = 7; bit >= 0; bit--) {
            var gBit = bIdx * 8 + (7 - bit);
            var val = (bytes[bIdx] >>> bit) & 1;
            var cls = "bit-cell" + (val ? " one" : "");
            if (gBit === st.cursorBit) cls += " bit-cursor";
            if (gBit === st.faultBit) cls += " fault bit-flipped";
            else if (gBit === st.healedBit) cls += " healed bit-healed";
            html.push('<button type="button" class="' + cls + '" data-bidx="' + bIdx + '" data-bit="' + bit + '" title="Byte ' + bIdx + " Bit " + bit + '">' + val + "</button>");
          }
          if (byteBoxes) html.push("</div></div>");
        }
        if (bytes.length > lim) {
          html.push('<span style="font-size:10px;color:var(--muted,#6b7280);padding:3px 6px;">+' + (bytes.length - lim) + " B...</span>");
        }
        box.innerHTML = html.join("");
        return parsed;
      }

      function ensureHexLoaded() {
        var raw = readHex();
        if (!parseWireHexForStrip(raw) && typeof cfg.getFallbackHex === "function") {
          var fb = String(cfg.getFallbackHex() || "").trim();
          if (parseWireHexForStrip(fb)) {
            writeHex(fb);
            raw = fb;
          }
        }
        return raw;
      }

      function flipBit(byteIdx, bitIdx) {
        var raw = ensureHexLoaded();
        var parsed = parseWireHexForStrip(raw);
        if (!parsed) {
          if (typeof cfg.onUpdate === "function") cfg.onUpdate({ action: "invalid", error: "Load a 0x... wire first." });
          return null;
        }
        if (byteIdx < 0 || byteIdx >= parsed.bytes.length || bitIdx < 0 || bitIdx > 7) return null;
        parsed.bytes[byteIdx] ^= (1 << bitIdx);
        var gBit = byteIdx * 8 + (7 - bitIdx);
        st.faultBit = gBit;
        st.cursorBit = gBit;
        st.healedBit = -1;
        var nextHex = encodeStripBytesHex(parsed.prefix, parsed.bytes);
        writeHex(nextHex);
        render(nextHex);
        var ev = { action: "flip", hex: nextHex, byteIdx: byteIdx, bitIdx: bitIdx, faultBit: st.faultBit, healedBit: -1 };
        if (typeof cfg.onUpdate === "function") cfg.onUpdate(ev);
        return ev;
      }

      function stepFault(delta) {
        var raw = ensureHexLoaded();
        var parsed = parseWireHexForStrip(raw);
        if (!parsed) {
          if (typeof cfg.onUpdate === "function") cfg.onUpdate({ action: "invalid", error: "Encode or paste a hex wire first." });
          return null;
        }
        var totalBits = parsed.bytes.length * 8;
        if (st.faultBit >= 0 && st.faultBit < totalBits) {
          parsed.bytes[st.faultBit >>> 3] ^= (1 << (7 - (st.faultBit & 7)));
        }
        var step = Math.trunc(delta || 1);
        var nextCur = st.faultBit < 0
          ? (step >= 0 ? 0 : totalBits - 1)
          : (((st.faultBit + step) % totalBits + totalBits) % totalBits);
        var nb = nextCur >>> 3;
        var nbit = 7 - (nextCur & 7);
        parsed.bytes[nb] ^= (1 << nbit);
        st.faultBit = nextCur;
        st.cursorBit = nextCur;
        st.healedBit = -1;
        var nextHex = encodeStripBytesHex(parsed.prefix, parsed.bytes);
        writeHex(nextHex);
        render(nextHex);
        var ev = { action: "step", hex: nextHex, byteIdx: nb, bitIdx: nbit, faultBit: nextCur, healedBit: -1 };
        if (typeof cfg.onUpdate === "function") cfg.onUpdate(ev);
        return ev;
      }

      function heal() {
        var raw = readHex();
        var parsed = parseWireHexForStrip(raw);
        if (!parsed) {
          if (typeof cfg.onUpdate === "function") cfg.onUpdate({ action: "invalid", error: "Paste a corrupted 0x... wire to heal." });
          return null;
        }
        try {
          var res;
          var r5PortEcc = uiOptResolver ? uiOptResolver("wire.radix5_48") : null;
          var wPortEcc = uiOptResolver ? uiOptResolver("dqf.wire_ecc") : null;
          if (typeof cfg.healFn === "function") {
            res = cfg.healFn(raw, parsed);
          } else if (parsed.isR5 && r5PortEcc && r5PortEcc.ops && typeof r5PortEcc.ops.heal === "function") {
            var hr5 = r5PortEcc.ops.heal(raw);
            res = {
              alreadyValid: Boolean(hr5.alreadyValid),
              healedHex: hr5.healedHex,
              byteIdx: hr5.bitIdx >= 0 ? (hr5.bitIdx >>> 3) : -1,
              bitIdx: hr5.bitIdx >= 0 ? (7 - (hr5.bitIdx & 7)) : -1,
              globalBit: hr5.bitIdx
            };
          } else if (wPortEcc && wPortEcc.ops && typeof wPortEcc.ops.healWireBytes === "function") {
            var hw = wPortEcc.ops.healWireBytes(parsed.bytes);
            res = {
              alreadyValid: Boolean(hw.alreadyValid),
              healedHex: encodeStripBytesHex(parsed.prefix, hw.healedBytes || parsed.bytes),
              byteIdx: hw.byteIdx !== undefined ? hw.byteIdx : -1,
              bitIdx: hw.bitIdx !== undefined ? hw.bitIdx : -1,
              globalBit: (hw.byteIdx >= 0 && hw.bitIdx >= 0) ? (hw.byteIdx * 8 + (7 - hw.bitIdx)) : -1
            };
          } else {
            throw new Error("No wire healer registered on wire.radix5_48 / dqf.wire_ecc.");
          }

          if (res.alreadyValid) {
            render(raw);
            var evOk = { action: "heal", alreadyValid: true, hex: raw, byteIdx: -1, bitIdx: -1, faultBit: st.faultBit, healedBit: st.healedBit };
            if (typeof cfg.onUpdate === "function") cfg.onUpdate(evOk);
            return evOk;
          }
          var gHealed = res.globalBit !== undefined && res.globalBit >= 0
            ? res.globalBit
            : (res.byteIdx * 8 + (7 - res.bitIdx));
          st.faultBit = -1;
          st.healedBit = gHealed;
          st.cursorBit = gHealed;
          writeHex(res.healedHex);
          render(res.healedHex);
          var evHeal = {
            action: "heal",
            alreadyValid: false,
            hex: res.healedHex,
            byteIdx: res.byteIdx,
            bitIdx: res.bitIdx,
            faultBit: -1,
            healedBit: gHealed
          };
          if (typeof cfg.onUpdate === "function") cfg.onUpdate(evHeal);
          return evHeal;
        } catch (err) {
          var evErr = { action: "heal_error", error: err && err.message ? err.message : String(err), hex: raw };
          if (typeof cfg.onUpdate === "function") cfg.onUpdate(evErr);
          return evErr;
        }
      }

      function resetCursors() {
        st.faultBit = -1;
        st.healedBit = -1;
        st.cursorBit = -1;
      }

      var onGridClick = null;
      if (cfg.containerEl && typeof cfg.containerEl.addEventListener === "function") {
        onGridClick = function (e) {
          var btn = e.target && typeof e.target.closest === "function" ? e.target.closest("button.bit-cell") : null;
          if (!btn) return;
          var bIdx = parseInt(btn.getAttribute("data-bidx"), 10);
          var bit = parseInt(btn.getAttribute("data-bit"), 10);
          if (!Number.isNaN(bIdx) && !Number.isNaN(bit)) flipBit(bIdx, bit);
        };
        cfg.containerEl.addEventListener("click", onGridClick);
      }

      var onPrev = function () { stepFault(-1); };
      var onNext = function () { stepFault(1); };
      var onHeal = function () { heal(); };
      if (cfg.prevBtn && typeof cfg.prevBtn.addEventListener === "function") cfg.prevBtn.addEventListener("click", onPrev);
      if (cfg.nextBtn && typeof cfg.nextBtn.addEventListener === "function") cfg.nextBtn.addEventListener("click", onNext);
      if (cfg.healBtn && typeof cfg.healBtn.addEventListener === "function") cfg.healBtn.addEventListener("click", onHeal);

      var onKeyDown = null;
      if (cfg.enableKeys !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onKeyDown = function (e) {
          if (e.altKey || e.ctrlKey || e.metaKey || isEditableTarget(e.target)) return;
          if (typeof cfg.isActive === "function" && !cfg.isActive()) return;
          if (e.key === ",") { e.preventDefault(); stepFault(-1); }
          else if (e.key === ".") { e.preventDefault(); stepFault(1); }
          else if (e.key === "h" || e.key === "H") { e.preventDefault(); heal(); }
        };
        window.addEventListener("keydown", onKeyDown);
      }

      render();

      return {
        render: render,
        flipBit: flipBit,
        stepFault: stepFault,
        heal: heal,
        resetCursors: resetCursors,
        getState: function () { return { faultBit: st.faultBit, healedBit: st.healedBit, cursorBit: st.cursorBit }; },
        unbind: function () {
          if (onGridClick && cfg.containerEl) cfg.containerEl.removeEventListener("click", onGridClick);
          if (cfg.prevBtn && cfg.prevBtn.removeEventListener) cfg.prevBtn.removeEventListener("click", onPrev);
          if (cfg.nextBtn && cfg.nextBtn.removeEventListener) cfg.nextBtn.removeEventListener("click", onNext);
          if (cfg.healBtn && cfg.healBtn.removeEventListener) cfg.healBtn.removeEventListener("click", onHeal);
          if (onKeyDown && typeof window !== "undefined") window.removeEventListener("keydown", onKeyDown);
        }
      };
    }

    // ---- 3. Zero-Trig HELIX_SIN_Q64 3D Pointer-Drag & Arrow-Key Orbit Viewport ----
    function createOrbitViewport(opts) {
      assertKnownKeys("createOrbitViewport", opts, KEYS_ORBIT_VP);
      var cfg = opts || {};
      var minPitch = cfg.minPitch !== undefined ? Math.trunc(cfg.minPitch) : -56;
      var maxPitch = cfg.maxPitch !== undefined ? Math.trunc(cfg.maxPitch) : 56;
      var yawStepKey = cfg.yawStepKey !== undefined ? Math.trunc(cfg.yawStepKey) : 6;
      var pitchStepKey = cfg.pitchStepKey !== undefined ? Math.trunc(cfg.pitchStepKey) : 5;
      var centerOffsetY = cfg.centerOffsetY !== undefined ? Math.trunc(cfg.centerOffsetY) : 0;

      var yaw = ((Math.trunc(cfg.initialYaw !== undefined ? cfg.initialYaw : 28) % 256) + 256) & 255;
      var pitch = Math.max(minPitch, Math.min(maxPitch, Math.trunc(cfg.initialPitch !== undefined ? cfg.initialPitch : 22)));
      var rafPending = false;
      var dragging = false;
      var activePointerId = null;
      var lastX = 0;
      var lastY = 0;

      function clampPitch(p) {
        return Math.max(minPitch, Math.min(maxPitch, Math.trunc(p)));
      }

      function wrapYaw(y) {
        return ((Math.trunc(y) % 256) + 256) & 255;
      }

      function drawNow() {
        rafPending = false;
        var cv = cfg.canvasEl;
        var W = cv && cv.width ? Math.trunc(cv.width) : 320;
        var H = cv && cv.height ? Math.trunc(cv.height) : 240;
        var cx = W >>> 1;
        var cy = (H >>> 1) + centerOffsetY;
        var ctx = (cv && typeof cv.getContext === "function") ? cv.getContext("2d") : null;
        var cam = {
          yaw: yaw,
          pitch: pitch,
          width: W,
          height: H,
          cx: cx,
          cy: cy,
          project: function (xQ, yQ, zQ) {
            return project3D(xQ, yQ, zQ, yaw, pitch, cx, cy);
          }
        };
        if (typeof cfg.onDraw === "function") {
          cfg.onDraw(ctx, cam, cv);
        }
        return cam;
      }

      function redraw() {
        if (typeof requestAnimationFrame === "function") {
          if (rafPending) return;
          rafPending = true;
          requestAnimationFrame(drawNow);
        } else {
          drawNow();
        }
      }

      function setAngles(nextYaw, nextPitch, silent) {
        yaw = wrapYaw(nextYaw);
        pitch = clampPitch(nextPitch);
        if (!silent) redraw();
        return { yaw: yaw, pitch: pitch };
      }

      function stepAngles(dYaw, dPitch, silent) {
        return setAngles(yaw + Math.trunc(dYaw || 0), pitch + Math.trunc(dPitch || 0), silent);
      }

      var cvEl = cfg.canvasEl;
      var onDown = null, onMove = null, onUp = null, onKey = null;

      if (cvEl && typeof cvEl.addEventListener === "function") {
        if (cvEl.style && !cvEl.style.cursor) cvEl.style.cursor = "grab";
        onDown = function (e) {
          dragging = true;
          activePointerId = e.pointerId !== undefined ? e.pointerId : null;
          lastX = Math.trunc(e.clientX || 0);
          lastY = Math.trunc(e.clientY || 0);
          if (cvEl.style) cvEl.style.cursor = "grabbing";
          if (activePointerId !== null && typeof cvEl.setPointerCapture === "function") {
            try { cvEl.setPointerCapture(activePointerId); } catch (_) {}
          }
        };
        onMove = function (e) {
          if (!dragging) return;
          if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
          var nx = Math.trunc(e.clientX || 0);
          var ny = Math.trunc(e.clientY || 0);
          yaw = wrapYaw(yaw + (nx - lastX));
          pitch = clampPitch(pitch + (ny - lastY));
          lastX = nx;
          lastY = ny;
          redraw();
        };
        onUp = function (e) {
          if (!dragging) return;
          if (activePointerId !== null && e && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
          dragging = false;
          if (cvEl.style) cvEl.style.cursor = "grab";
          if (activePointerId !== null && typeof cvEl.releasePointerCapture === "function") {
            try { cvEl.releasePointerCapture(activePointerId); } catch (_) {}
          }
          activePointerId = null;
        };
        cvEl.addEventListener("pointerdown", onDown);
        if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
        }
      }

      if (cfg.enableKeys !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onKey = function (e) {
          if (e.altKey || e.ctrlKey || e.metaKey || isEditableTarget(e.target)) return;
          if (typeof cfg.isActive === "function" && !cfg.isActive()) return;
          if (e.key === "ArrowLeft") { e.preventDefault(); stepAngles(-yawStepKey, 0, false); }
          else if (e.key === "ArrowRight") { e.preventDefault(); stepAngles(yawStepKey, 0, false); }
          else if (e.key === "ArrowUp") { e.preventDefault(); stepAngles(0, pitchStepKey, false); }
          else if (e.key === "ArrowDown") { e.preventDefault(); stepAngles(0, -pitchStepKey, false); }
        };
        window.addEventListener("keydown", onKey);
      }

      return {
        getAngles: function () { return { yaw: yaw, pitch: pitch }; },
        setAngles: setAngles,
        stepAngles: stepAngles,
        project: function (xQ, yQ, zQ, cx, cy) {
          return project3D(xQ, yQ, zQ, yaw, pitch, cx || 0, cy || 0);
        },
        redraw: redraw,
        drawNow: drawNow,
        unbind: function () {
          if (cvEl && onDown) cvEl.removeEventListener("pointerdown", onDown);
          if (typeof window !== "undefined") {
            if (onMove) window.removeEventListener("pointermove", onMove);
            if (onUp) {
              window.removeEventListener("pointerup", onUp);
              window.removeEventListener("pointercancel", onUp);
            }
            if (onKey) window.removeEventListener("keydown", onKey);
          }
        }
      };
    }

    // ---- 4. Standardized S20 8-Tap FIR & 4142 bps / 135 deg Preload Gauge ----
    function mountPreloadGauge(opts) {
      assertKnownKeys("mountPreloadGauge", opts, KEYS_PRELOAD_GAUGE);
      var cfg = opts || {};
      var ceilingBps = Math.max(100, Math.trunc(cfg.ceilingBps || 4142));
      var titleText = cfg.title || "S20 8-TAP FIR & 4142 BPS PRELOAD";
      var box = cfg.containerEl || null;
      var els = null;

      if (box && typeof document !== "undefined") {
        var pinPct = Math.max(1, Math.min(99, Math.trunc((ceilingBps + 50) / 100)));
        box.innerHTML =
          '<div class="dqf-preload-box mono">' +
            '<div class="dqf-preload-hdr">' +
              '<span style="font-weight:700;color:var(--cyan,#22d3ee);">' + titleText + "</span>" +
              '<span data-role="badge" class="badge b-em">0 / ' + ceilingBps + " bps • Tick 0/3 ✓</span>" +
            "</div>" +
            '<div class="dqf-preload-track" title="(-1, 1) Silver Preload Ceiling (' + ceilingBps + ' bps)">' +
              '<div data-role="fill" class="dqf-preload-fill" style="width:0%;"></div>' +
              '<div class="dqf-preload-pin" style="left:' + pinPct + '%;"></div>' +
            "</div>" +
            '<div data-role="strip" class="dqf-s20-strip">' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
              '<div class="dqf-s20-bar" style="height:2px;"></div>' +
            "</div>" +
          "</div>";
        els = {
          badge: box.querySelector('[data-role="badge"]'),
          fill: box.querySelector('[data-role="fill"]'),
          bars: box.querySelectorAll(".dqf-s20-bar")
        };
      }

      function update(telemetry) {
        var t = telemetry || {};
        var loadBps = Math.max(0, Math.min(10000, Math.trunc(t.loadBps || 0)));
        var streakTicks = Math.max(0, Math.trunc(t.streakTicks || 0));
        var overCeiling = loadBps > ceilingBps;
        var tripped135 = Boolean(t.watchdogTripped) || streakTicks >= 3;
        var fillPct = Math.max(0, Math.min(100, Math.trunc((loadBps + 50) / 100)));

        var rawTaps = Array.isArray(t.taps) ? t.taps : [];
        var mags = [];
        var signs = [];
        var maxMag = 1;
        for (var i = 0; i < 8; i++) {
          var item = rawTaps[i];
          var val = 0;
          if (Array.isArray(item)) val = Math.trunc(Number(item[0]) || 0);
          else if (typeof item === "number") val = Math.trunc(item);
          var m = Math.abs(val);
          if (m > maxMag) maxMag = m;
          mags.push(m);
          signs.push(val < 0 ? -1 : 1);
        }
        var barHeights = [];
        for (var k = 0; k < 8; k++) {
          barHeights.push(mags[k] === 0 ? 2 : Math.max(3, Math.min(20, Math.trunc((mags[k] * 20) / maxMag))));
        }

        var dcPair = t.dcPair || null;
        var s20PortGauge = uiOptResolver ? uiOptResolver("dqf.s20_damper") : null;
        if (!dcPair && rawTaps.length === 8 && s20PortGauge && s20PortGauge.ops && typeof s20PortGauge.ops.dqf8TickDcZ2 === "function") {
          var scalarAmps = [];
          for (var p = 0; p < 8; p++) {
            var tp = rawTaps[p];
            scalarAmps.push(Array.isArray(tp) ? Math.trunc(Number(tp[0]) || 0) : Math.trunc(Number(tp) || 0));
          }
          dcPair = s20PortGauge.ops.dqf8TickDcZ2(scalarAmps);
        }

        var statusTxt = t.statusText || (
          loadBps + " / " + ceilingBps + " bps • " +
          (tripped135 ? "135 deg BREAKER (Tick " + streakTicks + "/3)" : ("Tick " + streakTicks + "/3 " + (overCeiling ? "PRELOAD" : "OK")))
        );

        if (els) {
          if (els.fill) {
            els.fill.style.width = fillPct + "%";
            els.fill.classList.toggle("is-warn", overCeiling || tripped135);
          }
          if (els.badge) {
            els.badge.textContent = statusTxt;
            els.badge.className = "badge " + (tripped135 ? "b-rose" : (overCeiling ? "b-amb" : "b-em"));
          }
          if (els.bars && els.bars.length === 8) {
            for (var b = 0; b < 8; b++) {
              els.bars[b].style.height = barHeights[b] + "px";
              els.bars[b].classList.toggle("neg", signs[b] < 0);
            }
          }
        }

        return {
          loadBps: loadBps,
          ceilingBps: ceilingBps,
          fillPct: fillPct,
          overCeiling: overCeiling,
          streakTicks: streakTicks,
          tripped135: tripped135,
          dcPair: dcPair,
          barHeights: barHeights,
          statusText: statusTxt
        };
      }

      return { update: update };
    }

    // ---- 5. Pure-Integer Fuzzy Matcher (Zero-Float Command Bar Scorer) ----
    function scoreFuzzyInt(queryRaw, targetRaw) {
      var q = String(queryRaw || "").trim().toLowerCase();
      var t = String(targetRaw || "").trim().toLowerCase();
      if (!q) return 1;
      if (!t) return 0;
      if (t === q) return 1000;
      if (t.indexOf(q) === 0) return 700 - Math.min(120, t.length - q.length);
      var subIdx = t.indexOf(q);
      if (subIdx > 0) {
        var prevCh = t.charAt(subIdx - 1);
        var boundary = (prevCh === " " || prevCh === "#" || prevCh === ":" || prevCh === "/" || prevCh === "-" || prevCh === "_") ? 90 : 0;
        return 420 + boundary - Math.min(120, subIdx * 3);
      }
      var qi = 0;
      var score = 80;
      var streak = 0;
      var firstHit = -1;
      var lastHit = -1;
      for (var ti = 0; ti < t.length && qi < q.length; ti++) {
        if (t.charAt(ti) === q.charAt(qi)) {
          if (firstHit < 0) firstHit = ti;
          if (lastHit === ti - 1) {
            streak++;
            score += 18 * Math.min(4, streak);
          } else {
            streak = 0;
          }
          if (ti === 0) {
            score += 24;
          } else {
            var pv = t.charAt(ti - 1);
            if (pv === " " || pv === "#" || pv === ":" || pv === "-" || pv === "_") score += 20;
          }
          lastHit = ti;
          qi++;
        }
      }
      if (qi < q.length) return 0;
      var span = lastHit - firstHit + 1;
      return Math.max(10, score - Math.max(0, span - q.length) * 2);
    }

    // ---- 6. Focus / Studio / Bench View Tier Controller (Alt+1 / Alt+2 / Alt+3) ----
    function normalizeViewId(v) {
      var s = String(v || "").trim().toLowerCase();
      if (s === "focus" || s === "bench" || s === "studio") return s;
      return "studio";
    }

    function initViews(opts) {
      assertKnownKeys("initViews", opts, KEYS_INIT_VIEWS);
      var cfg = opts || {};
      var storageKey = cfg.storageKey !== undefined ? String(cfg.storageKey) : "dqf_workbench_view_v1";
      var autoDefault = "studio";
      if (cfg.defaultView) {
        autoDefault = normalizeViewId(cfg.defaultView);
      } else if (typeof window !== "undefined" && window.innerWidth > 0 && window.innerWidth < 760) {
        autoDefault = "focus";
      }
      var curView = autoDefault;
      if (storageKey) {
        var saved = uiReadStore(storageKey, null);
        if (saved === "focus" || saved === "studio" || saved === "bench") curView = saved;
      }

      function getButtons() {
        if (Array.isArray(cfg.buttons)) return cfg.buttons;
        if (typeof document !== "undefined" && document.querySelectorAll) {
          return document.querySelectorAll("[data-dqf-setview]");
        }
        return [];
      }

      function applyView(nextView, silent) {
        curView = normalizeViewId(nextView);
        if (typeof document !== "undefined" && document.body) {
          document.body.setAttribute("data-dqf-view", curView);
        }
        var btns = getButtons();
        for (var i = 0; i < btns.length; i++) {
          var b = btns[i];
          var bv = normalizeViewId(b.getAttribute ? b.getAttribute("data-dqf-setview") : "");
          var isAct = bv === curView;
          if (b.classList) b.classList.toggle("active", isAct);
          if (b.setAttribute) b.setAttribute("aria-pressed", isAct ? "true" : "false");
        }
        if (storageKey) {
          uiWriteStore(storageKey, curView);
        }
        if (!silent && typeof cfg.onChange === "function") cfg.onChange(curView);
        return curView;
      }

      function cycleView() {
        var order = ["focus", "studio", "bench"];
        var nxt = order[(order.indexOf(curView) + 1) % 3];
        return applyView(nxt, false);
      }

      function ensureViewForElement(el) {
        if (!el || typeof el.closest !== "function") return curView;
        if (el.closest(".v-bench-only") && curView !== "bench") {
          return applyView("bench", false);
        }
        if (el.closest(".v-studio-up") && curView === "focus") {
          return applyView("studio", false);
        }
        return curView;
      }

      applyView(curView, true);

      var boundBtns = getButtons();
      var onBtnClick = function () {
        var targetV = this && this.getAttribute ? this.getAttribute("data-dqf-setview") : "studio";
        applyView(targetV, false);
      };
      for (var bi = 0; bi < boundBtns.length; bi++) {
        if (boundBtns[bi] && boundBtns[bi].addEventListener) {
          boundBtns[bi].addEventListener("click", onBtnClick);
        }
      }

      var onKey = null;
      if (cfg.enableShortcuts !== false && typeof window !== "undefined" && window.addEventListener) {
        onKey = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === "1") { e.preventDefault(); applyView("focus", false); }
          else if (e.key === "2") { e.preventDefault(); applyView("studio", false); }
          else if (e.key === "3") { e.preventDefault(); applyView("bench", false); }
        };
        window.addEventListener("keydown", onKey);
      }

      return {
        getView: function () { return curView; },
        setView: function (v, silent) { return applyView(v, Boolean(silent)); },
        cycleView: cycleView,
        ensureViewForElement: ensureViewForElement,
        unbind: function () {
          for (var j = 0; j < boundBtns.length; j++) {
            if (boundBtns[j] && boundBtns[j].removeEventListener) boundBtns[j].removeEventListener("click", onBtnClick);
          }
          if (onKey && typeof window !== "undefined") window.removeEventListener("keydown", onKey);
        }
      };
    }

    // ---- 7. Zone-Banked #N UI Pin Callout Overlay (Alt+N) & Live pinMap() ----
    var activePinController = null;

    function padPin2(rawPin) {
      var clean = String(rawPin || "").replace(/^#/, "").trim();
      var num = parseInt(clean, 10);
      if (Number.isNaN(num) || num < 0) return "";
      return num < 10 ? ("0" + num) : String(num);
    }

    function pinZoneFromNum(num) {
      if (num < 20) return 0;
      if (num < 40) return 1;
      if (num < 60) return 2;
      return 3;
    }

    function describeDomActionLabel(el) {
      if (!el) return "";
      var cmd = el.getAttribute ? (el.getAttribute("data-cmd") || "") : "";
      if (cmd) return String(cmd).trim();
      var aria = el.getAttribute ? (el.getAttribute("aria-label") || "") : "";
      if (aria) return String(aria).trim();
      var ttl = el.getAttribute ? (el.getAttribute("title") || "") : "";
      if (ttl) return String(ttl).split("(")[0].split("[")[0].trim();
      var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt && txt.length <= 56) return txt;
      return el.id || (el.tagName ? String(el.tagName).toLowerCase() : "control");
    }

    function isExcludedFromAutoPin(el) {
      if (!el || !el.tagName) return true;
      if (el.getAttribute && el.getAttribute("data-no-pin") === "1") return true;
      var tag = String(el.tagName).toLowerCase();
      if (tag === "input") {
        var tp = String(el.getAttribute("type") || el.type || "text").toLowerCase();
        if (tp === "file" || tp === "hidden") return true;
      }
      if (el.classList && (
        el.classList.contains("bit-cell") ||
        el.classList.contains("bit48-cell") ||
        el.classList.contains("beat-cell") ||
        el.classList.contains("drum-step") ||
        el.classList.contains("motif-tok") ||
        el.classList.contains("dqf-pull-grip")
      )) {
        return true;
      }
      if (el.closest && el.closest(
        ".dqf-dbg-drawer, .dqf-dbg-pick-banner, .dqf-cmdk-backdrop, .dqf-pin-layer, " +
        ".dqf-pull-grip, #dqfSpringCard, #dqfDocDrawer, #dqfL1Whisper, .dqf-deck-bar, " +
        ".dqf-dbg-flash-box, .dqf-dbg-hover-box"
      )) {
        return true;
      }
      return false;
    }

    function ensureAutoPins(rootNode) {
      var scope = rootNode || (typeof document !== "undefined" ? document : null);
      if (!scope || typeof scope.querySelectorAll !== "function") return 0;
      var usedNums = Object.create(null);
      var maxExplicit = 0;
      var existing = scope.querySelectorAll("[data-pin]");
      for (var i = 0; i < existing.length; i++) {
        var pEl = existing[i];
        var pStr = padPin2(pEl.getAttribute("data-pin"));
        if (!pStr) continue;
        var pNum = parseInt(pStr, 10);
        if (Number.isNaN(pNum) || pNum < 0) continue;
        if (pEl.getAttribute("data-auto-pin") !== "1") {
          usedNums[pNum] = 2;
          if (pNum > maxExplicit) maxExplicit = pNum;
        } else if (!usedNums[pNum]) {
          usedNums[pNum] = 1;
        } else {
          // Explicit pin later claimed this number (e.g. dynamic slot mount); clear stale auto-pin for reassignment
          pEl.removeAttribute("data-pin");
          pEl.removeAttribute("data-auto-pin");
        }
      }
      var nextNum = Math.max(200, maxExplicit + 1);
      var stamped = 0;
      var ctrls = scope.querySelectorAll("button, select, input, textarea");
      for (var k = 0; k < ctrls.length; k++) {
        var el = ctrls[k];
        if (el.getAttribute && el.getAttribute("data-pin")) continue;
        if (isExcludedFromAutoPin(el)) continue;
        while (usedNums[nextNum]) nextNum++;
        el.setAttribute("data-pin", String(nextNum));
        el.setAttribute("data-auto-pin", "1");
        usedNums[nextNum] = 1;
        nextNum++;
        stamped++;
      }
      return stamped;
    }

    var activeFlashTimer = null;

    function ensureFlashStyleInstalled() {
      if (typeof document === "undefined" || !document.head || typeof document.querySelector !== "function") return;
      if (document.querySelector("style[data-dqf-flash-style='1']")) return;
      var stEl = document.createElement("style");
      stEl.setAttribute("data-dqf-flash-style", "1");
      stEl.textContent = [
        "@keyframes dqfCtrlBeacon{0%{box-shadow:0 0 0 0 #fbbf24e6,inset 0 0 0 2px #22d3ee;border-color:#fbbf24;background:#fbbf2433;}35%{box-shadow:0 0 0 11px #fbbf2400,inset 0 0 0 2px #fbbf24;border-color:#22d3ee;background:#22d3ee24;}68%{box-shadow:0 0 0 0 #22d3eed9,inset 0 0 0 2px #fbbf24;border-color:#fbbf24;background:#fbbf2429;}100%{box-shadow:0 0 0 12px #22d3ee00,inset 0 0 0 0 #22d3ee00;border-color:#22d3ee00;background:#22d3ee00;}}",
        ".dqf-dbg-flash-box{position:fixed;z-index:96;pointer-events:none;border:2px solid #fbbf24;border-radius:9px;animation:dqfCtrlBeacon 1100ms ease-out 1 forwards;}",
        ".dqf-dbg-flash-tag{position:absolute;left:-2px;top:-21px;padding:1px 7px;border-radius:5px;background:#050912f2;border:1px solid #fbbf24;color:#fbbf24;font-size:10px;font-weight:700;white-space:nowrap;}",
        ".dqf-dbg-hover-box{position:fixed;z-index:95;pointer-events:none;border:2px dashed #22d3ee;border-radius:8px;background:#22d3ee1a;box-shadow:0 0 0 3px #22d3ee2e;transition:left 40ms linear,top 40ms linear,width 40ms linear,height 40ms linear;}",
        ".dqf-dbg-hover-tag{position:absolute;left:-2px;top:-21px;padding:1px 7px;border-radius:5px;background:#050912f2;border:1px solid #22d3ee;color:#22d3ee;font-size:10px;font-weight:700;white-space:nowrap;}"
      ].join("");
      document.head.appendChild(stEl);
    }

    function revealControlAncestors(el, viewCtrl) {
      if (!el || typeof document === "undefined") return;
      if (viewCtrl && typeof viewCtrl.ensureViewForElement === "function") {
        viewCtrl.ensureViewForElement(el);
      } else if (el.closest && document.body && document.querySelector) {
        var curV = document.body.getAttribute("data-dqf-view") || "studio";
        if (el.closest(".v-bench-only") && curV !== "bench") {
          var bBtn = document.querySelector("button[data-dqf-setview='bench']");
          if (bBtn && typeof bBtn.click === "function") bBtn.click();
        } else if (el.closest(".v-studio-up") && curV === "focus") {
          var sBtn = document.querySelector("button[data-dqf-setview='studio']");
          if (sBtn && typeof sBtn.click === "function") sBtn.click();
        }
      }
      if (el.closest) {
        var det = el.closest("details");
        while (det) {
          det.open = true;
          det = det.parentElement && det.parentElement.closest ? det.parentElement.closest("details") : null;
        }
        var hiddenSec = el.closest("section[id^='tab-'].hidden");
        if (hiddenSec && hiddenSec.id && document.querySelector) {
          var tabKey = hiddenSec.id.replace(/^tab-/, "");
          var tabBtn = document.querySelector("button.tab-btn[data-tab='" + tabKey + "'], button[data-tab='" + tabKey + "']");
          if (tabBtn && typeof tabBtn.click === "function") tabBtn.click();
        }
      }
    }

    function flashControl(el, opts) {
      if (!el || typeof document === "undefined" || !document.body || typeof el.getBoundingClientRect !== "function") {
        return false;
      }
      var cfgF = opts || {};
      ensureAutoPins();
      revealControlAncestors(el, cfgF.viewCtrl || null);
      if (typeof el.scrollIntoView === "function" && cfgF.scroll !== false) {
        try { el.scrollIntoView({ block: "center", inline: "nearest" }); } catch (_) {}
      }
      ensureFlashStyleInstalled();
      var prevBox = document.querySelector("div.dqf-dbg-flash-box");
      if (prevBox && prevBox.parentNode) prevBox.parentNode.removeChild(prevBox);
      if (activeFlashTimer) {
        clearTimeout(activeFlashTimer);
        activeFlashTimer = null;
      }
      var r = el.getBoundingClientRect();
      var rw = Math.round(r.width || 0);
      var rh = Math.round(r.height || 0);
      if (rw <= 0 || rh <= 0) return false;
      var vw = typeof window !== "undefined" && window.innerWidth ? Math.trunc(window.innerWidth) : 1280;
      var vh = typeof window !== "undefined" && window.innerHeight ? Math.trunc(window.innerHeight) : 800;
      var fx = Math.max(2, Math.min(vw - 16, Math.round(r.left) - 4));
      var fy = Math.max(22, Math.min(vh - 16, Math.round(r.top) - 4));
      var fw = Math.max(16, Math.min(vw - fx - 2, rw + 8));
      var fh = Math.max(16, Math.min(vh - fy - 2, rh + 8));
      var pinRaw = el.getAttribute ? el.getAttribute("data-pin") : "";
      var pinTag = pinRaw ? ("#" + padPin2(pinRaw)) : "";
      var idTag = el.id ? ("#" + el.id) : describeDomActionLabel(el).slice(0, 28);
      var tagTxt = (pinTag && idTag) ? (pinTag + " • " + idTag) : (pinTag || idTag || "Control");

      var box = document.createElement("div");
      box.className = "dqf-dbg-flash-box mono";
      box.setAttribute("aria-hidden", "true");
      box.style.left = fx + "px";
      box.style.top = fy + "px";
      box.style.width = fw + "px";
      box.style.height = fh + "px";
      box.innerHTML = '<span class="dqf-dbg-flash-tag">' + escUiHtml(tagTxt) + "</span>";
      document.body.appendChild(box);
      activeFlashTimer = setTimeout(function () {
        if (box && box.parentNode) box.parentNode.removeChild(box);
        activeFlashTimer = null;
      }, 1150);
      return true;
    }

    function collectPinMap(rootNode) {
      var scope = rootNode || (typeof document !== "undefined" ? document : null);
      if (!scope || typeof scope.querySelectorAll !== "function") return [];
      ensureAutoPins(scope);
      var nodes = scope.querySelectorAll("[data-pin]");
      var list = [];
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var pin = padPin2(el.getAttribute("data-pin"));
        if (!pin) continue;
        var num = parseInt(pin, 10);
        var rect = typeof el.getBoundingClientRect === "function"
          ? el.getBoundingClientRect()
          : { left: 0, top: 0, width: 0, height: 0 };
        var rw = Math.round(rect.width || 0);
        var rh = Math.round(rect.height || 0);
        list.push({
          pin: pin,
          num: num,
          zone: pinZoneFromNum(num),
          id: el.id || "",
          tag: el.tagName ? String(el.tagName).toUpperCase() : "",
          label: describeDomActionLabel(el),
          key: el.getAttribute("data-key") || "",
          visible: rw > 0 && rh > 0,
          rect: {
            x: Math.round(rect.left || 0),
            y: Math.round(rect.top || 0),
            w: rw,
            h: rh
          },
          el: el
        });
      }
      list.sort(function (a, b) { return a.num - b.num; });
      return list;
    }

    function pinMapPublic(rootNode) {
      if (activePinController && !rootNode) return activePinController.pinMap();
      return collectPinMap(rootNode).map(function (item) {
        return {
          pin: item.pin,
          num: item.num,
          zone: item.zone,
          id: item.id,
          tag: item.tag,
          label: item.label,
          key: item.key,
          visible: item.visible,
          rect: item.rect
        };
      });
    }

    function activateElementSmart(el, viewCtrl) {
      if (!el) return false;
      if (viewCtrl && typeof viewCtrl.ensureViewForElement === "function") {
        viewCtrl.ensureViewForElement(el);
      }
      var tag = el.tagName ? String(el.tagName).toLowerCase() : "";
      if (typeof el.scrollIntoView === "function") {
        try { el.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (_) {}
      }
      if (tag === "input" || tag === "textarea" || tag === "select") {
        var inpType = tag === "input" && el.getAttribute ? String(el.getAttribute("type") || "").toLowerCase() : "";
        if (inpType === "checkbox" || inpType === "radio" || inpType === "button") {
          if (typeof el.click === "function") el.click();
        } else if (typeof el.focus === "function") {
          el.focus();
        }
        return true;
      }
      if (typeof el.click === "function") {
        el.click();
        return true;
      }
      if (typeof el.focus === "function") {
        el.focus();
        return true;
      }
      return false;
    }

    function initPinOverlay(opts) {
      assertKnownKeys("initPinOverlay", opts, KEYS_INIT_PIN);
      var cfg = opts || {};
      var open = Boolean(cfg.initialOpen);
      var layerEl = null;
      var rafScheduled = false;

      if (typeof document !== "undefined" && document.body && document.createElement) {
        layerEl = document.createElement("div");
        layerEl.className = "dqf-pin-layer hidden mono";
        layerEl.setAttribute("aria-hidden", "true");
        document.body.appendChild(layerEl);
      }

      function renderNow() {
        rafScheduled = false;
        if (!layerEl) return;
        layerEl.classList.toggle("hidden", !open);
        if (typeof document !== "undefined" && document.body) {
          document.body.classList.toggle("dqf-pins-on", open);
        }
        if (cfg.buttonEl && cfg.buttonEl.classList) {
          cfg.buttonEl.classList.toggle("active", open);
        }
        if (!open) {
          layerEl.innerHTML = "";
          return;
        }
        var vw = typeof window !== "undefined" && window.innerWidth ? Math.trunc(window.innerWidth) : 1280;
        var vh = typeof window !== "undefined" && window.innerHeight ? Math.trunc(window.innerHeight) : 800;
        var items = collectPinMap(cfg.rootEl);
        var html = [];
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          if (!it.visible) continue;
          var bx = Math.max(2, Math.min(vw - 30, it.rect.x - 3));
          var by = Math.max(2, Math.min(vh - 18, it.rect.y - 6));
          if (it.rect.y + it.rect.h < 0 || it.rect.y > vh) continue;
          html.push(
            '<span class="dqf-pin-badge" data-zone="' + it.zone + '" style="left:' + bx + "px;top:" + by + 'px;">#' + it.pin + "</span>"
          );
        }
        layerEl.innerHTML = html.join("");
      }

      function scheduleRefresh() {
        if (!open) return;
        if (typeof requestAnimationFrame === "function") {
          if (rafScheduled) return;
          rafScheduled = true;
          requestAnimationFrame(renderNow);
        } else {
          renderNow();
        }
      }

      function setOpen(nextOpen) {
        open = Boolean(nextOpen);
        renderNow();
        if (typeof cfg.onChange === "function") cfg.onChange(open);
        return open;
      }

      function toggle() {
        return setOpen(!open);
      }

      function activatePin(pinCode) {
        var norm = padPin2(pinCode);
        if (!norm) return null;
        var items = collectPinMap(cfg.rootEl);
        for (var i = 0; i < items.length; i++) {
          if (items[i].pin === norm) {
            revealControlAncestors(items[i].el, cfg.viewCtrl);
            activateElementSmart(items[i].el, cfg.viewCtrl);
            flashControl(items[i].el, { viewCtrl: cfg.viewCtrl, scroll: false });
            scheduleRefresh();
            return items[i];
          }
        }
        return null;
      }

      var onBtn = function () { toggle(); };
      if (cfg.buttonEl && cfg.buttonEl.addEventListener) {
        cfg.buttonEl.addEventListener("click", onBtn);
      }

      var onKey = null;
      var onWinChange = function () { scheduleRefresh(); };
      if (typeof window !== "undefined" && window.addEventListener) {
        if (cfg.enableShortcuts !== false) {
          onKey = function (e) {
            if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "n" || e.key === "N")) {
              e.preventDefault();
              toggle();
            }
          };
          window.addEventListener("keydown", onKey);
        }
        window.addEventListener("scroll", onWinChange, true);
        window.addEventListener("resize", onWinChange);
        window.addEventListener("click", onWinChange, true);
      }

      renderNow();

      var api = {
        isOpen: function () { return open; },
        setOpen: setOpen,
        toggle: toggle,
        refresh: scheduleRefresh,
        activatePin: activatePin,
        pinMap: function () {
          return collectPinMap(cfg.rootEl).map(function (item) {
            return {
              pin: item.pin,
              num: item.num,
              zone: item.zone,
              id: item.id,
              tag: item.tag,
              label: item.label,
              key: item.key,
              visible: item.visible,
              rect: item.rect
            };
          });
        },
        unbind: function () {
          if (cfg.buttonEl && cfg.buttonEl.removeEventListener) cfg.buttonEl.removeEventListener("click", onBtn);
          if (typeof window !== "undefined") {
            if (onKey) window.removeEventListener("keydown", onKey);
            window.removeEventListener("scroll", onWinChange, true);
            window.removeEventListener("resize", onWinChange);
            window.removeEventListener("click", onWinChange, true);
          }
          if (layerEl && layerEl.parentNode) layerEl.parentNode.removeChild(layerEl);
          if (activePinController === api) activePinController = null;
        }
      };
      activePinController = api;
      return api;
    }

    // ---- 8. 3-Layer Universal Shortcut Engine (data-key + #NN Chords + Ctrl+K Bar) ----
    function escUiHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\x22/g, "&quot;");
    }

    function matchesKeySpec(e, specStr) {
      var spec = String(specStr || "").trim();
      if (!spec) return false;
      var parts = spec.split("+");
      var wantAlt = false, wantCtrl = false, wantShift = false;
      var mainKey = "";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i].trim().toLowerCase();
        if (p === "alt") wantAlt = true;
        else if (p === "ctrl" || p === "cmd" || p === "meta") wantCtrl = true;
        else if (p === "shift") wantShift = true;
        else mainKey = parts[i].trim();
      }
      var hasCtrl = Boolean(e.ctrlKey || e.metaKey);
      if (Boolean(e.altKey) !== wantAlt || hasCtrl !== wantCtrl) return false;
      if (wantShift && !e.shiftKey) return false;
      var ek = String(e.key || "");
      return ek.toLowerCase() === mainKey.toLowerCase();
    }

    function initShortcuts(opts) {
      assertKnownKeys("initShortcuts", opts, KEYS_INIT_SHORTCUTS);
      var cfg = opts || {};
      var customCommands = Array.isArray(cfg.commands) ? cfg.commands.slice() : [];
      var chordBuf = "";
      var chordArmed = false;
      var chordTimer = null;
      var chordEl = null;
      var backdropEl = null;
      var inputEl = null;
      var listEl = null;
      var paletteOpen = false;
      var filteredCmds = [];
      var selIdx = 0;

      function clearChord() {
        chordArmed = false;
        chordBuf = "";
        if (chordTimer) {
          clearTimeout(chordTimer);
          chordTimer = null;
        }
        if (chordEl) chordEl.classList.add("hidden");
      }

      function showChordStatus(txt) {
        if (!chordEl && typeof document !== "undefined" && document.body && document.createElement) {
          chordEl = document.createElement("div");
          chordEl.className = "dqf-chord-pill mono hidden";
          document.body.appendChild(chordEl);
        }
        if (chordEl) {
          chordEl.textContent = txt;
          chordEl.classList.remove("hidden");
        }
      }

      function gatherAllCommands() {
        var out = [];
        var seenIds = {};
        for (var i = 0; i < customCommands.length; i++) {
          var cc = customCommands[i];
          if (!cc || !cc.label) continue;
          var cid = cc.id || ("cmd_" + i);
          seenIds[cid] = 1;
          out.push({
            id: cid,
            pin: cc.pin ? padPin2(cc.pin) : "",
            label: String(cc.label),
            key: cc.key ? String(cc.key) : "",
            group: cc.group ? String(cc.group) : "Action",
            run: cc.run
          });
        }
        if (typeof document !== "undefined" && document.querySelectorAll) {
          ensureAutoPins(document);
          var domNodes = document.querySelectorAll("[data-pin],[data-key],[data-cmd]");
          for (var d = 0; d < domNodes.length; d++) {
            var el = domNodes[d];
            var pin = el.getAttribute("data-pin") ? padPin2(el.getAttribute("data-pin")) : "";
            var key = el.getAttribute("data-key") || "";
            var lbl = describeDomActionLabel(el);
            var did = el.id || (pin ? ("pin_" + pin) : ("dom_" + d));
            if (seenIds[did] || !lbl) continue;
            seenIds[did] = 1;
            out.push({
              id: did,
              pin: pin,
              label: lbl,
              key: key,
              group: pin ? ("Zone " + pinZoneFromNum(parseInt(pin, 10))) : "Control",
              el: el,
              run: (function (targetEl) {
                return function () {
                  revealControlAncestors(targetEl, cfg.viewCtrl);
                  activateElementSmart(targetEl, cfg.viewCtrl);
                  flashControl(targetEl, { viewCtrl: cfg.viewCtrl, scroll: false });
                };
              })(el)
            });
          }
        }
        return out;
      }

      function refreshHelpTable() {
        var tbody = cfg.shortcutsTableBodyEl;
        if (!tbody) return;
        var cmds = gatherAllCommands();
        var rows = [
          '<tr><td><span class="kbd">Ctrl+K</span> / <span class="kbd">/</span></td><td>Open fuzzy command &amp; #pin jump palette</td></tr>',
          '<tr><td><span class="kbd">#01</span>..<span class="kbd">#399</span></td><td>Type <code>#</code> + 2 or 3 digits (or <code>Enter</code>) to focus, flash &amp; trigger any control</td></tr>',
          '<tr><td><span class="kbd">Alt+N</span></td><td>Toggle zero-layout-shift <code>#N</code> UI pin callout badges</td></tr>',
          '<tr><td><span class="kbd">Alt+1</span> / <span class="kbd">2</span> / <span class="kbd">3</span></td><td>Switch <code>Focus</code> / <code>Studio</code> / <code>Bench</code> density tier</td></tr>'
        ];
        var seenKeys = { "ctrl+k": 1, "alt+n": 1, "alt+1": 1, "alt+2": 1, "alt+3": 1 };
        for (var i = 0; i < cmds.length; i++) {
          var c = cmds[i];
          if (!c.key) continue;
          var kLow = c.key.toLowerCase();
          if (seenKeys[kLow]) continue;
          seenKeys[kLow] = 1;
          var pinTag = c.pin ? (' <span style="color:var(--muted);">[#' + escUiHtml(c.pin) + "]</span>") : "";
          rows.push(
            '<tr><td><span class="kbd">' + escUiHtml(c.key) + "</span></td><td>" + escUiHtml(c.label) + pinTag + "</td></tr>"
          );
        }
        tbody.innerHTML = rows.join("");
      }

      function ensurePaletteDom() {
        if (backdropEl || typeof document === "undefined" || !document.body) return;
        backdropEl = document.createElement("div");
        backdropEl.className = "dqf-cmdk-backdrop hidden";
        backdropEl.setAttribute("role", "dialog");
        backdropEl.setAttribute("aria-modal", "true");
        backdropEl.innerHTML =
          '<div class="dqf-cmdk-box">' +
            '<input type="text" class="dqf-cmdk-input mono" placeholder="Type a command, skin, view, or #pin (e.g. #21, Focus, Electrical, Heal)..." aria-label="Command Palette Search" />' +
            '<div class="dqf-cmdk-list mono"></div>' +
            '<div class="dqf-cmdk-ftr mono">' +
              '<span>↑/↓ Select • Enter Run • Esc Close</span>' +
              '<span>Tip: Type #NN outside inputs for direct pin chords</span>' +
            "</div>" +
          "</div>";
        document.body.appendChild(backdropEl);
        inputEl = backdropEl.querySelector(".dqf-cmdk-input");
        listEl = backdropEl.querySelector(".dqf-cmdk-list");

        backdropEl.addEventListener("click", function (e) {
          if (e.target === backdropEl) closePalette();
        });
        inputEl.addEventListener("input", function () {
          selIdx = 0;
          renderPaletteList();
        });
        inputEl.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (filteredCmds.length) selIdx = (selIdx + 1) % filteredCmds.length;
            renderPaletteList();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (filteredCmds.length) selIdx = (selIdx - 1 + filteredCmds.length) % filteredCmds.length;
            renderPaletteList();
          } else if (e.key === "Enter") {
            e.preventDefault();
            executePaletteIndex(selIdx);
          } else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            closePalette();
          }
        });
        listEl.addEventListener("click", function (e) {
          var btn = e.target && e.target.closest ? e.target.closest("button.dqf-cmdk-item") : null;
          if (!btn) return;
          var idx = parseInt(btn.getAttribute("data-cidx"), 10);
          if (!Number.isNaN(idx)) executePaletteIndex(idx);
        });
      }

      function renderPaletteList() {
        if (!listEl) return;
        var q = inputEl ? String(inputEl.value || "").trim() : "";
        var all = gatherAllCommands();
        var scored = [];
        for (var i = 0; i < all.length; i++) {
          var c = all[i];
          var hay = (c.pin ? ("#" + c.pin + " ") : "") + c.label + " " + c.group + " " + c.key;
          var sc = scoreFuzzyInt(q, hay);
          if (sc > 0) scored.push({ cmd: c, score: sc, order: i });
        }
        scored.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return a.order - b.order;
        });
        filteredCmds = [];
        var lim = Math.min(28, scored.length);
        for (var k = 0; k < lim; k++) filteredCmds.push(scored[k].cmd);
        if (selIdx >= filteredCmds.length) selIdx = 0;

        if (!filteredCmds.length) {
          listEl.innerHTML = '<div style="padding:10px 12px;color:var(--muted);font-size:11px;">No matching commands or #pins.</div>';
          return;
        }
        var html = [];
        for (var r = 0; r < filteredCmds.length; r++) {
          var item = filteredCmds[r];
          var pinBadge = item.pin ? ('<span style="color:var(--amber);margin-right:6px;">#' + escUiHtml(item.pin) + "</span>") : "";
          var rightKey = item.key ? ('<span class="kbd">' + escUiHtml(item.key) + "</span>") : ('<span style="color:var(--muted);font-size:10px;">' + escUiHtml(item.group) + "</span>");
          html.push(
            '<button type="button" class="dqf-cmdk-item' + (r === selIdx ? " is-sel" : "") + '" data-cidx="' + r + '">' +
              '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + pinBadge + escUiHtml(item.label) + "</span>" +
              rightKey +
            "</button>"
          );
        }
        listEl.innerHTML = html.join("");
      }

      function executePaletteIndex(idx) {
        var chosen = filteredCmds[idx];
        closePalette();
        if (!chosen) return;
        if (typeof chosen.run === "function") chosen.run();
        if (typeof cfg.onExecute === "function") cfg.onExecute({ layer: "palette", command: chosen });
      }

      function openPalette(initialQuery) {
        clearChord();
        ensurePaletteDom();
        if (!backdropEl) return;
        paletteOpen = true;
        backdropEl.classList.remove("hidden");
        if (inputEl) {
          inputEl.value = initialQuery ? String(initialQuery) : "";
          selIdx = 0;
          renderPaletteList();
          inputEl.focus();
        }
      }

      function closePalette() {
        paletteOpen = false;
        if (backdropEl) backdropEl.classList.add("hidden");
      }

      function togglePalette() {
        if (paletteOpen) closePalette();
        else openPalette("");
      }

      var onBtnOpen = function () { togglePalette(); };
      if (cfg.paletteBtnEl && cfg.paletteBtnEl.addEventListener) {
        cfg.paletteBtnEl.addEventListener("click", onBtnOpen);
      }

      var onKey = null;
      if (typeof window !== "undefined" && window.addEventListener) {
        onKey = function (e) {
          if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
            e.preventDefault();
            togglePalette();
            return;
          }
          if (paletteOpen) return;

          var inEdit = isEditableTarget(e.target);
          if (!inEdit && !e.ctrlKey && !e.metaKey && !e.altKey) {
            function commitPinChord(rawDigits) {
              var targetPin = padPin2(rawDigits);
              clearChord();
              if (!targetPin) return;
              var hit = cfg.pinCtrl && typeof cfg.pinCtrl.activatePin === "function"
                ? cfg.pinCtrl.activatePin(targetPin)
                : null;
              if (!hit && typeof document !== "undefined") {
                ensureAutoPins(document);
                var pNode = document.querySelector('[data-pin="' + targetPin + '"]') || document.querySelector('[data-pin="' + parseInt(targetPin, 10) + '"]');
                if (pNode) {
                  revealControlAncestors(pNode, cfg.viewCtrl);
                  activateElementSmart(pNode, cfg.viewCtrl);
                  flashControl(pNode, { viewCtrl: cfg.viewCtrl, scroll: false });
                  hit = { pin: targetPin, label: describeDomActionLabel(pNode) };
                }
              }
              if (typeof cfg.onExecute === "function") {
                cfg.onExecute({ layer: "chord", pin: targetPin, found: Boolean(hit), item: hit });
              }
            }

            if (chordArmed) {
              if (e.key === "Escape") {
                e.preventDefault();
                clearChord();
                return;
              }
              if (e.key === "Enter" && chordBuf.length >= 1) {
                e.preventDefault();
                commitPinChord(chordBuf);
                return;
              }
              if (e.key >= "0" && e.key <= "9") {
                e.preventDefault();
                chordBuf += e.key;
                if (chordTimer) { clearTimeout(chordTimer); chordTimer = null; }
                if (chordBuf.length >= 3) {
                  commitPinChord(chordBuf.slice(0, 3));
                  return;
                }
                if (chordBuf.length === 2) {
                  var allPinsNow = collectPinMap();
                  var has3DigitPrefix = false;
                  for (var pi = 0; pi < allPinsNow.length; pi++) {
                    if (allPinsNow[pi].pin.length >= 3 && allPinsNow[pi].pin.indexOf(chordBuf) === 0) {
                      has3DigitPrefix = true;
                      break;
                    }
                  }
                  if (!has3DigitPrefix) {
                    commitPinChord(chordBuf);
                  } else {
                    showChordStatus("#" + chordBuf + "_ (type 3rd digit or wait)");
                    var snap2 = chordBuf;
                    chordTimer = setTimeout(function () { commitPinChord(snap2); }, 440);
                  }
                  return;
                }
                showChordStatus("#" + chordBuf + "_");
                chordTimer = setTimeout(clearChord, 2600);
                return;
              }
              clearChord();
            }

            if (e.key === "#") {
              e.preventDefault();
              chordArmed = true;
              chordBuf = "";
              showChordStatus("#___ (2 or 3-digit pin)");
              if (chordTimer) clearTimeout(chordTimer);
              chordTimer = setTimeout(clearChord, 2600);
              return;
            }

            if (cfg.enableSlash !== false && e.key === "/") {
              e.preventDefault();
              openPalette("");
              return;
            }
          }

          // Optional declarative auto-bound [data-key-bind="auto"] elements
          if (typeof document !== "undefined" && document.querySelectorAll) {
            var autoNodes = document.querySelectorAll('[data-key][data-key-bind="auto"]');
            for (var a = 0; a < autoNodes.length; a++) {
              var aEl = autoNodes[a];
              var kSpec = aEl.getAttribute("data-key") || "";
              var needsMod = kSpec.toLowerCase().indexOf("alt+") >= 0 || kSpec.toLowerCase().indexOf("ctrl+") >= 0;
              if (inEdit && !needsMod) continue;
              if (matchesKeySpec(e, kSpec)) {
                e.preventDefault();
                activateElementSmart(aEl, cfg.viewCtrl);
                if (typeof cfg.onExecute === "function") {
                  cfg.onExecute({ layer: "data-key", key: kSpec, label: describeDomActionLabel(aEl) });
                }
                return;
              }
            }
          }
        };
        window.addEventListener("keydown", onKey);
      }

      refreshHelpTable();

      var debugCtrl = null;
      if (cfg.enableDebugInspector !== false) {
        debugCtrl = initDebugInspector({ enableShortcuts: true });
        customCommands.push({
          id: "dqf_open_debug_wiring",
          key: "Alt+F",
          group: "Diagnostics",
          label: "Open Debug, Default-Diff & Cartridge Wiring Inspector",
          run: function () { if (debugCtrl) debugCtrl.open("tweaks"); }
        });
        customCommands.push({
          id: "dqf_open_cartridge_wiring",
          key: "",
          group: "Diagnostics",
          label: "Inspect Live SISO Cartridge Wiring & Root-Cause DAG",
          run: function () { if (debugCtrl) debugCtrl.open("wiring"); }
        });
        refreshHelpTable();
      }

      return {
        openPalette: openPalette,
        closePalette: closePalette,
        togglePalette: togglePalette,
        refreshHelpTable: refreshHelpTable,
        listCommands: gatherAllCommands,
        scoreQuery: scoreFuzzyInt,
        debugInspector: debugCtrl,
        unbind: function () {
          clearChord();
          if (debugCtrl && typeof debugCtrl.unbind === "function") debugCtrl.unbind();
          if (cfg.paletteBtnEl && cfg.paletteBtnEl.removeEventListener) cfg.paletteBtnEl.removeEventListener("click", onBtnOpen);
          if (onKey && typeof window !== "undefined") window.removeEventListener("keydown", onKey);
          if (backdropEl && backdropEl.parentNode) backdropEl.parentNode.removeChild(backdropEl);
          if (chordEl && chordEl.parentNode) chordEl.parentNode.removeChild(chordEl);
        }
      };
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

    // Declarative Spring-Loaded 1-2-3 Pull-Tab ([data-doc="key"]) Kit (Auto-Hydrates Mounted SISO Bricks + {{term}} Domain Skins)
    function initSelfDocSpring(topicsIn, liveWalkthroughFn) {
      if (typeof document === "undefined" || !document.body) return null;

      var rawTopics = Object.create(null);
      var inKeys = Object.keys(topicsIn || {});
      for (var tk0 = 0; tk0 < inKeys.length; tk0++) {
        rawTopics[inKeys[tk0]] = topicsIn[inKeys[tk0]];
      }
      if (typeof DQF.catalog === "function") {
        var catB = DQF.catalog().bricks || [];
        for (var cb = 0; cb < catB.length; cb++) {
          var brInfo = catB[cb];
          if (!brInfo || !brInfo.id || rawTopics[brInfo.id]) continue;
          var bd = (typeof DQF.getBrickDoc === "function" ? DQF.getBrickDoc(brInfo.id) : brInfo.doc) || {};
          var eqAuto = bd.eq || "";
          if (!eqAuto && bd.patch && bd.patch.prefix) {
            var pFields = Array.isArray(bd.patch.fields)
              ? bd.patch.fields.map(function ( pair ) { return pair[0] + ":" + pair[1] + "b"; }).join(" + ")
              : "";
            eqAuto = bd.patch.prefix + " [" + bd.patch.base + ".." + (bd.patch.base + bd.patch.span - 1) + "]" + (pFields ? (" = " + pFields) : "");
          }
          rawTopics[brInfo.id] = {
            title: bd.title || (brInfo.id + " (" + (brInfo.kind || "SISO") + ")"),
            short: bd.short || bd.l1 || bd.summary || brInfo.id,
            l1: bd.l1 || bd.summary || brInfo.id,
            l2: bd.l2 || ((bd.in || bd.out) ? ("In: " + (bd.in || "datum") + " -> Out: " + (bd.out || "wire")) : ""),
            eq: eqAuto,
            l3: (bd.l3 && ((typeof bd.l3 === "string" && bd.l3.length > 0) || (Array.isArray(bd.l3) && bd.l3.length > 0)))
              ? bd.l3
              : (Array.isArray(bd.guards) && bd.guards.length > 0 ? bd.guards : ""),
            skinHints: bd.skinHints || null
          };
        }
      }

      function interpolateSkinStr(val) {
        var skPort = uiOptResolver ? uiOptResolver("dqf.domain_skin") : null;
        if (!skPort || !skPort.ops || typeof skPort.ops.interpolate !== "function") return val;
        var curSkin = (document.body && document.body.getAttribute("data-dqf-skin")) || "rosetta";
        if (Array.isArray(val)) {
          var outArr = [];
          for (var i = 0; i < val.length; i++) outArr.push(skPort.ops.interpolate(String(val[i] || ""), curSkin));
          return outArr;
        }
        return typeof val === "string" ? skPort.ops.interpolate(val, curSkin) : val;
      }

      var topics = Object.create(null);
      var allTopicKeys = Object.keys(rawTopics);
      function rebuildSkinnedTopics() {
        var curSkin = (document.body && document.body.getAttribute("data-dqf-skin")) || "rosetta";
        for (var i = 0; i < allTopicKeys.length; i++) {
          var k = allTopicKeys[i];
          var srcT = rawTopics[k];
          if (!srcT) continue;
          var unitSuffix = (srcT.skinHints && srcT.skinHints[curSkin] && srcT.skinHints[curSkin].unit)
            ? (" [" + srcT.skinHints[curSkin].unit + "]")
            : "";
          topics[k] = {
            title: interpolateSkinStr(srcT.title || k) + unitSuffix,
            short: interpolateSkinStr(srcT.short || srcT.l1 || srcT.title || k),
            l1: interpolateSkinStr(srcT.l1 || ""),
            l2: interpolateSkinStr(srcT.l2 || ""),
            eq: srcT.eq || "",
            l3: interpolateSkinStr(srcT.l3 || ""),
            rel: srcT.rel || null
          };
        }
      }
      rebuildSkinnedTopics();

      var styleEl = document.createElement("style");
      styleEl.textContent = [
        "[data-doc]{position:relative;}",
        ".dqf-pull-grip{display:inline-flex;align-items:center;padding:1px 5px;margin-left:5px;border-radius:4px;font-size:10px;color:var(--emerald,#34d399);background:#34d3991a;border:1px solid #34d39957;cursor:ew-resize;user-select:none;touch-action:none;vertical-align:middle;}",
        ".dqf-pull-grip:hover{background:#34d39938;border-color:var(--emerald,#34d399);}",
        "body.dqf-doc-xray [data-doc]{outline:1px dashed var(--cyan,#22d3ee);outline-offset:3px;border-radius:6px;}",
        "@keyframes dqfDocPulse{0%{box-shadow:0 0 0 0 #22d3eea6;}100%{box-shadow:0 0 0 9px #22d3ee00;}}",
        ".dqf-doc-pulse{border-radius:6px;animation:dqfDocPulse 800ms ease-out 2;}",
        "#dqfL1Whisper{position:fixed;z-index:84;pointer-events:none;max-width:340px;padding:4px 9px;border-radius:7px;background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);color:var(--text,#e2e8f0);font-size:11px;line-height:138%;box-shadow:0 8px 22px #00000073;}",
        "#dqfSpringCard{position:fixed;right:16px;top:74px;z-index:85;width:366px;max-width:calc(100vw - 28px);background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);border-radius:13px;padding:12px 14px;box-shadow:0 16px 38px #00000094;color:var(--text,#e2e8f0);font-size:12px;line-height:150%;}",
        "@media (min-width:1040px){body.dqf-drawer-open{padding-right:406px;transition:padding-right 160ms ease-out;}body.dqf-drawer-open #dqfSpringCard{right:418px;}}",
        "#dqfDocDrawer{position:fixed;top:0;right:0;bottom:0;z-index:92;width:396px;max-width:94vw;background:var(--panel,#0b1221);border-left:1px solid var(--cyan,#22d3ee);box-shadow:-12px 0 34px #0000008c;color:var(--text,#e2e8f0);display:flex;flex-direction:column;transform:translateX(104%);transition:transform 160ms ease-out;}",
        "#dqfDocDrawer.dqf-open{transform:translateX(0);}",
        ".dqf-rel-pill{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;font-size:10px;background:#22d3ee1a;border:1px solid #22d3ee59;color:var(--cyan,#22d3ee);cursor:pointer;}",
        ".dqf-rel-pill:hover{background:#22d3ee38;border-color:var(--cyan,#22d3ee);}",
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
        gripEl: null,
        pullPx: 0,
        velPx: 0,
        latched: false,
        foldedL2: false,
        pulling: false,
        activePtrId: null,
        startX: 0,
        basePullPx: 24,
        rafId: 0,
        drawerOpen: false,
        hoverEnabled: true,
        hoverTimer: 0
      };

      function resolveViewportSize() {
        var de = (typeof document !== "undefined" && document.documentElement) ? document.documentElement : null;
        var vw = (de && de.clientWidth) ? de.clientWidth : ((typeof window !== "undefined" && window.innerWidth) ? window.innerWidth : 1280);
        var vh = (de && de.clientHeight) ? de.clientHeight : ((typeof window !== "undefined" && window.innerHeight) ? window.innerHeight : 820);
        return [vw, vh];
      }

      function resolveGripTarget(hostOrGrip) {
        if (!hostOrGrip) return null;
        if (hostOrGrip.__dqfGripEl && hostOrGrip.__dqfGripEl.isConnected) return hostOrGrip.__dqfGripEl;
        return hostOrGrip;
      }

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
        var target = resolveGripTarget(host);
        if (target && typeof target.getBoundingClientRect === "function") {
          var rect = target.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0) {
            hideWhisper();
            return;
          }
          var vp = resolveViewportSize();
          var vw = vp[0], vh = vp[1];
          var wW = Math.max(180, Math.min(344, whisper.offsetWidth || 280));
          var wH = Math.max(24, whisper.offsetHeight || 28);
          var leftPx = Math.max(8, Math.min(vw - wW - 8, Math.trunc(rect.left) - 8));
          var topPx = Math.trunc(rect.bottom) + 6;
          if (topPx + wH > vh - 8) {
            topPx = Math.max(8, Math.trunc(rect.top) - wH - 6);
          }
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
        var vp = resolveViewportSize();
        var vw = vp[0], vh = vp[1];
        var rightReserve = (st.drawerOpen && vw >= 1040) ? 412 : 14;
        var effW = Math.min(widthPx, Math.max(240, vw - rightReserve - 14));
        card.style.width = effW + "px";
        var target = resolveGripTarget(st.gripEl || st.anchorEl);
        if (!target || !target.isConnected || typeof target.getBoundingClientRect !== "function") {
          card.style.left = "auto";
          card.style.right = rightReserve + "px";
          card.style.top = "62px";
          return;
        }
        var rect = target.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          card.style.left = "auto";
          card.style.right = rightReserve + "px";
          card.style.top = "62px";
          return;
        }
        var maxLeft = Math.max(10, vw - effW - rightReserve);
        var leftPx = Math.max(10, Math.min(maxLeft, Math.trunc(rect.left) - 16));
        card.style.right = "auto";
        card.style.left = leftPx + "px";
        var cardH = Math.max(88, card.offsetHeight || 190);
        var maxTop = Math.max(52, vh - cardH - 10);
        var belowTop = Math.trunc(rect.bottom) + 8;
        var aboveTop = Math.trunc(rect.top) - cardH - 8;
        var topPx = belowTop;
        if (belowTop > maxTop) {
          if (aboveTop >= 52 && aboveTop <= maxTop) {
            topPx = aboveTop;
          } else {
            topPx = maxTop;
          }
        } else if (topPx < 52) {
          topPx = 52;
        }
        card.style.top = topPx + "px";
      }

      function stepTopicOffset(delta) {
        if (!topicKeys.length) return;
        var idx = topicKeys.indexOf(st.activeKey);
        if (idx < 0) idx = 0;
        var nxt = topicKeys[(idx + delta + topicKeys.length) % topicKeys.length];
        st.activeKey = nxt;
        st.anchorEl = document.querySelector('[data-doc="' + nxt + '"]');
        st.gripEl = resolveGripTarget(st.anchorEl);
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
              st.gripEl = resolveGripTarget(st.anchorEl);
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
        rebuildSkinnedTopics();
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
          '<button type="button" id="dqfDrawerCloseBtn" class="dqf-rel-pill mono" style="color:var(--rose,#fb7185);border-color:#fb718566;">\u2715 Esc</button>',
          "</div></div>",
          '<div style="display:flex;gap:5px;align-items:center;">',
          '<button type="button" id="dqfDrawerPrevBtn" class="dqf-rel-pill mono" title="Previous topic (Alt+Left)">\u25c0</button>',
          '<select id="dqfDrawerSelect" class="mono" style="flex:1;padding:6px 8px;border-radius:8px;background:var(--panel,#0b1221);color:var(--text,#e2e8f0);border:1px solid var(--border,#1d2c4a);font-size:11px;">' + optsHtml.join("") + "</select>",
          '<button type="button" id="dqfDrawerNextBtn" class="dqf-rel-pill mono" title="Next topic (Alt+Right)">\u25b6</button>',
          "</div></div>",
          '<div style="flex:1;overflow-y:auto;padding:14px 15px;font-size:12px;line-height:156%;">',
          '<div class="mono" style="font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Level 1 \u2022 Functional Invariant</div>',
          '<div style="color:var(--text,#e2e8f0);margin-bottom:11px;">' + t.l1 + "</div>",
          (t.l2 ? ('<div style="color:var(--muted,#94a3b8);margin-bottom:10px;">' + t.l2 + "</div>") : ""),
          (t.eq ? ('<div class="mono" style="font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Level 2 \u2022 Discrete Algebraic Law</div><div class="mono" style="background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:8px 10px;color:var(--emerald,#34d399);font-size:11px;margin-bottom:11px;overflow-x:auto;">' + t.eq + "</div>") : ""),
          (liveTxt ? ('<div class="mono" style="background:#22d3ee14;border:1px solid #22d3ee52;border-radius:8px;padding:8px 10px;color:var(--cyan,#22d3ee);font-size:11px;margin-bottom:11px;">Live Register: ' + liveTxt + "</div>") : ""),
          (t.l3 ? ('<div class="mono" style="font-size:10px;color:var(--amber,#fbbf24);text-transform:uppercase;letter-spacing:1px;margin-bottom:5px;">Level 3 \u2022 Architecture &amp; Implementation</div><div style="color:var(--muted,#94a3b8);font-size:12px;">' + formatL3Html(t.l3) + "</div>") : ""),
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
        rebuildSkinnedTopics();
        var t = topics[st.activeKey];
        if (!t || (st.pullPx <= 0 && !st.latched && !st.pulling)) {
          card.classList.add("hidden");
          return;
        }
        hideWhisper();
        var lvl = levelForPull(st.pullPx);
        var widthPx = cardWidthForPull(st.pullPx);
        var pctFill = st.foldedL2 ? 38 : (st.latched ? 100 : Math.min(100, Math.trunc((st.pullPx * 100) / 240)));
        var liveTxt = typeof liveWalkthroughFn === "function" ? liveWalkthroughFn(st.activeKey) : "";
        var cornerLabel = (lvl >= 3 && st.latched) ? "\u2af6\u2196 Fold L2" : "\u2af6\u2198 Pull L3";
        var html = [
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">',
          '<strong class="mono" style="color:var(--cyan,#22d3ee);font-size:11px;">\u2af6\u25b8 L' + lvl + " \u2022 " + t.title + "</strong>",
          '<div style="display:flex;gap:4px;">',
          '<button type="button" id="dqfSpringDockBtn" class="badge mono b-cyan" aria-label="Dock non-overlapping side drawer (Alt+D)">\u21e5 Dock</button>',
          '<button type="button" id="dqfSpringLatchBtn" class="badge mono ' + (st.latched ? "b-em" : "b-cyan") + '" aria-label="Toggle spring lock (Space or L)">' + (st.latched ? "[L] Latched" : "Latch [Space/L]") + "</button>",
          '<button type="button" id="dqfSpringCloseBtn" class="badge mono b-rose" aria-label="Close pull-out doc">\u2715</button>',
          "</div></div>",
          '<div style="position:relative;height:6px;border-radius:99px;background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);overflow:hidden;margin-bottom:8px;">',
          '<div style="height:100%;width:' + pctFill + '%;background:linear-gradient(90deg,var(--emerald,#34d399),var(--cyan,#22d3ee),var(--amber,#fbbf24));"></div>',
          '<span style="position:absolute;left:56%;top:0;bottom:0;width:1px;background:var(--text,#e2e8f0);opacity:55%;"></span>',
          '<span style="position:absolute;left:92%;top:0;bottom:0;width:1px;background:var(--amber,#fbbf24);opacity:85%;"></span>',
          "</div>",
          '<div style="color:var(--text,#e2e8f0);margin-bottom:6px;">' + t.l1 + "</div>"
        ];
        if (lvl >= 2 && t.eq) {
          html.push('<div class="mono" style="background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:6px 8px;color:var(--emerald,#34d399);font-size:11px;margin-bottom:6px;overflow-x:auto;">' + t.eq + "</div>");
        }
        if (lvl >= 2 && liveTxt) {
          html.push('<div class="mono" style="background:#22d3ee14;border:1px solid #22d3ee4d;border-radius:8px;padding:6px 8px;color:var(--cyan,#22d3ee);font-size:11px;margin-bottom:6px;">Live: ' + liveTxt + "</div>");
        }
        if (lvl >= 3 && t.l3) {
          html.push('<div style="color:var(--muted,#94a3b8);font-size:11px;border-top:1px solid var(--border,#1d2c4a);padding-top:6px;">' + formatL3Html(t.l3) + "</div>");
          html.push(renderRelPillsHtml(st.activeKey));
        }
        html.push(
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px solid var(--border,#1d2c4a);">' +
          '<span class="mono" style="color:var(--muted,#94a3b8);font-size:10px;">' +
          (st.latched ? "Alt+\u2190/\u2192 step \u2022 Alt+D dock \u2022 Esc release" : "Drag \u2265135 px for L3 \u2022 Space/L lock") +
          "</span>" +
          '<button type="button" id="dqfSpringCornerBtn" class="dqf-corner-grip mono" aria-label="Drag right or click to expand L3 or fold L2">' + cornerLabel + "</button>" +
          "</div>"
        );
        card.innerHTML = html.join("");
        card.classList.remove("hidden");
        positionCardNearAnchor(widthPx);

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
          kBtn.onpointerdown = function (ev) {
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
            st.activePtrId = ev.pointerId !== undefined ? ev.pointerId : null;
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
        if (host.hasAttribute("title")) {
          var origTitle = host.getAttribute("title") || "";
          if (origTitle) {
            host.setAttribute("data-orig-title", origTitle);
            if (!host.hasAttribute("aria-label")) host.setAttribute("aria-label", origTitle);
          }
          host.removeAttribute("title");
        }

        var grip = document.createElement("span");
        grip.className = "dqf-pull-grip mono";
        grip.textContent = "\u2af6\u25b8";
        grip.setAttribute("role", "button");
        grip.setAttribute("tabindex", "0");
        grip.setAttribute("aria-label", topics[key].title + " — Hover L1, drag right L2/L3, or click to latch");
        host.appendChild(grip);
        host.__dqfGripEl = grip;

        function scheduleWhisper() {
          if (!st.hoverEnabled || st.pulling || !card.classList.contains("hidden")) return;
          hideWhisper();
          st.hoverTimer = setTimeout(function () {
            st.hoverTimer = 0;
            showWhisperFor(grip, key);
          }, 140);
        }

        grip.addEventListener("pointerenter", scheduleWhisper);
        grip.addEventListener("pointerleave", hideWhisper);
        host.addEventListener("mouseenter", scheduleWhisper);
        host.addEventListener("mouseleave", hideWhisper);

        grip.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          e.stopPropagation();
          hideWhisper();
          st.activeKey = key;
          st.anchorEl = host;
          st.gripEl = grip;
          st.pulling = true;
          st.activePtrId = e.pointerId !== undefined ? e.pointerId : null;
          st.latched = false;
          st.foldedL2 = false;
          st.startX = e.clientX;
          st.basePullPx = 24;
          st.pullPx = 24;
          st.velPx = 0;
          if (st.activePtrId !== null && typeof grip.setPointerCapture === "function") {
            try { grip.setPointerCapture(st.activePtrId); } catch (_) {}
          }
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

      function handleViewportSync() {
        if (!whisper.classList.contains("hidden")) hideWhisper();
        if (!card.classList.contains("hidden")) {
          positionCardNearAnchor(cardWidthForPull(st.pullPx));
        }
      }
      window.addEventListener("scroll", handleViewportSync, true);
      window.addEventListener("resize", handleViewportSync);

      window.addEventListener("pointermove", function (e) {
        if (!st.pulling) return;
        if (st.activePtrId !== null && e.pointerId !== undefined && e.pointerId !== st.activePtrId) return;
        var dx = Math.max(12, Math.trunc(e.clientX - st.startX) + st.basePullPx);
        st.pullPx = Math.min(260, dx);
        if (st.pullPx >= 220) st.latched = true;
        renderCard();
      });

      function finishPointerPull(e) {
        if (!st.pulling) return;
        if (st.activePtrId !== null && e && e.pointerId !== undefined && e.pointerId !== st.activePtrId) return;
        var moved = e && e.clientX !== undefined ? Math.abs(Math.trunc(e.clientX - st.startX)) : 99;
        if (st.gripEl && st.activePtrId !== null && typeof st.gripEl.releasePointerCapture === "function") {
          try { st.gripEl.releasePointerCapture(st.activePtrId); } catch (_) {}
        }
        st.pulling = false;
        st.activePtrId = null;
        if (moved < 6) {
          st.latched = true;
          st.foldedL2 = false;
          st.pullPx = 220;
          renderCard();
          return;
        }
        if (!st.latched) startRecoil();
      }

      window.addEventListener("pointerup", finishPointerPull);
      window.addEventListener("pointercancel", finishPointerPull);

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
        openTopic: function (key, optPullPx, optFoldL2) {
          if (!topics[key]) return;
          st.activeKey = key;
          st.anchorEl = document.querySelector('[data-doc="' + key + '"]');
          st.gripEl = resolveGripTarget(st.anchorEl);
          if (st.drawerOpen) {
            renderDrawer();
            return;
          }
          st.foldedL2 = Boolean(optFoldL2);
          st.pullPx = optPullPx !== undefined ? Math.max(16, Math.trunc(optPullPx)) : (st.foldedL2 ? 80 : 220);
          st.latched = !st.foldedL2 && st.pullPx >= 135;
          renderCard();
        },
        showWhisper: function (key) {
          if (!topics[key]) return;
          var h = document.querySelector('[data-doc="' + key + '"]');
          st.activeKey = key;
          st.anchorEl = h;
          st.gripEl = resolveGripTarget(h);
          showWhisperFor(st.gripEl || h, key);
        },
        getDiagnostics: function () {
          var gTarget = resolveGripTarget(st.gripEl || st.anchorEl);
          var gR = (gTarget && gTarget.isConnected && gTarget.getBoundingClientRect) ? gTarget.getBoundingClientRect() : null;
          var cVis = !card.classList.contains("hidden");
          var cR = (cVis && card.getBoundingClientRect) ? card.getBoundingClientRect() : null;
          return {
            activeKey: st.activeKey,
            level: levelForPull(st.pullPx),
            pullPx: st.pullPx,
            latched: st.latched,
            foldedL2: st.foldedL2,
            drawerOpen: st.drawerOpen,
            cardVisible: cVis,
            whisperVisible: !whisper.classList.contains("hidden"),
            nativeTitleLeaks: document.querySelectorAll("[data-doc][title], .dqf-pull-grip[title]").length,
            gripRect: gR ? [Math.trunc(gR.left), Math.trunc(gR.top), Math.trunc(gR.width), Math.trunc(gR.height)] : null,
            cardRect: cR ? [Math.trunc(cR.left), Math.trunc(cR.top), Math.trunc(cR.width), Math.trunc(cR.height)] : null
          };
        },
        openDrawer: openDockedDrawer,
        toggleDrawer: toggleDockedDrawer,
        isDrawerOpen: function () { return st.drawerOpen; },
        refreshGrips: refreshGrips,
        close: function () {
          hideWhisper();
          if (st.rafId) {
            cancelAnimationFrame(st.rafId);
            st.rafId = 0;
          }
          st.latched = false;
          st.foldedL2 = false;
          st.pulling = false;
          st.pullPx = 0;
          st.velPx = 0;
          card.classList.add("hidden");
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

    // ---- 7. Reusable Chiral16 Testing-Feedback Seal Brick (dqf.feedback_seal) & UI Helper ----
    function crc16ChiralUi(bytes) {
      var crc = 65535;
      for (var i = 0; i < bytes.length; i++) {
        crc ^= ((bytes[i] & 255) << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
        }
      }
      return (crc ^ 32897) & 65535;
    }

    var FBK1_BASE = 327680;
    var FBK1_LIMIT = 344064;

    function encodeFbk14(specIn) {
      if (typeof specIn === "number") {
        var cNum = Math.trunc(specIn);
        if (cNum < FBK1_BASE || cNum >= FBK1_LIMIT) {
          throw new RangeError("dqf.feedback_seal: out-of-keyway FBK1 code " + specIn + " (expected 327680..344063)");
        }
        return cNum;
      }
      var s = specIn || {};
      var arr = Array.isArray(s.votes) ? s.votes : [s.v0 || 0, s.v1 || 0, s.v2 || 0, s.v3 || 0, s.v4 || 0, s.v5 || 0];
      var word14 = 0;
      for (var i = 0; i < 6 && i < arr.length; i++) {
        var v = Math.trunc(arr[i] || 0);
        var c2 = (s["v" + i] !== undefined && !Array.isArray(s.votes))
          ? (Math.trunc(s["v" + i]) & 3)
          : (v > 0 ? 1 : (v < 0 ? 2 : 0));
        if (c2 === 3) c2 = 0;
        word14 |= (c2 << (i * 2));
      }
      if (s.hasNotes) word14 |= (1 << 12);
      if (s.hasFeature) word14 |= (1 << 13);
      return FBK1_BASE + (word14 & 16383);
    }

    function decodeFbk14(codeIn) {
      var w = Math.trunc(codeIn === undefined ? -1 : codeIn);
      if (typeof codeIn !== "number" || !Number.isFinite(codeIn) || w < FBK1_BASE || w >= FBK1_LIMIT) {
        throw new RangeError("dqf.feedback_seal: out-of-keyway FBK1 code " + codeIn + " (expected 327680..344063)");
      }
      var word14 = (w - FBK1_BASE) & 16383;
      var votes = [];
      var c2s = [];
      for (var s = 0; s < 6; s++) {
        var c2 = (word14 >>> (s * 2)) & 3;
        c2s.push(c2 === 3 ? 0 : c2);
        votes.push(c2 === 1 ? 1 : (c2 === 2 ? -1 : 0));
      }
      return {
        code: w,
        votes: votes,
        v0: c2s[0], v1: c2s[1], v2: c2s[2], v3: c2s[3], v4: c2s[4], v5: c2s[5],
        hasNotes: Boolean(word14 & (1 << 12)),
        hasFeature: Boolean(word14 & (1 << 13)),
        healedBit: -1
      };
    }

    function packFbkPatchHex(codeOrSpec) {
      var code = typeof codeOrSpec === "number" ? encodeFbk14(codeOrSpec) : encodeFbk14(codeOrSpec || {});
      decodeFbk14(code);
      var word16 = (code - FBK1_BASE) & 16383;
      var pay = new Uint8Array(2);
      pay[0] = (word16 >>> 8) & 255;
      pay[1] = word16 & 255;
      var tag = crc16ChiralUi(pay);
      var full = new Uint8Array(4);
      full[0] = pay[0];
      full[1] = pay[1];
      full[2] = (tag >>> 8) & 255;
      full[3] = tag & 255;
      var out = "FBK1";
      for (var k = 0; k < 4; k++) out += (full[k] & 255).toString(16).toUpperCase().padStart(2, "0");
      return out;
    }

    function encodeFeedbackSeal(spec) {
      return packFbkPatchHex(spec);
    }

    function unpackAndHealFbkPatchHex(codeStr) {
      var clean = String(codeStr || "").trim().replace(/^FBK1/i, "").replace(/[^0-9A-Fa-f]/g, "");
      if (clean.length !== 8) throw new Error("dqf.feedback_seal: expected 8 hex digits after FBK1.");
      var buf = new Uint8Array(4);
      for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      function check(b) {
        var wChk = ((b[0] << 8) | b[1]) & 65535;
        if (wChk >= 16384) return false;
        return crc16ChiralUi(b.subarray(0, 2)) === (((b[2] << 8) | b[3]) & 65535);
      }
      var healedBit = -1;
      if (!check(buf)) {
        for (var bit = 0; bit < 32; bit++) {
          buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
          if (check(buf)) { healedBit = bit; break; }
          buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
        }
        if (healedBit < 0) throw new Error("dqf.feedback_seal: unrecoverable >1-bit Chiral16 fault.");
      }
      var word14 = ((buf[0] << 8) | buf[1]) & 16383;
      var code = FBK1_BASE + word14;
      var dec = decodeFbk14(code);
      dec.healedBit = healedBit;
      var hex = packFbkPatchHex(code);
      return {
        ok: true,
        valid: 1,
        healed: healedBit >= 0,
        healedBit: healedBit,
        flippedBit: healedBit,
        code: code,
        spec: dec,
        decoded: dec,
        hex: hex
      };
    }

    function decodeFeedbackSeal(codeOrStr) {
      if (typeof codeOrStr === "number") {
        return decodeFbk14(codeOrStr);
      }
      return unpackAndHealFbkPatchHex(codeOrStr).spec;
    }

    function verifyFeedbackSeal() {
      var sample = { votes: [1, 0, -1, 1, -1, 0], hasNotes: true, hasFeature: true };
      var hex = encodeFeedbackSeal(sample);
      var raw = new Uint8Array(4);
      for (var i = 0; i < 4; i++) raw[i] = parseInt(hex.slice(4 + i * 2, 6 + i * 2), 16);
      for (var bit = 0; bit < 32; bit++) {
        var mut = new Uint8Array(raw);
        mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
        var s = "FBK1";
        for (var k = 0; k < 4; k++) s += mut[k].toString(16).toUpperCase().padStart(2, "0");
        var dec = decodeFeedbackSeal(s);
        if (dec.healedBit !== bit || dec.votes[0] !== 1 || dec.votes[2] !== -1 || !dec.hasNotes || !dec.hasFeature) {
          return false;
        }
      }
      return true;
    }

    var KEYS_FEEDBACK_STRIP = ["appSlug", "containerEl", "emailTo", "onCopy", "onUpdate", "sections", "storageKey", "title"];
    function mountFeedbackStrip(opts) {
      assertKnownKeys("mountFeedbackStrip", opts, KEYS_FEEDBACK_STRIP);
      var cfg = opts || {};
      var secs = Array.isArray(cfg.sections) && cfg.sections.length > 0
        ? cfg.sections.slice(0, 6)
        : [{ id: "sec_0", label: "Primary View" }];
      var appSlug = String(cfg.appSlug || "DQF-APP").toUpperCase();
      var storageKey = cfg.storageKey !== undefined ? String(cfg.storageKey) : "";
      var emailTo = String(cfg.emailTo || "bryadams706@gmail.com");
      var stF = { votes: [0, 0, 0, 0, 0, 0], feature: "" };

      if (storageKey) {
        var savedF = uiReadStore(storageKey, null);
        var pS = typeof savedF === "string" ? (function () { try { return JSON.parse(savedF); } catch (_) { return null; } })() : savedF;
        if (pS && Array.isArray(pS.votes)) stF.votes = pS.votes.slice(0, 6);
        if (pS && typeof pS.feature === "string") stF.feature = pS.feature;
      }

      function persist() {
        if (storageKey) {
          uiWriteStore(storageKey, { votes: stF.votes.slice(0, 6), feature: stF.feature });
        }
      }

      function extractPinRefs() {
        var rawTxt = String(stF.feature || "");
        var seenPins = Object.create(null);
        var refs = [];
        var rePin = /#(\d{1,3})\b/g;
        var m;
        while ((m = rePin.exec(rawTxt)) !== null) {
          var pStr = m[1];
          if (seenPins[pStr]) continue;
          seenPins[pStr] = 1;
          var curVal = "";
          var ctrlId = "";
          var cmdLbl = "";
          if (typeof document !== "undefined" && document.querySelector) {
            var pEl = document.querySelector('[data-pin="' + pStr + '"]');
            if (pEl) {
              ctrlId = pEl.id || "";
              cmdLbl = pEl.getAttribute("data-cmd") || "";
              if (pEl.type === "checkbox") curVal = pEl.checked ? "1" : "0";
              else if (pEl.value !== undefined && pEl.value !== "") curVal = String(pEl.value).slice(0, 32);
              else curVal = String(pEl.textContent || "").trim().slice(0, 32);
            }
          }
          refs.push("#" + pStr + "(" + (ctrlId || cmdLbl || "pin") + (curVal ? ("=" + curVal) : "") + ")");
        }
        return refs;
      }

      function getSeal() {
        var pRefs = extractPinRefs();
        return encodeFeedbackSeal({ votes: stF.votes, hasNotes: pRefs.length > 0, hasFeature: Boolean(stF.feature.trim()) });
      }

      function formatSummary() {
        var keeps = [], tweaks = [];
        for (var i = 0; i < secs.length; i++) {
          if (stF.votes[i] === 1) keeps.push(secs[i].label);
          else if (stF.votes[i] === -1) tweaks.push(secs[i].label);
        }
        var curSkin = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-dqf-skin")) || "rosetta";
        var pRefs = extractPinRefs();
        var lines = [
          "[FBK-" + appSlug + "] " + (cfg.title || appSlug) + " (" + getSeal() + " | skin=" + curSkin + ")",
          "Keep (+): " + (keeps.length ? keeps.join("; ") : "None"),
          "Tweak (-): " + (tweaks.length ? tweaks.join("; ") : "None")
        ];
        if (pRefs.length > 0) lines.push("Pin Refs: " + pRefs.join(", "));
        lines.push("Feature / Idea: " + (stF.feature.trim() || "None"));
        return lines.join("\n");
      }

      var box = cfg.containerEl;
      function renderDom() {
        if (!box || typeof document === "undefined") return;
        var rows = [];
        for (var i = 0; i < secs.length; i++) {
          var v = stF.votes[i] || 0;
          rows.push(
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:4px 0;border-bottom:1px dashed var(--border,#1d2c4a);">' +
              '<span style="font-size:11px;color:var(--text,#e2e8f0);">' + secs[i].label + '</span>' +
              '<div style="display:inline-flex;gap:4px;">' +
                '<button type="button" class="badge mono ' + (v === 1 ? "b-em" : "b-cyan") + '" data-dqffbk-idx="' + i + '" data-dqffbk-dir="1">+ Keep</button>' +
                '<button type="button" class="badge mono ' + (v === -1 ? "b-amb" : "b-rose") + '" data-dqffbk-idx="' + i + '" data-dqffbk-dir="-1">- Tweak</button>' +
              '</div>' +
            '</div>'
          );
        }
        box.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">' +
            '<span class="mono" style="font-size:10px;font-weight:700;color:var(--emerald,#34d399);">' + (cfg.title || "SECTION FEEDBACK & FEATURE SEAL") + '</span>' +
            '<span class="badge mono b-vio" data-dqffbk-seal="1">' + getSeal() + '</span>' +
          '</div>' +
          rows.join("") +
          '<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">' +
            '<input type="text" data-dqffbk-inp="1" placeholder="Feature request or wish…" value="' + stF.feature.replace(/\x22/g, "&quot;") + '" style="flex:1;min-width:150px;font-size:11px;padding:5px 8px;" />' +
            '<button type="button" class="btn-sec mono" data-dqffbk-act="copy" style="padding:5px 9px;font-size:11px;">Copy</button>' +
            '<button type="button" class="btn-sec mono" data-dqffbk-act="share" style="padding:5px 9px;font-size:11px;color:var(--cyan,#22d3ee);">Share</button>' +
          '</div>';
      }

      if (box && typeof box.addEventListener === "function") {
        box.addEventListener("click", function (e) {
          var vBtn = e.target && e.target.closest ? e.target.closest("button[data-dqffbk-idx]") : null;
          if (vBtn) {
            var idx = parseInt(vBtn.getAttribute("data-dqffbk-idx"), 10);
            var dir = parseInt(vBtn.getAttribute("data-dqffbk-dir"), 10);
            stF.votes[idx] = (stF.votes[idx] === dir) ? 0 : dir;
            persist();
            renderDom();
            if (typeof cfg.onUpdate === "function") cfg.onUpdate({ seal: getSeal(), summary: formatSummary() });
            return;
          }
          var aBtn = e.target && e.target.closest ? e.target.closest("button[data-dqffbk-act]") : null;
          if (aBtn) {
            var act = aBtn.getAttribute("data-dqffbk-act");
            var txt = formatSummary();
            if (act === "copy") {
              if (typeof cfg.onCopy === "function") cfg.onCopy(txt);
              else uiCopyText(txt);
            } else if (act === "share") {
              if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
                navigator.share({ title: "[FBK-" + appSlug + "] Feedback", text: txt });
              } else if (typeof window !== "undefined") {
                window.location.href = "mailto:" + emailTo + "?subject=" + encodeURIComponent("[FBK-" + appSlug + "] Feedback") + "&body=" + encodeURIComponent(txt);
              }
            }
            if (typeof cfg.onUpdate === "function") cfg.onUpdate({ action: act, seal: getSeal(), summary: txt });
          }
        });
        box.addEventListener("input", function (e) {
          if (e.target && e.target.getAttribute && e.target.getAttribute("data-dqffbk-inp") === "1") {
            stF.feature = e.target.value || "";
            persist();
            var sealEl = box.querySelector("[data-dqffbk-seal]");
            if (sealEl) sealEl.textContent = getSeal();
            if (typeof cfg.onUpdate === "function") cfg.onUpdate({ seal: getSeal(), summary: formatSummary() });
          }
        });
        renderDom();
      }

      return {
        setVote: function (idx, val) {
          if (idx >= 0 && idx < 6) stF.votes[idx] = val > 0 ? 1 : (val < 0 ? -1 : 0);
          persist();
          renderDom();
          return getSeal();
        },
        setFeature: function (txt) {
          stF.feature = String(txt || "");
          persist();
          renderDom();
          return getSeal();
        },
        tagPin: function (pinNum) {
          var tok = "#" + String(pinNum || "").replace(/^#/, "");
          if (stF.feature.indexOf(tok) < 0) {
            stF.feature = (stF.feature ? (stF.feature + " ") : "") + tok;
            persist();
            renderDom();
          }
          return getSeal();
        },
        getSeal: getSeal,
        formatSummary: formatSummary
      };
    }

    // ---- 7B. Live SISO Cartridge Wiring Topology Tracer & Alt+F Debug / Default-Proposal Inspector ----
    function classifyBrickLayer(portId) {
      var id = String(portId || "");
      if (id.indexOf("host.") === 0) return "host";
      if (id.indexOf("z2.") === 0 || id.indexOf("zint.") === 0 || id === "dqf.nafrho" || id === "dqf.l02_tape" || id === "dqf.prng_weyl" || id === "dqf.s20_damper") return "core";
      if (id.indexOf("wire.") === 0 || id === "dqf.wire_ecc" || id === "dqf.kinematic_lexicon" || id === "dqf.bare_prose" || id === "dqf.domain_skin") return "wire";
      if (id.indexOf("ui.") === 0 || id === "dqf.ui_q64_trig" || id === "dqf.feedback_seal") return "ui";
      return "feature";
    }

    var activeTopoVerifyGuard = 0;

    function inspectWiringTopology(optAppId, optRunVerify) {
      var runVerify = (optRunVerify !== false) && (activeTopoVerifyGuard === 0);
      var tStart = Date.now();
      var cat = (typeof DQF.catalog === "function") ? DQF.catalog() : { bricks: [], apps: [], data: [] };
      var graph = (typeof DQF.wiringGraph === "function") ? DQF.wiringGraph() : Object.create(null);
      var brickMetaById = Object.create(null);
      for (var i = 0; i < cat.bricks.length; i++) {
        brickMetaById[cat.bricks[i].id] = cat.bricks[i];
      }

      // Bottom-up topological sort so leaf bricks verify before composite dependents
      var topoOrder = [];
      var visitState = Object.create(null);
      function visitBrick(bid) {
        if (!brickMetaById[bid] || visitState[bid] === 2) return;
        if (visitState[bid] === 1) return;
        visitState[bid] = 1;
        var m = brickMetaById[bid];
        var reqs = Array.isArray(m.requires) ? m.requires : [];
        var opts = Array.isArray(m.optional) ? m.optional : [];
        for (var r = 0; r < reqs.length; r++) visitBrick(reqs[r]);
        for (var o = 0; o < opts.length; o++) {
          if (brickMetaById[opts[o]]) visitBrick(opts[o]);
        }
        visitState[bid] = 2;
        topoOrder.push(bid);
      }
      for (var b = 0; b < cat.bricks.length; b++) visitBrick(cat.bricks[b].id);

      var statusById = Object.create(null);
      var rootCauses = [];
      var passCount = 0;
      if (runVerify) activeTopoVerifyGuard++;
      try {
        for (var t = 0; t < topoOrder.length; t++) {
          var pid = topoOrder[t];
          var meta = brickMetaById[pid];
          var tB = Date.now();
          var ok = true;
          var errMsg = "";
          if (runVerify) {
            try {
              ok = Boolean(typeof DQF.verifyBrick === "function" && DQF.verifyBrick(pid));
            } catch (err) {
              ok = false;
              errMsg = err && err.message ? err.message : String(err);
            }
          }
          var dtB = Date.now() - tB;
          var upstreamFault = "";
          if (!ok) {
            var rq = Array.isArray(meta.requires) ? meta.requires : [];
            for (var u = 0; u < rq.length; u++) {
              var upSt = statusById[rq[u]];
              if (!upSt || !upSt.ok) {
                upstreamFault = (upSt && upSt.rootCause) ? upSt.rootCause : rq[u];
                break;
              }
            }
            if (!upstreamFault) rootCauses.push(pid);
          } else {
            passCount++;
          }
          statusById[pid] = {
            id: pid,
            kind: meta.kind || "codec",
            layer: classifyBrickLayer(pid),
            ok: ok,
            statusRole: ok ? "PASS" : (upstreamFault ? "DOWNSTREAM" : "ROOT_CAUSE"),
            rootCause: ok ? "" : (upstreamFault || pid),
            elapsedMs: dtB,
            error: errMsg,
            requires: Array.isArray(meta.requires) ? meta.requires.slice() : [],
            optional: Array.isArray(meta.optional) ? meta.optional.slice() : [],
            ops: Array.isArray(meta.ops) ? meta.ops.slice() : [],
            doc: meta.doc || { summary: "", in: "", out: "" }
          };
        }
      } finally {
        if (runVerify) activeTopoVerifyGuard--;
      }

      var activeAppObj = DQF.activeApp || null;
      var appId = String(optAppId || (activeAppObj && activeAppObj.id) || (cat.apps[0] && cat.apps[0].id) || "");
      var appTitle = (activeAppObj && activeAppObj.id === appId && activeAppObj.title)
        ? activeAppObj.title
        : appId;
      var appEdges = graph[appId] || { hard: [], opt: [] };
      var directSet = Object.create(null);
      var directPorts = [];
      var hardApp = Array.isArray(appEdges.hard) ? appEdges.hard : [];
      var optApp = Array.isArray(appEdges.opt) ? appEdges.opt : [];
      for (var d1 = 0; d1 < hardApp.length; d1++) {
        if (!directSet[hardApp[d1]] && statusById[hardApp[d1]]) {
          directSet[hardApp[d1]] = 1;
          directPorts.push(hardApp[d1]);
        }
      }
      for (var d2 = 0; d2 < optApp.length; d2++) {
        if (!directSet[optApp[d2]] && statusById[optApp[d2]]) {
          directSet[optApp[d2]] = 1;
          directPorts.push(optApp[d2]);
        }
      }

      var reachable = Object.create(null);
      function markReach(id) {
        if (!statusById[id] || reachable[id]) return;
        reachable[id] = 1;
        var stN = statusById[id];
        for (var k1 = 0; k1 < stN.requires.length; k1++) markReach(stN.requires[k1]);
        for (var k2 = 0; k2 < stN.optional.length; k2++) {
          if (statusById[stN.optional[k2]]) markReach(stN.optional[k2]);
        }
      }
      for (var dp = 0; dp < directPorts.length; dp++) markReach(directPorts[dp]);

      var nodes = [];
      for (var n = topoOrder.length - 1; n >= 0; n--) {
        var nid = topoOrder[n];
        var item = statusById[nid];
        item.isDirectAppPort = Boolean(directSet[nid]);
        item.isReachableFromApp = directPorts.length > 0 ? Boolean(reachable[nid]) : true;
        nodes.push(item);
      }

      // Build valid Mermaid flowchart + ASCII schematic for 1-click troubleshooting export
      var mLines = ["flowchart TD"];
      var safeNodeId = function (raw) { return "N_" + String(raw || "").replace(/[^A-Za-z0-9_]/g, "_"); };
      if (appId) {
        mLines.push("  " + safeNodeId(appId) + '["' + appId + ' (App Cartridge)"]');
        for (var mp = 0; mp < directPorts.length; mp++) {
          mLines.push("  " + safeNodeId(appId) + " --> " + safeNodeId(directPorts[mp]) + '["' + directPorts[mp] + '"]');
        }
      }
      for (var mn = 0; mn < nodes.length; mn++) {
        var nd = nodes[mn];
        if (!nd.isReachableFromApp) continue;
        if (!directSet[nd.id]) mLines.push("  " + safeNodeId(nd.id) + '["' + nd.id + '"]');
        for (var mr = 0; mr < nd.requires.length; mr++) {
          mLines.push("  " + safeNodeId(nd.id) + " --> " + safeNodeId(nd.requires[mr]));
        }
      }

      var aLines = [
        "[DQF LIVE SISO CARTRIDGE WIRING SCHEMATIC]",
        "App Cartridge : " + (appId || "(headless kernel)") + (appTitle && appTitle !== appId ? (" — " + appTitle) : ""),
        "SISO Health   : " + passCount + "/" + topoOrder.length + " PASS • Root-Cause Faults: " + (rootCauses.length ? rootCauses.join(", ") : "0 (CLEAN)"),
        "Direct Ports  : " + (directPorts.length ? directPorts.join(", ") : "(none bound via bindPort)")
      ];
      for (var an = 0; an < nodes.length; an++) {
        var and = nodes[an];
        if (!and.isReachableFromApp) continue;
        var tag = and.statusRole === "PASS" ? "PASS" : (and.statusRole === "ROOT_CAUSE" ? "ROOT-CAUSE!" : ("DOWNSTREAM<-" + and.rootCause));
        var rolePrefix = and.isDirectAppPort ? "  ├─ [DIRECT] " : "  │    └─ ";
        var depArrow = and.requires.length ? (" -> [" + and.requires.join(", ") + "]") : " -> [Base _ leaf]";
        aLines.push(rolePrefix + and.id + " (" + and.kind + ", " + tag + ", " + and.elapsedMs + "ms)" + depArrow);
      }

      var mountCheck = auditMount();
      var wTargetId = "";
      if (appId) {
        var descA = (typeof DQF.describe === "function") ? DQF.describe(appId) : null;
        if (descA && descA.doc && descA.doc.wiring) wTargetId = appId;
      }
      var sigAudit = (typeof DQF.auditSignalWiring === "function")
        ? DQF.auditSignalWiring(wTargetId, false)
        : { ok: true, entityCount: 0, busCount: 0, chainCount: 0, stateOwnerCount: 0, patchPortCount: 0, faultCount: 0, faults: [] };
      var sigWiring = null;
      if (wTargetId) {
        var dW = DQF.describe(wTargetId);
        sigWiring = (dW && dW.doc && dW.doc.wiring) ? dW.doc.wiring : null;
      } else if (typeof DQF.describe === "function" && DQF.describe("dqf.orbital_song")) {
        var dOrb = DQF.describe("dqf.orbital_song");
        sigWiring = (dOrb && dOrb.doc && dOrb.doc.wiring) ? dOrb.doc.wiring : null;
      }
      if (typeof DQF.formatWiringMapAscii === "function") {
        var mapTarget = wTargetId || (sigWiring ? "dqf.orbital_song" : "");
        var sigAscii = mapTarget ? DQF.formatWiringMapAscii(mapTarget) : "";
        if (sigAscii) {
          aLines.push("");
          aLines.push(sigAscii);
        }
      }
      return {
        appId: appId,
        appTitle: appTitle,
        allOk: (rootCauses.length === 0 && passCount === topoOrder.length && mountCheck.ok && sigAudit.ok),
        brickCount: topoOrder.length,
        passCount: passCount,
        directPortCount: directPorts.length,
        directPorts: directPorts,
        rootCauses: rootCauses,
        mountOk: mountCheck.ok,
        mountFaults: mountCheck.faults,
        signalWiring: sigWiring,
        signalAudit: sigAudit,
        elapsedMs: Date.now() - tStart,
        nodes: nodes,
        asciiSchematic: aLines.join("\n"),
        mermaidFlowchart: mLines.join("\n")
      };
    }

    // Live <30 ms SISO Cartridge Envelope & 24-Bit Integer PCM Seam Probe (Gate 3S / Alt+F Visual Probe, 0 floats, 0 emojis)
    function probeAllSeams(optAppId) {
      var t0 = Date.now();
      var cat = (typeof DQF.catalog === "function") ? DQF.catalog() : { bricks: [], apps: [] };
      var seams = [];
      var byPort = Object.create(null);
      var passCount = 0;
      var failCount = 0;

      function recordSeam(item) {
        seams.push(item);
        if (item.port) {
          if (!byPort[item.port]) byPort[item.port] = { ok: true, count: 0, failCount: 0, items: [] };
          byPort[item.port].count++;
          if (!item.ok) {
            byPort[item.port].ok = false;
            byPort[item.port].failCount++;
          }
          byPort[item.port].items.push(item);
        }
        if (item.ok) passCount++;
        else failCount++;
      }

      // 1. Universal XX1 Cartridge Envelope Contract across every doc.patch brick via frozen DQF.bindPort facades
      for (var i = 0; i < cat.bricks.length; i++) {
        var bm = cat.bricks[i];
        var pMeta = bm && bm.doc && bm.doc.patch;
        if (!pMeta || !pMeta.prefix || !Array.isArray(pMeta.fields)) continue;
        var pfx = String(pMeta.prefix);
        var port = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", bm.id, true) : null;
        if (!port || typeof port.encode !== "function" || typeof port.decode !== "function" || !port.ops) {
          recordSeam({
            seamId: "xx1." + pfx,
            kind: "xx1_envelope",
            prefix: pfx,
            port: bm.id,
            ok: false,
            code: 0,
            healedBit: -1,
            peak: 0,
            dcMeanAbs: 0,
            status: "FAULT: MISSING_FROZEN_PORT_OR_CODEC"
          });
          continue;
        }
        var sampleSpec = Object.create(null);
        for (var f = 0; f < pMeta.fields.length; f++) {
          var fk = pMeta.fields[f][0];
          var fb = pMeta.fields[f][1];
          sampleSpec[fk] = fb >= 2 ? 1 : 0;
        }
        var sOk = true;
        var sCode = 0;
        var sBit = -1;
        var sMsg = "PASS";
        try {
          sCode = port.encode(sampleSpec);
          if (!Number.isSafeInteger(sCode)) {
            sOk = false;
            sMsg = "FAULT: ENCODE_NON_INTEGER";
          } else {
            var decInt = port.decode(sCode);
            if (!decInt || decInt.code !== sCode) {
              sOk = false;
              sMsg = "FAULT: DECODE_INT_MISSING_CODE";
            } else if (typeof port.ops.packPatchHex === "function" && typeof port.ops.unpackAndHealPatchHex === "function") {
              var hexClean = port.ops.packPatchHex(sCode);
              var decHex = port.decode(hexClean);
              if (!decHex || decHex.code !== sCode || hexClean.slice(0, pfx.length) !== pfx) {
                sOk = false;
                sMsg = "FAULT: DECODE_HEX_PARITY";
              } else {
                var body8 = hexClean.slice(pfx.length);
                var b0 = parseInt(body8.slice(0, 2), 16) ^ 4; // flip MSB-first bit 5
                var bHex = (b0 & 255).toString(16).toUpperCase();
                if (bHex.length < 2) bHex = "0" + bHex;
                var mutHex = pfx + bHex + body8.slice(2);
                var heal = port.ops.unpackAndHealPatchHex(mutHex);
                sBit = (heal && typeof heal.healedBit === "number") ? Math.trunc(heal.healedBit) : -1;
                if (!heal || !heal.ok || !heal.valid || !heal.healed || sBit !== 5 || heal.code !== sCode) {
                  sOk = false;
                  sMsg = "FAULT: CHIRAL16_1BIT_HEAL";
                } else {
                  sMsg = "PASS: code=" + sCode + " healBit=" + sBit + " hex=" + hexClean;
                }
              }
            }
          }
        } catch (err) {
          sOk = false;
          sMsg = "FAULT: " + (err && err.message ? err.message : String(err));
        }
        recordSeam({
          seamId: "xx1." + pfx,
          kind: "xx1_envelope",
          prefix: pfx,
          port: bm.id,
          ok: sOk,
          code: Number.isSafeInteger(sCode) ? sCode : 0,
          healedBit: sBit,
          peak: 0,
          dcMeanAbs: 0,
          status: sMsg
        });
      }

      // 2. Live 24-Bit Integer DSP Signal-Chain Micro-Slab Probes (24 ms @ 48 kHz = 1152 frames)
      var corePort = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", "dqf.music_core", true) : null;
      var mPort = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", "dqf.music_lattice", true) : null;
      var tfPort = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", "dqf.tone_forge", true) : null;
      var fxPort = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", "dqf.fx_rack", true) : null;
      var distPort = typeof DQF.bindPort === "function" ? DQF.bindPort("dqf.ui_q64_trig", "dqf.distortion_cartridge", true) : null;

      function inspectPcm(pL, pR, sid, portId, requireZeroStart) {
        if (corePort && corePort.ops && typeof corePort.ops.probePcmSeamInt24 === "function") {
          var pr = corePort.ops.probePcmSeamInt24(pL, pR, sid);
          var zOk = requireZeroStart ? pr.zeroStartOk : true;
          recordSeam({
            seamId: sid,
            kind: "pcm_int24",
            prefix: "",
            port: portId,
            ok: Boolean(pr.ok && zOk),
            code: 0,
            healedBit: -1,
            peak: pr.peak,
            dcMeanAbs: pr.dcMeanAbs,
            status: (pr.ok && zOk) ? pr.status : (zOk ? pr.status : "FAULT: NON_ZERO_SAMPLE0_CLICK")
          });
        }
      }

      if (mPort && mPort.ops && typeof mPort.ops.renderVoicesInt24 === "function") {
        var dCode = (distPort && typeof distPort.encode === "function") ? distPort.encode({ topology: 2, driveIdx: 5, midFocus: 2, cabBody: 3, sustainComp: 2 }) : 7082;
        var gLead = mPort.ops.renderVoicesInt24([2200], 90, "dqf_dist", 7800, 0, { distCode: dCode, velQ10: 920 });
        inspectPcm(gLead.pcmL, gLead.pcmR, "dsp.driven_guitar_lead", "dqf.guitar_waveguide", true);
        inspectPcm(gLead.pcmL, gLead.pcmR, "dsp.cab_fir128", "dqf.distortion_cartridge", true);

        if (tfPort && tfPort.ops && typeof tfPort.ops.applyToneMatchStereoInt24 === "function") {
          var tfL = new Int32Array(gLead.pcmL);
          var tfR = new Int32Array(gLead.pcmR);
          var tfCode = tfPort.encode({ subThump: 2, bodyWood: 4, midBite: 5, fizzCut: 2, matchBlend: 3 });
          tfPort.ops.applyToneMatchStereoInt24(tfL, tfR, tfCode);
          inspectPcm(tfL, tfR, "dsp.tf1_tone_match128", "dqf.tone_forge", false);
        }

        var gClean = mPort.ops.renderVoicesInt24([1470, 2205, 2940], 90, "chorus", 7600, 0);
        inspectPcm(gClean.pcmL, gClean.pcmR, "dsp.clean_verse_bed", "dqf.music_lattice", true);

        if (fxPort && fxPort.ops && typeof fxPort.ops.limitMasterBusInt24 === "function") {
          var limL = new Int32Array(gLead.pcmL);
          var limR = new Int32Array(gLead.pcmR);
          fxPort.ops.limitMasterBusInt24(limL, limR, 7800, 2);
          inspectPcm(limL, limR, "dsp.lookahead_lim_256", "dqf.fx_rack", false);
        }
      }

      return {
        appId: String(optAppId || (DQF.activeApp && DQF.activeApp.id) || ""),
        ok: failCount === 0 && passCount > 0,
        totalSeams: seams.length,
        passCount: passCount,
        failCount: failCount,
        elapsedMs: Date.now() - t0,
        seams: seams,
        byPort: byPort
      };
    }

    function initDebugInspector(opts) {
      assertKnownKeys("initDebugInspector", opts, KEYS_INIT_DEBUG);
      var cfg = opts || {};
      if (typeof document === "undefined" || !document.body || typeof document.createElement !== "function") {
        return {
          open: function () {},
          close: function () {},
          toggle: function () {},
          captureBaseline: function () { return 0; },
          getDiffs: function () { return []; },
          buildRevisionPacket: function () { return inspectWiringTopology(cfg.appId).asciiSchematic; },
          inspectWiring: function () { return inspectWiringTopology(cfg.appId); },
          unbind: function () {}
        };
      }

      var shortcutKey = cfg.shortcutKey !== undefined ? String(cfg.shortcutKey || "").toLowerCase() : "f";
      var baselineMap = Object.create(null);
      var baselineOrder = [];
      var excludedDiffKeys = Object.create(null);
      var pinnedNotes = [];
      var verdict = 0; // +1 = Keep, -1 = Tweak, 0 = Unset
      var summaryNote = "";
      var activeTab = "tweaks";
      var expandedWireId = "";
      var isOpen = false;
      var pickArmed = false;
      var selectedTargetInfo = null;
      var drawerEl = null;
      var pickBannerEl = null;
      var hoverBoxEl = null;
      var lastWiringSnap = null;
      var lastSeamProbe = null;
      var selectedSeamPort = "";

      function resolveControlByKey(ctrlKey) {
        if (!ctrlKey || typeof document === "undefined") return null;
        if (baselineMap[ctrlKey] && baselineMap[ctrlKey].el && baselineMap[ctrlKey].el.isConnected !== false) {
          return baselineMap[ctrlKey].el;
        }
        try {
          return document.querySelector(ctrlKey);
        } catch (_) {
          return null;
        }
      }

      function hidePickHoverBox() {
        if (hoverBoxEl) hoverBoxEl.classList.add("hidden");
      }

      function updatePickHoverBox(focusEl) {
        if (!pickArmed || !focusEl || isIgnoredInternalControl(focusEl) || typeof focusEl.getBoundingClientRect !== "function") {
          hidePickHoverBox();
          return;
        }
        ensureFlashStyleInstalled();
        ensureAutoPins();
        var r = focusEl.getBoundingClientRect();
        var rw = Math.round(r.width || 0);
        var rh = Math.round(r.height || 0);
        if (rw <= 0 || rh <= 0) {
          hidePickHoverBox();
          return;
        }
        if (!hoverBoxEl && document.body) {
          hoverBoxEl = document.createElement("div");
          hoverBoxEl.className = "dqf-dbg-hover-box mono hidden";
          hoverBoxEl.setAttribute("aria-hidden", "true");
          document.body.appendChild(hoverBoxEl);
        }
        if (!hoverBoxEl) return;
        var vw = typeof window !== "undefined" && window.innerWidth ? Math.trunc(window.innerWidth) : 1280;
        var vh = typeof window !== "undefined" && window.innerHeight ? Math.trunc(window.innerHeight) : 800;
        var hx = Math.max(2, Math.min(vw - 16, Math.round(r.left) - 3));
        var hy = Math.max(22, Math.min(vh - 16, Math.round(r.top) - 3));
        var hw = Math.max(14, Math.min(vw - hx - 2, rw + 6));
        var hh = Math.max(14, Math.min(vh - hy - 2, rh + 6));
        var pinRaw = focusEl.getAttribute ? focusEl.getAttribute("data-pin") : "";
        var pTag = pinRaw ? ("#" + padPin2(pinRaw)) : "";
        var idTag = focusEl.id ? ("#" + focusEl.id) : (describeControlLabel(focusEl) || focusEl.tagName.toLowerCase());
        hoverBoxEl.style.left = hx + "px";
        hoverBoxEl.style.top = hy + "px";
        hoverBoxEl.style.width = hw + "px";
        hoverBoxEl.style.height = hh + "px";
        hoverBoxEl.innerHTML = '<span class="dqf-dbg-hover-tag">' + escUiHtml((pTag ? (pTag + " • ") : "") + idTag) + "</span>";
        hoverBoxEl.classList.remove("hidden");
      }

      function readControlValue(el) {
        if (!el || !el.tagName) return "";
        var tag = el.tagName.toLowerCase();
        if (tag === "input") {
          var tp = String(el.type || "text").toLowerCase();
          if (tp === "checkbox" || tp === "radio") return el.checked ? "true" : "false";
        }
        return String(el.value !== undefined ? el.value : "");
      }

      function describeControlKey(el, fallbackIdx) {
        if (el.id) return "#" + el.id;
        var pin = el.getAttribute && el.getAttribute("data-pin");
        if (pin) return "[data-pin=" + padPin2(pin) + "]";
        var nm = el.getAttribute && el.getAttribute("name");
        if (nm) return "[name=" + nm + "]";
        return "";
      }

      function describeControlLabel(el) {
        if (!el) return "";
        if (el.id && document.querySelector) {
          var lbl = document.querySelector('label[for="' + el.id + '"]');
          if (lbl && lbl.textContent) return String(lbl.textContent).replace(/\s+/g, " ").trim().slice(0, 48);
        }
        var cmd = el.getAttribute && (el.getAttribute("data-cmd") || el.getAttribute("aria-label") || el.getAttribute("title"));
        if (cmd) return String(cmd).replace(/\s+/g, " ").trim().slice(0, 48);
        var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
        return txt.slice(0, 42);
      }

      function isIgnoredInternalControl(el) {
        if (!el) return true;
        if (el.closest && (el.closest(".dqf-dbg-drawer") || el.closest(".dqf-cmdk-backdrop") || el.closest(".dqf-dbg-pick-banner"))) {
          return true;
        }
        if (el.tagName && el.tagName.toLowerCase() === "input") {
          var tp = String(el.type || "text").toLowerCase();
          if (tp === "file" || tp === "hidden" || tp === "button" || tp === "submit") return true;
        }
        return false;
      }

      function captureBaseline() {
        baselineMap = Object.create(null);
        baselineOrder = [];
        excludedDiffKeys = Object.create(null);
        if (!document.querySelectorAll) return 0;
        ensureAutoPins(document);
        var ctrls = document.querySelectorAll("select, input, textarea");
        for (var i = 0; i < ctrls.length; i++) {
          var el = ctrls[i];
          if (isIgnoredInternalControl(el)) continue;
          var key = describeControlKey(el, i);
          if (!key || baselineMap[key]) continue;
          var pinRaw = el.getAttribute ? el.getAttribute("data-pin") : "";
          baselineMap[key] = {
            key: key,
            pin: pinRaw ? padPin2(pinRaw) : "",
            label: describeControlLabel(el),
            bootVal: readControlValue(el),
            el: el
          };
          baselineOrder.push(key);
        }
        return baselineOrder.length;
      }

      function getDiffs() {
        if (!baselineOrder.length) captureBaseline();
        var diffs = [];
        for (var i = 0; i < baselineOrder.length; i++) {
          var k = baselineOrder[i];
          var rec = baselineMap[k];
          if (!rec || !rec.el || rec.el.isConnected === false) continue;
          var curVal = readControlValue(rec.el);
          if (curVal !== rec.bootVal) {
            diffs.push({
              key: rec.key,
              pin: rec.pin,
              label: rec.label,
              bootVal: rec.bootVal,
              curVal: curVal,
              proposeDefault: !excludedDiffKeys[rec.key]
            });
          }
        }
        return diffs;
      }

      function getActiveContextSummary() {
        var view = (document.body && document.body.getAttribute && document.body.getAttribute("data-dqf-view")) || "studio";
        var actTabBtn = document.querySelector ? document.querySelector("button.tab-btn.active, button.nav-tab.active") : null;
        var tabName = actTabBtn
          ? (actTabBtn.getAttribute("data-tab") || String(actTabBtn.textContent || "").trim())
          : "main";
        return view + " / " + tabName;
      }

      function computeCurrentSeal(diffs) {
        var propCnt = 0;
        for (var i = 0; i < diffs.length; i++) {
          if (diffs[i].proposeDefault) propCnt++;
        }
        return encodeFeedbackSeal({
          votes: [verdict, propCnt > 0 ? 1 : 0, pinnedNotes.length > 0 ? 1 : 0, 0, 0, 0],
          hasNotes: Boolean(pinnedNotes.length > 0 || propCnt > 0),
          hasFeature: Boolean(String(summaryNote || "").trim().length > 0)
        });
      }

      function buildRevisionPacket() {
        var diffs = getDiffs();
        var seal = computeCurrentSeal(diffs);
        var topo = lastWiringSnap || inspectWiringTopology(cfg.appId);
        lastWiringSnap = topo;
        var propList = [];
        for (var i = 0; i < diffs.length; i++) {
          if (diffs[i].proposeDefault) propList.push(diffs[i]);
        }
        var lines = [
          "[DQF REVISION & WIRING PACKET • " + seal + "]",
          "App      : " + (topo.appId || "standalone") + (topo.appTitle ? (" (" + topo.appTitle + ")") : ""),
          "View/Tab : " + getActiveContextSummary(),
          "Wiring   : " + topo.passCount + "/" + topo.brickCount + " SISO Bricks PASS • Root-Cause Faults: " + (topo.rootCauses.length ? topo.rootCauses.join(", ") : "0") + (topo.mountOk ? " • DOM Mount OK" : (" • Mount Faults: " + topo.mountFaults.join(","))),
          "Verdict  : " + (verdict > 0 ? "KEEP / SOLID (+1)" : (verdict < 0 ? "TWEAK REQUESTED (-1)" : "REVISION NOTES"))
        ];
        if (propList.length > 0) {
          lines.push("Proposed Default Settings (" + propList.length + "):");
          for (var p = 0; p < propList.length; p++) {
            var d = propList[p];
            var pinStr = d.pin ? (" [#" + d.pin + "]") : "";
            var lblStr = d.label ? (" (" + d.label + ")") : "";
            var bShort = d.bootVal.length > 64 ? (d.bootVal.slice(0, 61) + "...") : d.bootVal;
            var cShort = d.curVal.length > 64 ? (d.curVal.slice(0, 61) + "...") : d.curVal;
            lines.push("  - " + d.key + pinStr + lblStr + ': "' + bShort + '" -> "' + cShort + '"');
          }
        } else {
          lines.push("Proposed Default Settings: (0 control changes from boot datum)");
        }
        if (pinnedNotes.length > 0) {
          lines.push("Pinned Control Notes (" + pinnedNotes.length + "):");
          for (var n = 0; n < pinnedNotes.length; n++) {
            var pn = pinnedNotes[n];
            lines.push("  - " + pn.target + (pn.val ? (' [val="' + pn.val + '"]') : "") + ": " + pn.note);
          }
        }
        if (String(summaryNote || "").trim()) {
          lines.push("Summary / Feature Notes:");
          lines.push("  " + String(summaryNote).trim());
        }
        return lines.join("\n");
      }

      function copyViaHost(txt, toastMsg) {
        uiCopyText(txt);
        var statusSpan = drawerEl && drawerEl.querySelector ? drawerEl.querySelector("[data-dbg-role='status']") : null;
        if (statusSpan) statusSpan.textContent = toastMsg || "Copied!";
      }

      function cancelPickMode() {
        pickArmed = false;
        hidePickHoverBox();
        if (pickBannerEl) pickBannerEl.classList.add("hidden");
      }

      function startPickMode() {
        ensureDrawerDom();
        ensureAutoPins(document);
        pickArmed = true;
        if (drawerEl) drawerEl.classList.add("hidden");
        if (!pickBannerEl && document.body) {
          pickBannerEl = document.createElement("div");
          pickBannerEl.className = "dqf-dbg-pick-banner mono";
          pickBannerEl.innerHTML =
            "<span>[+] Hover to preview #pin • Tap any control to highlight &amp; annotate</span>" +
            '<button type="button" class="btn-sec mono" data-dbg-cancelpick="1" style="padding:2px 8px;font-size:10px;">Cancel [Esc]</button>';
          pickBannerEl.addEventListener("click", function (e) {
            var cBtn = e.target && e.target.closest ? e.target.closest("[data-dbg-cancelpick]") : null;
            if (cBtn) {
              e.stopPropagation();
              cancelPickMode();
              if (isOpen && drawerEl) drawerEl.classList.remove("hidden");
            }
          });
          document.body.appendChild(pickBannerEl);
        }
        if (pickBannerEl) pickBannerEl.classList.remove("hidden");
      }

      function ensureDrawerDom() {
        if (drawerEl || !document.body) return;
        drawerEl = document.createElement("aside");
        drawerEl.className = "dqf-dbg-drawer mono hidden";
        drawerEl.setAttribute("role", "dialog");
        drawerEl.setAttribute("aria-label", "DQF Debug, Default-Diff & Cartridge Wiring Inspector");
        drawerEl.innerHTML =
          '<div class="dqf-dbg-hdr">' +
            '<div>' +
              '<div style="font-size:12px;font-weight:700;color:var(--cyan);">[*] Debug, Tweaks &amp; SISO Wiring</div>' +
              '<div data-dbg-role="subtitle" style="font-size:10px;color:var(--muted);">Alt+F • Live Datum Diff &amp; Seam DAG</div>' +
            '</div>' +
            '<div style="display:flex;gap:5px;align-items:center;">' +
              '<span data-dbg-role="seal" class="badge b-vio">FBK100000000</span>' +
              '<button type="button" class="btn-sec mono" data-dbg-act="close" style="padding:3px 8px;font-size:10px;">Esc</button>' +
            '</div>' +
          '</div>' +
          '<div class="dqf-dbg-tabs">' +
            '<button type="button" class="dqf-dbg-tab active" data-dbg-tab="tweaks">1. Tweaks &amp; Defaults</button>' +
            '<button type="button" class="dqf-dbg-tab" data-dbg-tab="wiring">2. Cartridge Wiring</button>' +
          '</div>' +
          '<div class="dqf-dbg-body" data-dbg-role="body"></div>' +
          '<div class="dqf-dbg-ftr">' +
            '<span data-dbg-role="status" style="font-size:10px;color:var(--emerald);">Ready</span>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" class="btn-sec mono" data-dbg-act="copy-wiring" style="padding:4px 8px;font-size:10px;color:var(--cyan);">Copy Wiring</button>' +
              '<button type="button" class="btn-pri mono" data-dbg-act="copy-packet" style="padding:4px 10px;font-size:10px;">Copy Revision Packet</button>' +
            '</div>' +
          '</div>';

        // Delegated click/change/input listeners on drawerEl (also marks parent data-dqf-bound="1" for auditMount!)
        drawerEl.addEventListener("click", function (e) {
          var t = e.target;
          if (!t || !t.closest) return;
          var tabBtn = t.closest("button[data-dbg-tab]");
          if (tabBtn) {
            activeTab = tabBtn.getAttribute("data-dbg-tab") || "tweaks";
            if (activeTab === "wiring") lastWiringSnap = inspectWiringTopology(cfg.appId);
            renderDrawerBody();
            return;
          }
          var actBtn = t.closest("button[data-dbg-act]");
          if (!actBtn) return;
          var act = actBtn.getAttribute("data-dbg-act");
          if (act === "close") {
            closeInspector();
          } else if (act === "resnap") {
            var cnt = captureBaseline();
            renderDrawerBody();
            copyViaHost("", "Baseline re-snapped (" + cnt + " controls)");
          } else if (act === "pick") {
            startPickMode();
          } else if (act === "vote-up") {
            verdict = verdict === 1 ? 0 : 1;
            renderDrawerBody();
          } else if (act === "vote-down") {
            verdict = verdict === -1 ? 0 : -1;
            renderDrawerBody();
          } else if (act === "add-pin-note") {
            var noteInp = drawerEl.querySelector("[data-dbg-role='pin-note-inp']");
            var noteTxt = noteInp ? String(noteInp.value || "").trim() : "";
            if (selectedTargetInfo && noteTxt) {
              pinnedNotes.push({
                target: selectedTargetInfo.target,
                ctrlKey: selectedTargetInfo.ctrlKey || "",
                el: selectedTargetInfo.el || null,
                val: selectedTargetInfo.val,
                note: noteTxt
              });
              selectedTargetInfo = null;
              renderDrawerBody();
            }
          } else if (act === "flash-selected") {
            if (selectedTargetInfo) {
              var selEl = (selectedTargetInfo.el && selectedTargetInfo.el.isConnected !== false)
                ? selectedTargetInfo.el
                : resolveControlByKey(selectedTargetInfo.ctrlKey);
              if (selEl) flashControl(selEl);
            }
          } else if (act === "flash-diff") {
            e.preventDefault();
            e.stopPropagation();
            var dKey = actBtn.getAttribute("data-dbg-targetkey") || "";
            var dEl = resolveControlByKey(dKey);
            if (dEl) flashControl(dEl);
          } else if (act === "flash-note") {
            var fIdx = parseInt(actBtn.getAttribute("data-dbg-idx"), 10);
            if (!isNaN(fIdx) && fIdx >= 0 && fIdx < pinnedNotes.length) {
              var pnItem = pinnedNotes[fIdx];
              var nEl = (pnItem.el && pnItem.el.isConnected !== false) ? pnItem.el : resolveControlByKey(pnItem.ctrlKey);
              if (nEl) flashControl(nEl);
            }
          } else if (act === "rm-note") {
            var rIdx = parseInt(actBtn.getAttribute("data-dbg-idx"), 10);
            if (!isNaN(rIdx) && rIdx >= 0 && rIdx < pinnedNotes.length) {
              pinnedNotes.splice(rIdx, 1);
              renderDrawerBody();
            }
          } else if (act === "reverify-wiring") {
            lastWiringSnap = inspectWiringTopology(cfg.appId);
            renderDrawerBody();
            copyViaHost("", "Verified " + lastWiringSnap.passCount + "/" + lastWiringSnap.brickCount + " bricks (" + lastWiringSnap.elapsedMs + " ms)");
          } else if (act === "probe-seams") {
            lastSeamProbe = probeAllSeams(cfg.appId);
            renderDrawerBody();
            copyViaHost("", "Seam Probe: " + lastSeamProbe.passCount + "/" + lastSeamProbe.totalSeams + " PASS (" + lastSeamProbe.elapsedMs + " ms)");
          } else if (act === "select-seam-node") {
            var spId = actBtn.getAttribute("data-dbg-port") || "";
            selectedSeamPort = (selectedSeamPort === spId) ? "" : spId;
            expandedWireId = spId;
            renderDrawerBody();
          } else if (act === "toggle-wire-doc") {
            var wid = actBtn.getAttribute("data-dbg-wid") || "";
            expandedWireId = (expandedWireId === wid) ? "" : wid;
            renderDrawerBody();
          } else if (act === "copy-wiring") {
            var snapW = inspectWiringTopology(cfg.appId);
            lastWiringSnap = snapW;
            copyViaHost(snapW.asciiSchematic + "\n\n```mermaid\n" + snapW.mermaidFlowchart + "\n```", "Copied Wiring Schematic + Mermaid!");
          } else if (act === "copy-packet") {
            var pkt = buildRevisionPacket();
            copyViaHost(pkt, "Copied Sealed Revision Packet ✓");
          }
        });

        drawerEl.addEventListener("change", function (e) {
          var t = e.target;
          if (!t) return;
          var diffKey = t.getAttribute && t.getAttribute("data-dbg-diffkey");
          if (diffKey) {
            if (t.checked) delete excludedDiffKeys[diffKey];
            else excludedDiffKeys[diffKey] = 1;
            updateHeaderSeal();
          }
        });

        drawerEl.addEventListener("input", function (e) {
          var t = e.target;
          if (t && t.getAttribute && t.getAttribute("data-dbg-role") === "summary-inp") {
            summaryNote = t.value || "";
            updateHeaderSeal();
          }
        });

        document.body.appendChild(drawerEl);
      }

      function updateHeaderSeal() {
        if (!drawerEl || !drawerEl.querySelector) return;
        var diffs = getDiffs();
        var sealSpan = drawerEl.querySelector("[data-dbg-role='seal']");
        if (sealSpan) sealSpan.textContent = computeCurrentSeal(diffs);
      }

      function renderDrawerBody() {
        if (!drawerEl || !drawerEl.querySelector) return;
        var tabBtns = drawerEl.querySelectorAll("button[data-dbg-tab]");
        for (var tb = 0; tb < tabBtns.length; tb++) {
          tabBtns[tb].classList.toggle("active", tabBtns[tb].getAttribute("data-dbg-tab") === activeTab);
        }
        var bodyEl = drawerEl.querySelector("[data-dbg-role='body']");
        var subEl = drawerEl.querySelector("[data-dbg-role='subtitle']");
        if (!bodyEl) return;

        var diffs = getDiffs();
        updateHeaderSeal();
        var appName = (DQF.activeApp && DQF.activeApp.id) ? DQF.activeApp.id : "standalone";
        if (subEl) subEl.textContent = appName + " • " + getActiveContextSummary() + " • " + diffs.length + " changed";

        if (activeTab === "wiring") {
          var snap = lastWiringSnap || inspectWiringTopology(cfg.appId);
          lastWiringSnap = snap;
          var wHtml = [];
          var okCls = snap.allOk ? "b-em" : "b-rose";
          var sAud = snap.signalAudit || { ok: true, busCount: 0, chainCount: 0, stateOwnerCount: 0, patchPortCount: 0, faults: [] };
          var g3wCls = sAud.ok ? "b-em" : "b-rose";
          var prSnap = lastSeamProbe;
          var prBadge = prSnap
            ? ('<span class="badge ' + (prSnap.ok ? "b-em" : "b-rose") + '">Gate 3S Probe: ' + prSnap.passCount + "/" + prSnap.totalSeams + " PASS (" + prSnap.elapsedMs + " ms)</span>")
            : '<span class="badge b-cyan">Gate 3S Ready</span>';
          wHtml.push(
            '<div class="dqf-dbg-box" style="border-color:#22d3ee66;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
                '<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">' +
                  '<span class="badge ' + okCls + '">' + snap.passCount + "/" + snap.brickCount + " Bricks PASS (" + snap.elapsedMs + " ms)</span>" +
                  '<span class="badge ' + g3wCls + '">Gate 3W: ' + (sAud.ok ? "PASS" : ("FAIL (" + sAud.faults.length + ")")) + "</span>" +
                  prBadge +
                "</div>" +
                '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  '<button type="button" class="btn-pri mono" data-dbg-act="probe-seams" style="padding:3px 9px;font-size:10px;">\u25b6 Probe All Seams</button>' +
                  '<button type="button" class="btn-sec mono" data-dbg-act="reverify-wiring" style="padding:3px 8px;font-size:10px;color:var(--emerald);">Verify DAG</button>' +
                "</div>" +
              "</div>" +
              '<div style="font-size:10px;color:var(--text);line-height:145%;">' +
                '<div><strong style="color:var(--cyan);">App Root:</strong> ' + escUiHtml(snap.appId || "(kernel)") + " \u2192 <strong>" + snap.directPortCount + "</strong> direct Interface (|) ports</div>" +
                '<div><strong style="color:var(--amber);">Root-Cause Check:</strong> ' +
                  (snap.rootCauses.length ? ('<span style="color:var(--rose);">FAULT IN ' + escUiHtml(snap.rootCauses.join(", ")) + "</span>") : '<span style="color:var(--emerald);">0 Faults • DOM Mount ' + (snap.mountOk ? "CLEAN" : "WARN") + "</span>") +
                "</div>" +
              "</div>" +
            "</div>"
          );

          if (prSnap && selectedSeamPort && prSnap.byPort[selectedSeamPort]) {
            var spRec = prSnap.byPort[selectedSeamPort];
            var spRows = [];
            for (var spi = 0; spi < spRec.items.length; spi++) {
              var sIt = spRec.items[spi];
              spRows.push(
                '<div style="font-size:9px;padding:3px 6px;border-radius:5px;background:var(--deep);border:1px solid ' + (sIt.ok ? "#34d39955" : "#fb718588") + ';">' +
                  '<strong style="color:' + (sIt.ok ? "var(--emerald)" : "var(--rose)") + ';">[' + escUiHtml(sIt.seamId) + "]</strong> " +
                  escUiHtml(sIt.status) +
                "</div>"
              );
            }
            wHtml.push(
              '<div class="dqf-dbg-box" style="border-color:#fbbf2466;">' +
                '<div style="font-size:10px;font-weight:700;color:var(--amber);">Live Seam Receipt: ' + escUiHtml(selectedSeamPort) + "</div>" +
                spRows.join("") +
              "</div>"
            );
          }

          if (snap.signalWiring) {
            var sw = snap.signalWiring;
            var sigHtml = [];
            sigHtml.push(
              '<div class="dqf-dbg-box dqf-dbg-signal-map" style="border-color:#34d39966;">' +
                '<div style="font-weight:700;font-size:11px;color:var(--emerald);">Visual SISO Patchbay, Bus &amp; Signal-Chain Schematic (doc.wiring)</div>'
            );
            if (sw.buses && sw.buses.length > 0) {
              sigHtml.push('<div style="font-size:9px;color:var(--cyan);font-weight:700;margin-top:4px;">LEFT-TO-RIGHT BUS LANES (' + sw.buses.length + ')</div>');
              for (var bi = 0; bi < sw.buses.length; bi++) {
                var bus = sw.buses[bi];
                var busNodesHtml = [];
                var bPorts = Array.isArray(bus.ports) ? bus.ports : [];
                for (var bpi = 0; bpi < bPorts.length; bpi++) {
                  var bpId = bPorts[bpi];
                  var bpPr = prSnap && prSnap.byPort[bpId];
                  var bpBorder = bpPr ? (bpPr.ok ? "#34d399" : "#fb7185") : "#22d3ee55";
                  var bpColor = bpPr ? (bpPr.ok ? "var(--emerald)" : "var(--rose)") : "var(--cyan)";
                  busNodesHtml.push(
                    '<button type="button" class="btn-sec mono" data-dbg-act="select-seam-node" data-dbg-port="' + escUiHtml(bpId) + '" style="padding:1px 6px;font-size:9px;border-color:' + bpBorder + ";color:" + bpColor + ';">' +
                      escUiHtml(bpId.replace(/^dqf\./, "")) +
                    "</button>"
                  );
                }
                sigHtml.push(
                  '<div style="font-size:9px;padding:4px 6px;background:var(--deep);border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:3px;">' +
                    '<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">' +
                      '<span class="badge b-amb" style="font-size:9px;padding:1px 5px;">Ch ' + bus.ch + "</span>" +
                      '<strong style="color:var(--strong);">' + escUiHtml(bus.label) + "</strong>" +
                      '<span style="color:var(--emerald);">\u2190</span>' +
                      busNodesHtml.join('<span style="color:var(--muted);">\u2192</span>') +
                    "</div>" +
                    (bus.role ? ('<div style="color:var(--muted);">' + escUiHtml(bus.role) + "</div>") : "") +
                  "</div>"
                );
              }
            }
            if (sw.chains && sw.chains.length > 0) {
              sigHtml.push('<div style="font-size:9px;color:var(--amber);font-weight:700;margin-top:4px;">ORDERED DSP &amp; CODEC STAGE BLOCKS (' + sw.chains.length + ')</div>');
              for (var ci = 0; ci < sw.chains.length; ci++) {
                var ch = sw.chains[ci];
                var stChips = [];
                for (var si = 0; si < ch.stages.length; si++) {
                  var stg = ch.stages[si];
                  var stPr = prSnap && prSnap.byPort[stg.port];
                  var stBdr = stPr ? (stPr.ok ? "#34d399" : "#fb7185") : "var(--border)";
                  var tagBits = [stg.role];
                  if (stg.exclusive) tagBits.push("1x");
                  if (stg.attenuated) tagBits.push("atten");
                  stChips.push(
                    '<button type="button" class="btn-sec mono" data-dbg-act="select-seam-node" data-dbg-port="' + escUiHtml(stg.port) + '" style="padding:2px 6px;font-size:9px;border-color:' + stBdr + ';">' +
                      '<strong style="color:var(--strong);">' + escUiHtml(stg.id) + '</strong> <span style="color:var(--muted);">[' + escUiHtml(tagBits.join(":")) + "]</span>" +
                    "</button>"
                  );
                }
                sigHtml.push(
                  '<div style="font-size:9px;padding:4px 6px;background:var(--deep);border:1px solid var(--border);border-radius:6px;line-height:145%;">' +
                    '<div style="display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;margin-bottom:3px;">' +
                      '<strong style="color:var(--cyan);">' + escUiHtml(ch.label) + "</strong>" +
                      (ch.forbidRoles && ch.forbidRoles.length ? ('<span style="color:var(--rose);">forbid: ' + escUiHtml(ch.forbidRoles.join(",")) + "</span>") : "") +
                    "</div>" +
                    '<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">' + stChips.join('<span style="color:var(--emerald);">\u2192</span>') + "</div>" +
                  "</div>"
                );
              }
            }
            if (sw.stateOwners && sw.stateOwners.length > 0) {
              sigHtml.push('<div style="font-size:9px;color:var(--violet);font-weight:700;margin-top:4px;">STATE OWNERS &amp; SYNC SEAMS (' + sw.stateOwners.length + ')</div>');
              for (var oi = 0; oi < sw.stateOwners.length; oi++) {
                var own = sw.stateOwners[oi];
                var ownColor = own.owner === "worker" ? "var(--emerald)" : (own.owner === "host_edge" ? "var(--amber)" : "var(--cyan)");
                sigHtml.push(
                  '<div style="font-size:9px;padding:3px 5px;background:var(--deep);border:1px solid var(--border);border-radius:5px;">' +
                    '<span style="color:' + ownColor + ';font-weight:700;">[' + escUiHtml(own.owner.toUpperCase()) + "]</span> " +
                    '<strong style="color:var(--strong);">' + escUiHtml(own.key) + "</strong> \u2192 " +
                    '<span style="color:var(--muted);">' + escUiHtml(own.syncSeam) + "</span>" +
                  "</div>"
                );
              }
            }
            if (sw.patchPorts && sw.patchPorts.length > 0) {
              var pBadges = [];
              for (var pi = 0; pi < sw.patchPorts.length; pi++) {
                var ppObj = sw.patchPorts[pi];
                var ppPr = prSnap && prSnap.byPort[ppObj.port];
                var ppCls = ppPr ? (ppPr.ok ? "b-em" : "b-rose") : "b-cyan";
                pBadges.push(
                  '<button type="button" class="badge mono ' + ppCls + '" data-dbg-act="select-seam-node" data-dbg-port="' + escUiHtml(ppObj.port) + '" style="font-size:9px;padding:2px 6px;cursor:pointer;">' +
                    escUiHtml(ppObj.prefix) + (ppPr ? (ppPr.ok ? " [OK]" : " [ERR]") : "") +
                  "</button>"
                );
              }
              sigHtml.push(
                '<div style="font-size:9px;color:var(--cyan);font-weight:700;margin-top:4px;">CHIRAL16 PATCH WIRES (' + sw.patchPorts.length + ')</div>' +
                '<div style="display:flex;gap:4px;flex-wrap:wrap;">' + pBadges.join("") + "</div>"
              );
            }
            sigHtml.push("</div>");
            wHtml.push(sigHtml.join(""));
          }

          for (var n = 0; n < snap.nodes.length; n++) {
            var nd = snap.nodes[n];
            if (!nd.isReachableFromApp) continue;
            var cardCls = "dqf-dbg-wire-card" + (nd.statusRole === "ROOT_CAUSE" ? " is-root-fault" : (nd.statusRole === "DOWNSTREAM" ? " is-downstream" : ""));
            var stBadge = nd.statusRole === "PASS"
              ? '<span class="badge b-em" style="font-size:9px;padding:1px 6px;">PASS ✓</span>'
              : (nd.statusRole === "ROOT_CAUSE"
                ? '<span class="badge b-rose" style="font-size:9px;padding:1px 6px;">ROOT CAUSE ✗</span>'
                : '<span class="badge b-amb" style="font-size:9px;padding:1px 6px;">← ' + escUiHtml(nd.rootCause) + "</span>");
            var dirTag = nd.isDirectAppPort
              ? '<span style="color:var(--cyan);font-size:9px;">[App Port]</span> '
              : '<span style="color:var(--muted);font-size:9px;">[Sub-Brick]</span> ';
            var reqLine = nd.requires.length
              ? ("requires → " + nd.requires.join(", "))
              : "leaf brick on Base (_)";
            var isExp = (expandedWireId === nd.id);
            wHtml.push(
              '<div class="' + cardCls + '">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
                  '<button type="button" class="btn-sec mono" data-dbg-act="toggle-wire-doc" data-dbg-wid="' + escUiHtml(nd.id) + '" style="padding:2px 6px;font-size:10px;text-align:left;flex:1;">' +
                    dirTag + "<strong>" + escUiHtml(nd.id) + "</strong> <span style=\"color:var(--muted);\">(" + escUiHtml(nd.kind) + ")</span>" +
                  "</button>" +
                  stBadge +
                "</div>" +
                '<div style="font-size:9px;color:var(--muted);">' + escUiHtml(reqLine) + "</div>" +
                (isExp
                  ? ('<div style="margin-top:4px;padding-top:4px;border-top:1px solid var(--border);font-size:10px;color:var(--text);line-height:145%;">' +
                      "<div>" + escUiHtml(nd.doc.summary) + "</div>" +
                      '<div style="color:var(--cyan);">IN : ' + escUiHtml(nd.doc.in) + "</div>" +
                      '<div style="color:var(--emerald);">OUT: ' + escUiHtml(nd.doc.out) + "</div>" +
                      (nd.ops.length ? ('<div style="color:var(--amber);">OPS: ' + escUiHtml(nd.ops.join(", ")) + "</div>") : "") +
                      (nd.doc.guards && nd.doc.guards.length ? ('<div style="color:var(--violet);">GUARDS: ' + escUiHtml(nd.doc.guards.join(" • ")) + "</div>") : "") +
                    "</div>")
                  : "") +
              "</div>"
            );
          }
          bodyEl.innerHTML = wHtml.join("");
          return;
        }

        // Tab 1: Tweaks, Default-Setting Proposals & Pin Picker
        var html = [];
        html.push(
          '<div class="dqf-dbg-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<span style="font-weight:700;color:var(--amber);">1. Overall Verdict &amp; Control Picker</span>' +
              '<div style="display:flex;gap:4px;">' +
                '<button type="button" class="btn-sec mono" data-dbg-act="vote-up" style="padding:3px 8px;font-size:10px;' + (verdict === 1 ? "border-color:var(--emerald);color:var(--emerald);" : "") + '">+ Keep</button>' +
                '<button type="button" class="btn-sec mono" data-dbg-act="vote-down" style="padding:3px 8px;font-size:10px;' + (verdict === -1 ? "border-color:var(--rose);color:var(--rose);" : "") + '">- Tweak</button>' +
                '<button type="button" class="btn-sec mono" data-dbg-act="pick" style="padding:3px 8px;font-size:10px;color:var(--cyan);">[+] Tap Control</button>' +
              "</div>" +
            "</div>" +
            (selectedTargetInfo
              ? ('<div style="padding:6px;border-radius:7px;background:var(--deep);border:1px solid var(--cyan);display:flex;flex-direction:column;gap:5px;">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
                    '<div style="font-size:10px;color:var(--cyan);min-width:0;overflow:hidden;text-overflow:ellipsis;">Selected: <strong>' + escUiHtml(selectedTargetInfo.target) + "</strong>" +
                      (selectedTargetInfo.val ? (' (val="' + escUiHtml(selectedTargetInfo.val) + '")') : "") + "</div>" +
                    '<button type="button" class="btn-sec mono" data-dbg-act="flash-selected" style="padding:1px 7px;font-size:9px;color:var(--amber);border-color:#fbbf2466;">Flash</button>' +
                  "</div>" +
                  '<div style="display:flex;gap:5px;">' +
                    '<input type="text" data-dbg-role="pin-note-inp" class="mono" placeholder="Describe edit or default change..." style="font-size:11px;padding:4px 7px;flex:1;" />' +
                    '<button type="button" class="btn-pri mono" data-dbg-act="add-pin-note" style="padding:4px 9px;font-size:10px;">+ Add</button>' +
                  "</div>" +
                "</div>")
              : "") +
          "</div>"
        );

        html.push(
          '<div class="dqf-dbg-box" style="border-color:#fbbf2466;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
              '<span style="font-weight:700;color:var(--amber);">2. Changed From Default (' + diffs.length + ')</span>' +
              '<button type="button" class="btn-sec mono" data-dbg-act="resnap" style="padding:2px 7px;font-size:9px;">↺ Re-Snap Baseline</button>' +
            "</div>" +
            (diffs.length === 0
              ? '<div style="font-size:10px;color:var(--muted);">Adjust any dropdown, slider, or checkbox on the page — it appears here automatically so you can propose your dialed-in values as new defaults!</div>'
              : diffs.map(function (df) {
                  var pTag = df.pin ? (" [#" + escUiHtml(df.pin) + "]") : "";
                  var bVal = df.bootVal.length > 26 ? (df.bootVal.slice(0, 24) + "…") : df.bootVal;
                  var cVal = df.curVal.length > 26 ? (df.curVal.slice(0, 24) + "…") : df.curVal;
                  return (
                    '<div class="dqf-dbg-diff-row" style="display:flex;align-items:center;gap:6px;">' +
                      '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;cursor:pointer;">' +
                        '<input type="checkbox" data-dbg-diffkey="' + escUiHtml(df.key) + '"' + (df.proposeDefault ? " checked" : "") + " />" +
                        '<div style="flex:1;min-width:0;">' +
                          '<div style="color:var(--strong);font-weight:700;">' + escUiHtml(df.key) + pTag + ' <span style="color:var(--muted);font-weight:400;">' + escUiHtml(df.label) + "</span></div>" +
                          '<div><span style="color:var(--muted);">"' + escUiHtml(bVal) + '"</span> → <span style="color:var(--emerald);font-weight:700;">"' + escUiHtml(cVal) + '"</span></div>' +
                        "</div>" +
                      "</label>" +
                      '<button type="button" class="btn-sec mono" data-dbg-act="flash-diff" data-dbg-targetkey="' + escUiHtml(df.key) + '" style="padding:2px 6px;font-size:9px;color:var(--amber);border-color:#fbbf2466;">Flash</button>' +
                    "</div>"
                  );
                }).join("")) +
          "</div>"
        );

        if (pinnedNotes.length > 0) {
          html.push(
            '<div class="dqf-dbg-box" style="border-color:#22d3ee66;">' +
              '<span style="font-weight:700;color:var(--cyan);">3. Pinned Control Notes (' + pinnedNotes.length + ')</span>' +
              pinnedNotes.map(function (pn, idx) {
                return (
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;padding:4px 6px;border-radius:6px;background:var(--panel2);font-size:10px;">' +
                    '<div style="min-width:0;flex:1;"><strong style="color:var(--cyan);">' + escUiHtml(pn.target) + ":</strong> " + escUiHtml(pn.note) + "</div>" +
                    '<button type="button" class="btn-sec mono" data-dbg-act="flash-note" data-dbg-idx="' + idx + '" style="padding:1px 6px;font-size:9px;color:var(--amber);border-color:#fbbf2466;">Flash</button>' +
                    '<button type="button" class="btn-sec mono" data-dbg-act="rm-note" data-dbg-idx="' + idx + '" style="padding:1px 6px;font-size:9px;color:var(--rose);">×</button>' +
                  "</div>"
                );
              }).join("") +
            "</div>"
          );
        }

        html.push(
          '<div class="dqf-dbg-box">' +
            '<span style="font-weight:700;color:var(--emerald);">Overall Revision / Feature Request Notes</span>' +
            '<textarea data-dbg-role="summary-inp" rows="3" class="mono" placeholder="Optional notes, bug observations, or layout tweaks..." style="font-size:11px;padding:6px;">' + escUiHtml(summaryNote) + "</textarea>" +
          "</div>"
        );

        bodyEl.innerHTML = html.join("");
      }

      function openInspector(optTab) {
        if (!baselineOrder.length) captureBaseline();
        if (optTab === "wiring" || optTab === "tweaks") activeTab = optTab;
        if (activeTab === "wiring") lastWiringSnap = inspectWiringTopology(cfg.appId);
        ensureDrawerDom();
        if (!drawerEl) return;
        isOpen = true;
        drawerEl.classList.remove("hidden");
        renderDrawerBody();
      }

      function closeInspector() {
        cancelPickMode();
        isOpen = false;
        if (drawerEl) drawerEl.classList.add("hidden");
      }

      function toggleInspector() {
        if (isOpen) closeInspector();
        else openInspector();
      }

      // Auto-inject 1-tap "[*] Debug [Alt+F]" button into .cmd-popover .cmd-popover-grid for mobile & desktop
      // (Uses class/attribute querySelector rather than getElementById so AN-02 standalone HTMLs without .cmd-popover pass NO_MISSING_DOM_ID)
      var popWrap = document.querySelector ? document.querySelector("div.cmd-popover") : null;
      var popGrid = (popWrap && popWrap.querySelector) ? popWrap.querySelector(".cmd-popover-grid") : null;
      var injectedBtn = null;
      var onBtnClick = function () {
        if (popWrap && popWrap.classList) popWrap.classList.add("hidden");
        toggleInspector();
      };
      if (cfg.buttonEl && cfg.buttonEl.addEventListener) {
        cfg.buttonEl.addEventListener("click", onBtnClick);
      } else if (popGrid && !popGrid.querySelector("[data-dbg-open-btn='1']")) {
        injectedBtn = document.createElement("button");
        injectedBtn.type = "button";
        injectedBtn.id = "btnAutoDebugInspector";
        injectedBtn.setAttribute("data-dbg-open-btn", "1");
        injectedBtn.className = "btn-sec";
        injectedBtn.setAttribute("data-key", "Alt+F");
        injectedBtn.setAttribute("data-cmd", "Open Debug, Default-Diff & Cartridge Wiring Inspector");
        injectedBtn.style.color = "var(--amber)";
        injectedBtn.textContent = "[*] Debug [Alt+F]";
        injectedBtn.addEventListener("click", onBtnClick);
        popGrid.appendChild(injectedBtn);
      }

      var onDocChange = function (e) {
        if (!isOpen || activeTab !== "tweaks") return;
        if (e && e.target && isIgnoredInternalControl(e.target)) return;
        renderDrawerBody();
      };
      var onDocPointerMove = function (e) {
        if (!pickArmed) return;
        var t = e.target;
        if (t && t.closest && t.closest(".dqf-dbg-pick-banner")) {
          hidePickHoverBox();
          return;
        }
        var focusEl = (t && t.closest && t.closest("button, select, input, textarea, [data-pin]")) || null;
        updatePickHoverBox(focusEl);
      };
      var onDocPickCapture = function (e) {
        if (!pickArmed) return;
        var t = e.target;
        if (t && t.closest && t.closest(".dqf-dbg-pick-banner")) return;
        e.preventDefault();
        e.stopPropagation();
        ensureAutoPins(document);
        var focusEl = (t && t.closest && t.closest("button, select, input, textarea, [data-pin], [id]")) || t;
        var key = focusEl ? (describeControlKey(focusEl, 0) || focusEl.tagName.toLowerCase()) : "page";
        var pin = (focusEl && focusEl.getAttribute && focusEl.getAttribute("data-pin")) ? (" [#" + padPin2(focusEl.getAttribute("data-pin")) + "]") : "";
        var lbl = describeControlLabel(focusEl);
        var val = (focusEl && (focusEl.tagName === "SELECT" || focusEl.tagName === "INPUT" || focusEl.tagName === "TEXTAREA"))
          ? readControlValue(focusEl)
          : "";
        selectedTargetInfo = {
          target: key + pin + (lbl ? (" (" + lbl + ")") : ""),
          ctrlKey: (focusEl && (focusEl.id || (focusEl.getAttribute && focusEl.getAttribute("data-pin")))) ? describeControlKey(focusEl, 0) : "",
          el: focusEl || null,
          val: val.slice(0, 48)
        };
        cancelPickMode();
        if (focusEl) flashControl(focusEl, { scroll: false });
        isOpen = true;
        activeTab = "tweaks";
        if (drawerEl) {
          drawerEl.classList.remove("hidden");
          renderDrawerBody();
          var inp = drawerEl.querySelector("[data-dbg-role='pin-note-inp']");
          if (inp && inp.focus) inp.focus();
        }
      };
      var onWinKey = function (e) {
        if (cfg.enableShortcuts !== false && shortcutKey && e.altKey && !e.ctrlKey && !e.metaKey && String(e.key || "").toLowerCase() === shortcutKey) {
          e.preventDefault();
          toggleInspector();
          return;
        }
        if (e.key === "Escape") {
          if (pickArmed) {
            e.preventDefault();
            cancelPickMode();
            if (isOpen && drawerEl) drawerEl.classList.remove("hidden");
          } else if (isOpen) {
            closeInspector();
          }
        }
      };

      if (document.addEventListener) {
        document.addEventListener("change", onDocChange);
        document.addEventListener("pointermove", onDocPointerMove, true);
        document.addEventListener("click", onDocPickCapture, true);
      }
      if (typeof window !== "undefined" && window.addEventListener) {
        window.addEventListener("keydown", onWinKey);
      }

      // Defer baseline snapshot by 1 micro-tick so any boot control mutations after initShortcuts settle cleanly
      if (typeof setTimeout === "function") {
        setTimeout(function () {
          if (!isOpen && !baselineOrder.length) captureBaseline();
        }, 0);
      }
      if (typeof location !== "undefined" && location && (String(location.search || "").indexOf("debug=1") >= 0 || String(location.hash || "").indexOf("debug") >= 0 || cfg.initialOpen)) {
        openInspector("tweaks");
      }

      return {
        open: openInspector,
        close: closeInspector,
        toggle: toggleInspector,
        captureBaseline: captureBaseline,
        getDiffs: getDiffs,
        buildRevisionPacket: buildRevisionPacket,
        inspectWiring: function () { return inspectWiringTopology(cfg.appId); },
        unbind: function () {
          cancelPickMode();
          if (cfg.buttonEl && cfg.buttonEl.removeEventListener) cfg.buttonEl.removeEventListener("click", onBtnClick);
          if (injectedBtn && injectedBtn.parentNode) injectedBtn.parentNode.removeChild(injectedBtn);
          if (document.removeEventListener) {
            document.removeEventListener("change", onDocChange);
            document.removeEventListener("pointermove", onDocPointerMove, true);
            document.removeEventListener("click", onDocPickCapture, true);
          }
          if (typeof window !== "undefined" && window.removeEventListener) {
            window.removeEventListener("keydown", onWinKey);
          }
          if (drawerEl && drawerEl.parentNode) drawerEl.parentNode.removeChild(drawerEl);
          if (pickBannerEl && pickBannerEl.parentNode) pickBannerEl.parentNode.removeChild(pickBannerEl);
          if (hoverBoxEl && hoverBoxEl.parentNode) hoverBoxEl.parentNode.removeChild(hoverBoxEl);
          var flBox = document.querySelector ? document.querySelector("div.dqf-dbg-flash-box") : null;
          if (flBox && flBox.parentNode) flBox.parentNode.removeChild(flBox);
          var flStyle = document.querySelector ? document.querySelector("style[data-dqf-flash-style='1']") : null;
          if (flStyle && flStyle.parentNode) flStyle.parentNode.removeChild(flStyle);
        }
      };
    }

    DQF.defineBrick({
      id: "dqf.feedback_seal",
      requires: [],
      doc: {
        summary: "Keyed 14-bit (327680..344063) 32-bit Chiral16-sealed 6-section thumbs Keep/Tweak & feature-request testing feedback codec.",
        in: "{ votes: number[6] (-1|0|1), hasNotes: boolean, hasFeature: boolean }",
        out: "Keyed FBK1 integer code (327680..344063) & 'FBK1' + 8-hex-char self-healing feedback packet (32/32 1-bit repair)",
        patch: {
          prefix: "FBK1",
          base: 327680,
          span: 16384,
          fields: [
            ["v0", 2], ["v1", 2], ["v2", 2], ["v3", 2], ["v4", 2], ["v5", 2],
            ["hasNotes", 1], ["hasFeature", 1]
          ]
        },
        guards: ["Repair all 32/32 single-bit flips in FBK1 hex packets and reject out-of-keyway integer codes outside 327680..344063."]
      },
      uiSpec: {
        socketKind: "telemetry_seal",
        controls: [
          { key: "v0", label: "Section 1 Vote", bits: 2, min: 0, max: 2, def: 0, options: ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"] },
          { key: "v1", label: "Section 2 Vote", bits: 2, min: 0, max: 2, def: 0, options: ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"] },
          { key: "v2", label: "Section 3 Vote", bits: 2, min: 0, max: 2, def: 0, options: ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"] },
          { key: "hasNotes", label: "Has Notes Flag", bits: 1, min: 0, max: 1, def: 0 },
          { key: "hasFeature", label: "Has Feature Req", bits: 1, min: 0, max: 1, def: 0 }
        ]
      },
      datum: function () { return { votes: [0, 0, 0, 0, 0, 0], hasNotes: false, hasFeature: false }; },
      create: function () {
        return {
          encode: encodeFbk14,
          decode: decodeFeedbackSeal,
          ops: {
            encodeFbk14: encodeFbk14,
            decodeFbk14: decodeFbk14,
            packPatchHex: packFbkPatchHex,
            unpackAndHealPatchHex: unpackAndHealFbkPatchHex,
            encodeFeedbackSeal: encodeFeedbackSeal,
            decodeFeedbackSeal: decodeFeedbackSeal
          },
          verify: verifyFeedbackSeal
        };
      }
    }, install_ui_studio);

    // Register a deterministic SISO verification brick for UI Q64 trig, spring physics & RFC-4180 CSV/TSV
    var uiMathBrick = {
      id: "dqf.ui_q64_trig",
      doc: {
        summary: "256-step discrete quarter-wave integer sine/cosine rotor (HELIX_SIN_Q64), 3D projector & over-center spring stepper.",
        in: "0..255 discrete angle tick",
        out: "90 deg stepped discrete angle ((ang +/- 64) & 255) & scale-1024 integer projection",
        guards: [
          "Pass optRunVerify=false inside inspectWiringTopology self-checks to prevent recursive verify() re-entrancy (CLASS-07).",
          "Query optional shell popovers via class/attribute selectors rather than literal getElementById so AN-01..03 pass NO_MISSING_DOM_ID (CLASS-08).",
          "Keep shared src/*.js 100% free of Extended_Pictographic emojis so single-discipline AN-01..03 Application Notes stay emoji-free (CLASS-09)."
        ]
      },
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
        if (tsv !== "Id\tNote\nR_A\tline1 line2 line3") return false;

        // Verify headless shared UI controllers (theme, orbit viewport, preload gauge, ECC strip)
        var th = initTheme({ storageKey: "", defaultTheme: "obsidian", enableShortcuts: false });
        if (th.getTheme() !== "obsidian" || th.toggle() !== "paper" || th.toggle() !== "obsidian") return false;

        var orb = createOrbitViewport({ initialYaw: 254, initialPitch: 54, maxPitch: 56, enableKeys: false });
        var ang = orb.stepAngles(6, 10, true);
        if (ang.yaw !== 4 || ang.pitch !== 56) return false;

        var pg = mountPreloadGauge({ ceilingBps: 4142 });
        var g1 = pg.update({ loadBps: 2426, streakTicks: 1, taps: [4, -8, 12, 16, 12, 8, 4, 0] });
        var g2 = pg.update({ loadBps: 5858, streakTicks: 3, taps: [16, 16, 16, 16, 16, 16, 16, 16] });
        if (g1.overCeiling || g1.tripped135 || !g2.overCeiling || !g2.tripped135 || g2.barHeights.length !== 8) return false;
        if (g1.dcPair && (!Number.isInteger(g1.dcPair[0]) || !Number.isInteger(g1.dcPair[1]))) return false;

        var r5Port = uiOptResolver ? uiOptResolver("wire.radix5_48") : null;
        if (r5Port && typeof r5Port.encode === "function") {
          var sampleR5 = r5Port.encode([17, 4]);
          var strip = mountEccStrip({ initialHex: sampleR5, enableKeys: false });
          var fl = strip.stepFault(1);
          if (!fl || fl.hex === sampleR5) return false;
          var hl = strip.heal();
          if (!hl || hl.alreadyValid || hl.hex !== sampleR5) return false;
        }

        // Verify v2 view controller & integer fuzzy command scorer
        var vw = initViews({ storageKey: "", defaultView: "focus", enableShortcuts: false });
        if (vw.getView() !== "focus" || vw.cycleView() !== "studio" || vw.cycleView() !== "bench" || vw.cycleView() !== "focus") return false;
        if (scoreFuzzyInt("elec", "Skin: Electrical") <= scoreFuzzyInt("elec", "Verify All Bricks")) return false;
        if (scoreFuzzyInt("#21", "#21 Source Text") < 500 || scoreFuzzyInt("zzz", "Source Text") !== 0) return false;
        if (padPin2("7") !== "07" || pinZoneFromNum(7) !== 0 || pinZoneFromNum(22) !== 1 || pinZoneFromNum(44) !== 2 || pinZoneFromNum(64) !== 3) return false;
        var caughtBadOpt = false;
        try { initTheme({ buttonId: "legacy_drift_test" }); } catch (_) { caughtBadOpt = true; }
        if (!caughtBadOpt) return false;
        var topo = inspectWiringTopology("", false);
        if (!topo || topo.brickCount < 1 || topo.rootCauses.length !== 0 || topo.mermaidFlowchart.indexOf("flowchart TD") !== 0 || !topo.signalAudit || !topo.signalAudit.ok) {
          return false;
        }
        var wsUndo = initWorkspaceUndo({ rootEl: null, enableShortcuts: false, maxHistory: 16 });
        var lensOpt = uiOptResolver ? uiOptResolver("ui.lens") : null;
        if (lensOpt) {
          wsUndo.dispatchField("selGenrePreset", "pumpkins_dream", "grunge_seattle");
          wsUndo.dispatchFlag("chkKickDuck", false, true);
          wsUndo.dispatchTab("drums", "songs");
          if (wsUndo.historyDepth() !== 3 || !wsUndo.canUndo() || wsUndo.canRedo()) return false;
          var u1 = wsUndo.undo();
          var u2 = wsUndo.undo();
          var u3 = wsUndo.undo();
          if (!u1 || u1.tab !== "songs" || !u2 || u2.flags.chkKickDuck !== true || !u3 || u3.fields.selGenrePreset !== "grunge_seattle") return false;
          if (wsUndo.canUndo() || wsUndo.redoDepth() !== 3) return false;
          var r1 = wsUndo.redo();
          if (!r1 || r1.fields.selGenrePreset !== "pumpkins_dream") return false;
        } else if (wsUndo.canUndo() || wsUndo.historyDepth() !== 0) {
          return false;
        }
        wsUndo.destroy();
        var pmHeadless = mountPageModules({
          rootEl: null,
          pgSpec: { archetype: 1, cockpitCapIdx: 1, shaperColsIdx: 1, drawerPolicy: 0 },
          cartridgeSlots: [
            { slotId: "headless_pg1", socketKind: "layout_shaper", defaultBrickId: "dqf.page_cartridge", basePin: 110 }
          ]
        });
        if (!pmHeadless || pmHeadless.slotCount() !== 1 || !pmHeadless.getSlot("headless_pg1") || !pmHeadless.audit().ok) {
          return false;
        }
        var caughtBadPmKey = false;
        try { mountPageModules({ unknownDriftKey: true }); } catch (_) { caughtBadPmKey = true; }
        if (!caughtBadPmKey) return false;
        pmHeadless.unmount();

        // Verify normalized string-option uiSpec slot (FBK1 always in-module; FS1/RS1/GW1 when music synth loaded)
        var fbkSlot = mountCartridgeSlot({
          slotId: "headless_fbk",
          socketKind: "telemetry_seal",
          defaultBrickId: "dqf.feedback_seal",
          basePin: 120
        });
        var fbkHex0 = fbkSlot.getPatchHex();
        if (fbkHex0.indexOf("FBK1") !== 0) return false;
        var fbkHex1 = fbkSlot.setField("v0", 2);
        if (fbkHex1 === fbkHex0 || fbkHex1.indexOf("FBK1") !== 0) return false;
        if (fbkSlot.undo() !== fbkHex0 || fbkSlot.redo() !== fbkHex1) return false;
        if (fbkSlot.resetDatum() !== fbkHex0) return false;
        if (!fbkSlot.loadPatchHex(fbkHex1) || fbkSlot.getPatchHex() !== fbkHex1) return false;
        fbkSlot.unmount();

        var fsDescCheck = (typeof DQF.describe === "function") ? DQF.describe("dqf.fourier_synth") : null;
        if (fsDescCheck && fsDescCheck.uiSpec) {
          var srcSlot = mountCartridgeSlot({
            slotId: "headless_tap1_src",
            socketKind: "pcm_source_int24",
            defaultBrickId: "dqf.fourier_synth",
            basePin: 130
          });
          if (srcSlot.getPatchHex() !== "FS101008D03") return false;
          // Ensure post-source inserts (RA1, VF1) are rejected from pcm_source_int24 socket
          if (srcSlot.setBrick("dqf.ref_amp") !== "dqf.fourier_synth") return false;
          if (DQF.describe("dqf.rosetta_synth")) {
            if (srcSlot.setBrick("dqf.rosetta_synth") !== "dqf.rosetta_synth") return false;
            var rsSlotHex = srcSlot.getPatchHex();
            if (rsSlotHex.indexOf("RS1") !== 0) return false;
            if (srcSlot.undo() !== "FS101008D03" || srcSlot.redo() !== rsSlotHex) return false;
          }
          srcSlot.unmount();
        }

        // Verify headless mountWaveMicroscope & 32-harmonic zero-trig single-cycle analyzer (incl. 90/270-deg quarter-wave LUT peaks)
        if (sin16384UiQ10(0) !== 0 || sin16384UiQ10(4096) !== 1024 || sin16384UiQ10(8192) !== 0 || sin16384UiQ10(12288) !== -1024) return false;
        var synthTestWave = new Int32Array(8192);
        for (var wi = 0; wi < 8192; wi++) {
          // Period = 256 samples (1875 tenths Hz @ 48 kHz): H1 = 1,000,000 + H2 = 500,000
          var ph1 = wi & 255;
          var ph2 = (wi * 2) & 255;
          synthTestWave[wi] = sin256(ph1) * 1000 + sin256(ph2) * 500;
        }
        var mScope = mountWaveMicroscope({ defaultZoom: 2, enableKeys: false, sampleRate: 48000 });
        var cycOut = mScope.render(synthTestWave, null, { hintFreqTenths: 1875 });
        if (!cycOut || cycOut.periodSamples < 250 || cycOut.periodSamples > 262) return false;
        if (cycOut.h2ToH1Permil < 420 || cycOut.h2ToH1Permil > 580) return false;
        if (mScope.cycleZoom() !== 1 || mScope.cycleZoom() !== 0 || mScope.cycleZoom() !== 2) return false;
        var caughtBadScopeKey = false;
        try { mountWaveMicroscope({ badDriftOption: 1 }); } catch (_) { caughtBadScopeKey = true; }
        if (!caughtBadScopeKey) return false;
        mScope.unbind();

        // Verify headless mountTransportStrip & CLASS-36 hot-splice slab pump
        var altTestWave = new Int32Array(8192);
        for (var ai = 0; ai < 8192; ai++) altTestWave[ai] = sin256((ai * 3) & 255) * 900;
        var useAltBuf = false;
        var tStrip = mountTransportStrip({
          dryRun: true,
          sampleRate: 48000,
          getBuffer: function () { return { pcmL: useAltBuf ? altTestWave : synthTestWave, pcmR: synthTestWave, fileSlug: "test" }; }
        });
        tStrip.toggleLoop();
        if (tStrip.getState().loopActive !== 1 || tStrip.getState().slabsPushed < 1) return false;
        var pushedBefore = tStrip.getState().slabsPushed;
        useAltBuf = true;
        tStrip.notifyHotSplice();
        tStrip.pumpLoopSlabs();
        if (tStrip.getState().slabsPushed <= pushedBefore) return false;
        tStrip.stop();
        if (tStrip.getState().loopActive !== 0) return false;
        var caughtBadTransKey = false;
        try { mountTransportStrip({ badTransportKey: true }); } catch (_) { caughtBadTransKey = true; }
        if (!caughtBadTransKey) return false;
        tStrip.unbind();
        return true;
      }
    };

    // Automatic Synchronous Cartridge Mount Scope (tracks global listeners & body/head overlays for 0-leak Deck hot-swap)
    function beginMountScope() {
      if (typeof window === "undefined" || typeof document === "undefined") {
        return { end: function () { return function () {}; } };
      }
      var winAdd = window.addEventListener;
      var docAdd = document.addEventListener;
      var bodyAppend = document.body ? document.body.appendChild : null;
      var headAppend = document.head ? document.head.appendChild : null;

      var winListeners = [];
      var docListeners = [];
      var appendedNodes = [];

      window.addEventListener = function (type, fn, opts) {
        winListeners.push([type, fn, opts]);
        return winAdd.call(window, type, fn, opts);
      };
      document.addEventListener = function (type, fn, opts) {
        docListeners.push([type, fn, opts]);
        return docAdd.call(document, type, fn, opts);
      };
      if (bodyAppend && document.body) {
        document.body.appendChild = function (node) {
          appendedNodes.push(node);
          return bodyAppend.call(document.body, node);
        };
      }
      if (headAppend && document.head) {
        document.head.appendChild = function (node) {
          appendedNodes.push(node);
          return headAppend.call(document.head, node);
        };
      }

      var ended = false;
      function restoreGlobals() {
        if (ended) return;
        ended = true;
        window.addEventListener = winAdd;
        document.addEventListener = docAdd;
        if (bodyAppend && document.body) document.body.appendChild = bodyAppend;
        if (headAppend && document.head) document.head.appendChild = headAppend;
      }

      return {
        restore: restoreGlobals,
        end: function () {
          restoreGlobals();
          return function cleanupScope() {
            for (var i = 0; i < winListeners.length; i++) {
              var wl = winListeners[i];
              window.removeEventListener(wl[0], wl[1], wl[2]);
            }
            for (var j = 0; j < docListeners.length; j++) {
              var dl = docListeners[j];
              document.removeEventListener(dl[0], dl[1], dl[2]);
            }
            for (var k = 0; k < appendedNodes.length; k++) {
              var nd = appendedNodes[k];
              if (nd && nd.parentNode) nd.parentNode.removeChild(nd);
            }
            winListeners.length = 0;
            docListeners.length = 0;
            appendedNodes.length = 0;
          };
        }
      };
    }

    var KEYS_CARTRIDGE_SLOT = [
      "allowBricks", "basePin", "containerEl", "defaultBrickId", "hideSlotHeader",
      "hideSwitcher", "onChange", "onShareHash", "pinCtrl", "slotId", "socketKind", "springDocs"
    ];

    function resolveBrickSlotMeta(desc) {
      var ui = (desc && desc.uiSpec) ? desc.uiSpec : {};
      var doc = (desc && desc.doc) ? desc.doc : {};
      var pfx = String(ui.patchPrefix || (doc.patch && doc.patch.prefix) || "SISO");
      var ttl = String(ui.title || doc.title || (desc && desc.id) || "SISO Slot");
      var rawCtrls = Array.isArray(ui.controls) ? ui.controls : [];
      var normCtrls = [];
      for (var i = 0; i < rawCtrls.length; i++) {
        var ct = rawCtrls[i] || {};
        var normOpts = [];
        if (Array.isArray(ct.options)) {
          for (var o = 0; o < ct.options.length; o++) {
            var item = ct.options[o];
            if (Array.isArray(item)) {
              normOpts.push([Math.trunc(Number(item[0]) || 0), String(item[1] === undefined ? item[0] : item[1])]);
            } else {
              var sOpt = String(item === undefined ? o : item);
              var colonIdx = sOpt.indexOf(":");
              var parsedIdx = colonIdx > 0 ? parseInt(sOpt.slice(0, colonIdx).trim(), 10) : NaN;
              var optVal = !Number.isNaN(parsedIdx) ? parsedIdx : (Math.trunc(ct.min !== undefined ? ct.min : 0) + o);
              normOpts.push([optVal, sOpt]);
            }
          }
        }
        var kind = ct.kind ? String(ct.kind) : (normOpts.length > 0 ? "select" : "range");
        normCtrls.push({
          key: String(ct.key || ("field_" + i)),
          label: String(ct.label || ct.key || ("Field " + (i + 1))),
          kind: kind,
          offset: ct.offset !== undefined ? Math.trunc(ct.offset) : i,
          min: Math.trunc(ct.min !== undefined ? ct.min : 0),
          max: Math.trunc(ct.max !== undefined ? ct.max : (normOpts.length > 0 ? normOpts.length - 1 : 7)),
          def: Math.trunc(ct.def !== undefined ? ct.def : 0),
          options: normOpts
        });
      }
      return { patchPrefix: pfx, title: ttl, controls: normCtrls };
    }

    function mountCartridgeSlot(opts) {
      assertKnownKeys("mountCartridgeSlot", opts, KEYS_CARTRIDGE_SLOT);
      var cfg = opts || {};
      var slotId = String(cfg.slotId || "slot_a").replace(/[^A-Za-z0-9_-]/g, "_");
      var basePin = Math.max(10, Math.trunc(cfg.basePin === undefined ? 70 : cfg.basePin));
      var wantKind = String(cfg.socketKind || "").trim();
      var allowList = Array.isArray(cfg.allowBricks) && cfg.allowBricks.length > 0 ? cfg.allowBricks : null;
      var hideSlotHeader = Boolean(cfg.hideSlotHeader);
      var hideSwitcher = Boolean(cfg.hideSwitcher);
      var box = cfg.containerEl || null;

      function listCompatibleBricks() {
        var cat = (typeof DQF.catalog === "function") ? (DQF.catalog().bricks || []) : [];
        var out = [];
        for (var i = 0; i < cat.length; i++) {
          var b = cat[i];
          if (!b || !b.uiSpec || !Array.isArray(b.uiSpec.controls)) continue;
          if (wantKind && wantKind !== "any" && String(b.uiSpec.socketKind || "") !== wantKind) continue;
          if (allowList && allowList.indexOf(b.id) < 0) continue;
          out.push(b);
        }
        return out;
      }

      var candidates = listCompatibleBricks();
      var initialBrick = String(cfg.defaultBrickId || (candidates[0] ? candidates[0].id : ""));
      var hasInit = false;
      for (var ci = 0; ci < candidates.length; ci++) {
        if (candidates[ci].id === initialBrick) { hasInit = true; break; }
      }
      if (!hasInit && candidates.length > 0) initialBrick = candidates[0].id;

      function defaultFieldsForBrick(bid) {
        var fields = Object.create(null);
        fields.__brickId = bid;
        var desc = (typeof DQF.describe === "function") ? DQF.describe(bid) : null;
        var meta = resolveBrickSlotMeta(desc);
        var ctrls = meta.controls;
        for (var k = 0; k < ctrls.length; k++) {
          var c = ctrls[k];
          fields[c.key] = Math.trunc(c.def === undefined ? 0 : c.def);
        }
        return fields;
      }

      var lensPort = uiOptResolver ? uiOptResolver("ui.lens") : null;
      var store = (lensPort && lensPort.ops && typeof lensPort.ops.createStore === "function")
        ? lensPort.ops.createStore({
            datum: function () {
              return { origin: [0, 0], rev: 0, tab: slotId, view: "studio", fields: defaultFieldsForBrick(initialBrick), flags: Object.create(null) };
            }
          })
        : null;

      var fallbackFields = defaultFieldsForBrick(initialBrick);
      var fallbackHistory = [];
      var fallbackFuture = [];

      function getFields() {
        return store ? store.getState().fields : fallbackFields;
      }

      function projectActiveBrickFields(bid, fieldsObj) {
        var cleanSpec = Object.create(null);
        var desc = (typeof DQF.describe === "function") ? DQF.describe(bid) : null;
        var allowed = null;
        if (desc && desc.doc && desc.doc.patch && Array.isArray(desc.doc.patch.fields)) {
          allowed = Object.create(null);
          var pFields = desc.doc.patch.fields;
          for (var pf = 0; pf < pFields.length; pf++) {
            allowed[String(pFields[pf][0])] = 1;
          }
        }
        var meta = resolveBrickSlotMeta(desc);
        if (meta.controls.length > 0) {
          if (!allowed) allowed = Object.create(null);
          for (var c = 0; c < meta.controls.length; c++) {
            allowed[String(meta.controls[c].key)] = 1;
          }
        }
        var ks = Object.keys(fieldsObj);
        for (var i = 0; i < ks.length; i++) {
          var k = ks[i];
          if (k === "__brickId" || fieldsObj[k] === undefined) continue;
          if (allowed && !allowed[k]) continue;
          cleanSpec[k] = Math.trunc(Number(fieldsObj[k]) || 0);
        }
        return cleanSpec;
      }

      function computePatchHex(fieldsObj) {
        var bid = String(fieldsObj.__brickId || initialBrick);
        if (!bid || typeof DQF.bindPort !== "function") return "";
        var bPort = DQF.bindPort("dqf.ui_slot." + slotId, bid, true);
        if (!bPort) return "";
        var spec = projectActiveBrickFields(bid, fieldsObj);
        if (bPort.ops && typeof bPort.ops.packPatchHex === "function") {
          var code = typeof bPort.encode === "function" ? bPort.encode(spec) : spec;
          return String(bPort.ops.packPatchHex(code));
        }
        if (bPort.ops && typeof bPort.ops.packStyleHex === "function") {
          return String(bPort.ops.packStyleHex(spec));
        }
        if (typeof bPort.encode === "function") {
          return String(bPort.encode(spec));
        }
        return "";
      }

      function renderSlotDom() {
        if (!box || typeof document === "undefined") return;
        box.setAttribute("data-dqf-bound", "1");
        var f = getFields();
        var activeBid = String(f.__brickId || initialBrick);
        var desc = (typeof DQF.describe === "function") ? DQF.describe(activeBid) : null;
        var meta = resolveBrickSlotMeta(desc);
        var patchHex = computePatchHex(f);
        var histDepth = store ? store.historyDepth() : fallbackHistory.length;
        var hasSpring = Boolean(cfg.springDocs && typeof cfg.springDocs.refreshGrips === "function");

        var optHtml = [];
        for (var i = 0; i < candidates.length; i++) {
          var cb = candidates[i];
          var cMeta = resolveBrickSlotMeta(cb);
          var selAttr = cb.id === activeBid ? " selected" : "";
          optHtml.push('<option value="' + cb.id + '"' + selAttr + ">" + cMeta.patchPrefix + " - " + cMeta.title + "</option>");
        }

        var ctrlHtml = [];
        var ctrls = meta.controls;
        for (var c = 0; c < ctrls.length; c++) {
          var ct = ctrls[c];
          var pinNum = basePin + 1 + Math.max(0, Math.min(6, Math.trunc(ct.offset !== undefined ? ct.offset : c)));
          var curVal = Math.trunc(Number(f[ct.key] !== undefined ? f[ct.key] : ct.def) || 0);
          var cId = "dqfSlot_" + slotId + "_" + ct.key;
          if (ct.kind === "select" && Array.isArray(ct.options) && ct.options.length > 0) {
            var sOpts = [];
            for (var o = 0; o < ct.options.length; o++) {
              var ov = Math.trunc(ct.options[o][0]);
              var ol = String(ct.options[o][1] || ov);
              sOpts.push('<option value="' + ov + '"' + (ov === curVal ? " selected" : "") + ">" + ol + "</option>");
            }
            ctrlHtml.push(
              '<div>' +
                '<label class="lbl" for="' + cId + '">' + ct.label + "</label>" +
                '<select id="' + cId + '" class="mono" data-slot-key="' + ct.key + '" data-pin="' + pinNum + '" data-cmd="' + meta.patchPrefix + ": " + ct.label + '">' + sOpts.join("") + "</select>" +
              "</div>"
            );
          } else {
            var minV = Math.trunc(ct.min !== undefined ? ct.min : 0);
            var maxV = Math.trunc(ct.max !== undefined ? ct.max : 7);
            ctrlHtml.push(
              '<div>' +
                '<label class="lbl" for="' + cId + '">' + ct.label + ': <span class="mono" style="color:var(--cyan,#22d3ee);">' + curVal + "</span></label>" +
                '<input type="range" id="' + cId + '" data-slot-key="' + ct.key + '" data-pin="' + pinNum + '" data-cmd="' + meta.patchPrefix + ": " + ct.label + '" min="' + minV + '" max="' + maxV + '" step="1" value="' + curVal + '" />' +
              "</div>"
            );
          }
        }

        var swId = "dqfSlotSwitch_" + slotId;
        var docAttr = hasSpring ? (' data-doc="' + activeBid + '"') : "";
        var hdrBlock = hideSlotHeader
          ? ""
          : ('<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">' +
              '<span class="mono" style="font-size:10px;font-weight:700;color:var(--emerald,#34d399);"' + docAttr + ">" + meta.title + "</span>" +
              '<span class="badge mono b-amb" data-slot-role="patch">' + (patchHex || "READY") + "</span>" +
            "</div>");
        var swBlock = hideSwitcher
          ? ""
          : ('<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">' +
              '<select id="' + swId + '" class="mono" style="flex:1;min-width:170px;" data-slot-role="switcher" data-pin="' + basePin + '" data-cmd="Swap Cartridge in ' + slotId + '" aria-label="Swap Cartridge in ' + slotId + '">' + optHtml.join("") + "</select>" +
              '<button type="button" class="btn-sec mono" data-slot-act="undo" data-dqf-bound="1" data-pin="' + (basePin + 8) + '" data-cmd="Undo Slot Change via ui.lens stepRev" style="padding:5px 8px;font-size:11px;">Undo (' + histDepth + ")</button>" +
              '<button type="button" class="btn-sec mono" data-slot-act="share" data-dqf-bound="1" data-pin="' + (basePin + 9) + '" data-cmd="Seal &amp; Share Slot Rig to #dqf= URL Hash" style="padding:5px 8px;font-size:11px;color:var(--cyan,#22d3ee);">Share #dqf</button>' +
            "</div>");
        var gridCls = ctrls.length >= 6 ? "row-3" : "row-2";
        box.innerHTML = hdrBlock + swBlock + '<div class="' + gridCls + '">' + ctrlHtml.join("") + "</div>";

        if (hasSpring) cfg.springDocs.refreshGrips(box);
        if (cfg.pinCtrl && typeof cfg.pinCtrl.refresh === "function") cfg.pinCtrl.refresh();
      }

      function dispatchBatch(nextFields, silent) {
        if (store) {
          store.dispatch({ type: "BATCH", fields: nextFields });
        } else {
          var prevCopy = Object.create(null);
          var pk = Object.keys(fallbackFields);
          for (var i = 0; i < pk.length; i++) prevCopy[pk[i]] = fallbackFields[pk[i]];
          fallbackHistory.push(prevCopy);
          fallbackFuture.length = 0;
          var nk = Object.keys(nextFields);
          for (var j = 0; j < nk.length; j++) fallbackFields[nk[j]] = nextFields[nk[j]];
        }
        renderSlotDom();
        if (!silent && typeof cfg.onChange === "function") {
          var fNow = getFields();
          var bNow = String(fNow.__brickId || initialBrick);
          cfg.onChange({ slotId: slotId, brickId: bNow, patchHex: computePatchHex(fNow), fields: projectActiveBrickFields(bNow, fNow) });
        }
      }

      function setBrick(nextBid, optInitialFields, silent) {
        var nextStr = String(nextBid || "");
        var ok = false;
        for (var i = 0; i < candidates.length; i++) {
          if (candidates[i].id === nextStr) { ok = true; break; }
        }
        if (!ok) return getFields().__brickId;
        var baseF = defaultFieldsForBrick(nextStr);
        if (optInitialFields && typeof optInitialFields === "object") {
          var ik = Object.keys(optInitialFields);
          for (var k = 0; k < ik.length; k++) {
            if (ik[k] !== "__brickId" && baseF[ik[k]] !== undefined) {
              baseF[ik[k]] = Math.trunc(Number(optInitialFields[ik[k]]) || 0);
            }
          }
        }
        dispatchBatch(baseF, Boolean(silent));
        return nextStr;
      }

      function setField(key, val, silent) {
        var patch = Object.create(null);
        patch[String(key)] = Math.trunc(Number(val) || 0);
        dispatchBatch(patch, Boolean(silent));
        return computePatchHex(getFields());
      }

      function resetDatum(silent) {
        var curBid = String(getFields().__brickId || initialBrick);
        dispatchBatch(defaultFieldsForBrick(curBid), Boolean(silent));
        return computePatchHex(getFields());
      }

      function loadPatchHex(hexStr, silent) {
        var raw = String(hexStr || "").trim().toUpperCase();
        if (raw.length < 4) return false;
        var matchedBid = "";
        for (var i = 0; i < candidates.length; i++) {
          var cMeta = resolveBrickSlotMeta(candidates[i]);
          var pfx = cMeta.patchPrefix.toUpperCase();
          if (pfx && raw.indexOf(pfx) === 0) {
            matchedBid = candidates[i].id;
            break;
          }
        }
        if (!matchedBid) return false;
        var bPort = DQF.bindPort("dqf.ui_slot." + slotId, matchedBid, true);
        if (!bPort || !bPort.ops || typeof bPort.ops.unpackAndHealPatchHex !== "function") return false;
        var healed = bPort.ops.unpackAndHealPatchHex(raw);
        var dec = healed ? (healed.decoded || healed.spec || null) : null;
        if (!dec) return false;
        var nextF = defaultFieldsForBrick(matchedBid);
        var dk = Object.keys(dec);
        for (var k = 0; k < dk.length; k++) {
          if (nextF[dk[k]] !== undefined) nextF[dk[k]] = Math.trunc(Number(dec[dk[k]]) || 0);
        }
        dispatchBatch(nextF, Boolean(silent));
        return true;
      }

      function undoSlot() {
        if (store) {
          if (!store.canUndo()) return computePatchHex(getFields());
          store.undo();
        } else if (fallbackHistory.length > 0) {
          var curCopy = Object.create(null);
          var ck = Object.keys(fallbackFields);
          for (var i = 0; i < ck.length; i++) curCopy[ck[i]] = fallbackFields[ck[i]];
          fallbackFuture.push(curCopy);
          fallbackFields = fallbackHistory.pop();
        }
        renderSlotDom();
        if (typeof cfg.onChange === "function") {
          var fNow = getFields();
          var bNow = String(fNow.__brickId || initialBrick);
          cfg.onChange({ slotId: slotId, brickId: bNow, patchHex: computePatchHex(fNow), fields: projectActiveBrickFields(bNow, fNow), undone: true });
        }
        return computePatchHex(getFields());
      }

      function redoSlot() {
        if (store) {
          if (!store.canRedo()) return computePatchHex(getFields());
          store.redo();
        } else if (fallbackFuture.length > 0) {
          var prevCopy = Object.create(null);
          var pk = Object.keys(fallbackFields);
          for (var i = 0; i < pk.length; i++) prevCopy[pk[i]] = fallbackFields[pk[i]];
          fallbackHistory.push(prevCopy);
          fallbackFields = fallbackFuture.pop();
        }
        renderSlotDom();
        if (typeof cfg.onChange === "function") {
          var fNow = getFields();
          var bNow = String(fNow.__brickId || initialBrick);
          cfg.onChange({ slotId: slotId, brickId: bNow, patchHex: computePatchHex(fNow), fields: projectActiveBrickFields(bNow, fNow), redone: true });
        }
        return computePatchHex(getFields());
      }

      var onBoxChange = null;
      var onBoxClick = null;
      if (box && typeof box.addEventListener === "function") {
        onBoxChange = function (e) {
          var t = e.target;
          if (!t || !t.getAttribute) return;
          if (t.getAttribute("data-slot-role") === "switcher") {
            setBrick(t.value);
            return;
          }
          var sk = t.getAttribute("data-slot-key");
          if (sk) setField(sk, parseInt(t.value, 10) || 0);
        };
        onBoxClick = function (e) {
          var btn = e.target && e.target.closest ? e.target.closest("button[data-slot-act]") : null;
          if (!btn) return;
          var act = btn.getAttribute("data-slot-act");
          if (act === "undo") {
            undoSlot();
          } else if (act === "redo") {
            redoSlot();
          } else if (act === "share") {
            if (typeof cfg.onShareHash === "function") {
              cfg.onShareHash({ slotId: slotId, brickId: getFields().__brickId, patchHex: computePatchHex(getFields()) });
            }
          }
        };
        box.addEventListener("change", onBoxChange);
        box.addEventListener("input", onBoxChange);
        box.addEventListener("click", onBoxClick);
      }

      function setFields(fieldsMap, silent) {
        if (!fieldsMap || typeof fieldsMap !== "object") return computePatchHex(getFields());
        var curF = getFields();
        var patch = Object.create(null);
        var ks = Object.keys(fieldsMap);
        for (var i = 0; i < ks.length; i++) {
          var k = ks[i];
          if (k !== "__brickId" && curF[k] !== undefined) {
            patch[k] = Math.trunc(Number(fieldsMap[k]) || 0);
          }
        }
        dispatchBatch(patch, Boolean(silent));
        return computePatchHex(getFields());
      }

      renderSlotDom();

      return {
        getSlotId: function () { return slotId; },
        getBrickId: function () { return String(getFields().__brickId || ""); },
        getPatchHex: function () { return computePatchHex(getFields()); },
        getState: function () { return getFields(); },
        getFields: function () {
          var f = getFields();
          return projectActiveBrickFields(String(f.__brickId || initialBrick), f);
        },
        historyDepth: function () { return store ? store.historyDepth() : fallbackHistory.length; },
        redoDepth: function () { return store ? store.redoDepth() : fallbackFuture.length; },
        canUndo: function () { return store ? store.canUndo() : fallbackHistory.length > 0; },
        canRedo: function () { return store ? store.canRedo() : fallbackFuture.length > 0; },
        setBrick: setBrick,
        setField: setField,
        setFields: setFields,
        resetDatum: resetDatum,
        loadPatchHex: loadPatchHex,
        undo: undoSlot,
        redo: redoSlot,
        refresh: renderSlotDom,
        unmount: function () {
          if (box && box.removeEventListener) {
            if (onBoxChange) {
              box.removeEventListener("change", onBoxChange);
              box.removeEventListener("input", onBoxChange);
            }
            if (onBoxClick) box.removeEventListener("click", onBoxClick);
          }
          if (box) box.innerHTML = "";
        }
      };
    }

    var KEYS_WORKSPACE_UNDO = ["enableShortcuts", "maxHistory", "onRestore", "rootEl"];
    var KEYS_PAGE_MODULES = ["basePinStart", "cartridgeSlots", "onSlotChange", "onSlotShareHash", "pgSpec", "pinCtrl", "rootEl", "springDocs"];

    function mountPageModules(opts) {
      assertKnownKeys("mountPageModules", opts, KEYS_PAGE_MODULES);
      var cfg = opts || {};
      var rootScope = cfg.rootEl !== undefined ? cfg.rootEl : (typeof document !== "undefined" ? document : null);
      var pgPort = uiOptResolver ? uiOptResolver("dqf.page_cartridge") : null;
      var pgOps = (pgPort && pgPort.ops) ? pgPort.ops : null;
      var pgHex = "";
      if (pgOps && typeof pgOps.packPatchHex === "function" && cfg.pgSpec !== undefined) {
        pgHex = pgOps.packPatchHex(cfg.pgSpec);
        if (rootScope && typeof rootScope.setAttribute === "function") {
          rootScope.setAttribute("data-pg1", pgHex);
        }
      } else if (rootScope && typeof rootScope.getAttribute === "function") {
        pgHex = String(rootScope.getAttribute("data-pg1") || "");
      }

      var baseCursor = Math.max(20, Math.trunc(cfg.basePinStart === undefined ? 90 : cfg.basePinStart));
      var seenSlotIds = Object.create(null);
      var slotSpecs = [];

      if (rootScope && typeof rootScope.querySelectorAll === "function") {
        var domNodes = rootScope.querySelectorAll("[data-dqf-slot]");
        for (var d = 0; d < domNodes.length; d++) {
          var nd = domNodes[d];
          var dId = String(nd.getAttribute("data-dqf-slot") || "").trim();
          if (!dId || seenSlotIds[dId]) continue;
          seenSlotIds[dId] = 1;
          var dPin = parseInt(nd.getAttribute("data-base-pin") || "", 10);
          slotSpecs.push({
            slotId: dId,
            containerEl: nd,
            socketKind: String(nd.getAttribute("data-socket-kind") || ""),
            defaultBrickId: String(nd.getAttribute("data-default-brick") || ""),
            basePin: !isNaN(dPin) && dPin >= 10 ? dPin : (baseCursor + slotSpecs.length * 10)
          });
        }
      }

      var explicitSlots = Array.isArray(cfg.cartridgeSlots) ? cfg.cartridgeSlots : [];
      for (var i = 0; i < explicitSlots.length; i++) {
        var es = explicitSlots[i] || {};
        var sId = String(es.slotId || ("slot_" + i)).trim();
        if (!sId) continue;
        var targetEl = es.containerEl || null;
        if (!targetEl && rootScope && typeof rootScope.querySelector === "function") {
          var safeAttr = sId.replace(/([^\w-])/g, "");
          targetEl = safeAttr ? rootScope.querySelector('[data-dqf-slot="' + safeAttr + '"]') : null;
        }
        var ePin = Math.trunc(Number(es.basePin) || 0);
        if (seenSlotIds[sId]) {
          for (var u = 0; u < slotSpecs.length; u++) {
            if (slotSpecs[u].slotId === sId) {
              if (targetEl) slotSpecs[u].containerEl = targetEl;
              if (es.socketKind) slotSpecs[u].socketKind = String(es.socketKind);
              if (es.defaultBrickId) slotSpecs[u].defaultBrickId = String(es.defaultBrickId);
              if (ePin >= 10) slotSpecs[u].basePin = ePin;
              break;
            }
          }
        } else {
          seenSlotIds[sId] = 1;
          slotSpecs.push({
            slotId: sId,
            containerEl: targetEl,
            socketKind: String(es.socketKind || ""),
            defaultBrickId: String(es.defaultBrickId || ""),
            basePin: ePin >= 10 ? ePin : (baseCursor + slotSpecs.length * 10)
          });
        }
      }

      // Enforce disjoint 10-pin slot banks so sibling cartridge modules never collide on #NN pins
      var occupiedBanks = Object.create(null);
      for (var b = 0; b < slotSpecs.length; b++) {
        var bankIdx = Math.trunc(slotSpecs[b].basePin / 10);
        while (occupiedBanks[bankIdx]) {
          bankIdx++;
        }
        occupiedBanks[bankIdx] = 1;
        slotSpecs[b].basePin = bankIdx * 10;
      }

      var mountedById = Object.create(null);
      var mountedList = [];
      for (var m = 0; m < slotSpecs.length; m++) {
        var sp = slotSpecs[m];
        var handle = mountCartridgeSlot({
          slotId: sp.slotId,
          containerEl: sp.containerEl,
          socketKind: sp.socketKind,
          defaultBrickId: sp.defaultBrickId,
          allowBricks: sp.allowBricks,
          hideSlotHeader: sp.hideSlotHeader,
          hideSwitcher: sp.hideSwitcher,
          basePin: sp.basePin,
          pinCtrl: cfg.pinCtrl,
          springDocs: cfg.springDocs,
          onChange: cfg.onSlotChange,
          onShareHash: cfg.onSlotShareHash
        });
        mountedById[sp.slotId] = handle;
        mountedList.push(handle);
      }

      if (rootScope && typeof document !== "undefined") {
        ensureAutoPins(rootScope);
        if (cfg.springDocs && typeof cfg.springDocs.refreshGrips === "function") {
          cfg.springDocs.refreshGrips(rootScope);
        }
        if (cfg.pinCtrl && typeof cfg.pinCtrl.refresh === "function") {
          cfg.pinCtrl.refresh();
        }
      }

      function auditMountedPage() {
        var mountRes = rootScope ? auditMount(rootScope) : { ok: true, headless: true, faults: [] };
        var zoneRes = (rootScope && pgOps && typeof pgOps.auditPageZones === "function")
          ? pgOps.auditPageZones(rootScope)
          : { ok: true, headless: true, zoneCount: 0, issues: [] };
        return {
          ok: Boolean(mountRes.ok && zoneRes.ok),
          pgHex: pgHex,
          slotCount: mountedList.length,
          mountOk: mountRes.ok,
          mountFaults: mountRes.faults,
          zonesOk: zoneRes.ok,
          zoneCount: zoneRes.zoneCount,
          zoneIssues: zoneRes.issues
        };
      }

      function getPatchBundle() {
        var out = Object.create(null);
        for (var p = 0; p < mountedList.length; p++) {
          var h = mountedList[p];
          out[h.getSlotId()] = h.getPatchHex();
        }
        return out;
      }

      return {
        pgHex: pgHex,
        slots: mountedList,
        slotCount: function () { return mountedList.length; },
        getSlot: function (id) { return mountedById[String(id || "")] || null; },
        getPatchBundle: getPatchBundle,
        audit: auditMountedPage,
        unmount: function () {
          for (var k = 0; k < mountedList.length; k++) {
            mountedList[k].unmount();
          }
          mountedList.length = 0;
        }
      };
    }

    function initWorkspaceUndo(opts) {
      assertKnownKeys("initWorkspaceUndo", opts, KEYS_WORKSPACE_UNDO);
      var cfg = opts || {};
      var rootScope = cfg.rootEl !== undefined ? cfg.rootEl : (typeof document !== "undefined" ? document : null);
      var enableKeys = cfg.enableShortcuts !== false;
      var isRestoring = false;

      function isTrackableControl(el) {
        if (!el || !el.id || !el.tagName) return false;
        if (el.getAttribute && (el.getAttribute("data-slot-key") || el.getAttribute("data-slot-role"))) return false;
        if (el.closest && (el.closest(".dqf-fbk-drawer") || el.closest(".cmd-modal"))) return false;
        var tag = el.tagName.toLowerCase();
        if (tag === "select") return true;
        if (tag === "input") {
          var tp = String(el.type || "text").toLowerCase();
          return tp === "range" || tp === "checkbox" || tp === "number";
        }
        return false;
      }

      function isCheckboxCtrl(el) {
        return Boolean(el && el.tagName && el.tagName.toLowerCase() === "input" && String(el.type || "").toLowerCase() === "checkbox");
      }

      function findCtrlById(id) {
        if (!id || !rootScope) return null;
        if (rootScope !== (typeof document !== "undefined" ? document : null) && typeof rootScope.querySelector === "function") {
          var esc = String(id).replace(/([^A-Za-z0-9_-])/g, "\\$1");
          return rootScope.querySelector("#" + esc);
        }
        return (typeof document !== "undefined" && document.getElementById) ? document.getElementById(id) : null;
      }

      function readActiveTabId() {
        if (!rootScope || typeof rootScope.querySelector !== "function") return "main";
        var btn = rootScope.querySelector(".tab-btn.active[data-tab], [data-tab].active");
        return (btn && btn.getAttribute("data-tab")) ? String(btn.getAttribute("data-tab")) : "main";
      }

      function captureInitialDatum() {
        var fields = Object.create(null);
        var flags = Object.create(null);
        if (rootScope && typeof rootScope.querySelectorAll === "function") {
          var list = rootScope.querySelectorAll("select[id], input[id]");
          for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (!isTrackableControl(el)) continue;
            if (isCheckboxCtrl(el)) flags[el.id] = Boolean(el.checked);
            else fields[el.id] = String(el.value);
          }
        }
        return {
          origin: [0, 0],
          rev: 0,
          tab: readActiveTabId(),
          view: "studio",
          fields: fields,
          flags: flags
        };
      }

      var lensPort = uiOptResolver ? uiOptResolver("ui.lens") : null;
      if (!lensPort || !lensPort.ops || typeof lensPort.ops.createStore !== "function") {
        return {
          dispatchField: function () { return null; },
          dispatchFlag: function () { return null; },
          dispatchTab: function () { return null; },
          undo: function () { return null; },
          redo: function () { return null; },
          canUndo: function () { return false; },
          canRedo: function () { return false; },
          historyDepth: function () { return 0; },
          redoDepth: function () { return 0; },
          getState: captureInitialDatum,
          destroy: function () {}
        };
      }

      var store = lensPort.ops.createStore({
        maxHistory: Math.max(8, Math.trunc(cfg.maxHistory || 96)),
        datum: captureInitialDatum
      });

      function fireControlEvents(el) {
        if (!el || typeof Event !== "function") return;
        try {
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        } catch (_) {}
      }

      function applyStateTransitionToDom(prevState, nextState, kind) {
        if (!prevState || !nextState) return nextState;
        isRestoring = true;
        try {
          if (rootScope) {
            if (nextState.tab && nextState.tab !== prevState.tab && typeof rootScope.querySelector === "function") {
              var safeTab = String(nextState.tab).replace(/[^A-Za-z0-9_-]/g, "");
              var tabBtn = safeTab ? rootScope.querySelector('[data-tab="' + safeTab + '"]') : null;
              if (tabBtn && typeof tabBtn.click === "function") tabBtn.click();
            }
            var fKeys = Object.keys(nextState.fields || {});
            for (var i = 0; i < fKeys.length; i++) {
              var fk = fKeys[i];
              if (nextState.fields[fk] !== prevState.fields[fk]) {
                var elF = findCtrlById(fk);
                if (elF && "value" in elF && String(elF.value) !== String(nextState.fields[fk])) {
                  elF.value = String(nextState.fields[fk]);
                  fireControlEvents(elF);
                }
              }
            }
            var gKeys = Object.keys(nextState.flags || {});
            for (var j = 0; j < gKeys.length; j++) {
              var gk = gKeys[j];
              if (Boolean(nextState.flags[gk]) !== Boolean(prevState.flags[gk])) {
                var elG = findCtrlById(gk);
                if (elG && isCheckboxCtrl(elG) && Boolean(elG.checked) !== Boolean(nextState.flags[gk])) {
                  elG.checked = Boolean(nextState.flags[gk]);
                  fireControlEvents(elG);
                }
              }
            }
          }
        } finally {
          isRestoring = false;
        }
        if (typeof cfg.onRestore === "function") {
          cfg.onRestore({
            kind: kind,
            state: nextState,
            undoDepth: store.historyDepth(),
            redoDepth: store.redoDepth()
          });
        }
        return nextState;
      }

      function dispatchField(id, nextVal, optPrevVal) {
        var cur = store.getState();
        if (optPrevVal !== undefined) cur.fields[String(id)] = String(optPrevVal);
        if (String(cur.fields[String(id)]) === String(nextVal)) return null;
        return store.dispatch({ type: "SET_FIELD", key: String(id), value: String(nextVal) });
      }

      function dispatchFlag(id, nextBool, optPrevBool) {
        var cur = store.getState();
        if (optPrevBool !== undefined) cur.flags[String(id)] = Boolean(optPrevBool);
        if (Boolean(cur.flags[String(id)]) === Boolean(nextBool)) return null;
        return store.dispatch({ type: "TOGGLE_FLAG", key: String(id), value: Boolean(nextBool) });
      }

      function dispatchTab(nextTab, optPrevTab) {
        var cur = store.getState();
        if (optPrevTab !== undefined) cur.tab = String(optPrevTab);
        if (String(cur.tab) === String(nextTab)) return null;
        return store.dispatch({ type: "SET_TAB", tab: String(nextTab) });
      }

      function undo() {
        if (!store.canUndo()) return null;
        var before = store.getState();
        var after = store.undo();
        return applyStateTransitionToDom(before, after, "undo");
      }

      function redo() {
        if (!store.canRedo()) return null;
        var before = store.getState();
        var after = store.redo();
        return applyStateTransitionToDom(before, after, "redo");
      }

      var preGestureById = Object.create(null);
      function snapshotPreGesture(e) {
        if (isRestoring) return;
        var t = e && e.target;
        if (!isTrackableControl(t)) return;
        preGestureById[t.id] = isCheckboxCtrl(t) ? Boolean(t.checked) : String(t.value);
      }

      function onRootChange(e) {
        if (isRestoring) return;
        var t = e && e.target;
        if (!isTrackableControl(t)) return;
        var hasPre = Object.prototype.hasOwnProperty.call(preGestureById, t.id);
        var prevV = hasPre ? preGestureById[t.id] : undefined;
        delete preGestureById[t.id];
        if (isCheckboxCtrl(t)) dispatchFlag(t.id, Boolean(t.checked), prevV);
        else dispatchField(t.id, String(t.value), prevV);
      }

      function onRootClick(e) {
        if (isRestoring) return;
        var btn = e && e.target && e.target.closest ? e.target.closest("[data-tab]") : null;
        if (!btn) return;
        var nextTab = btn.getAttribute("data-tab");
        if (nextTab) dispatchTab(nextTab);
      }

      function isNativeTextEntryTarget(el) {
        if (!el || !el.tagName) return false;
        if (el.isContentEditable) return true;
        var tag = el.tagName.toLowerCase();
        if (tag === "textarea") return true;
        if (tag === "input") {
          var tp = String(el.type || "text").toLowerCase();
          return tp !== "range" && tp !== "checkbox" && tp !== "radio" && tp !== "button";
        }
        return false;
      }

      function onKeyDown(e) {
        if (!e || e.altKey || !(e.ctrlKey || e.metaKey)) return;
        if (isNativeTextEntryTarget(e.target)) return;
        var k = String(e.key || "");
        if ((k === "z" || k === "Z") && !e.shiftKey) {
          if (store.canUndo()) {
            e.preventDefault();
            undo();
          }
        } else if (k === "y" || k === "Y" || ((k === "z" || k === "Z") && e.shiftKey)) {
          if (store.canRedo()) {
            e.preventDefault();
            redo();
          }
        }
      }

      if (rootScope && typeof rootScope.addEventListener === "function") {
        rootScope.addEventListener("pointerdown", snapshotPreGesture, true);
        rootScope.addEventListener("focusin", snapshotPreGesture, true);
        rootScope.addEventListener("change", onRootChange, false);
        rootScope.addEventListener("click", onRootClick, true);
      }
      if (enableKeys && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("keydown", onKeyDown, false);
      }

      return {
        dispatchField: dispatchField,
        dispatchFlag: dispatchFlag,
        dispatchTab: dispatchTab,
        undo: undo,
        redo: redo,
        canUndo: function () { return store.canUndo(); },
        canRedo: function () { return store.canRedo(); },
        historyDepth: function () { return store.historyDepth(); },
        redoDepth: function () { return store.redoDepth(); },
        getState: function () { return store.getState(); },
        destroy: function () {
          if (rootScope && typeof rootScope.removeEventListener === "function") {
            rootScope.removeEventListener("pointerdown", snapshotPreGesture, true);
            rootScope.removeEventListener("focusin", snapshotPreGesture, true);
            rootScope.removeEventListener("change", onRootChange, false);
            rootScope.removeEventListener("click", onRootClick, true);
          }
          if (enableKeys && typeof window !== "undefined" && typeof window.removeEventListener === "function") {
            window.removeEventListener("keydown", onKeyDown, false);
          }
        }
      };
    }

    // ---- 15. Shared 90-deg Wave Microscope (64x Zero-Crossing + H1..H32 Even/Odd Bars, 16x Attack, 1x Envelope) ----
    var KEYS_WAVE_MICROSCOPE = [
      "analyzeFn", "canvasEl", "containerEl", "defaultZoom", "enableKeys",
      "getGhostCycle", "isActive", "onZoomChange", "sampleRate", "shortcutKey",
      "statsEl", "zoomButtons"
    ];

    function sin16384UiQ10(ph14In) {
      var p = ph14In & 16383;
      var quad = p >>> 12;
      var rem = p & 4095;
      var idx = (quad === 1 || quad === 3) ? (4096 - rem) : rem;
      var i0 = idx >>> 6;
      var frac = idx & 63;
      var v0 = HELIX_SIN_Q64[i0];
      var v1 = HELIX_SIN_Q64[i0 < 64 ? i0 + 1 : 64];
      var mag = v0 + Math.trunc(((v1 - v0) * frac) / 64);
      return mag === 0 ? 0 : (quad >= 2 ? -mag : mag);
    }

    function isqrt53Ui(nIn) {
      var n = Math.trunc(Number(nIn) || 0);
      if (n <= 0) return 0;
      if (n < 4) return 1;
      var x = 1;
      var tmp = n;
      while (tmp >= 4) {
        tmp = Math.trunc(tmp / 4);
        x = x * 2;
      }
      for (var iter = 0; iter < 12; iter++) {
        var nx = Math.trunc((x + Math.trunc(n / x)) / 2);
        if (nx >= x) {
          if (x * x > n) x -= 1;
          else if ((x + 1) * (x + 1) <= n) x += 1;
          return x;
        }
        x = nx;
      }
      return x;
    }

    function analyzeWaveHarmonics32(pcm, optHintFreqTenths, optSampleRate) {
      var sr = Math.max(8000, Math.trunc(optSampleRate || 48000));
      var fsOpt = uiOptResolver ? uiOptResolver("dqf.fourier_synth") : null;
      if (sr === 48000 && fsOpt && fsOpt.ops && typeof fsOpt.ops.analyzeSingleCycleAndHarmonics32 === "function") {
        return fsOpt.ops.analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths);
      }
      var n = pcm ? pcm.length : 0;
      var emptyHarm = new Int32Array(32);
      if (n < 256) {
        return {
          periodSamples: 256,
          estFreqHzTenths: Math.trunc((sr * 10) / 256),
          zeroCrossIdx: 0,
          twoCycleWave: new Int32Array(512),
          harm32Permil: emptyHarm,
          h2ToH1Permil: 0,
          evenBps: 5000,
          oddBps: 5000
        };
      }
      var winStart = Math.min(Math.trunc(n / 4), 4800);
      var winEnd = Math.min(n - 512, winStart + 28000);
      if (winEnd <= winStart + 256) {
        winStart = Math.trunc(n / 8);
        winEnd = Math.max(winStart + 128, n - 64);
      }
      var hintT = optHintFreqTenths > 0 ? Math.max(320, Math.min(12000, Math.trunc(optHintFreqTenths))) : 0;
      var minLag = hintT > 0 ? Math.max(24, Math.min(1500, Math.trunc((sr * 10 * 82) / (hintT * 100)))) : 64;
      var maxLag = hintT > 0 ? Math.max(minLag + 8, Math.min(1600, Math.trunc((sr * 10 * 122) / (hintT * 100)))) : 920;
      maxLag = Math.min(maxLag, Math.max(minLag + 4, Math.trunc((n - winStart) / 3)));

      var bestLag = hintT > 0 ? Math.max(32, Math.min(1400, Math.trunc((sr * 10 + Math.trunc(hintT / 2)) / hintT))) : 256;
      var bestDiff = 9007199254740991;
      var probeCount = 80;
      var probeSpan = Math.max(128, Math.min(4096, winEnd - winStart - maxLag));
      var probeStep = Math.max(1, Math.trunc(probeSpan / probeCount));
      for (var lag = minLag; lag <= maxLag; lag++) {
        var diffAcc = 0;
        for (var p = 0; p < probeCount; p++) {
          var sIdx = winStart + p * probeStep;
          if (sIdx + lag >= n) break;
          var dv = pcm[sIdx] - pcm[sIdx + lag];
          diffAcc += dv < 0 ? -dv : dv;
        }
        var weighted = diffAcc + Math.trunc((diffAcc * lag) / 8192);
        if (weighted < bestDiff) {
          bestDiff = weighted;
          bestLag = lag;
        }
      }

      var zcIdx = winStart;
      var bestSlope = -1;
      var searchLim = Math.min(n - bestLag * 2 - 4, winStart + bestLag * 4);
      for (var i = Math.max(1, winStart); i < searchLim; i++) {
        if (pcm[i - 1] <= 0 && pcm[i] > 0) {
          var slope = pcm[i] - pcm[i - 1];
          if (slope > bestSlope) {
            bestSlope = slope;
            zcIdx = i;
          }
        }
      }

      var twoLen = Math.min(n - zcIdx, bestLag * 2);
      var twoCycle = new Int32Array(Math.max(16, twoLen));
      for (var c = 0; c < twoLen; c++) twoCycle[c] = pcm[zcIdx + c];

      var dftLen = Math.max(16, twoLen);
      var mags = new Int32Array(32);
      var h1Mag = 1;
      var evenEnergy = 0;
      var oddEnergy = 0;
      for (var h = 1; h <= 32; h++) {
        var kBin = h * 2;
        var re = 0;
        var im = 0;
        for (var s = 0; s < dftLen; s++) {
          var ang14 = Math.trunc((s * kBin * 16384) / dftLen) & 16383;
          var sv = Math.trunc(twoCycle[s] / 256);
          re += sv * sin16384UiQ10((ang14 + 4096) & 16383);
          im += sv * sin16384UiQ10(ang14);
        }
        var reS = Math.trunc(re / dftLen);
        var imS = Math.trunc(im / dftLen);
        var magSq = reS * reS + imS * imS;
        var mag = isqrt53Ui(magSq);
        mags[h - 1] = mag;
        if (h === 1) h1Mag = Math.max(1, mag);
        var eTerm = Math.trunc(magSq / 64);
        if ((h & 1) === 0) evenEnergy += eTerm;
        else oddEnergy += eTerm;
      }
      var harmPermil = new Int32Array(32);
      var maxMag = 1;
      for (var m = 0; m < 32; m++) {
        if (mags[m] > maxMag) maxMag = mags[m];
      }
      for (var q = 0; q < 32; q++) {
        harmPermil[q] = Math.min(1000, Math.trunc((mags[q] * 1000 + Math.trunc(maxMag / 2)) / maxMag));
      }
      var totEO = Math.max(1, evenEnergy + oddEnergy);
      var evenBps = Math.min(10000, Math.trunc((evenEnergy * 10000 + Math.trunc(totEO / 2)) / totEO));
      return {
        periodSamples: bestLag,
        estFreqHzTenths: Math.trunc((sr * 10 + Math.trunc(bestLag / 2)) / bestLag),
        zeroCrossIdx: zcIdx,
        twoCycleWave: twoCycle,
        harm32Permil: harmPermil,
        h2ToH1Permil: Math.trunc((mags[1] * 1000 + Math.trunc(h1Mag / 2)) / h1Mag),
        evenBps: evenBps,
        oddBps: 10000 - evenBps
      };
    }

    function mountWaveMicroscope(opts) {
      assertKnownKeys("mountWaveMicroscope", opts, KEYS_WAVE_MICROSCOPE);
      var cfg = opts || {};
      var sr = Math.max(8000, Math.trunc(cfg.sampleRate || 48000));
      var zoomMode = (cfg.defaultZoom === 0 || cfg.defaultZoom === 1 || cfg.defaultZoom === 2) ? cfg.defaultZoom : 2;
      var shortcutKey = cfg.shortcutKey !== undefined ? String(cfg.shortcutKey || "").toLowerCase() : "z";
      var box = cfg.containerEl || null;
      var cv = cfg.canvasEl || null;
      var statsEl = cfg.statsEl || null;
      var zoomBtns = Array.isArray(cfg.zoomButtons)
        ? cfg.zoomButtons
        : (cfg.zoomButtons && typeof cfg.zoomButtons.length === "number" ? Array.prototype.slice.call(cfg.zoomButtons) : []);

      if (box && !cv && typeof document !== "undefined") {
        box.setAttribute("data-dqf-bound", "1");
        box.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">' +
            '<div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">' +
              '<button type="button" class="p-btn mono" data-dqf-bound="1" data-scopezoom="2" style="padding:3px 8px;font-size:11px;">64x Cycle + H32</button>' +
              '<button type="button" class="p-btn mono" data-dqf-bound="1" data-scopezoom="1" style="padding:3px 8px;font-size:11px;">16x Attack</button>' +
              '<button type="button" class="p-btn mono" data-dqf-bound="1" data-scopezoom="0" style="padding:3px 8px;font-size:11px;">1x Envelope</button>' +
            "</div>" +
            '<span class="mono" data-scope-role="stats" style="font-size:11px;color:var(--amber,#fbbf24);">f0 -- Hz | H2/H1 --%</span>' +
          "</div>" +
          '<canvas data-scope-role="canvas" width="640" height="164" style="display:block;width:100%;height:auto;border-radius:8px;background:var(--scope-bg,#030710);border:1px solid var(--border,#1e293b);"></canvas>';
        cv = box.querySelector('[data-scope-role="canvas"]');
        statsEl = statsEl || box.querySelector('[data-scope-role="stats"]');
        zoomBtns = Array.prototype.slice.call(box.querySelectorAll("button[data-scopezoom]"));
      }

      var lastPcmL = null;
      var lastPcmR = null;
      var lastMeta = null;
      var lastAnalysis = null;

      function syncZoomButtons() {
        for (var i = 0; i < zoomBtns.length; i++) {
          var b = zoomBtns[i];
          if (!b || !b.getAttribute) continue;
          var bz = parseInt(b.getAttribute("data-scopezoom"), 10);
          if (b.classList) b.classList.toggle("active", bz === zoomMode);
        }
      }

      function render(pcmL, optPcmR, optMeta) {
        lastPcmL = pcmL || null;
        lastPcmR = optPcmR || null;
        lastMeta = optMeta || null;
        if (!pcmL || !pcmL.length) return null;
        var hintT = lastMeta && lastMeta.hintFreqTenths ? Math.trunc(lastMeta.hintFreqTenths) : 0;
        var cyc = typeof cfg.analyzeFn === "function"
          ? cfg.analyzeFn(pcmL, hintT)
          : analyzeWaveHarmonics32(pcmL, hintT, sr);
        lastAnalysis = cyc;
        var f0Int = Math.trunc((cyc.estFreqHzTenths + 5) / 10);
        var h2Pct = Math.trunc((cyc.h2ToH1Permil + 5) / 10);
        if (statsEl) {
          statsEl.textContent = "f0 " + f0Int + " Hz (" + cyc.periodSamples + " smp) | H2/H1 " + h2Pct + "% | Even " + cyc.evenBps + " / Odd " + cyc.oddBps + " bps";
        }
        if (!cv || typeof cv.getContext !== "function") return cyc;
        var ctx = cv.getContext("2d");
        if (!ctx) return cyc;
        var W = cv.width || 640;
        var H = cv.height || 164;
        var isPaper = (typeof document !== "undefined" && document.body && document.body.classList && document.body.classList.contains("theme-paper"));
        ctx.fillStyle = isPaper ? "#0f172a" : "#030710";
        ctx.fillRect(0, 0, W, H);

        var traceColor = (lastMeta && lastMeta.traceColor) ? String(lastMeta.traceColor) : "#34d399";
        if (zoomMode === 2) {
          var waveH = Math.max(64, H - 58);
          var midW = Math.trunc(waveH / 2);
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, midW); ctx.lineTo(W, midW);
          ctx.moveTo(Math.trunc(W / 2), 4); ctx.lineTo(Math.trunc(W / 2), waveH - 4);
          ctx.moveTo(0, waveH + 2); ctx.lineTo(W, waveH + 2);
          ctx.stroke();

          var ghost = (lastMeta && lastMeta.ghostTwoCycle)
            ? { twoCycleWave: lastMeta.ghostTwoCycle }
            : (typeof cfg.getGhostCycle === "function" ? cfg.getGhostCycle() : null);
          if (ghost && ghost.twoCycleWave && ghost.twoCycleWave.length > 16) {
            var gWave = ghost.twoCycleWave;
            var gLen = gWave.length;
            var gPk = 1;
            for (var gi = 0; gi < gLen; gi++) {
              var gav = gWave[gi] < 0 ? -gWave[gi] : gWave[gi];
              if (gav > gPk) gPk = gav;
            }
            ctx.strokeStyle = "#fbbf2459";
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (var gx = 0; gx < W; gx++) {
              var gIdx = Math.min(gLen - 1, Math.trunc((gx * gLen) / W));
              var gy = midW - Math.trunc((gWave[gIdx] * (midW - 10)) / gPk);
              if (gx === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
            }
            ctx.stroke();
          }

          var twoW = cyc.twoCycleWave;
          var tLen = twoW.length;
          var lPk = 1;
          for (var li = 0; li < tLen; li++) {
            var lav = twoW[li] < 0 ? -twoW[li] : twoW[li];
            if (lav > lPk) lPk = lav;
          }
          if (optPcmR && optPcmR !== pcmL && optPcmR.length >= cyc.zeroCrossIdx + tLen) {
            ctx.strokeStyle = "#fbbf2488";
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (var rx = 0; rx < W; rx++) {
              var rIdx = cyc.zeroCrossIdx + Math.min(tLen - 1, Math.trunc((rx * tLen) / W));
              var ry = midW - Math.trunc((optPcmR[rIdx] * (midW - 10)) / lPk);
              if (rx === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = traceColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (var tx = 0; tx < W; tx++) {
            var tIdx = Math.min(tLen - 1, Math.trunc((tx * tLen) / W));
            var ty = midW - Math.trunc((twoW[tIdx] * (midW - 10)) / lPk);
            if (tx === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
          }
          ctx.stroke();

          var barBaseY = H - 6;
          var maxBarH = Math.max(16, H - waveH - 14);
          var slotW = Math.max(4, Math.trunc((W - 16) / 32));
          var barW = Math.max(3, slotW - 4);
          for (var hIdx = 0; hIdx < 32; hIdx++) {
            var perm = cyc.harm32Permil[hIdx];
            var bh = Math.max(2, Math.trunc((perm * maxBarH) / 1000));
            var bx = 8 + hIdx * slotW;
            var isEvenH = ((hIdx + 1) & 1) === 0;
            ctx.fillStyle = isEvenH ? "#fbbf24" : "#38bdf8";
            ctx.fillRect(bx, barBaseY - bh, barW, bh);
          }
          return cyc;
        }

        var midY = Math.trunc(H / 2);
        var ceil7071 = 5931641;
        var railOff = Math.trunc((ceil7071 * (midY - 8)) / 8388607);
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, midY); ctx.lineTo(W, midY);
        ctx.stroke();

        ctx.strokeStyle = "#fbbf2466";
        ctx.beginPath();
        ctx.moveTo(0, midY - railOff); ctx.lineTo(W, midY - railOff);
        ctx.moveTo(0, midY + railOff); ctx.lineTo(W, midY + railOff);
        ctx.stroke();

        if (zoomMode === 1) {
          var onsetIdx = 0;
          while (onsetIdx < pcmL.length - 1200 && Math.abs(pcmL[onsetIdx]) < 2048) onsetIdx += 1;
          var spanAtk = Math.min(1200, pcmL.length - onsetIdx);
          var pkAtk = 1;
          for (var ai = 0; ai < spanAtk; ai++) {
            var aAbs = Math.abs(pcmL[onsetIdx + ai]);
            if (aAbs > pkAtk) pkAtk = aAbs;
          }
          var normAtk = Math.max(2000000, pkAtk);
          if (optPcmR && optPcmR !== pcmL && optPcmR.length >= onsetIdx + spanAtk) {
            ctx.strokeStyle = "#fbbf2488";
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (var arx = 0; arx < W; arx++) {
              var arPos = onsetIdx + Math.min(spanAtk - 1, Math.trunc((arx * spanAtk) / W));
              var ary = midY - Math.trunc((optPcmR[arPos] * (midY - 10)) / normAtk);
              if (arx === 0) ctx.moveTo(arx, ary); else ctx.lineTo(arx, ary);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = traceColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (var ax = 0; ax < W; ax++) {
            var aPos = onsetIdx + Math.min(spanAtk - 1, Math.trunc((ax * spanAtk) / W));
            var ay = midY - Math.trunc((pcmL[aPos] * (midY - 10)) / normAtk);
            if (ax === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
          }
          ctx.stroke();
          return cyc;
        }

        var n = pcmL.length;
        var pkEnv = 1;
        for (var pi = 0; pi < n; pi++) {
          var pav = pcmL[pi] < 0 ? -pcmL[pi] : pcmL[pi];
          if (pav > pkEnv) pkEnv = pav;
        }
        var envScale = Math.max(2000000, Math.min(8388607, pkEnv < 5931641 ? 8388607 : pkEnv));
        if (optPcmR && optPcmR !== pcmL && optPcmR.length === n) {
          ctx.strokeStyle = "#fbbf2488";
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var erx = 0; erx < W; erx++) {
            var rs0 = Math.trunc((erx * n) / W);
            var ry0 = midY - Math.trunc((optPcmR[rs0] * (midY - 8)) / envScale);
            if (erx === 0) ctx.moveTo(erx, ry0); else ctx.lineTo(erx, ry0);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = traceColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (var x = 0; x < W; x++) {
          var s0 = Math.trunc((x * n) / W);
          var s1 = Math.min(n, Math.max(s0 + 1, Math.trunc(((x + 1) * n) / W)));
          var maxAbs = 0;
          var signedPick = 0;
          var step = Math.max(1, Math.trunc((s1 - s0) / 16));
          for (var k = s0; k < s1; k += step) {
            var v = pcmL[k];
            var av = v < 0 ? -v : v;
            if (av >= maxAbs) { maxAbs = av; signedPick = v; }
          }
          var y = midY - Math.trunc((signedPick * (midY - 8)) / envScale);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        return cyc;
      }

      function setZoom(nextMode, silent) {
        zoomMode = (nextMode === 0 || nextMode === 1 || nextMode === 2) ? nextMode : 2;
        syncZoomButtons();
        if (lastPcmL) render(lastPcmL, lastPcmR, lastMeta);
        if (!silent && typeof cfg.onZoomChange === "function") cfg.onZoomChange(zoomMode);
        return zoomMode;
      }

      function cycleZoom() {
        return setZoom((zoomMode + 2) % 3, false);
      }

      var onZoomClick = function () {
        var z = this && this.getAttribute ? parseInt(this.getAttribute("data-scopezoom"), 10) : 2;
        setZoom(z, false);
      };
      for (var zi = 0; zi < zoomBtns.length; zi++) {
        if (zoomBtns[zi] && typeof zoomBtns[zi].addEventListener === "function") {
          zoomBtns[zi].addEventListener("click", onZoomClick);
        }
      }
      syncZoomButtons();

      var onScopeKey = null;
      if (cfg.enableKeys !== false && shortcutKey && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onScopeKey = function (e) {
          if (e.altKey || e.ctrlKey || e.metaKey || isEditableTarget(e.target)) return;
          if (typeof cfg.isActive === "function" && !cfg.isActive()) return;
          if (String(e.key || "").toLowerCase() === shortcutKey) {
            e.preventDefault();
            cycleZoom();
          }
        };
        window.addEventListener("keydown", onScopeKey);
      }

      return {
        render: render,
        setZoom: setZoom,
        cycleZoom: cycleZoom,
        getZoom: function () { return zoomMode; },
        getLastAnalysis: function () { return lastAnalysis; },
        getCanvas: function () { return cv; },
        unbind: function () {
          for (var j = 0; j < zoomBtns.length; j++) {
            if (zoomBtns[j] && zoomBtns[j].removeEventListener) zoomBtns[j].removeEventListener("click", onZoomClick);
          }
          if (onScopeKey && typeof window !== "undefined") window.removeEventListener("keydown", onScopeKey);
        }
      };
    }

    // ---- 16. Shared 90-deg Transport Strip (Play, Stop, CLASS-36 Click-Free Hot-Splice Loop & 24-Bit WAV Export) ----
    var KEYS_TRANSPORT_STRIP = [
      "abBtn", "containerEl", "dryRun", "exportBtn", "filePrefix", "getBuffer",
      "loopBtn", "onAb", "onStateChange", "playBtn", "sampleRate", "slabSamples",
      "spliceSamples", "stopBtn"
    ];

    function mountTransportStrip(opts) {
      assertKnownKeys("mountTransportStrip", opts, KEYS_TRANSPORT_STRIP);
      var cfg = opts || {};
      var forceDryRun = Boolean(cfg.dryRun);
      var sr = Math.max(8000, Math.trunc(cfg.sampleRate || 48000));
      var slabSamples = Math.max(512, Math.trunc(cfg.slabSamples || 4800));
      var spliceSamples = Math.max(16, Math.trunc(cfg.spliceSamples || 96));
      var filePrefix = String(cfg.filePrefix || "dqf_wave");
      var box = cfg.containerEl || null;

      var playBtn = cfg.playBtn || null;
      var loopBtn = cfg.loopBtn || null;
      var stopBtn = cfg.stopBtn || null;
      var abBtn = cfg.abBtn || null;
      var exportBtn = cfg.exportBtn || null;

      if (box && !playBtn && typeof document !== "undefined") {
        box.setAttribute("data-dqf-bound", "1");
        var abHtml = typeof cfg.onAb === "function"
          ? '<button type="button" class="btn-latch mono" data-dqf-bound="1" data-trans-act="ab">A/B Compare</button>'
          : "";
        box.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
            '<button type="button" class="btn-pri mono" data-dqf-bound="1" data-trans-act="play">Play</button>' +
            '<button type="button" class="btn-sec mono" data-dqf-bound="1" data-trans-act="loop">Loop: Off</button>' +
            '<button type="button" class="btn-stop mono" data-dqf-bound="1" data-trans-act="stop">Stop</button>' +
            abHtml +
            '<button type="button" class="btn-sec mono" data-dqf-bound="1" data-trans-act="export">Export 24b .wav</button>' +
          "</div>";
        playBtn = box.querySelector('[data-trans-act="play"]');
        loopBtn = box.querySelector('[data-trans-act="loop"]');
        stopBtn = box.querySelector('[data-trans-act="stop"]');
        abBtn = box.querySelector('[data-trans-act="ab"]');
        exportBtn = box.querySelector('[data-trans-act="export"]');
      }

      var loopActive = 0;
      var slabsPushed = 0;
      var loopStream = null;
      var loopTimerId = 0;
      var loopCursor = 0;
      var loopCurrentL = null;
      var loopCurrentR = null;
      var loopSpliceOldL = null;
      var loopSpliceOldR = null;
      var loopSpliceOldCursor = 0;
      var loopNeedsHotSplice = 0;
      var lastExportBytes = 0;

      function resolveStereoFrame() {
        var raw = typeof cfg.getBuffer === "function" ? cfg.getBuffer() : null;
        if (!raw) return null;
        if (raw instanceof Int32Array) {
          return { pcmL: raw, pcmR: raw, fileSlug: "tap", sampleRate: sr };
        }
        var pL = raw.pcmL || raw.pcm || null;
        var pR = raw.pcmR || pL;
        if (!pL || !pL.length) return null;
        return {
          pcmL: pL,
          pcmR: (pR && pR.length === pL.length) ? pR : pL,
          fileSlug: String(raw.fileSlug || "tap"),
          sampleRate: Math.max(8000, Math.trunc(raw.sampleRate || sr))
        };
      }

      function syncLoopBtnDom() {
        if (!loopBtn) return;
        var isOn = loopActive === 1;
        var curTxt = String(loopBtn.textContent || "");
        var hasGlyph = curTxt.indexOf("\u27F3") >= 0;
        loopBtn.textContent = isOn ? (hasGlyph ? "\u27F3 Loop: Live" : "Loop: Live") : (hasGlyph ? "\u27F3 Loop: Off" : "Loop: Off");
        if (loopBtn.classList) loopBtn.classList.toggle("active-lens", isOn);
      }

      function emitState(actionName, extra) {
        if (typeof cfg.onStateChange === "function") {
          cfg.onStateChange({
            action: actionName,
            loopActive: loopActive,
            slabsPushed: slabsPushed,
            loopCursor: loopCursor,
            extra: extra || null
          });
        }
      }

      function notifyHotSplice() {
        if (loopActive === 1 && loopCurrentL && loopCurrentL.length > 0) {
          loopSpliceOldL = loopCurrentL;
          loopSpliceOldR = loopCurrentR || loopCurrentL;
          loopSpliceOldCursor = loopCursor;
          loopNeedsHotSplice = 1;
        }
      }

      function stopLoopOnly() {
        loopActive = 0;
        if (loopTimerId) {
          clearInterval(loopTimerId);
          loopTimerId = 0;
        }
        if (loopStream) {
          try { loopStream.stop(); } catch (_) {}
          loopStream = null;
        }
        loopCursor = 0;
        loopCurrentL = null;
        loopCurrentR = null;
        loopSpliceOldL = null;
        loopSpliceOldR = null;
        loopSpliceOldCursor = 0;
        loopNeedsHotSplice = 0;
        syncLoopBtnDom();
      }

      function stop() {
        stopLoopOnly();
        var isVerifyNow = forceDryRun || (typeof DQF.isVerifyPass === "function" && DQF.isVerifyPass());
        var pcmPort = (!isVerifyNow && uiOptResolver) ? uiOptResolver("host.pcm_int24") : null;
        if (pcmPort && pcmPort.ops && typeof pcmPort.ops.stopAll === "function") {
          pcmPort.ops.stopAll();
        }
        emitState("stop", null);
      }

      function pumpLoopSlabs() {
        if (loopActive !== 1 || !loopStream) return 0;
        var fr = resolveStereoFrame();
        if (!fr) return 0;
        var bufL = fr.pcmL;
        var bufR = fr.pcmR;
        loopCurrentL = bufL;
        loopCurrentR = bufR;
        var n = bufL.length;
        var guardPumps = 0;
        while ((loopStream.isHeadless ? (guardPumps < 2) : (loopStream.queuedAheadMs() < (loopNeedsHotSplice === 1 ? 340 : 220))) && guardPumps < 4) {
          guardPumps += 1;
          var slabL = new Int32Array(slabSamples);
          var slabR = new Int32Array(slabSamples);
          var doSplice = (loopNeedsHotSplice === 1 && loopSpliceOldL && loopSpliceOldL.length > 0);
          var oldLen = doSplice ? loopSpliceOldL.length : 1;
          for (var i = 0; i < slabSamples; i++) {
            if (loopCursor >= n) loopCursor = 0;
            var sL = bufL[loopCursor];
            var sR = bufR[loopCursor];
            if (doSplice && i < spliceSamples) {
              var oIdx = (loopSpliceOldCursor + i) % oldLen;
              var oldL = loopSpliceOldL[oIdx];
              var oldR = loopSpliceOldR ? loopSpliceOldR[oIdx] : oldL;
              sL = Math.trunc(((oldL * (spliceSamples - i)) + (sL * i)) / spliceSamples);
              sR = Math.trunc(((oldR * (spliceSamples - i)) + (sR * i)) / spliceSamples);
            }
            slabL[i] = sL;
            slabR[i] = sR;
            loopCursor += 1;
          }
          if (doSplice) {
            loopNeedsHotSplice = 0;
            loopSpliceOldL = null;
            loopSpliceOldR = null;
          }
          loopStream.pushSlabInt24(slabL, slabR);
          slabsPushed += 1;
          if (loopStream.isHeadless) break;
        }
        if (guardPumps > 0) emitState("pump", null);
        return slabsPushed;
      }

      function createHeadlessStreamStub() {
        return {
          isHeadless: true,
          queuedAheadMs: function () { return 0; },
          pushSlabInt24: function () {},
          stop: function () {}
        };
      }

      function toggleLoop() {
        if (loopActive === 1) {
          stopLoopOnly();
          emitState("loop_off", null);
          return 0;
        }
        stop();
        var fr = resolveStereoFrame();
        if (!fr) return 0;
        loopCurrentL = fr.pcmL;
        loopCurrentR = fr.pcmR;
        loopActive = 1;
        loopCursor = 0;
        loopNeedsHotSplice = 0;
        var isVerifyLoop = forceDryRun || (typeof DQF.isVerifyPass === "function" && DQF.isVerifyPass());
        var pcmPort = (!isVerifyLoop && uiOptResolver) ? uiOptResolver("host.pcm_int24") : null;
        loopStream = (pcmPort && pcmPort.ops && typeof pcmPort.ops.createInt24Stream === "function")
          ? pcmPort.ops.createInt24Stream(fr.sampleRate)
          : createHeadlessStreamStub();
        syncLoopBtnDom();
        pumpLoopSlabs();
        if (!loopStream.isHeadless && typeof setInterval === "function") {
          loopTimerId = setInterval(pumpLoopSlabs, 45);
        }
        emitState("loop_on", null);
        return 1;
      }

      function play() {
        if (loopActive === 1) {
          notifyHotSplice();
          pumpLoopSlabs();
          emitState("loop_hot_splice", null);
          return true;
        }
        stop();
        var fr = resolveStereoFrame();
        if (!fr) return false;
        var isVerifyPlay = forceDryRun || (typeof DQF.isVerifyPass === "function" && DQF.isVerifyPass());
        var pcmPort = (!isVerifyPlay && uiOptResolver) ? uiOptResolver("host.pcm_int24") : null;
        if (pcmPort && pcmPort.ops && typeof pcmPort.ops.playInt24 === "function") {
          pcmPort.ops.playInt24(fr.pcmL, fr.pcmR, fr.sampleRate);
        }
        emitState("play", null);
        return true;
      }

      function exportWav(optCustomFilename) {
        var fr = resolveStereoFrame();
        if (!fr) return "";
        var pcmPort = uiOptResolver ? uiOptResolver("host.pcm_int24") : null;
        var filePort = uiOptResolver ? uiOptResolver("host.file_io") : null;
        if (!pcmPort || !pcmPort.ops || typeof pcmPort.ops.encodeWav24Bytes !== "function") return "";
        var packed = pcmPort.ops.encodeWav24Bytes(fr.pcmL, fr.pcmR, fr.sampleRate);
        lastExportBytes = packed && packed.wavBytes ? packed.wavBytes.length : 0;
        var fn = optCustomFilename
          ? String(optCustomFilename)
          : (filePrefix + "_" + fr.fileSlug.replace(/[^A-Za-z0-9_-]/g, "_") + ".wav");
        if (filePort && filePort.ops && typeof filePort.ops.download === "function" && packed && packed.wavBytes) {
          filePort.ops.download(fn, "audio/wav", packed.wavBytes);
        }
        emitState("export_wav", fn);
        return fn;
      }

      var onPlayClick = function () { play(); };
      var onLoopClick = function () { toggleLoop(); };
      var onStopClick = function () { stop(); };
      var onAbClick = function () { if (typeof cfg.onAb === "function") cfg.onAb(); };
      var onExportClick = function () { exportWav(""); };

      if (playBtn && playBtn.addEventListener) playBtn.addEventListener("click", onPlayClick);
      if (loopBtn && loopBtn.addEventListener) loopBtn.addEventListener("click", onLoopClick);
      if (stopBtn && stopBtn.addEventListener) stopBtn.addEventListener("click", onStopClick);
      if (abBtn && abBtn.addEventListener) abBtn.addEventListener("click", onAbClick);
      if (exportBtn && exportBtn.addEventListener) exportBtn.addEventListener("click", onExportClick);

      return {
        play: play,
        stop: stop,
        toggleLoop: toggleLoop,
        notifyHotSplice: notifyHotSplice,
        pumpLoopSlabs: pumpLoopSlabs,
        exportWav: exportWav,
        getState: function () {
          return {
            loopActive: loopActive,
            slabsPushed: slabsPushed,
            loopCursor: loopCursor,
            lastExportBytes: lastExportBytes
          };
        },
        unbind: function () {
          stopLoopOnly();
          if (playBtn && playBtn.removeEventListener) playBtn.removeEventListener("click", onPlayClick);
          if (loopBtn && loopBtn.removeEventListener) loopBtn.removeEventListener("click", onLoopClick);
          if (stopBtn && stopBtn.removeEventListener) stopBtn.removeEventListener("click", onStopClick);
          if (abBtn && abBtn.removeEventListener) abBtn.removeEventListener("click", onAbClick);
          if (exportBtn && exportBtn.removeEventListener) exportBtn.removeEventListener("click", onExportClick);
        }
      };
    }

    var uiApi = {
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
      initTheme: initTheme,
      mountEccStrip: mountEccStrip,
      createOrbitViewport: createOrbitViewport,
      mountPreloadGauge: mountPreloadGauge,
      scoreFuzzyInt: scoreFuzzyInt,
      initViews: initViews,
      ensureAutoPins: ensureAutoPins,
      flashControl: flashControl,
      initPinOverlay: initPinOverlay,
      pinMap: pinMapPublic,
      initShortcuts: initShortcuts,
      bindDualLabels: bindDualLabels,
      initSelfDocSpring: initSelfDocSpring,
      mountFeedbackStrip: mountFeedbackStrip,
      mountCartridgeSlot: mountCartridgeSlot,
      mountPageModules: mountPageModules,
      initWorkspaceUndo: initWorkspaceUndo,
      analyzeWaveHarmonics32: analyzeWaveHarmonics32,
      mountWaveMicroscope: mountWaveMicroscope,
      mountTransportStrip: mountTransportStrip,
      inspectWiringTopology: inspectWiringTopology,
      probeAllSeams: probeAllSeams,
      initDebugInspector: initDebugInspector,
      beginMountScope: beginMountScope,
      assertKnownKeys: assertKnownKeys,
      auditMount: auditMount
    };

    uiMathBrick.ops = uiApi;
    DQF.defineBrick({
      id: "dqf.ui_q64_trig",
      requires: [],
      optional: ["wire.radix5_48", "dqf.wire_ecc", "dqf.s20_damper", "dqf.domain_skin", "dqf.page_cartridge", "ui.lens", "host.storage", "host.clipboard", "host.file_io", "host.pcm_int24", "dqf.fourier_synth", "dqf.music_core", "dqf.music_lattice", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.tone_forge", "dqf.guitar_waveguide"],
      legacyAlias: "ui",
      legacyTarget: uiApi,
      doc: uiMathBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        uiOptResolver = ports.optional;
        return uiMathBrick;
      }
    }, install_ui_studio);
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
