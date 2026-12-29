/* @dqf-generated-from src/dqf/ui_page_layout.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/ui_page_layout.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/ui_page_layout.cart.dqf
 * Bricks (1): dqf.page_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_ui_page_layout(DQF) {
    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }
    var assertOrbitalPort = DQF.assertOrbitalPort;

    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }

    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }

    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }

    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }

    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }

    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }

    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }

    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }

    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.page_cartridge",
        kind: "codec",
        requires: ["z2.p0_quadrature"],
        legacyAlias: "pageCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit PG1 Use-Case-First Page Cartridge Layout & Relevance-Ordering Brick (28672..32767): partitions controls into Zone 1 Above-the-Fold Cockpit, Zone 2 Daily Shapers, and Zone 3 Progressive-Disclosure Cartridge Drawers with 32/32 1-bit PG1 healing.",
          in: "12-bit PG1 spec {archetype, cockpitCapIdx, shaperColsIdx, drawerPolicy, feedbackPlacement, mobileStackFirst} or control relevance manifest",
          out: "Relevance-ordered 3-zone control partitions, zero-float HTML page cartridge skeletons, DOM zone hierarchy audits & 32-bit PG1 patch hex",
          rosettaRef: ["KERNEL", "L01", "S23"],
          title: "12-Bit Use-Case Page Layout & Zone Budget Ranker (PG1)",
          l1: "Allocates {{skin_tap}} to Zone-1 Cockpit, {{conn_tap}} to Zone-2 Shapers, {{mod_tap}} to Zone-3 Drawers, and {{kern_tap}} to Zone-4 Feedback.",
          eq: "code12 = 28672 | archetype | (cap * 8) | (cols * 32) | (drawer * 128) | (fbk * 512) | (mobile * 2048)",
          l3: "Freezes #NN pins during live sessions while surfacing PG1 frequency promotions in Alt+F, sealed with {{ecc_chiral16}}.",
          specRef: "PROC-02",
          patch: {"prefix": "PG1", "base": 28672, "span": 4096, "fields": [["archetype", 3], ["cockpitCapIdx", 2], ["shaperColsIdx", 2], ["drawerPolicy", 2], ["feedbackPlacement", 2], ["mobileStackFirst", 1]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0 (CLASS-09)", "Maintain 4096-state bijection across [28672..32767] and 32/32 MSB-first 1-bit PG1 healing", "Keep Zone 1 focused on primary use-case transport, top everyday dials, and live visual feedback; house raw Chiral16 patch hex inputs in Zone 3 drawers"]
        },
        uiSpec: {"socketKind": "layout_shaper", "title": "PG1 Page Layout & Zone Budget", "patchPrefix": "PG1", "controls": [{"key": "archetype", "label": "Page Archetype", "kind": "select", "offset": 0, "def": 0, "options": [[0, "Studio Composer"], [1, "Solver Workbench"], [2, "Board & Coach"], [3, "Daily Planner"], [4, "Socket Inspector"], [5, "Single-Discipline Note"], [6, "Multi-Cartridge Deck"], [7, "Guided Step Flow"]]}, {"key": "cockpitCapIdx", "label": "Zone-1 Cockpit Cap", "kind": "select", "offset": 1, "def": 1, "options": [[0, "4 Primary Controls"], [1, "5 Primary Controls"], [2, "6 Primary Controls"], [3, "8 Primary Controls"]]}, {"key": "shaperColsIdx", "label": "Zone-2 Shaper Cols", "kind": "select", "offset": 2, "def": 1, "options": [[0, "1 Column"], [1, "2 Columns"], [2, "3 Columns"], [3, "4 Columns"]]}, {"key": "drawerPolicy", "label": "Zone-3 Drawer Mode", "kind": "range", "offset": 3, "min": 0, "max": 3, "def": 0}]},
        datum: function () { return {"archetype": 0, "cockpitCapIdx": 1, "shaperColsIdx": 1, "drawerPolicy": 0, "feedbackPlacement": 0, "mobileStackFirst": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var CEIL_SQ53 = 94906265;
          var PG1_BASE = 28672;
          var PG1_SPAN = 4096;
          var COCKPIT_CAPS_4 = [4, 5, 6, 8];
          var SHAPER_COLS_4 = [1, 2, 3, 4];
          var ARCHETYPE_NAMES_8 = ["0 - Studio Player & Composer (Play + Style/Length + Live Scope)", "1 - Solver & Transducer Workbench (Input + Solve + Output Proof)", "2 - Interactive Board & Coach (Board + Difficulty/New + S20 Review)", "3 - Daily Meal / Habit Planner (Today Plan + Quick Swap + Checklist)", "4 - Signal & Socket Inspector (Target Brick + Probe + Telemetry)", "5 - Single-Discipline App Note (Abstract + Interactive Figure + Proof)", "6 - Multi-Cartridge Deck Hub (App Switcher + Active Stage + Wiring)", "7 - Guided Step-by-Step Flow (Step Goal + Primary Action + Receipt)"];
          var PAGE_PRESETS_4 = [{"id": "music_studio_cockpit", "label": "Music Studio Cockpit (5 Primary Dials + 2-Col Shapers + Collapsed Deep Racks)", "spec": {"archetype": 0, "cockpitCapIdx": 1, "shaperColsIdx": 1, "drawerPolicy": 0, "feedbackPlacement": 0, "mobileStackFirst": 1}}, {"id": "family_daily_planner", "label": "Family Mobile Planner (4 Primary Actions + 1-Col Cards + Sticky Feedback)", "spec": {"archetype": 3, "cockpitCapIdx": 0, "shaperColsIdx": 0, "drawerPolicy": 0, "feedbackPlacement": 2, "mobileStackFirst": 1}}, {"id": "board_coach_arena", "label": "Game & Coach Arena (4 Primary Controls + 2-Col Review + Collapsed Engine Stats)", "spec": {"archetype": 2, "cockpitCapIdx": 0, "shaperColsIdx": 1, "drawerPolicy": 0, "feedbackPlacement": 1, "mobileStackFirst": 1}}, {"id": "engineering_bench_open", "label": "Engineering Socket Bench (8 Primary Controls + 2-Col Shapers + Open Drawers)", "spec": {"archetype": 4, "cockpitCapIdx": 3, "shaperColsIdx": 1, "drawerPolicy": 3, "feedbackPlacement": 0, "mobileStackFirst": 0}}];
          var PG1_ALLOWED_KEYS = {"code": 1, "archetype": 1, "archetypeName": 1, "cockpitCapIdx": 1, "maxCockpitDials": 1, "shaperColsIdx": 1, "shaperColumns": 1, "drawerPolicy": 1, "feedbackPlacement": 1, "mobileStackFirst": 1};
          function crc16Pg1(word16) {
            /* @dqf:L123 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if ((bit !== 0)) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 50531) & 65535);
          }
          function toHex8UpperPg(u32) {
            /* @dqf:L138 [= MESH] */
            var h = ((u32) >>> 0).toString(16).toUpperCase();
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while ((h.length < 8)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              h = ("0" + h);
            }
            return h;
          }
          function escHtmlPg(s) {
            /* @dqf:L148 [= MESH] */
            var raw = String((((s === undefined) || (s === null)) ? "" : s));
            return raw.split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split("\"").join("&quot;");
          }
          function checkPgFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L155 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("PG1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.page_cartridge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodePg12(specIn) {
            /* @dqf:L168 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "PG1.encode");
              if (((cNum < 28672) || (cNum >= 32768))) {
                throw new RangeError((("dqf.page_cartridge.encode: code " + cNum) + " outside [28672..32767]"));
              }
              return cNum;
            }
            if (((specIn === undefined) || (specIn === null))) {
              return (((28672 | 8) | 32) | 2048);
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.page_cartridge.encode: expected PG1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(PG1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.page_cartridge.encode: unknown PG1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "PG1.encode.code");
              if (((cOnly < 28672) || (cOnly >= 32768))) {
                throw new RangeError((("dqf.page_cartridge.encode: code " + cOnly) + " outside [28672..32767]"));
              }
              return cOnly;
            }
            var arch = checkPgFieldInt(specIn, "archetype", 0, 7);
            var cap = checkPgFieldInt(specIn, "cockpitCapIdx", 1, 3);
            var cols = checkPgFieldInt(specIn, "shaperColsIdx", 1, 3);
            var drw = checkPgFieldInt(specIn, "drawerPolicy", 0, 3);
            var fbk = checkPgFieldInt(specIn, "feedbackPlacement", 0, 3);
            var mob = checkPgFieldInt(specIn, "mobileStackFirst", 1, 1);
            var bits12 = (((((arch | (((cap) | 0) << (3))) | (((cols) | 0) << (5))) | (((drw) | 0) << (7))) | (((fbk) | 0) << (9))) | (((mob) | 0) << (11)));
            return (28672 | (bits12 & 4095));
          }
          function decodePg12(codeIn) {
            /* @dqf:L207 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "PG1.decode");
            if (((w < 28672) || (w >= 32768))) {
              throw new RangeError(("dqf.page_cartridge.decode: expected 12-bit PG1 word in [28672..32767], got " + String(codeIn)));
            }
            var b = (w & 4095);
            var arch = (b & 7);
            var cap = ((((b) >>> 0) >>> (3)) & 3);
            var cols = ((((b) >>> 0) >>> (5)) & 3);
            var drw = ((((b) >>> 0) >>> (7)) & 3);
            var fbk = ((((b) >>> 0) >>> (9)) & 3);
            var mob = ((((b) >>> 0) >>> (11)) & 1);
            return { "code": w, "archetype": arch, "archetypeName": ARCHETYPE_NAMES_8[arch], "cockpitCapIdx": cap, "maxCockpitDials": COCKPIT_CAPS_4[cap], "shaperColsIdx": cols, "shaperColumns": SHAPER_COLS_4[cols], "drawerPolicy": drw, "feedbackPlacement": fbk, "mobileStackFirst": mob };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L235 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodePg12(codeOrSpec) : encodePg12(codeOrSpec));
            decodePg12(w);
            var tag = crc16Pg1(w);
            var u32 = (((((((w & 65535)) | 0) << (16)) | (tag & 65535))) >>> 0);
            return ("PG1" + toHex8UpperPg(u32));
          }
          function isHex8Pg(s) {
            /* @dqf:L245 [= MESH] */
            if ((s.length !== 8)) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function unpackAndHealPatchHex(rawHex) {
            /* @dqf:L257 [= MESH] */
            if (((typeof (rawHex)) !== "string")) {
              throw new TypeError("PG1 patch expected string wire (CLASS-39)");
            }
            var clean = rawHex.trim().toUpperCase();
            if ((clean.slice(0, 2) === "0X")) {
              clean = clean.slice(2);
            }
            if ((clean.indexOf("PG1") !== 0)) {
              throw new RangeError("PG1 patch expected PG1 + 8 hex digits");
            }
            clean = clean.slice(3);
            if ((!isHex8Pg(clean))) {
              throw new RangeError("PG1 patch expected PG1 + 8 hex digits");
            }
            var u32 = ((parseInt(clean, 16)) >>> 0);
            var w0 = ((((u32) >>> 0) >>> (16)) & 65535);
            var t0 = (u32 & 65535);
            if ((((w0 >= 28672) && (w0 < 32768)) && (crc16Pg1(w0) === t0))) {
              var dPg0 = decodePg12(w0);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": w0, "spec": dPg0, "decoded": dPg0, "hex": ("PG1" + toHex8UpperPg(u32)) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mask = (((((1) | 0) << ((31 - bit)))) >>> 0);
              var cand = (((u32 ^ mask)) >>> 0);
              var cw = ((((cand) >>> 0) >>> (16)) & 65535);
              var ct = (cand & 65535);
              if ((((cw >= 28672) && (cw < 32768)) && (crc16Pg1(cw) === ct))) {
                var dPgc = decodePg12(cw);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cw, "spec": dPgc, "decoded": dPgc, "hex": ("PG1" + toHex8UpperPg(cand)) };
              }
            }
            throw new RangeError("Unrecoverable multi-bit corruption in PG1 patch hex");
          }
          function decodePgPrimary(codeOrHex) {
            /* @dqf:L294 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodePg12(codeOrHex);
          }
          function endsWithPatchHexIgnoreCase(idStr) {
            /* @dqf:L303 [= MESH] */
            var low = String((idStr || "")).toLowerCase();
            return ((low.length >= 8) && (low.slice((low.length - 8)) === "patchhex"));
          }
          function rankControlsByUseCase(controlsIn, pgCodeOrSpec) {
            /* @dqf:L310 [= MESH] */
            var cfg = (((typeof (pgCodeOrSpec)) === "number") ? decodePg12(pgCodeOrSpec) : decodePg12(encodePg12((pgCodeOrSpec || {}))));
            var list = (Array.isArray(controlsIn) ? controlsIn : []);
            var indexed = [];
            for (var i = 0; i < list.length; i++) {
              var c = (list[i] || {});
              var isHexWire = Boolean((c.isPatchWire || endsWithPatchHexIgnoreCase(c.id)));
              var tier = (isHexWire ? 3 : clampIntV3(((c.tier === undefined) ? 2 : cleanZero(Math.trunc(c.tier))), 1, 3));
              var usage = clampIntV3(((c.usageBps === undefined) ? 5000 : cleanZero(Math.trunc(c.usageBps))), 0, 10000);
              var step = Math.max(0, ((c.workflowOrder === undefined) ? i : cleanZero(Math.trunc(c.workflowOrder))));
              indexed.push({ "id": String((c.id || ("ctrl_" + i))), "label": String(((c.label || c.id) || ("Control " + i))), "role": String((c.role || "dial")), "tier": tier, "usageBps": usage, "workflowOrder": step, "isPatchWire": isHexWire, "origIdx": i });
            }
            (indexed).sort(function (a, b) { return ((a.tier !== b.tier) ? (a.tier - b.tier) : ((a.usageBps !== b.usageBps) ? (b.usageBps - a.usageBps) : ((a.workflowOrder !== b.workflowOrder) ? (a.workflowOrder - b.workflowOrder) : (a.origIdx - b.origIdx)))); });
            var z1Actions = [];
            var z1Dials = [];
            var z2Shapers = [];
            var z3Drawers = [];
            for (var k = 0; k < indexed.length; k++) {
              var item = indexed[k];
              if (((item.tier === 1) && (item.role === "action"))) {
                z1Actions.push(item);
              } else if (((item.tier === 1) && (z1Dials.length < cfg.maxCockpitDials))) {
                z1Dials.push(item);
              } else if (((item.tier <= 2) && (!item.isPatchWire))) {
                z2Shapers.push(item);
              } else {
                z3Drawers.push(item);
              }
            }
            (z1Dials).sort(function (a, b) { return ((a.workflowOrder !== b.workflowOrder) ? (a.workflowOrder - b.workflowOrder) : (b.usageBps - a.usageBps)); });
            return { "pgCode12": cfg.code, "pgHex": packPatchHex(cfg.code), "zone1Actions": z1Actions, "zone1Dials": z1Dials, "zone2Shapers": z2Shapers, "zone3Drawers": z3Drawers };
          }
          function auditPageZones(rootEl) {
            /* @dqf:L379 [= MESH] */
            if (((!rootEl) || ((typeof (rootEl.querySelectorAll)) !== "function"))) {
              return { "ok": true, "headless": true, "zoneCount": 0, "issues": [] };
            }
            var zones = rootEl.querySelectorAll("[data-zone]");
            var issues = [];
            var lastRank = 0;
            var prevPanel = null;
            for (var i = 0; i < zones.length; i++) {
              var zEl = zones[i];
              var curPanel = (((typeof (zEl.closest)) === "function") ? zEl.closest("[id^='tab-'], [data-pg1]") : null);
              if ((curPanel !== prevPanel)) {
                lastRank = 0;
                prevPanel = curPanel;
              }
              var zAttr = String((zEl.getAttribute("data-zone") || ""));
              var rank = ((zAttr.indexOf("1-") === 0) ? 1 : ((zAttr.indexOf("2-") === 0) ? 2 : ((zAttr.indexOf("3-") === 0) ? 3 : 4)));
              if ((((rank < lastRank) && (rank <= 3)) && (lastRank <= 3))) {
                issues.push(((("Zone order inversion: " + zAttr) + " appeared after higher zone ") + lastRank));
              }
              if ((rank === 1)) {
                var hexInputs = zEl.querySelectorAll("input[id$='PatchHex']");
                if ((hexInputs && (hexInputs.length > 0))) {
                  issues.push((("Zone 1 Cockpit contains " + hexInputs.length) + " raw PatchHex input(s); move deep hex wires to Zone 3 drawers"));
                }
              }
              if ((rank <= 3)) {
                lastRank = rank;
              }
            }
            return { "ok": (issues.length === 0), "headless": false, "zoneCount": zones.length, "issues": issues };
          }
          function isTagBoundaryPg(cc) {
            /* @dqf:L414 [= MESH] */
            return (((cc <= 32) || (cc === 62)) || (cc === 47));
          }
          function extractAttrValPg(tagLow, tagRaw, attrLow) {
            /* @dqf:L420 [= MESH] */
            var pos = 0;
            var n = tagLow.length;
            var _wbCap_2 = 4096, _wbCnt_2 = 0;
            while ((pos < n)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var idx = tagLow.indexOf(attrLow, pos);
              if ((idx < 0)) {
                return "";
              }
              var prevOk = ((((idx === 0) || (tagLow.charCodeAt((idx - 1)) <= 32)) || (tagLow.charCodeAt((idx - 1)) === 34)) || (tagLow.charCodeAt((idx - 1)) === 39));
              var p = (idx + attrLow.length);
              var _wbCap_3 = 256, _wbCnt_3 = 0;
              while (((p < n) && (tagLow.charCodeAt(p) <= 32))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                p = (p + 1);
              }
              if (((prevOk && (p < n)) && (tagLow.charCodeAt(p) === 61))) {
                p = (p + 1);
                var _wbCap_4 = 256, _wbCnt_4 = 0;
                while (((p < n) && (tagLow.charCodeAt(p) <= 32))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  p = (p + 1);
                }
                if (((p < n) && ((tagLow.charCodeAt(p) === 34) || (tagLow.charCodeAt(p) === 39)))) {
                  var qCh = tagRaw.charAt(p);
                  var endQ = tagRaw.indexOf(qCh, (p + 1));
                  if ((endQ > p)) {
                    return tagRaw.slice((p + 1), endQ);
                  }
                }
              }
              pos = (idx + attrLow.length);
            }
            return "";
          }
          function stripHtmlRangePg(src, openPatLow, closePatLow) {
            /* @dqf:L447 [= MESH] */
            var cur = String((src || ""));
            var guard = 0;
            var _wbCap_5 = 129, _wbCnt_5 = 0;
            while ((guard < 128)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var low = cur.toLowerCase();
              var sIdx = low.indexOf(openPatLow);
              if ((sIdx < 0)) {
                break;
              }
              if (((openPatLow.charAt(0) === "<") && (openPatLow !== "<!--"))) {
                var afterOpen = (sIdx + openPatLow.length);
                if (((afterOpen < low.length) && (!isTagBoundaryPg(low.charCodeAt(afterOpen))))) {
                  cur = ((cur.slice(0, sIdx) + " ") + cur.slice((sIdx + 1)));
                  guard = (guard + 1);
                  continue;
                }
              }
              var eIdx = low.indexOf(closePatLow, (sIdx + openPatLow.length));
              if ((eIdx < 0)) {
                break;
              }
              cur = ((cur.slice(0, sIdx) + " ") + cur.slice((eIdx + closePatLow.length)));
              guard = (guard + 1);
            }
            return cur;
          }
          function stripTagWithClassPg(src, tagNameLow, clsTokenLow) {
            /* @dqf:L472 [= MESH] */
            var cur = String((src || ""));
            var openTok = ("<" + tagNameLow);
            var closeTok = (("<\/" + tagNameLow) + ">");
            var pos = 0;
            var guard = 0;
            var _wbCap_6 = 65, _wbCnt_6 = 0;
            while ((guard < 64)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var low = cur.toLowerCase();
              var sIdx = low.indexOf(openTok, pos);
              if ((sIdx < 0)) {
                break;
              }
              var gtIdx = low.indexOf(">", sIdx);
              if ((gtIdx < 0)) {
                break;
              }
              var tagLow = low.slice(sIdx, (gtIdx + 1));
              var clsVal = ((" " + extractAttrValPg(tagLow, cur.slice(sIdx, (gtIdx + 1)), "class").toLowerCase()) + " ");
              if ((clsVal.indexOf(((" " + clsTokenLow) + " ")) >= 0)) {
                var eIdx = low.indexOf(closeTok, (gtIdx + 1));
                if ((eIdx >= 0)) {
                  cur = ((cur.slice(0, sIdx) + " ") + cur.slice((eIdx + closeTok.length)));
                  guard = (guard + 1);
                  continue;
                }
              }
              pos = (gtIdx + 1);
              guard = (guard + 1);
            }
            return cur;
          }
          function countControlsInHtml(chunk) {
            /* @dqf:L502 [= MESH] */
            var s = String((chunk || ""));
            var low = s.toLowerCase();
            var n = low.length;
            var total = 0;
            var i = 0;
            var _wbCap_7 = 262144, _wbCnt_7 = 0;
            while ((i < n)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              var lt = low.indexOf("<", i);
              if ((lt < 0)) {
                break;
              }
              var gt = low.indexOf(">", (lt + 1));
              if ((gt < 0)) {
                break;
              }
              var tagLow = low.slice(lt, (gt + 1));
              if (((((tagLow.slice(0, 7) === "<button") && isTagBoundaryPg(tagLow.charCodeAt(7))) || ((tagLow.slice(0, 7) === "<select") && isTagBoundaryPg(tagLow.charCodeAt(7)))) || ((tagLow.slice(0, 9) === "<textarea") && isTagBoundaryPg(tagLow.charCodeAt(9))))) {
                total = (total + 1);
              } else if (((tagLow.slice(0, 6) === "<input") && isTagBoundaryPg(tagLow.charCodeAt(6)))) {
                var tVal = extractAttrValPg(tagLow, s.slice(lt, (gt + 1)), "type").toLowerCase();
                if ((tVal !== "hidden")) {
                  total = (total + 1);
                }
              }
              i = (gt + 1);
            }
            return total;
          }
          function auditHtmlFormat(htmlIn, optSpec) {
            /* @dqf:L531 [= MESH] */
            var cfg = (optSpec || {});
            var maxUndrawered = clampIntV3(((cfg.maxUndrawered === undefined) ? 14 : cleanZero(Math.trunc(cfg.maxUndrawered))), 4, 32);
            var clean = stripHtmlRangePg(htmlIn, "<!--", "-->");
            clean = stripHtmlRangePg(clean, "<script", "<\/script>");
            clean = stripHtmlRangePg(clean, "<style", "<\/style>");
            var bodyOnly = stripTagWithClassPg(clean, "header", "cmd-bar");
            bodyOnly = stripTagWithClassPg(bodyOnly, "nav", "cmd-tabs");
            var lowBody = bodyOnly.toLowerCase();
            var starts = [];
            var scanIdx = 0;
            var _wbCap_8 = 262144, _wbCnt_8 = 0;
            while ((scanIdx < lowBody.length)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var lt = lowBody.indexOf("<", scanIdx);
              if ((lt < 0)) {
                break;
              }
              var gt = lowBody.indexOf(">", (lt + 1));
              if ((gt < 0)) {
                break;
              }
              var tLow = lowBody.slice(lt, (gt + 1));
              var isSecOrDiv = (((tLow.slice(0, 8) === "<section") && isTagBoundaryPg(tLow.charCodeAt(8))) || ((tLow.slice(0, 4) === "<div") && isTagBoundaryPg(tLow.charCodeAt(4))));
              if (isSecOrDiv) {
                var idVal = extractAttrValPg(tLow, bodyOnly.slice(lt, (gt + 1)), "id");
                if (((idVal.slice(0, 4) === "tab-") && (idVal.length > 4))) {
                  starts.push({ "id": idVal, "idx": lt });
                }
              }
              scanIdx = (gt + 1);
            }
            var panels = [];
            if ((starts.length > 0)) {
              for (var s = 0; s < starts.length; s++) {
                var endIdx = (((s + 1) < starts.length) ? starts[(s + 1)].idx : bodyOnly.length);
                var sliceRaw = bodyOnly.slice(starts[s].idx, endIdx);
                var sliceLow = sliceRaw.toLowerCase();
                var mScan = 0;
                var _wbCap_9 = 131072, _wbCnt_9 = 0;
                while ((mScan < sliceLow.length)) {
                  if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                  var mLt = sliceLow.indexOf("<", mScan);
                  if ((mLt < 0)) {
                    break;
                  }
                  var mGt = sliceLow.indexOf(">", (mLt + 1));
                  if ((mGt < 0)) {
                    break;
                  }
                  var mTagLow = sliceLow.slice(mLt, (mGt + 1));
                  var mCls = ((" " + extractAttrValPg(mTagLow, sliceRaw.slice(mLt, (mGt + 1)), "class").toLowerCase()) + " ");
                  if (((mLt > 0) && (mCls.indexOf(" modal-backdrop ") >= 0))) {
                    sliceRaw = sliceRaw.slice(0, mLt);
                    break;
                  }
                  mScan = (mGt + 1);
                }
                panels.push({ "id": starts[s].id, "html": sliceRaw });
              }
            } else {
              var mOpen = lowBody.indexOf("<main");
              var mClose = ((mOpen >= 0) ? lowBody.indexOf("<\/main>", mOpen) : (-1));
              if (((mOpen >= 0) && (mClose > mOpen))) {
                var mGt0 = lowBody.indexOf(">", mOpen);
                panels.push({ "id": "main", "html": ((mGt0 >= 0) ? bodyOnly.slice((mGt0 + 1), mClose) : bodyOnly) });
              } else {
                panels.push({ "id": "main", "html": bodyOnly });
              }
            }
            var hardIssues = [];
            var panelReports = [];
            var convertedCount = 0;
            var compactOkCount = 0;
            var needsConversionCount = 0;
            for (var p = 0; p < panels.length; p++) {
              var pan = panels[p];
              var h = pan.html;
              var hLow = h.toLowerCase();
              var pg1Hex = "";
              var z1 = 0;
              var z2 = 0;
              var z3 = 0;
              var z4 = 0;
              var lastRank = 0;
              var orderOk = true;
              var drawerCount = 0;
              var semanticBtns = 0;
              var dataDocCount = 0;
              var tCursor = 0;
              var _wbCap_10 = 262144, _wbCnt_10 = 0;
              while ((tCursor < hLow.length)) {
                if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                var lt = hLow.indexOf("<", tCursor);
                if ((lt < 0)) {
                  break;
                }
                var gt = hLow.indexOf(">", (lt + 1));
                if ((gt < 0)) {
                  break;
                }
                var tagLow = hLow.slice(lt, (gt + 1));
                var tagRaw = h.slice(lt, (gt + 1));
                if (((tagLow.slice(0, 8) === "<details") && isTagBoundaryPg(tagLow.charCodeAt(8)))) {
                  drawerCount = (drawerCount + 1);
                }
                if ((pg1Hex === "")) {
                  var candPg = extractAttrValPg(tagLow, tagRaw, "data-pg1").toUpperCase();
                  if (((candPg.slice(0, 3) === "PG1") && isHex8Pg(candPg.slice(3)))) {
                    pg1Hex = candPg;
                  }
                }
                var zv = extractAttrValPg(tagLow, tagRaw, "data-zone");
                if ((zv !== "")) {
                  var r = ((zv.indexOf("1-") === 0) ? 1 : ((zv.indexOf("2-") === 0) ? 2 : ((zv.indexOf("3-") === 0) ? 3 : 4)));
                  if ((r === 1)) {
                    z1 = (z1 + 1);
                  } else if ((r === 2)) {
                    z2 = (z2 + 1);
                  } else if ((r === 3)) {
                    z3 = (z3 + 1);
                  } else {
                    z4 = (z4 + 1);
                  }
                  if ((((r < lastRank) && (r <= 3)) && (lastRank <= 3))) {
                    orderOk = false;
                    hardIssues.push((((((pan.id + ": zone order inversion (") + zv) + " after zone ") + lastRank) + ")"));
                  }
                  if ((r <= 3)) {
                    lastRank = r;
                  }
                }
                var clsStr = ((" " + extractAttrValPg(tagLow, tagRaw, "class")) + " ");
                if (((((clsStr.indexOf(" btn-go ") >= 0) || (clsStr.indexOf(" btn-stop ") >= 0)) || (clsStr.indexOf(" btn-latch ") >= 0)) || (clsStr.indexOf(" btn-warn ") >= 0))) {
                  semanticBtns = (semanticBtns + 1);
                }
                var docStr = extractAttrValPg(tagLow, tagRaw, "data-doc").toLowerCase();
                if ((docStr.slice(0, 4) === "dqf.")) {
                  dataDocCount = (dataDocCount + 1);
                }
                tCursor = (gt + 1);
              }
              var undrawered = stripHtmlRangePg(h, "<details", "<\/details>");
              var totalControls = countControlsInHtml(h);
              var undraweredControls = countControlsInHtml(undrawered);
              var exposedHexInputs = 0;
              var uLow = undrawered.toLowerCase();
              var uCur = 0;
              var _wbCap_11 = 262144, _wbCnt_11 = 0;
              while ((uCur < uLow.length)) {
                if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.page_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                var uLt = uLow.indexOf("<input", uCur);
                if ((uLt < 0)) {
                  break;
                }
                var uGt = uLow.indexOf(">", (uLt + 6));
                if ((uGt < 0)) {
                  break;
                }
                if (isTagBoundaryPg(uLow.charCodeAt((uLt + 6)))) {
                  var inpId = extractAttrValPg(uLow.slice(uLt, (uGt + 1)), undrawered.slice(uLt, (uGt + 1)), "id");
                  if (endsWithPatchHexIgnoreCase(inpId)) {
                    exposedHexInputs = (exposedHexInputs + 1);
                  }
                }
                uCur = (uGt + 1);
              }
              if (((z1 > 0) && (exposedHexInputs > 0))) {
                hardIssues.push((((pan.id + ": ") + exposedHexInputs) + " raw *PatchHex input(s) exposed outside Zone-3 <details> drawers"));
              }
              var status = "COMPACT_ARCHETYPE_OK";
              var recs = [];
              if (((!orderOk) || ((z1 > 0) && (exposedHexInputs > 0)))) {
                status = "PG1_ZONE_VIOLATION";
                needsConversionCount = (needsConversionCount + 1);
                recs.push("Restore monotonic 1-cockpit -> 2-shapers -> 3-drawers order and move *PatchHex inputs into Zone-3 <details>.");
              } else if ((z1 > 0)) {
                status = "CONVERTED_PG1";
                convertedCount = (convertedCount + 1);
                if ((!pg1Hex)) {
                  recs.push("Optional: stamp data-pg1=\"PG1...\" on tab root to lock cockpit dial cap.");
                }
              } else if ((((z2 + z3) + z4) > 0)) {
                status = "PARTIAL_PG1";
                needsConversionCount = (needsConversionCount + 1);
                recs.push("Wrap primary transport + top <= 6 everyday controls in data-zone=\"1-cockpit\" and secondary controls in data-zone=\"2-shapers\".");
              } else if (((undraweredControls > maxUndrawered) || (exposedHexInputs > 0))) {
                status = "NEEDS_PG1_CONVERSION";
                needsConversionCount = (needsConversionCount + 1);
                recs.push((("Partition " + undraweredControls) + " undrawered controls into 1-cockpit (<= 6 dials), 2-shapers, and 3-drawers (<details>)."));
                if ((exposedHexInputs > 0)) {
                  recs.push((("Move " + exposedHexInputs) + " raw *PatchHex wire input(s) into a collapsed Zone-3 <details> drawer."));
                }
              } else {
                compactOkCount = (compactOkCount + 1);
              }
              panelReports.push({ "panelId": pan.id, "status": status, "pg1Hex": pg1Hex, "zones": { "z1": z1, "z2": z2, "z3": z3, "z4": z4 }, "totalControls": totalControls, "undraweredControls": undraweredControls, "drawerCount": drawerCount, "exposedHexInputs": exposedHexInputs, "semanticBtns": semanticBtns, "dataDocCount": dataDocCount, "needsConversion": (((status === "PARTIAL_PG1") || (status === "NEEDS_PG1_CONVERSION")) || (status === "PG1_ZONE_VIOLATION")), "recommendations": recs });
            }
            var readyPanels = (convertedCount + compactOkCount);
            var readinessBps = ((panels.length > 0) ? truncDivV3((readyPanels * 10000), panels.length) : 10000);
            return { "ok": (hardIssues.length === 0), "hardIssues": hardIssues, "panelCount": panels.length, "convertedCount": convertedCount, "compactOkCount": compactOkCount, "needsConversionCount": needsConversionCount, "readinessBps": readinessBps, "panels": panelReports };
          }
          function compilePageTemplateHtml(specIn) {
            /* @dqf:L741 [= MESH] */
            var s = (specIn || {});
            var title = escHtmlPg((s.title || "DQF Use-Case Studio"));
            var primaryLabel = escHtmlPg((s.primaryActionLabel || "Run Primary Action"));
            var ranked = rankControlsByUseCase((s.controls || []), (s.pgSpec || PAGE_PRESETS_4[0].spec));
            var cfg = decodePg12(ranked.pgCode12);
            var openAttr = ((cfg.drawerPolicy === 3) ? " open" : "");
            var z1Html = [];
            for (var i = 0; i < ranked.zone1Dials.length; i++) {
              var d = ranked.zone1Dials[i];
              z1Html.push((((((("        <div><label class=\"lbl\" for=\"" + escHtmlPg(d.id)) + "\">") + escHtmlPg(d.label)) + "<\/label><select id=\"") + escHtmlPg(d.id)) + "\"><\/select><\/div>"));
            }
            var z2Html = [];
            for (var j = 0; j < ranked.zone2Shapers.length; j++) {
              var sh = ranked.zone2Shapers[j];
              z2Html.push((((((("      <div><label class=\"lbl\" for=\"" + escHtmlPg(sh.id)) + "\">") + escHtmlPg(sh.label)) + "<\/label><select id=\"") + escHtmlPg(sh.id)) + "\"><\/select><\/div>"));
            }
            var z3Html = [];
            for (var m = 0; m < ranked.zone3Drawers.length; m++) {
              var dr = ranked.zone3Drawers[m];
              z3Html.push((((((("      <div><label class=\"lbl\" for=\"" + escHtmlPg(dr.id)) + "\">") + escHtmlPg(dr.label)) + "<\/label><input type=\"text\" id=\"") + escHtmlPg(dr.id)) + "\" /><\/div>"));
            }
            return [(("<!-- PG1 Page Cartridge Blueprint (" + ranked.pgHex) + ") -->"), (("<section class=\"grid-12\" data-pg1=\"" + ranked.pgHex) + "\">"), "  <!-- ZONE 1: ABOVE-THE-FOLD PRIMARY USE-CASE COCKPIT -->", "  <div class=\"col-12 card\" data-zone=\"1-cockpit\">", "    <div style=\"display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;\">", (("      <h2>" + title) + "<\/h2>"), "      <div style=\"display:flex;gap:6px;flex-wrap:wrap;\">", (("        <button type=\"button\" id=\"btnPrimaryGo\" class=\"btn-go mono\">" + primaryLabel) + "<\/button>"), "        <button type=\"button\" id=\"btnPrimaryStop\" class=\"btn-stop mono\">Stop<\/button>", "        <button type=\"button\" id=\"btnOpenFeedback\" class=\"btn-latch mono\" data-zone=\"4-feedback\">Feedback [Alt+F]<\/button>", "      <\/div>", "    <\/div>", "    <div class=\"row-4 mono\">", z1Html.join("\n"), "    <\/div>", "  <\/div>", "  <!-- ZONE 2: FREQUENT SHAPERS & PRESETS -->", "  <div class=\"col-12 card\" data-zone=\"2-shapers\">", (("    <div class=\"row-" + Math.min(4, Math.max(2, cfg.shaperColumns))) + " mono\">"), z2Html.join("\n"), "    <\/div>", "  <\/div>", "  <!-- ZONE 3: PROGRESSIVE-DISCLOSURE DEEP CARTRIDGE DRAWERS -->", "  <div class=\"col-12 card\" data-zone=\"3-drawers\">", (("    <details class=\"sub dqf-cart-drawer\"" + openAttr) + ">"), "      <summary class=\"mono\">Advanced Cartridge Parameters &amp; Chiral16 Patch Wires<\/summary>", "      <div class=\"row-3 mono\" style=\"margin-top:8px;\">", z3Html.join("\n"), "      <\/div>", "    <\/details>", "  <\/div>", "<\/section>"].join("\n");
          }
          function renderRankedCtrlPg(ctrl, defaultKind) {
            /* @dqf:L803 [= MESH] */
            var cid = escHtmlPg(ctrl.id);
            var clbl = escHtmlPg(ctrl.label);
            if ((ctrl.isPatchWire || (defaultKind === "text"))) {
              return (((((("        <div><label class=\"lbl\" for=\"" + cid) + "\">") + clbl) + "<\/label><input type=\"text\" id=\"") + cid) + "\" class=\"mono\" /><\/div>");
            }
            return (((((("        <div><label class=\"lbl\" for=\"" + cid) + "\">") + clbl) + "<\/label><select id=\"") + cid) + "\" class=\"mono\"><\/select><\/div>");
          }
          function sanitizeSlotIdPg(rawSlot) {
            /* @dqf:L814 [= MESH] */
            var s = String((rawSlot || ""));
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var ok = ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 45));
              out = (out + (ok ? s.charAt(i) : "_"));
            }
            return out;
          }
          function compileModulePageHtml(blueprintIn) {
            /* @dqf:L827 [= MESH] */
            var bp = (blueprintIn || {});
            var secIdAttr = (bp.sectionId ? ((" id=\"" + escHtmlPg(bp.sectionId)) + "\"") : "");
            var title = escHtmlPg((bp.title || "DQF Plug-and-Play Studio"));
            var subtitle = (bp.subtitle ? escHtmlPg(bp.subtitle) : "");
            var goId = escHtmlPg((bp.primaryActionId || "btnPrimaryGo"));
            var primaryLabel = escHtmlPg((bp.primaryActionLabel || "Run Primary Action"));
            var stopId = escHtmlPg((bp.stopActionId || "btnPrimaryStop"));
            var includeFeedback = (bp.includeFeedback !== false);
            var ranked = rankControlsByUseCase((bp.controls || []), (bp.pgSpec || PAGE_PRESETS_4[0].spec));
            var cfg = decodePg12(ranked.pgCode12);
            var openDefault = ((cfg.drawerPolicy === 3) ? " open" : "");
            var basePinCursor = Math.max(20, ((bp.basePinStart === undefined) ? 90 : cleanZero(Math.trunc(bp.basePinStart))));
            var z1ExtraBtns = [];
            for (var a = 0; a < ranked.zone1Actions.length; a++) {
              var act = ranked.zone1Actions[a];
              z1ExtraBtns.push((((("        <button type=\"button\" id=\"" + escHtmlPg(act.id)) + "\" class=\"btn-sec mono\">") + escHtmlPg(act.label)) + "<\/button>"));
            }
            var z1DialsHtml = [];
            for (var i = 0; i < ranked.zone1Dials.length; i++) {
              z1DialsHtml.push(renderRankedCtrlPg(ranked.zone1Dials[i], "select"));
            }
            var z2ShapersHtml = [];
            for (var j = 0; j < ranked.zone2Shapers.length; j++) {
              z2ShapersHtml.push(renderRankedCtrlPg(ranked.zone2Shapers[j], "select"));
            }
            var slotList = (Array.isArray(bp.cartridgeSlots) ? bp.cartridgeSlots : []);
            var z3DrawersHtml = [];
            for (var s = 0; s < slotList.length; s++) {
              var sl = (slotList[s] || {});
              var slotId = sanitizeSlotIdPg((sl.slotId || ("slot_" + s)));
              var sockKind = escHtmlPg((sl.socketKind || "any"));
              var defBid = escHtmlPg((sl.defaultBrickId || ""));
              var slotTitle = escHtmlPg((sl.title || ("Cartridge Module: " + (sl.defaultBrickId || slotId))));
              var slotPin = Math.max(10, ((sl.basePin === undefined) ? (basePinCursor + (s * 10)) : cleanZero(Math.trunc(sl.basePin))));
              var slotOpen = ((sl.open === true) ? " open" : ((sl.open === false) ? "" : openDefault));
              z3DrawersHtml.push(((((((((((((((((("    <details class=\"sub dqf-cart-drawer\"" + slotOpen) + ">\n") + "      <summary class=\"mono\">") + slotTitle) + "<\/summary>\n") + "      <div id=\"dqfModuleSlot_") + escHtmlPg(slotId)) + "\" data-dqf-slot=\"") + escHtmlPg(slotId)) + "\" data-socket-kind=\"") + sockKind) + "\" data-default-brick=\"") + defBid) + "\" data-base-pin=\"") + slotPin) + "\" style=\"margin-top:8px;\"><\/div>\n") + "    <\/details>"));
            }
            if ((ranked.zone3Drawers.length > 0)) {
              var z3Ctrls = [];
              for (var m = 0; m < ranked.zone3Drawers.length; m++) {
                z3Ctrls.push(renderRankedCtrlPg(ranked.zone3Drawers[m], "text"));
              }
              z3DrawersHtml.push((((((((("    <details class=\"sub dqf-cart-drawer\"" + openDefault) + ">\n") + "      <summary class=\"mono\">Advanced Telemetry &amp; Chiral16 Patch Wires<\/summary>\n") + "      <div class=\"row-3 mono\" style=\"margin-top:8px;\">\n") + z3Ctrls.join("\n")) + "\n") + "      <\/div>\n") + "    <\/details>"));
            }
            var lines = [(("<!-- PG1 Plug-and-Play Module Page (" + ranked.pgHex) + ") -->"), (((("<section" + secIdAttr) + " class=\"grid-12\" data-pg1=\"") + ranked.pgHex) + "\">"), "  <!-- ZONE 1: ABOVE-THE-FOLD PRIMARY USE-CASE COCKPIT -->", "  <div class=\"col-12 card\" data-zone=\"1-cockpit\">", "    <div style=\"display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;\">", (((("      <div><h2>" + title) + "<\/h2>") + (subtitle ? (("<div class=\"mono\" style=\"font-size:11px;color:var(--muted);\">" + subtitle) + "<\/div>") : "")) + "<\/div>"), "      <div style=\"display:flex;gap:6px;flex-wrap:wrap;\">", (((("        <button type=\"button\" id=\"" + goId) + "\" class=\"btn-go mono\">") + primaryLabel) + "<\/button>"), (("        <button type=\"button\" id=\"" + stopId) + "\" class=\"btn-stop mono\">Stop<\/button>")];
            for (var eb = 0; eb < z1ExtraBtns.length; eb++) {
              lines.push(z1ExtraBtns[eb]);
            }
            lines.push("      <\/div>");
            lines.push("    <\/div>");
            if ((z1DialsHtml.length > 0)) {
              lines.push("    <div class=\"row-4 mono\">");
              lines.push(z1DialsHtml.join("\n"));
              lines.push("    <\/div>");
            }
            lines.push("  <\/div>");
            if ((z2ShapersHtml.length > 0)) {
              lines.push("  <!-- ZONE 2: FREQUENT SHAPERS & PRESETS -->");
              lines.push("  <div class=\"col-12 card\" data-zone=\"2-shapers\">");
              lines.push((("    <div class=\"row-" + Math.min(4, Math.max(2, cfg.shaperColumns))) + " mono\">"));
              lines.push(z2ShapersHtml.join("\n"));
              lines.push("    <\/div>");
              lines.push("  <\/div>");
            }
            if ((z3DrawersHtml.length > 0)) {
              lines.push("  <!-- ZONE 3: PLUG-IN CARTRIDGE MODULE SLOTS & DEEP HEX DRAWERS -->");
              lines.push("  <div class=\"col-12 card\" data-zone=\"3-drawers\">");
              lines.push(z3DrawersHtml.join("\n"));
              lines.push("  <\/div>");
            }
            if (includeFeedback) {
              lines.push("  <!-- ZONE 4: 1-CLICK FBK1 FEEDBACK & ALT+F WIRING INSPECTOR -->");
              lines.push("  <div class=\"col-12 card\" data-zone=\"4-feedback\">");
              lines.push("    <div data-dqf-feedback-mount=\"1\" style=\"display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;\">");
              lines.push("      <span class=\"mono\" style=\"font-size:11px;color:var(--muted);\">Rate Output or Inspect Live SISO Wiring (Alt+F)<\/span>");
              lines.push("      <button type=\"button\" id=\"btnOpenFeedback\" class=\"btn-latch mono\">Feedback &amp; Wiring [Alt+F]<\/button>");
              lines.push("    <\/div>");
              lines.push("  <\/div>");
            }
            lines.push("<\/section>");
            return lines.join("\n");
          }
          function verifyCompiledBrick() {
            if (!((CEIL_SQ53 === 94906265))) return false;
            for (var c = 28672; c < 32768; c++) {
              if (!((encodePg12(decodePg12(c)) === c))) return false;
            }
            var sample = encodePg12(PAGE_PRESETS_4[0].spec);
            var hx = packPatchHex(sample);
            var rawU = ((parseInt(hx.slice(3), 16)) >>> 0);
            for (var b = 0; b < 32; b++) {
              var bad = ("PG1" + toHex8UpperPg((((rawU ^ (((((1) | 0) << ((31 - b)))) >>> 0))) >>> 0)));
              var h = unpackAndHealPatchHex(bad);
              if (!(((h.healed && (h.healedBit === b)) && (h.hex === hx)))) return false;
            }
            var ranked = rankControlsByUseCase([{ "id": "inpDistPatchHex", "label": "DX1 Hex", "tier": 1, "usageBps": 9900 }, { "id": "selSongDur", "label": "Song Length", "tier": 1, "usageBps": 9200, "workflowOrder": 2 }, { "id": "selGenrePreset", "label": "Style & Genre", "tier": 1, "usageBps": 9600, "workflowOrder": 1 }, { "id": "selFxChorus", "label": "Chorus Depth", "tier": 2, "usageBps": 4200, "workflowOrder": 8 }], sample);
            if (!((((ranked.zone1Dials.length === 2) && (ranked.zone1Dials[0].id === "selGenrePreset")) && (ranked.zone3Drawers.length === 1)))) return false;
            var tpl = compilePageTemplateHtml({ "title": "Test Studio", "controls": [{ "id": "selGenre", "label": "Genre", "tier": 1 }, { "id": "inpDistPatchHex", "label": "DX1 Hex", "tier": 3 }] });
            var audGood = auditHtmlFormat((("<section id=\"tab-main\">" + tpl) + "<\/section>"));
            if (!(((audGood.ok && (audGood.convertedCount === 1)) && (audGood.needsConversionCount === 0)))) return false;
            var legacyControls = [];
            for (var li = 0; li < 16; li++) {
              legacyControls.push((("<button type=\"button\" id=\"b" + li) + "\">B<\/button>"));
            }
            var audLegacy = auditHtmlFormat((("<section id=\"tab-legacy\">" + legacyControls.join("")) + "<\/section>"));
            if (!((audLegacy.ok && (audLegacy.panels[0].status === "NEEDS_PG1_CONVERSION")))) return false;
            var audBadOrder = auditHtmlFormat("<section id=\"tab-bad\"><div data-zone=\"3-drawers\"><\/div><div data-zone=\"1-cockpit\"><\/div><\/section>");
            if (!(((!audBadOrder.ok) && (audBadOrder.panels[0].status === "PG1_ZONE_VIOLATION")))) return false;
            var modHtml = compileModulePageHtml({ "sectionId": "tab-plug", "title": "Plug-and-Play Studio", "controls": [{ "id": "selPrimaryStyle", "label": "Style", "tier": 1, "usageBps": 9800, "workflowOrder": 1 }, { "id": "selQuickPreset", "label": "Preset", "tier": 2, "usageBps": 6500, "workflowOrder": 2 }, { "id": "inpRawPatchHex", "label": "Raw Patch Hex", "tier": 1, "usageBps": 9900 }], "cartridgeSlots": [{ "slotId": "main_fx", "title": "FX1 Studio Rack", "socketKind": "studio_fx", "defaultBrickId": "dqf.fx_rack", "basePin": 90 }] });
            var audMod = auditHtmlFormat(modHtml);
            if (!((((audMod.ok && (audMod.readinessBps === 10000)) && (audMod.convertedCount === 1)) && (modHtml.indexOf("data-dqf-slot=\"main_fx\"") >= 0)))) return false;
            if (!(((tpl.indexOf("data-zone=\"1-cockpit\"") >= 0) && (tpl.indexOf("data-zone=\"3-drawers\"") >= 0)))) return false;
            var badCode = false;
            try {
              decodePg12(32768);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badForeign = false;
            try {
              encodePg12({ "foreignKey": 1 });
            } catch (e2) {
              badForeign = (e2 instanceof TypeError);
            }
            if (!(badForeign)) return false;
            return true;
          }
          var _opsObj = {
            PG1_BASE: PG1_BASE,
            PG1_SPAN: PG1_SPAN,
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
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePg12,
            decode: decodePgPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_ui_page_layout);
    })();

    return DQF;
  }

  install_ui_page_layout._dqfInstallId = "install_ui_page_layout";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_page_layout);
  }
  if (root && root.DQF) {
    root.DQF.install_ui_page_layout = install_ui_page_layout;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_page_layout: install_ui_page_layout };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
