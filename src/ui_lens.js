/* @dqf-generated-from src/dqf/edges/ui_lens.edge.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/edges/ui_lens.edge.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Compiled Bedrock EDGE) from src/dqf/edges/ui_lens.edge.dqf
 * Bricks (1): ui.lens
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_ui_lens(DQF) {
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

    /* @dqf-extern-host L20 ALLOW [document] */
    function hasHostDocument() {
      return typeof document !== "undefined" && Boolean(document);
    }

    /* @dqf-extern-host L24 ALLOW [document] */
    function domFindByIdScoped(rootEl, escId, rawId) {
      if (!rawId || typeof document === "undefined" || !document) return null;
      if (rootEl && rootEl !== document && typeof rootEl.querySelector === "function") {
      return rootEl.querySelector("#" + escId);
      }
      return typeof document.getElementById === "function" ? document.getElementById(rawId) : null;
    }

    /* @dqf-extern-host L32 ALLOW [document] */
    function domSetText(el, txt) {
      if (!el) return 0;
      el.textContent = String(txt);
      return 1;
    }

    /* @dqf-extern-host L38 ALLOW [document] */
    function domSetValue(el, val) {
      if (!el || !("value" in el)) return 0;
      el.value = String(val);
      return 1;
    }

    /* @dqf-extern-host L44 ALLOW [document] */
    function domSetAttr(el, attrName, attrVal) {
      if (!el || typeof el.setAttribute !== "function") return 0;
      el.setAttribute(attrName, String(attrVal));
      return 1;
    }

    /* @dqf-extern-host L50 ALLOW [document] */
    function domToggleClass(el, cls, flag) {
      if (!el || !el.classList || typeof el.classList.toggle !== "function") return 0;
      el.classList.toggle(cls, Boolean(flag));
      return 1;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "ui.lens",
        kind: "stepper",
        requires: [],
        legacyAlias: "uiLens",
        pins: { in: "lens_frame", out: "lens_frame" },
        doc: {
          summary: "Headless reversible UI view-state stepper & declarative DOM patch applier.",
          in: "{ state, intent, reducer, project }",
          out: "{ state, receipt, patch: { textById, valueById, attrById, classToggle } }",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S38"],
          guards: ["Keep stepFwd/stepRev 100% pure & DOM-free so state transitions verify identically in headless Node (document === undefined)."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          function cloneShallowMap(src) {
            /* @dqf:L76 [= MESH] */
            var out = Object.create(null);
            if (((!src) || ((typeof (src)) !== "object"))) {
              return out;
            }
            var keys = Object.keys(src);
            for (var i = 0; i < keys.length; i++) {
              var k = keys[i];
              out[k] = src[k];
            }
            return out;
          }
          function createLensDatum(frameIn) {
            /* @dqf:L91 [= MESH] */
            return { "origin": [0, 0], "rev": 0, "tab": "main", "view": "studio", "fields": Object.create(null), "flags": Object.create(null) };
          }
          function normalizeLensState(st) {
            /* @dqf:L104 [= MESH] */
            var base = ((st && ((typeof (st)) === "object")) ? st : createLensDatum());
            return { "origin": [0, 0], "rev": cleanZero(Math.trunc((base.rev || 0))), "tab": String((base.tab || "main")), "view": String((base.view || "studio")), "fields": cloneShallowMap(base.fields), "flags": cloneShallowMap(base.flags) };
          }
          function defaultProjectPatch(st) {
            /* @dqf:L118 [= MESH] */
            var classToggle = Object.create(null);
            var flagKeys = Object.keys(st.flags);
            for (var i = 0; i < flagKeys.length; i++) {
              var fk = flagKeys[i];
              classToggle[fk] = Boolean(st.flags[fk]);
            }
            return { "tab": st.tab, "view": st.view, "textById": Object.create(null), "valueById": cloneShallowMap(st.fields), "attrById": Object.create(null), "classToggle": classToggle };
          }
          function stepLensFwd(bundle) {
            /* @dqf:L137 [= MESH] */
            var prev = normalizeLensState((bundle ? bundle.state : null));
            var intent = ((bundle && bundle.intent) ? bundle.intent : { "type": "NOOP" });
            var next = normalizeLensState(prev);
            var receipt = { "type": String((intent.type || "NOOP")), "prevRev": prev.rev, "prevTab": null, "prevView": null, "fieldPrev": Object.create(null), "fieldExisted": Object.create(null), "flagPrev": Object.create(null), "flagExisted": Object.create(null), "fullPrev": null };
            var tp = receipt.type;
            if ((tp === "SET_TAB")) {
              receipt.prevTab = prev.tab;
              next.tab = String((intent.tab || prev.tab));
              next.rev = (prev.rev + 1);
            } else if ((tp === "SET_VIEW")) {
              receipt.prevView = prev.view;
              next.view = String((intent.view || prev.view));
              next.rev = (prev.rev + 1);
            } else if ((tp === "SET_FIELD")) {
              var fk = String((intent.key || ""));
              receipt.fieldExisted[fk] = Object.prototype.hasOwnProperty.call(prev.fields, fk);
              receipt.fieldPrev[fk] = prev.fields[fk];
              next.fields[fk] = intent.value;
              next.rev = (prev.rev + 1);
            } else if ((tp === "TOGGLE_FLAG")) {
              var gk = String((intent.key || ""));
              receipt.flagExisted[gk] = Object.prototype.hasOwnProperty.call(prev.flags, gk);
              receipt.flagPrev[gk] = prev.flags[gk];
              next.flags[gk] = ((intent.value !== undefined) ? Boolean(intent.value) : (!prev.flags[gk]));
              next.rev = (prev.rev + 1);
            } else if ((tp === "BATCH")) {
              if ((intent.tab !== undefined)) {
                receipt.prevTab = prev.tab;
                next.tab = String(intent.tab);
              }
              if ((intent.view !== undefined)) {
                receipt.prevView = prev.view;
                next.view = String(intent.view);
              }
              if ((intent.fields && ((typeof (intent.fields)) === "object"))) {
                var bfk = Object.keys(intent.fields);
                for (var i = 0; i < bfk.length; i++) {
                  var k1 = bfk[i];
                  receipt.fieldExisted[k1] = Object.prototype.hasOwnProperty.call(prev.fields, k1);
                  receipt.fieldPrev[k1] = prev.fields[k1];
                  next.fields[k1] = intent.fields[k1];
                }
              }
              if ((intent.flags && ((typeof (intent.flags)) === "object"))) {
                var bgk = Object.keys(intent.flags);
                for (var j = 0; j < bgk.length; j++) {
                  var k2 = bgk[j];
                  receipt.flagExisted[k2] = Object.prototype.hasOwnProperty.call(prev.flags, k2);
                  receipt.flagPrev[k2] = prev.flags[k2];
                  next.flags[k2] = Boolean(intent.flags[k2]);
                }
              }
              next.rev = (prev.rev + 1);
            } else if ((tp === "RESET_DATUM")) {
              receipt.fullPrev = prev;
              next = createLensDatum();
            }
            var projector = ((bundle && ((typeof (bundle.project)) === "function")) ? bundle.project : defaultProjectPatch);
            return { "state": next, "receipt": receipt, "patch": projector(next) };
          }
          function stepLensRev(bundle) {
            /* @dqf:L217 [= MESH] */
            var cur = normalizeLensState((bundle ? bundle.state : null));
            var rc = (bundle ? bundle.receipt : null);
            if ((!rc)) {
              return cur;
            }
            if (rc.fullPrev) {
              return normalizeLensState(rc.fullPrev);
            }
            var prev = normalizeLensState(cur);
            prev.rev = rc.prevRev;
            if (((rc.prevTab !== null) && (rc.prevTab !== undefined))) {
              prev.tab = rc.prevTab;
            }
            if (((rc.prevView !== null) && (rc.prevView !== undefined))) {
              prev.view = rc.prevView;
            }
            var fKeys = Object.keys((rc.fieldExisted || Object.create(null)));
            for (var i = 0; i < fKeys.length; i++) {
              var fk = fKeys[i];
              if (rc.fieldExisted[fk]) {
                prev.fields[fk] = rc.fieldPrev[fk];
              } else {
                (delete (prev.fields)[fk]);
              }
            }
            var gKeys = Object.keys((rc.flagExisted || Object.create(null)));
            for (var j = 0; j < gKeys.length; j++) {
              var gk = gKeys[j];
              if (rc.flagExisted[gk]) {
                prev.flags[gk] = rc.flagPrev[gk];
              } else {
                (delete (prev.flags)[gk]);
              }
            }
            return prev;
          }
          function escapeCssId(rawId) {
            /* @dqf:L257 [= MESH] */
            var s = String((rawId || ""));
            var parts = [];
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var isWord = ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 45));
              if ((!isWord)) {
                parts.push(("\\" + String.fromCharCode(cc)));
              } else {
                parts.push(String.fromCharCode(cc));
              }
            }
            return parts.join("");
          }
          function findByIdScoped(rootEl, id) {
            /* @dqf:L274 [= MESH] */
            if (((!id) || (!hasHostDocument()))) {
              return null;
            }
            var sId = String(id);
            return domFindByIdScoped(rootEl, escapeCssId(sId), sId);
          }
          function applyDomPatch(rootEl, patch) {
            /* @dqf:L284 [= MESH] */
            if (((!patch) || (!hasHostDocument()))) {
              return 0;
            }
            var mutations = 0;
            if (patch.textById) {
              var tk = Object.keys(patch.textById);
              for (var i = 0; i < tk.length; i++) {
                var elT = findByIdScoped(rootEl, tk[i]);
                mutations = (mutations + domSetText(elT, patch.textById[tk[i]]));
              }
            }
            if (patch.valueById) {
              var vk = Object.keys(patch.valueById);
              for (var j = 0; j < vk.length; j++) {
                var elV = findByIdScoped(rootEl, vk[j]);
                mutations = (mutations + domSetValue(elV, patch.valueById[vk[j]]));
              }
            }
            if (patch.attrById) {
              var ak = Object.keys(patch.attrById);
              for (var a = 0; a < ak.length; a++) {
                var elA = findByIdScoped(rootEl, ak[a]);
                var attrs = patch.attrById[ak[a]];
                if (((elA && attrs) && ((typeof (attrs)) === "object"))) {
                  var an = Object.keys(attrs);
                  for (var n = 0; n < an.length; n++) {
                    mutations = (mutations + domSetAttr(elA, an[n], attrs[an[n]]));
                  }
                }
              }
            }
            if (patch.classToggle) {
              var ck = Object.keys(patch.classToggle);
              for (var c = 0; c < ck.length; c++) {
                var pair = ck[c].split(":");
                var elC = findByIdScoped(rootEl, pair[0]);
                var cls = (pair[1] || "active");
                mutations = (mutations + domToggleClass(elC, cls, patch.classToggle[ck[c]]));
              }
            }
            return mutations;
          }
          function lensStoreGetState(frameIn) {
            /* @dqf:L331 [= MESH] */
            return (this)._ctx.curState;
          }
          function lensStoreHistoryDepth(frameIn) {
            /* @dqf:L334 [= MESH] */
            return (this)._ctx.receiptStack.length;
          }
          function lensStoreRedoDepth(frameIn) {
            /* @dqf:L337 [= MESH] */
            return (this)._ctx.redoIntentStack.length;
          }
          function lensStoreCanUndo(frameIn) {
            /* @dqf:L340 [= MESH] */
            return ((this)._ctx.receiptStack.length > 0);
          }
          function lensStoreCanRedo(frameIn) {
            /* @dqf:L343 [= MESH] */
            return ((this)._ctx.redoIntentStack.length > 0);
          }
          function lensStoreProject(frameIn) {
            /* @dqf:L346 [= MESH] */
            var c = (this)._ctx;
            var projFn = c.projector;
            return projFn(c.curState);
          }
          function lensStoreDispatch(intent) {
            /* @dqf:L353 [= MESH] */
            var c = (this)._ctx;
            var res = stepLensFwd({ "state": c.curState, "intent": intent, "project": c.projector });
            c.curState = res.state;
            c.receiptStack.push({ "receipt": res.receipt, "intent": intent });
            if ((c.receiptStack.length > c.maxDepth)) {
              c.receiptStack.shift();
            }
            c.redoIntentStack = [];
            if (c.rootEl) {
              applyDomPatch(c.rootEl, res.patch);
            }
            if (c.onSync) {
              var syncFn = c.onSync;
              syncFn(c.curState, "dispatch", res.receipt);
            }
            return res;
          }
          function lensStoreUndo(frameIn) {
            /* @dqf:L373 [= MESH] */
            var c = (this)._ctx;
            if ((c.receiptStack.length === 0)) {
              return c.curState;
            }
            var entry = c.receiptStack.pop();
            c.redoIntentStack.push(entry.intent);
            c.curState = stepLensRev({ "state": c.curState, "receipt": entry.receipt });
            var projFn = c.projector;
            var patch = projFn(c.curState);
            if (c.rootEl) {
              applyDomPatch(c.rootEl, patch);
            }
            if (c.onSync) {
              var syncFn = c.onSync;
              syncFn(c.curState, "undo", entry.receipt);
            }
            return c.curState;
          }
          function lensStoreRedo(frameIn) {
            /* @dqf:L394 [= MESH] */
            var c = (this)._ctx;
            if ((c.redoIntentStack.length === 0)) {
              return c.curState;
            }
            var intent = c.redoIntentStack.pop();
            var res = stepLensFwd({ "state": c.curState, "intent": intent, "project": c.projector });
            c.curState = res.state;
            c.receiptStack.push({ "receipt": res.receipt, "intent": intent });
            if (c.rootEl) {
              applyDomPatch(c.rootEl, res.patch);
            }
            if (c.onSync) {
              var syncFn = c.onSync;
              syncFn(c.curState, "redo", res.receipt);
            }
            return c.curState;
          }
          function lensStoreResetDatum(frameIn) {
            /* @dqf:L414 [= MESH] */
            var c = (this)._ctx;
            c.receiptStack = [];
            c.redoIntentStack = [];
            var datumFn = c.datumFn;
            c.curState = normalizeLensState((datumFn ? datumFn() : createLensDatum()));
            if (c.rootEl) {
              var projFn = c.projector;
              applyDomPatch(c.rootEl, projFn(c.curState));
            }
            if (c.onSync) {
              var syncFn = c.onSync;
              syncFn(c.curState, "reset", null);
            }
            return c.curState;
          }
          function createLensStore(opts) {
            /* @dqf:L433 [= MESH] */
            var cfg = (opts || {});
            var projector = (((typeof (cfg.project)) === "function") ? cfg.project : defaultProjectPatch);
            var onSync = (((typeof (cfg.onSync)) === "function") ? cfg.onSync : null);
            var datumFn = (((typeof (cfg.datum)) === "function") ? cfg.datum : null);
            var maxDepth = Math.max(8, cleanZero(Math.trunc((cfg.maxHistory || 128))));
            var rootEl = (cfg.rootEl || null);
            var curState = normalizeLensState((datumFn ? datumFn() : createLensDatum()));
            var ctx = { "projector": projector, "onSync": onSync, "datumFn": datumFn, "maxDepth": maxDepth, "rootEl": rootEl, "curState": curState, "receiptStack": [], "redoIntentStack": [] };
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "getState": lensStoreGetState.bind(wrap), "historyDepth": lensStoreHistoryDepth.bind(wrap), "redoDepth": lensStoreRedoDepth.bind(wrap), "canUndo": lensStoreCanUndo.bind(wrap), "canRedo": lensStoreCanRedo.bind(wrap), "project": lensStoreProject.bind(wrap), "dispatch": lensStoreDispatch.bind(wrap), "undo": lensStoreUndo.bind(wrap), "redo": lensStoreRedo.bind(wrap), "resetDatum": lensStoreResetDatum.bind(wrap) };
          }
          function verifyCompiledBrick() {
            var store = createLensStore(null);
            var d0 = JSON.stringify(store.getState());
            store.dispatch({ "type": "SET_TAB", "tab": "widgets" });
            store.dispatch({ "type": "SET_FIELD", "key": "txInput", "value": "open bypass valve" });
            store.dispatch({ "type": "TOGGLE_FLAG", "key": "chkBlind:active" });
            store.dispatch({ "type": "BATCH", "fields": { "txInput": "bleed heat" }, "view": "bench" });
            var d4 = JSON.stringify(store.getState());
            if ((((store.getState().tab !== "widgets") || (store.getState().view !== "bench")) || (store.historyDepth() !== 4))) {
              return false;
            }
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while ((store.historyDepth() > 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("ui.lens: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var detachedUndo = store.undo;
              detachedUndo();
            }
            if (((JSON.stringify(store.getState()) !== d0) || (store.redoDepth() !== 4))) {
              return false;
            }
            var _wbCap_2 = 16, _wbCnt_2 = 0;
            while ((store.redoDepth() > 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("ui.lens: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              store.redo();
            }
            if ((JSON.stringify(store.getState()) !== d4)) {
              return false;
            }
            var _wbCap_3 = 16, _wbCnt_3 = 0;
            while ((store.historyDepth() > 0)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("ui.lens: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var detachedUndo = store.undo;
              detachedUndo();
            }
            return (JSON.stringify(store.getState()) === d0);
            return true;
          }
          var _opsObj = {
            createDatum: createLensDatum,
            applyDomPatch: applyDomPatch,
            createStore: createLensStore
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepLensFwd,
            stepRev: stepLensRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_ui_lens);
    })();

    return DQF;
  }

  install_ui_lens._dqfInstallId = "install_ui_lens";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_lens);
  }
  if (root && root.DQF) {
    root.DQF.install_ui_lens = install_ui_lens;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_lens: install_ui_lens };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
