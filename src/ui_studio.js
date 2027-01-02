/* @dqf-generated-from src/dqf/edges/ui_studio.edge.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/edges/ui_studio.edge.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Compiled Bedrock EDGE) from src/dqf/edges/ui_studio.edge.dqf
 * Bricks (1): dqf.ui_q64_trig
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_ui_studio(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0388033:4264:115:44276";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var isSafeIntV3 = _v3.isSafeIntV3;

    /* @dqf-extern-host L26 ALLOW [DQF] */
    function uiBusCatalog() {
      return typeof DQF.catalog === "function" ? DQF.catalog() : { bricks: [], apps: [], data: [] };
    }

    /* @dqf-extern-host L30 ALLOW [DQF] */
    function uiBusDescribe(entityId) {
      return typeof DQF.describe === "function" ? DQF.describe(entityId) : null;
    }

    /* @dqf-extern-host L34 ALLOW [DQF] */
    function uiBusGetBrickDoc(brickId) {
      return typeof DQF.getBrickDoc === "function" ? DQF.getBrickDoc(brickId) : null;
    }

    /* @dqf-extern-host L38 ALLOW [DQF] */
    function uiBusWiringGraph() {
      return typeof DQF.wiringGraph === "function" ? DQF.wiringGraph() : {};
    }

    /* @dqf-extern-host L42 ALLOW [DQF] */
    function uiBusVerifyBrickSafe(brickId) {
      try {
      var ok = Boolean(typeof DQF.verifyBrick === "function" && DQF.verifyBrick(brickId));
      return { ok: ok, err: "" };
      } catch (err) {
      return { ok: false, err: err && err.message ? err.message : String(err) };
      }
    }

    /* @dqf-extern-host L51 ALLOW [DQF] */
    function uiBusBindPortOpt(callerId, targetId) {
      return typeof DQF.bindPort === "function" ? DQF.bindPort(callerId, targetId, true) : null;
    }

    /* @dqf-extern-host L55 ALLOW [DQF] */
    function uiBusActiveApp() {
      return DQF.activeApp || null;
    }

    /* @dqf-extern-host L59 ALLOW [DQF] */
    function uiBusAuditSignalWiring(targetId) {
      if (typeof DQF.auditSignalWiring === "function") return DQF.auditSignalWiring(targetId, false);
      return { ok: true, entityCount: 0, busCount: 0, chainCount: 0, stateOwnerCount: 0, patchPortCount: 0, faultCount: 0, faults: [] };
    }

    /* @dqf-extern-host L64 ALLOW [DQF] */
    function uiBusFormatWiringAscii(targetId) {
      return (targetId && typeof DQF.formatWiringMapAscii === "function") ? DQF.formatWiringMapAscii(targetId) : "";
    }

    /* @dqf-extern-host L68 ALLOW [DQF] */
    function uiBusEnableSeamTrace(enableFlag, optReset) {
      if (typeof DQF.enableSeamTrace === "function") return DQF.enableSeamTrace(Boolean(enableFlag), Boolean(optReset));
      return { active: false, edgeCount: 0 };
    }

    /* @dqf-extern-host L73 ALLOW [DQF] */
    function uiBusResetSeamTrace() {
      return typeof DQF.resetSeamTrace === "function" ? DQF.resetSeamTrace() : 0;
    }

    /* @dqf-extern-host L77 ALLOW [DQF] */
    function uiBusGetSeamTrace(optScopeId) {
      if (typeof DQF.getSeamTraceReport === "function") return DQF.getSeamTraceReport(optScopeId || "");
      return { active: false, scopeId: "all", registeredEdges: 0, activeEdgeCount: 0, ghostPortCount: 0, totalPinCalls: 0, totalOpsCalls: 0, totalChamberFrames: 0, totalPcmSamples: 0, chamberDutyBps: 0, edges: [], ghostPorts: [], orb09Alerts: [], xx1Lineage: [] };
    }

    /* @dqf-extern-host L82 ALLOW [Date] */
    function uiNowMs() {
      return Date.now();
    }

    /* @dqf-extern-host L86 ALLOW [globalThis, window] */
    function uiRegisterGlobalVerify(fn) {
      var g = typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : null);
      if (typeof fn === "function" && g) g.__DQF_APP_VERIFY__ = fn;
      return fn;
    }

    /* @dqf-extern-host L92 ALLOW [Element] */
    function uiInstallElementListenerStamp(wrapperFn) {
      if (typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.addEventListener === "function" && !Element.prototype.__dqfListenerStamped) {
      Element.prototype.__dqfOrigAddListener = Element.prototype.addEventListener;
      Element.prototype.addEventListener = wrapperFn;
      Element.prototype.__dqfListenerStamped = 1;
      }
    }

    /* @dqf-extern-host L100 ALLOW [Element] */
    function uiCallOrigElemAddListener(el, type, listener, options) {
      return Element.prototype.__dqfOrigAddListener.call(el, type, listener, options);
    }

    /* @dqf-extern-host L104 ALLOW [document] */
    function uiHasDocument() {
      return typeof document !== "undefined" && Boolean(document);
    }

    /* @dqf-extern-host L108 ALLOW [document] */
    function uiHasDocumentQuery() {
      return typeof document !== "undefined" && Boolean(document && document.querySelectorAll);
    }

    /* @dqf-extern-host L112 ALLOW [document] */
    function uiHasDocumentBody() {
      return typeof document !== "undefined" && Boolean(document && document.body && typeof document.createElement === "function");
    }

    /* @dqf-extern-host L116 ALLOW [document] */
    function uiGetDocOrRoot(optRoot) {
      if (optRoot !== undefined) return optRoot;
      return typeof document !== "undefined" ? document : null;
    }

    /* @dqf-extern-host L121 ALLOW [document] */
    function uiIsRealDocument(node) {
      return typeof document !== "undefined" && node === document;
    }

    /* @dqf-extern-host L125 ALLOW [document] */
    function uiGetQueryScope(optRoot) {
      if (optRoot && typeof optRoot.querySelectorAll === "function") return optRoot;
      return (typeof document !== "undefined" && document && typeof document.querySelectorAll === "function") ? document : null;
    }

    /* @dqf-extern-host L130 ALLOW [document] */
    function uiDocQuery(sel) {
      if (typeof document === "undefined" || !document || typeof document.querySelector !== "function") return null;
      try { return document.querySelector(sel); } catch (_e) { return null; }
    }

    /* @dqf-extern-host L135 ALLOW [document] */
    function uiScopeQuerySafe(scope, sel) {
      if (!scope || typeof scope.querySelector !== "function") return null;
      try { return scope.querySelector(sel); } catch (_e) { return null; }
    }

    /* @dqf-extern-host L140 ALLOW [document] */
    function uiDocQueryAll(sel) {
      if (typeof document === "undefined" || !document || typeof document.querySelectorAll !== "function") return [];
      return document.querySelectorAll(sel);
    }

    /* @dqf-extern-host L145 ALLOW [document] */
    function uiDocGetById(idStr) {
      if (!idStr || typeof document === "undefined" || !document || typeof document.getElementById !== "function") return null;
      return document.getElementById(idStr);
    }

    /* @dqf-extern-host L150 ALLOW [document] */
    function uiDocActiveElement() {
      return (typeof document !== "undefined" && document) ? (document.activeElement || null) : null;
    }

    /* @dqf-extern-host L154 ALLOW [document] */
    function uiDocCreateEl(tag) {
      return (typeof document !== "undefined" && document && document.createElement) ? document.createElement(tag) : null;
    }

    /* @dqf-extern-host L158 ALLOW [document] */
    function uiDocAppendBody(el) {
      if (el && typeof document !== "undefined" && document && document.body) document.body.appendChild(el);
    }

    /* @dqf-extern-host L162 ALLOW [document] */
    function uiDocAppendHead(el) {
      if (el && typeof document !== "undefined" && document && document.head) document.head.appendChild(el);
    }

    /* @dqf-extern-host L166 ALLOW [document] */
    function uiDocHasHead() {
      return typeof document !== "undefined" && Boolean(document && document.head);
    }

    /* @dqf-extern-host L170 ALLOW [document] */
    function uiDocBodySetAttr(k, v) {
      if (typeof document !== "undefined" && document && document.body && document.body.setAttribute) {
      document.body.setAttribute(k, v);
      }
    }

    /* @dqf-extern-host L176 ALLOW [document] */
    function uiDocBodyGetAttr(k) {
      if (typeof document !== "undefined" && document && document.body && document.body.getAttribute) {
      return document.body.getAttribute(k) || "";
      }
      return "";
    }

    /* @dqf-extern-host L183 ALLOW [document] */
    function uiDocBodyToggleClass(cls, optForce) {
      if (typeof document !== "undefined" && document && document.body && document.body.classList) {
      if (optForce === undefined) document.body.classList.toggle(cls);
      else document.body.classList.toggle(cls, Boolean(optForce));
      }
    }

    /* @dqf-extern-host L190 ALLOW [document] */
    function uiDocBodyHasClass(cls) {
      return Boolean(typeof document !== "undefined" && document && document.body && document.body.classList && document.body.classList.contains(cls));
    }

    /* @dqf-extern-host L194 ALLOW [document] */
    function uiDocAddListener(type, fn, capture) {
      if (typeof document !== "undefined" && document && typeof document.addEventListener === "function") {
      document.addEventListener(type, fn, Boolean(capture));
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L202 ALLOW [document] */
    function uiDocRemoveListener(type, fn, capture) {
      if (typeof document !== "undefined" && document && typeof document.removeEventListener === "function") {
      document.removeEventListener(type, fn, Boolean(capture));
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L210 ALLOW [document] */
    function uiDomSetHtml(el, htmlStr) {
      if (el) el.innerHTML = htmlStr;
    }

    /* @dqf-extern-host L214 ALLOW [document] */
    function uiDomHasProp(el, propName) {
      return Boolean(el && (propName in el));
    }

    /* @dqf-extern-host L218 ALLOW [document] */
    function uiDomBoundingRect4(el) {
      if (!el || typeof el.getBoundingClientRect !== "function") return [0, 0, 0, 0];
      var r = el.getBoundingClientRect();
      return [Math.round(r.left || 0), Math.round(r.top || 0), Math.round(r.width || 0), Math.round(r.height || 0)];
    }

    /* @dqf-extern-host L224 ALLOW [document] */
    function uiDomBoundingRectTrunc4(el) {
      if (!el || typeof el.getBoundingClientRect !== "function") return [0, 0, 0, 0];
      var r = el.getBoundingClientRect();
      return [Math.trunc(r.left || 0), Math.trunc(r.top || 0), Math.trunc(r.width || 0), Math.trunc(r.height || 0)];
    }

    /* @dqf-extern-host L230 ALLOW [document] */
    function uiDomForceReflow(el) {
      return el ? (el.offsetWidth || 0) : 0;
    }

    /* @dqf-extern-host L234 ALLOW [document] */
    function uiDomScrollIntoView(el, blockMode) {
      if (el && typeof el.scrollIntoView === "function") {
      try { el.scrollIntoView({ block: blockMode, inline: "nearest" }); } catch (_e) {}
      }
    }

    /* @dqf-extern-host L240 ALLOW [document] */
    function uiDomSetPointerCapture(el, ptrId) {
      if (el && ptrId !== null && typeof el.setPointerCapture === "function") {
      try { el.setPointerCapture(ptrId); } catch (_e) {}
      }
    }

    /* @dqf-extern-host L246 ALLOW [document] */
    function uiDomReleasePointerCapture(el, ptrId) {
      if (el && ptrId !== null && typeof el.releasePointerCapture === "function") {
      try { el.releasePointerCapture(ptrId); } catch (_e) {}
      }
    }

    /* @dqf-extern-host L252 ALLOW [Event] */
    function uiFireInputAndChangeEvents(el) {
      if (!el || typeof Event !== "function") return;
      try {
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_e) {}
    }

    /* @dqf-extern-host L260 ALLOW [document, window] */
    function uiViewportSize2(useDocElem, defH) {
      var de = (useDocElem && typeof document !== "undefined" && document) ? document.documentElement : null;
      var vw = (de && de.clientWidth) ? Math.trunc(de.clientWidth) : ((typeof window !== "undefined" && window && window.innerWidth) ? Math.trunc(window.innerWidth) : 1280);
      var vh = (de && de.clientHeight) ? Math.trunc(de.clientHeight) : ((typeof window !== "undefined" && window && window.innerHeight) ? Math.trunc(window.innerHeight) : defH);
      return [vw, vh];
    }

    /* @dqf-extern-host L267 ALLOW [window] */
    function uiWinInnerWidth() {
      return (typeof window !== "undefined" && window && window.innerWidth) ? Math.trunc(window.innerWidth) : 0;
    }

    /* @dqf-extern-host L271 ALLOW [window] */
    function uiWinAddListener(type, fn, capture) {
      if (typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
      if (capture === undefined) window.addEventListener(type, fn);
      else window.addEventListener(type, fn, Boolean(capture));
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L280 ALLOW [window] */
    function uiWinRemoveListener(type, fn, capture) {
      if (typeof window !== "undefined" && window && typeof window.removeEventListener === "function") {
      if (capture === undefined) window.removeEventListener(type, fn);
      else window.removeEventListener(type, fn, Boolean(capture));
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L289 ALLOW [requestAnimationFrame] */
    function uiHasRaf() {
      return typeof requestAnimationFrame === "function";
    }

    /* @dqf-extern-host L293 ALLOW [requestAnimationFrame] */
    function uiReqRaf(fn) {
      return typeof requestAnimationFrame === "function" ? requestAnimationFrame(fn) : 0;
    }

    /* @dqf-extern-host L297 ALLOW [cancelAnimationFrame] */
    function uiCancelRaf(id) {
      if (id && typeof cancelAnimationFrame === "function") cancelAnimationFrame(id);
    }

    /* @dqf-extern-host L301 ALLOW [setTimeout] */
    function uiSetTimeout(fn, ms) {
      return typeof setTimeout === "function" ? setTimeout(fn, ms) : 0;
    }

    /* @dqf-extern-host L305 ALLOW [clearTimeout] */
    function uiClearTimeout(id) {
      if (id && typeof clearTimeout === "function") clearTimeout(id);
    }

    /* @dqf-extern-host L309 ALLOW [setInterval] */
    function uiSetInterval(fn, ms) {
      return typeof setInterval === "function" ? setInterval(fn, ms) : 0;
    }

    /* @dqf-extern-host L313 ALLOW [clearInterval] */
    function uiClearInterval(id) {
      if (id && typeof clearInterval === "function") clearInterval(id);
    }

    /* @dqf-extern-host L317 ALLOW [location] */
    function uiDebugUrlRequested() {
      return Boolean(typeof location !== "undefined" && location && (String(location.search || "").indexOf("debug=1") >= 0 || String(location.hash || "").indexOf("debug") >= 0));
    }

    /* @dqf-extern-host L321 ALLOW [navigator, window] */
    function uiShareOrMailtoFeedback(titleStr, txtStr, mailUri) {
      if (typeof navigator !== "undefined" && navigator && typeof navigator.share === "function") {
      try { navigator.share({ title: titleStr, text: txtStr }); return; } catch (_e) {}
      }
      if (typeof window !== "undefined" && window && window.location) {
      try { window.location.href = mailUri; } catch (_e2) {}
      }
    }

    /* @dqf-extern-host L330 ALLOW [DQF] */
    function uiSafeStoreSet(sPort, key, val) {
      if (sPort && sPort.ops && typeof sPort.ops.set === "function") {
      try { sPort.ops.set(key, val); } catch (_e) {}
      }
    }

    /* @dqf-extern-host L336 ALLOW [DQF] */
    function uiSafeStreamStop(strm) {
      if (strm && typeof strm.stop === "function") {
      try { strm.stop(); } catch (_e) {}
      }
    }

    /* @dqf-extern-host L342 ALLOW [window, document] */
    function uiMountScopeInstall(wFn, dFn, bFn, hFn) {
      if (typeof window === "undefined" || typeof document === "undefined") return null;
      var orig = {
      winAdd: window.addEventListener,
      docAdd: document.addEventListener,
      bodyAppend: document.body ? document.body.appendChild : null,
      headAppend: document.head ? document.head.appendChild : null
      };
      window.addEventListener = wFn;
      document.addEventListener = dFn;
      if (orig.bodyAppend && document.body) document.body.appendChild = bFn;
      if (orig.headAppend && document.head) document.head.appendChild = hFn;
      return orig;
    }

    /* @dqf-extern-host L357 ALLOW [window, document] */
    function uiMountScopeRestore(orig) {
      if (!orig || typeof window === "undefined" || typeof document === "undefined") return;
      window.addEventListener = orig.winAdd;
      document.addEventListener = orig.docAdd;
      if (orig.bodyAppend && document.body) document.body.appendChild = orig.bodyAppend;
      if (orig.headAppend && document.head) document.head.appendChild = orig.headAppend;
    }

    /* @dqf-extern-host L365 ALLOW [window, document] */
    function uiMountScopeCallOrig(orig, slotIdx, a0, a1, a2) {
      if (slotIdx === 0) return orig.winAdd.call(window, a0, a1, a2);
      if (slotIdx === 1) return orig.docAdd.call(document, a0, a1, a2);
      if (slotIdx === 2) return orig.bodyAppend.call(document.body, a0);
      return orig.headAppend.call(document.head, a0);
    }

    uiInstallElementListenerStamp(stampedElemAddListener);

    function stampedElemAddListener(type, listener, options) {
      /* @dqf:L373 [= MESH] */
      var el = (this);
      if (((el && (el.nodeType === 1)) && ((typeof (el.setAttribute)) === "function"))) {
        if ((((((type === "click") || (type === "pointerdown")) || (type === "mousedown")) || (type === "change")) || (type === "input"))) {
          el.setAttribute("data-dqf-bound", "1");
        }
      }
      return uiCallOrigElemAddListener(el, type, listener, options);
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.ui_q64_trig",
        kind: "stepper",
        requires: ["dqf.ui_math_q64"],
        optional: ["dqf.feedback_seal", "wire.radix5_48", "dqf.wire_ecc", "dqf.s20_damper", "dqf.domain_skin", "dqf.page_cartridge", "ui.lens", "host.storage", "host.clipboard", "host.file_io", "host.pcm_int24", "dqf.fourier_synth", "dqf.music_core", "dqf.music_lattice", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.tone_forge", "dqf.guitar_waveguide"],
        pins: { in: "angle_u8", out: "angle_u8" },
        doc: {
          summary: "256-step discrete quarter-wave integer sine/cosine rotor (HELIX_SIN_Q64), 3D projector & over-center spring stepper.",
          in: "0..255 discrete angle tick",
          out: "90 deg stepped discrete angle ((ang +/- 64) & 255) & scale-1024 integer projection",
          rosettaRef: ["KERNEL", "L01", "S25"],
          guards: ["Pass optRunVerify=false inside inspectWiringTopology self-checks to prevent recursive verify() re-entrancy (CLASS-07).", "Query optional shell popovers via class/attribute selectors rather than literal getElementById so AN-01..03 pass NO_MISSING_DOM_ID (CLASS-08).", "Keep shared src/*.js 100% free of Extended_Pictographic emojis so single-discipline AN-01..03 Application Notes stay emoji-free (CLASS-09)."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var mathPort = ports["dqf.ui_math_q64"];
          var _optRef_fbkOpt = null;
          function _getOpt_fbkOpt() {
            if (_optRef_fbkOpt !== null) return _optRef_fbkOpt;
            _optRef_fbkOpt = ports.optional("dqf.feedback_seal");
            return _optRef_fbkOpt;
          }
          var fbkOpt = {
            get: _getOpt_fbkOpt,
            get ops() { var p = _getOpt_fbkOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fbkOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fbkOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fbkOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fbkOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_r5Opt = null;
          function _getOpt_r5Opt() {
            if (_optRef_r5Opt !== null) return _optRef_r5Opt;
            _optRef_r5Opt = ports.optional("wire.radix5_48");
            return _optRef_r5Opt;
          }
          var r5Opt = {
            get: _getOpt_r5Opt,
            get ops() { var p = _getOpt_r5Opt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Opt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Opt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Opt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Opt(); return p ? p.stepRev : null; }
          };
          var _optRef_wireEccOpt = null;
          function _getOpt_wireEccOpt() {
            if (_optRef_wireEccOpt !== null) return _optRef_wireEccOpt;
            _optRef_wireEccOpt = ports.optional("dqf.wire_ecc");
            return _optRef_wireEccOpt;
          }
          var wireEccOpt = {
            get: _getOpt_wireEccOpt,
            get ops() { var p = _getOpt_wireEccOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wireEccOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wireEccOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wireEccOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wireEccOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_s20Opt = null;
          function _getOpt_s20Opt() {
            if (_optRef_s20Opt !== null) return _optRef_s20Opt;
            _optRef_s20Opt = ports.optional("dqf.s20_damper");
            return _optRef_s20Opt;
          }
          var s20Opt = {
            get: _getOpt_s20Opt,
            get ops() { var p = _getOpt_s20Opt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_s20Opt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_s20Opt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_s20Opt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_s20Opt(); return p ? p.stepRev : null; }
          };
          var _optRef_skinOpt = null;
          function _getOpt_skinOpt() {
            if (_optRef_skinOpt !== null) return _optRef_skinOpt;
            _optRef_skinOpt = ports.optional("dqf.domain_skin");
            return _optRef_skinOpt;
          }
          var skinOpt = {
            get: _getOpt_skinOpt,
            get ops() { var p = _getOpt_skinOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_skinOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_skinOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_skinOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_skinOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_pageOpt = null;
          function _getOpt_pageOpt() {
            if (_optRef_pageOpt !== null) return _optRef_pageOpt;
            _optRef_pageOpt = ports.optional("dqf.page_cartridge");
            return _optRef_pageOpt;
          }
          var pageOpt = {
            get: _getOpt_pageOpt,
            get ops() { var p = _getOpt_pageOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_pageOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_pageOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_pageOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_pageOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_lensOpt = null;
          function _getOpt_lensOpt() {
            if (_optRef_lensOpt !== null) return _optRef_lensOpt;
            _optRef_lensOpt = ports.optional("ui.lens");
            return _optRef_lensOpt;
          }
          var lensOpt = {
            get: _getOpt_lensOpt,
            get ops() { var p = _getOpt_lensOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lensOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lensOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lensOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lensOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_storageOpt = null;
          function _getOpt_storageOpt() {
            if (_optRef_storageOpt !== null) return _optRef_storageOpt;
            _optRef_storageOpt = ports.optional("host.storage");
            return _optRef_storageOpt;
          }
          var storageOpt = {
            get: _getOpt_storageOpt,
            get ops() { var p = _getOpt_storageOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_storageOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_storageOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_storageOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_storageOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_clipOpt = null;
          function _getOpt_clipOpt() {
            if (_optRef_clipOpt !== null) return _optRef_clipOpt;
            _optRef_clipOpt = ports.optional("host.clipboard");
            return _optRef_clipOpt;
          }
          var clipOpt = {
            get: _getOpt_clipOpt,
            get ops() { var p = _getOpt_clipOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_clipOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_clipOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_clipOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_clipOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_fileOpt = null;
          function _getOpt_fileOpt() {
            if (_optRef_fileOpt !== null) return _optRef_fileOpt;
            _optRef_fileOpt = ports.optional("host.file_io");
            return _optRef_fileOpt;
          }
          var fileOpt = {
            get: _getOpt_fileOpt,
            get ops() { var p = _getOpt_fileOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fileOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fileOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fileOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fileOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_pcmOpt = null;
          function _getOpt_pcmOpt() {
            if (_optRef_pcmOpt !== null) return _optRef_pcmOpt;
            _optRef_pcmOpt = ports.optional("host.pcm_int24");
            return _optRef_pcmOpt;
          }
          var pcmOpt = {
            get: _getOpt_pcmOpt,
            get ops() { var p = _getOpt_pcmOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_pcmOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_pcmOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_pcmOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_pcmOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_fsOpt = null;
          function _getOpt_fsOpt() {
            if (_optRef_fsOpt !== null) return _optRef_fsOpt;
            _optRef_fsOpt = ports.optional("dqf.fourier_synth");
            return _optRef_fsOpt;
          }
          var fsOpt = {
            get: _getOpt_fsOpt,
            get ops() { var p = _getOpt_fsOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fsOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fsOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fsOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fsOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_musicCoreOpt = null;
          function _getOpt_musicCoreOpt() {
            if (_optRef_musicCoreOpt !== null) return _optRef_musicCoreOpt;
            _optRef_musicCoreOpt = ports.optional("dqf.music_core");
            return _optRef_musicCoreOpt;
          }
          var musicCoreOpt = {
            get: _getOpt_musicCoreOpt,
            get ops() { var p = _getOpt_musicCoreOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_musicCoreOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_musicCoreOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_musicCoreOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_musicCoreOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_musicLatOpt = null;
          function _getOpt_musicLatOpt() {
            if (_optRef_musicLatOpt !== null) return _optRef_musicLatOpt;
            _optRef_musicLatOpt = ports.optional("dqf.music_lattice");
            return _optRef_musicLatOpt;
          }
          var musicLatOpt = {
            get: _getOpt_musicLatOpt,
            get ops() { var p = _getOpt_musicLatOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_musicLatOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_musicLatOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_musicLatOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_musicLatOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_distOpt = null;
          function _getOpt_distOpt() {
            if (_optRef_distOpt !== null) return _optRef_distOpt;
            _optRef_distOpt = ports.optional("dqf.distortion_cartridge");
            return _optRef_distOpt;
          }
          var distOpt = {
            get: _getOpt_distOpt,
            get ops() { var p = _getOpt_distOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_distOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_distOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_distOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_distOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_fxOpt = null;
          function _getOpt_fxOpt() {
            if (_optRef_fxOpt !== null) return _optRef_fxOpt;
            _optRef_fxOpt = ports.optional("dqf.fx_rack");
            return _optRef_fxOpt;
          }
          var fxOpt = {
            get: _getOpt_fxOpt,
            get ops() { var p = _getOpt_fxOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fxOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fxOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fxOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fxOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_tfOpt = null;
          function _getOpt_tfOpt() {
            if (_optRef_tfOpt !== null) return _optRef_tfOpt;
            _optRef_tfOpt = ports.optional("dqf.tone_forge");
            return _optRef_tfOpt;
          }
          var tfOpt = {
            get: _getOpt_tfOpt,
            get ops() { var p = _getOpt_tfOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_tfOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_tfOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_tfOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_tfOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_gwOpt = null;
          function _getOpt_gwOpt() {
            if (_optRef_gwOpt !== null) return _optRef_gwOpt;
            _optRef_gwOpt = ports.optional("dqf.guitar_waveguide");
            return _optRef_gwOpt;
          }
          var gwOpt = {
            get: _getOpt_gwOpt,
            get ops() { var p = _getOpt_gwOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_gwOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_gwOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_gwOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_gwOpt(); return p ? p.stepRev : null; }
          };
          var KEYS_INIT_THEME = ["buttonEl", "defaultTheme", "enableShortcuts", "formatLabel", "onChange", "shortcutKey", "storageKey"];
          var KEYS_MOUNT_ECC = ["byteBoxes", "containerEl", "emptyMessage", "enableKeys", "getFallbackHex", "getHex", "healBtn", "healFn", "initialHex", "isActive", "maxBytes", "nextBtn", "onUpdate", "prevBtn", "setHex"];
          var KEYS_ORBIT_VP = ["canvasEl", "centerOffsetY", "enableKeys", "initialPitch", "initialYaw", "isActive", "maxPitch", "minPitch", "onDraw", "pitchStepKey", "yawStepKey"];
          var KEYS_PRELOAD_GAUGE = ["ceilingBps", "containerEl", "title"];
          var KEYS_INIT_VIEWS = ["buttons", "defaultView", "enableShortcuts", "onChange", "storageKey"];
          var KEYS_INIT_PIN = ["buttonEl", "enableShortcuts", "initialOpen", "onChange", "rootEl", "viewCtrl"];
          var KEYS_INIT_SHORTCUTS = ["commands", "enableDebugInspector", "enableSlash", "onExecute", "paletteBtnEl", "pinCtrl", "shortcutsTableBodyEl", "viewCtrl"];
          var KEYS_INIT_DEBUG = ["appId", "buttonEl", "enableShortcuts", "initialOpen", "shortcutKey", "storagePrefix"];
          var KEYS_FEEDBACK_STRIP = ["appSlug", "containerEl", "emailTo", "onCopy", "onUpdate", "sections", "storageKey", "title"];
          var KEYS_CARTRIDGE_SLOT = ["allowBricks", "basePin", "containerEl", "defaultBrickId", "hideSlotHeader", "hideSwitcher", "onChange", "onShareHash", "pinCtrl", "slotId", "socketKind", "springDocs"];
          var KEYS_WORKSPACE_UNDO = ["enableShortcuts", "maxHistory", "onRestore", "rootEl"];
          var KEYS_PAGE_MODULES = ["basePinStart", "cartridgeSlots", "onSlotChange", "onSlotShareHash", "pgSpec", "pinCtrl", "rootEl", "springDocs"];
          var KEYS_WAVE_MICROSCOPE = ["analyzeFn", "canvasEl", "containerEl", "defaultZoom", "enableKeys", "getGhostCycle", "isActive", "onZoomChange", "sampleRate", "shortcutKey", "statsEl", "zoomButtons"];
          var KEYS_TRANSPORT_STRIP = ["abBtn", "containerEl", "dryRun", "exportBtn", "filePrefix", "getBuffer", "loopBtn", "onAb", "onStateChange", "playBtn", "sampleRate", "slabSamples", "spliceSamples", "stopBtn"];
          function stepUiTrigFwd(ang) {
            /* @dqf:L461 [= MESH] */
            return mathPort.stepFwd(ang);
          }
          function stepUiTrigRev(ang) {
            /* @dqf:L464 [= MESH] */
            return mathPort.stepRev(ang);
          }
          function sin256(step) {
            /* @dqf:L467 [= MESH] */
            return mathPort.ops.sin256(step);
          }
          function cos256(step) {
            /* @dqf:L470 [= MESH] */
            return mathPort.ops.cos256(step);
          }
          function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
            /* @dqf:L473 [= MESH] */
            return mathPort.ops.project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy);
          }
          function polyRing256(ctx, cx, cy, rad, segments) {
            /* @dqf:L476 [= MESH] */
            var segs = Math.max(8, cleanZero(Math.trunc(segments)));
            var step = Math.max(1, truncDivV3(256, segs));
            ctx.beginPath();
            for (var i = 0; i <= segs; i++) {
              var ang = (i * step);
              var px = (cx + cleanZero(Math.trunc(((rad * cos256(ang))) / 1024)));
              var py = (cy + cleanZero(Math.trunc(((rad * sin256(ang))) / 1024)));
              if ((i === 0)) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            }
            ctx.stroke();
          }
          function polyDot(ctx, cx, cy, rad, fillStyle) {
            /* @dqf:L491 [= MESH] */
            ctx.fillStyle = fillStyle;
            ctx.beginPath();
            for (var i = 0; i < 12; i++) {
              var ang = cleanZero(Math.trunc(((i * 256)) / 12));
              var px = (cx + cleanZero(Math.trunc(((rad * cos256(ang))) / 1024)));
              var py = (cy + cleanZero(Math.trunc(((rad * sin256(ang))) / 1024)));
              if ((i === 0)) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            }
            ctx.closePath();
            ctx.fill();
          }
          function stepSpringRecoil(posPx, velPx) {
            /* @dqf:L506 [= MESH] */
            return mathPort.ops.stepSpringRecoil(posPx, velPx);
          }
          function fmtPctFromBps(bps) {
            /* @dqf:L509 [= MESH] */
            return mathPort.ops.fmtPctFromBps(bps);
          }
          function escapeCsvCell(val) {
            /* @dqf:L512 [= MESH] */
            return mathPort.ops.escapeCsvCell(val);
          }
          function escapeTsvCell(val) {
            /* @dqf:L515 [= MESH] */
            return mathPort.ops.escapeTsvCell(val);
          }
          function formatDelimitedTable(headers, rows, sep) {
            /* @dqf:L518 [= MESH] */
            return mathPort.ops.formatDelimitedTable(headers, rows, sep);
          }
          function scoreFuzzyInt(queryRaw, targetRaw) {
            /* @dqf:L521 [= MESH] */
            return mathPort.ops.scoreFuzzyInt(queryRaw, targetRaw);
          }
          function padPin2(rawPin) {
            /* @dqf:L524 [= MESH] */
            return mathPort.ops.padPin2(rawPin);
          }
          function pinZoneFromNum(num) {
            /* @dqf:L527 [= MESH] */
            return mathPort.ops.pinZoneFromNum(num);
          }
          function sin16384UiQ10(ph14In) {
            /* @dqf:L530 [= MESH] */
            return mathPort.ops.sin16384UiQ10(ph14In);
          }
          function isqrt53Ui(nIn) {
            /* @dqf:L533 [= MESH] */
            return mathPort.ops.isqrt53Ui(nIn);
          }
          function analyzeWaveHarmonics32(pcm, optHintFreqTenths, optSampleRate) {
            /* @dqf:L536 [= MESH] */
            var sr = Math.max(8000, cleanZero(Math.trunc((optSampleRate || 48000))));
            var fp = fsOpt.get();
            if (((((sr === 48000) && fp) && fp.ops) && ((typeof (fp.ops.analyzeSingleCycleAndHarmonics32)) === "function"))) {
              return fp.ops.analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths);
            }
            return mathPort.ops.analyzeWaveHarmonics32(pcm, optHintFreqTenths, optSampleRate);
          }
          function escUiHtml(strIn) {
            /* @dqf:L548 [= MESH] */
            var s = String((strIn || ""));
            var parts = [];
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((cc === 38)) {
                parts.push("&amp;");
              } else if ((cc === 60)) {
                parts.push("&lt;");
              } else if ((cc === 62)) {
                parts.push("&gt;");
              } else if ((cc === 34)) {
                parts.push("&quot;");
              } else {
                parts.push(String.fromCharCode(cc));
              }
            }
            return parts.join("");
          }
          function collapseUiSpaces(strIn) {
            /* @dqf:L564 [= MESH] */
            var s = String((strIn || ""));
            var parts = [];
            var prevSp = true;
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((cc <= 32) || (cc === 160))) {
                if ((!prevSp)) {
                  parts.push(" ");
                  prevSp = true;
                }
              } else {
                parts.push(String.fromCharCode(cc));
                prevSp = false;
              }
            }
            return parts.join("").trim();
          }
          function sanitizeUiSlug(strIn, repChar) {
            /* @dqf:L585 [= MESH] */
            var s = String((strIn || ""));
            var parts = [];
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var ok = ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 45));
              if (ok) {
                parts.push(String.fromCharCode(cc));
              } else if (repChar) {
                parts.push(repChar);
              }
            }
            return parts.join("");
          }
          function sanitizeMermaidId(raw) {
            /* @dqf:L599 [= MESH] */
            var s = String((raw || ""));
            var parts = ["N_"];
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var ok = (((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95));
              parts.push((ok ? String.fromCharCode(cc) : "_"));
            }
            return parts.join("");
          }
          function escapeCssIdUi(rawId) {
            /* @dqf:L612 [= MESH] */
            var s = String((rawId || ""));
            var parts = [];
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var ok = ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 45));
              if ((!ok)) {
                parts.push(("\\" + String.fromCharCode(cc)));
              } else {
                parts.push(String.fromCharCode(cc));
              }
            }
            return parts.join("");
          }
          function copyNodeListToArray(listIn) {
            /* @dqf:L626 [= MESH] */
            var out = [];
            if (((!listIn) || ((typeof (listIn.length)) !== "number"))) {
              return out;
            }
            for (var i = 0; i < listIn.length; i++) {
              out.push(listIn[i]);
            }
            return out;
          }
          function uiReadStore(key, fallbackVal) {
            /* @dqf:L638 [= MESH] */
            if ((!key)) {
              return fallbackVal;
            }
            var sp = storageOpt.get();
            if (((sp && sp.ops) && ((typeof (sp.ops.get)) === "function"))) {
              return sp.ops.get(key, fallbackVal);
            }
            return ((uiMemStore[key] !== undefined) ? uiMemStore[key] : fallbackVal);
          }
          function uiWriteStore(key, val) {
            /* @dqf:L649 [= MESH] */
            if ((!key)) {
              return;
            }
            uiMemStore[key] = val;
            uiSafeStoreSet(storageOpt.get(), key, val);
          }
          function uiCopyText(txt) {
            /* @dqf:L657 [= MESH] */
            var cp = clipOpt.get();
            if (((cp && cp.ops) && ((typeof (cp.ops.copy)) === "function"))) {
              cp.ops.copy(txt);
              return true;
            }
            return false;
          }
          function downloadCsv(filename, headers, rows) {
            /* @dqf:L668 [= MESH] */
            var csv = formatDelimitedTable(headers, rows, ",");
            var fp = fileOpt.get();
            if (((fp && fp.ops) && ((typeof (fp.ops.download)) === "function"))) {
              fp.ops.download((filename || "dqf_export.csv"), "text/csv;charset=utf-8", ("\ufeff" + csv));
            }
            return csv;
          }
          function copyTsv(headers, rows, onDone) {
            /* @dqf:L679 [= MESH] */
            var tsv = formatDelimitedTable(headers, rows, "\t");
            var rowCount = (Array.isArray(rows) ? rows.length : 0);
            var ok = uiCopyText(tsv);
            if (((typeof (onDone)) === "function")) {
              onDone(tsv, rowCount, ok);
            }
            return tsv;
          }
          function tblExpRunCsvCtx(c) {
            /* @dqf:L692 [= MESH] */
            var getFn = c.getTable;
            var spec = (getFn() || {});
            var fname = (spec.filename || "dqf_table.csv");
            var rows = (spec.rows || []);
            var csv = downloadCsv(fname, (spec.headers || []), rows);
            var expFn = c.cfg.onExport;
            if (((typeof (expFn)) === "function")) {
              expFn("csv", rows.length, fname);
            }
            return csv;
          }
          function tblExpOnTsvDone(tsv, count, ok) {
            /* @dqf:L706 [= MESH] */
            var c = (this);
            var expFn = c.cfg.onExport;
            if (((typeof (expFn)) === "function")) {
              expFn("tsv", count, (ok ? "clipboard" : "fallback"));
            }
          }
          function tblExpRunTsvCtx(c) {
            /* @dqf:L715 [= MESH] */
            var getFn = c.getTable;
            var spec = (getFn() || {});
            return copyTsv((spec.headers || []), (spec.rows || []), tblExpOnTsvDone.bind(c));
          }
          function onTblExpCsvClick(frameIn) {
            /* @dqf:L722 [= MESH] */
            return tblExpRunCsvCtx((this));
          }
          function onTblExpTsvClick(frameIn) {
            /* @dqf:L725 [= MESH] */
            return tblExpRunTsvCtx((this));
          }
          function onTblExpKey(e) {
            /* @dqf:L728 [= MESH] */
            var c = (this);
            if ((((!e.altKey) || e.ctrlKey) || e.metaKey)) {
              return;
            }
            if (((e.key === "e") || (e.key === "E"))) {
              e.preventDefault();
              tblExpRunCsvCtx(c);
            } else if (((e.key === "c") || (e.key === "C"))) {
              e.preventDefault();
              tblExpRunTsvCtx(c);
            }
          }
          function tblExpMethodCsv(frameIn) {
            /* @dqf:L741 [= MESH] */
            return tblExpRunCsvCtx((this)._ctx);
          }
          function tblExpMethodTsv(frameIn) {
            /* @dqf:L744 [= MESH] */
            return tblExpRunTsvCtx((this)._ctx);
          }
          function tblExpMethodUnbind(frameIn) {
            /* @dqf:L747 [= MESH] */
            var c = (this)._ctx;
            if (c.keyHandler) {
              uiWinRemoveListener("keydown", c.keyHandler, undefined);
              c.keyHandler = null;
            }
          }
          function bindTableExport(opts) {
            /* @dqf:L756 [= MESH] */
            var cfg = (opts || {});
            if (((typeof (cfg.getTable)) !== "function")) {
              throw new Error("DQF.ui.bindTableExport requires a getTable() provider.");
            }
            var ctx = { "cfg": cfg, "getTable": cfg.getTable, "keyHandler": null };
            if ((cfg.csvButton && ((typeof (cfg.csvButton.addEventListener)) === "function"))) {
              cfg.csvButton.addEventListener("click", onTblExpCsvClick.bind(ctx));
            }
            if ((cfg.tsvButton && ((typeof (cfg.tsvButton.addEventListener)) === "function"))) {
              cfg.tsvButton.addEventListener("click", onTblExpTsvClick.bind(ctx));
            }
            if ((cfg.enableShortcuts !== false)) {
              var kh = onTblExpKey.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.keyHandler = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "exportCsv": tblExpMethodCsv.bind(wrap), "copyTsv": tblExpMethodTsv.bind(wrap), "unbind": tblExpMethodUnbind.bind(wrap) };
          }
          function registerHeadlessVerify(fn) {
            /* @dqf:L785 [= MESH] */
            return uiRegisterGlobalVerify(fn);
          }
          function isEditableTarget(el) {
            /* @dqf:L789 [= MESH] */
            var tag = ((el && el.tagName) ? String(el.tagName).toLowerCase() : "");
            return ((((tag === "input") || (tag === "textarea")) || (tag === "select")) || Boolean((el && el.isContentEditable)));
          }
          function assertKnownKeys(fnName, opts, allowedList) {
            /* @dqf:L796 [= MESH] */
            if (((!opts) || ((typeof (opts)) !== "object"))) {
              return;
            }
            var keys = Object.keys(opts);
            for (var i = 0; i < keys.length; i++) {
              var k = keys[i];
              if ((allowedList.indexOf(k) < 0)) {
                throw new Error((((((("DQF.ui." + fnName) + ": unknown option key '") + k) + "' (allowed: ") + allowedList.join(", ")) + ")."));
              }
            }
          }
          function auditMount(optRoot) {
            /* @dqf:L809 [= MESH] */
            if ((!uiHasDocumentQuery())) {
              return { "ok": true, "headless": true, "faults": [], "docCount": 0, "boundDocCount": 0, "legacyTierCount": 0, "buttonCount": 0, "boundButtonCount": 0 };
            }
            var scope = uiGetQueryScope(optRoot);
            var faults = [];
            var docNodes = scope.querySelectorAll("[data-doc]");
            var boundDocs = 0;
            for (var i = 0; i < docNodes.length; i++) {
              if ((docNodes[i].getAttribute("data-dqf-grip-bound") === "1")) {
                boundDocs = (boundDocs + 1);
                if (docNodes[i].getAttribute("title")) {
                  faults.push(("DOC_HOST_NATIVE_TITLE_LEAK:" + (docNodes[i].getAttribute("data-doc") || "?")));
                }
              } else {
                faults.push(("UNBOUND_DATA_DOC:" + (docNodes[i].getAttribute("data-doc") || "?")));
              }
            }
            var gripTitles = scope.querySelectorAll(".dqf-pull-grip[title]");
            if ((gripTitles.length > 0)) {
              faults.push(("DOC_GRIP_NATIVE_TITLE_LEAK:" + String(gripTitles.length)));
            }
            var legacyTiers = scope.querySelectorAll(".studio-only, .bench-only");
            if ((legacyTiers.length > 0)) {
              faults.push(("LEGACY_VIEW_TIER_CLASS:" + String(legacyTiers.length)));
            }
            var skinSel = (scope.querySelector("[id='hdrSkinSelect']") || uiDocQuery("[id='hdrSkinSelect']"));
            var skinTerms = scope.querySelectorAll("[data-dqf-term], [data-dqf-op]");
            if (((skinSel && (skinTerms.length > 0)) && ((!skinSel.options) || (skinSel.options.length < 2)))) {
              faults.push("UNBOUND_SKIN_SELECT");
            }
            var actApp = uiBusActiveApp();
            var isPlaygroundDiag = Boolean(((actApp && (actApp.id === "app.ui_playground")) || scope.querySelector("[id='tab-sockets']")));
            var slotNodes = scope.querySelectorAll("[data-dqf-slot]");
            for (var sn = 0; sn < slotNodes.length; sn++) {
              var skAttr = String((slotNodes[sn].getAttribute("data-socket-kind") || "")).trim();
              var sName = (slotNodes[sn].getAttribute("data-dqf-slot") || ("slot#" + String(sn)));
              if (((!skAttr) || ((skAttr === "any") && (!isPlaygroundDiag)))) {
                faults.push(("UNKEYED_SOCKET_KIND:" + sName));
              }
            }
            var btnNodes = scope.querySelectorAll("button");
            var boundBtns = 0;
            for (var b = 0; b < btnNodes.length; b++) {
              var btn = btnNodes[b];
              var bIdent = (((btn.id || btn.getAttribute("data-pin")) || String((btn.textContent || "")).trim().slice(0, 24)) || ("btn#" + String(b)));
              if ((!btn.getAttribute("type"))) {
                faults.push(("BUTTON_MISSING_TYPE:" + bIdent));
              }
              var isBound = (((((btn.disabled || (btn.getAttribute("data-static") === "1")) || (btn.getAttribute("data-dqf-bound") === "1")) || ((typeof (btn.onclick)) === "function")) || Boolean(btn.getAttribute("onclick"))) || Boolean((btn.closest && btn.closest("[data-dqf-bound='1']"))));
              if (isBound) {
                boundBtns = (boundBtns + 1);
              } else {
                faults.push(("UNBOUND_BUTTON:" + bIdent));
              }
            }
            return { "ok": (faults.length === 0), "faults": faults, "docCount": docNodes.length, "boundDocCount": boundDocs, "legacyTierCount": legacyTiers.length, "buttonCount": btnNodes.length, "boundButtonCount": boundBtns };
          }
          function themeFormatBtnText(c, t) {
            /* @dqf:L886 [= MESH] */
            var fmtFn = c.cfg.formatLabel;
            if (((typeof (fmtFn)) === "function")) {
              return fmtFn(t);
            }
            var title = ((t === "paper") ? "Paper" : "Obsidian");
            var keyHint = (c.shortcutKey ? ((" [Alt+" + c.shortcutKey.toUpperCase()) + "]") : "");
            return (("Theme: " + title) + keyHint);
          }
          function themeApplyCtx(c, nextTheme, silent) {
            /* @dqf:L895 [= MESH] */
            c.curTheme = ((nextTheme === "paper") ? "paper" : "obsidian");
            uiDocBodyToggleClass("theme-paper", (c.curTheme === "paper"));
            uiDocBodyToggleClass("theme-obsidian", (c.curTheme === "obsidian"));
            uiDocBodySetAttr("data-theme", c.curTheme);
            if (c.cfg.buttonEl) {
              c.cfg.buttonEl.textContent = themeFormatBtnText(c, c.curTheme);
            }
            if (c.storageKey) {
              uiWriteStore(c.storageKey, c.curTheme);
            }
            var chgFn = c.cfg.onChange;
            if (((!silent) && ((typeof (chgFn)) === "function"))) {
              chgFn(c.curTheme);
            }
            return c.curTheme;
          }
          function themeToggleCtx(c) {
            /* @dqf:L914 [= MESH] */
            return themeApplyCtx(c, ((c.curTheme === "paper") ? "obsidian" : "paper"), false);
          }
          function onThemeBtnClick(frameIn) {
            /* @dqf:L917 [= MESH] */
            themeToggleCtx((this));
          }
          function onThemeKeyDown(e) {
            /* @dqf:L920 [= MESH] */
            var c = (this);
            if ((((!e.altKey) || e.ctrlKey) || e.metaKey)) {
              return;
            }
            if ((String((e.key || "")).toLowerCase() === c.shortcutKey)) {
              e.preventDefault();
              themeToggleCtx(c);
            }
          }
          function themeMethodGet(frameIn) {
            /* @dqf:L930 [= MESH] */
            return (this)._ctx.curTheme;
          }
          function themeMethodSet(t, silent) {
            /* @dqf:L933 [= MESH] */
            return themeApplyCtx((this)._ctx, t, Boolean(silent));
          }
          function themeMethodToggle(frameIn) {
            /* @dqf:L936 [= MESH] */
            return themeToggleCtx((this)._ctx);
          }
          function themeMethodUnbind(frameIn) {
            /* @dqf:L939 [= MESH] */
            var c = (this)._ctx;
            if (((c.onBtnClick && c.cfg.buttonEl) && c.cfg.buttonEl.removeEventListener)) {
              c.cfg.buttonEl.removeEventListener("click", c.onBtnClick);
            }
            if (c.onKeyDown) {
              uiWinRemoveListener("keydown", c.onKeyDown, undefined);
            }
          }
          function initTheme(opts) {
            /* @dqf:L950 [= MESH] */
            assertKnownKeys("initTheme", opts, KEYS_INIT_THEME);
            var cfg = (opts || {});
            var storageKey = ((cfg.storageKey !== undefined) ? String(cfg.storageKey) : "dqf_workbench_theme_v1");
            var defaultTheme = ((cfg.defaultTheme === "paper") ? "paper" : "obsidian");
            var shortcutKey = ((cfg.shortcutKey !== undefined) ? String((cfg.shortcutKey || "")).toLowerCase() : "m");
            var curTheme = defaultTheme;
            if (storageKey) {
              var saved = uiReadStore(storageKey, null);
              if (((saved === "paper") || (saved === "obsidian"))) {
                curTheme = saved;
              }
            }
            var ctx = { "cfg": cfg, "storageKey": storageKey, "shortcutKey": shortcutKey, "curTheme": curTheme, "onBtnClick": null, "onKeyDown": null };
            themeApplyCtx(ctx, curTheme, true);
            if ((cfg.buttonEl && ((typeof (cfg.buttonEl.addEventListener)) === "function"))) {
              ctx.onBtnClick = onThemeBtnClick.bind(ctx);
              cfg.buttonEl.addEventListener("click", ctx.onBtnClick);
            }
            if (((cfg.enableShortcuts !== false) && shortcutKey)) {
              var kh = onThemeKeyDown.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onKeyDown = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "getTheme": themeMethodGet.bind(wrap), "setTheme": themeMethodSet.bind(wrap), "toggle": themeMethodToggle.bind(wrap), "unbind": themeMethodUnbind.bind(wrap) };
          }
          function isHexCharUi(cc) {
            /* @dqf:L986 [= MESH] */
            return ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)));
          }
          function isAllHexStrUi(s) {
            /* @dqf:L989 [= MESH] */
            if ((s.length === 0)) {
              return false;
            }
            for (var i = 0; i < s.length; i++) {
              if ((!isHexCharUi(s.charCodeAt(i)))) {
                return false;
              }
            }
            return true;
          }
          function parseWireHexForStrip(rawStr) {
            /* @dqf:L998 [= MESH] */
            var clean = String((rawStr || "")).trim();
            var low4 = clean.slice(0, 4).toLowerCase();
            if ((((clean.length === 16) && (low4 === "0xr5")) && isAllHexStrUi(clean.slice(4)))) {
              var bodyR5 = clean.slice(4);
              var bR5 = new Uint8Array(6);
              for (var i = 0; i < 6; i++) {
                bR5[i] = parseInt(bodyR5.slice((i * 2), ((i * 2) + 2)), 16);
              }
              return { "prefix": "0xR5", "bytes": bR5, "isR5": true };
            }
            if (((((clean.length >= 4) && ((clean.length & 1) === 0)) && (clean.slice(0, 2) === "0x")) && isAllHexStrUi(clean.slice(2)))) {
              var body = clean.slice(2);
              var n = (((body.length) >>> 0) >>> (1));
              var b = new Uint8Array(n);
              for (var j = 0; j < n; j++) {
                b[j] = parseInt(body.slice((j * 2), ((j * 2) + 2)), 16);
              }
              return { "prefix": "0x", "bytes": b, "isR5": false };
            }
            return null;
          }
          function encodeStripBytesHex(prefix, bytes) {
            /* @dqf:L1022 [= MESH] */
            var out = [];
            for (var i = 0; i < bytes.length; i++) {
              out.push(((bytes[i] & 255)).toString(16).padStart(2, "0"));
            }
            return ((prefix || "0x") + out.join(""));
          }
          function eccReadHexCtx(c) {
            /* @dqf:L1031 [= MESH] */
            var getFn = c.cfg.getHex;
            if (((typeof (getFn)) === "function")) {
              return String((getFn() || "")).trim();
            }
            return String((c.internalHex || "")).trim();
          }
          function eccWriteHexCtx(c, nextHex) {
            /* @dqf:L1038 [= MESH] */
            c.internalHex = String((nextHex || ""));
            var setFn = c.cfg.setHex;
            if (((typeof (setFn)) === "function")) {
              setFn(c.internalHex);
            }
          }
          function eccRenderCtx(c, optHex) {
            /* @dqf:L1045 [= MESH] */
            var raw = ((optHex !== undefined) ? String((optHex || "")).trim() : eccReadHexCtx(c));
            var parsed = parseWireHexForStrip(raw);
            var box = c.cfg.containerEl;
            if ((!box)) {
              return parsed;
            }
            if ((!parsed)) {
              uiDomSetHtml(box, (("<span style=\"font-size:10px;color:var(--muted,#6b7280);\">" + c.emptyMsg) + "<\/span>"));
              return null;
            }
            var bytes = parsed.bytes;
            var lim = Math.min(bytes.length, c.maxBytes);
            var html = [];
            for (var bIdx = 0; bIdx < lim; bIdx++) {
              if (c.byteBoxes) {
                var bHex = ((bytes[bIdx] & 255)).toString(16).toUpperCase().padStart(2, "0");
                html.push((((("<div class=\"byte-box\"><div class=\"byte-hdr\"><span>B" + String(bIdx)) + "<\/span><span>0x") + bHex) + "<\/span><\/div><div class=\"byte-bits\">"));
              }
              for (var bit = 7; bit >= 0; bit--) {
                var gBit = ((bIdx * 8) + (7 - bit));
                var val = ((((bytes[bIdx]) >>> 0) >>> (bit)) & 1);
                var cls = ("bit-cell" + ((val !== 0) ? " one" : ""));
                if ((gBit === c.cursorBit)) {
                  cls = (cls + " bit-cursor");
                }
                if ((gBit === c.faultBit)) {
                  cls = (cls + " fault bit-flipped");
                } else if ((gBit === c.healedBit)) {
                  cls = (cls + " healed bit-healed");
                }
                html.push((((((((((((("<button type=\"button\" class=\"" + cls) + "\" data-bidx=\"") + String(bIdx)) + "\" data-bit=\"") + String(bit)) + "\" title=\"Byte ") + String(bIdx)) + " Bit ") + String(bit)) + "\">") + String(val)) + "<\/button>"));
              }
              if (c.byteBoxes) {
                html.push("<\/div><\/div>");
              }
            }
            if ((bytes.length > lim)) {
              html.push((("<span style=\"font-size:10px;color:var(--muted,#6b7280);padding:3px 6px;\">+" + String((bytes.length - lim))) + " B...<\/span>"));
            }
            uiDomSetHtml(box, html.join(""));
            return parsed;
          }
          function eccEnsureHexCtx(c) {
            /* @dqf:L1081 [= MESH] */
            var raw = eccReadHexCtx(c);
            var fbFn = c.cfg.getFallbackHex;
            if (((!parseWireHexForStrip(raw)) && ((typeof (fbFn)) === "function"))) {
              var fb = String((fbFn() || "")).trim();
              if (parseWireHexForStrip(fb)) {
                eccWriteHexCtx(c, fb);
                raw = fb;
              }
            }
            return raw;
          }
          function eccFlipBitCtx(c, byteIdx, bitIdx) {
            /* @dqf:L1095 [= MESH] */
            var raw = eccEnsureHexCtx(c);
            var parsed = parseWireHexForStrip(raw);
            var updFn = c.cfg.onUpdate;
            if ((!parsed)) {
              if (((typeof (updFn)) === "function")) {
                updFn({ "action": "invalid", "error": "Load a 0x... wire first." });
              }
              return null;
            }
            if (((((byteIdx < 0) || (byteIdx >= parsed.bytes.length)) || (bitIdx < 0)) || (bitIdx > 7))) {
              return null;
            }
            parsed.bytes[byteIdx] = (parsed.bytes[byteIdx] ^ (((1) | 0) << (bitIdx)));
            var gBit = ((byteIdx * 8) + (7 - bitIdx));
            c.faultBit = gBit;
            c.cursorBit = gBit;
            c.healedBit = (-1);
            var nextHex = encodeStripBytesHex(parsed.prefix, parsed.bytes);
            eccWriteHexCtx(c, nextHex);
            eccRenderCtx(c, nextHex);
            var ev = { "action": "flip", "hex": nextHex, "byteIdx": byteIdx, "bitIdx": bitIdx, "faultBit": c.faultBit, "healedBit": (-1) };
            if (((typeof (updFn)) === "function")) {
              updFn(ev);
            }
            return ev;
          }
          function eccStepFaultCtx(c, delta) {
            /* @dqf:L1118 [= MESH] */
            var raw = eccEnsureHexCtx(c);
            var parsed = parseWireHexForStrip(raw);
            var updFn = c.cfg.onUpdate;
            if ((!parsed)) {
              if (((typeof (updFn)) === "function")) {
                updFn({ "action": "invalid", "error": "Encode or paste a hex wire first." });
              }
              return null;
            }
            var totalBits = (parsed.bytes.length * 8);
            if (((c.faultBit >= 0) && (c.faultBit < totalBits))) {
              var ob = (((c.faultBit) >>> 0) >>> (3));
              parsed.bytes[ob] = (parsed.bytes[ob] ^ (((1) | 0) << ((7 - (c.faultBit & 7)))));
            }
            var step = cleanZero(Math.trunc((delta || 1)));
            var nextCur = ((c.faultBit < 0) ? ((step >= 0) ? 0 : (totalBits - 1)) : euclidModV3((c.faultBit + step), totalBits));
            var nb = (((nextCur) >>> 0) >>> (3));
            var nbit = (7 - (nextCur & 7));
            parsed.bytes[nb] = (parsed.bytes[nb] ^ (((1) | 0) << (nbit)));
            c.faultBit = nextCur;
            c.cursorBit = nextCur;
            c.healedBit = (-1);
            var nextHex = encodeStripBytesHex(parsed.prefix, parsed.bytes);
            eccWriteHexCtx(c, nextHex);
            eccRenderCtx(c, nextHex);
            var ev = { "action": "step", "hex": nextHex, "byteIdx": nb, "bitIdx": nbit, "faultBit": nextCur, "healedBit": (-1) };
            if (((typeof (updFn)) === "function")) {
              updFn(ev);
            }
            return ev;
          }
          function eccHealCtx(c) {
            /* @dqf:L1148 [= MESH] */
            var raw = eccReadHexCtx(c);
            var parsed = parseWireHexForStrip(raw);
            var updFn = c.cfg.onUpdate;
            if ((!parsed)) {
              if (((typeof (updFn)) === "function")) {
                updFn({ "action": "invalid", "error": "Paste a corrupted 0x... wire to heal." });
              }
              return null;
            }
            try {
              var res = null;
              var r5p = r5Opt.get();
              var wp = wireEccOpt.get();
              var healFn = c.cfg.healFn;
              if (((typeof (healFn)) === "function")) {
                res = healFn(raw, parsed);
              } else if ((((parsed.isR5 && r5p) && r5p.ops) && ((typeof (r5p.ops.heal)) === "function"))) {
                var hr5 = r5p.ops.heal(raw);
                res = { "alreadyValid": Boolean(hr5.alreadyValid), "healedHex": hr5.healedHex, "byteIdx": ((hr5.bitIdx >= 0) ? (((hr5.bitIdx) >>> 0) >>> (3)) : (-1)), "bitIdx": ((hr5.bitIdx >= 0) ? (7 - (hr5.bitIdx & 7)) : (-1)), "globalBit": hr5.bitIdx };
              } else if (((wp && wp.ops) && ((typeof (wp.ops.healWireBytes)) === "function"))) {
                var hw = wp.ops.healWireBytes(parsed.bytes);
                res = { "alreadyValid": Boolean(hw.alreadyValid), "healedHex": encodeStripBytesHex(parsed.prefix, (hw.healedBytes || parsed.bytes)), "byteIdx": ((hw.byteIdx !== undefined) ? hw.byteIdx : (-1)), "bitIdx": ((hw.bitIdx !== undefined) ? hw.bitIdx : (-1)), "globalBit": (((hw.byteIdx >= 0) && (hw.bitIdx >= 0)) ? ((hw.byteIdx * 8) + (7 - hw.bitIdx)) : (-1)) };
              } else {
                throw new Error("No wire healer registered on wire.radix5_48 / dqf.wire_ecc.");
              }
              if (res.alreadyValid) {
                eccRenderCtx(c, raw);
                var evOk = { "action": "heal", "alreadyValid": true, "hex": raw, "byteIdx": (-1), "bitIdx": (-1), "faultBit": c.faultBit, "healedBit": c.healedBit };
                if (((typeof (updFn)) === "function")) {
                  updFn(evOk);
                }
                return evOk;
              }
              var gHealed = (((res.globalBit !== undefined) && (res.globalBit >= 0)) ? res.globalBit : ((res.byteIdx * 8) + (7 - res.bitIdx)));
              c.faultBit = (-1);
              c.healedBit = gHealed;
              c.cursorBit = gHealed;
              eccWriteHexCtx(c, res.healedHex);
              eccRenderCtx(c, res.healedHex);
              var evHeal = { "action": "heal", "alreadyValid": false, "hex": res.healedHex, "byteIdx": res.byteIdx, "bitIdx": res.bitIdx, "faultBit": (-1), "healedBit": gHealed };
              if (((typeof (updFn)) === "function")) {
                updFn(evHeal);
              }
              return evHeal;
            } catch (err) {
              var evErr = { "action": "heal_error", "error": ((err && err.message) ? err.message : String(err)), "hex": raw };
              if (((typeof (updFn)) === "function")) {
                updFn(evErr);
              }
              return evErr;
            }
          }
          function onEccGridClick(e) {
            /* @dqf:L1207 [= MESH] */
            var c = (this);
            var btn = ((e.target && ((typeof (e.target.closest)) === "function")) ? e.target.closest("button.bit-cell") : null);
            if ((!btn)) {
              return;
            }
            var bIdx = parseInt(btn.getAttribute("data-bidx"), 10);
            var bit = parseInt(btn.getAttribute("data-bit"), 10);
            if (((!Number.isNaN(bIdx)) && (!Number.isNaN(bit)))) {
              eccFlipBitCtx(c, bIdx, bit);
            }
          }
          function onEccPrevClick(frameIn) {
            /* @dqf:L1217 [= MESH] */
            eccStepFaultCtx((this), (-1));
          }
          function onEccNextClick(frameIn) {
            /* @dqf:L1220 [= MESH] */
            eccStepFaultCtx((this), 1);
          }
          function onEccHealClick(frameIn) {
            /* @dqf:L1223 [= MESH] */
            eccHealCtx((this));
          }
          function onEccKeyDown(e) {
            /* @dqf:L1226 [= MESH] */
            var c = (this);
            if ((((e.altKey || e.ctrlKey) || e.metaKey) || isEditableTarget(e.target))) {
              return;
            }
            var actFn = c.cfg.isActive;
            if ((((typeof (actFn)) === "function") && (!actFn()))) {
              return;
            }
            if ((e.key === ",")) {
              e.preventDefault();
              eccStepFaultCtx(c, (-1));
            } else if ((e.key === ".")) {
              e.preventDefault();
              eccStepFaultCtx(c, 1);
            } else if (((e.key === "h") || (e.key === "H"))) {
              e.preventDefault();
              eccHealCtx(c);
            }
          }
          function eccMethodRender(optHex) {
            /* @dqf:L1237 [= MESH] */
            return eccRenderCtx((this)._ctx, optHex);
          }
          function eccMethodFlipBit(byteIdx, bitIdx) {
            /* @dqf:L1240 [= MESH] */
            return eccFlipBitCtx((this)._ctx, byteIdx, bitIdx);
          }
          function eccMethodStepFault(delta) {
            /* @dqf:L1243 [= MESH] */
            return eccStepFaultCtx((this)._ctx, delta);
          }
          function eccMethodHeal(frameIn) {
            /* @dqf:L1246 [= MESH] */
            return eccHealCtx((this)._ctx);
          }
          function eccMethodReset(frameIn) {
            /* @dqf:L1249 [= MESH] */
            var c = (this)._ctx;
            c.faultBit = (-1);
            c.healedBit = (-1);
            c.cursorBit = (-1);
          }
          function eccMethodGetState(frameIn) {
            /* @dqf:L1257 [= MESH] */
            var c = (this)._ctx;
            return { "faultBit": c.faultBit, "healedBit": c.healedBit, "cursorBit": c.cursorBit };
          }
          function eccMethodUnbind(frameIn) {
            /* @dqf:L1263 [= MESH] */
            var c = (this)._ctx;
            if (((c.onGridClick && c.cfg.containerEl) && c.cfg.containerEl.removeEventListener)) {
              c.cfg.containerEl.removeEventListener("click", c.onGridClick);
            }
            if ((c.cfg.prevBtn && c.cfg.prevBtn.removeEventListener)) {
              c.cfg.prevBtn.removeEventListener("click", c.onPrev);
            }
            if ((c.cfg.nextBtn && c.cfg.nextBtn.removeEventListener)) {
              c.cfg.nextBtn.removeEventListener("click", c.onNext);
            }
            if ((c.cfg.healBtn && c.cfg.healBtn.removeEventListener)) {
              c.cfg.healBtn.removeEventListener("click", c.onHeal);
            }
            if (c.onKeyDown) {
              uiWinRemoveListener("keydown", c.onKeyDown, undefined);
            }
          }
          function mountEccStrip(opts) {
            /* @dqf:L1275 [= MESH] */
            assertKnownKeys("mountEccStrip", opts, KEYS_MOUNT_ECC);
            var cfg = (opts || {});
            var ctx = { "cfg": cfg, "maxBytes": Math.max(1, cleanZero(Math.trunc((cfg.maxBytes || 24)))), "byteBoxes": Boolean(cfg.byteBoxes), "emptyMsg": (cfg.emptyMessage || "Paste a 0x... hex wire to arm interactive bit-level fault injection."), "internalHex": (cfg.initialHex ? String(cfg.initialHex) : ""), "faultBit": (-1), "healedBit": (-1), "cursorBit": (-1), "onGridClick": null, "onPrev": null, "onNext": null, "onHeal": null, "onKeyDown": null };
            ctx.onPrev = onEccPrevClick.bind(ctx);
            ctx.onNext = onEccNextClick.bind(ctx);
            ctx.onHeal = onEccHealClick.bind(ctx);
            if ((cfg.containerEl && ((typeof (cfg.containerEl.addEventListener)) === "function"))) {
              ctx.onGridClick = onEccGridClick.bind(ctx);
              cfg.containerEl.addEventListener("click", ctx.onGridClick);
            }
            if ((cfg.prevBtn && ((typeof (cfg.prevBtn.addEventListener)) === "function"))) {
              cfg.prevBtn.addEventListener("click", ctx.onPrev);
            }
            if ((cfg.nextBtn && ((typeof (cfg.nextBtn.addEventListener)) === "function"))) {
              cfg.nextBtn.addEventListener("click", ctx.onNext);
            }
            if ((cfg.healBtn && ((typeof (cfg.healBtn.addEventListener)) === "function"))) {
              cfg.healBtn.addEventListener("click", ctx.onHeal);
            }
            if ((cfg.enableKeys !== false)) {
              var kh = onEccKeyDown.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onKeyDown = kh;
              }
            }
            eccRenderCtx(ctx, undefined);
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "render": eccMethodRender.bind(wrap), "flipBit": eccMethodFlipBit.bind(wrap), "stepFault": eccMethodStepFault.bind(wrap), "heal": eccMethodHeal.bind(wrap), "resetCursors": eccMethodReset.bind(wrap), "getState": eccMethodGetState.bind(wrap), "unbind": eccMethodUnbind.bind(wrap) };
          }
          function orbitCamProject(xQ, yQ, zQ) {
            /* @dqf:L1324 [= MESH] */
            var cam = (this);
            return project3D(xQ, yQ, zQ, cam.yaw, cam.pitch, cam.cx, cam.cy);
          }
          function orbitDrawNowCtx(c) {
            /* @dqf:L1330 [= MESH] */
            c.rafPending = false;
            var cv = c.cfg.canvasEl;
            var W = ((cv && cv.width) ? cleanZero(Math.trunc(cv.width)) : 320);
            var H = ((cv && cv.height) ? cleanZero(Math.trunc(cv.height)) : 240);
            var cx = (((W) >>> 0) >>> (1));
            var cy = ((((H) >>> 0) >>> (1)) + c.centerOffsetY);
            var ctx2d = ((cv && ((typeof (cv.getContext)) === "function")) ? cv.getContext("2d") : null);
            var cam = { "yaw": c.yaw, "pitch": c.pitch, "width": W, "height": H, "cx": cx, "cy": cy, "project": null };
            cam.project = orbitCamProject.bind(cam);
            var drawFn = c.cfg.onDraw;
            if (((typeof (drawFn)) === "function")) {
              drawFn(ctx2d, cam, cv);
            }
            return cam;
          }
          function onOrbitRaf(frameIn) {
            /* @dqf:L1348 [= MESH] */
            orbitDrawNowCtx((this));
          }
          function orbitRedrawCtx(c) {
            /* @dqf:L1351 [= MESH] */
            if (uiHasRaf()) {
              if (c.rafPending) {
                return;
              }
              c.rafPending = true;
              uiReqRaf(c.rafBound);
            } else {
              orbitDrawNowCtx(c);
            }
          }
          function orbitSetAnglesCtx(c, nextYaw, nextPitch, silent) {
            /* @dqf:L1362 [= MESH] */
            c.yaw = ((cleanZero(Math.trunc(nextYaw))) & 255);
            c.pitch = clampIntV3(nextPitch, c.minPitch, c.maxPitch);
            if ((!silent)) {
              orbitRedrawCtx(c);
            }
            return { "yaw": c.yaw, "pitch": c.pitch };
          }
          function onOrbitPtrDown(e) {
            /* @dqf:L1370 [= MESH] */
            var c = (this);
            c.dragging = true;
            c.activePointerId = ((e.pointerId !== undefined) ? e.pointerId : null);
            c.lastX = cleanZero(Math.trunc((e.clientX || 0)));
            c.lastY = cleanZero(Math.trunc((e.clientY || 0)));
            if ((c.cvEl && c.cvEl.style)) {
              c.cvEl.style.cursor = "grabbing";
            }
            uiDomSetPointerCapture(c.cvEl, c.activePointerId);
          }
          function onOrbitPtrMove(e) {
            /* @dqf:L1381 [= MESH] */
            var c = (this);
            if ((!c.dragging)) {
              return;
            }
            if ((((c.activePointerId !== null) && (e.pointerId !== undefined)) && (e.pointerId !== c.activePointerId))) {
              return;
            }
            var nx = cleanZero(Math.trunc((e.clientX || 0)));
            var ny = cleanZero(Math.trunc((e.clientY || 0)));
            c.yaw = (((c.yaw + (nx - c.lastX))) & 255);
            c.pitch = clampIntV3((c.pitch + (ny - c.lastY)), c.minPitch, c.maxPitch);
            c.lastX = nx;
            c.lastY = ny;
            orbitRedrawCtx(c);
          }
          function onOrbitPtrUp(e) {
            /* @dqf:L1395 [= MESH] */
            var c = (this);
            if ((!c.dragging)) {
              return;
            }
            if (((((c.activePointerId !== null) && e) && (e.pointerId !== undefined)) && (e.pointerId !== c.activePointerId))) {
              return;
            }
            c.dragging = false;
            if ((c.cvEl && c.cvEl.style)) {
              c.cvEl.style.cursor = "grab";
            }
            uiDomReleasePointerCapture(c.cvEl, c.activePointerId);
            c.activePointerId = null;
          }
          function onOrbitKeyDown(e) {
            /* @dqf:L1406 [= MESH] */
            var c = (this);
            if ((((e.altKey || e.ctrlKey) || e.metaKey) || isEditableTarget(e.target))) {
              return;
            }
            var actFn = c.cfg.isActive;
            if ((((typeof (actFn)) === "function") && (!actFn()))) {
              return;
            }
            if ((e.key === "ArrowLeft")) {
              e.preventDefault();
              orbitSetAnglesCtx(c, (c.yaw - c.yawStepKey), c.pitch, false);
            } else if ((e.key === "ArrowRight")) {
              e.preventDefault();
              orbitSetAnglesCtx(c, (c.yaw + c.yawStepKey), c.pitch, false);
            } else if ((e.key === "ArrowUp")) {
              e.preventDefault();
              orbitSetAnglesCtx(c, c.yaw, (c.pitch + c.pitchStepKey), false);
            } else if ((e.key === "ArrowDown")) {
              e.preventDefault();
              orbitSetAnglesCtx(c, c.yaw, (c.pitch - c.pitchStepKey), false);
            }
          }
          function orbitMethodGetAngles(frameIn) {
            /* @dqf:L1418 [= MESH] */
            var c = (this)._ctx;
            return { "yaw": c.yaw, "pitch": c.pitch };
          }
          function orbitMethodSetAngles(ny, np, silent) {
            /* @dqf:L1421 [= MESH] */
            return orbitSetAnglesCtx((this)._ctx, ny, np, silent);
          }
          function orbitMethodStepAngles(dy, dp, silent) {
            /* @dqf:L1424 [= MESH] */
            var c = (this)._ctx;
            return orbitSetAnglesCtx(c, (c.yaw + cleanZero(Math.trunc((dy || 0)))), (c.pitch + cleanZero(Math.trunc((dp || 0)))), silent);
          }
          function orbitMethodProject(xQ, yQ, zQ, cx, cy) {
            /* @dqf:L1430 [= MESH] */
            var c = (this)._ctx;
            return project3D(xQ, yQ, zQ, c.yaw, c.pitch, (cx || 0), (cy || 0));
          }
          function orbitMethodRedraw(frameIn) {
            /* @dqf:L1436 [= MESH] */
            orbitRedrawCtx((this)._ctx);
          }
          function orbitMethodDrawNow(frameIn) {
            /* @dqf:L1439 [= MESH] */
            return orbitDrawNowCtx((this)._ctx);
          }
          function orbitMethodUnbind(frameIn) {
            /* @dqf:L1442 [= MESH] */
            var c = (this)._ctx;
            if (((c.cvEl && c.onDown) && c.cvEl.removeEventListener)) {
              c.cvEl.removeEventListener("pointerdown", c.onDown);
            }
            if (c.onMove) {
              uiWinRemoveListener("pointermove", c.onMove, undefined);
            }
            if (c.onUp) {
              uiWinRemoveListener("pointerup", c.onUp, undefined);
              uiWinRemoveListener("pointercancel", c.onUp, undefined);
            }
            if (c.onKey) {
              uiWinRemoveListener("keydown", c.onKey, undefined);
            }
          }
          function createOrbitViewport(opts) {
            /* @dqf:L1454 [= MESH] */
            assertKnownKeys("createOrbitViewport", opts, KEYS_ORBIT_VP);
            var cfg = (opts || {});
            var minP = ((cfg.minPitch !== undefined) ? cleanZero(Math.trunc(cfg.minPitch)) : (-56));
            var maxP = ((cfg.maxPitch !== undefined) ? cleanZero(Math.trunc(cfg.maxPitch)) : 56);
            var ctx = { "cfg": cfg, "cvEl": (cfg.canvasEl || null), "minPitch": minP, "maxPitch": maxP, "yawStepKey": ((cfg.yawStepKey !== undefined) ? cleanZero(Math.trunc(cfg.yawStepKey)) : 6), "pitchStepKey": ((cfg.pitchStepKey !== undefined) ? cleanZero(Math.trunc(cfg.pitchStepKey)) : 5), "centerOffsetY": ((cfg.centerOffsetY !== undefined) ? cleanZero(Math.trunc(cfg.centerOffsetY)) : 0), "yaw": ((cleanZero(Math.trunc(((cfg.initialYaw !== undefined) ? cfg.initialYaw : 28)))) & 255), "pitch": clampIntV3(((cfg.initialPitch !== undefined) ? cfg.initialPitch : 22), minP, maxP), "rafPending": false, "rafBound": null, "dragging": false, "activePointerId": null, "lastX": 0, "lastY": 0, "onDown": null, "onMove": null, "onUp": null, "onKey": null };
            ctx.rafBound = onOrbitRaf.bind(ctx);
            if ((ctx.cvEl && ((typeof (ctx.cvEl.addEventListener)) === "function"))) {
              if ((ctx.cvEl.style && (!ctx.cvEl.style.cursor))) {
                ctx.cvEl.style.cursor = "grab";
              }
              ctx.onDown = onOrbitPtrDown.bind(ctx);
              ctx.onMove = onOrbitPtrMove.bind(ctx);
              ctx.onUp = onOrbitPtrUp.bind(ctx);
              ctx.cvEl.addEventListener("pointerdown", ctx.onDown);
              uiWinAddListener("pointermove", ctx.onMove, undefined);
              uiWinAddListener("pointerup", ctx.onUp, undefined);
              uiWinAddListener("pointercancel", ctx.onUp, undefined);
            }
            if ((cfg.enableKeys !== false)) {
              var kh = onOrbitKeyDown.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onKey = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "getAngles": orbitMethodGetAngles.bind(wrap), "setAngles": orbitMethodSetAngles.bind(wrap), "stepAngles": orbitMethodStepAngles.bind(wrap), "project": orbitMethodProject.bind(wrap), "redraw": orbitMethodRedraw.bind(wrap), "drawNow": orbitMethodDrawNow.bind(wrap), "unbind": orbitMethodUnbind.bind(wrap) };
          }
          function gaugeMethodUpdate(telemetry) {
            /* @dqf:L1511 [= MESH] */
            var c = (this)._ctx;
            var t = (telemetry || {});
            var loadBps = clampIntV3((t.loadBps || 0), 0, 10000);
            var streakTicks = Math.max(0, cleanZero(Math.trunc((t.streakTicks || 0))));
            var overCeiling = (loadBps > c.ceilingBps);
            var tripped135 = (Boolean(t.watchdogTripped) || (streakTicks >= 3));
            var fillPct = clampIntV3(cleanZero(Math.trunc(((loadBps + 50)) / 100)), 0, 100);
            var rawTaps = (Array.isArray(t.taps) ? t.taps : []);
            var mags = [];
            var signs = [];
            var maxMag = 1;
            for (var i = 0; i < 8; i++) {
              var item = rawTaps[i];
              var val = 0;
              if (Array.isArray(item)) {
                val = cleanZero(Math.trunc((Number(item[0]) || 0)));
              } else if (((typeof (item)) === "number")) {
                val = cleanZero(Math.trunc(item));
              }
              var m = Math.abs(val);
              if ((m > maxMag)) {
                maxMag = m;
              }
              mags.push(m);
              signs.push(((val < 0) ? (-1) : 1));
            }
            var barHeights = [];
            for (var k = 0; k < 8; k++) {
              barHeights.push(((mags[k] === 0) ? 2 : clampIntV3(truncDivV3((mags[k] * 20), maxMag), 3, 20)));
            }
            var dcPair = (t.dcPair || null);
            var s20p = s20Opt.get();
            if ((((((!dcPair) && (rawTaps.length === 8)) && s20p) && s20p.ops) && ((typeof (s20p.ops.dqf8TickDcZ2)) === "function"))) {
              var scalarAmps = [];
              for (var p = 0; p < 8; p++) {
                var tp = rawTaps[p];
                scalarAmps.push((Array.isArray(tp) ? cleanZero(Math.trunc((Number(tp[0]) || 0))) : cleanZero(Math.trunc((Number(tp) || 0)))));
              }
              dcPair = s20p.ops.dqf8TickDcZ2(scalarAmps);
            }
            var statusTxt = (t.statusText || ((((String(loadBps) + " / ") + String(c.ceilingBps)) + " bps \u2022 ") + (tripped135 ? (("135 deg BREAKER (Tick " + String(streakTicks)) + "/3)") : ((("Tick " + String(streakTicks)) + "/3 ") + (overCeiling ? "PRELOAD" : "OK")))));
            if (c.els) {
              if (c.els.fill) {
                c.els.fill.style.width = (String(fillPct) + "%");
                c.els.fill.classList.toggle("is-warn", (overCeiling || tripped135));
              }
              if (c.els.badge) {
                c.els.badge.textContent = statusTxt;
                c.els.badge.className = ("badge " + (tripped135 ? "b-rose" : (overCeiling ? "b-amb" : "b-em")));
              }
              if ((c.els.bars && (c.els.bars.length === 8))) {
                for (var b = 0; b < 8; b++) {
                  c.els.bars[b].style.height = (String(barHeights[b]) + "px");
                  c.els.bars[b].classList.toggle("neg", (signs[b] < 0));
                }
              }
            }
            return { "loadBps": loadBps, "ceilingBps": c.ceilingBps, "fillPct": fillPct, "overCeiling": overCeiling, "streakTicks": streakTicks, "tripped135": tripped135, "dcPair": dcPair, "barHeights": barHeights, "statusText": statusTxt };
          }
          function mountPreloadGauge(opts) {
            /* @dqf:L1581 [= MESH] */
            assertKnownKeys("mountPreloadGauge", opts, KEYS_PRELOAD_GAUGE);
            var cfg = (opts || {});
            var ceilingBps = Math.max(100, cleanZero(Math.trunc((cfg.ceilingBps || 4142))));
            var titleText = (cfg.title || "S20 8-TAP FIR & 4142 BPS PRELOAD");
            var box = (cfg.containerEl || null);
            var els = null;
            if ((box && uiHasDocument())) {
              var pinPct = clampIntV3(cleanZero(Math.trunc(((ceilingBps + 50)) / 100)), 1, 99);
              uiDomSetHtml(box, ((((((((((((((((((((((((((("<div class=\"dqf-preload-box mono\">" + "<div class=\"dqf-preload-hdr\">") + "<span style=\"font-weight:700;color:var(--cyan,#22d3ee);\">") + titleText) + "<\/span>") + "<span data-role=\"badge\" class=\"badge b-em\">0 / ") + String(ceilingBps)) + " bps \u2022 Tick 0/3<\/span>") + "<\/div>") + "<div class=\"dqf-preload-track\" title=\"(-1, 1) Silver Preload Ceiling (") + String(ceilingBps)) + " bps)\">") + "<div data-role=\"fill\" class=\"dqf-preload-fill\" style=\"width:0%;\"><\/div>") + "<div class=\"dqf-preload-pin\" style=\"left:") + String(pinPct)) + "%;\"><\/div>") + "<\/div>") + "<div data-role=\"strip\" class=\"dqf-s20-strip\">") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<div class=\"dqf-s20-bar\" style=\"height:2px;\"><\/div>") + "<\/div>") + "<\/div>"));
              els = { "badge": box.querySelector("[data-role=\"badge\"]"), "fill": box.querySelector("[data-role=\"fill\"]"), "bars": box.querySelectorAll(".dqf-s20-bar") };
            }
            var wrap = { "_ctx": { "ceilingBps": ceilingBps, "els": els } };
            return { "_ctx": wrap._ctx, "update": gaugeMethodUpdate.bind(wrap) };
          }
          function normalizeViewId(v) {
            /* @dqf:L1625 [= MESH] */
            var s = String((v || "")).trim().toLowerCase();
            if ((((s === "focus") || (s === "bench")) || (s === "studio"))) {
              return s;
            }
            return "studio";
          }
          function viewsGetButtons(c) {
            /* @dqf:L1632 [= MESH] */
            if (Array.isArray(c.cfg.buttons)) {
              return c.cfg.buttons;
            }
            return uiDocQueryAll("[data-dqf-setview]");
          }
          function viewsApplyCtx(c, nextView, silent) {
            /* @dqf:L1638 [= MESH] */
            c.curView = normalizeViewId(nextView);
            uiDocBodySetAttr("data-dqf-view", c.curView);
            var btns = viewsGetButtons(c);
            for (var i = 0; i < btns.length; i++) {
              var b = btns[i];
              var bv = normalizeViewId((b.getAttribute ? b.getAttribute("data-dqf-setview") : ""));
              var isAct = (bv === c.curView);
              if (b.classList) {
                b.classList.toggle("active", isAct);
              }
              if (b.setAttribute) {
                b.setAttribute("aria-pressed", (isAct ? "true" : "false"));
              }
            }
            if (c.storageKey) {
              uiWriteStore(c.storageKey, c.curView);
            }
            var chgFn = c.cfg.onChange;
            if (((!silent) && ((typeof (chgFn)) === "function"))) {
              chgFn(c.curView);
            }
            return c.curView;
          }
          function viewsCycleCtx(c) {
            /* @dqf:L1656 [= MESH] */
            var order = ["focus", "studio", "bench"];
            var nxt = order[((order.indexOf(c.curView) + 1) % 3)];
            return viewsApplyCtx(c, nxt, false);
          }
          function viewsEnsureForElCtx(c, el) {
            /* @dqf:L1663 [= MESH] */
            if (((!el) || ((typeof (el.closest)) !== "function"))) {
              return c.curView;
            }
            if ((el.closest(".v-bench-only") && (c.curView !== "bench"))) {
              return viewsApplyCtx(c, "bench", false);
            }
            if ((el.closest(".v-studio-up") && (c.curView === "focus"))) {
              return viewsApplyCtx(c, "studio", false);
            }
            return c.curView;
          }
          function onViewsBtnClick(e) {
            /* @dqf:L1671 [= MESH] */
            var c = (this);
            var btn = ((e && e.currentTarget) ? e.currentTarget : null);
            var targetV = ((btn && btn.getAttribute) ? btn.getAttribute("data-dqf-setview") : "studio");
            viewsApplyCtx(c, targetV, false);
          }
          function onViewsKeyDown(e) {
            /* @dqf:L1679 [= MESH] */
            var c = (this);
            if ((((!e.altKey) || e.ctrlKey) || e.metaKey)) {
              return;
            }
            if ((e.key === "1")) {
              e.preventDefault();
              viewsApplyCtx(c, "focus", false);
            } else if ((e.key === "2")) {
              e.preventDefault();
              viewsApplyCtx(c, "studio", false);
            } else if ((e.key === "3")) {
              e.preventDefault();
              viewsApplyCtx(c, "bench", false);
            }
          }
          function viewsMethodGet(frameIn) {
            /* @dqf:L1688 [= MESH] */
            return (this)._ctx.curView;
          }
          function viewsMethodSet(v, silent) {
            /* @dqf:L1691 [= MESH] */
            return viewsApplyCtx((this)._ctx, v, Boolean(silent));
          }
          function viewsMethodCycle(frameIn) {
            /* @dqf:L1694 [= MESH] */
            return viewsCycleCtx((this)._ctx);
          }
          function viewsMethodEnsureEl(el) {
            /* @dqf:L1697 [= MESH] */
            return viewsEnsureForElCtx((this)._ctx, el);
          }
          function viewsMethodUnbind(frameIn) {
            /* @dqf:L1700 [= MESH] */
            var c = (this)._ctx;
            for (var j = 0; j < c.boundBtns.length; j++) {
              if ((c.boundBtns[j] && c.boundBtns[j].removeEventListener)) {
                c.boundBtns[j].removeEventListener("click", c.onBtnClick);
              }
            }
            if (c.onKey) {
              uiWinRemoveListener("keydown", c.onKey, undefined);
            }
          }
          function initViews(opts) {
            /* @dqf:L1711 [= MESH] */
            assertKnownKeys("initViews", opts, KEYS_INIT_VIEWS);
            var cfg = (opts || {});
            var storageKey = ((cfg.storageKey !== undefined) ? String(cfg.storageKey) : "dqf_workbench_view_v1");
            var autoDefault = "studio";
            var winW = uiWinInnerWidth();
            if (cfg.defaultView) {
              autoDefault = normalizeViewId(cfg.defaultView);
            } else if (((winW > 0) && (winW < 760))) {
              autoDefault = "focus";
            }
            var curView = autoDefault;
            if (storageKey) {
              var saved = uiReadStore(storageKey, null);
              if ((((saved === "focus") || (saved === "studio")) || (saved === "bench"))) {
                curView = saved;
              }
            }
            var ctx = { "cfg": cfg, "storageKey": storageKey, "curView": curView, "boundBtns": [], "onBtnClick": null, "onKey": null };
            viewsApplyCtx(ctx, curView, true);
            ctx.boundBtns = viewsGetButtons(ctx);
            ctx.onBtnClick = onViewsBtnClick.bind(ctx);
            for (var bi = 0; bi < ctx.boundBtns.length; bi++) {
              if ((ctx.boundBtns[bi] && ctx.boundBtns[bi].addEventListener)) {
                ctx.boundBtns[bi].addEventListener("click", ctx.onBtnClick);
              }
            }
            if ((cfg.enableShortcuts !== false)) {
              var kh = onViewsKeyDown.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onKey = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "getView": viewsMethodGet.bind(wrap), "setView": viewsMethodSet.bind(wrap), "cycleView": viewsMethodCycle.bind(wrap), "ensureViewForElement": viewsMethodEnsureEl.bind(wrap), "unbind": viewsMethodUnbind.bind(wrap) };
          }
          function describeDomActionLabel(el) {
            /* @dqf:L1754 [= MESH] */
            if ((!el)) {
              return "";
            }
            var cmd = (el.getAttribute ? (el.getAttribute("data-cmd") || "") : "");
            if (cmd) {
              return String(cmd).trim();
            }
            var aria = (el.getAttribute ? (el.getAttribute("aria-label") || "") : "");
            if (aria) {
              return String(aria).trim();
            }
            var ttl = (el.getAttribute ? (el.getAttribute("title") || "") : "");
            if (ttl) {
              return String(ttl).split("(")[0].split("[")[0].trim();
            }
            var txt = collapseUiSpaces((el.textContent || ""));
            if ((txt && (txt.length <= 56))) {
              return txt;
            }
            return (el.id || (el.tagName ? String(el.tagName).toLowerCase() : "control"));
          }
          function isExcludedFromAutoPin(el) {
            /* @dqf:L1769 [= MESH] */
            if (((!el) || (!el.tagName))) {
              return true;
            }
            if ((el.getAttribute && (el.getAttribute("data-no-pin") === "1"))) {
              return true;
            }
            var tag = String(el.tagName).toLowerCase();
            if ((tag === "input")) {
              var tp = String((((el.getAttribute && el.getAttribute("type")) || el.type) || "text")).toLowerCase();
              if (((tp === "file") || (tp === "hidden"))) {
                return true;
              }
            }
            if ((el.classList && (((((el.classList.contains("bit-cell") || el.classList.contains("bit48-cell")) || el.classList.contains("beat-cell")) || el.classList.contains("drum-step")) || el.classList.contains("motif-tok")) || el.classList.contains("dqf-pull-grip")))) {
              return true;
            }
            if ((el.closest && el.closest(((".dqf-dbg-drawer, .dqf-dbg-pick-banner, .dqf-cmdk-backdrop, .dqf-pin-layer, " + ".dqf-pull-grip, #dqfSpringCard, #dqfDocDrawer, #dqfL1Whisper, .dqf-deck-bar, ") + ".dqf-dbg-flash-box, .dqf-dbg-hover-box")))) {
              return true;
            }
            return false;
          }
          function ensureAutoPins(rootNode) {
            /* @dqf:L1795 [= MESH] */
            var scope = uiGetQueryScope(rootNode);
            if ((!scope)) {
              return 0;
            }
            var usedNums = Object.create(null);
            var maxExplicit = 0;
            var existing = scope.querySelectorAll("[data-pin]");
            for (var i = 0; i < existing.length; i++) {
              var pEl = existing[i];
              var pStr = padPin2(pEl.getAttribute("data-pin"));
              if ((!pStr)) {
                continue;
              }
              var pNum = parseInt(pStr, 10);
              if ((Number.isNaN(pNum) || (pNum < 0))) {
                continue;
              }
              if ((pEl.getAttribute("data-auto-pin") !== "1")) {
                usedNums[pNum] = 2;
                if ((pNum > maxExplicit)) {
                  maxExplicit = pNum;
                }
              } else if ((!usedNums[pNum])) {
                usedNums[pNum] = 1;
              } else {
                pEl.removeAttribute("data-pin");
                pEl.removeAttribute("data-auto-pin");
              }
            }
            var nextNum = Math.max(200, (maxExplicit + 1));
            var stamped = 0;
            var ctrls = scope.querySelectorAll("button, select, input, textarea");
            for (var k = 0; k < ctrls.length; k++) {
              var el = ctrls[k];
              if ((el.getAttribute && el.getAttribute("data-pin"))) {
                continue;
              }
              if (isExcludedFromAutoPin(el)) {
                continue;
              }
              var _wbCap_1 = 16384, _wbCnt_1 = 0;
              while (Boolean(usedNums[nextNum])) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                nextNum = (nextNum + 1);
              }
              el.setAttribute("data-pin", String(nextNum));
              el.setAttribute("data-auto-pin", "1");
              usedNums[nextNum] = 1;
              nextNum = (nextNum + 1);
              stamped = (stamped + 1);
            }
            return stamped;
          }
          function ensureFlashStyleInstalled(frameIn) {
            /* @dqf:L1838 [= MESH] */
            if ((!uiDocHasHead())) {
              return;
            }
            if (uiDocQuery("style[data-dqf-flash-style='1']")) {
              return;
            }
            var stEl = uiDocCreateEl("style");
            if ((!stEl)) {
              return;
            }
            stEl.setAttribute("data-dqf-flash-style", "1");
            stEl.textContent = ["@keyframes dqfCtrlBeacon{0%{box-shadow:0 0 0 0 #fbbf24e6,inset 0 0 0 2px #22d3ee;border-color:#fbbf24;background:#fbbf2433;}35%{box-shadow:0 0 0 11px #fbbf2400,inset 0 0 0 2px #fbbf24;border-color:#22d3ee;background:#22d3ee24;}68%{box-shadow:0 0 0 0 #22d3eed9,inset 0 0 0 2px #fbbf24;border-color:#fbbf24;background:#fbbf2429;}100%{box-shadow:0 0 0 12px #22d3ee00,inset 0 0 0 0 #22d3ee00;border-color:#22d3ee00;background:#22d3ee00;}}", ".dqf-dbg-flash-box{position:fixed;z-index:96;pointer-events:none;border:2px solid #fbbf24;border-radius:9px;animation:dqfCtrlBeacon 1100ms ease-out 1 forwards;}", ".dqf-dbg-flash-tag{position:absolute;left:-2px;top:-21px;padding:1px 7px;border-radius:5px;background:#050912f2;border:1px solid #fbbf24;color:#fbbf24;font-size:10px;font-weight:700;white-space:nowrap;}", ".dqf-dbg-hover-box{position:fixed;z-index:95;pointer-events:none;border:2px dashed #22d3ee;border-radius:8px;background:#22d3ee1a;box-shadow:0 0 0 3px #22d3ee2e;transition:left 40ms linear,top 40ms linear,width 40ms linear,height 40ms linear;}", ".dqf-dbg-hover-tag{position:absolute;left:-2px;top:-21px;padding:1px 7px;border-radius:5px;background:#050912f2;border:1px solid #22d3ee;color:#22d3ee;font-size:10px;font-weight:700;white-space:nowrap;}"].join("");
            uiDocAppendHead(stEl);
          }
          function revealControlAncestors(el, viewCtrl) {
            /* @dqf:L1856 [= MESH] */
            if (((!el) || (!uiHasDocument()))) {
              return;
            }
            if ((viewCtrl && ((typeof (viewCtrl.ensureViewForElement)) === "function"))) {
              viewCtrl.ensureViewForElement(el);
            } else if (el.closest) {
              var curV = (uiDocBodyGetAttr("data-dqf-view") || "studio");
              if ((el.closest(".v-bench-only") && (curV !== "bench"))) {
                var bBtn = uiDocQuery("button[data-dqf-setview='bench']");
                if ((bBtn && ((typeof (bBtn.click)) === "function"))) {
                  bBtn.click();
                }
              } else if ((el.closest(".v-studio-up") && (curV === "focus"))) {
                var sBtn = uiDocQuery("button[data-dqf-setview='studio']");
                if ((sBtn && ((typeof (sBtn.click)) === "function"))) {
                  sBtn.click();
                }
              }
            }
            if (el.closest) {
              var det = el.closest("details");
              var _wbCap_2 = 32, _wbCnt_2 = 0;
              while (Boolean(det)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                det.open = true;
                det = ((det.parentElement && det.parentElement.closest) ? det.parentElement.closest("details") : null);
              }
              var hiddenSec = el.closest("section[id^='tab-'].hidden");
              if ((hiddenSec && hiddenSec.id)) {
                var tabKey = ((hiddenSec.id.indexOf("tab-") === 0) ? hiddenSec.id.slice(4) : hiddenSec.id);
                var tabBtn = uiDocQuery((((("button.tab-btn[data-tab='" + tabKey) + "'], button[data-tab='") + tabKey) + "']"));
                if ((tabBtn && ((typeof (tabBtn.click)) === "function"))) {
                  tabBtn.click();
                }
              }
            }
          }
          function onClearFlashBoxTimer(frameIn) {
            /* @dqf:L1887 [= MESH] */
            if ((activeFlashBox && activeFlashBox.parentNode)) {
              activeFlashBox.parentNode.removeChild(activeFlashBox);
            }
            activeFlashBox = null;
            activeFlashTimer = 0;
          }
          function flashControl(el, opts) {
            /* @dqf:L1897 [= MESH] */
            if ((((!el) || (!uiHasDocumentBody())) || ((typeof (el.getBoundingClientRect)) !== "function"))) {
              return false;
            }
            var cfgF = (opts || {});
            ensureAutoPins(undefined);
            revealControlAncestors(el, (cfgF.viewCtrl || null));
            if ((cfgF.scroll !== false)) {
              uiDomScrollIntoView(el, "center");
            }
            ensureFlashStyleInstalled();
            var prevBox = uiDocQuery("div.dqf-dbg-flash-box");
            if ((prevBox && prevBox.parentNode)) {
              prevBox.parentNode.removeChild(prevBox);
            }
            if (activeFlashTimer) {
              uiClearTimeout(activeFlashTimer);
              activeFlashTimer = 0;
            }
            var r4 = uiDomBoundingRect4(el);
            var rw = r4[2];
            var rh = r4[3];
            if (((rw <= 0) || (rh <= 0))) {
              return false;
            }
            var vp = uiViewportSize2(false, 800);
            var vw = vp[0];
            var vh = vp[1];
            var fx = clampIntV3((r4[0] - 4), 2, (vw - 16));
            var fy = clampIntV3((r4[1] - 4), 22, (vh - 16));
            var fw = clampIntV3((rw + 8), 16, ((vw - fx) - 2));
            var fh = clampIntV3((rh + 8), 16, ((vh - fy) - 2));
            var pinRaw = (el.getAttribute ? el.getAttribute("data-pin") : "");
            var pinTag = (pinRaw ? ("#" + padPin2(pinRaw)) : "");
            var idTag = (el.id ? ("#" + el.id) : describeDomActionLabel(el).slice(0, 28));
            var tagTxt = ((pinTag && idTag) ? ((pinTag + " \u2022 ") + idTag) : ((pinTag || idTag) || "Control"));
            var box = uiDocCreateEl("div");
            box.className = "dqf-dbg-flash-box mono";
            box.setAttribute("aria-hidden", "true");
            box.style.left = (String(fx) + "px");
            box.style.top = (String(fy) + "px");
            box.style.width = (String(fw) + "px");
            box.style.height = (String(fh) + "px");
            uiDomSetHtml(box, (("<span class=\"dqf-dbg-flash-tag\">" + escUiHtml(tagTxt)) + "<\/span>"));
            uiDocAppendBody(box);
            activeFlashBox = box;
            activeFlashTimer = uiSetTimeout(onClearFlashBoxTimer, 1150);
            return true;
          }
          function collectPinMap(rootNode) {
            /* @dqf:L1945 [= MESH] */
            var scope = uiGetQueryScope(rootNode);
            if ((!scope)) {
              return [];
            }
            ensureAutoPins(scope);
            var nodes = scope.querySelectorAll("[data-pin]");
            var list = [];
            for (var i = 0; i < nodes.length; i++) {
              var el = nodes[i];
              var pin = padPin2(el.getAttribute("data-pin"));
              if ((!pin)) {
                continue;
              }
              var num = parseInt(pin, 10);
              var r4 = uiDomBoundingRect4(el);
              var rw = r4[2];
              var rh = r4[3];
              list.push({ "pin": pin, "num": num, "zone": pinZoneFromNum(num), "id": (el.id || ""), "tag": (el.tagName ? String(el.tagName).toUpperCase() : ""), "label": describeDomActionLabel(el), "key": (el.getAttribute("data-key") || ""), "visible": ((rw > 0) && (rh > 0)), "rect": { "x": r4[0], "y": r4[1], "w": rw, "h": rh }, "el": el });
            }
            for (var si = 1; si < list.length; si++) {
              var cur = list[si];
              var sj = (si - 1);
              var _wbCap_3 = 16384, _wbCnt_3 = 0;
              while (((sj >= 0) && (list[sj].num > cur.num))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                list[(sj + 1)] = list[sj];
                sj = (sj - 1);
              }
              list[(sj + 1)] = cur;
            }
            return list;
          }
          function stripPinElList(items) {
            /* @dqf:L1986 [= MESH] */
            var out = [];
            for (var i = 0; i < items.length; i++) {
              var item = items[i];
              out.push({ "pin": item.pin, "num": item.num, "zone": item.zone, "id": item.id, "tag": item.tag, "label": item.label, "key": item.key, "visible": item.visible, "rect": item.rect });
            }
            return out;
          }
          function pinMapPublic(rootNode) {
            /* @dqf:L2007 [= MESH] */
            if ((activePinController && (!rootNode))) {
              return activePinController.pinMap();
            }
            return stripPinElList(collectPinMap(rootNode));
          }
          function activateElementSmart(el, viewCtrl) {
            /* @dqf:L2016 [= MESH] */
            if ((!el)) {
              return false;
            }
            if ((viewCtrl && ((typeof (viewCtrl.ensureViewForElement)) === "function"))) {
              viewCtrl.ensureViewForElement(el);
            }
            var tag = (el.tagName ? String(el.tagName).toLowerCase() : "");
            uiDomScrollIntoView(el, "nearest");
            if ((((tag === "input") || (tag === "textarea")) || (tag === "select"))) {
              var inpType = (((tag === "input") && el.getAttribute) ? String((el.getAttribute("type") || "")).toLowerCase() : "");
              if ((((inpType === "checkbox") || (inpType === "radio")) || (inpType === "button"))) {
                if (((typeof (el.click)) === "function")) {
                  el.click();
                }
              } else if (((typeof (el.focus)) === "function")) {
                el.focus();
              }
              return true;
            }
            if (((typeof (el.click)) === "function")) {
              el.click();
              return true;
            }
            if (((typeof (el.focus)) === "function")) {
              el.focus();
              return true;
            }
            return false;
          }
          function pinRenderNowCtx(c) {
            /* @dqf:L2040 [= MESH] */
            c.rafScheduled = false;
            if ((!c.layerEl)) {
              return;
            }
            c.layerEl.classList.toggle("hidden", (!c.open));
            uiDocBodyToggleClass("dqf-pins-on", c.open);
            if ((c.cfg.buttonEl && c.cfg.buttonEl.classList)) {
              c.cfg.buttonEl.classList.toggle("active", c.open);
            }
            if ((!c.open)) {
              uiDomSetHtml(c.layerEl, "");
              return;
            }
            var vp = uiViewportSize2(false, 800);
            var vw = vp[0];
            var vh = vp[1];
            var items = collectPinMap(c.cfg.rootEl);
            var html = [];
            for (var i = 0; i < items.length; i++) {
              var it = items[i];
              if ((!it.visible)) {
                continue;
              }
              var bx = clampIntV3((it.rect.x - 3), 2, (vw - 30));
              var by = clampIntV3((it.rect.y - 6), 2, (vh - 18));
              if ((((it.rect.y + it.rect.h) < 0) || (it.rect.y > vh))) {
                continue;
              }
              html.push((((((((("<span class=\"dqf-pin-badge\" data-zone=\"" + String(it.zone)) + "\" style=\"left:") + String(bx)) + "px;top:") + String(by)) + "px;\">#") + it.pin) + "<\/span>"));
            }
            uiDomSetHtml(c.layerEl, html.join(""));
          }
          function onPinRaf(frameIn) {
            /* @dqf:L2069 [= MESH] */
            pinRenderNowCtx((this));
          }
          function pinScheduleRefreshCtx(c) {
            /* @dqf:L2072 [= MESH] */
            if ((!c.open)) {
              return;
            }
            if (uiHasRaf()) {
              if (c.rafScheduled) {
                return;
              }
              c.rafScheduled = true;
              uiReqRaf(c.rafBound);
            } else {
              pinRenderNowCtx(c);
            }
          }
          function pinSetOpenCtx(c, nextOpen) {
            /* @dqf:L2084 [= MESH] */
            c.open = Boolean(nextOpen);
            pinRenderNowCtx(c);
            var chgFn = c.cfg.onChange;
            if (((typeof (chgFn)) === "function")) {
              chgFn(c.open);
            }
            return c.open;
          }
          function pinActivateCtx(c, pinCode) {
            /* @dqf:L2093 [= MESH] */
            var norm = padPin2(pinCode);
            if ((!norm)) {
              return null;
            }
            var items = collectPinMap(c.cfg.rootEl);
            for (var i = 0; i < items.length; i++) {
              if ((items[i].pin === norm)) {
                revealControlAncestors(items[i].el, c.cfg.viewCtrl);
                activateElementSmart(items[i].el, c.cfg.viewCtrl);
                flashControl(items[i].el, { "viewCtrl": c.cfg.viewCtrl, "scroll": false });
                pinScheduleRefreshCtx(c);
                return items[i];
              }
            }
            return null;
          }
          function onPinBtnClick(frameIn) {
            /* @dqf:L2110 [= MESH] */
            var c = (this);
            pinSetOpenCtx(c, (!c.open));
          }
          function onPinKeyDown(e) {
            /* @dqf:L2113 [= MESH] */
            var c = (this);
            if ((((e.altKey && (!e.ctrlKey)) && (!e.metaKey)) && ((e.key === "n") || (e.key === "N")))) {
              e.preventDefault();
              pinSetOpenCtx(c, (!c.open));
            }
          }
          function onPinWinChange(frameIn) {
            /* @dqf:L2122 [= MESH] */
            pinScheduleRefreshCtx((this));
          }
          function pinMethodIsOpen(frameIn) {
            /* @dqf:L2125 [= MESH] */
            return (this)._ctx.open;
          }
          function pinMethodSetOpen(nextOpen) {
            /* @dqf:L2128 [= MESH] */
            return pinSetOpenCtx((this)._ctx, nextOpen);
          }
          function pinMethodToggle(frameIn) {
            /* @dqf:L2131 [= MESH] */
            var c = (this)._ctx;
            return pinSetOpenCtx(c, (!c.open));
          }
          function pinMethodRefresh(frameIn) {
            /* @dqf:L2134 [= MESH] */
            pinScheduleRefreshCtx((this)._ctx);
          }
          function pinMethodActivate(pinCode) {
            /* @dqf:L2137 [= MESH] */
            return pinActivateCtx((this)._ctx, pinCode);
          }
          function pinMethodPinMap(frameIn) {
            /* @dqf:L2140 [= MESH] */
            return stripPinElList(collectPinMap((this)._ctx.cfg.rootEl));
          }
          function pinMethodUnbind(frameIn) {
            /* @dqf:L2143 [= MESH] */
            var api = (this);
            var c = api._ctx;
            if ((c.cfg.buttonEl && c.cfg.buttonEl.removeEventListener)) {
              c.cfg.buttonEl.removeEventListener("click", c.onBtn);
            }
            if (c.onKey) {
              uiWinRemoveListener("keydown", c.onKey, undefined);
            }
            uiWinRemoveListener("scroll", c.onWinChange, true);
            uiWinRemoveListener("resize", c.onWinChange, undefined);
            uiWinRemoveListener("click", c.onWinChange, true);
            if ((c.layerEl && c.layerEl.parentNode)) {
              c.layerEl.parentNode.removeChild(c.layerEl);
            }
            if ((activePinController === api)) {
              activePinController = null;
            }
          }
          function initPinOverlay(opts) {
            /* @dqf:L2158 [= MESH] */
            assertKnownKeys("initPinOverlay", opts, KEYS_INIT_PIN);
            var cfg = (opts || {});
            var layerEl = null;
            if (uiHasDocumentBody()) {
              layerEl = uiDocCreateEl("div");
              layerEl.className = "dqf-pin-layer hidden mono";
              layerEl.setAttribute("aria-hidden", "true");
              uiDocAppendBody(layerEl);
            }
            var ctx = { "cfg": cfg, "open": Boolean(cfg.initialOpen), "layerEl": layerEl, "rafScheduled": false, "rafBound": null, "onBtn": null, "onKey": null, "onWinChange": null };
            ctx.rafBound = onPinRaf.bind(ctx);
            ctx.onBtn = onPinBtnClick.bind(ctx);
            ctx.onWinChange = onPinWinChange.bind(ctx);
            if ((cfg.buttonEl && cfg.buttonEl.addEventListener)) {
              cfg.buttonEl.addEventListener("click", ctx.onBtn);
            }
            if ((cfg.enableShortcuts !== false)) {
              var kh = onPinKeyDown.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onKey = kh;
              }
            }
            uiWinAddListener("scroll", ctx.onWinChange, true);
            uiWinAddListener("resize", ctx.onWinChange, undefined);
            uiWinAddListener("click", ctx.onWinChange, true);
            pinRenderNowCtx(ctx);
            var api = { "_ctx": ctx, "isOpen": null, "setOpen": null, "toggle": null, "refresh": null, "activatePin": null, "pinMap": null, "unbind": null };
            api.isOpen = pinMethodIsOpen.bind(api);
            api.setOpen = pinMethodSetOpen.bind(api);
            api.toggle = pinMethodToggle.bind(api);
            api.refresh = pinMethodRefresh.bind(api);
            api.activatePin = pinMethodActivate.bind(api);
            api.pinMap = pinMethodPinMap.bind(api);
            api.unbind = pinMethodUnbind.bind(api);
            activePinController = api;
            return api;
          }
          function matchesKeySpec(e, specStr) {
            /* @dqf:L2216 [= MESH] */
            var spec = String((specStr || "")).trim();
            if ((!spec)) {
              return false;
            }
            var parts = spec.split("+");
            var wantAlt = false;
            var wantCtrl = false;
            var wantShift = false;
            var mainKey = "";
            for (var i = 0; i < parts.length; i++) {
              var p = parts[i].trim().toLowerCase();
              if ((p === "alt")) {
                wantAlt = true;
              } else if ((((p === "ctrl") || (p === "cmd")) || (p === "meta"))) {
                wantCtrl = true;
              } else if ((p === "shift")) {
                wantShift = true;
              } else {
                mainKey = parts[i].trim();
              }
            }
            var hasCtrl = Boolean((e.ctrlKey || e.metaKey));
            if (((Boolean(e.altKey) !== wantAlt) || (hasCtrl !== wantCtrl))) {
              return false;
            }
            if ((wantShift && (!e.shiftKey))) {
              return false;
            }
            return (String((e.key || "")).toLowerCase() === mainKey.toLowerCase());
          }
          function onRunDomPaletteCmd(frameIn) {
            /* @dqf:L2239 [= MESH] */
            var job = (this);
            revealControlAncestors(job.el, job.viewCtrl);
            activateElementSmart(job.el, job.viewCtrl);
            flashControl(job.el, { "viewCtrl": job.viewCtrl, "scroll": false });
          }
          function onOpenDebugTweaksCmd(frameIn) {
            /* @dqf:L2247 [= MESH] */
            var dc = (this).debugCtrl;
            if (dc) {
              dc.open("tweaks");
            }
          }
          function onOpenDebugWiringCmd(frameIn) {
            /* @dqf:L2253 [= MESH] */
            var dc = (this).debugCtrl;
            if (dc) {
              dc.open("wiring");
            }
          }
          function scClearChordCtx(c) {
            /* @dqf:L2259 [= MESH] */
            c.chordArmed = false;
            c.chordBuf = "";
            if (c.chordTimer) {
              uiClearTimeout(c.chordTimer);
              c.chordTimer = 0;
            }
            if (c.chordEl) {
              c.chordEl.classList.add("hidden");
            }
          }
          function onScClearChordTimer(frameIn) {
            /* @dqf:L2270 [= MESH] */
            scClearChordCtx((this));
          }
          function scShowChordStatusCtx(c, txt) {
            /* @dqf:L2273 [= MESH] */
            if (((!c.chordEl) && uiHasDocumentBody())) {
              c.chordEl = uiDocCreateEl("div");
              c.chordEl.className = "dqf-chord-pill mono hidden";
              uiDocAppendBody(c.chordEl);
            }
            if (c.chordEl) {
              c.chordEl.textContent = txt;
              c.chordEl.classList.remove("hidden");
            }
          }
          function scGatherCommandsCtx(c) {
            /* @dqf:L2286 [= MESH] */
            var out = [];
            var seenIds = Object.create(null);
            for (var i = 0; i < c.customCommands.length; i++) {
              var cc = c.customCommands[i];
              if (((!cc) || (!cc.label))) {
                continue;
              }
              var cid = (cc.id || ("cmd_" + String(i)));
              seenIds[cid] = 1;
              out.push({ "id": cid, "pin": (cc.pin ? padPin2(cc.pin) : ""), "label": String(cc.label), "key": (cc.key ? String(cc.key) : ""), "group": (cc.group ? String(cc.group) : "Action"), "run": cc.run });
            }
            if (uiHasDocumentQuery()) {
              ensureAutoPins(undefined);
              var domNodes = uiDocQueryAll("[data-pin],[data-key],[data-cmd]");
              for (var d = 0; d < domNodes.length; d++) {
                var el = domNodes[d];
                var pin = (el.getAttribute("data-pin") ? padPin2(el.getAttribute("data-pin")) : "");
                var key = (el.getAttribute("data-key") || "");
                var lbl = describeDomActionLabel(el);
                var did = (el.id || (pin ? ("pin_" + pin) : ("dom_" + String(d))));
                if ((seenIds[did] || (!lbl))) {
                  continue;
                }
                seenIds[did] = 1;
                out.push({ "id": did, "pin": pin, "label": lbl, "key": key, "group": (pin ? ("Zone " + String(pinZoneFromNum(parseInt(pin, 10)))) : "Control"), "el": el, "run": onRunDomPaletteCmd.bind({ "el": el, "viewCtrl": c.cfg.viewCtrl }) });
              }
            }
            return out;
          }
          function scRefreshHelpTableCtx(c) {
            /* @dqf:L2329 [= MESH] */
            var tbody = c.cfg.shortcutsTableBodyEl;
            if ((!tbody)) {
              return;
            }
            var cmds = scGatherCommandsCtx(c);
            var rows = ["<tr><td><span class=\"kbd\">Ctrl+K<\/span> / <span class=\"kbd\">/<\/span><\/td><td>Open fuzzy command &amp; #pin jump palette<\/td><\/tr>", "<tr><td><span class=\"kbd\">#01<\/span>..<span class=\"kbd\">#399<\/span><\/td><td>Type <code>#<\/code> + 2 or 3 digits (or <code>Enter<\/code>) to focus, flash &amp; trigger any control<\/td><\/tr>", "<tr><td><span class=\"kbd\">Alt+N<\/span><\/td><td>Toggle zero-layout-shift <code>#N<\/code> UI pin callout badges<\/td><\/tr>", "<tr><td><span class=\"kbd\">Alt+1<\/span> / <span class=\"kbd\">2<\/span> / <span class=\"kbd\">3<\/span><\/td><td>Switch <code>Focus<\/code> / <code>Studio<\/code> / <code>Bench<\/code> density tier<\/td><\/tr>"];
            var seenKeys = Object.create(null);
            seenKeys["ctrl+k"] = 1;
            seenKeys["alt+n"] = 1;
            seenKeys["alt+1"] = 1;
            seenKeys["alt+2"] = 1;
            seenKeys["alt+3"] = 1;
            for (var i = 0; i < cmds.length; i++) {
              var cmd = cmds[i];
              if ((!cmd.key)) {
                continue;
              }
              var kLow = cmd.key.toLowerCase();
              if (seenKeys[kLow]) {
                continue;
              }
              seenKeys[kLow] = 1;
              var pinTag = (cmd.pin ? ((" <span style=\"color:var(--muted);\">[#" + escUiHtml(cmd.pin)) + "]<\/span>") : "");
              rows.push(((((("<tr><td><span class=\"kbd\">" + escUiHtml(cmd.key)) + "<\/span><\/td><td>") + escUiHtml(cmd.label)) + pinTag) + "<\/td><\/tr>"));
            }
            uiDomSetHtml(tbody, rows.join(""));
          }
          function scRenderPaletteListCtx(c) {
            /* @dqf:L2358 [= MESH] */
            if ((!c.listEl)) {
              return;
            }
            var q = (c.inputEl ? String((c.inputEl.value || "")).trim() : "");
            var all = scGatherCommandsCtx(c);
            var scored = [];
            for (var i = 0; i < all.length; i++) {
              var cmd = all[i];
              var hay = ((((((cmd.pin ? (("#" + cmd.pin) + " ") : "") + cmd.label) + " ") + cmd.group) + " ") + cmd.key);
              var sc = scoreFuzzyInt(q, hay);
              if ((sc > 0)) {
                scored.push({ "cmd": cmd, "score": sc, "order": i });
              }
            }
            for (var si = 1; si < scored.length; si++) {
              var cur = scored[si];
              var sj = (si - 1);
              var _wbCap_4 = 16384, _wbCnt_4 = 0;
              while (((sj >= 0) && ((scored[sj].score < cur.score) || ((scored[sj].score === cur.score) && (scored[sj].order > cur.order))))) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                scored[(sj + 1)] = scored[sj];
                sj = (sj - 1);
              }
              scored[(sj + 1)] = cur;
            }
            c.filteredCmds = [];
            var lim = Math.min(28, scored.length);
            for (var k = 0; k < lim; k++) {
              c.filteredCmds.push(scored[k].cmd);
            }
            if ((c.selIdx >= c.filteredCmds.length)) {
              c.selIdx = 0;
            }
            if ((c.filteredCmds.length === 0)) {
              uiDomSetHtml(c.listEl, "<div style=\"padding:10px 12px;color:var(--muted);font-size:11px;\">No matching commands or #pins.<\/div>");
              return;
            }
            var html = [];
            for (var r = 0; r < c.filteredCmds.length; r++) {
              var item = c.filteredCmds[r];
              var pinBadge = (item.pin ? (("<span style=\"color:var(--amber);margin-right:6px;\">#" + escUiHtml(item.pin)) + "<\/span>") : "");
              var rightKey = (item.key ? (("<span class=\"kbd\">" + escUiHtml(item.key)) + "<\/span>") : (("<span style=\"color:var(--muted);font-size:10px;\">" + escUiHtml(item.group)) + "<\/span>"));
              html.push((((((((((("<button type=\"button\" class=\"dqf-cmdk-item" + ((r === c.selIdx) ? " is-sel" : "")) + "\" data-cidx=\"") + String(r)) + "\">") + "<span style=\"overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\">") + pinBadge) + escUiHtml(item.label)) + "<\/span>") + rightKey) + "<\/button>"));
            }
            uiDomSetHtml(c.listEl, html.join(""));
          }
          function scClosePaletteCtx(c) {
            /* @dqf:L2405 [= MESH] */
            c.paletteOpen = false;
            if (c.backdropEl) {
              c.backdropEl.classList.add("hidden");
            }
          }
          function scExecPaletteIdxCtx(c, idx) {
            /* @dqf:L2411 [= MESH] */
            var chosen = c.filteredCmds[idx];
            scClosePaletteCtx(c);
            if ((!chosen)) {
              return;
            }
            var runFn = chosen.run;
            if (((typeof (runFn)) === "function")) {
              runFn();
            }
            var execFn = c.cfg.onExecute;
            if (((typeof (execFn)) === "function")) {
              execFn({ "layer": "palette", "command": chosen });
            }
          }
          function onScBackdropClick(e) {
            /* @dqf:L2422 [= MESH] */
            var c = (this);
            if ((e.target === c.backdropEl)) {
              scClosePaletteCtx(c);
            }
          }
          function onScInputEdit(frameIn) {
            /* @dqf:L2428 [= MESH] */
            var c = (this);
            c.selIdx = 0;
            scRenderPaletteListCtx(c);
          }
          function onScInputKeyDown(e) {
            /* @dqf:L2435 [= MESH] */
            var c = (this);
            if ((e.key === "ArrowDown")) {
              e.preventDefault();
              if ((c.filteredCmds.length > 0)) {
                c.selIdx = ((c.selIdx + 1) % c.filteredCmds.length);
              }
              scRenderPaletteListCtx(c);
            } else if ((e.key === "ArrowUp")) {
              e.preventDefault();
              if ((c.filteredCmds.length > 0)) {
                c.selIdx = (((c.selIdx - 1) + c.filteredCmds.length) % c.filteredCmds.length);
              }
              scRenderPaletteListCtx(c);
            } else if ((e.key === "Enter")) {
              e.preventDefault();
              scExecPaletteIdxCtx(c, c.selIdx);
            } else if ((e.key === "Escape")) {
              e.preventDefault();
              e.stopPropagation();
              scClosePaletteCtx(c);
            }
          }
          function onScListClick(e) {
            /* @dqf:L2456 [= MESH] */
            var c = (this);
            var btn = ((e.target && e.target.closest) ? e.target.closest("button.dqf-cmdk-item") : null);
            if ((!btn)) {
              return;
            }
            var idx = parseInt(btn.getAttribute("data-cidx"), 10);
            if ((!Number.isNaN(idx))) {
              scExecPaletteIdxCtx(c, idx);
            }
          }
          function scEnsurePaletteDomCtx(c) {
            /* @dqf:L2465 [= MESH] */
            if ((c.backdropEl || (!uiHasDocumentBody()))) {
              return;
            }
            c.backdropEl = uiDocCreateEl("div");
            c.backdropEl.className = "dqf-cmdk-backdrop hidden";
            c.backdropEl.setAttribute("role", "dialog");
            c.backdropEl.setAttribute("aria-modal", "true");
            uiDomSetHtml(c.backdropEl, ((((((("<div class=\"dqf-cmdk-box\">" + "<input type=\"text\" class=\"dqf-cmdk-input mono\" placeholder=\"Type a command, skin, view, or #pin (e.g. #21, Focus, Electrical, Heal)...\" aria-label=\"Command Palette Search\" />") + "<div class=\"dqf-cmdk-list mono\"><\/div>") + "<div class=\"dqf-cmdk-ftr mono\">") + "<span>\u2191/\u2193 Select \u2022 Enter Run \u2022 Esc Close<\/span>") + "<span>Tip: Type #NN outside inputs for direct pin chords<\/span>") + "<\/div>") + "<\/div>"));
            uiDocAppendBody(c.backdropEl);
            c.inputEl = c.backdropEl.querySelector(".dqf-cmdk-input");
            c.listEl = c.backdropEl.querySelector(".dqf-cmdk-list");
            c.backdropEl.addEventListener("click", onScBackdropClick.bind(c));
            c.inputEl.addEventListener("input", onScInputEdit.bind(c));
            c.inputEl.addEventListener("keydown", onScInputKeyDown.bind(c));
            c.listEl.addEventListener("click", onScListClick.bind(c));
          }
          function scOpenPaletteCtx(c, initialQuery) {
            /* @dqf:L2491 [= MESH] */
            scClearChordCtx(c);
            scEnsurePaletteDomCtx(c);
            if ((!c.backdropEl)) {
              return;
            }
            c.paletteOpen = true;
            c.backdropEl.classList.remove("hidden");
            if (c.inputEl) {
              c.inputEl.value = (initialQuery ? String(initialQuery) : "");
              c.selIdx = 0;
              scRenderPaletteListCtx(c);
              c.inputEl.focus();
            }
          }
          function scTogglePaletteCtx(c) {
            /* @dqf:L2506 [= MESH] */
            if (c.paletteOpen) {
              scClosePaletteCtx(c);
            } else {
              scOpenPaletteCtx(c, "");
            }
          }
          function scCommitPinChordCtx(c, rawDigits) {
            /* @dqf:L2512 [= MESH] */
            var targetPin = padPin2(rawDigits);
            scClearChordCtx(c);
            if ((!targetPin)) {
              return;
            }
            var hit = ((c.cfg.pinCtrl && ((typeof (c.cfg.pinCtrl.activatePin)) === "function")) ? c.cfg.pinCtrl.activatePin(targetPin) : null);
            if (((!hit) && uiHasDocument())) {
              ensureAutoPins(undefined);
              var pNode = (uiDocQuery((("[data-pin=\"" + targetPin) + "\"]")) || uiDocQuery((("[data-pin=\"" + String(parseInt(targetPin, 10))) + "\"]")));
              if (pNode) {
                revealControlAncestors(pNode, c.cfg.viewCtrl);
                activateElementSmart(pNode, c.cfg.viewCtrl);
                flashControl(pNode, { "viewCtrl": c.cfg.viewCtrl, "scroll": false });
                hit = { "pin": targetPin, "label": describeDomActionLabel(pNode) };
              }
            }
            var execFn = c.cfg.onExecute;
            if (((typeof (execFn)) === "function")) {
              execFn({ "layer": "chord", "pin": targetPin, "found": Boolean(hit), "item": hit });
            }
          }
          function onScCommit2DigitTimer(frameIn) {
            /* @dqf:L2536 [= MESH] */
            var job = (this);
            scCommitPinChordCtx(job.ctx, job.digits);
          }
          function onScBtnOpenClick(frameIn) {
            /* @dqf:L2542 [= MESH] */
            scTogglePaletteCtx((this));
          }
          function onScGlobalKeyDown(e) {
            /* @dqf:L2545 [= MESH] */
            var c = (this);
            if ((((e.ctrlKey || e.metaKey) && (!e.altKey)) && ((e.key === "k") || (e.key === "K")))) {
              e.preventDefault();
              scTogglePaletteCtx(c);
              return;
            }
            if (c.paletteOpen) {
              return;
            }
            var inEdit = isEditableTarget(e.target);
            if (((((!inEdit) && (!e.ctrlKey)) && (!e.metaKey)) && (!e.altKey))) {
              if (c.chordArmed) {
                if ((e.key === "Escape")) {
                  e.preventDefault();
                  scClearChordCtx(c);
                  return;
                }
                if (((e.key === "Enter") && (c.chordBuf.length >= 1))) {
                  e.preventDefault();
                  scCommitPinChordCtx(c, c.chordBuf);
                  return;
                }
                if (((e.key >= "0") && (e.key <= "9"))) {
                  e.preventDefault();
                  c.chordBuf = (c.chordBuf + e.key);
                  if (c.chordTimer) {
                    uiClearTimeout(c.chordTimer);
                    c.chordTimer = 0;
                  }
                  if ((c.chordBuf.length >= 3)) {
                    scCommitPinChordCtx(c, c.chordBuf.slice(0, 3));
                    return;
                  }
                  if ((c.chordBuf.length === 2)) {
                    var allPinsNow = collectPinMap(undefined);
                    var has3DigitPrefix = false;
                    for (var pi = 0; pi < allPinsNow.length; pi++) {
                      if (((allPinsNow[pi].pin.length >= 3) && (allPinsNow[pi].pin.indexOf(c.chordBuf) === 0))) {
                        has3DigitPrefix = true;
                        break;
                      }
                    }
                    if ((!has3DigitPrefix)) {
                      scCommitPinChordCtx(c, c.chordBuf);
                    } else {
                      scShowChordStatusCtx(c, (("#" + c.chordBuf) + "_ (type 3rd digit or wait)"));
                      c.chordTimer = uiSetTimeout(onScCommit2DigitTimer.bind({ "ctx": c, "digits": c.chordBuf }), 440);
                    }
                    return;
                  }
                  scShowChordStatusCtx(c, (("#" + c.chordBuf) + "_"));
                  c.chordTimer = uiSetTimeout(c.clearChordBound, 2600);
                  return;
                }
                scClearChordCtx(c);
              }
              if ((e.key === "#")) {
                e.preventDefault();
                c.chordArmed = true;
                c.chordBuf = "";
                scShowChordStatusCtx(c, "#___ (2 or 3-digit pin)");
                if (c.chordTimer) {
                  uiClearTimeout(c.chordTimer);
                }
                c.chordTimer = uiSetTimeout(c.clearChordBound, 2600);
                return;
              }
              if (((c.cfg.enableSlash !== false) && (e.key === "/"))) {
                e.preventDefault();
                scOpenPaletteCtx(c, "");
                return;
              }
            }
            if (uiHasDocumentQuery()) {
              var autoNodes = uiDocQueryAll("[data-key][data-key-bind=\"auto\"]");
              for (var a = 0; a < autoNodes.length; a++) {
                var aEl = autoNodes[a];
                var kSpec = (aEl.getAttribute("data-key") || "");
                var needsMod = ((kSpec.toLowerCase().indexOf("alt+") >= 0) || (kSpec.toLowerCase().indexOf("ctrl+") >= 0));
                if ((inEdit && (!needsMod))) {
                  continue;
                }
                if (matchesKeySpec(e, kSpec)) {
                  e.preventDefault();
                  activateElementSmart(aEl, c.cfg.viewCtrl);
                  var execFn2 = c.cfg.onExecute;
                  if (((typeof (execFn2)) === "function")) {
                    execFn2({ "layer": "data-key", "key": kSpec, "label": describeDomActionLabel(aEl) });
                  }
                  return;
                }
              }
            }
          }
          function scMethodOpen(q) {
            /* @dqf:L2629 [= MESH] */
            scOpenPaletteCtx((this)._ctx, q);
          }
          function scMethodClose(frameIn) {
            /* @dqf:L2632 [= MESH] */
            scClosePaletteCtx((this)._ctx);
          }
          function scMethodToggle(frameIn) {
            /* @dqf:L2635 [= MESH] */
            scTogglePaletteCtx((this)._ctx);
          }
          function scMethodRefreshHelp(frameIn) {
            /* @dqf:L2638 [= MESH] */
            scRefreshHelpTableCtx((this)._ctx);
          }
          function scMethodListCmds(frameIn) {
            /* @dqf:L2641 [= MESH] */
            return scGatherCommandsCtx((this)._ctx);
          }
          function scMethodUnbind(frameIn) {
            /* @dqf:L2644 [= MESH] */
            var c = (this)._ctx;
            scClearChordCtx(c);
            if ((c.debugCtrl && ((typeof (c.debugCtrl.unbind)) === "function"))) {
              c.debugCtrl.unbind();
            }
            if ((c.cfg.paletteBtnEl && c.cfg.paletteBtnEl.removeEventListener)) {
              c.cfg.paletteBtnEl.removeEventListener("click", c.onBtnOpen);
            }
            if (c.onKey) {
              uiWinRemoveListener("keydown", c.onKey, undefined);
            }
            if ((c.backdropEl && c.backdropEl.parentNode)) {
              c.backdropEl.parentNode.removeChild(c.backdropEl);
            }
            if ((c.chordEl && c.chordEl.parentNode)) {
              c.chordEl.parentNode.removeChild(c.chordEl);
            }
          }
          function initShortcuts(opts) {
            /* @dqf:L2657 [= MESH] */
            assertKnownKeys("initShortcuts", opts, KEYS_INIT_SHORTCUTS);
            var cfg = (opts || {});
            var customCmds = (Array.isArray(cfg.commands) ? cfg.commands.slice() : []);
            var ctx = { "cfg": cfg, "customCommands": customCmds, "chordBuf": "", "chordArmed": false, "chordTimer": 0, "chordEl": null, "backdropEl": null, "inputEl": null, "listEl": null, "paletteOpen": false, "filteredCmds": [], "selIdx": 0, "clearChordBound": null, "onBtnOpen": null, "onKey": null, "debugCtrl": null };
            ctx.clearChordBound = onScClearChordTimer.bind(ctx);
            ctx.onBtnOpen = onScBtnOpenClick.bind(ctx);
            if ((cfg.paletteBtnEl && cfg.paletteBtnEl.addEventListener)) {
              cfg.paletteBtnEl.addEventListener("click", ctx.onBtnOpen);
            }
            var kh = onScGlobalKeyDown.bind(ctx);
            if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
              ctx.onKey = kh;
            }
            scRefreshHelpTableCtx(ctx);
            if ((cfg.enableDebugInspector !== false)) {
              var dc = initDebugInspector({ "enableShortcuts": true });
              ctx.debugCtrl = dc;
              customCmds.push({ "id": "dqf_open_debug_wiring", "key": "Alt+F", "group": "Diagnostics", "label": "Open Debug, Default-Diff & Cartridge Wiring Inspector", "run": onOpenDebugTweaksCmd.bind({ "debugCtrl": dc }) });
              customCmds.push({ "id": "dqf_open_cartridge_wiring", "key": "", "group": "Diagnostics", "label": "Inspect Live SISO Cartridge Wiring & Root-Cause DAG", "run": onOpenDebugWiringCmd.bind({ "debugCtrl": dc }) });
              scRefreshHelpTableCtx(ctx);
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "openPalette": scMethodOpen.bind(wrap), "closePalette": scMethodClose.bind(wrap), "togglePalette": scMethodToggle.bind(wrap), "refreshHelpTable": scMethodRefreshHelp.bind(wrap), "listCommands": scMethodListCmds.bind(wrap), "scoreQuery": scoreFuzzyInt, "debugInspector": ctx.debugCtrl, "unbind": scMethodUnbind.bind(wrap) };
          }
          function dualLabelsCycle(frameIn) {
            /* @dqf:L2723 [= MESH] */
            var c = (this)._ctx;
            c.idx = ((c.idx + 1) % 3);
            uiDocBodySetAttr("data-label-mode", c.modes[c.idx]);
            if (c.badgeEl) {
              c.badgeEl.textContent = ("Labels: " + c.labels[c.idx]);
            }
            return c.modes[c.idx];
          }
          function bindDualLabels(badgeEl) {
            /* @dqf:L2732 [= MESH] */
            var wrap = { "_ctx": { "badgeEl": (badgeEl || null), "modes": ["dual", "friendly", "tech"], "labels": ["Dual (Alt+T)", "Friendly (Alt+T)", "Technical (Alt+T)"], "idx": 0 } };
            return { "_ctx": wrap._ctx, "cycle": dualLabelsCycle.bind(wrap) };
          }
          function springInterpolateSkinStr(val) {
            /* @dqf:L2750 [= MESH] */
            var skPort = skinOpt.get();
            if ((((!skPort) || (!skPort.ops)) || ((typeof (skPort.ops.interpolate)) !== "function"))) {
              return val;
            }
            var curSkin = (uiDocBodyGetAttr("data-dqf-skin") || "rosetta");
            if (Array.isArray(val)) {
              var outArr = [];
              for (var i = 0; i < val.length; i++) {
                outArr.push(skPort.ops.interpolate(String((val[i] || "")), curSkin));
              }
              return outArr;
            }
            return (((typeof (val)) === "string") ? skPort.ops.interpolate(val, curSkin) : val);
          }
          function springRebuildTopicsCtx(c) {
            /* @dqf:L2765 [= MESH] */
            var curSkin = (uiDocBodyGetAttr("data-dqf-skin") || "rosetta");
            for (var i = 0; i < c.allTopicKeys.length; i++) {
              var k = c.allTopicKeys[i];
              var srcT = c.rawTopics[k];
              if ((!srcT)) {
                continue;
              }
              var unitSuffix = (((srcT.skinHints && srcT.skinHints[curSkin]) && srcT.skinHints[curSkin].unit) ? ((" [" + srcT.skinHints[curSkin].unit) + "]") : "");
              c.topics[k] = { "title": (springInterpolateSkinStr((srcT.title || k)) + unitSuffix), "short": springInterpolateSkinStr((((srcT.short || srcT.l1) || srcT.title) || k)), "l1": springInterpolateSkinStr((srcT.l1 || "")), "l2": springInterpolateSkinStr((srcT.l2 || "")), "eq": (srcT.eq || ""), "l3": springInterpolateSkinStr((srcT.l3 || "")), "rel": (srcT.rel || null) };
            }
          }
          function springResolveGripTarget(hostOrGrip) {
            /* @dqf:L2787 [= MESH] */
            if ((!hostOrGrip)) {
              return null;
            }
            if ((hostOrGrip.__dqfGripEl && hostOrGrip.__dqfGripEl.isConnected)) {
              return hostOrGrip.__dqfGripEl;
            }
            return hostOrGrip;
          }
          function springHideWhisperCtx(c) {
            /* @dqf:L2794 [= MESH] */
            if (c.hoverTimer) {
              uiClearTimeout(c.hoverTimer);
              c.hoverTimer = 0;
            }
            c.whisper.classList.add("hidden");
          }
          function springShowWhisperCtx(c, host, key) {
            /* @dqf:L2803 [= MESH] */
            if ((((!c.hoverEnabled) || c.pulling) || (!c.card.classList.contains("hidden")))) {
              return;
            }
            var t = c.topics[key];
            if ((!t)) {
              return;
            }
            var summary = String(((t.short || t.l1) || t.title));
            if ((summary.length > 82)) {
              summary = (summary.slice(0, 80) + "...");
            }
            c.whisper.textContent = (("1 \u00b7 " + summary) + " \u00b7 \u2af6\u25b8 pull 2/3");
            c.whisper.classList.remove("hidden");
            var target = springResolveGripTarget(host);
            if ((target && ((typeof (target.getBoundingClientRect)) === "function"))) {
              var r4 = uiDomBoundingRectTrunc4(target);
              if (((r4[2] === 0) && (r4[3] === 0))) {
                springHideWhisperCtx(c);
                return;
              }
              var vp = uiViewportSize2(true, 820);
              var vw = vp[0];
              var vh = vp[1];
              var wW = clampIntV3((c.whisper.offsetWidth || 280), 180, 344);
              var wH = Math.max(24, (c.whisper.offsetHeight || 28));
              var leftPx = clampIntV3((r4[0] - 8), 8, ((vw - wW) - 8));
              var topPx = ((r4[1] + r4[3]) + 6);
              if (((topPx + wH) > (vh - 8))) {
                topPx = Math.max(8, ((r4[1] - wH) - 6));
              }
              c.whisper.style.left = (String(leftPx) + "px");
              c.whisper.style.top = (String(topPx) + "px");
            }
          }
          function springLevelForPullCtx(c, px) {
            /* @dqf:L2829 [= MESH] */
            if (c.foldedL2) {
              return 2;
            }
            if ((c.latched || (px >= 135))) {
              return 3;
            }
            if ((px >= 10)) {
              return 2;
            }
            return 1;
          }
          function springCardWidthCtx(c, px) {
            /* @dqf:L2837 [= MESH] */
            if (c.foldedL2) {
              return 348;
            }
            if (c.latched) {
              return 456;
            }
            var clamped = clampIntV3(px, 0, 240);
            return (320 + cleanZero(Math.trunc(((clamped * 136)) / 240)));
          }
          function springPositionCardCtx(c, widthPx) {
            /* @dqf:L2845 [= MESH] */
            var vp = uiViewportSize2(true, 820);
            var vw = vp[0];
            var vh = vp[1];
            var rightReserve = ((c.drawerOpen && (vw >= 1040)) ? 412 : 14);
            var effW = Math.min(widthPx, Math.max(240, ((vw - rightReserve) - 14)));
            c.card.style.width = (String(effW) + "px");
            var target = springResolveGripTarget((c.gripEl || c.anchorEl));
            if ((((!target) || (!target.isConnected)) || ((typeof (target.getBoundingClientRect)) !== "function"))) {
              c.card.style.left = "auto";
              c.card.style.right = (String(rightReserve) + "px");
              c.card.style.top = "62px";
              return;
            }
            var r4 = uiDomBoundingRectTrunc4(target);
            if (((r4[2] === 0) && (r4[3] === 0))) {
              c.card.style.left = "auto";
              c.card.style.right = (String(rightReserve) + "px");
              c.card.style.top = "62px";
              return;
            }
            var maxLeft = Math.max(10, ((vw - effW) - rightReserve));
            var leftPx = clampIntV3((r4[0] - 16), 10, maxLeft);
            c.card.style.right = "auto";
            c.card.style.left = (String(leftPx) + "px");
            var cardH = Math.max(88, (c.card.offsetHeight || 190));
            var maxTop = Math.max(52, ((vh - cardH) - 10));
            var belowTop = ((r4[1] + r4[3]) + 8);
            var aboveTop = ((r4[1] - cardH) - 8);
            var topPx = belowTop;
            if ((belowTop > maxTop)) {
              if (((aboveTop >= 52) && (aboveTop <= maxTop))) {
                topPx = aboveTop;
              } else {
                topPx = maxTop;
              }
            } else if ((topPx < 52)) {
              topPx = 52;
            }
            c.card.style.top = (String(topPx) + "px");
          }
          function springPulseTopicDom(key) {
            /* @dqf:L2885 [= MESH] */
            if ((!key)) {
              return;
            }
            var target = uiDocQuery((((("[data-doc=\"" + key) + "\"],[data-doc-input=\"") + key) + "\"]"));
            if ((!target)) {
              return;
            }
            target.classList.remove("dqf-doc-pulse");
            uiDomForceReflow(target);
            target.classList.add("dqf-doc-pulse");
          }
          function springGetRelatedKeysCtx(c, key) {
            /* @dqf:L2895 [= MESH] */
            var t = c.topics[key];
            if ((!t)) {
              return [];
            }
            if ((Array.isArray(t.rel) && (t.rel.length > 0))) {
              var outR = [];
              for (var r = 0; r < t.rel.length; r++) {
                if (c.topics[t.rel[r]]) {
                  outR.push(t.rel[r]);
                }
              }
              return outR;
            }
            var idx = c.topicKeys.indexOf(key);
            if (((idx < 0) || (c.topicKeys.length < 2))) {
              return [];
            }
            var out = [];
            var prev = c.topicKeys[(((idx - 1) + c.topicKeys.length) % c.topicKeys.length)];
            var next = c.topicKeys[((idx + 1) % c.topicKeys.length)];
            if ((prev !== key)) {
              out.push(prev);
            }
            if (((next !== key) && (next !== prev))) {
              out.push(next);
            }
            return out;
          }
          function springFormatL3Html(l3Val) {
            /* @dqf:L2916 [= MESH] */
            if ((!l3Val)) {
              return "";
            }
            if (Array.isArray(l3Val)) {
              var ps = [];
              for (var i = 0; i < l3Val.length; i++) {
                ps.push((("<p style=\"margin:0 0 8px 0;\">" + String(l3Val[i])) + "<\/p>"));
              }
              return ps.join("");
            }
            return String(l3Val);
          }
          function springRenderRelPillsHtmlCtx(c, key) {
            /* @dqf:L2929 [= MESH] */
            var rels = springGetRelatedKeysCtx(c, key);
            if ((rels.length === 0)) {
              return "";
            }
            var pills = [];
            for (var i = 0; i < rels.length; i++) {
              var rk = rels[i];
              pills.push((((("<button type=\"button\" class=\"dqf-rel-pill mono\" data-rel-topic=\"" + rk) + "\">\u21aa ") + c.topics[rk].title) + "<\/button>"));
            }
            return (("<div style=\"display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;padding-top:7px;border-top:1px dashed var(--border,#1d2c4a);\">" + pills.join("")) + "<\/div>");
          }
          function onSpringRelPillClick(frameIn) {
            /* @dqf:L2941 [= MESH] */
            var job = (this);
            var c = job.ctx;
            var nxtKey = job.btn.getAttribute("data-rel-topic");
            if ((!c.topics[nxtKey])) {
              return;
            }
            c.activeKey = nxtKey;
            c.anchorEl = uiDocQuery((("[data-doc=\"" + nxtKey) + "\"]"));
            c.gripEl = springResolveGripTarget(c.anchorEl);
            springPulseTopicDom(nxtKey);
            if ((job.preferDrawer || c.drawerOpen)) {
              springRenderDrawerCtx(c);
            }
            if ((!c.card.classList.contains("hidden"))) {
              c.latched = true;
              c.foldedL2 = false;
              c.pullPx = 220;
              springRenderCardCtx(c);
            }
          }
          function springBindRelPillClicksCtx(c, container, preferDrawer) {
            /* @dqf:L2960 [= MESH] */
            var btns = container.querySelectorAll("[data-rel-topic]");
            for (var i = 0; i < btns.length; i++) {
              btns[i].onclick = onSpringRelPillClick.bind({ "ctx": c, "btn": btns[i], "preferDrawer": preferDrawer });
            }
          }
          function springStepTopicOffsetCtx(c, delta) {
            /* @dqf:L2968 [= MESH] */
            if ((c.topicKeys.length === 0)) {
              return;
            }
            var idx = c.topicKeys.indexOf(c.activeKey);
            if ((idx < 0)) {
              idx = 0;
            }
            var nxt = c.topicKeys[euclidModV3((idx + delta), c.topicKeys.length)];
            c.activeKey = nxt;
            c.anchorEl = uiDocQuery((("[data-doc=\"" + nxt) + "\"]"));
            c.gripEl = springResolveGripTarget(c.anchorEl);
            springPulseTopicDom(nxt);
            if (c.drawerOpen) {
              springRenderDrawerCtx(c);
            }
            if ((!c.card.classList.contains("hidden"))) {
              springRenderCardCtx(c);
            }
          }
          function onSpringDrawerSelectChange(frameIn) {
            /* @dqf:L2982 [= MESH] */
            var job = (this);
            job.ctx.activeKey = job.sel.value;
            springPulseTopicDom(job.ctx.activeKey);
            springRenderDrawerCtx(job.ctx);
          }
          function onSpringDrawerPrevClick(frameIn) {
            /* @dqf:L2990 [= MESH] */
            springStepTopicOffsetCtx((this), (-1));
          }
          function onSpringDrawerNextClick(frameIn) {
            /* @dqf:L2993 [= MESH] */
            springStepTopicOffsetCtx((this), 1);
          }
          function onSpringDrawerHoverClick(frameIn) {
            /* @dqf:L2996 [= MESH] */
            var c = (this);
            c.hoverEnabled = (!c.hoverEnabled);
            if ((!c.hoverEnabled)) {
              springHideWhisperCtx(c);
            }
            springRenderDrawerCtx(c);
          }
          function onSpringDrawerLocateClick(frameIn) {
            /* @dqf:L3004 [= MESH] */
            springPulseTopicDom((this).activeKey);
          }
          function onSpringDrawerCloseClick(frameIn) {
            /* @dqf:L3007 [= MESH] */
            var c = (this);
            c.drawerOpen = false;
            springRenderDrawerCtx(c);
          }
          function springRenderDrawerCtx(c) {
            /* @dqf:L3014 [= MESH] */
            springRebuildTopicsCtx(c);
            if ((!c.drawerOpen)) {
              c.drawer.classList.remove("dqf-open");
              uiDocBodyToggleClass("dqf-drawer-open", false);
              return;
            }
            if (((!c.topics[c.activeKey]) && (c.topicKeys.length > 0))) {
              c.activeKey = c.topicKeys[0];
            }
            var t = c.topics[c.activeKey];
            if ((!t)) {
              return;
            }
            springHideWhisperCtx(c);
            c.drawer.classList.add("dqf-open");
            uiDocBodyToggleClass("dqf-drawer-open", true);
            var optsHtml = [];
            for (var i = 0; i < c.topicKeys.length; i++) {
              var k = c.topicKeys[i];
              optsHtml.push((((((((("<option value=\"" + k) + "\"") + ((k === c.activeKey) ? " selected" : "")) + ">") + String((i + 1))) + ". ") + c.topics[k].title) + "<\/option>"));
            }
            var walkFn = c.liveWalkthroughFn;
            var liveTxt = (((typeof (walkFn)) === "function") ? walkFn(c.activeKey) : "");
            uiDomSetHtml(c.drawer, ["<div style=\"padding:12px 14px;background:var(--sub,#050912);border-bottom:1px solid var(--border,#1d2c4a);\">", "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;\">", "<strong class=\"mono\" style=\"color:var(--cyan,#22d3ee);font-size:12px;\">\u21e5 Docked L3 Spec (Alt+D \u2022 F1)<\/strong>", "<div style=\"display:flex;gap:4px;align-items:center;\">", (("<button type=\"button\" id=\"dqfDrawerHoverBtn\" class=\"dqf-rel-pill mono\" title=\"Toggle Level-1 140 ms hover micro-whispers\">L1: " + (c.hoverEnabled ? "ON" : "OFF")) + "<\/button>"), "<button type=\"button\" id=\"dqfDrawerLocateBtn\" class=\"dqf-rel-pill mono\" title=\"Highlight widget in viewport\">\u25ce Locate<\/button>", "<button type=\"button\" id=\"dqfDrawerCloseBtn\" class=\"dqf-rel-pill mono\" style=\"color:var(--rose,#fb7185);border-color:#fb718566;\">\u2715 Esc<\/button>", "<\/div><\/div>", "<div style=\"display:flex;gap:5px;align-items:center;\">", "<button type=\"button\" id=\"dqfDrawerPrevBtn\" class=\"dqf-rel-pill mono\" title=\"Previous topic (Alt+Left)\">\u25c0<\/button>", (("<select id=\"dqfDrawerSelect\" class=\"mono\" style=\"flex:1;padding:6px 8px;border-radius:8px;background:var(--panel,#0b1221);color:var(--text,#e2e8f0);border:1px solid var(--border,#1d2c4a);font-size:11px;\">" + optsHtml.join("")) + "<\/select>"), "<button type=\"button\" id=\"dqfDrawerNextBtn\" class=\"dqf-rel-pill mono\" title=\"Next topic (Alt+Right)\">\u25b6<\/button>", "<\/div><\/div>", "<div style=\"flex:1;overflow-y:auto;padding:14px 15px;font-size:12px;line-height:156%;\">", "<div class=\"mono\" style=\"font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;\">Level 1 \u2022 Functional Invariant<\/div>", (("<div style=\"color:var(--text,#e2e8f0);margin-bottom:11px;\">" + t.l1) + "<\/div>"), (t.l2 ? (("<div style=\"color:var(--muted,#94a3b8);margin-bottom:10px;\">" + t.l2) + "<\/div>") : ""), (t.eq ? (("<div class=\"mono\" style=\"font-size:10px;color:var(--emerald,#34d399);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;\">Level 2 \u2022 Discrete Algebraic Law<\/div><div class=\"mono\" style=\"background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:8px 10px;color:var(--emerald,#34d399);font-size:11px;margin-bottom:11px;overflow-x:auto;\">" + t.eq) + "<\/div>") : ""), (liveTxt ? (("<div class=\"mono\" style=\"background:#22d3ee14;border:1px solid #22d3ee52;border-radius:8px;padding:8px 10px;color:var(--cyan,#22d3ee);font-size:11px;margin-bottom:11px;\">Live Register: " + liveTxt) + "<\/div>") : ""), (t.l3 ? (("<div class=\"mono\" style=\"font-size:10px;color:var(--amber,#fbbf24);text-transform:uppercase;letter-spacing:1px;margin-bottom:5px;\">Level 3 \u2022 Architecture &amp; Implementation<\/div><div style=\"color:var(--muted,#94a3b8);font-size:12px;\">" + springFormatL3Html(t.l3)) + "<\/div>") : ""), springRenderRelPillsHtmlCtx(c, c.activeKey), "<\/div>"].join(""));
            var sel = c.drawer.querySelector("#dqfDrawerSelect");
            var prevBtn = c.drawer.querySelector("#dqfDrawerPrevBtn");
            var nextBtn = c.drawer.querySelector("#dqfDrawerNextBtn");
            var hovBtn = c.drawer.querySelector("#dqfDrawerHoverBtn");
            var locBtn = c.drawer.querySelector("#dqfDrawerLocateBtn");
            var clsBtn = c.drawer.querySelector("#dqfDrawerCloseBtn");
            if (sel) {
              sel.onchange = onSpringDrawerSelectChange.bind({ "ctx": c, "sel": sel });
            }
            if (prevBtn) {
              prevBtn.onclick = onSpringDrawerPrevClick.bind(c);
            }
            if (nextBtn) {
              nextBtn.onclick = onSpringDrawerNextClick.bind(c);
            }
            if (hovBtn) {
              hovBtn.onclick = onSpringDrawerHoverClick.bind(c);
            }
            if (locBtn) {
              locBtn.onclick = onSpringDrawerLocateClick.bind(c);
            }
            if (clsBtn) {
              clsBtn.onclick = onSpringDrawerCloseClick.bind(c);
            }
            springBindRelPillClicksCtx(c, c.drawer, true);
          }
          function springOpenDockedDrawerCtx(c, optKey) {
            /* @dqf:L3074 [= MESH] */
            if ((optKey && c.topics[optKey])) {
              c.activeKey = optKey;
            } else if (((!c.topics[c.activeKey]) && (c.topicKeys.length > 0))) {
              c.activeKey = c.topicKeys[0];
            }
            c.drawerOpen = true;
            c.latched = false;
            c.foldedL2 = false;
            c.pulling = false;
            c.pullPx = 0;
            c.card.classList.add("hidden");
            springRenderDrawerCtx(c);
          }
          function springToggleDockedDrawerCtx(c, optKey) {
            /* @dqf:L3087 [= MESH] */
            if (((optKey && c.topics[optKey]) && ((!c.drawerOpen) || (c.activeKey !== optKey)))) {
              springOpenDockedDrawerCtx(c, optKey);
              return true;
            }
            c.drawerOpen = (!c.drawerOpen);
            springRenderDrawerCtx(c);
            return c.drawerOpen;
          }
          function onSpringTickRecoil(frameIn) {
            /* @dqf:L3098 [= MESH] */
            var c = (this);
            c.rafId = 0;
            if ((c.pulling || c.latched)) {
              return;
            }
            var nxt = stepSpringRecoil(c.pullPx, c.velPx);
            c.pullPx = nxt[0];
            c.velPx = nxt[1];
            springRenderCardCtx(c);
            if ((c.pullPx > 0)) {
              c.rafId = uiReqRaf(c.recoilBound);
            }
          }
          function springStartRecoilCtx(c) {
            /* @dqf:L3110 [= MESH] */
            if ((!c.rafId)) {
              if (uiHasRaf()) {
                c.rafId = uiReqRaf(c.recoilBound);
              } else {
                c.pullPx = 0;
                c.velPx = 0;
                springRenderCardCtx(c);
              }
            }
          }
          function onSpringCardDockClick(frameIn) {
            /* @dqf:L3118 [= MESH] */
            var c = (this);
            springOpenDockedDrawerCtx(c, c.activeKey);
          }
          function onSpringCardLatchClick(frameIn) {
            /* @dqf:L3121 [= MESH] */
            var c = (this);
            c.latched = (!c.latched);
            c.foldedL2 = false;
            if ((c.latched && (c.pullPx < 220))) {
              c.pullPx = 220;
            }
            if (((!c.latched) && (!c.pulling))) {
              springStartRecoilCtx(c);
            } else {
              springRenderCardCtx(c);
            }
          }
          function onSpringCardCloseClick(frameIn) {
            /* @dqf:L3131 [= MESH] */
            var c = (this);
            c.latched = false;
            c.foldedL2 = false;
            c.pulling = false;
            springStartRecoilCtx(c);
          }
          function onSpringCardCornerDown(ev) {
            /* @dqf:L3140 [= MESH] */
            var c = (this);
            ev.preventDefault();
            ev.stopPropagation();
            if ((c.latched && (!c.foldedL2))) {
              c.foldedL2 = true;
              c.pullPx = 80;
              springRenderCardCtx(c);
              return;
            }
            c.foldedL2 = false;
            c.pulling = true;
            c.activePtrId = ((ev.pointerId !== undefined) ? ev.pointerId : null);
            c.latched = false;
            c.startX = cleanZero(Math.trunc((ev.clientX || 0)));
            c.basePullPx = Math.max(80, c.pullPx);
            springRenderCardCtx(c);
          }
          function springRenderCardCtx(c) {
            /* @dqf:L3160 [= MESH] */
            springRebuildTopicsCtx(c);
            var t = c.topics[c.activeKey];
            if (((!t) || (((c.pullPx <= 0) && (!c.latched)) && (!c.pulling)))) {
              c.card.classList.add("hidden");
              return;
            }
            springHideWhisperCtx(c);
            var lvl = springLevelForPullCtx(c, c.pullPx);
            var widthPx = springCardWidthCtx(c, c.pullPx);
            var pctFill = (c.foldedL2 ? 38 : (c.latched ? 100 : Math.min(100, cleanZero(Math.trunc(((c.pullPx * 100)) / 240)))));
            var walkFn = c.liveWalkthroughFn;
            var liveTxt = (((typeof (walkFn)) === "function") ? walkFn(c.activeKey) : "");
            var cornerLabel = (((lvl >= 3) && c.latched) ? "\u2af6\u2196 Fold L2" : "\u2af6\u2198 Pull L3");
            var html = ["<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;\">", (((("<strong class=\"mono\" style=\"color:var(--cyan,#22d3ee);font-size:11px;\">\u2af6\u25b8 L" + String(lvl)) + " \u2022 ") + t.title) + "<\/strong>"), "<div style=\"display:flex;gap:4px;\">", "<button type=\"button\" id=\"dqfSpringDockBtn\" class=\"badge mono b-cyan\" aria-label=\"Dock non-overlapping side drawer (Alt+D)\">\u21e5 Dock<\/button>", (((("<button type=\"button\" id=\"dqfSpringLatchBtn\" class=\"badge mono " + (c.latched ? "b-em" : "b-cyan")) + "\" aria-label=\"Toggle spring lock (Space or L)\">") + (c.latched ? "[L] Latched" : "Latch [Space/L]")) + "<\/button>"), "<button type=\"button\" id=\"dqfSpringCloseBtn\" class=\"badge mono b-rose\" aria-label=\"Close pull-out doc\">\u2715<\/button>", "<\/div><\/div>", "<div style=\"position:relative;height:6px;border-radius:99px;background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);overflow:hidden;margin-bottom:8px;\">", (("<div style=\"height:100%;width:" + String(pctFill)) + "%;background:linear-gradient(90deg,var(--emerald,#34d399),var(--cyan,#22d3ee),var(--amber,#fbbf24));\"><\/div>"), "<span style=\"position:absolute;left:56%;top:0;bottom:0;width:1px;background:var(--text,#e2e8f0);opacity:55%;\"><\/span>", "<span style=\"position:absolute;left:92%;top:0;bottom:0;width:1px;background:var(--amber,#fbbf24);opacity:85%;\"><\/span>", "<\/div>", (("<div style=\"color:var(--text,#e2e8f0);margin-bottom:6px;\">" + t.l1) + "<\/div>")];
            if (((lvl >= 2) && t.eq)) {
              html.push((("<div class=\"mono\" style=\"background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);border-radius:8px;padding:6px 8px;color:var(--emerald,#34d399);font-size:11px;margin-bottom:6px;overflow-x:auto;\">" + t.eq) + "<\/div>"));
            }
            if (((lvl >= 2) && liveTxt)) {
              html.push((("<div class=\"mono\" style=\"background:#22d3ee14;border:1px solid #22d3ee4d;border-radius:8px;padding:6px 8px;color:var(--cyan,#22d3ee);font-size:11px;margin-bottom:6px;\">Live: " + liveTxt) + "<\/div>"));
            }
            if (((lvl >= 3) && t.l3)) {
              html.push((("<div style=\"color:var(--muted,#94a3b8);font-size:11px;border-top:1px solid var(--border,#1d2c4a);padding-top:6px;\">" + springFormatL3Html(t.l3)) + "<\/div>"));
              html.push(springRenderRelPillsHtmlCtx(c, c.activeKey));
            }
            html.push(((((((("<div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px solid var(--border,#1d2c4a);\">" + "<span class=\"mono\" style=\"color:var(--muted,#94a3b8);font-size:10px;\">") + (c.latched ? "Alt+\u2190/\u2192 step \u2022 Alt+D dock \u2022 Esc release" : "Drag \u2265135 px for L3 \u2022 Space/L lock")) + "<\/span>") + "<button type=\"button\" id=\"dqfSpringCornerBtn\" class=\"dqf-corner-grip mono\" aria-label=\"Drag right or click to expand L3 or fold L2\">") + cornerLabel) + "<\/button>") + "<\/div>"));
            uiDomSetHtml(c.card, html.join(""));
            c.card.classList.remove("hidden");
            springPositionCardCtx(c, widthPx);
            var dBtn = c.card.querySelector("#dqfSpringDockBtn");
            var lBtn = c.card.querySelector("#dqfSpringLatchBtn");
            var cBtn = c.card.querySelector("#dqfSpringCloseBtn");
            var kBtn = c.card.querySelector("#dqfSpringCornerBtn");
            if (dBtn) {
              dBtn.onclick = onSpringCardDockClick.bind(c);
            }
            if (lBtn) {
              lBtn.onclick = onSpringCardLatchClick.bind(c);
            }
            if (cBtn) {
              cBtn.onclick = onSpringCardCloseClick.bind(c);
            }
            if (kBtn) {
              kBtn.onpointerdown = onSpringCardCornerDown.bind(c);
            }
            springBindRelPillClicksCtx(c, c.card, false);
          }
          function onSpringWhisperTimer(frameIn) {
            /* @dqf:L3222 [= MESH] */
            var job = (this);
            job.ctx.hoverTimer = 0;
            springShowWhisperCtx(job.ctx, job.grip, job.key);
          }
          function onSpringScheduleWhisper(frameIn) {
            /* @dqf:L3229 [= MESH] */
            var job = (this);
            var c = job.ctx;
            if ((((!c.hoverEnabled) || c.pulling) || (!c.card.classList.contains("hidden")))) {
              return;
            }
            springHideWhisperCtx(c);
            c.hoverTimer = uiSetTimeout(onSpringWhisperTimer.bind(job), 140);
          }
          function onSpringHideWhisperEv(frameIn) {
            /* @dqf:L3238 [= MESH] */
            springHideWhisperCtx((this));
          }
          function onSpringGripDown(e) {
            /* @dqf:L3241 [= MESH] */
            var job = (this);
            var c = job.ctx;
            e.preventDefault();
            e.stopPropagation();
            springHideWhisperCtx(c);
            c.activeKey = job.key;
            c.anchorEl = job.host;
            c.gripEl = job.grip;
            c.pulling = true;
            c.activePtrId = ((e.pointerId !== undefined) ? e.pointerId : null);
            c.latched = false;
            c.foldedL2 = false;
            c.startX = cleanZero(Math.trunc((e.clientX || 0)));
            c.basePullPx = 24;
            c.pullPx = 24;
            c.velPx = 0;
            uiDomSetPointerCapture(job.grip, c.activePtrId);
            springRenderCardCtx(c);
          }
          function springBindHostGripCtx(c, host) {
            /* @dqf:L3263 [= MESH] */
            if (((!host) || (host.getAttribute("data-dqf-grip-bound") === "1"))) {
              return;
            }
            var key = host.getAttribute("data-doc");
            if (((!key) || (!c.topics[key]))) {
              return;
            }
            host.setAttribute("data-dqf-grip-bound", "1");
            if (host.hasAttribute("title")) {
              var origTitle = (host.getAttribute("title") || "");
              if (origTitle) {
                host.setAttribute("data-orig-title", origTitle);
                if ((!host.hasAttribute("aria-label"))) {
                  host.setAttribute("aria-label", origTitle);
                }
              }
              host.removeAttribute("title");
            }
            var grip = uiDocCreateEl("span");
            grip.className = "dqf-pull-grip mono";
            grip.textContent = "\u2af6\u25b8";
            grip.setAttribute("role", "button");
            grip.setAttribute("tabindex", "0");
            grip.setAttribute("aria-label", (c.topics[key].title + " \u2014 Hover L1, drag right L2/L3, or click to latch"));
            host.appendChild(grip);
            host.__dqfGripEl = grip;
            var job = { "ctx": c, "host": host, "grip": grip, "key": key };
            var schedFn = onSpringScheduleWhisper.bind(job);
            grip.addEventListener("pointerenter", schedFn);
            grip.addEventListener("pointerleave", c.hideWhisperBound);
            host.addEventListener("mouseenter", schedFn);
            host.addEventListener("mouseleave", c.hideWhisperBound);
            grip.addEventListener("pointerdown", onSpringGripDown.bind(job));
          }
          function springRefreshGripsCtx(c, optRoot) {
            /* @dqf:L3294 [= MESH] */
            var scope = uiGetQueryScope(optRoot);
            if ((!scope)) {
              return 0;
            }
            var nodes = scope.querySelectorAll("[data-doc]");
            var added = 0;
            for (var i = 0; i < nodes.length; i++) {
              if ((nodes[i].getAttribute("data-dqf-grip-bound") !== "1")) {
                springBindHostGripCtx(c, nodes[i]);
                if ((nodes[i].getAttribute("data-dqf-grip-bound") === "1")) {
                  added = (added + 1);
                }
              }
            }
            return added;
          }
          function onSpringViewportSync(frameIn) {
            /* @dqf:L3309 [= MESH] */
            var c = (this);
            if ((!c.whisper.classList.contains("hidden"))) {
              springHideWhisperCtx(c);
            }
            if ((!c.card.classList.contains("hidden"))) {
              springPositionCardCtx(c, springCardWidthCtx(c, c.pullPx));
            }
          }
          function onSpringWinPtrMove(e) {
            /* @dqf:L3318 [= MESH] */
            var c = (this);
            if ((!c.pulling)) {
              return;
            }
            if ((((c.activePtrId !== null) && (e.pointerId !== undefined)) && (e.pointerId !== c.activePtrId))) {
              return;
            }
            var dx = Math.max(12, (cleanZero(Math.trunc(((e.clientX || 0) - c.startX))) + c.basePullPx));
            c.pullPx = Math.min(260, dx);
            if ((c.pullPx >= 220)) {
              c.latched = true;
            }
            springRenderCardCtx(c);
          }
          function onSpringFinishPtrPull(e) {
            /* @dqf:L3329 [= MESH] */
            var c = (this);
            if ((!c.pulling)) {
              return;
            }
            if (((((c.activePtrId !== null) && e) && (e.pointerId !== undefined)) && (e.pointerId !== c.activePtrId))) {
              return;
            }
            var moved = ((e && (e.clientX !== undefined)) ? Math.abs(cleanZero(Math.trunc((e.clientX - c.startX)))) : 99);
            uiDomReleasePointerCapture(c.gripEl, c.activePtrId);
            c.pulling = false;
            c.activePtrId = null;
            if ((moved < 6)) {
              c.latched = true;
              c.foldedL2 = false;
              c.pullPx = 220;
              springRenderCardCtx(c);
              return;
            }
            if ((!c.latched)) {
              springStartRecoilCtx(c);
            }
          }
          function onSpringWinKeyDown(e) {
            /* @dqf:L3348 [= MESH] */
            var c = (this);
            var tag = ((e.target && e.target.tagName) ? String(e.target.tagName).toLowerCase() : "");
            var inField = (((tag === "input") || (tag === "textarea")) || (tag === "select"));
            if ((e.altKey && ((e.key === "d") || (e.key === "D")))) {
              e.preventDefault();
              springToggleDockedDrawerCtx(c, undefined);
              return;
            }
            if (((e.altKey && (c.drawerOpen || (!c.card.classList.contains("hidden")))) && ((e.key === "ArrowLeft") || (e.key === "ArrowRight")))) {
              e.preventDefault();
              springStepTopicOffsetCtx(c, ((e.key === "ArrowLeft") ? (-1) : 1));
              return;
            }
            if ((e.key === "F1")) {
              e.preventDefault();
              var act = uiDocActiveElement();
              var host = ((act && ((typeof (act.closest)) === "function")) ? act.closest("[data-doc],[data-doc-input]") : null);
              var fKey = (host ? (host.getAttribute("data-doc") || host.getAttribute("data-doc-input")) : c.activeKey);
              springOpenDockedDrawerCtx(c, ((fKey && c.topics[fKey]) ? fKey : c.topicKeys[0]));
              if (fKey) {
                springPulseTopicDom(fKey);
              }
              return;
            }
            if ((((!inField) && (!c.card.classList.contains("hidden"))) && (((e.key === " ") || (e.key === "l")) || (e.key === "L")))) {
              e.preventDefault();
              c.latched = (!c.latched);
              c.foldedL2 = false;
              if ((c.latched && (c.pullPx < 220))) {
                c.pullPx = 220;
              }
              if (((!c.latched) && (!c.pulling))) {
                springStartRecoilCtx(c);
              } else {
                springRenderCardCtx(c);
              }
              return;
            }
            if ((e.key === "Escape")) {
              springHideWhisperCtx(c);
              if ((!c.card.classList.contains("hidden"))) {
                c.latched = false;
                c.foldedL2 = false;
                c.pulling = false;
                springStartRecoilCtx(c);
              } else if (c.drawerOpen) {
                c.drawerOpen = false;
                springRenderDrawerCtx(c);
              }
            }
          }
          function springMethodOpenTopic(key, optPullPx, optFoldL2) {
            /* @dqf:L3395 [= MESH] */
            var c = (this)._ctx;
            if ((!c.topics[key])) {
              return;
            }
            c.activeKey = key;
            c.anchorEl = uiDocQuery((("[data-doc=\"" + key) + "\"]"));
            c.gripEl = springResolveGripTarget(c.anchorEl);
            if (c.drawerOpen) {
              springRenderDrawerCtx(c);
              return;
            }
            c.foldedL2 = Boolean(optFoldL2);
            c.pullPx = ((optPullPx !== undefined) ? Math.max(16, cleanZero(Math.trunc(optPullPx))) : (c.foldedL2 ? 80 : 220));
            c.latched = ((!c.foldedL2) && (c.pullPx >= 135));
            springRenderCardCtx(c);
          }
          function springMethodShowWhisper(key) {
            /* @dqf:L3409 [= MESH] */
            var c = (this)._ctx;
            if ((!c.topics[key])) {
              return;
            }
            var h = uiDocQuery((("[data-doc=\"" + key) + "\"]"));
            c.activeKey = key;
            c.anchorEl = h;
            c.gripEl = springResolveGripTarget(h);
            springShowWhisperCtx(c, (c.gripEl || h), key);
          }
          function springMethodGetDiag(frameIn) {
            /* @dqf:L3420 [= MESH] */
            var c = (this)._ctx;
            var gTarget = springResolveGripTarget((c.gripEl || c.anchorEl));
            var gR = (((gTarget && gTarget.isConnected) && gTarget.getBoundingClientRect) ? uiDomBoundingRectTrunc4(gTarget) : null);
            var cVis = (!c.card.classList.contains("hidden"));
            var cR = ((cVis && c.card.getBoundingClientRect) ? uiDomBoundingRectTrunc4(c.card) : null);
            var leakNodes = uiDocQueryAll("[data-doc][title], .dqf-pull-grip[title]");
            return { "activeKey": c.activeKey, "level": springLevelForPullCtx(c, c.pullPx), "pullPx": c.pullPx, "latched": c.latched, "foldedL2": c.foldedL2, "drawerOpen": c.drawerOpen, "cardVisible": cVis, "whisperVisible": (!c.whisper.classList.contains("hidden")), "nativeTitleLeaks": leakNodes.length, "gripRect": gR, "cardRect": cR };
          }
          function springMethodOpenDrawer(optKey) {
            /* @dqf:L3443 [= MESH] */
            springOpenDockedDrawerCtx((this)._ctx, optKey);
          }
          function springMethodToggleDrawer(optKey) {
            /* @dqf:L3446 [= MESH] */
            return springToggleDockedDrawerCtx((this)._ctx, optKey);
          }
          function springMethodIsDrawerOpen(frameIn) {
            /* @dqf:L3449 [= MESH] */
            return (this)._ctx.drawerOpen;
          }
          function springMethodRefreshGrips(optRoot) {
            /* @dqf:L3452 [= MESH] */
            return springRefreshGripsCtx((this)._ctx, optRoot);
          }
          function springMethodClose(frameIn) {
            /* @dqf:L3455 [= MESH] */
            var c = (this)._ctx;
            springHideWhisperCtx(c);
            if (c.rafId) {
              uiCancelRaf(c.rafId);
              c.rafId = 0;
            }
            c.latched = false;
            c.foldedL2 = false;
            c.pulling = false;
            c.pullPx = 0;
            c.velPx = 0;
            c.card.classList.add("hidden");
            if (c.drawerOpen) {
              c.drawerOpen = false;
              springRenderDrawerCtx(c);
            }
          }
          function springMethodToggleXray(frameIn) {
            /* @dqf:L3475 [= MESH] */
            uiDocBodyToggleClass("dqf-doc-xray", undefined);
          }
          function springMethodRefresh(frameIn) {
            /* @dqf:L3478 [= MESH] */
            var c = (this)._ctx;
            if ((!c.card.classList.contains("hidden"))) {
              springRenderCardCtx(c);
            }
            if (c.drawerOpen) {
              springRenderDrawerCtx(c);
            }
          }
          function initSelfDocSpring(topicsIn, liveWalkthroughFn) {
            /* @dqf:L3485 [= MESH] */
            if ((!uiHasDocumentBody())) {
              return null;
            }
            var rawTopics = Object.create(null);
            var inKeys = Object.keys((topicsIn || Object.create(null)));
            for (var tk0 = 0; tk0 < inKeys.length; tk0++) {
              var k0 = inKeys[tk0];
              rawTopics[k0] = topicsIn[k0];
            }
            var catB = (uiBusCatalog().bricks || []);
            for (var cb = 0; cb < catB.length; cb++) {
              var brInfo = catB[cb];
              if ((((!brInfo) || (!brInfo.id)) || rawTopics[brInfo.id])) {
                continue;
              }
              var bd = ((uiBusGetBrickDoc(brInfo.id) || brInfo.doc) || {});
              var eqAuto = (bd.eq || "");
              if ((((!eqAuto) && bd.patch) && bd.patch.prefix)) {
                var pParts = [];
                if (Array.isArray(bd.patch.fields)) {
                  for (var pf = 0; pf < bd.patch.fields.length; pf++) {
                    var pair = bd.patch.fields[pf];
                    pParts.push((((String(pair[0]) + ":") + String(pair[1])) + "b"));
                  }
                }
                var pFields = pParts.join(" + ");
                eqAuto = ((((((bd.patch.prefix + " [") + String(bd.patch.base)) + "..") + String(((bd.patch.base + bd.patch.span) - 1))) + "]") + (pFields ? (" = " + pFields) : ""));
              }
              var hasL3 = (bd.l3 && ((((typeof (bd.l3)) === "string") && (bd.l3.length > 0)) || (Array.isArray(bd.l3) && (bd.l3.length > 0))));
              rawTopics[brInfo.id] = { "title": (bd.title || (((brInfo.id + " (") + (brInfo.kind || "SISO")) + ")")), "short": (((bd.short || bd.l1) || bd.summary) || brInfo.id), "l1": ((bd.l1 || bd.summary) || brInfo.id), "l2": (bd.l2 || ((bd.in || bd.out) ? ((("In: " + (bd.in || "datum")) + " -> Out: ") + (bd.out || "wire")) : "")), "eq": eqAuto, "l3": (hasL3 ? bd.l3 : ((Array.isArray(bd.guards) && (bd.guards.length > 0)) ? bd.guards : "")), "skinHints": (bd.skinHints || null) };
            }
            var styleEl = uiDocCreateEl("style");
            if (styleEl) {
              styleEl.textContent = ["[data-doc]{position:relative;}", ".dqf-pull-grip{display:inline-flex;align-items:center;padding:1px 5px;margin-left:5px;border-radius:4px;font-size:10px;color:var(--emerald,#34d399);background:#34d3991a;border:1px solid #34d39957;cursor:ew-resize;user-select:none;touch-action:none;vertical-align:middle;}", ".dqf-pull-grip:hover{background:#34d39938;border-color:var(--emerald,#34d399);}", "body.dqf-doc-xray [data-doc]{outline:1px dashed var(--cyan,#22d3ee);outline-offset:3px;border-radius:6px;}", "@keyframes dqfDocPulse{0%{box-shadow:0 0 0 0 #22d3eea6;}100%{box-shadow:0 0 0 9px #22d3ee00;}}", ".dqf-doc-pulse{border-radius:6px;animation:dqfDocPulse 800ms ease-out 2;}", "#dqfL1Whisper{position:fixed;z-index:84;pointer-events:none;max-width:340px;padding:4px 9px;border-radius:7px;background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);color:var(--text,#e2e8f0);font-size:11px;line-height:138%;box-shadow:0 8px 22px #00000073;}", "#dqfSpringCard{position:fixed;right:16px;top:74px;z-index:85;width:366px;max-width:calc(100vw - 28px);background:var(--panel,#0b1221);border:1px solid var(--cyan,#22d3ee);border-radius:13px;padding:12px 14px;box-shadow:0 16px 38px #00000094;color:var(--text,#e2e8f0);font-size:12px;line-height:150%;}", "@media (min-width:1040px){body.dqf-drawer-open{padding-right:406px;transition:padding-right 160ms ease-out;}body.dqf-drawer-open #dqfSpringCard{right:418px;}}", "#dqfDocDrawer{position:fixed;top:0;right:0;bottom:0;z-index:92;width:396px;max-width:94vw;background:var(--panel,#0b1221);border-left:1px solid var(--cyan,#22d3ee);box-shadow:-12px 0 34px #0000008c;color:var(--text,#e2e8f0);display:flex;flex-direction:column;transform:translateX(104%);transition:transform 160ms ease-out;}", "#dqfDocDrawer.dqf-open{transform:translateX(0);}", ".dqf-rel-pill{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;font-size:10px;background:#22d3ee1a;border:1px solid #22d3ee59;color:var(--cyan,#22d3ee);cursor:pointer;}", ".dqf-rel-pill:hover{background:#22d3ee38;border-color:var(--cyan,#22d3ee);}", ".dqf-corner-grip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:6px;font-size:10px;background:var(--sub,#050912);border:1px solid var(--border,#1d2c4a);color:var(--emerald,#34d399);cursor:nwse-resize;user-select:none;}"].join("");
              uiDocAppendHead(styleEl);
            }
            var whisper = uiDocCreateEl("div");
            whisper.id = "dqfL1Whisper";
            whisper.className = "hidden mono";
            uiDocAppendBody(whisper);
            var card = uiDocCreateEl("div");
            card.id = "dqfSpringCard";
            card.className = "hidden";
            uiDocAppendBody(card);
            var drawer = uiDocCreateEl("aside");
            drawer.id = "dqfDocDrawer";
            drawer.setAttribute("aria-label", "Docked Level-3 Architecture Reference Drawer (Alt+D)");
            uiDocAppendBody(drawer);
            var allTopicKeys = Object.keys(rawTopics);
            var ctx = { "rawTopics": rawTopics, "allTopicKeys": allTopicKeys, "topics": Object.create(null), "topicKeys": [], "liveWalkthroughFn": liveWalkthroughFn, "whisper": whisper, "card": card, "drawer": drawer, "activeKey": "", "anchorEl": null, "gripEl": null, "pullPx": 0, "velPx": 0, "latched": false, "foldedL2": false, "pulling": false, "activePtrId": null, "startX": 0, "basePullPx": 24, "rafId": 0, "drawerOpen": false, "hoverEnabled": true, "hoverTimer": 0, "recoilBound": null, "hideWhisperBound": null };
            springRebuildTopicsCtx(ctx);
            ctx.topicKeys = Object.keys(ctx.topics);
            ctx.activeKey = (ctx.topicKeys[0] || "");
            ctx.recoilBound = onSpringTickRecoil.bind(ctx);
            ctx.hideWhisperBound = onSpringHideWhisperEv.bind(ctx);
            springRefreshGripsCtx(ctx, undefined);
            var vpSync = onSpringViewportSync.bind(ctx);
            var finPull = onSpringFinishPtrPull.bind(ctx);
            uiWinAddListener("scroll", vpSync, true);
            uiWinAddListener("resize", vpSync, undefined);
            uiWinAddListener("pointermove", onSpringWinPtrMove.bind(ctx), undefined);
            uiWinAddListener("pointerup", finPull, undefined);
            uiWinAddListener("pointercancel", finPull, undefined);
            uiWinAddListener("keydown", onSpringWinKeyDown.bind(ctx), undefined);
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "openTopic": springMethodOpenTopic.bind(wrap), "showWhisper": springMethodShowWhisper.bind(wrap), "getDiagnostics": springMethodGetDiag.bind(wrap), "openDrawer": springMethodOpenDrawer.bind(wrap), "toggleDrawer": springMethodToggleDrawer.bind(wrap), "isDrawerOpen": springMethodIsDrawerOpen.bind(wrap), "refreshGrips": springMethodRefreshGrips.bind(wrap), "close": springMethodClose.bind(wrap), "toggleXray": springMethodToggleXray.bind(wrap), "refresh": springMethodRefresh.bind(wrap) };
          }
          function packDebugFeedbackSealHex(votesArr, hasNotesFlag, hasFeatureFlag) {
            /* @dqf:L3615 [= MESH] */
            var fbkPort = fbkOpt.get();
            if (((fbkPort && fbkPort.ops) && ((typeof (fbkPort.ops.packPatchHex)) === "function"))) {
              return fbkPort.ops.packPatchHex({ "votes": votesArr, "hasNotes": Boolean(hasNotesFlag), "hasFeature": Boolean(hasFeatureFlag) });
            }
            return "FBK100008081";
          }
          function fbkTryParseSaved(savedF) {
            /* @dqf:L3628 [= MESH] */
            if (((typeof (savedF)) !== "string")) {
              return savedF;
            }
            try {
              return JSON.parse(savedF);
            } catch (_e) {
              return null;
            }
          }
          function fbkExtractPinRefs(rawTxtIn) {
            /* @dqf:L3634 [= MESH] */
            var rawTxt = String((rawTxtIn || ""));
            var seenPins = Object.create(null);
            var refs = [];
            var n = rawTxt.length;
            var i = 0;
            var _wbCap_5 = (n + 1), _wbCnt_5 = 0;
            while ((i < n)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              if ((rawTxt.charCodeAt(i) !== 35)) {
                i = (i + 1);
                continue;
              }
              var j = (i + 1);
              var _wbCap_6 = 5, _wbCnt_6 = 0;
              while (((((j < n) && (j < (i + 4))) && (rawTxt.charCodeAt(j) >= 48)) && (rawTxt.charCodeAt(j) <= 57))) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                j = (j + 1);
              }
              var dLen = (j - (i + 1));
              var nextIsWord = ((j < n) && (((((rawTxt.charCodeAt(j) >= 48) && (rawTxt.charCodeAt(j) <= 57)) || ((rawTxt.charCodeAt(j) >= 65) && (rawTxt.charCodeAt(j) <= 90))) || ((rawTxt.charCodeAt(j) >= 97) && (rawTxt.charCodeAt(j) <= 122))) || (rawTxt.charCodeAt(j) === 95)));
              if ((((dLen >= 1) && (dLen <= 3)) && (!nextIsWord))) {
                var pStr = rawTxt.slice((i + 1), j);
                if ((!seenPins[pStr])) {
                  seenPins[pStr] = 1;
                  var curVal = "";
                  var ctrlId = "";
                  var cmdLbl = "";
                  var pEl = uiDocQuery((("[data-pin=\"" + pStr) + "\"]"));
                  if (pEl) {
                    ctrlId = (pEl.id || "");
                    cmdLbl = (pEl.getAttribute("data-cmd") || "");
                    if ((pEl.type === "checkbox")) {
                      curVal = (pEl.checked ? "1" : "0");
                    } else if (((pEl.value !== undefined) && (pEl.value !== ""))) {
                      curVal = String(pEl.value).slice(0, 32);
                    } else {
                      curVal = String((pEl.textContent || "")).trim().slice(0, 32);
                    }
                  }
                  refs.push(((((("#" + pStr) + "(") + ((ctrlId || cmdLbl) || "pin")) + (curVal ? ("=" + curVal) : "")) + ")"));
                }
              }
              i = j;
            }
            return refs;
          }
          function fbkPersistCtx(c) {
            /* @dqf:L3677 [= MESH] */
            if (c.storageKey) {
              uiWriteStore(c.storageKey, { "votes": c.votes.slice(0, 6), "feature": c.feature });
            }
          }
          function fbkGetSealCtx(c) {
            /* @dqf:L3684 [= MESH] */
            var pRefs = fbkExtractPinRefs(c.feature);
            return packDebugFeedbackSealHex(c.votes, (pRefs.length > 0), Boolean(c.feature.trim()));
          }
          function fbkFormatSummaryCtx(c) {
            /* @dqf:L3690 [= MESH] */
            var keeps = [];
            var tweaks = [];
            for (var i = 0; i < c.secs.length; i++) {
              if ((c.votes[i] === 1)) {
                keeps.push(c.secs[i].label);
              } else if ((c.votes[i] === (-1))) {
                tweaks.push(c.secs[i].label);
              }
            }
            var curSkin = (uiDocBodyGetAttr("data-dqf-skin") || "rosetta");
            var pRefs = fbkExtractPinRefs(c.feature);
            var lines = [(((((((("[FBK-" + c.appSlug) + "] ") + (c.cfg.title || c.appSlug)) + " (") + fbkGetSealCtx(c)) + " | skin=") + curSkin) + ")"), ("Keep (+): " + ((keeps.length > 0) ? keeps.join("; ") : "None")), ("Tweak (-): " + ((tweaks.length > 0) ? tweaks.join("; ") : "None"))];
            if ((pRefs.length > 0)) {
              lines.push(("Pin Refs: " + pRefs.join(", ")));
            }
            lines.push(("Feature / Idea: " + (c.feature.trim() || "None")));
            return lines.join("\n");
          }
          function fbkRenderDomCtx(c) {
            /* @dqf:L3710 [= MESH] */
            if (((!c.box) || (!uiHasDocument()))) {
              return;
            }
            var rows = [];
            for (var i = 0; i < c.secs.length; i++) {
              var v = (c.votes[i] || 0);
              rows.push((((((((((((((((("<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;padding:4px 0;border-bottom:1px dashed var(--border,#1d2c4a);\">" + "<span style=\"font-size:11px;color:var(--text,#e2e8f0);\">") + c.secs[i].label) + "<\/span>") + "<div style=\"display:inline-flex;gap:4px;\">") + "<button type=\"button\" class=\"badge mono ") + ((v === 1) ? "b-em" : "b-cyan")) + "\" data-dqffbk-idx=\"") + String(i)) + "\" data-dqffbk-dir=\"1\">+ Keep<\/button>") + "<button type=\"button\" class=\"badge mono ") + ((v === (-1)) ? "b-amb" : "b-rose")) + "\" data-dqffbk-idx=\"") + String(i)) + "\" data-dqffbk-dir=\"-1\">- Tweak<\/button>") + "<\/div>") + "<\/div>"));
            }
            uiDomSetHtml(c.box, ((((((((((((((("<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;\">" + "<span class=\"mono\" style=\"font-size:10px;font-weight:700;color:var(--emerald,#34d399);\">") + (c.cfg.title || "SECTION FEEDBACK & FEATURE SEAL")) + "<\/span>") + "<span class=\"badge mono b-vio\" data-dqffbk-seal=\"1\">") + fbkGetSealCtx(c)) + "<\/span>") + "<\/div>") + rows.join("")) + "<div style=\"display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;\">") + "<input type=\"text\" data-dqffbk-inp=\"1\" placeholder=\"Feature request or wish\u2026\" value=\"") + escUiHtml(c.feature)) + "\" style=\"flex:1;min-width:150px;font-size:11px;padding:5px 8px;\" />") + "<button type=\"button\" class=\"btn-sec mono\" data-dqffbk-act=\"copy\" style=\"padding:5px 9px;font-size:11px;\">Copy<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dqffbk-act=\"share\" style=\"padding:5px 9px;font-size:11px;color:var(--cyan,#22d3ee);\">Share<\/button>") + "<\/div>"));
          }
          function onFbkBoxClick(e) {
            /* @dqf:L3740 [= MESH] */
            var c = (this);
            var updFn = c.cfg.onUpdate;
            var vBtn = ((e.target && e.target.closest) ? e.target.closest("button[data-dqffbk-idx]") : null);
            if (vBtn) {
              var idx = parseInt(vBtn.getAttribute("data-dqffbk-idx"), 10);
              var dir = parseInt(vBtn.getAttribute("data-dqffbk-dir"), 10);
              c.votes[idx] = ((c.votes[idx] === dir) ? 0 : dir);
              fbkPersistCtx(c);
              fbkRenderDomCtx(c);
              if (((typeof (updFn)) === "function")) {
                updFn({ "seal": fbkGetSealCtx(c), "summary": fbkFormatSummaryCtx(c) });
              }
              return;
            }
            var aBtn = ((e.target && e.target.closest) ? e.target.closest("button[data-dqffbk-act]") : null);
            if (aBtn) {
              var act = aBtn.getAttribute("data-dqffbk-act");
              var txt = fbkFormatSummaryCtx(c);
              if ((act === "copy")) {
                var cpFn = c.cfg.onCopy;
                if (((typeof (cpFn)) === "function")) {
                  cpFn(txt);
                } else {
                  uiCopyText(txt);
                }
              } else if ((act === "share")) {
                var subj = (("[FBK-" + c.appSlug) + "] Feedback");
                var mailUri = ((((("mailto:" + c.emailTo) + "?subject=") + encodeURIComponent(subj)) + "&body=") + encodeURIComponent(txt));
                uiShareOrMailtoFeedback(subj, txt, mailUri);
              }
              if (((typeof (updFn)) === "function")) {
                updFn({ "action": act, "seal": fbkGetSealCtx(c), "summary": txt });
              }
            }
          }
          function onFbkBoxInput(e) {
            /* @dqf:L3771 [= MESH] */
            var c = (this);
            if (((e.target && e.target.getAttribute) && (e.target.getAttribute("data-dqffbk-inp") === "1"))) {
              c.feature = (e.target.value || "");
              fbkPersistCtx(c);
              var sealEl = c.box.querySelector("[data-dqffbk-seal]");
              if (sealEl) {
                sealEl.textContent = fbkGetSealCtx(c);
              }
              var updFn = c.cfg.onUpdate;
              if (((typeof (updFn)) === "function")) {
                updFn({ "seal": fbkGetSealCtx(c), "summary": fbkFormatSummaryCtx(c) });
              }
            }
          }
          function fbkMethodSetVote(idx, val) {
            /* @dqf:L3784 [= MESH] */
            var c = (this)._ctx;
            if (((idx >= 0) && (idx < 6))) {
              c.votes[idx] = ((val > 0) ? 1 : ((val < 0) ? (-1) : 0));
            }
            fbkPersistCtx(c);
            fbkRenderDomCtx(c);
            return fbkGetSealCtx(c);
          }
          function fbkMethodSetFeature(txt) {
            /* @dqf:L3793 [= MESH] */
            var c = (this)._ctx;
            c.feature = String((txt || ""));
            fbkPersistCtx(c);
            fbkRenderDomCtx(c);
            return fbkGetSealCtx(c);
          }
          function fbkMethodTagPin(pinNum) {
            /* @dqf:L3802 [= MESH] */
            var c = (this)._ctx;
            var rawP = String((pinNum || ""));
            if ((rawP.indexOf("#") === 0)) {
              rawP = rawP.slice(1);
            }
            var tok = ("#" + rawP);
            if ((c.feature.indexOf(tok) < 0)) {
              c.feature = ((c.feature ? (c.feature + " ") : "") + tok);
              fbkPersistCtx(c);
              fbkRenderDomCtx(c);
            }
            return fbkGetSealCtx(c);
          }
          function fbkMethodGetSeal(frameIn) {
            /* @dqf:L3816 [= MESH] */
            return fbkGetSealCtx((this)._ctx);
          }
          function fbkMethodFormatSummary(frameIn) {
            /* @dqf:L3819 [= MESH] */
            return fbkFormatSummaryCtx((this)._ctx);
          }
          function mountFeedbackStrip(opts) {
            /* @dqf:L3822 [= MESH] */
            assertKnownKeys("mountFeedbackStrip", opts, KEYS_FEEDBACK_STRIP);
            var cfg = (opts || {});
            var secs = ((Array.isArray(cfg.sections) && (cfg.sections.length > 0)) ? cfg.sections.slice(0, 6) : [{ "id": "sec_0", "label": "Primary View" }]);
            var ctx = { "cfg": cfg, "secs": secs, "appSlug": String((cfg.appSlug || "DQF-APP")).toUpperCase(), "storageKey": ((cfg.storageKey !== undefined) ? String(cfg.storageKey) : ""), "emailTo": String((cfg.emailTo || "bryadams706@gmail.com")), "box": (cfg.containerEl || null), "votes": [0, 0, 0, 0, 0, 0], "feature": "" };
            if (ctx.storageKey) {
              var pS = fbkTryParseSaved(uiReadStore(ctx.storageKey, null));
              if ((pS && Array.isArray(pS.votes))) {
                for (var vi = 0; vi < 6; vi++) {
                  ctx.votes[vi] = cleanZero(Math.trunc((pS.votes[vi] || 0)));
                }
              }
              if ((pS && ((typeof (pS.feature)) === "string"))) {
                ctx.feature = pS.feature;
              }
            }
            if ((ctx.box && ((typeof (ctx.box.addEventListener)) === "function"))) {
              ctx.box.addEventListener("click", onFbkBoxClick.bind(ctx));
              ctx.box.addEventListener("input", onFbkBoxInput.bind(ctx));
              fbkRenderDomCtx(ctx);
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "setVote": fbkMethodSetVote.bind(wrap), "setFeature": fbkMethodSetFeature.bind(wrap), "tagPin": fbkMethodTagPin.bind(wrap), "getSeal": fbkMethodGetSeal.bind(wrap), "formatSummary": fbkMethodFormatSummary.bind(wrap) };
          }
          function classifyBrickLayer(portId) {
            /* @dqf:L3864 [= MESH] */
            var id = String((portId || ""));
            if ((id.indexOf("host.") === 0)) {
              return "host";
            }
            if (((((((id.indexOf("z2.") === 0) || (id.indexOf("zint.") === 0)) || (id === "dqf.nafrho")) || (id === "dqf.l02_tape")) || (id === "dqf.prng_weyl")) || (id === "dqf.s20_damper"))) {
              return "core";
            }
            if ((((((id.indexOf("wire.") === 0) || (id === "dqf.wire_ecc")) || (id === "dqf.kinematic_lexicon")) || (id === "dqf.bare_prose")) || (id === "dqf.domain_skin"))) {
              return "wire";
            }
            if (((((id.indexOf("ui.") === 0) || (id === "dqf.ui_math_q64")) || (id === "dqf.ui_q64_trig")) || (id === "dqf.feedback_seal"))) {
              return "ui";
            }
            return "feature";
          }
          function topoVisitBrickDfs(bid, brickMetaById, visitState, topoOrder) {
            /* @dqf:L3874 [= MESH] */
            if ((((!brickMetaById[bid]) || (visitState[bid] === 2)) || (visitState[bid] === 1))) {
              return;
            }
            visitState[bid] = 1;
            var m = brickMetaById[bid];
            var reqs = (Array.isArray(m.requires) ? m.requires : []);
            var opts = (Array.isArray(m.optional) ? m.optional : []);
            for (var r = 0; r < reqs.length; r++) {
              topoVisitBrickDfs(reqs[r], brickMetaById, visitState, topoOrder);
            }
            for (var o = 0; o < opts.length; o++) {
              if (brickMetaById[opts[o]]) {
                topoVisitBrickDfs(opts[o], brickMetaById, visitState, topoOrder);
              }
            }
            visitState[bid] = 2;
            topoOrder.push(bid);
          }
          function topoMarkReachDfs(id, statusById, reachable) {
            /* @dqf:L3889 [= MESH] */
            if (((!statusById[id]) || reachable[id])) {
              return;
            }
            reachable[id] = 1;
            var stN = statusById[id];
            for (var k1 = 0; k1 < stN.requires.length; k1++) {
              topoMarkReachDfs(stN.requires[k1], statusById, reachable);
            }
            for (var k2 = 0; k2 < stN.optional.length; k2++) {
              if (statusById[stN.optional[k2]]) {
                topoMarkReachDfs(stN.optional[k2], statusById, reachable);
              }
            }
          }
          function inspectWiringTopology(optAppId, optRunVerify) {
            /* @dqf:L3900 [= MESH] */
            var runVerify = ((optRunVerify !== false) && (activeTopoVerifyGuard === 0));
            var tStart = uiNowMs();
            var cat = uiBusCatalog();
            var graph = uiBusWiringGraph();
            var brickMetaById = Object.create(null);
            for (var i = 0; i < cat.bricks.length; i++) {
              brickMetaById[cat.bricks[i].id] = cat.bricks[i];
            }
            var topoOrder = [];
            var visitState = Object.create(null);
            for (var b = 0; b < cat.bricks.length; b++) {
              topoVisitBrickDfs(cat.bricks[b].id, brickMetaById, visitState, topoOrder);
            }
            var statusById = Object.create(null);
            var rootCauses = [];
            var passCount = 0;
            if (runVerify) {
              activeTopoVerifyGuard = (activeTopoVerifyGuard + 1);
            }
            for (var t = 0; t < topoOrder.length; t++) {
              var pid = topoOrder[t];
              var meta = brickMetaById[pid];
              var tB = uiNowMs();
              var ok = true;
              var errMsg = "";
              if (runVerify) {
                var vRes = uiBusVerifyBrickSafe(pid);
                ok = vRes.ok;
                errMsg = vRes.err;
              }
              var dtB = (uiNowMs() - tB);
              var upstreamFault = "";
              if ((!ok)) {
                var rq = (Array.isArray(meta.requires) ? meta.requires : []);
                for (var u = 0; u < rq.length; u++) {
                  var upSt = statusById[rq[u]];
                  if (((!upSt) || (!upSt.ok))) {
                    upstreamFault = ((upSt && upSt.rootCause) ? upSt.rootCause : rq[u]);
                    break;
                  }
                }
                if ((!upstreamFault)) {
                  rootCauses.push(pid);
                }
              } else {
                passCount = (passCount + 1);
              }
              statusById[pid] = { "id": pid, "kind": (meta.kind || "codec"), "layer": classifyBrickLayer(pid), "ok": ok, "statusRole": (ok ? "PASS" : (upstreamFault ? "DOWNSTREAM" : "ROOT_CAUSE")), "rootCause": (ok ? "" : (upstreamFault || pid)), "elapsedMs": dtB, "error": errMsg, "requires": (Array.isArray(meta.requires) ? meta.requires.slice() : []), "optional": (Array.isArray(meta.optional) ? meta.optional.slice() : []), "ops": (Array.isArray(meta.ops) ? meta.ops.slice() : []), "doc": (meta.doc || { "summary": "", "in": "", "out": "" }) };
            }
            if (runVerify) {
              activeTopoVerifyGuard = (activeTopoVerifyGuard - 1);
            }
            var activeAppObj = uiBusActiveApp();
            var appId = String((((optAppId || (activeAppObj && activeAppObj.id)) || (cat.apps[0] && cat.apps[0].id)) || ""));
            var appTitle = (((activeAppObj && (activeAppObj.id === appId)) && activeAppObj.title) ? activeAppObj.title : appId);
            var appEdges = (graph[appId] || { "hard": [], "opt": [] });
            var directSet = Object.create(null);
            var directPorts = [];
            var hardApp = (Array.isArray(appEdges.hard) ? appEdges.hard : []);
            var optApp = (Array.isArray(appEdges.opt) ? appEdges.opt : []);
            for (var d1 = 0; d1 < hardApp.length; d1++) {
              if (((!directSet[hardApp[d1]]) && statusById[hardApp[d1]])) {
                directSet[hardApp[d1]] = 1;
                directPorts.push(hardApp[d1]);
              }
            }
            for (var d2 = 0; d2 < optApp.length; d2++) {
              if (((!directSet[optApp[d2]]) && statusById[optApp[d2]])) {
                directSet[optApp[d2]] = 1;
                directPorts.push(optApp[d2]);
              }
            }
            var reachable = Object.create(null);
            for (var dp = 0; dp < directPorts.length; dp++) {
              topoMarkReachDfs(directPorts[dp], statusById, reachable);
            }
            var nodes = [];
            if ((topoOrder.length > 0)) {
              for (var n = (topoOrder.length - 1); n >= 0; n--) {
                var nid = topoOrder[n];
                var item = statusById[nid];
                item.isDirectAppPort = Boolean(directSet[nid]);
                item.isReachableFromApp = ((directPorts.length > 0) ? Boolean(reachable[nid]) : true);
                nodes.push(item);
              }
            }
            var mLines = ["flowchart TD"];
            if (appId) {
              mLines.push((((("  " + sanitizeMermaidId(appId)) + "[\"") + appId) + " (App Cartridge)\"]"));
              for (var mp = 0; mp < directPorts.length; mp++) {
                mLines.push((((((("  " + sanitizeMermaidId(appId)) + " --> ") + sanitizeMermaidId(directPorts[mp])) + "[\"") + directPorts[mp]) + "\"]"));
              }
            }
            for (var mn = 0; mn < nodes.length; mn++) {
              var nd = nodes[mn];
              if ((!nd.isReachableFromApp)) {
                continue;
              }
              if ((!directSet[nd.id])) {
                mLines.push((((("  " + sanitizeMermaidId(nd.id)) + "[\"") + nd.id) + "\"]"));
              }
              for (var mr = 0; mr < nd.requires.length; mr++) {
                mLines.push(((("  " + sanitizeMermaidId(nd.id)) + " --> ") + sanitizeMermaidId(nd.requires[mr])));
              }
            }
            var aLines = ["[DQF LIVE SISO CARTRIDGE WIRING SCHEMATIC]", (("App Cartridge : " + (appId || "(headless kernel)")) + ((appTitle && (appTitle !== appId)) ? (" \u2014 " + appTitle) : "")), ((((("SISO Health   : " + String(passCount)) + "/") + String(topoOrder.length)) + " PASS \u2022 Root-Cause Faults: ") + ((rootCauses.length > 0) ? rootCauses.join(", ") : "0 (CLEAN)")), ("Direct Ports  : " + ((directPorts.length > 0) ? directPorts.join(", ") : "(none bound via bindPort)"))];
            for (var an = 0; an < nodes.length; an++) {
              var and = nodes[an];
              if ((!and.isReachableFromApp)) {
                continue;
              }
              var tag = ((and.statusRole === "PASS") ? "PASS" : ((and.statusRole === "ROOT_CAUSE") ? "ROOT-CAUSE!" : ("DOWNSTREAM<-" + and.rootCause)));
              var rolePrefix = (and.isDirectAppPort ? "  \u251c\u2500 [DIRECT] " : "  \u2502    \u2514\u2500 ");
              var depArrow = ((and.requires.length > 0) ? ((" -> [" + and.requires.join(", ")) + "]") : " -> [Base _ leaf]");
              aLines.push((((((((((rolePrefix + and.id) + " (") + and.kind) + ", ") + tag) + ", ") + String(and.elapsedMs)) + "ms)") + depArrow));
            }
            var mountCheck = auditMount(undefined);
            var wTargetId = "";
            if (appId) {
              var descA = uiBusDescribe(appId);
              if (((descA && descA.doc) && descA.doc.wiring)) {
                wTargetId = appId;
              }
            }
            var sigAudit = uiBusAuditSignalWiring(wTargetId);
            var sigWiring = null;
            if (wTargetId) {
              var dW = uiBusDescribe(wTargetId);
              sigWiring = (((dW && dW.doc) && dW.doc.wiring) ? dW.doc.wiring : null);
            } else {
              var dOrb = uiBusDescribe("dqf.orbital_song");
              if (((dOrb && dOrb.doc) && dOrb.doc.wiring)) {
                sigWiring = dOrb.doc.wiring;
              }
            }
            var mapTarget = (wTargetId || (sigWiring ? "dqf.orbital_song" : ""));
            var sigAscii = uiBusFormatWiringAscii(mapTarget);
            if (sigAscii) {
              aLines.push("");
              aLines.push(sigAscii);
            }
            return { "appId": appId, "appTitle": appTitle, "allOk": ((((rootCauses.length === 0) && (passCount === topoOrder.length)) && mountCheck.ok) && sigAudit.ok), "brickCount": topoOrder.length, "passCount": passCount, "directPortCount": directPorts.length, "directPorts": directPorts, "rootCauses": rootCauses, "mountOk": mountCheck.ok, "mountFaults": mountCheck.faults, "signalWiring": sigWiring, "signalAudit": sigAudit, "elapsedMs": (uiNowMs() - tStart), "nodes": nodes, "asciiSchematic": aLines.join("\n"), "mermaidFlowchart": mLines.join("\n") };
          }
          function probeRecordSeam(acc, item) {
            /* @dqf:L4067 [= MESH] */
            acc.seams.push(item);
            if (item.port) {
              if ((!acc.byPort[item.port])) {
                acc.byPort[item.port] = { "ok": true, "count": 0, "failCount": 0, "items": [] };
              }
              acc.byPort[item.port].count = (acc.byPort[item.port].count + 1);
              if ((!item.ok)) {
                acc.byPort[item.port].ok = false;
                acc.byPort[item.port].failCount = (acc.byPort[item.port].failCount + 1);
              }
              acc.byPort[item.port].items.push(item);
            }
            if (item.ok) {
              acc.passCount = (acc.passCount + 1);
            } else {
              acc.failCount = (acc.failCount + 1);
            }
          }
          function probeOneXx1Seam(port, pfx, sampleSpec) {
            /* @dqf:L4085 [= MESH] */
            var sOk = true;
            var sCode = 0;
            var sBit = (-1);
            var sMsg = "PASS";
            try {
              sCode = port.encode(sampleSpec);
              if ((!isSafeIntV3(sCode))) {
                sOk = false;
                sMsg = "FAULT: ENCODE_NON_INTEGER";
              } else {
                var decInt = port.decode(sCode);
                if (((!decInt) || (decInt.code !== sCode))) {
                  sOk = false;
                  sMsg = "FAULT: DECODE_INT_MISSING_CODE";
                } else if ((((typeof (port.ops.packPatchHex)) === "function") && ((typeof (port.ops.unpackAndHealPatchHex)) === "function"))) {
                  var hexClean = port.ops.packPatchHex(sCode);
                  var decHex = port.decode(hexClean);
                  if ((((!decHex) || (decHex.code !== sCode)) || (hexClean.slice(0, pfx.length) !== pfx))) {
                    sOk = false;
                    sMsg = "FAULT: DECODE_HEX_PARITY";
                  } else {
                    var body8 = hexClean.slice(pfx.length);
                    var b0 = (parseInt(body8.slice(0, 2), 16) ^ 4);
                    var bHex = ((b0 & 255)).toString(16).toUpperCase().padStart(2, "0");
                    var mutHex = ((pfx + bHex) + body8.slice(2));
                    var heal = port.ops.unpackAndHealPatchHex(mutHex);
                    sBit = ((heal && ((typeof (heal.healedBit)) === "number")) ? cleanZero(Math.trunc(heal.healedBit)) : (-1));
                    if (((((((!heal) || (!heal.ok)) || (!heal.valid)) || (!heal.healed)) || (sBit !== 5)) || (heal.code !== sCode))) {
                      sOk = false;
                      sMsg = "FAULT: CHIRAL16_1BIT_HEAL";
                    } else {
                      sMsg = ((((("PASS: code=" + String(sCode)) + " healBit=") + String(sBit)) + " hex=") + hexClean);
                    }
                  }
                }
              }
            } catch (err) {
              sOk = false;
              sMsg = ("FAULT: " + ((err && err.message) ? err.message : String(err)));
            }
            return { "ok": sOk, "code": (isSafeIntV3(sCode) ? sCode : 0), "bit": sBit, "msg": sMsg };
          }
          function probeInspectPcm(acc, corePort, pL, pR, sid, portId, requireZeroStart) {
            /* @dqf:L4130 [= MESH] */
            if (((corePort && corePort.ops) && ((typeof (corePort.ops.probePcmSeamInt24)) === "function"))) {
              var pr = corePort.ops.probePcmSeamInt24(pL, pR, sid);
              var zOk = (requireZeroStart ? pr.zeroStartOk : true);
              probeRecordSeam(acc, { "seamId": sid, "kind": "pcm_int24", "prefix": "", "port": portId, "ok": Boolean((pr.ok && zOk)), "code": 0, "healedBit": (-1), "peak": pr.peak, "dcMeanAbs": pr.dcMeanAbs, "status": ((pr.ok && zOk) ? pr.status : (zOk ? pr.status : "FAULT: NON_ZERO_SAMPLE0_CLICK")) });
            }
          }
          function probeAllSeams(optAppId) {
            /* @dqf:L4150 [= MESH] */
            var t0 = uiNowMs();
            var cat = uiBusCatalog();
            var acc = { "seams": [], "byPort": Object.create(null), "passCount": 0, "failCount": 0 };
            for (var i = 0; i < cat.bricks.length; i++) {
              var bm = cat.bricks[i];
              var pMeta = ((bm && bm.doc) && bm.doc.patch);
              if ((((!pMeta) || (!pMeta.prefix)) || (!Array.isArray(pMeta.fields)))) {
                continue;
              }
              var pfx = String(pMeta.prefix);
              var port = uiBusBindPortOpt("dqf.ui_q64_trig", bm.id);
              if (((((!port) || ((typeof (port.encode)) !== "function")) || ((typeof (port.decode)) !== "function")) || (!port.ops))) {
                probeRecordSeam(acc, { "seamId": ("xx1." + pfx), "kind": "xx1_envelope", "prefix": pfx, "port": bm.id, "ok": false, "code": 0, "healedBit": (-1), "peak": 0, "dcMeanAbs": 0, "status": "FAULT: MISSING_FROZEN_PORT_OR_CODEC" });
                continue;
              }
              var sampleSpec = Object.create(null);
              for (var f = 0; f < pMeta.fields.length; f++) {
                var fk = pMeta.fields[f][0];
                var fb = pMeta.fields[f][1];
                sampleSpec[fk] = ((fb >= 2) ? 1 : 0);
              }
              var pRes = probeOneXx1Seam(port, pfx, sampleSpec);
              probeRecordSeam(acc, { "seamId": ("xx1." + pfx), "kind": "xx1_envelope", "prefix": pfx, "port": bm.id, "ok": pRes.ok, "code": pRes.code, "healedBit": pRes.bit, "peak": 0, "dcMeanAbs": 0, "status": pRes.msg });
            }
            var corePort = musicCoreOpt.get();
            var mPort = musicLatOpt.get();
            var tfPort = tfOpt.get();
            var fxPort = fxOpt.get();
            var distPort = distOpt.get();
            if (((mPort && mPort.ops) && ((typeof (mPort.ops.renderVoicesInt24)) === "function"))) {
              var dCode = ((distPort && ((typeof (distPort.encode)) === "function")) ? distPort.encode({ "topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 3, "sustainComp": 2 }) : 7082);
              var gLead = mPort.ops.renderVoicesInt24([2200], 90, "dqf_dist", 7800, 0, { "distCode": dCode, "velQ10": 920 });
              probeInspectPcm(acc, corePort, gLead.pcmL, gLead.pcmR, "qsp.driven_guitar_lead", "dqf.guitar_waveguide", true);
              probeInspectPcm(acc, corePort, gLead.pcmL, gLead.pcmR, "qsp.cab_fir128", "dqf.distortion_cartridge", true);
              if (((tfPort && tfPort.ops) && ((typeof (tfPort.ops.applyToneMatchStereoInt24)) === "function"))) {
                var tfL = Int32Array.from(gLead.pcmL);
                var tfR = Int32Array.from(gLead.pcmR);
                var tfCode = tfPort.encode({ "subThump": 2, "bodyWood": 4, "midBite": 5, "fizzCut": 2, "matchBlend": 3 });
                tfPort.ops.applyToneMatchStereoInt24(tfL, tfR, tfCode);
                probeInspectPcm(acc, corePort, tfL, tfR, "qsp.tf1_tone_match128", "dqf.tone_forge", false);
              }
              var gClean = mPort.ops.renderVoicesInt24([1470, 2205, 2940], 90, "chorus", 7600, 0);
              probeInspectPcm(acc, corePort, gClean.pcmL, gClean.pcmR, "qsp.clean_verse_bed", "dqf.music_lattice", true);
              if (((fxPort && fxPort.ops) && ((typeof (fxPort.ops.limitMasterBusInt24)) === "function"))) {
                var limL = Int32Array.from(gLead.pcmL);
                var limR = Int32Array.from(gLead.pcmR);
                fxPort.ops.limitMasterBusInt24(limL, limR, 7800, 2);
                probeInspectPcm(acc, corePort, limL, limR, "qsp.lookahead_lim_256", "dqf.fx_rack", false);
              }
            }
            var actApp = uiBusActiveApp();
            return { "appId": String(((optAppId || (actApp && actApp.id)) || "")), "ok": ((acc.failCount === 0) && (acc.passCount > 0)), "totalSeams": acc.seams.length, "passCount": acc.passCount, "failCount": acc.failCount, "elapsedMs": (uiNowMs() - t0), "seams": acc.seams, "byPort": acc.byPort };
          }
          function dbgHeadlessNoop(frameIn) {
            /* @dqf:L4239 [= MESH] */
            return;
          }
          function dbgHeadlessZero(frameIn) {
            /* @dqf:L4242 [= MESH] */
            return 0;
          }
          function dbgHeadlessEmptyArr(frameIn) {
            /* @dqf:L4245 [= MESH] */
            return [];
          }
          function dbgHeadlessPacket(frameIn) {
            /* @dqf:L4248 [= MESH] */
            return inspectWiringTopology((this)._appId, undefined).asciiSchematic;
          }
          function dbgHeadlessWiring(frameIn) {
            /* @dqf:L4251 [= MESH] */
            return inspectWiringTopology((this)._appId, undefined);
          }
          function dbgResolveControlByKeyCtx(c, ctrlKey) {
            /* @dqf:L4254 [= MESH] */
            if (((!ctrlKey) || (!uiHasDocument()))) {
              return null;
            }
            if (((c.baselineMap[ctrlKey] && c.baselineMap[ctrlKey].el) && (c.baselineMap[ctrlKey].el.isConnected !== false))) {
              return c.baselineMap[ctrlKey].el;
            }
            return uiDocQuery(ctrlKey);
          }
          function dbgHidePickHoverBoxCtx(c) {
            /* @dqf:L4263 [= MESH] */
            if (c.hoverBoxEl) {
              c.hoverBoxEl.classList.add("hidden");
            }
          }
          function dbgReadControlValue(el) {
            /* @dqf:L4268 [= MESH] */
            if (((!el) || (!el.tagName))) {
              return "";
            }
            var tag = String(el.tagName).toLowerCase();
            if ((tag === "input")) {
              var tp = String((el.type || "text")).toLowerCase();
              if (((tp === "checkbox") || (tp === "radio"))) {
                return (el.checked ? "true" : "false");
              }
            }
            return String(((el.value !== undefined) ? el.value : ""));
          }
          function dbgDescribeControlKey(el) {
            /* @dqf:L4279 [= MESH] */
            if (el.id) {
              return ("#" + el.id);
            }
            var pin = (el.getAttribute ? el.getAttribute("data-pin") : "");
            if (pin) {
              return (("[data-pin=" + padPin2(pin)) + "]");
            }
            var nm = (el.getAttribute ? el.getAttribute("name") : "");
            if (nm) {
              return (("[name=" + nm) + "]");
            }
            return "";
          }
          function dbgDescribeControlLabel(el) {
            /* @dqf:L4289 [= MESH] */
            if ((!el)) {
              return "";
            }
            if (el.id) {
              var lbl = uiDocQuery((("label[for=\"" + el.id) + "\"]"));
              if ((lbl && lbl.textContent)) {
                return collapseUiSpaces(lbl.textContent).slice(0, 48);
              }
            }
            var cmd = (el.getAttribute ? ((el.getAttribute("data-cmd") || el.getAttribute("aria-label")) || el.getAttribute("title")) : "");
            if (cmd) {
              return collapseUiSpaces(cmd).slice(0, 48);
            }
            return collapseUiSpaces((el.textContent || "")).slice(0, 42);
          }
          function dbgIsIgnoredInternalControl(el) {
            /* @dqf:L4301 [= MESH] */
            if ((!el)) {
              return true;
            }
            if ((el.closest && ((el.closest(".dqf-dbg-drawer") || el.closest(".dqf-cmdk-backdrop")) || el.closest(".dqf-dbg-pick-banner")))) {
              return true;
            }
            if ((el.tagName && (String(el.tagName).toLowerCase() === "input"))) {
              var tp = String((el.type || "text")).toLowerCase();
              if (((((tp === "file") || (tp === "hidden")) || (tp === "button")) || (tp === "submit"))) {
                return true;
              }
            }
            return false;
          }
          function dbgUpdatePickHoverBoxCtx(c, focusEl) {
            /* @dqf:L4314 [= MESH] */
            if (((((!c.pickArmed) || (!focusEl)) || dbgIsIgnoredInternalControl(focusEl)) || ((typeof (focusEl.getBoundingClientRect)) !== "function"))) {
              dbgHidePickHoverBoxCtx(c);
              return;
            }
            ensureFlashStyleInstalled();
            ensureAutoPins(undefined);
            var r4 = uiDomBoundingRect4(focusEl);
            var rw = r4[2];
            var rh = r4[3];
            if (((rw <= 0) || (rh <= 0))) {
              dbgHidePickHoverBoxCtx(c);
              return;
            }
            if (((!c.hoverBoxEl) && uiHasDocumentBody())) {
              c.hoverBoxEl = uiDocCreateEl("div");
              c.hoverBoxEl.className = "dqf-dbg-hover-box mono hidden";
              c.hoverBoxEl.setAttribute("aria-hidden", "true");
              uiDocAppendBody(c.hoverBoxEl);
            }
            if ((!c.hoverBoxEl)) {
              return;
            }
            var vp = uiViewportSize2(false, 800);
            var vw = vp[0];
            var vh = vp[1];
            var hx = clampIntV3((r4[0] - 3), 2, (vw - 16));
            var hy = clampIntV3((r4[1] - 3), 22, (vh - 16));
            var hw = clampIntV3((rw + 6), 14, ((vw - hx) - 2));
            var hh = clampIntV3((rh + 6), 14, ((vh - hy) - 2));
            var pinRaw = (focusEl.getAttribute ? focusEl.getAttribute("data-pin") : "");
            var pTag = (pinRaw ? ("#" + padPin2(pinRaw)) : "");
            var idTag = (focusEl.id ? ("#" + focusEl.id) : (dbgDescribeControlLabel(focusEl) || String(focusEl.tagName).toLowerCase()));
            c.hoverBoxEl.style.left = (String(hx) + "px");
            c.hoverBoxEl.style.top = (String(hy) + "px");
            c.hoverBoxEl.style.width = (String(hw) + "px");
            c.hoverBoxEl.style.height = (String(hh) + "px");
            uiDomSetHtml(c.hoverBoxEl, (("<span class=\"dqf-dbg-hover-tag\">" + escUiHtml(((pTag ? (pTag + " \u2022 ") : "") + idTag))) + "<\/span>"));
            c.hoverBoxEl.classList.remove("hidden");
          }
          function dbgCaptureBaselineCtx(c) {
            /* @dqf:L4354 [= MESH] */
            c.baselineMap = Object.create(null);
            c.baselineOrder = [];
            c.excludedDiffKeys = Object.create(null);
            if ((!uiHasDocumentQuery())) {
              return 0;
            }
            ensureAutoPins(undefined);
            var ctrls = uiDocQueryAll("select, input, textarea");
            for (var i = 0; i < ctrls.length; i++) {
              var el = ctrls[i];
              if (dbgIsIgnoredInternalControl(el)) {
                continue;
              }
              var key = dbgDescribeControlKey(el);
              if (((!key) || c.baselineMap[key])) {
                continue;
              }
              var pinRaw = (el.getAttribute ? el.getAttribute("data-pin") : "");
              c.baselineMap[key] = { "key": key, "pin": (pinRaw ? padPin2(pinRaw) : ""), "label": dbgDescribeControlLabel(el), "bootVal": dbgReadControlValue(el), "el": el };
              c.baselineOrder.push(key);
            }
            return c.baselineOrder.length;
          }
          function dbgGetDiffsCtx(c) {
            /* @dqf:L4380 [= MESH] */
            if ((c.baselineOrder.length === 0)) {
              dbgCaptureBaselineCtx(c);
            }
            var diffs = [];
            for (var i = 0; i < c.baselineOrder.length; i++) {
              var k = c.baselineOrder[i];
              var rec = c.baselineMap[k];
              if ((((!rec) || (!rec.el)) || (rec.el.isConnected === false))) {
                continue;
              }
              var curVal = dbgReadControlValue(rec.el);
              if ((curVal !== rec.bootVal)) {
                diffs.push({ "key": rec.key, "pin": rec.pin, "label": rec.label, "bootVal": rec.bootVal, "curVal": curVal, "proposeDefault": (!c.excludedDiffKeys[rec.key]) });
              }
            }
            return diffs;
          }
          function dbgGetActiveContextSummary(frameIn) {
            /* @dqf:L4403 [= MESH] */
            var view = (uiDocBodyGetAttr("data-dqf-view") || "studio");
            var actTabBtn = uiDocQuery("button.tab-btn.active, button.nav-tab.active");
            var tabName = (actTabBtn ? (actTabBtn.getAttribute("data-tab") || String((actTabBtn.textContent || "")).trim()) : "main");
            return ((view + " / ") + tabName);
          }
          function dbgComputeCurrentSealCtx(c, diffs) {
            /* @dqf:L4413 [= MESH] */
            var propCnt = 0;
            for (var i = 0; i < diffs.length; i++) {
              if (diffs[i].proposeDefault) {
                propCnt = (propCnt + 1);
              }
            }
            return packDebugFeedbackSealHex([c.verdict, ((propCnt > 0) ? 1 : 0), ((c.pinnedNotes.length > 0) ? 1 : 0), 0, 0, 0], Boolean(((c.pinnedNotes.length > 0) || (propCnt > 0))), Boolean((String((c.summaryNote || "")).trim().length > 0)));
          }
          function dbgBuildRevisionPacketCtx(c) {
            /* @dqf:L4426 [= MESH] */
            var diffs = dbgGetDiffsCtx(c);
            var seal = dbgComputeCurrentSealCtx(c, diffs);
            var topo = (c.lastWiringSnap || inspectWiringTopology(c.cfg.appId, undefined));
            c.lastWiringSnap = topo;
            var propList = [];
            for (var i = 0; i < diffs.length; i++) {
              if (diffs[i].proposeDefault) {
                propList.push(diffs[i]);
              }
            }
            var lines = [(("[DQF REVISION & WIRING PACKET \u2022 " + seal) + "]"), (("App      : " + (topo.appId || "standalone")) + (topo.appTitle ? ((" (" + topo.appTitle) + ")") : "")), ("View/Tab : " + dbgGetActiveContextSummary()), (((((("Wiring   : " + String(topo.passCount)) + "/") + String(topo.brickCount)) + " SISO Bricks PASS \u2022 Root-Cause Faults: ") + ((topo.rootCauses.length > 0) ? topo.rootCauses.join(", ") : "0")) + (topo.mountOk ? " \u2022 DOM Mount OK" : (" \u2022 Mount Faults: " + topo.mountFaults.join(",")))), ("Verdict  : " + ((c.verdict > 0) ? "KEEP / SOLID (+1)" : ((c.verdict < 0) ? "TWEAK REQUESTED (-1)" : "REVISION NOTES")))];
            if ((propList.length > 0)) {
              lines.push((("Proposed Default Settings (" + String(propList.length)) + "):"));
              for (var p = 0; p < propList.length; p++) {
                var d = propList[p];
                var pinStr = (d.pin ? ((" [#" + d.pin) + "]") : "");
                var lblStr = (d.label ? ((" (" + d.label) + ")") : "");
                var bShort = ((d.bootVal.length > 64) ? (d.bootVal.slice(0, 61) + "...") : d.bootVal);
                var cShort = ((d.curVal.length > 64) ? (d.curVal.slice(0, 61) + "...") : d.curVal);
                lines.push((((((((("  - " + d.key) + pinStr) + lblStr) + ": \"") + bShort) + "\" -> \"") + cShort) + "\""));
              }
            } else {
              lines.push("Proposed Default Settings: (0 control changes from boot datum)");
            }
            if ((c.pinnedNotes.length > 0)) {
              lines.push((("Pinned Control Notes (" + String(c.pinnedNotes.length)) + "):"));
              for (var n = 0; n < c.pinnedNotes.length; n++) {
                var pn = c.pinnedNotes[n];
                lines.push((((("  - " + pn.target) + (pn.val ? ((" [val=\"" + pn.val) + "\"]") : "")) + ": ") + pn.note));
              }
            }
            if (String((c.summaryNote || "")).trim()) {
              lines.push("Summary / Feature Notes:");
              lines.push(("  " + String(c.summaryNote).trim()));
            }
            return lines.join("\n");
          }
          function dbgCopyViaHostCtx(c, txt, toastMsg) {
            /* @dqf:L4470 [= MESH] */
            uiCopyText(txt);
            var statusSpan = ((c.drawerEl && c.drawerEl.querySelector) ? c.drawerEl.querySelector("[data-dbg-role='status']") : null);
            if (statusSpan) {
              statusSpan.textContent = (toastMsg || "Copied!");
            }
          }
          function dbgCancelPickModeCtx(c) {
            /* @dqf:L4477 [= MESH] */
            c.pickArmed = false;
            dbgHidePickHoverBoxCtx(c);
            if (c.pickBannerEl) {
              c.pickBannerEl.classList.add("hidden");
            }
          }
          function onDbgPickBannerClick(e) {
            /* @dqf:L4484 [= MESH] */
            var c = (this);
            var cBtn = ((e.target && e.target.closest) ? e.target.closest("[data-dbg-cancelpick]") : null);
            if (cBtn) {
              e.stopPropagation();
              dbgCancelPickModeCtx(c);
              if ((c.isOpen && c.drawerEl)) {
                c.drawerEl.classList.remove("hidden");
              }
            }
          }
          function dbgStartPickModeCtx(c) {
            /* @dqf:L4495 [= MESH] */
            dbgEnsureDrawerDomCtx(c);
            ensureAutoPins(undefined);
            c.pickArmed = true;
            if (c.drawerEl) {
              c.drawerEl.classList.add("hidden");
            }
            if (((!c.pickBannerEl) && uiHasDocumentBody())) {
              c.pickBannerEl = uiDocCreateEl("div");
              c.pickBannerEl.className = "dqf-dbg-pick-banner mono";
              uiDomSetHtml(c.pickBannerEl, ("<span>[+] Hover to preview #pin \u2022 Tap any control to highlight &amp; annotate<\/span>" + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-cancelpick=\"1\" style=\"padding:2px 8px;font-size:10px;\">Cancel [Esc]<\/button>"));
              c.pickBannerEl.addEventListener("click", onDbgPickBannerClick.bind(c));
              uiDocAppendBody(c.pickBannerEl);
            }
            if (c.pickBannerEl) {
              c.pickBannerEl.classList.remove("hidden");
            }
          }
          function dbgUpdateHeaderSealCtx(c) {
            /* @dqf:L4514 [= MESH] */
            if (((!c.drawerEl) || (!c.drawerEl.querySelector))) {
              return;
            }
            var diffs = dbgGetDiffsCtx(c);
            var sealSpan = c.drawerEl.querySelector("[data-dbg-role='seal']");
            if (sealSpan) {
              sealSpan.textContent = dbgComputeCurrentSealCtx(c, diffs);
            }
          }
          function dbgBuildXrayPacketCtx(c, xr) {
            /* @dqf:L4522 [= MESH] */
            var lines = ["[DQF SISO WIRING & CHEAT X-RAY \u2022 Rule 14 / ORB-01..10]", (((((((((("Scope       : " + String(xr.scopeId)) + " (trace=") + (xr.active ? "ON" : "OFF")) + ", edges=") + String(xr.activeEdgeCount)) + "/") + String(xr.registeredEdges)) + ", ghosts=") + String(xr.ghostPortCount)) + ")"), ((("Pin vs .ops : pinCalls=" + String(xr.totalPinCalls)) + " vs opsCalls=") + String(xr.totalOpsCalls)), (((((("Duty Cycle  : chamberFrames=" + String(xr.totalChamberFrames)) + " : pcmSamples=") + String(xr.totalPcmSamples)) + " (") + String(xr.chamberDutyBps)) + " / 10000 bps orbital)")];
            if ((xr.orb09Alerts && (xr.orb09Alerts.length > 0))) {
              lines.push((("ORB-09 Foreign XX1 Alerts (" + String(xr.orb09Alerts.length)) + "):"));
              for (var ai = 0; ai < xr.orb09Alerts.length; ai++) {
                var al = xr.orb09Alerts[ai];
                lines.push((((((((((((("  - [" + al.kind) + "] ") + al.caller) + " -> ") + al.target) + " (") + al.prefix) + " dec=") + String(al.decodes)) + ", enc=") + String(al.encodes)) + ")"));
              }
            }
            if ((xr.xx1Lineage && (xr.xx1Lineage.length > 0))) {
              lines.push((("XX1 Patch Lineage (" + String(xr.xx1Lineage.length)) + "):"));
              for (var xi = 0; xi < xr.xx1Lineage.length; xi++) {
                var xl = xr.xx1Lineage[xi];
                lines.push((((((((((((((("  - " + xl.caller) + " -> ") + xl.prefix) + " (") + xl.target) + "): dec=") + String(xl.decodes)) + " (last=") + String(xl.lastDecodedCode)) + "), enc=") + String(xl.encodes)) + " (last=") + String(xl.lastEncodedCode)) + ")"));
              }
            }
            if ((xr.edges && (xr.edges.length > 0))) {
              lines.push((("Active Seam Traffic (" + String(xr.edges.length)) + "):"));
              for (var ei = 0; ei < xr.edges.length; ei++) {
                var ed = xr.edges[ei];
                lines.push(((((((((((((((("  - " + ed.caller) + " -> ") + ed.target) + " | pins=") + String(ed.pinCalls)) + " (") + ed.pinDetail) + ") | ops=") + String(ed.opsCalls)) + " (") + ed.opsDetail) + ") | chmb=") + String(ed.chamberFrames)) + " : pcm=") + String(ed.pcmSamples)));
              }
            }
            if ((xr.ghostPorts && (xr.ghostPorts.length > 0))) {
              var gSample = [];
              var gLim = ((xr.ghostPorts.length < 18) ? xr.ghostPorts.length : 18);
              for (var gi = 0; gi < gLim; gi++) {
                gSample.push(((xr.ghostPorts[gi].caller + "->") + xr.ghostPorts[gi].target));
              }
              lines.push(((("Zero-Traffic Declared Ports (" + String(xr.ghostPorts.length)) + "): ") + gSample.join(", ")));
            }
            return lines.join("\n");
          }
          function dbgRenderDrawerBodyCtx(c) {
            /* @dqf:L4562 [= MESH] */
            if (((!c.drawerEl) || (!c.drawerEl.querySelector))) {
              return;
            }
            var tabBtns = c.drawerEl.querySelectorAll("button[data-dbg-tab]");
            for (var tb = 0; tb < tabBtns.length; tb++) {
              tabBtns[tb].classList.toggle("active", (tabBtns[tb].getAttribute("data-dbg-tab") === c.activeTab));
            }
            var bodyEl = c.drawerEl.querySelector("[data-dbg-role='body']");
            var subEl = c.drawerEl.querySelector("[data-dbg-role='subtitle']");
            if ((!bodyEl)) {
              return;
            }
            var diffs = dbgGetDiffsCtx(c);
            dbgUpdateHeaderSealCtx(c);
            var actApp = uiBusActiveApp();
            var appName = ((actApp && actApp.id) ? actApp.id : "standalone");
            if (subEl) {
              subEl.textContent = (((((appName + " \u2022 ") + dbgGetActiveContextSummary()) + " \u2022 ") + String(diffs.length)) + " changed");
            }
            if ((c.activeTab === "xray")) {
              var scopeTarget = (c.cfg.appId || ((appName !== "standalone") ? appName : ""));
              var xr = uiBusGetSeamTrace(scopeTarget);
              var xHtml = [];
              var trBadge = (xr.active ? "<span class=\"badge b-em\">LIVE SEAM TRACE ON<\/span>" : "<span class=\"badge b-amb\">SEAM TRACE PAUSED (0-Overhead)<\/span>");
              var dutyPct = cleanZero(Math.trunc((xr.chamberDutyBps) / 100));
              xHtml.push(((((((((((((((((((((((((((((((((((((((((("<div class=\"dqf-dbg-box\" style=\"border-color:#c084fc88;\">" + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;\">") + "<div style=\"display:flex;gap:5px;align-items:center;flex-wrap:wrap;\">") + trBadge) + "<span class=\"badge b-cyan\">Pins: ") + String(xr.totalPinCalls)) + " vs .ops: ") + String(xr.totalOpsCalls)) + "<\/span>") + "<span class=\"badge ") + ((xr.orb09Alerts.length === 0) ? "b-em" : "b-rose")) + "\">ORB-09 Alerts: ") + String(xr.orb09Alerts.length)) + "<\/span>") + "<\/div>") + "<div style=\"display:flex;gap:4px;flex-wrap:wrap;\">") + "<button type=\"button\" class=\"btn-pri mono\" data-dbg-act=\"xray-toggle\" style=\"padding:3px 9px;font-size:10px;\">") + (xr.active ? "\u23f8 Pause Trace" : "\u25b6 Enable Trace")) + "<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"xray-reset\" style=\"padding:3px 8px;font-size:10px;\">Reset<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"xray-copy\" style=\"padding:3px 8px;font-size:10px;color:var(--cyan);\">Copy X-Ray<\/button>") + "<\/div>") + "<\/div>") + "<div style=\"font-size:10px;color:var(--text);line-height:150%;margin-top:4px;\">") + "<div><strong style=\"color:var(--violet);\">Chamber : PCM Duty Cycle:<\/strong> <strong>") + String(xr.totalChamberFrames)) + "<\/strong> stepFwd/Rev ticks : <strong>") + String(xr.totalPcmSamples)) + "<\/strong> .ops PCM samples (<strong>") + String(xr.chamberDutyBps)) + " bps<\/strong> / ") + String(dutyPct)) + "% orbital)<\/div>") + "<div><strong style=\"color:var(--cyan);\">Declared vs Actual Edges:<\/strong> <strong>") + String(xr.activeEdgeCount)) + "<\/strong> active / <strong>") + String(xr.registeredEdges)) + "<\/strong> bound \u2022 <strong>") + String(xr.ghostPortCount)) + "<\/strong> zero-traffic ghost edges<\/div>") + "<\/div>") + "<\/div>"));
              if (((!xr.active) && (xr.activeEdgeCount === 0))) {
                xHtml.push((("<div class=\"dqf-dbg-box\" style=\"font-size:10px;color:var(--muted);\">" + "Click <strong style=\"color:var(--cyan);\">Enable Trace<\/strong> above, then trigger audio/transduction to X-Ray live SISO pin traffic vs. <code>.ops.*<\/code> procedural side-doors, <code>chamberFrames : pcmSamples<\/code> duty cycle, <code>0<\/code>-traffic ghost ports, and <code>XX1<\/code> patch lineage.") + "<\/div>"));
              }
              if ((xr.orb09Alerts && (xr.orb09Alerts.length > 0))) {
                var aRows = [];
                for (var ai = 0; ai < xr.orb09Alerts.length; ai++) {
                  var al = xr.orb09Alerts[ai];
                  aRows.push((((((((((((((("<div style=\"font-size:9px;padding:3px 6px;background:var(--deep);border:1px solid #fb718588;border-radius:5px;\">" + "<strong style=\"color:var(--rose);\">[") + escUiHtml(al.kind)) + "]<\/strong> ") + escUiHtml(al.caller)) + " \u2192 <strong>") + escUiHtml(al.target)) + "<\/strong> (") + escUiHtml(al.prefix)) + ": dec=") + String(al.decodes)) + ", enc=") + String(al.encodes)) + ")") + "<\/div>"));
                }
                xHtml.push(((((("<div class=\"dqf-dbg-box\" style=\"border-color:#fb718588;\">" + "<div style=\"font-size:10px;font-weight:700;color:var(--rose);\">ORB-09 / Foreign XX1 Decode-in-DSP Alerts (") + String(xr.orb09Alerts.length)) + ")<\/div>") + aRows.join("")) + "<\/div>"));
              }
              if ((xr.xx1Lineage && (xr.xx1Lineage.length > 0))) {
                var xRows = [];
                for (var xi = 0; xi < xr.xx1Lineage.length; xi++) {
                  var xl = xr.xx1Lineage[xi];
                  xRows.push(((((((((((((("<div style=\"font-size:9px;padding:3px 6px;background:var(--deep);border:1px solid var(--border);border-radius:5px;\">" + "<span class=\"badge b-vio\" style=\"font-size:9px;padding:1px 5px;\">") + escUiHtml(xl.prefix)) + "<\/span> ") + escUiHtml(xl.caller)) + " \u2192 <strong>") + escUiHtml(xl.target)) + "<\/strong> \u2022 dec=") + String(xl.decodes)) + ((xl.lastDecodedCode >= 0) ? ((" (#" + String(xl.lastDecodedCode)) + ")") : "")) + " \u2022 enc=") + String(xl.encodes)) + ((xl.lastEncodedCode >= 0) ? ((" (#" + String(xl.lastEncodedCode)) + ")") : "")) + "<\/div>"));
                }
                xHtml.push(((((("<div class=\"dqf-dbg-box\" style=\"border-color:#22d3ee66;\">" + "<div style=\"font-size:10px;font-weight:700;color:var(--cyan);\">Live XX1 Patch-Token Lineage (") + String(xr.xx1Lineage.length)) + ")<\/div>") + xRows.join("")) + "<\/div>"));
              }
              if ((xr.edges && (xr.edges.length > 0))) {
                var eRows = [];
                for (var ei = 0; ei < xr.edges.length; ei++) {
                  var ed = xr.edges[ei];
                  var purePin = ((ed.opsCalls === 0) && (ed.pinCalls > 0));
                  var bdr = (purePin ? "#34d39966" : "#fbbf2466");
                  var tagClr = (purePin ? "var(--emerald)" : "var(--amber)");
                  eRows.push(((((((((((((((((((((((((("<div style=\"font-size:9px;padding:4px 6px;background:var(--deep);border:1px solid " + bdr) + ";border-radius:6px;line-height:145%;\">") + "<div style=\"display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;\">") + "<span><strong>") + escUiHtml(ed.caller)) + "<\/strong> \u2192 <strong style=\"color:") + tagClr) + ";\">") + escUiHtml(ed.target)) + "<\/strong><\/span>") + "<span style=\"color:") + tagClr) + ";\">pins=") + String(ed.pinCalls)) + " | .ops=") + String(ed.opsCalls)) + " | chmb=") + String(ed.chamberFrames)) + ":pcm=") + String(ed.pcmSamples)) + "<\/span>") + "<\/div>") + (ed.pinDetail ? (("<div style=\"color:var(--emerald);\">pins: " + escUiHtml(ed.pinDetail)) + "<\/div>") : "")) + (ed.opsDetail ? (("<div style=\"color:var(--amber);\">.ops: " + escUiHtml(ed.opsDetail)) + "<\/div>") : "")) + "<\/div>"));
                }
                xHtml.push(((((("<div class=\"dqf-dbg-box\" style=\"border-color:#34d39966;\">" + "<div style=\"font-size:10px;font-weight:700;color:var(--emerald);\">Active SISO Edge Traffic (") + String(xr.edges.length)) + ")<\/div>") + eRows.join("")) + "<\/div>"));
              }
              if ((xr.ghostPorts && (xr.ghostPorts.length > 0))) {
                var gChips = [];
                var gMax = ((xr.ghostPorts.length < 24) ? xr.ghostPorts.length : 24);
                for (var gi = 0; gi < gMax; gi++) {
                  var gp = xr.ghostPorts[gi];
                  gChips.push((((("<span class=\"badge mono\" style=\"font-size:9px;background:var(--deep);border:1px solid var(--border);color:var(--muted);\">" + escUiHtml(gp.caller)) + "\u2192") + escUiHtml(gp.target)) + "<\/span>"));
                }
                xHtml.push(((((((("<div class=\"dqf-dbg-box\">" + "<div style=\"font-size:10px;font-weight:700;color:var(--muted);\">Zero-Traffic Ghost Edges (") + String(xr.ghostPorts.length)) + ")<\/div>") + "<div style=\"display:flex;gap:4px;flex-wrap:wrap;\">") + gChips.join("")) + "<\/div>") + "<\/div>"));
              }
              uiDomSetHtml(bodyEl, xHtml.join(""));
              return;
            }
            if ((c.activeTab === "wiring")) {
              var snap = (c.lastWiringSnap || inspectWiringTopology(c.cfg.appId, undefined));
              c.lastWiringSnap = snap;
              var wHtml = [];
              var okCls = (snap.allOk ? "b-em" : "b-rose");
              var sAud = (snap.signalAudit || { "ok": true, "busCount": 0, "chainCount": 0, "stateOwnerCount": 0, "patchPortCount": 0, "faults": [] });
              var g3wCls = (sAud.ok ? "b-em" : "b-rose");
              var prSnap = c.lastSeamProbe;
              var prBadge = (prSnap ? (((((((("<span class=\"badge " + (prSnap.ok ? "b-em" : "b-rose")) + "\">Gate 3S Probe: ") + String(prSnap.passCount)) + "/") + String(prSnap.totalSeams)) + " PASS (") + String(prSnap.elapsedMs)) + " ms)<\/span>") : "<span class=\"badge b-cyan\">Gate 3S Ready<\/span>");
              wHtml.push((((((((((((((((((((((((((((((((((("<div class=\"dqf-dbg-box\" style=\"border-color:#22d3ee66;\">" + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;\">") + "<div style=\"display:flex;gap:5px;align-items:center;flex-wrap:wrap;\">") + "<span class=\"badge ") + okCls) + "\">") + String(snap.passCount)) + "/") + String(snap.brickCount)) + " Bricks PASS (") + String(snap.elapsedMs)) + " ms)<\/span>") + "<span class=\"badge ") + g3wCls) + "\">Gate 3W: ") + (sAud.ok ? "PASS" : (("FAIL (" + String(sAud.faults.length)) + ")"))) + "<\/span>") + prBadge) + "<\/div>") + "<div style=\"display:flex;gap:4px;flex-wrap:wrap;\">") + "<button type=\"button\" class=\"btn-pri mono\" data-dbg-act=\"probe-seams\" style=\"padding:3px 9px;font-size:10px;\">\u25b6 Probe All Seams<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"reverify-wiring\" style=\"padding:3px 8px;font-size:10px;color:var(--emerald);\">Verify DAG<\/button>") + "<\/div>") + "<\/div>") + "<div style=\"font-size:10px;color:var(--text);line-height:145%;\">") + "<div><strong style=\"color:var(--cyan);\">App Root:<\/strong> ") + escUiHtml((snap.appId || "(kernel)"))) + " \u2192 <strong>") + String(snap.directPortCount)) + "<\/strong> direct Interface (|) ports<\/div>") + "<div><strong style=\"color:var(--amber);\">Root-Cause Check:<\/strong> ") + ((snap.rootCauses.length > 0) ? (("<span style=\"color:var(--rose);\">FAULT IN " + escUiHtml(snap.rootCauses.join(", "))) + "<\/span>") : (("<span style=\"color:var(--emerald);\">0 Faults \u2022 DOM Mount " + (snap.mountOk ? "CLEAN" : "WARN")) + "<\/span>"))) + "<\/div>") + "<\/div>") + "<\/div>"));
              if (((prSnap && c.selectedSeamPort) && prSnap.byPort[c.selectedSeamPort])) {
                var spRec = prSnap.byPort[c.selectedSeamPort];
                var spRows = [];
                for (var spi = 0; spi < spRec.items.length; spi++) {
                  var sIt = spRec.items[spi];
                  spRows.push(((((((((("<div style=\"font-size:9px;padding:3px 6px;border-radius:5px;background:var(--deep);border:1px solid " + (sIt.ok ? "#34d39955" : "#fb718588")) + ";\">") + "<strong style=\"color:") + (sIt.ok ? "var(--emerald)" : "var(--rose)")) + ";\">[") + escUiHtml(sIt.seamId)) + "]<\/strong> ") + escUiHtml(sIt.status)) + "<\/div>"));
                }
                wHtml.push(((((("<div class=\"dqf-dbg-box\" style=\"border-color:#fbbf2466;\">" + "<div style=\"font-size:10px;font-weight:700;color:var(--amber);\">Live Seam Receipt: ") + escUiHtml(c.selectedSeamPort)) + "<\/div>") + spRows.join("")) + "<\/div>"));
              }
              if (snap.signalWiring) {
                var sw = snap.signalWiring;
                var sigHtml = [];
                sigHtml.push(("<div class=\"dqf-dbg-box dqf-dbg-signal-map\" style=\"border-color:#34d39966;\">" + "<div style=\"font-weight:700;font-size:11px;color:var(--emerald);\">Visual SISO Patchbay, Bus &amp; Signal-Chain Schematic (doc.wiring)<\/div>"));
                if ((sw.buses && (sw.buses.length > 0))) {
                  sigHtml.push((("<div style=\"font-size:9px;color:var(--cyan);font-weight:700;margin-top:4px;\">LEFT-TO-RIGHT BUS LANES (" + String(sw.buses.length)) + ")<\/div>"));
                  for (var bi = 0; bi < sw.buses.length; bi++) {
                    var bus = sw.buses[bi];
                    var busNodesHtml = [];
                    var bPorts = (Array.isArray(bus.ports) ? bus.ports : []);
                    for (var bpi = 0; bpi < bPorts.length; bpi++) {
                      var bpId = String(bPorts[bpi]);
                      var bpShort = ((bpId.indexOf("dqf.") === 0) ? bpId.slice(4) : bpId);
                      var bpPr = (prSnap && prSnap.byPort[bpId]);
                      var bpBorder = (bpPr ? (bpPr.ok ? "#34d399" : "#fb7185") : "#22d3ee55");
                      var bpColor = (bpPr ? (bpPr.ok ? "var(--emerald)" : "var(--rose)") : "var(--cyan)");
                      busNodesHtml.push((((((((("<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"select-seam-node\" data-dbg-port=\"" + escUiHtml(bpId)) + "\" style=\"padding:1px 6px;font-size:9px;border-color:") + bpBorder) + ";color:") + bpColor) + ";\">") + escUiHtml(bpShort)) + "<\/button>"));
                    }
                    sigHtml.push((((((((((((("<div style=\"font-size:9px;padding:4px 6px;background:var(--deep);border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:3px;\">" + "<div style=\"display:flex;align-items:center;gap:4px;flex-wrap:wrap;\">") + "<span class=\"badge b-amb\" style=\"font-size:9px;padding:1px 5px;\">Ch ") + String(bus.ch)) + "<\/span>") + "<strong style=\"color:var(--strong);\">") + escUiHtml(bus.label)) + "<\/strong>") + "<span style=\"color:var(--emerald);\">\u2190<\/span>") + busNodesHtml.join("<span style=\"color:var(--muted);\">\u2192<\/span>")) + "<\/div>") + (bus.role ? (("<div style=\"color:var(--muted);\">" + escUiHtml(bus.role)) + "<\/div>") : "")) + "<\/div>"));
                  }
                }
                if ((sw.chains && (sw.chains.length > 0))) {
                  sigHtml.push((("<div style=\"font-size:9px;color:var(--amber);font-weight:700;margin-top:4px;\">ORDERED QSP &amp; CODEC STAGE BLOCKS (" + String(sw.chains.length)) + ")<\/div>"));
                  for (var ci = 0; ci < sw.chains.length; ci++) {
                    var ch = sw.chains[ci];
                    var stChips = [];
                    for (var si = 0; si < ch.stages.length; si++) {
                      var stg = ch.stages[si];
                      var stPr = (prSnap && prSnap.byPort[stg.port]);
                      var stBdr = (stPr ? (stPr.ok ? "#34d399" : "#fb7185") : "var(--border)");
                      var tagBits = [stg.role];
                      if (stg.exclusive) {
                        tagBits.push("1x");
                      }
                      if (stg.attenuated) {
                        tagBits.push("atten");
                      }
                      stChips.push((((((((((("<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"select-seam-node\" data-dbg-port=\"" + escUiHtml(stg.port)) + "\" style=\"padding:2px 6px;font-size:9px;border-color:") + stBdr) + ";\">") + "<strong style=\"color:var(--strong);\">") + escUiHtml(stg.id)) + "<\/strong> <span style=\"color:var(--muted);\">[") + escUiHtml(tagBits.join(":"))) + "]<\/span>") + "<\/button>"));
                    }
                    sigHtml.push((((((((((("<div style=\"font-size:9px;padding:4px 6px;background:var(--deep);border:1px solid var(--border);border-radius:6px;line-height:145%;\">" + "<div style=\"display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;margin-bottom:3px;\">") + "<strong style=\"color:var(--cyan);\">") + escUiHtml(ch.label)) + "<\/strong>") + ((ch.forbidRoles && (ch.forbidRoles.length > 0)) ? (("<span style=\"color:var(--rose);\">forbid: " + escUiHtml(ch.forbidRoles.join(","))) + "<\/span>") : "")) + "<\/div>") + "<div style=\"display:flex;align-items:center;gap:4px;flex-wrap:wrap;\">") + stChips.join("<span style=\"color:var(--emerald);\">\u2192<\/span>")) + "<\/div>") + "<\/div>"));
                  }
                }
                if ((sw.stateOwners && (sw.stateOwners.length > 0))) {
                  sigHtml.push((("<div style=\"font-size:9px;color:var(--violet);font-weight:700;margin-top:4px;\">STATE OWNERS &amp; SYNC SEAMS (" + String(sw.stateOwners.length)) + ")<\/div>"));
                  for (var oi = 0; oi < sw.stateOwners.length; oi++) {
                    var own = sw.stateOwners[oi];
                    var ownColor = ((own.owner === "worker") ? "var(--emerald)" : ((own.owner === "host_edge") ? "var(--amber)" : "var(--cyan)"));
                    sigHtml.push((((((((((((("<div style=\"font-size:9px;padding:3px 5px;background:var(--deep);border:1px solid var(--border);border-radius:5px;\">" + "<span style=\"color:") + ownColor) + ";font-weight:700;\">[") + escUiHtml(String(own.owner).toUpperCase())) + "]<\/span> ") + "<strong style=\"color:var(--strong);\">") + escUiHtml(own.key)) + "<\/strong> \u2192 ") + "<span style=\"color:var(--muted);\">") + escUiHtml(own.syncSeam)) + "<\/span>") + "<\/div>"));
                  }
                }
                if ((sw.patchPorts && (sw.patchPorts.length > 0))) {
                  var pBadges = [];
                  for (var pi = 0; pi < sw.patchPorts.length; pi++) {
                    var ppObj = sw.patchPorts[pi];
                    var ppPr = (prSnap && prSnap.byPort[ppObj.port]);
                    var ppCls = (ppPr ? (ppPr.ok ? "b-em" : "b-rose") : "b-cyan");
                    pBadges.push(((((((("<button type=\"button\" class=\"badge mono " + ppCls) + "\" data-dbg-act=\"select-seam-node\" data-dbg-port=\"") + escUiHtml(ppObj.port)) + "\" style=\"font-size:9px;padding:2px 6px;cursor:pointer;\">") + escUiHtml(ppObj.prefix)) + (ppPr ? (ppPr.ok ? " [OK]" : " [ERR]") : "")) + "<\/button>"));
                  }
                  sigHtml.push(((((("<div style=\"font-size:9px;color:var(--cyan);font-weight:700;margin-top:4px;\">CHIRAL16 PATCH WIRES (" + String(sw.patchPorts.length)) + ")<\/div>") + "<div style=\"display:flex;gap:4px;flex-wrap:wrap;\">") + pBadges.join("")) + "<\/div>"));
                }
                sigHtml.push("<\/div>");
                wHtml.push(sigHtml.join(""));
              }
              for (var n = 0; n < snap.nodes.length; n++) {
                var nd = snap.nodes[n];
                if ((!nd.isReachableFromApp)) {
                  continue;
                }
                var cardCls = ("dqf-dbg-wire-card" + ((nd.statusRole === "ROOT_CAUSE") ? " is-root-fault" : ((nd.statusRole === "DOWNSTREAM") ? " is-downstream" : "")));
                var stBadge = ((nd.statusRole === "PASS") ? "<span class=\"badge b-em\" style=\"font-size:9px;padding:1px 6px;\">PASS \u2713<\/span>" : ((nd.statusRole === "ROOT_CAUSE") ? "<span class=\"badge b-rose\" style=\"font-size:9px;padding:1px 6px;\">ROOT CAUSE \u2717<\/span>" : (("<span class=\"badge b-amb\" style=\"font-size:9px;padding:1px 6px;\">\u2190 " + escUiHtml(nd.rootCause)) + "<\/span>")));
                var dirTag = (nd.isDirectAppPort ? "<span style=\"color:var(--cyan);font-size:9px;\">[App Port]<\/span> " : "<span style=\"color:var(--muted);font-size:9px;\">[Sub-Brick]<\/span> ");
                var reqLine = ((nd.requires.length > 0) ? ("requires \u2192 " + nd.requires.join(", ")) : "leaf brick on Base (_)");
                var isExp = (c.expandedWireId === nd.id);
                wHtml.push((((((((((((((((((((("<div class=\"" + cardCls) + "\">") + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;\">") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"toggle-wire-doc\" data-dbg-wid=\"") + escUiHtml(nd.id)) + "\" style=\"padding:2px 6px;font-size:10px;text-align:left;flex:1;\">") + dirTag) + "<strong>") + escUiHtml(nd.id)) + "<\/strong> <span style=\"color:var(--muted);\">(") + escUiHtml(nd.kind)) + ")<\/span>") + "<\/button>") + stBadge) + "<\/div>") + "<div style=\"font-size:9px;color:var(--muted);\">") + escUiHtml(reqLine)) + "<\/div>") + (isExp ? (((((((((((("<div style=\"margin-top:4px;padding-top:4px;border-top:1px solid var(--border);font-size:10px;color:var(--text);line-height:145%;\">" + "<div>") + escUiHtml(nd.doc.summary)) + "<\/div>") + "<div style=\"color:var(--cyan);\">IN : ") + escUiHtml(nd.doc.in)) + "<\/div>") + "<div style=\"color:var(--emerald);\">OUT: ") + escUiHtml(nd.doc.out)) + "<\/div>") + ((nd.ops.length > 0) ? (("<div style=\"color:var(--amber);\">OPS: " + escUiHtml(nd.ops.join(", "))) + "<\/div>") : "")) + ((nd.doc.guards && (nd.doc.guards.length > 0)) ? (("<div style=\"color:var(--violet);\">GUARDS: " + escUiHtml(nd.doc.guards.join(" \u2022 "))) + "<\/div>") : "")) + "<\/div>") : "")) + "<\/div>"));
              }
              uiDomSetHtml(bodyEl, wHtml.join(""));
              return;
            }
            var html = [];
            html.push((((((((((((((("<div class=\"dqf-dbg-box\">" + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;\">") + "<span style=\"font-weight:700;color:var(--amber);\">1. Overall Verdict &amp; Control Picker<\/span>") + "<div style=\"display:flex;gap:4px;\">") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"vote-up\" style=\"padding:3px 8px;font-size:10px;") + ((c.verdict === 1) ? "border-color:var(--emerald);color:var(--emerald);" : "")) + "\">+ Keep<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"vote-down\" style=\"padding:3px 8px;font-size:10px;") + ((c.verdict === (-1)) ? "border-color:var(--rose);color:var(--rose);" : "")) + "\">- Tweak<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"pick\" style=\"padding:3px 8px;font-size:10px;color:var(--cyan);\">[+] Tap Control<\/button>") + "<\/div>") + "<\/div>") + (c.selectedTargetInfo ? ((((((((((((("<div style=\"padding:6px;border-radius:7px;background:var(--deep);border:1px solid var(--cyan);display:flex;flex-direction:column;gap:5px;\">" + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;\">") + "<div style=\"font-size:10px;color:var(--cyan);min-width:0;overflow:hidden;text-overflow:ellipsis;\">Selected: <strong>") + escUiHtml(c.selectedTargetInfo.target)) + "<\/strong>") + (c.selectedTargetInfo.val ? ((" (val=\"" + escUiHtml(c.selectedTargetInfo.val)) + "\")") : "")) + "<\/div>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"flash-selected\" style=\"padding:1px 7px;font-size:9px;color:var(--amber);border-color:#fbbf2466;\">Flash<\/button>") + "<\/div>") + "<div style=\"display:flex;gap:5px;\">") + "<input type=\"text\" data-dbg-role=\"pin-note-inp\" class=\"mono\" placeholder=\"Describe edit or default change...\" style=\"font-size:11px;padding:4px 7px;flex:1;\" />") + "<button type=\"button\" class=\"btn-pri mono\" data-dbg-act=\"add-pin-note\" style=\"padding:4px 9px;font-size:10px;\">+ Add<\/button>") + "<\/div>") + "<\/div>") : "")) + "<\/div>"));
            var diffRowsHtml = "";
            if ((diffs.length === 0)) {
              diffRowsHtml = "<div style=\"font-size:10px;color:var(--muted);\">Adjust any dropdown, slider, or checkbox on the page \u2014 it appears here automatically so you can propose your dialed-in values as new defaults!<\/div>";
            } else {
              var dParts = [];
              for (var di = 0; di < diffs.length; di++) {
                var df = diffs[di];
                var pTag = (df.pin ? ((" [#" + escUiHtml(df.pin)) + "]") : "");
                var bVal = ((df.bootVal.length > 26) ? (df.bootVal.slice(0, 24) + "\u2026") : df.bootVal);
                var cVal = ((df.curVal.length > 26) ? (df.curVal.slice(0, 24) + "\u2026") : df.curVal);
                dParts.push((((((((((((((((((((((((("<div class=\"dqf-dbg-diff-row\" style=\"display:flex;align-items:center;gap:6px;\">" + "<label style=\"display:flex;align-items:center;gap:6px;flex:1;min-width:0;cursor:pointer;\">") + "<input type=\"checkbox\" data-dbg-diffkey=\"") + escUiHtml(df.key)) + "\"") + (df.proposeDefault ? " checked" : "")) + " />") + "<div style=\"flex:1;min-width:0;\">") + "<div style=\"color:var(--strong);font-weight:700;\">") + escUiHtml(df.key)) + pTag) + " <span style=\"color:var(--muted);font-weight:400;\">") + escUiHtml(df.label)) + "<\/span><\/div>") + "<div><span style=\"color:var(--muted);\">\"") + escUiHtml(bVal)) + "\"<\/span> \u2192 <span style=\"color:var(--emerald);font-weight:700;\">\"") + escUiHtml(cVal)) + "\"<\/span><\/div>") + "<\/div>") + "<\/label>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"flash-diff\" data-dbg-targetkey=\"") + escUiHtml(df.key)) + "\" style=\"padding:2px 6px;font-size:9px;color:var(--amber);border-color:#fbbf2466;\">Flash<\/button>") + "<\/div>"));
              }
              diffRowsHtml = dParts.join("");
            }
            html.push((((((((("<div class=\"dqf-dbg-box\" style=\"border-color:#fbbf2466;\">" + "<div style=\"display:flex;justify-content:space-between;align-items:center;gap:6px;\">") + "<span style=\"font-weight:700;color:var(--amber);\">2. Changed From Default (") + String(diffs.length)) + ")<\/span>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"resnap\" style=\"padding:2px 7px;font-size:9px;\">\u21ba Re-Snap Baseline<\/button>") + "<\/div>") + diffRowsHtml) + "<\/div>"));
            if ((c.pinnedNotes.length > 0)) {
              var pNoteRows = [];
              for (var pni = 0; pni < c.pinnedNotes.length; pni++) {
                var pn2 = c.pinnedNotes[pni];
                pNoteRows.push((((((((((((("<div style=\"display:flex;justify-content:space-between;align-items:center;gap:5px;padding:4px 6px;border-radius:6px;background:var(--panel2);font-size:10px;\">" + "<div style=\"min-width:0;flex:1;\"><strong style=\"color:var(--cyan);\">") + escUiHtml(pn2.target)) + ":<\/strong> ") + escUiHtml(pn2.note)) + "<\/div>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"flash-note\" data-dbg-idx=\"") + String(pni)) + "\" style=\"padding:1px 6px;font-size:9px;color:var(--amber);border-color:#fbbf2466;\">Flash<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"rm-note\" data-dbg-idx=\"") + String(pni)) + "\" style=\"padding:1px 6px;font-size:9px;color:var(--rose);\">\u00d7<\/button>") + "<\/div>"));
              }
              html.push(((((("<div class=\"dqf-dbg-box\" style=\"border-color:#22d3ee66;\">" + "<span style=\"font-weight:700;color:var(--cyan);\">3. Pinned Control Notes (") + String(c.pinnedNotes.length)) + ")<\/span>") + pNoteRows.join("")) + "<\/div>"));
            }
            html.push(((((("<div class=\"dqf-dbg-box\">" + "<span style=\"font-weight:700;color:var(--emerald);\">Overall Revision / Feature Request Notes<\/span>") + "<textarea data-dbg-role=\"summary-inp\" rows=\"3\" class=\"mono\" placeholder=\"Optional notes, bug observations, or layout tweaks...\" style=\"font-size:11px;padding:6px;\">") + escUiHtml(c.summaryNote)) + "<\/textarea>") + "<\/div>"));
            uiDomSetHtml(bodyEl, html.join(""));
          }
          function dbgCloseInspectorCtx(c) {
            /* @dqf:L4976 [= MESH] */
            dbgCancelPickModeCtx(c);
            c.isOpen = false;
            if (c.drawerEl) {
              c.drawerEl.classList.add("hidden");
            }
          }
          function dbgOpenInspectorCtx(c, optTab) {
            /* @dqf:L4983 [= MESH] */
            if ((c.baselineOrder.length === 0)) {
              dbgCaptureBaselineCtx(c);
            }
            if ((((optTab === "wiring") || (optTab === "tweaks")) || (optTab === "xray"))) {
              c.activeTab = optTab;
            }
            if ((c.activeTab === "wiring")) {
              c.lastWiringSnap = inspectWiringTopology(c.cfg.appId, undefined);
            }
            dbgEnsureDrawerDomCtx(c);
            if ((!c.drawerEl)) {
              return;
            }
            c.isOpen = true;
            c.drawerEl.classList.remove("hidden");
            dbgRenderDrawerBodyCtx(c);
          }
          function dbgToggleInspectorCtx(c) {
            /* @dqf:L4995 [= MESH] */
            if (c.isOpen) {
              dbgCloseInspectorCtx(c);
            } else {
              dbgOpenInspectorCtx(c, undefined);
            }
          }
          function onDbgDrawerClick(e) {
            /* @dqf:L5001 [= MESH] */
            var c = (this);
            var t = e.target;
            if (((!t) || (!t.closest))) {
              return;
            }
            var tabBtn = t.closest("button[data-dbg-tab]");
            if (tabBtn) {
              c.activeTab = (tabBtn.getAttribute("data-dbg-tab") || "tweaks");
              if ((c.activeTab === "wiring")) {
                c.lastWiringSnap = inspectWiringTopology(c.cfg.appId, undefined);
              }
              dbgRenderDrawerBodyCtx(c);
              return;
            }
            var actBtn = t.closest("button[data-dbg-act]");
            if ((!actBtn)) {
              return;
            }
            var act = actBtn.getAttribute("data-dbg-act");
            if ((act === "close")) {
              dbgCloseInspectorCtx(c);
            } else if ((act === "resnap")) {
              var cnt = dbgCaptureBaselineCtx(c);
              dbgRenderDrawerBodyCtx(c);
              dbgCopyViaHostCtx(c, "", (("Baseline re-snapped (" + String(cnt)) + " controls)"));
            } else if ((act === "pick")) {
              dbgStartPickModeCtx(c);
            } else if ((act === "vote-up")) {
              c.verdict = ((c.verdict === 1) ? 0 : 1);
              dbgRenderDrawerBodyCtx(c);
            } else if ((act === "vote-down")) {
              c.verdict = ((c.verdict === (-1)) ? 0 : (-1));
              dbgRenderDrawerBodyCtx(c);
            } else if ((act === "add-pin-note")) {
              var noteInp = c.drawerEl.querySelector("[data-dbg-role='pin-note-inp']");
              var noteTxt = (noteInp ? String((noteInp.value || "")).trim() : "");
              if ((c.selectedTargetInfo && noteTxt)) {
                c.pinnedNotes.push({ "target": c.selectedTargetInfo.target, "ctrlKey": (c.selectedTargetInfo.ctrlKey || ""), "el": (c.selectedTargetInfo.el || null), "val": c.selectedTargetInfo.val, "note": noteTxt });
                c.selectedTargetInfo = null;
                dbgRenderDrawerBodyCtx(c);
              }
            } else if ((act === "flash-selected")) {
              if (c.selectedTargetInfo) {
                var selEl = ((c.selectedTargetInfo.el && (c.selectedTargetInfo.el.isConnected !== false)) ? c.selectedTargetInfo.el : dbgResolveControlByKeyCtx(c, c.selectedTargetInfo.ctrlKey));
                if (selEl) {
                  flashControl(selEl, undefined);
                }
              }
            } else if ((act === "flash-diff")) {
              e.preventDefault();
              e.stopPropagation();
              var dKey = (actBtn.getAttribute("data-dbg-targetkey") || "");
              var dEl = dbgResolveControlByKeyCtx(c, dKey);
              if (dEl) {
                flashControl(dEl, undefined);
              }
            } else if ((act === "flash-note")) {
              var fIdx = parseInt(actBtn.getAttribute("data-dbg-idx"), 10);
              if ((((!Number.isNaN(fIdx)) && (fIdx >= 0)) && (fIdx < c.pinnedNotes.length))) {
                var pnItem = c.pinnedNotes[fIdx];
                var nEl = ((pnItem.el && (pnItem.el.isConnected !== false)) ? pnItem.el : dbgResolveControlByKeyCtx(c, pnItem.ctrlKey));
                if (nEl) {
                  flashControl(nEl, undefined);
                }
              }
            } else if ((act === "rm-note")) {
              var rIdx = parseInt(actBtn.getAttribute("data-dbg-idx"), 10);
              if ((((!Number.isNaN(rIdx)) && (rIdx >= 0)) && (rIdx < c.pinnedNotes.length))) {
                c.pinnedNotes.splice(rIdx, 1);
                dbgRenderDrawerBodyCtx(c);
              }
            } else if ((act === "reverify-wiring")) {
              c.lastWiringSnap = inspectWiringTopology(c.cfg.appId, undefined);
              dbgRenderDrawerBodyCtx(c);
              dbgCopyViaHostCtx(c, "", (((((("Verified " + String(c.lastWiringSnap.passCount)) + "/") + String(c.lastWiringSnap.brickCount)) + " bricks (") + String(c.lastWiringSnap.elapsedMs)) + " ms)"));
            } else if ((act === "probe-seams")) {
              c.lastSeamProbe = probeAllSeams(c.cfg.appId);
              dbgRenderDrawerBodyCtx(c);
              dbgCopyViaHostCtx(c, "", (((((("Seam Probe: " + String(c.lastSeamProbe.passCount)) + "/") + String(c.lastSeamProbe.totalSeams)) + " PASS (") + String(c.lastSeamProbe.elapsedMs)) + " ms)"));
            } else if ((act === "select-seam-node")) {
              var spId = (actBtn.getAttribute("data-dbg-port") || "");
              c.selectedSeamPort = ((c.selectedSeamPort === spId) ? "" : spId);
              c.expandedWireId = spId;
              dbgRenderDrawerBodyCtx(c);
            } else if ((act === "toggle-wire-doc")) {
              var wid = (actBtn.getAttribute("data-dbg-wid") || "");
              c.expandedWireId = ((c.expandedWireId === wid) ? "" : wid);
              dbgRenderDrawerBodyCtx(c);
            } else if ((act === "copy-wiring")) {
              var snapW = inspectWiringTopology(c.cfg.appId, undefined);
              c.lastWiringSnap = snapW;
              dbgCopyViaHostCtx(c, (((snapW.asciiSchematic + "\n\n```mermaid\n") + snapW.mermaidFlowchart) + "\n```"), "Copied Wiring Schematic + Mermaid!");
            } else if ((act === "copy-packet")) {
              var pkt = dbgBuildRevisionPacketCtx(c);
              dbgCopyViaHostCtx(c, pkt, "Copied Sealed Revision Packet \u2713");
            } else if ((act === "xray-toggle")) {
              var curXr = uiBusGetSeamTrace("");
              var nextOn = (!curXr.active);
              uiBusEnableSeamTrace(nextOn, false);
              dbgRenderDrawerBodyCtx(c);
              dbgCopyViaHostCtx(c, "", (nextOn ? "Live Seam Trace ENABLED" : "Live Seam Trace PAUSED"));
            } else if ((act === "xray-reset")) {
              uiBusResetSeamTrace();
              dbgRenderDrawerBodyCtx(c);
              dbgCopyViaHostCtx(c, "", "Seam Trace Counters Reset");
            } else if ((act === "xray-copy")) {
              var actAppX = uiBusActiveApp();
              var scId = (c.cfg.appId || ((actAppX && actAppX.id) ? actAppX.id : ""));
              var xrSnap = uiBusGetSeamTrace(scId);
              dbgCopyViaHostCtx(c, dbgBuildXrayPacketCtx(c, xrSnap), "Copied SISO Cheat X-Ray \u2713");
            }
          }
          function onDbgDrawerChange(e) {
            /* @dqf:L5112 [= MESH] */
            var c = (this);
            var t = e.target;
            if ((!t)) {
              return;
            }
            var diffKey = (t.getAttribute ? t.getAttribute("data-dbg-diffkey") : "");
            if (diffKey) {
              if (t.checked) {
                (delete (c.excludedDiffKeys)[diffKey]);
              } else {
                c.excludedDiffKeys[diffKey] = 1;
              }
              dbgUpdateHeaderSealCtx(c);
            }
          }
          function onDbgDrawerInput(e) {
            /* @dqf:L5125 [= MESH] */
            var c = (this);
            var t = e.target;
            if (((t && t.getAttribute) && (t.getAttribute("data-dbg-role") === "summary-inp"))) {
              c.summaryNote = (t.value || "");
              dbgUpdateHeaderSealCtx(c);
            }
          }
          function dbgEnsureDrawerDomCtx(c) {
            /* @dqf:L5135 [= MESH] */
            if ((c.drawerEl || (!uiHasDocumentBody()))) {
              return;
            }
            c.drawerEl = uiDocCreateEl("aside");
            c.drawerEl.className = "dqf-dbg-drawer mono hidden";
            c.drawerEl.setAttribute("role", "dialog");
            c.drawerEl.setAttribute("aria-label", "DQF Debug, Default-Diff & Cartridge Wiring Inspector");
            uiDomSetHtml(c.drawerEl, (((((((((((((((((((((("<div class=\"dqf-dbg-hdr\">" + "<div>") + "<div style=\"font-size:12px;font-weight:700;color:var(--cyan);\">[*] Debug, Tweaks &amp; SISO Wiring<\/div>") + "<div data-dbg-role=\"subtitle\" style=\"font-size:10px;color:var(--muted);\">Alt+F \u2022 Live Datum Diff &amp; Seam DAG<\/div>") + "<\/div>") + "<div style=\"display:flex;gap:5px;align-items:center;\">") + "<span data-dbg-role=\"seal\" class=\"badge b-vio\">FBK100000000<\/span>") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"close\" style=\"padding:3px 8px;font-size:10px;\">Esc<\/button>") + "<\/div>") + "<\/div>") + "<div class=\"dqf-dbg-tabs\">") + "<button type=\"button\" class=\"dqf-dbg-tab active\" data-dbg-tab=\"tweaks\">1. Tweaks &amp; Defaults<\/button>") + "<button type=\"button\" class=\"dqf-dbg-tab\" data-dbg-tab=\"wiring\">2. Cartridge Wiring<\/button>") + "<button type=\"button\" class=\"dqf-dbg-tab\" data-dbg-tab=\"xray\">3. Cheat X-Ray<\/button>") + "<\/div>") + "<div class=\"dqf-dbg-body\" data-dbg-role=\"body\"><\/div>") + "<div class=\"dqf-dbg-ftr\">") + "<span data-dbg-role=\"status\" style=\"font-size:10px;color:var(--emerald);\">Ready<\/span>") + "<div style=\"display:flex;gap:5px;\">") + "<button type=\"button\" class=\"btn-sec mono\" data-dbg-act=\"copy-wiring\" style=\"padding:4px 8px;font-size:10px;color:var(--cyan);\">Copy Wiring<\/button>") + "<button type=\"button\" class=\"btn-pri mono\" data-dbg-act=\"copy-packet\" style=\"padding:4px 10px;font-size:10px;\">Copy Revision Packet<\/button>") + "<\/div>") + "<\/div>"));
            c.drawerEl.addEventListener("click", onDbgDrawerClick.bind(c));
            c.drawerEl.addEventListener("change", onDbgDrawerChange.bind(c));
            c.drawerEl.addEventListener("input", onDbgDrawerInput.bind(c));
            uiDocAppendBody(c.drawerEl);
          }
          function onDbgOpenBtnClick(frameIn) {
            /* @dqf:L5173 [= MESH] */
            var c = (this);
            if ((c.popWrap && c.popWrap.classList)) {
              c.popWrap.classList.add("hidden");
            }
            dbgToggleInspectorCtx(c);
          }
          function onDbgDocChange(e) {
            /* @dqf:L5180 [= MESH] */
            var c = (this);
            if (((!c.isOpen) || (c.activeTab !== "tweaks"))) {
              return;
            }
            if (((e && e.target) && dbgIsIgnoredInternalControl(e.target))) {
              return;
            }
            dbgRenderDrawerBodyCtx(c);
          }
          function onDbgDocPointerMove(e) {
            /* @dqf:L5188 [= MESH] */
            var c = (this);
            if ((!c.pickArmed)) {
              return;
            }
            var t = e.target;
            if (((t && t.closest) && t.closest(".dqf-dbg-pick-banner"))) {
              dbgHidePickHoverBoxCtx(c);
              return;
            }
            var focusEl = ((t && t.closest) ? t.closest("button, select, input, textarea, [data-pin]") : null);
            dbgUpdatePickHoverBoxCtx(c, focusEl);
          }
          function onDbgDocPickCapture(e) {
            /* @dqf:L5201 [= MESH] */
            var c = (this);
            if ((!c.pickArmed)) {
              return;
            }
            var t = e.target;
            if (((t && t.closest) && t.closest(".dqf-dbg-pick-banner"))) {
              return;
            }
            e.preventDefault();
            e.stopPropagation();
            ensureAutoPins(undefined);
            var focusEl = (((t && t.closest) && t.closest("button, select, input, textarea, [data-pin], [id]")) || t);
            var key = (focusEl ? (dbgDescribeControlKey(focusEl) || String(focusEl.tagName).toLowerCase()) : "page");
            var pin = (((focusEl && focusEl.getAttribute) && focusEl.getAttribute("data-pin")) ? ((" [#" + padPin2(focusEl.getAttribute("data-pin"))) + "]") : "");
            var lbl = dbgDescribeControlLabel(focusEl);
            var tagUp = ((focusEl && focusEl.tagName) ? String(focusEl.tagName).toUpperCase() : "");
            var val = ((((tagUp === "SELECT") || (tagUp === "INPUT")) || (tagUp === "TEXTAREA")) ? dbgReadControlValue(focusEl) : "");
            c.selectedTargetInfo = { "target": ((key + pin) + (lbl ? ((" (" + lbl) + ")") : "")), "ctrlKey": ((focusEl && (focusEl.id || (focusEl.getAttribute && focusEl.getAttribute("data-pin")))) ? dbgDescribeControlKey(focusEl) : ""), "el": (focusEl || null), "val": val.slice(0, 48) };
            dbgCancelPickModeCtx(c);
            if (focusEl) {
              flashControl(focusEl, { "scroll": false });
            }
            c.isOpen = true;
            c.activeTab = "tweaks";
            if (c.drawerEl) {
              c.drawerEl.classList.remove("hidden");
              dbgRenderDrawerBodyCtx(c);
              var inp = c.drawerEl.querySelector("[data-dbg-role='pin-note-inp']");
              if ((inp && inp.focus)) {
                inp.focus();
              }
            }
          }
          function onDbgWinKey(e) {
            /* @dqf:L5234 [= MESH] */
            var c = (this);
            if (((((((c.cfg.enableShortcuts !== false) && c.shortcutKey) && e.altKey) && (!e.ctrlKey)) && (!e.metaKey)) && (String((e.key || "")).toLowerCase() === c.shortcutKey))) {
              e.preventDefault();
              dbgToggleInspectorCtx(c);
              return;
            }
            if ((e.key === "Escape")) {
              if (c.pickArmed) {
                e.preventDefault();
                dbgCancelPickModeCtx(c);
                if ((c.isOpen && c.drawerEl)) {
                  c.drawerEl.classList.remove("hidden");
                }
              } else if (c.isOpen) {
                dbgCloseInspectorCtx(c);
              }
            }
          }
          function onDbgDeferredBaseline(frameIn) {
            /* @dqf:L5253 [= MESH] */
            var c = (this);
            if (((!c.isOpen) && (c.baselineOrder.length === 0))) {
              dbgCaptureBaselineCtx(c);
            }
          }
          function dbgMethodOpen(optTab) {
            /* @dqf:L5259 [= MESH] */
            dbgOpenInspectorCtx((this)._ctx, optTab);
          }
          function dbgMethodClose(frameIn) {
            /* @dqf:L5262 [= MESH] */
            dbgCloseInspectorCtx((this)._ctx);
          }
          function dbgMethodToggle(frameIn) {
            /* @dqf:L5265 [= MESH] */
            dbgToggleInspectorCtx((this)._ctx);
          }
          function dbgMethodCapture(frameIn) {
            /* @dqf:L5268 [= MESH] */
            return dbgCaptureBaselineCtx((this)._ctx);
          }
          function dbgMethodGetDiffs(frameIn) {
            /* @dqf:L5271 [= MESH] */
            return dbgGetDiffsCtx((this)._ctx);
          }
          function dbgMethodBuildPacket(frameIn) {
            /* @dqf:L5274 [= MESH] */
            return dbgBuildRevisionPacketCtx((this)._ctx);
          }
          function dbgMethodInspectWiring(frameIn) {
            /* @dqf:L5277 [= MESH] */
            return inspectWiringTopology((this)._ctx.cfg.appId, undefined);
          }
          function dbgMethodUnbind(frameIn) {
            /* @dqf:L5280 [= MESH] */
            var c = (this)._ctx;
            dbgCancelPickModeCtx(c);
            if ((c.cfg.buttonEl && c.cfg.buttonEl.removeEventListener)) {
              c.cfg.buttonEl.removeEventListener("click", c.onBtnClick);
            }
            if ((c.injectedBtn && c.injectedBtn.parentNode)) {
              c.injectedBtn.parentNode.removeChild(c.injectedBtn);
            }
            uiDocRemoveListener("change", c.onDocChange, false);
            uiDocRemoveListener("pointermove", c.onDocPointerMove, true);
            uiDocRemoveListener("click", c.onDocPickCapture, true);
            uiWinRemoveListener("keydown", c.onWinKey, undefined);
            if ((c.drawerEl && c.drawerEl.parentNode)) {
              c.drawerEl.parentNode.removeChild(c.drawerEl);
            }
            if ((c.pickBannerEl && c.pickBannerEl.parentNode)) {
              c.pickBannerEl.parentNode.removeChild(c.pickBannerEl);
            }
            if ((c.hoverBoxEl && c.hoverBoxEl.parentNode)) {
              c.hoverBoxEl.parentNode.removeChild(c.hoverBoxEl);
            }
            var flBox = uiDocQuery("div.dqf-dbg-flash-box");
            if ((flBox && flBox.parentNode)) {
              flBox.parentNode.removeChild(flBox);
            }
            var flStyle = uiDocQuery("style[data-dqf-flash-style='1']");
            if ((flStyle && flStyle.parentNode)) {
              flStyle.parentNode.removeChild(flStyle);
            }
          }
          function initDebugInspector(opts) {
            /* @dqf:L5303 [= MESH] */
            assertKnownKeys("initDebugInspector", opts, KEYS_INIT_DEBUG);
            var cfg = (opts || {});
            if ((!uiHasDocumentBody())) {
              var hWrap = { "_appId": cfg.appId };
              return { "_appId": cfg.appId, "open": dbgHeadlessNoop, "close": dbgHeadlessNoop, "toggle": dbgHeadlessNoop, "captureBaseline": dbgHeadlessZero, "getDiffs": dbgHeadlessEmptyArr, "buildRevisionPacket": dbgHeadlessPacket.bind(hWrap), "inspectWiring": dbgHeadlessWiring.bind(hWrap), "unbind": dbgHeadlessNoop };
            }
            var popWrap = uiDocQuery("div.cmd-popover");
            var popGrid = ((popWrap && popWrap.querySelector) ? popWrap.querySelector(".cmd-popover-grid") : null);
            var ctx = { "cfg": cfg, "shortcutKey": ((cfg.shortcutKey !== undefined) ? String((cfg.shortcutKey || "")).toLowerCase() : "f"), "baselineMap": Object.create(null), "baselineOrder": [], "excludedDiffKeys": Object.create(null), "pinnedNotes": [], "verdict": 0, "summaryNote": "", "activeTab": "tweaks", "expandedWireId": "", "isOpen": false, "pickArmed": false, "selectedTargetInfo": null, "drawerEl": null, "pickBannerEl": null, "hoverBoxEl": null, "lastWiringSnap": null, "lastSeamProbe": null, "selectedSeamPort": "", "popWrap": popWrap, "injectedBtn": null, "onBtnClick": null, "onDocChange": null, "onDocPointerMove": null, "onDocPickCapture": null, "onWinKey": null };
            ctx.onBtnClick = onDbgOpenBtnClick.bind(ctx);
            ctx.onDocChange = onDbgDocChange.bind(ctx);
            ctx.onDocPointerMove = onDbgDocPointerMove.bind(ctx);
            ctx.onDocPickCapture = onDbgDocPickCapture.bind(ctx);
            ctx.onWinKey = onDbgWinKey.bind(ctx);
            if ((cfg.buttonEl && cfg.buttonEl.addEventListener)) {
              cfg.buttonEl.addEventListener("click", ctx.onBtnClick);
            } else if ((popGrid && (!popGrid.querySelector("[data-dbg-open-btn='1']")))) {
              var btn = uiDocCreateEl("button");
              btn.type = "button";
              btn.id = "btnAutoDebugInspector";
              btn.setAttribute("data-dbg-open-btn", "1");
              btn.className = "btn-sec";
              btn.setAttribute("data-key", "Alt+F");
              btn.setAttribute("data-cmd", "Open Debug, Default-Diff & Cartridge Wiring Inspector");
              btn.style.color = "var(--amber)";
              btn.textContent = "[*] Debug [Alt+F]";
              btn.addEventListener("click", ctx.onBtnClick);
              popGrid.appendChild(btn);
              ctx.injectedBtn = btn;
            }
            uiDocAddListener("change", ctx.onDocChange, false);
            uiDocAddListener("pointermove", ctx.onDocPointerMove, true);
            uiDocAddListener("click", ctx.onDocPickCapture, true);
            uiWinAddListener("keydown", ctx.onWinKey, undefined);
            uiSetTimeout(onDbgDeferredBaseline.bind(ctx), 0);
            if ((uiDebugUrlRequested() || cfg.initialOpen)) {
              dbgOpenInspectorCtx(ctx, "tweaks");
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "open": dbgMethodOpen.bind(wrap), "close": dbgMethodClose.bind(wrap), "toggle": dbgMethodToggle.bind(wrap), "captureBaseline": dbgMethodCapture.bind(wrap), "getDiffs": dbgMethodGetDiffs.bind(wrap), "buildRevisionPacket": dbgMethodBuildPacket.bind(wrap), "inspectWiring": dbgMethodInspectWiring.bind(wrap), "unbind": dbgMethodUnbind.bind(wrap) };
          }
          function scopeNoopCleanup(frameIn) {
            /* @dqf:L5396 [= MESH] */
            return;
          }
          function scopeHeadlessEnd(frameIn) {
            /* @dqf:L5399 [= MESH] */
            return scopeNoopCleanup;
          }
          function scopeWrapWinAdd(type, fn, opts) {
            /* @dqf:L5402 [= MESH] */
            var sc = activeMountScope;
            if (((sc && (!sc.ended)) && sc.orig)) {
              sc.winListeners.push([type, fn, opts]);
              return uiMountScopeCallOrig(sc.orig, 0, type, fn, opts);
            }
            return uiWinAddListener(type, fn, opts);
          }
          function scopeWrapDocAdd(type, fn, opts) {
            /* @dqf:L5412 [= MESH] */
            var sc = activeMountScope;
            if (((sc && (!sc.ended)) && sc.orig)) {
              sc.docListeners.push([type, fn, opts]);
              return uiMountScopeCallOrig(sc.orig, 1, type, fn, opts);
            }
            return uiDocAddListener(type, fn, opts);
          }
          function scopeWrapBodyAppend(node) {
            /* @dqf:L5422 [= MESH] */
            var sc = activeMountScope;
            if (((sc && (!sc.ended)) && sc.orig)) {
              sc.appendedNodes.push(node);
              return uiMountScopeCallOrig(sc.orig, 2, node, null, null);
            }
            uiDocAppendBody(node);
            return node;
          }
          function scopeWrapHeadAppend(node) {
            /* @dqf:L5433 [= MESH] */
            var sc = activeMountScope;
            if (((sc && (!sc.ended)) && sc.orig)) {
              sc.appendedNodes.push(node);
              return uiMountScopeCallOrig(sc.orig, 3, node, null, null);
            }
            uiDocAppendHead(node);
            return node;
          }
          function scopeRestoreCtx(sc) {
            /* @dqf:L5444 [= MESH] */
            if (((!sc) || sc.ended)) {
              return;
            }
            sc.ended = true;
            uiMountScopeRestore(sc.orig);
            if ((activeMountScope === sc)) {
              activeMountScope = sc.prevScope;
            }
          }
          function scopeCleanupBound(frameIn) {
            /* @dqf:L5452 [= MESH] */
            var sc = (this);
            for (var i = 0; i < sc.winListeners.length; i++) {
              var wl = sc.winListeners[i];
              uiWinRemoveListener(wl[0], wl[1], wl[2]);
            }
            for (var j = 0; j < sc.docListeners.length; j++) {
              var dl = sc.docListeners[j];
              uiDocRemoveListener(dl[0], dl[1], dl[2]);
            }
            for (var k = 0; k < sc.appendedNodes.length; k++) {
              var nd = sc.appendedNodes[k];
              if ((nd && nd.parentNode)) {
                nd.parentNode.removeChild(nd);
              }
            }
            sc.winListeners.length = 0;
            sc.docListeners.length = 0;
            sc.appendedNodes.length = 0;
          }
          function scopeMethodRestore(frameIn) {
            /* @dqf:L5472 [= MESH] */
            scopeRestoreCtx((this)._ctx);
          }
          function scopeMethodEnd(frameIn) {
            /* @dqf:L5475 [= MESH] */
            var sc = (this)._ctx;
            scopeRestoreCtx(sc);
            return scopeCleanupBound.bind(sc);
          }
          function beginMountScope(frameIn) {
            /* @dqf:L5482 [= MESH] */
            var orig = uiMountScopeInstall(scopeWrapWinAdd, scopeWrapDocAdd, scopeWrapBodyAppend, scopeWrapHeadAppend);
            if ((!orig)) {
              return { "restore": scopeNoopCleanup, "end": scopeHeadlessEnd };
            }
            var sc = { "orig": orig, "prevScope": activeMountScope, "ended": false, "winListeners": [], "docListeners": [], "appendedNodes": [] };
            activeMountScope = sc;
            var wrap = { "_ctx": sc };
            return { "_ctx": sc, "restore": scopeMethodRestore.bind(wrap), "end": scopeMethodEnd.bind(wrap) };
          }
          function resolveBrickSlotMeta(desc) {
            /* @dqf:L5503 [= MESH] */
            var ui = ((desc && desc.uiSpec) ? desc.uiSpec : {});
            var doc = ((desc && desc.doc) ? desc.doc : {});
            var pfx = String(((ui.patchPrefix || (doc.patch && doc.patch.prefix)) || "SISO"));
            var ttl = String((((ui.title || doc.title) || (desc && desc.id)) || "SISO Slot"));
            var rawCtrls = (Array.isArray(ui.controls) ? ui.controls : []);
            var normCtrls = [];
            for (var i = 0; i < rawCtrls.length; i++) {
              var ct = (rawCtrls[i] || {});
              var normOpts = [];
              if (Array.isArray(ct.options)) {
                for (var o = 0; o < ct.options.length; o++) {
                  var item = ct.options[o];
                  if (Array.isArray(item)) {
                    normOpts.push([cleanZero(Math.trunc((Number(item[0]) || 0))), String(((item[1] === undefined) ? item[0] : item[1]))]);
                  } else {
                    var sOpt = String(((item === undefined) ? o : item));
                    var colonIdx = sOpt.indexOf(":");
                    var parsedIdx = ((colonIdx > 0) ? parseInt(sOpt.slice(0, colonIdx).trim(), 10) : parseInt("", 10));
                    var optVal = ((!Number.isNaN(parsedIdx)) ? parsedIdx : (cleanZero(Math.trunc(((ct.min !== undefined) ? ct.min : 0))) + o));
                    normOpts.push([optVal, sOpt]);
                  }
                }
              }
              var kind = (ct.kind ? String(ct.kind) : ((normOpts.length > 0) ? "select" : "range"));
              normCtrls.push({ "key": String((ct.key || ("field_" + String(i)))), "label": String(((ct.label || ct.key) || ("Field " + String((i + 1))))), "kind": kind, "offset": ((ct.offset !== undefined) ? cleanZero(Math.trunc(ct.offset)) : i), "min": cleanZero(Math.trunc(((ct.min !== undefined) ? ct.min : 0))), "max": cleanZero(Math.trunc(((ct.max !== undefined) ? ct.max : ((normOpts.length > 0) ? (normOpts.length - 1) : 7)))), "def": cleanZero(Math.trunc(((ct.def !== undefined) ? ct.def : 0))), "options": normOpts });
            }
            return { "patchPrefix": pfx, "title": ttl, "controls": normCtrls };
          }
          function slotDefaultFieldsForBrick(bid) {
            /* @dqf:L5543 [= MESH] */
            var fields = Object.create(null);
            fields.__brickId = bid;
            var desc = uiBusDescribe(bid);
            var meta = resolveBrickSlotMeta(desc);
            for (var k = 0; k < meta.controls.length; k++) {
              var ct = meta.controls[k];
              fields[ct.key] = cleanZero(Math.trunc(((ct.def === undefined) ? 0 : ct.def)));
            }
            return fields;
          }
          function slotBuildDatumBound(frameIn) {
            /* @dqf:L5556 [= MESH] */
            var dc = (this);
            return { "origin": [0, 0], "rev": 0, "tab": dc.slotId, "view": "studio", "fields": slotDefaultFieldsForBrick(dc.initialBrick), "flags": Object.create(null) };
          }
          function slotGetFieldsCtx(c) {
            /* @dqf:L5569 [= MESH] */
            return (c.store ? c.store.getState().fields : c.fallbackFields);
          }
          function slotProjectActiveFields(bid, fieldsObj) {
            /* @dqf:L5574 [= MESH] */
            var cleanSpec = Object.create(null);
            var desc = uiBusDescribe(bid);
            var allowed = null;
            if ((((desc && desc.doc) && desc.doc.patch) && Array.isArray(desc.doc.patch.fields))) {
              allowed = Object.create(null);
              var pFields = desc.doc.patch.fields;
              for (var pf = 0; pf < pFields.length; pf++) {
                allowed[String(pFields[pf][0])] = 1;
              }
            }
            var meta = resolveBrickSlotMeta(desc);
            if ((meta.controls.length > 0)) {
              if ((!allowed)) {
                allowed = Object.create(null);
              }
              for (var mc = 0; mc < meta.controls.length; mc++) {
                allowed[String(meta.controls[mc].key)] = 1;
              }
            }
            var ks = Object.keys(fieldsObj);
            for (var i = 0; i < ks.length; i++) {
              var k = ks[i];
              if (((k === "__brickId") || (fieldsObj[k] === undefined))) {
                continue;
              }
              if ((allowed && (!allowed[k]))) {
                continue;
              }
              cleanSpec[k] = cleanZero(Math.trunc((Number(fieldsObj[k]) || 0)));
            }
            return cleanSpec;
          }
          function slotComputePatchHexCtx(c, fieldsObj) {
            /* @dqf:L5603 [= MESH] */
            var bid = String((fieldsObj.__brickId || c.initialBrick));
            if ((!bid)) {
              return "";
            }
            var bPort = uiBusBindPortOpt(("dqf.ui_slot." + c.slotId), bid);
            if ((!bPort)) {
              return "";
            }
            var spec = slotProjectActiveFields(bid, fieldsObj);
            if ((bPort.ops && ((typeof (bPort.ops.packPatchHex)) === "function"))) {
              var code = (((typeof (bPort.encode)) === "function") ? bPort.encode(spec) : spec);
              return String(bPort.ops.packPatchHex(code));
            }
            if ((bPort.ops && ((typeof (bPort.ops.packStyleHex)) === "function"))) {
              return String(bPort.ops.packStyleHex(spec));
            }
            if (((typeof (bPort.encode)) === "function")) {
              return String(bPort.encode(spec));
            }
            return "";
          }
          function slotRenderDomCtx(c) {
            /* @dqf:L5623 [= MESH] */
            if (((!c.box) || (!uiHasDocument()))) {
              return;
            }
            c.box.setAttribute("data-dqf-bound", "1");
            var f = slotGetFieldsCtx(c);
            var activeBid = String((f.__brickId || c.initialBrick));
            var desc = uiBusDescribe(activeBid);
            var meta = resolveBrickSlotMeta(desc);
            var patchHex = slotComputePatchHexCtx(c, f);
            var histDepth = (c.store ? c.store.historyDepth() : c.fallbackHistory.length);
            var hasSpring = Boolean((c.cfg.springDocs && ((typeof (c.cfg.springDocs.refreshGrips)) === "function")));
            var optHtml = [];
            for (var i = 0; i < c.candidates.length; i++) {
              var cb = c.candidates[i];
              var cMeta = resolveBrickSlotMeta(cb);
              var selAttr = ((cb.id === activeBid) ? " selected" : "");
              optHtml.push((((((((("<option value=\"" + cb.id) + "\"") + selAttr) + ">") + cMeta.patchPrefix) + " - ") + cMeta.title) + "<\/option>"));
            }
            var ctrlHtml = [];
            var ctrls = meta.controls;
            for (var ci = 0; ci < ctrls.length; ci++) {
              var ct = ctrls[ci];
              var pinNum = ((c.basePin + 1) + clampIntV3(cleanZero(Math.trunc(((ct.offset !== undefined) ? ct.offset : ci))), 0, 6));
              var curVal = cleanZero(Math.trunc((Number(((f[ct.key] !== undefined) ? f[ct.key] : ct.def)) || 0)));
              var cId = ((("dqfSlot_" + c.slotId) + "_") + ct.key);
              if ((((ct.kind === "select") && Array.isArray(ct.options)) && (ct.options.length > 0))) {
                var sOpts = [];
                for (var o = 0; o < ct.options.length; o++) {
                  var ov = cleanZero(Math.trunc(ct.options[o][0]));
                  var ol = String((ct.options[o][1] || ov));
                  sOpts.push((((((("<option value=\"" + String(ov)) + "\"") + ((ov === curVal) ? " selected" : "")) + ">") + ol) + "<\/option>"));
                }
                ctrlHtml.push(((((((((((((((((((("<div>" + "<label class=\"lbl\" for=\"") + cId) + "\">") + ct.label) + "<\/label>") + "<select id=\"") + cId) + "\" class=\"mono\" data-slot-key=\"") + ct.key) + "\" data-pin=\"") + String(pinNum)) + "\" data-cmd=\"") + meta.patchPrefix) + ": ") + ct.label) + "\">") + sOpts.join("")) + "<\/select>") + "<\/div>"));
              } else {
                var minV = cleanZero(Math.trunc(((ct.min !== undefined) ? ct.min : 0)));
                var maxV = cleanZero(Math.trunc(((ct.max !== undefined) ? ct.max : 7)));
                ctrlHtml.push(((((((((((((((((((((((((("<div>" + "<label class=\"lbl\" for=\"") + cId) + "\">") + ct.label) + ": <span class=\"mono\" style=\"color:var(--cyan,#22d3ee);\">") + String(curVal)) + "<\/span><\/label>") + "<input type=\"range\" id=\"") + cId) + "\" data-slot-key=\"") + ct.key) + "\" data-pin=\"") + String(pinNum)) + "\" data-cmd=\"") + meta.patchPrefix) + ": ") + ct.label) + "\" min=\"") + String(minV)) + "\" max=\"") + String(maxV)) + "\" step=\"1\" value=\"") + String(curVal)) + "\" />") + "<\/div>"));
              }
            }
            var swId = ("dqfSlotSwitch_" + c.slotId);
            var docAttr = (hasSpring ? ((" data-doc=\"" + activeBid) + "\"") : "");
            var hdrBlock = (c.hideSlotHeader ? "" : ((((((((("<div style=\"display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;\">" + "<span class=\"mono\" style=\"font-size:10px;font-weight:700;color:var(--emerald,#34d399);\"") + docAttr) + ">") + meta.title) + "<\/span>") + "<span class=\"badge mono b-amb\" data-slot-role=\"patch\">") + (patchHex || "READY")) + "<\/span>") + "<\/div>"));
            var swBlock = (c.hideSwitcher ? "" : (((((((((((((((((((("<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;\">" + "<select id=\"") + swId) + "\" class=\"mono\" style=\"flex:1;min-width:170px;\" data-slot-role=\"switcher\" data-pin=\"") + String(c.basePin)) + "\" data-cmd=\"Swap Cartridge in ") + c.slotId) + "\" aria-label=\"Swap Cartridge in ") + c.slotId) + "\">") + optHtml.join("")) + "<\/select>") + "<button type=\"button\" class=\"btn-sec mono\" data-slot-act=\"undo\" data-dqf-bound=\"1\" data-pin=\"") + String((c.basePin + 8))) + "\" data-cmd=\"Undo Slot Change via ui.lens stepRev\" style=\"padding:5px 8px;font-size:11px;\">Undo (") + String(histDepth)) + ")<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-slot-act=\"share\" data-dqf-bound=\"1\" data-pin=\"") + String((c.basePin + 9))) + "\" data-cmd=\"Seal &amp; Share Slot Rig to #dqf= URL Hash\" style=\"padding:5px 8px;font-size:11px;color:var(--cyan,#22d3ee);\">Share #dqf<\/button>") + "<\/div>"));
            var gridCls = ((ctrls.length >= 6) ? "row-3" : "row-2");
            uiDomSetHtml(c.box, ((((((hdrBlock + swBlock) + "<div class=\"") + gridCls) + "\">") + ctrlHtml.join("")) + "<\/div>"));
            if (hasSpring) {
              c.cfg.springDocs.refreshGrips(c.box);
            }
            if ((c.cfg.pinCtrl && ((typeof (c.cfg.pinCtrl.refresh)) === "function"))) {
              c.cfg.pinCtrl.refresh();
            }
          }
          function slotDispatchBatchCtx(c, nextFields, silent) {
            /* @dqf:L5693 [= MESH] */
            if (c.store) {
              c.store.dispatch({ "type": "BATCH", "fields": nextFields });
            } else {
              var prevCopy = Object.create(null);
              var pk = Object.keys(c.fallbackFields);
              for (var i = 0; i < pk.length; i++) {
                prevCopy[pk[i]] = c.fallbackFields[pk[i]];
              }
              c.fallbackHistory.push(prevCopy);
              c.fallbackFuture.length = 0;
              var nk = Object.keys(nextFields);
              for (var j = 0; j < nk.length; j++) {
                c.fallbackFields[nk[j]] = nextFields[nk[j]];
              }
            }
            slotRenderDomCtx(c);
            var chgFn = c.cfg.onChange;
            if (((!silent) && ((typeof (chgFn)) === "function"))) {
              var fNow = slotGetFieldsCtx(c);
              var bNow = String((fNow.__brickId || c.initialBrick));
              chgFn({ "slotId": c.slotId, "brickId": bNow, "patchHex": slotComputePatchHexCtx(c, fNow), "fields": slotProjectActiveFields(bNow, fNow) });
            }
          }
          function slotSetBrickCtx(c, nextBid, optInitialFields, silent) {
            /* @dqf:L5720 [= MESH] */
            var nextStr = String((nextBid || ""));
            var ok = false;
            for (var i = 0; i < c.candidates.length; i++) {
              if ((c.candidates[i].id === nextStr)) {
                ok = true;
                break;
              }
            }
            if ((!ok)) {
              return slotGetFieldsCtx(c).__brickId;
            }
            var baseF = slotDefaultFieldsForBrick(nextStr);
            if ((optInitialFields && ((typeof (optInitialFields)) === "object"))) {
              var ik = Object.keys(optInitialFields);
              for (var k = 0; k < ik.length; k++) {
                if (((ik[k] !== "__brickId") && (baseF[ik[k]] !== undefined))) {
                  baseF[ik[k]] = cleanZero(Math.trunc((Number(optInitialFields[ik[k]]) || 0)));
                }
              }
            }
            slotDispatchBatchCtx(c, baseF, Boolean(silent));
            return nextStr;
          }
          function slotSetFieldCtx(c, key, val, silent) {
            /* @dqf:L5741 [= MESH] */
            var patch = Object.create(null);
            patch[String(key)] = cleanZero(Math.trunc((Number(val) || 0)));
            slotDispatchBatchCtx(c, patch, Boolean(silent));
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function slotSetFieldsCtx(c, fieldsMap, silent) {
            /* @dqf:L5749 [= MESH] */
            if (((!fieldsMap) || ((typeof (fieldsMap)) !== "object"))) {
              return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
            }
            var curF = slotGetFieldsCtx(c);
            var patch = Object.create(null);
            var ks = Object.keys(fieldsMap);
            for (var i = 0; i < ks.length; i++) {
              var k = ks[i];
              if (((k !== "__brickId") && (curF[k] !== undefined))) {
                patch[k] = cleanZero(Math.trunc((Number(fieldsMap[k]) || 0)));
              }
            }
            slotDispatchBatchCtx(c, patch, Boolean(silent));
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function slotResetDatumCtx(c, silent) {
            /* @dqf:L5765 [= MESH] */
            var curBid = String((slotGetFieldsCtx(c).__brickId || c.initialBrick));
            slotDispatchBatchCtx(c, slotDefaultFieldsForBrick(curBid), Boolean(silent));
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function slotLoadPatchHexCtx(c, hexStr, silent) {
            /* @dqf:L5772 [= MESH] */
            var raw = String((hexStr || "")).trim().toUpperCase();
            if ((raw.length < 4)) {
              return false;
            }
            var matchedBid = "";
            for (var i = 0; i < c.candidates.length; i++) {
              var cMeta = resolveBrickSlotMeta(c.candidates[i]);
              var pfx = cMeta.patchPrefix.toUpperCase();
              if ((pfx && (raw.indexOf(pfx) === 0))) {
                matchedBid = c.candidates[i].id;
                break;
              }
            }
            if ((!matchedBid)) {
              return false;
            }
            var bPort = uiBusBindPortOpt(("dqf.ui_slot." + c.slotId), matchedBid);
            if ((((!bPort) || (!bPort.ops)) || ((typeof (bPort.ops.unpackAndHealPatchHex)) !== "function"))) {
              return false;
            }
            var healed = bPort.ops.unpackAndHealPatchHex(raw);
            var dec = (healed ? ((healed.decoded || healed.spec) || null) : null);
            if ((!dec)) {
              return false;
            }
            var nextF = slotDefaultFieldsForBrick(matchedBid);
            var dk = Object.keys(dec);
            for (var k = 0; k < dk.length; k++) {
              if ((nextF[dk[k]] !== undefined)) {
                nextF[dk[k]] = cleanZero(Math.trunc((Number(dec[dk[k]]) || 0)));
              }
            }
            slotDispatchBatchCtx(c, nextF, Boolean(silent));
            return true;
          }
          function slotUndoCtx(c) {
            /* @dqf:L5800 [= MESH] */
            if (c.store) {
              if ((!c.store.canUndo())) {
                return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
              }
              c.store.undo();
            } else if ((c.fallbackHistory.length > 0)) {
              var curCopy = Object.create(null);
              var ck = Object.keys(c.fallbackFields);
              for (var i = 0; i < ck.length; i++) {
                curCopy[ck[i]] = c.fallbackFields[ck[i]];
              }
              c.fallbackFuture.push(curCopy);
              c.fallbackFields = c.fallbackHistory.pop();
            }
            slotRenderDomCtx(c);
            var chgFn = c.cfg.onChange;
            if (((typeof (chgFn)) === "function")) {
              var fNow = slotGetFieldsCtx(c);
              var bNow = String((fNow.__brickId || c.initialBrick));
              chgFn({ "slotId": c.slotId, "brickId": bNow, "patchHex": slotComputePatchHexCtx(c, fNow), "fields": slotProjectActiveFields(bNow, fNow), "undone": true });
            }
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function slotRedoCtx(c) {
            /* @dqf:L5828 [= MESH] */
            if (c.store) {
              if ((!c.store.canRedo())) {
                return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
              }
              c.store.redo();
            } else if ((c.fallbackFuture.length > 0)) {
              var prevCopy = Object.create(null);
              var pk = Object.keys(c.fallbackFields);
              for (var i = 0; i < pk.length; i++) {
                prevCopy[pk[i]] = c.fallbackFields[pk[i]];
              }
              c.fallbackHistory.push(prevCopy);
              c.fallbackFields = c.fallbackFuture.pop();
            }
            slotRenderDomCtx(c);
            var chgFn = c.cfg.onChange;
            if (((typeof (chgFn)) === "function")) {
              var fNow = slotGetFieldsCtx(c);
              var bNow = String((fNow.__brickId || c.initialBrick));
              chgFn({ "slotId": c.slotId, "brickId": bNow, "patchHex": slotComputePatchHexCtx(c, fNow), "fields": slotProjectActiveFields(bNow, fNow), "redone": true });
            }
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function onSlotBoxChange(e) {
            /* @dqf:L5856 [= MESH] */
            var c = (this);
            var t = e.target;
            if (((!t) || (!t.getAttribute))) {
              return;
            }
            if ((t.getAttribute("data-slot-role") === "switcher")) {
              slotSetBrickCtx(c, t.value, null, false);
              return;
            }
            var sk = t.getAttribute("data-slot-key");
            if (sk) {
              var parsed = parseInt(t.value, 10);
              slotSetFieldCtx(c, sk, (Number.isNaN(parsed) ? 0 : parsed), false);
            }
          }
          function onSlotBoxClick(e) {
            /* @dqf:L5872 [= MESH] */
            var c = (this);
            var btn = ((e.target && e.target.closest) ? e.target.closest("button[data-slot-act]") : null);
            if ((!btn)) {
              return;
            }
            var act = btn.getAttribute("data-slot-act");
            if ((act === "undo")) {
              slotUndoCtx(c);
            } else if ((act === "redo")) {
              slotRedoCtx(c);
            } else if ((act === "share")) {
              var shFn = c.cfg.onShareHash;
              if (((typeof (shFn)) === "function")) {
                var fNow = slotGetFieldsCtx(c);
                shFn({ "slotId": c.slotId, "brickId": fNow.__brickId, "patchHex": slotComputePatchHexCtx(c, fNow) });
              }
            }
          }
          function slotMethodGetSlotId(frameIn) {
            /* @dqf:L5891 [= MESH] */
            return (this)._ctx.slotId;
          }
          function slotMethodGetBrickId(frameIn) {
            /* @dqf:L5894 [= MESH] */
            return String((slotGetFieldsCtx((this)._ctx).__brickId || ""));
          }
          function slotMethodGetPatchHex(frameIn) {
            /* @dqf:L5897 [= MESH] */
            var c = (this)._ctx;
            return slotComputePatchHexCtx(c, slotGetFieldsCtx(c));
          }
          function slotMethodGetState(frameIn) {
            /* @dqf:L5900 [= MESH] */
            return slotGetFieldsCtx((this)._ctx);
          }
          function slotMethodGetFields(frameIn) {
            /* @dqf:L5903 [= MESH] */
            var c = (this)._ctx;
            var f = slotGetFieldsCtx(c);
            return slotProjectActiveFields(String((f.__brickId || c.initialBrick)), f);
          }
          function slotMethodHistDepth(frameIn) {
            /* @dqf:L5910 [= MESH] */
            var c = (this)._ctx;
            return (c.store ? c.store.historyDepth() : c.fallbackHistory.length);
          }
          function slotMethodRedoDepth(frameIn) {
            /* @dqf:L5913 [= MESH] */
            var c = (this)._ctx;
            return (c.store ? c.store.redoDepth() : c.fallbackFuture.length);
          }
          function slotMethodCanUndo(frameIn) {
            /* @dqf:L5916 [= MESH] */
            var c = (this)._ctx;
            return (c.store ? c.store.canUndo() : (c.fallbackHistory.length > 0));
          }
          function slotMethodCanRedo(frameIn) {
            /* @dqf:L5919 [= MESH] */
            var c = (this)._ctx;
            return (c.store ? c.store.canRedo() : (c.fallbackFuture.length > 0));
          }
          function slotMethodSetBrick(nextBid, optInitialFields, silent) {
            /* @dqf:L5922 [= MESH] */
            return slotSetBrickCtx((this)._ctx, nextBid, optInitialFields, silent);
          }
          function slotMethodSetField(key, val, silent) {
            /* @dqf:L5925 [= MESH] */
            return slotSetFieldCtx((this)._ctx, key, val, silent);
          }
          function slotMethodSetFields(fieldsMap, silent) {
            /* @dqf:L5928 [= MESH] */
            return slotSetFieldsCtx((this)._ctx, fieldsMap, silent);
          }
          function slotMethodResetDatum(silent) {
            /* @dqf:L5931 [= MESH] */
            return slotResetDatumCtx((this)._ctx, silent);
          }
          function slotMethodLoadPatchHex(hexStr, silent) {
            /* @dqf:L5934 [= MESH] */
            return slotLoadPatchHexCtx((this)._ctx, hexStr, silent);
          }
          function slotMethodUndo(frameIn) {
            /* @dqf:L5937 [= MESH] */
            return slotUndoCtx((this)._ctx);
          }
          function slotMethodRedo(frameIn) {
            /* @dqf:L5940 [= MESH] */
            return slotRedoCtx((this)._ctx);
          }
          function slotMethodRefresh(frameIn) {
            /* @dqf:L5943 [= MESH] */
            slotRenderDomCtx((this)._ctx);
          }
          function slotMethodUnmount(frameIn) {
            /* @dqf:L5946 [= MESH] */
            var c = (this)._ctx;
            if ((c.box && c.box.removeEventListener)) {
              if (c.onBoxChange) {
                c.box.removeEventListener("change", c.onBoxChange);
                c.box.removeEventListener("input", c.onBoxChange);
              }
              if (c.onBoxClick) {
                c.box.removeEventListener("click", c.onBoxClick);
              }
            }
            if (c.box) {
              uiDomSetHtml(c.box, "");
            }
          }
          function mountCartridgeSlot(opts) {
            /* @dqf:L5959 [= MESH] */
            assertKnownKeys("mountCartridgeSlot", opts, KEYS_CARTRIDGE_SLOT);
            var cfg = (opts || {});
            var slotId = sanitizeUiSlug((cfg.slotId || "slot_a"), "_");
            if ((!slotId)) {
              slotId = "slot_a";
            }
            var basePin = Math.max(10, cleanZero(Math.trunc(((cfg.basePin === undefined) ? 70 : cfg.basePin))));
            var wantKind = String((cfg.socketKind || "")).trim();
            var allowList = ((Array.isArray(cfg.allowBricks) && (cfg.allowBricks.length > 0)) ? cfg.allowBricks : null);
            var cat = (uiBusCatalog().bricks || []);
            var candidates = [];
            for (var i = 0; i < cat.length; i++) {
              var b = cat[i];
              if ((((!b) || (!b.uiSpec)) || (!Array.isArray(b.uiSpec.controls)))) {
                continue;
              }
              if (((wantKind && (wantKind !== "any")) && (String((b.uiSpec.socketKind || "")) !== wantKind))) {
                continue;
              }
              if ((allowList && (allowList.indexOf(b.id) < 0))) {
                continue;
              }
              candidates.push(b);
            }
            var initialBrick = String((cfg.defaultBrickId || (candidates[0] ? candidates[0].id : "")));
            var hasInit = false;
            for (var ci = 0; ci < candidates.length; ci++) {
              if ((candidates[ci].id === initialBrick)) {
                hasInit = true;
                break;
              }
            }
            if (((!hasInit) && (candidates.length > 0))) {
              initialBrick = candidates[0].id;
            }
            var lp = lensOpt.get();
            var store = (((lp && lp.ops) && ((typeof (lp.ops.createStore)) === "function")) ? lp.ops.createStore({ "datum": slotBuildDatumBound.bind({ "slotId": slotId, "initialBrick": initialBrick }) }) : null);
            var ctx = { "cfg": cfg, "slotId": slotId, "basePin": basePin, "hideSlotHeader": Boolean(cfg.hideSlotHeader), "hideSwitcher": Boolean(cfg.hideSwitcher), "box": (cfg.containerEl || null), "candidates": candidates, "initialBrick": initialBrick, "store": store, "fallbackFields": slotDefaultFieldsForBrick(initialBrick), "fallbackHistory": [], "fallbackFuture": [], "onBoxChange": null, "onBoxClick": null };
            if ((ctx.box && ((typeof (ctx.box.addEventListener)) === "function"))) {
              ctx.onBoxChange = onSlotBoxChange.bind(ctx);
              ctx.onBoxClick = onSlotBoxClick.bind(ctx);
              ctx.box.addEventListener("change", ctx.onBoxChange);
              ctx.box.addEventListener("input", ctx.onBoxChange);
              ctx.box.addEventListener("click", ctx.onBoxClick);
            }
            slotRenderDomCtx(ctx);
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "getSlotId": slotMethodGetSlotId.bind(wrap), "getBrickId": slotMethodGetBrickId.bind(wrap), "getPatchHex": slotMethodGetPatchHex.bind(wrap), "getState": slotMethodGetState.bind(wrap), "getFields": slotMethodGetFields.bind(wrap), "historyDepth": slotMethodHistDepth.bind(wrap), "redoDepth": slotMethodRedoDepth.bind(wrap), "canUndo": slotMethodCanUndo.bind(wrap), "canRedo": slotMethodCanRedo.bind(wrap), "setBrick": slotMethodSetBrick.bind(wrap), "setField": slotMethodSetField.bind(wrap), "setFields": slotMethodSetFields.bind(wrap), "resetDatum": slotMethodResetDatum.bind(wrap), "loadPatchHex": slotMethodLoadPatchHex.bind(wrap), "undo": slotMethodUndo.bind(wrap), "redo": slotMethodRedo.bind(wrap), "refresh": slotMethodRefresh.bind(wrap), "unmount": slotMethodUnmount.bind(wrap) };
          }
          function pageAuditCtx(c) {
            /* @dqf:L6037 [= MESH] */
            var mountRes = (c.rootScope ? auditMount(c.rootScope) : { "ok": true, "headless": true, "faults": [] });
            var zoneRes = (((c.rootScope && c.pgOps) && ((typeof (c.pgOps.auditPageZones)) === "function")) ? c.pgOps.auditPageZones(c.rootScope) : { "ok": true, "headless": true, "zoneCount": 0, "issues": [] });
            return { "ok": Boolean((mountRes.ok && zoneRes.ok)), "pgHex": c.pgHex, "slotCount": c.mountedList.length, "mountOk": mountRes.ok, "mountFaults": mountRes.faults, "zonesOk": zoneRes.ok, "zoneCount": zoneRes.zoneCount, "zoneIssues": zoneRes.issues };
          }
          function pageGetBundleCtx(c) {
            /* @dqf:L6055 [= MESH] */
            var out = Object.create(null);
            for (var p = 0; p < c.mountedList.length; p++) {
              var h = c.mountedList[p];
              out[h.getSlotId()] = h.getPatchHex();
            }
            return out;
          }
          function pageMethodSlotCount(frameIn) {
            /* @dqf:L6065 [= MESH] */
            return (this)._ctx.mountedList.length;
          }
          function pageMethodGetSlot(id) {
            /* @dqf:L6068 [= MESH] */
            return ((this)._ctx.mountedById[String((id || ""))] || null);
          }
          function pageMethodGetBundle(frameIn) {
            /* @dqf:L6071 [= MESH] */
            return pageGetBundleCtx((this)._ctx);
          }
          function pageMethodAudit(frameIn) {
            /* @dqf:L6074 [= MESH] */
            return pageAuditCtx((this)._ctx);
          }
          function pageMethodUnmount(frameIn) {
            /* @dqf:L6077 [= MESH] */
            var c = (this)._ctx;
            for (var k = 0; k < c.mountedList.length; k++) {
              c.mountedList[k].unmount();
            }
            c.mountedList.length = 0;
          }
          function mountPageModules(opts) {
            /* @dqf:L6086 [= MESH] */
            assertKnownKeys("mountPageModules", opts, KEYS_PAGE_MODULES);
            var cfg = (opts || {});
            var rootScope = uiGetDocOrRoot(cfg.rootEl);
            var pgPort = pageOpt.get();
            var pgOps = ((pgPort && pgPort.ops) ? pgPort.ops : null);
            var pgHex = "";
            if (((pgOps && ((typeof (pgOps.packPatchHex)) === "function")) && (cfg.pgSpec !== undefined))) {
              pgHex = pgOps.packPatchHex(cfg.pgSpec);
              if ((rootScope && ((typeof (rootScope.setAttribute)) === "function"))) {
                rootScope.setAttribute("data-pg1", pgHex);
              }
            } else if ((rootScope && ((typeof (rootScope.getAttribute)) === "function"))) {
              pgHex = String((rootScope.getAttribute("data-pg1") || ""));
            }
            var baseCursor = Math.max(20, cleanZero(Math.trunc(((cfg.basePinStart === undefined) ? 90 : cfg.basePinStart))));
            var seenSlotIds = Object.create(null);
            var slotSpecs = [];
            if ((rootScope && ((typeof (rootScope.querySelectorAll)) === "function"))) {
              var domNodes = rootScope.querySelectorAll("[data-dqf-slot]");
              for (var d = 0; d < domNodes.length; d++) {
                var nd = domNodes[d];
                var dId = String((nd.getAttribute("data-dqf-slot") || "")).trim();
                if (((!dId) || seenSlotIds[dId])) {
                  continue;
                }
                seenSlotIds[dId] = 1;
                var dPin = parseInt((nd.getAttribute("data-base-pin") || ""), 10);
                slotSpecs.push({ "slotId": dId, "containerEl": nd, "socketKind": String((nd.getAttribute("data-socket-kind") || "")), "defaultBrickId": String((nd.getAttribute("data-default-brick") || "")), "basePin": (((!Number.isNaN(dPin)) && (dPin >= 10)) ? dPin : (baseCursor + (slotSpecs.length * 10))) });
              }
            }
            var explicitSlots = (Array.isArray(cfg.cartridgeSlots) ? cfg.cartridgeSlots : []);
            for (var i = 0; i < explicitSlots.length; i++) {
              var es = (explicitSlots[i] || {});
              var sId = String((es.slotId || ("slot_" + String(i)))).trim();
              if ((!sId)) {
                continue;
              }
              var targetEl = (es.containerEl || null);
              if ((((!targetEl) && rootScope) && ((typeof (rootScope.querySelector)) === "function"))) {
                var safeAttr = sanitizeUiSlug(sId, "");
                targetEl = (safeAttr ? uiScopeQuerySafe(rootScope, (("[data-dqf-slot=\"" + safeAttr) + "\"]")) : null);
              }
              var ePin = cleanZero(Math.trunc((Number(es.basePin) || 0)));
              if (seenSlotIds[sId]) {
                for (var u = 0; u < slotSpecs.length; u++) {
                  if ((slotSpecs[u].slotId === sId)) {
                    if (targetEl) {
                      slotSpecs[u].containerEl = targetEl;
                    }
                    if (es.socketKind) {
                      slotSpecs[u].socketKind = String(es.socketKind);
                    }
                    if (es.defaultBrickId) {
                      slotSpecs[u].defaultBrickId = String(es.defaultBrickId);
                    }
                    if (es.allowBricks) {
                      slotSpecs[u].allowBricks = es.allowBricks;
                    }
                    if ((es.hideSlotHeader !== undefined)) {
                      slotSpecs[u].hideSlotHeader = es.hideSlotHeader;
                    }
                    if ((es.hideSwitcher !== undefined)) {
                      slotSpecs[u].hideSwitcher = es.hideSwitcher;
                    }
                    if ((ePin >= 10)) {
                      slotSpecs[u].basePin = ePin;
                    }
                    break;
                  }
                }
              } else {
                seenSlotIds[sId] = 1;
                slotSpecs.push({ "slotId": sId, "containerEl": targetEl, "socketKind": String((es.socketKind || "")), "defaultBrickId": String((es.defaultBrickId || "")), "allowBricks": es.allowBricks, "hideSlotHeader": es.hideSlotHeader, "hideSwitcher": es.hideSwitcher, "basePin": ((ePin >= 10) ? ePin : (baseCursor + (slotSpecs.length * 10))) });
              }
            }
            var occupiedBanks = Object.create(null);
            for (var b = 0; b < slotSpecs.length; b++) {
              var bankIdx = cleanZero(Math.trunc((slotSpecs[b].basePin) / 10));
              var _wbCap_7 = 1024, _wbCnt_7 = 0;
              while (Boolean(occupiedBanks[bankIdx])) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                bankIdx = (bankIdx + 1);
              }
              occupiedBanks[bankIdx] = 1;
              slotSpecs[b].basePin = (bankIdx * 10);
            }
            var mountedById = Object.create(null);
            var mountedList = [];
            for (var m = 0; m < slotSpecs.length; m++) {
              var sp = slotSpecs[m];
              var handle = mountCartridgeSlot({ "slotId": sp.slotId, "containerEl": sp.containerEl, "socketKind": sp.socketKind, "defaultBrickId": sp.defaultBrickId, "allowBricks": sp.allowBricks, "hideSlotHeader": sp.hideSlotHeader, "hideSwitcher": sp.hideSwitcher, "basePin": sp.basePin, "pinCtrl": cfg.pinCtrl, "springDocs": cfg.springDocs, "onChange": cfg.onSlotChange, "onShareHash": cfg.onSlotShareHash });
              mountedById[sp.slotId] = handle;
              mountedList.push(handle);
            }
            if ((rootScope && uiHasDocument())) {
              ensureAutoPins(rootScope);
              if ((cfg.springDocs && ((typeof (cfg.springDocs.refreshGrips)) === "function"))) {
                cfg.springDocs.refreshGrips(rootScope);
              }
              if ((cfg.pinCtrl && ((typeof (cfg.pinCtrl.refresh)) === "function"))) {
                cfg.pinCtrl.refresh();
              }
            }
            var ctx = { "rootScope": rootScope, "pgOps": pgOps, "pgHex": pgHex, "mountedById": mountedById, "mountedList": mountedList };
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "pgHex": pgHex, "slots": mountedList, "slotCount": pageMethodSlotCount.bind(wrap), "getSlot": pageMethodGetSlot.bind(wrap), "getPatchBundle": pageMethodGetBundle.bind(wrap), "audit": pageMethodAudit.bind(wrap), "unmount": pageMethodUnmount.bind(wrap) };
          }
          function wsIsTrackableControl(el) {
            /* @dqf:L6221 [= MESH] */
            if ((((!el) || (!el.id)) || (!el.tagName))) {
              return false;
            }
            if ((el.getAttribute && (el.getAttribute("data-slot-key") || el.getAttribute("data-slot-role")))) {
              return false;
            }
            if ((el.closest && (el.closest(".dqf-fbk-drawer") || el.closest(".cmd-modal")))) {
              return false;
            }
            var tag = String(el.tagName).toLowerCase();
            if ((tag === "select")) {
              return true;
            }
            if ((tag === "input")) {
              var tp = String((el.type || "text")).toLowerCase();
              return (((tp === "range") || (tp === "checkbox")) || (tp === "number"));
            }
            return false;
          }
          function wsIsCheckboxCtrl(el) {
            /* @dqf:L6235 [= MESH] */
            return Boolean((((el && el.tagName) && (String(el.tagName).toLowerCase() === "input")) && (String((el.type || "")).toLowerCase() === "checkbox")));
          }
          function wsFindCtrlByIdCtx(c, id) {
            /* @dqf:L6240 [= MESH] */
            if (((!id) || (!c.rootScope))) {
              return null;
            }
            if (((!uiIsRealDocument(c.rootScope)) && ((typeof (c.rootScope.querySelector)) === "function"))) {
              return uiScopeQuerySafe(c.rootScope, ("#" + escapeCssIdUi(id)));
            }
            return uiDocGetById(id);
          }
          function wsReadActiveTabIdScope(rootScope) {
            /* @dqf:L6249 [= MESH] */
            if (((!rootScope) || ((typeof (rootScope.querySelector)) !== "function"))) {
              return "main";
            }
            var btn = uiScopeQuerySafe(rootScope, ".tab-btn.active[data-tab], [data-tab].active");
            return ((btn && btn.getAttribute("data-tab")) ? String(btn.getAttribute("data-tab")) : "main");
          }
          function wsCaptureInitialDatumScope(rootScope) {
            /* @dqf:L6256 [= MESH] */
            var fields = Object.create(null);
            var flags = Object.create(null);
            if ((rootScope && ((typeof (rootScope.querySelectorAll)) === "function"))) {
              var list = rootScope.querySelectorAll("select[id], input[id]");
              for (var i = 0; i < list.length; i++) {
                var el = list[i];
                if ((!wsIsTrackableControl(el))) {
                  continue;
                }
                if (wsIsCheckboxCtrl(el)) {
                  flags[el.id] = Boolean(el.checked);
                } else {
                  fields[el.id] = String(el.value);
                }
              }
            }
            return { "origin": [0, 0], "rev": 0, "tab": wsReadActiveTabIdScope(rootScope), "view": "studio", "fields": fields, "flags": flags };
          }
          function wsBuildDatumBound(frameIn) {
            /* @dqf:L6279 [= MESH] */
            return wsCaptureInitialDatumScope((this).rootScope);
          }
          function wsHeadlessNull(frameIn) {
            /* @dqf:L6282 [= MESH] */
            return null;
          }
          function wsHeadlessFalse(frameIn) {
            /* @dqf:L6285 [= MESH] */
            return false;
          }
          function wsHeadlessGetState(frameIn) {
            /* @dqf:L6288 [= MESH] */
            return wsCaptureInitialDatumScope((this)._rootScope);
          }
          function wsApplyTransitionCtx(c, prevState, nextState, kind) {
            /* @dqf:L6291 [= MESH] */
            if (((!prevState) || (!nextState))) {
              return nextState;
            }
            c.isRestoring = true;
            if (c.rootScope) {
              if (((nextState.tab && (nextState.tab !== prevState.tab)) && ((typeof (c.rootScope.querySelector)) === "function"))) {
                var safeTab = sanitizeUiSlug(nextState.tab, "");
                var tabBtn = (safeTab ? uiScopeQuerySafe(c.rootScope, (("[data-tab=\"" + safeTab) + "\"]")) : null);
                if ((tabBtn && ((typeof (tabBtn.click)) === "function"))) {
                  tabBtn.click();
                }
              }
              var fKeys = Object.keys((nextState.fields || Object.create(null)));
              for (var i = 0; i < fKeys.length; i++) {
                var fk = fKeys[i];
                if ((nextState.fields[fk] !== prevState.fields[fk])) {
                  var elF = wsFindCtrlByIdCtx(c, fk);
                  if (((elF && uiDomHasProp(elF, "value")) && (String(elF.value) !== String(nextState.fields[fk])))) {
                    elF.value = String(nextState.fields[fk]);
                    uiFireInputAndChangeEvents(elF);
                  }
                }
              }
              var gKeys = Object.keys((nextState.flags || Object.create(null)));
              for (var j = 0; j < gKeys.length; j++) {
                var gk = gKeys[j];
                if ((Boolean(nextState.flags[gk]) !== Boolean(prevState.flags[gk]))) {
                  var elG = wsFindCtrlByIdCtx(c, gk);
                  if (((elG && wsIsCheckboxCtrl(elG)) && (Boolean(elG.checked) !== Boolean(nextState.flags[gk])))) {
                    elG.checked = Boolean(nextState.flags[gk]);
                    uiFireInputAndChangeEvents(elG);
                  }
                }
              }
            }
            c.isRestoring = false;
            var restFn = c.cfg.onRestore;
            if (((typeof (restFn)) === "function")) {
              restFn({ "kind": kind, "state": nextState, "undoDepth": c.store.historyDepth(), "redoDepth": c.store.redoDepth() });
            }
            return nextState;
          }
          function wsDispatchFieldCtx(c, id, nextVal, optPrevVal) {
            /* @dqf:L6337 [= MESH] */
            var cur = c.store.getState();
            var k = String(id);
            if ((optPrevVal !== undefined)) {
              cur.fields[k] = String(optPrevVal);
            }
            if ((String(cur.fields[k]) === String(nextVal))) {
              return null;
            }
            return c.store.dispatch({ "type": "SET_FIELD", "key": k, "value": String(nextVal) });
          }
          function wsDispatchFlagCtx(c, id, nextBool, optPrevBool) {
            /* @dqf:L6346 [= MESH] */
            var cur = c.store.getState();
            var k = String(id);
            if ((optPrevBool !== undefined)) {
              cur.flags[k] = Boolean(optPrevBool);
            }
            if ((Boolean(cur.flags[k]) === Boolean(nextBool))) {
              return null;
            }
            return c.store.dispatch({ "type": "TOGGLE_FLAG", "key": k, "value": Boolean(nextBool) });
          }
          function wsDispatchTabCtx(c, nextTab, optPrevTab) {
            /* @dqf:L6355 [= MESH] */
            var cur = c.store.getState();
            if ((optPrevTab !== undefined)) {
              cur.tab = String(optPrevTab);
            }
            if ((String(cur.tab) === String(nextTab))) {
              return null;
            }
            return c.store.dispatch({ "type": "SET_TAB", "tab": String(nextTab) });
          }
          function wsUndoCtx(c) {
            /* @dqf:L6363 [= MESH] */
            if ((!c.store.canUndo())) {
              return null;
            }
            var before = c.store.getState();
            var after = c.store.undo();
            return wsApplyTransitionCtx(c, before, after, "undo");
          }
          function wsRedoCtx(c) {
            /* @dqf:L6371 [= MESH] */
            if ((!c.store.canRedo())) {
              return null;
            }
            var before = c.store.getState();
            var after = c.store.redo();
            return wsApplyTransitionCtx(c, before, after, "redo");
          }
          function wsIsNativeTextTarget(el) {
            /* @dqf:L6379 [= MESH] */
            if (((!el) || (!el.tagName))) {
              return false;
            }
            if (el.isContentEditable) {
              return true;
            }
            var tag = String(el.tagName).toLowerCase();
            if ((tag === "textarea")) {
              return true;
            }
            if ((tag === "input")) {
              var tp = String((el.type || "text")).toLowerCase();
              return ((((tp !== "range") && (tp !== "checkbox")) && (tp !== "radio")) && (tp !== "button"));
            }
            return false;
          }
          function onWsSnapshotPreGesture(e) {
            /* @dqf:L6392 [= MESH] */
            var c = (this);
            if (c.isRestoring) {
              return;
            }
            var t = (e && e.target);
            if ((!wsIsTrackableControl(t))) {
              return;
            }
            c.preGestureById[t.id] = (wsIsCheckboxCtrl(t) ? Boolean(t.checked) : String(t.value));
          }
          function onWsRootChange(e) {
            /* @dqf:L6401 [= MESH] */
            var c = (this);
            if (c.isRestoring) {
              return;
            }
            var t = (e && e.target);
            if ((!wsIsTrackableControl(t))) {
              return;
            }
            var hasPre = Object.prototype.hasOwnProperty.call(c.preGestureById, t.id);
            var prevV = (hasPre ? c.preGestureById[t.id] : undefined);
            (delete (c.preGestureById)[t.id]);
            if (wsIsCheckboxCtrl(t)) {
              wsDispatchFlagCtx(c, t.id, Boolean(t.checked), prevV);
            } else {
              wsDispatchFieldCtx(c, t.id, String(t.value), prevV);
            }
          }
          function onWsRootClick(e) {
            /* @dqf:L6414 [= MESH] */
            var c = (this);
            if (c.isRestoring) {
              return;
            }
            var btn = (((e && e.target) && e.target.closest) ? e.target.closest("[data-tab]") : null);
            if ((!btn)) {
              return;
            }
            var nextTab = btn.getAttribute("data-tab");
            if (nextTab) {
              wsDispatchTabCtx(c, nextTab, undefined);
            }
          }
          function onWsKeyDown(e) {
            /* @dqf:L6424 [= MESH] */
            var c = (this);
            if ((((!e) || e.altKey) || (!(e.ctrlKey || e.metaKey)))) {
              return;
            }
            if (wsIsNativeTextTarget(e.target)) {
              return;
            }
            var k = String((e.key || ""));
            if ((((k === "z") || (k === "Z")) && (!e.shiftKey))) {
              if (c.store.canUndo()) {
                e.preventDefault();
                wsUndoCtx(c);
              }
            } else if ((((k === "y") || (k === "Y")) || (((k === "z") || (k === "Z")) && e.shiftKey))) {
              if (c.store.canRedo()) {
                e.preventDefault();
                wsRedoCtx(c);
              }
            }
          }
          function wsMethodDispatchField(id, nextVal, optPrevVal) {
            /* @dqf:L6443 [= MESH] */
            return wsDispatchFieldCtx((this)._ctx, id, nextVal, optPrevVal);
          }
          function wsMethodDispatchFlag(id, nextBool, optPrevBool) {
            /* @dqf:L6446 [= MESH] */
            return wsDispatchFlagCtx((this)._ctx, id, nextBool, optPrevBool);
          }
          function wsMethodDispatchTab(nextTab, optPrevTab) {
            /* @dqf:L6449 [= MESH] */
            return wsDispatchTabCtx((this)._ctx, nextTab, optPrevTab);
          }
          function wsMethodUndo(frameIn) {
            /* @dqf:L6452 [= MESH] */
            return wsUndoCtx((this)._ctx);
          }
          function wsMethodRedo(frameIn) {
            /* @dqf:L6455 [= MESH] */
            return wsRedoCtx((this)._ctx);
          }
          function wsMethodCanUndo(frameIn) {
            /* @dqf:L6458 [= MESH] */
            return (this)._ctx.store.canUndo();
          }
          function wsMethodCanRedo(frameIn) {
            /* @dqf:L6461 [= MESH] */
            return (this)._ctx.store.canRedo();
          }
          function wsMethodHistDepth(frameIn) {
            /* @dqf:L6464 [= MESH] */
            return (this)._ctx.store.historyDepth();
          }
          function wsMethodRedoDepth(frameIn) {
            /* @dqf:L6467 [= MESH] */
            return (this)._ctx.store.redoDepth();
          }
          function wsMethodGetState(frameIn) {
            /* @dqf:L6470 [= MESH] */
            return (this)._ctx.store.getState();
          }
          function wsMethodDestroy(frameIn) {
            /* @dqf:L6473 [= MESH] */
            var c = (this)._ctx;
            if ((c.rootScope && ((typeof (c.rootScope.removeEventListener)) === "function"))) {
              c.rootScope.removeEventListener("pointerdown", c.onPre, true);
              c.rootScope.removeEventListener("focusin", c.onPre, true);
              c.rootScope.removeEventListener("change", c.onChg, false);
              c.rootScope.removeEventListener("click", c.onClk, true);
            }
            if ((c.enableKeys && c.onKey)) {
              uiWinRemoveListener("keydown", c.onKey, false);
            }
          }
          function initWorkspaceUndo(opts) {
            /* @dqf:L6487 [= MESH] */
            assertKnownKeys("initWorkspaceUndo", opts, KEYS_WORKSPACE_UNDO);
            var cfg = (opts || {});
            var rootScope = uiGetDocOrRoot(cfg.rootEl);
            var enableKeys = (cfg.enableShortcuts !== false);
            var lp = lensOpt.get();
            if ((((!lp) || (!lp.ops)) || ((typeof (lp.ops.createStore)) !== "function"))) {
              var hWrap = { "_rootScope": rootScope };
              return { "_rootScope": rootScope, "dispatchField": wsHeadlessNull, "dispatchFlag": wsHeadlessNull, "dispatchTab": wsHeadlessNull, "undo": wsHeadlessNull, "redo": wsHeadlessNull, "canUndo": wsHeadlessFalse, "canRedo": wsHeadlessFalse, "historyDepth": dbgHeadlessZero, "redoDepth": dbgHeadlessZero, "getState": wsHeadlessGetState.bind(hWrap), "destroy": dbgHeadlessNoop };
            }
            var ctx = { "cfg": cfg, "rootScope": rootScope, "enableKeys": enableKeys, "isRestoring": false, "preGestureById": Object.create(null), "store": null, "onPre": null, "onChg": null, "onClk": null, "onKey": null };
            ctx.store = lp.ops.createStore({ "maxHistory": Math.max(8, cleanZero(Math.trunc((cfg.maxHistory || 96)))), "datum": wsBuildDatumBound.bind(ctx) });
            ctx.onPre = onWsSnapshotPreGesture.bind(ctx);
            ctx.onChg = onWsRootChange.bind(ctx);
            ctx.onClk = onWsRootClick.bind(ctx);
            ctx.onKey = onWsKeyDown.bind(ctx);
            if ((rootScope && ((typeof (rootScope.addEventListener)) === "function"))) {
              rootScope.addEventListener("pointerdown", ctx.onPre, true);
              rootScope.addEventListener("focusin", ctx.onPre, true);
              rootScope.addEventListener("change", ctx.onChg, false);
              rootScope.addEventListener("click", ctx.onClk, true);
            }
            if (enableKeys) {
              uiWinAddListener("keydown", ctx.onKey, false);
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "dispatchField": wsMethodDispatchField.bind(wrap), "dispatchFlag": wsMethodDispatchFlag.bind(wrap), "dispatchTab": wsMethodDispatchTab.bind(wrap), "undo": wsMethodUndo.bind(wrap), "redo": wsMethodRedo.bind(wrap), "canUndo": wsMethodCanUndo.bind(wrap), "canRedo": wsMethodCanRedo.bind(wrap), "historyDepth": wsMethodHistDepth.bind(wrap), "redoDepth": wsMethodRedoDepth.bind(wrap), "getState": wsMethodGetState.bind(wrap), "destroy": wsMethodDestroy.bind(wrap) };
          }
          function waveSyncZoomButtonsCtx(c) {
            /* @dqf:L6559 [= MESH] */
            for (var i = 0; i < c.zoomBtns.length; i++) {
              var b = c.zoomBtns[i];
              if (((!b) || (!b.getAttribute))) {
                continue;
              }
              var bz = parseInt(b.getAttribute("data-scopezoom"), 10);
              if (b.classList) {
                b.classList.toggle("active", (bz === c.zoomMode));
              }
            }
          }
          function waveRenderCtx(c, pcmL, optPcmR, optMeta) {
            /* @dqf:L6569 [= MESH] */
            c.lastPcmL = (pcmL || null);
            c.lastPcmR = (optPcmR || null);
            c.lastMeta = (optMeta || null);
            if (((!pcmL) || (!pcmL.length))) {
              return null;
            }
            var hintT = ((c.lastMeta && c.lastMeta.hintFreqTenths) ? cleanZero(Math.trunc(c.lastMeta.hintFreqTenths)) : 0);
            var anFn = c.cfg.analyzeFn;
            var cyc = (((typeof (anFn)) === "function") ? anFn(pcmL, hintT) : analyzeWaveHarmonics32(pcmL, hintT, c.sr));
            c.lastAnalysis = cyc;
            var f0Int = cleanZero(Math.trunc(((cyc.estFreqHzTenths + 5)) / 10));
            var h2Pct = cleanZero(Math.trunc(((cyc.h2ToH1Permil + 5)) / 10));
            if (c.statsEl) {
              c.statsEl.textContent = (((((((((("f0 " + String(f0Int)) + " Hz (") + String(cyc.periodSamples)) + " smp) | H2/H1 ") + String(h2Pct)) + "% | Even ") + String(cyc.evenBps)) + " / Odd ") + String(cyc.oddBps)) + " bps");
            }
            if (((!c.cv) || ((typeof (c.cv.getContext)) !== "function"))) {
              return cyc;
            }
            var ctx2d = c.cv.getContext("2d");
            if ((!ctx2d)) {
              return cyc;
            }
            var W = (c.cv.width || 640);
            var H = (c.cv.height || 164);
            ctx2d.fillStyle = (uiDocBodyHasClass("theme-paper") ? "#0f172a" : "#030710");
            ctx2d.fillRect(0, 0, W, H);
            var traceColor = ((c.lastMeta && c.lastMeta.traceColor) ? String(c.lastMeta.traceColor) : "#34d399");
            if ((c.zoomMode === 2)) {
              var waveH = Math.max(64, (H - 58));
              var midW = cleanZero(Math.trunc((waveH) / 2));
              ctx2d.strokeStyle = "#1e293b";
              ctx2d.lineWidth = 1;
              ctx2d.beginPath();
              ctx2d.moveTo(0, midW);
              ctx2d.lineTo(W, midW);
              ctx2d.moveTo(cleanZero(Math.trunc((W) / 2)), 4);
              ctx2d.lineTo(cleanZero(Math.trunc((W) / 2)), (waveH - 4));
              ctx2d.moveTo(0, (waveH + 2));
              ctx2d.lineTo(W, (waveH + 2));
              ctx2d.stroke();
              var ghostFn = c.cfg.getGhostCycle;
              var ghost = ((c.lastMeta && c.lastMeta.ghostTwoCycle) ? { "twoCycleWave": c.lastMeta.ghostTwoCycle } : (((typeof (ghostFn)) === "function") ? ghostFn() : null));
              if (((ghost && ghost.twoCycleWave) && (ghost.twoCycleWave.length > 16))) {
                var gWave = ghost.twoCycleWave;
                var gLen = gWave.length;
                var gPk = 1;
                for (var gi = 0; gi < gLen; gi++) {
                  var gav = Math.abs(gWave[gi]);
                  if ((gav > gPk)) {
                    gPk = gav;
                  }
                }
                ctx2d.strokeStyle = "#fbbf2459";
                ctx2d.lineWidth = 1;
                ctx2d.beginPath();
                for (var gx = 0; gx < W; gx++) {
                  var gIdx = Math.min((gLen - 1), truncDivV3((gx * gLen), W));
                  var gy = (midW - truncDivV3((gWave[gIdx] * (midW - 10)), gPk));
                  if ((gx === 0)) {
                    ctx2d.moveTo(gx, gy);
                  } else {
                    ctx2d.lineTo(gx, gy);
                  }
                }
                ctx2d.stroke();
              }
              var twoW = cyc.twoCycleWave;
              var tLen = twoW.length;
              var lPk = 1;
              for (var li = 0; li < tLen; li++) {
                var lav = Math.abs(twoW[li]);
                if ((lav > lPk)) {
                  lPk = lav;
                }
              }
              if (((optPcmR && (optPcmR !== pcmL)) && (optPcmR.length >= (cyc.zeroCrossIdx + tLen)))) {
                ctx2d.strokeStyle = "#fbbf2488";
                ctx2d.lineWidth = 1;
                ctx2d.beginPath();
                for (var rx = 0; rx < W; rx++) {
                  var rIdx = (cyc.zeroCrossIdx + Math.min((tLen - 1), truncDivV3((rx * tLen), W)));
                  var ry = (midW - truncDivV3((optPcmR[rIdx] * (midW - 10)), lPk));
                  if ((rx === 0)) {
                    ctx2d.moveTo(rx, ry);
                  } else {
                    ctx2d.lineTo(rx, ry);
                  }
                }
                ctx2d.stroke();
              }
              ctx2d.strokeStyle = traceColor;
              ctx2d.lineWidth = 2;
              ctx2d.beginPath();
              for (var tx = 0; tx < W; tx++) {
                var tIdx = Math.min((tLen - 1), truncDivV3((tx * tLen), W));
                var ty = (midW - truncDivV3((twoW[tIdx] * (midW - 10)), lPk));
                if ((tx === 0)) {
                  ctx2d.moveTo(tx, ty);
                } else {
                  ctx2d.lineTo(tx, ty);
                }
              }
              ctx2d.stroke();
              var barBaseY = (H - 6);
              var maxBarH = Math.max(16, ((H - waveH) - 14));
              var slotW = Math.max(4, cleanZero(Math.trunc(((W - 16)) / 32)));
              var barW = Math.max(3, (slotW - 4));
              for (var hIdx = 0; hIdx < 32; hIdx++) {
                var perm = cyc.harm32Permil[hIdx];
                var bh = Math.max(2, cleanZero(Math.trunc(((perm * maxBarH)) / 1000)));
                var bx = (8 + (hIdx * slotW));
                var isEvenH = (((hIdx + 1) & 1) === 0);
                ctx2d.fillStyle = (isEvenH ? "#fbbf24" : "#38bdf8");
                ctx2d.fillRect(bx, (barBaseY - bh), barW, bh);
              }
              return cyc;
            }
            var midY = cleanZero(Math.trunc((H) / 2));
            var ceil7071 = 5931641;
            var railOff = cleanZero(Math.trunc(((ceil7071 * (midY - 8))) / 8388607));
            ctx2d.strokeStyle = "#1e293b";
            ctx2d.lineWidth = 1;
            ctx2d.beginPath();
            ctx2d.moveTo(0, midY);
            ctx2d.lineTo(W, midY);
            ctx2d.stroke();
            ctx2d.strokeStyle = "#fbbf2466";
            ctx2d.beginPath();
            ctx2d.moveTo(0, (midY - railOff));
            ctx2d.lineTo(W, (midY - railOff));
            ctx2d.moveTo(0, (midY + railOff));
            ctx2d.lineTo(W, (midY + railOff));
            ctx2d.stroke();
            if ((c.zoomMode === 1)) {
              var onsetIdx = 0;
              var maxOnset = Math.max(0, (pcmL.length - 1200));
              var _wbCap_8 = (pcmL.length + 1), _wbCnt_8 = 0;
              while (((onsetIdx < maxOnset) && (Math.abs(pcmL[onsetIdx]) < 2048))) {
                if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                onsetIdx = (onsetIdx + 1);
              }
              var spanAtk = Math.min(1200, (pcmL.length - onsetIdx));
              var pkAtk = 1;
              for (var ai = 0; ai < spanAtk; ai++) {
                var aAbs = Math.abs(pcmL[(onsetIdx + ai)]);
                if ((aAbs > pkAtk)) {
                  pkAtk = aAbs;
                }
              }
              var normAtk = Math.max(2000000, pkAtk);
              if (((optPcmR && (optPcmR !== pcmL)) && (optPcmR.length >= (onsetIdx + spanAtk)))) {
                ctx2d.strokeStyle = "#fbbf2488";
                ctx2d.lineWidth = 1;
                ctx2d.beginPath();
                for (var arx = 0; arx < W; arx++) {
                  var arPos = (onsetIdx + Math.min((spanAtk - 1), truncDivV3((arx * spanAtk), W)));
                  var ary = (midY - truncDivV3((optPcmR[arPos] * (midY - 10)), normAtk));
                  if ((arx === 0)) {
                    ctx2d.moveTo(arx, ary);
                  } else {
                    ctx2d.lineTo(arx, ary);
                  }
                }
                ctx2d.stroke();
              }
              ctx2d.strokeStyle = traceColor;
              ctx2d.lineWidth = 2;
              ctx2d.beginPath();
              for (var ax = 0; ax < W; ax++) {
                var aPos = (onsetIdx + Math.min((spanAtk - 1), truncDivV3((ax * spanAtk), W)));
                var ay = (midY - truncDivV3((pcmL[aPos] * (midY - 10)), normAtk));
                if ((ax === 0)) {
                  ctx2d.moveTo(ax, ay);
                } else {
                  ctx2d.lineTo(ax, ay);
                }
              }
              ctx2d.stroke();
              return cyc;
            }
            var n = pcmL.length;
            var pkEnv = 1;
            for (var pi = 0; pi < n; pi++) {
              var pav = Math.abs(pcmL[pi]);
              if ((pav > pkEnv)) {
                pkEnv = pav;
              }
            }
            var envScale = clampIntV3(((pkEnv < 5931641) ? 8388607 : pkEnv), 2000000, 8388607);
            if (((optPcmR && (optPcmR !== pcmL)) && (optPcmR.length === n))) {
              ctx2d.strokeStyle = "#fbbf2488";
              ctx2d.lineWidth = 1;
              ctx2d.beginPath();
              for (var erx = 0; erx < W; erx++) {
                var rs0 = truncDivV3((erx * n), W);
                var ry0 = (midY - truncDivV3((optPcmR[rs0] * (midY - 8)), envScale));
                if ((erx === 0)) {
                  ctx2d.moveTo(erx, ry0);
                } else {
                  ctx2d.lineTo(erx, ry0);
                }
              }
              ctx2d.stroke();
            }
            ctx2d.strokeStyle = traceColor;
            ctx2d.lineWidth = 2;
            ctx2d.beginPath();
            for (var x = 0; x < W; x++) {
              var s0 = truncDivV3((x * n), W);
              var s1 = Math.min(n, Math.max((s0 + 1), truncDivV3(((x + 1) * n), W)));
              var maxAbs = 0;
              var signedPick = 0;
              var step = Math.max(1, cleanZero(Math.trunc(((s1 - s0)) / 16)));
              var k = s0;
              var _wbCap_9 = ((s1 - s0) + 1), _wbCnt_9 = 0;
              while ((k < s1)) {
                if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                var v = pcmL[k];
                var av = Math.abs(v);
                if ((av >= maxAbs)) {
                  maxAbs = av;
                  signedPick = v;
                }
                k = (k + step);
              }
              var y = (midY - truncDivV3((signedPick * (midY - 8)), envScale));
              if ((x === 0)) {
                ctx2d.moveTo(x, y);
              } else {
                ctx2d.lineTo(x, y);
              }
            }
            ctx2d.stroke();
            return cyc;
          }
          function waveSetZoomCtx(c, nextMode, silent) {
            /* @dqf:L6756 [= MESH] */
            c.zoomMode = ((((nextMode === 0) || (nextMode === 1)) || (nextMode === 2)) ? nextMode : 2);
            waveSyncZoomButtonsCtx(c);
            if (c.lastPcmL) {
              waveRenderCtx(c, c.lastPcmL, c.lastPcmR, c.lastMeta);
            }
            var zChg = c.cfg.onZoomChange;
            if (((!silent) && ((typeof (zChg)) === "function"))) {
              zChg(c.zoomMode);
            }
            return c.zoomMode;
          }
          function waveCycleZoomCtx(c) {
            /* @dqf:L6766 [= MESH] */
            return waveSetZoomCtx(c, ((c.zoomMode + 2) % 3), false);
          }
          function onWaveZoomBtnClick(e) {
            /* @dqf:L6769 [= MESH] */
            var c = (this);
            var btn = ((e && e.currentTarget) ? e.currentTarget : (((e && e.target) && e.target.closest) ? e.target.closest("button[data-scopezoom]") : null));
            var z = ((btn && btn.getAttribute) ? parseInt(btn.getAttribute("data-scopezoom"), 10) : 2);
            waveSetZoomCtx(c, (Number.isNaN(z) ? 2 : z), false);
          }
          function onWaveScopeKey(e) {
            /* @dqf:L6777 [= MESH] */
            var c = (this);
            if ((((e.altKey || e.ctrlKey) || e.metaKey) || isEditableTarget(e.target))) {
              return;
            }
            var actFn = c.cfg.isActive;
            if ((((typeof (actFn)) === "function") && (!actFn()))) {
              return;
            }
            if ((String((e.key || "")).toLowerCase() === c.shortcutKey)) {
              e.preventDefault();
              waveCycleZoomCtx(c);
            }
          }
          function waveMethodRender(pcmL, optPcmR, optMeta) {
            /* @dqf:L6789 [= MESH] */
            return waveRenderCtx((this)._ctx, pcmL, optPcmR, optMeta);
          }
          function waveMethodSetZoom(nextMode, silent) {
            /* @dqf:L6792 [= MESH] */
            return waveSetZoomCtx((this)._ctx, nextMode, Boolean(silent));
          }
          function waveMethodCycleZoom(frameIn) {
            /* @dqf:L6795 [= MESH] */
            return waveCycleZoomCtx((this)._ctx);
          }
          function waveMethodGetZoom(frameIn) {
            /* @dqf:L6798 [= MESH] */
            return (this)._ctx.zoomMode;
          }
          function waveMethodGetLast(frameIn) {
            /* @dqf:L6801 [= MESH] */
            return (this)._ctx.lastAnalysis;
          }
          function waveMethodGetCanvas(frameIn) {
            /* @dqf:L6804 [= MESH] */
            return (this)._ctx.cv;
          }
          function waveMethodUnbind(frameIn) {
            /* @dqf:L6807 [= MESH] */
            var c = (this)._ctx;
            for (var j = 0; j < c.zoomBtns.length; j++) {
              if ((c.zoomBtns[j] && c.zoomBtns[j].removeEventListener)) {
                c.zoomBtns[j].removeEventListener("click", c.onZoomClick);
              }
            }
            if (c.onScopeKey) {
              uiWinRemoveListener("keydown", c.onScopeKey, undefined);
            }
          }
          function mountWaveMicroscope(opts) {
            /* @dqf:L6818 [= MESH] */
            assertKnownKeys("mountWaveMicroscope", opts, KEYS_WAVE_MICROSCOPE);
            var cfg = (opts || {});
            var sr = Math.max(8000, cleanZero(Math.trunc((cfg.sampleRate || 48000))));
            var zoomMode = ((((cfg.defaultZoom === 0) || (cfg.defaultZoom === 1)) || (cfg.defaultZoom === 2)) ? cfg.defaultZoom : 2);
            var shortcutKey = ((cfg.shortcutKey !== undefined) ? String((cfg.shortcutKey || "")).toLowerCase() : "z");
            var box = (cfg.containerEl || null);
            var cv = (cfg.canvasEl || null);
            var statsEl = (cfg.statsEl || null);
            var zoomBtns = (Array.isArray(cfg.zoomButtons) ? cfg.zoomButtons : copyNodeListToArray(cfg.zoomButtons));
            if (((box && (!cv)) && uiHasDocument())) {
              box.setAttribute("data-dqf-bound", "1");
              uiDomSetHtml(box, (((((((("<div style=\"display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;\">" + "<div style=\"display:flex;flex-wrap:wrap;gap:4px;align-items:center;\">") + "<button type=\"button\" class=\"p-btn mono\" data-dqf-bound=\"1\" data-scopezoom=\"2\" style=\"padding:3px 8px;font-size:11px;\">64x Cycle + H32<\/button>") + "<button type=\"button\" class=\"p-btn mono\" data-dqf-bound=\"1\" data-scopezoom=\"1\" style=\"padding:3px 8px;font-size:11px;\">16x Attack<\/button>") + "<button type=\"button\" class=\"p-btn mono\" data-dqf-bound=\"1\" data-scopezoom=\"0\" style=\"padding:3px 8px;font-size:11px;\">1x Envelope<\/button>") + "<\/div>") + "<span class=\"mono\" data-scope-role=\"stats\" style=\"font-size:11px;color:var(--amber,#fbbf24);\">f0 -- Hz | H2/H1 --%<\/span>") + "<\/div>") + "<canvas data-scope-role=\"canvas\" width=\"640\" height=\"164\" style=\"display:block;width:100%;height:auto;border-radius:8px;background:var(--scope-bg,#030710);border:1px solid var(--border,#1e293b);\"><\/canvas>"));
              cv = box.querySelector("[data-scope-role=\"canvas\"]");
              statsEl = (statsEl || box.querySelector("[data-scope-role=\"stats\"]"));
              zoomBtns = copyNodeListToArray(box.querySelectorAll("button[data-scopezoom]"));
            }
            var ctx = { "cfg": cfg, "sr": sr, "zoomMode": zoomMode, "shortcutKey": shortcutKey, "cv": cv, "statsEl": statsEl, "zoomBtns": zoomBtns, "lastPcmL": null, "lastPcmR": null, "lastMeta": null, "lastAnalysis": null, "onZoomClick": null, "onScopeKey": null };
            ctx.onZoomClick = onWaveZoomBtnClick.bind(ctx);
            for (var zi = 0; zi < zoomBtns.length; zi++) {
              if ((zoomBtns[zi] && ((typeof (zoomBtns[zi].addEventListener)) === "function"))) {
                zoomBtns[zi].addEventListener("click", ctx.onZoomClick);
              }
            }
            waveSyncZoomButtonsCtx(ctx);
            if (((cfg.enableKeys !== false) && shortcutKey)) {
              var kh = onWaveScopeKey.bind(ctx);
              if ((uiWinAddListener("keydown", kh, undefined) === 1)) {
                ctx.onScopeKey = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "render": waveMethodRender.bind(wrap), "setZoom": waveMethodSetZoom.bind(wrap), "cycleZoom": waveMethodCycleZoom.bind(wrap), "getZoom": waveMethodGetZoom.bind(wrap), "getLastAnalysis": waveMethodGetLast.bind(wrap), "getCanvas": waveMethodGetCanvas.bind(wrap), "unbind": waveMethodUnbind.bind(wrap) };
          }
          function transCreateHeadlessStreamStub(frameIn) {
            /* @dqf:L6887 [= MESH] */
            return { "isHeadless": true, "queuedAheadMs": dbgHeadlessZero, "pushSlabInt24": dbgHeadlessNoop, "stop": dbgHeadlessNoop };
          }
          function transResolveStereoFrameCtx(c) {
            /* @dqf:L6897 [= MESH] */
            var getFn = c.cfg.getBuffer;
            var raw = (((typeof (getFn)) === "function") ? getFn() : null);
            if ((!raw)) {
              return null;
            }
            if ((raw instanceof Int32Array)) {
              return { "pcmL": raw, "pcmR": raw, "fileSlug": "tap", "sampleRate": c.sr };
            }
            var pL = ((raw.pcmL || raw.pcm) || null);
            var pR = (raw.pcmR || pL);
            if (((!pL) || (!pL.length))) {
              return null;
            }
            return { "pcmL": pL, "pcmR": ((pR && (pR.length === pL.length)) ? pR : pL), "fileSlug": String((raw.fileSlug || "tap")), "sampleRate": Math.max(8000, cleanZero(Math.trunc((raw.sampleRate || c.sr)))) };
          }
          function transSyncLoopBtnDomCtx(c) {
            /* @dqf:L6916 [= MESH] */
            if ((!c.loopBtn)) {
              return;
            }
            var isOn = (c.loopActive === 1);
            var curTxt = String((c.loopBtn.textContent || ""));
            var hasGlyph = (curTxt.indexOf("\u27f3") >= 0);
            c.loopBtn.textContent = (isOn ? (hasGlyph ? "\u27f3 Loop: Live" : "Loop: Live") : (hasGlyph ? "\u27f3 Loop: Off" : "Loop: Off"));
            if (c.loopBtn.classList) {
              c.loopBtn.classList.toggle("active-lens", isOn);
            }
          }
          function transEmitStateCtx(c, actionName, extra) {
            /* @dqf:L6926 [= MESH] */
            var stFn = c.cfg.onStateChange;
            if (((typeof (stFn)) === "function")) {
              stFn({ "action": actionName, "loopActive": c.loopActive, "slabsPushed": c.slabsPushed, "loopCursor": c.loopCursor, "extra": (extra || null) });
            }
          }
          function transNotifyHotSpliceCtx(c) {
            /* @dqf:L6940 [= MESH] */
            if ((((c.loopActive === 1) && c.loopCurrentL) && (c.loopCurrentL.length > 0))) {
              c.loopSpliceOldL = c.loopCurrentL;
              c.loopSpliceOldR = (c.loopCurrentR || c.loopCurrentL);
              c.loopSpliceOldCursor = c.loopCursor;
              c.loopNeedsHotSplice = 1;
            }
          }
          function transStopLoopOnlyCtx(c) {
            /* @dqf:L6950 [= MESH] */
            c.loopActive = 0;
            if (c.loopTimerId) {
              uiClearInterval(c.loopTimerId);
              c.loopTimerId = 0;
            }
            if (c.loopStream) {
              uiSafeStreamStop(c.loopStream);
              c.loopStream = null;
            }
            c.loopCursor = 0;
            c.loopCurrentL = null;
            c.loopCurrentR = null;
            c.loopSpliceOldL = null;
            c.loopSpliceOldR = null;
            c.loopSpliceOldCursor = 0;
            c.loopNeedsHotSplice = 0;
            transSyncLoopBtnDomCtx(c);
          }
          function transStopCtx(c) {
            /* @dqf:L6971 [= MESH] */
            transStopLoopOnlyCtx(c);
            var isVerifyNow = (c.forceDryRun || Boolean(DQF.isVerifyPass && DQF.isVerifyPass()));
            var pcmPort = ((!isVerifyNow) ? pcmOpt.get() : null);
            if (((pcmPort && pcmPort.ops) && ((typeof (pcmPort.ops.stopAll)) === "function"))) {
              pcmPort.ops.stopAll();
            }
            transEmitStateCtx(c, "stop", null);
          }
          function transPumpLoopSlabsCtx(c) {
            /* @dqf:L6982 [= MESH] */
            if (((c.loopActive !== 1) || (!c.loopStream))) {
              return 0;
            }
            var fr = transResolveStereoFrameCtx(c);
            if ((!fr)) {
              return 0;
            }
            var bufL = fr.pcmL;
            var bufR = fr.pcmR;
            c.loopCurrentL = bufL;
            c.loopCurrentR = bufR;
            var n = bufL.length;
            var guardPumps = 0;
            var _wbCap_10 = 8, _wbCnt_10 = 0;
            while (((c.loopStream.isHeadless ? (guardPumps < 2) : (c.loopStream.queuedAheadMs() < ((c.loopNeedsHotSplice === 1) ? 340 : 220))) && (guardPumps < 4))) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              guardPumps = (guardPumps + 1);
              var slabL = new Int32Array(c.slabSamples);
              var slabR = new Int32Array(c.slabSamples);
              var doSplice = (((c.loopNeedsHotSplice === 1) && c.loopSpliceOldL) && (c.loopSpliceOldL.length > 0));
              var oldLen = (doSplice ? c.loopSpliceOldL.length : 1);
              for (var i = 0; i < c.slabSamples; i++) {
                if ((c.loopCursor >= n)) {
                  c.loopCursor = 0;
                }
                var sL = bufL[c.loopCursor];
                var sR = bufR[c.loopCursor];
                if ((doSplice && (i < c.spliceSamples))) {
                  var oIdx = ((c.loopSpliceOldCursor + i) % oldLen);
                  var oldL = c.loopSpliceOldL[oIdx];
                  var oldR = (c.loopSpliceOldR ? c.loopSpliceOldR[oIdx] : oldL);
                  sL = truncDivV3(((oldL * (c.spliceSamples - i)) + (sL * i)), c.spliceSamples);
                  sR = truncDivV3(((oldR * (c.spliceSamples - i)) + (sR * i)), c.spliceSamples);
                }
                slabL[i] = sL;
                slabR[i] = sR;
                c.loopCursor = (c.loopCursor + 1);
              }
              if (doSplice) {
                c.loopNeedsHotSplice = 0;
                c.loopSpliceOldL = null;
                c.loopSpliceOldR = null;
              }
              c.loopStream.pushSlabInt24(slabL, slabR);
              c.slabsPushed = (c.slabsPushed + 1);
              if (c.loopStream.isHeadless) {
                break;
              }
            }
            if ((guardPumps > 0)) {
              transEmitStateCtx(c, "pump", null);
            }
            return c.slabsPushed;
          }
          function onTransLoopTimer(frameIn) {
            /* @dqf:L7030 [= MESH] */
            transPumpLoopSlabsCtx((this));
          }
          function transToggleLoopCtx(c) {
            /* @dqf:L7033 [= MESH] */
            if ((c.loopActive === 1)) {
              transStopLoopOnlyCtx(c);
              transEmitStateCtx(c, "loop_off", null);
              return 0;
            }
            transStopCtx(c);
            var fr = transResolveStereoFrameCtx(c);
            if ((!fr)) {
              return 0;
            }
            c.loopCurrentL = fr.pcmL;
            c.loopCurrentR = fr.pcmR;
            c.loopActive = 1;
            c.loopCursor = 0;
            c.loopNeedsHotSplice = 0;
            var isVerifyLoop = (c.forceDryRun || Boolean(DQF.isVerifyPass && DQF.isVerifyPass()));
            var pcmPort = ((!isVerifyLoop) ? pcmOpt.get() : null);
            c.loopStream = (((pcmPort && pcmPort.ops) && ((typeof (pcmPort.ops.createInt24Stream)) === "function")) ? pcmPort.ops.createInt24Stream(fr.sampleRate) : transCreateHeadlessStreamStub());
            transSyncLoopBtnDomCtx(c);
            transPumpLoopSlabsCtx(c);
            if ((!c.loopStream.isHeadless)) {
              c.loopTimerId = uiSetInterval(c.onTimerBound, 45);
            }
            transEmitStateCtx(c, "loop_on", null);
            return 1;
          }
          function transPlayCtx(c) {
            /* @dqf:L7062 [= MESH] */
            if ((c.loopActive === 1)) {
              transNotifyHotSpliceCtx(c);
              transPumpLoopSlabsCtx(c);
              transEmitStateCtx(c, "loop_hot_splice", null);
              return true;
            }
            transStopCtx(c);
            var fr = transResolveStereoFrameCtx(c);
            if ((!fr)) {
              return false;
            }
            var isVerifyPlay = (c.forceDryRun || Boolean(DQF.isVerifyPass && DQF.isVerifyPass()));
            var pcmPort = ((!isVerifyPlay) ? pcmOpt.get() : null);
            if (((pcmPort && pcmPort.ops) && ((typeof (pcmPort.ops.playInt24)) === "function"))) {
              pcmPort.ops.playInt24(fr.pcmL, fr.pcmR, fr.sampleRate);
            }
            transEmitStateCtx(c, "play", null);
            return true;
          }
          function transExportWavCtx(c, optCustomFilename) {
            /* @dqf:L7082 [= MESH] */
            var fr = transResolveStereoFrameCtx(c);
            if ((!fr)) {
              return "";
            }
            var pcmPort = pcmOpt.get();
            var filePort = fileOpt.get();
            if ((((!pcmPort) || (!pcmPort.ops)) || ((typeof (pcmPort.ops.encodeWav24Bytes)) !== "function"))) {
              return "";
            }
            var packed = pcmPort.ops.encodeWav24Bytes(fr.pcmL, fr.pcmR, fr.sampleRate);
            c.lastExportBytes = ((packed && packed.wavBytes) ? packed.wavBytes.length : 0);
            var slugClean = (sanitizeUiSlug(fr.fileSlug, "_") || "tap");
            var fn = (optCustomFilename ? String(optCustomFilename) : (((c.filePrefix + "_") + slugClean) + ".wav"));
            if (((((filePort && filePort.ops) && ((typeof (filePort.ops.download)) === "function")) && packed) && packed.wavBytes)) {
              filePort.ops.download(fn, "audio/wav", packed.wavBytes);
            }
            transEmitStateCtx(c, "export_wav", fn);
            return fn;
          }
          function onTransPlayClick(frameIn) {
            /* @dqf:L7102 [= MESH] */
            transPlayCtx((this));
          }
          function onTransLoopClick(frameIn) {
            /* @dqf:L7105 [= MESH] */
            transToggleLoopCtx((this));
          }
          function onTransStopClick(frameIn) {
            /* @dqf:L7108 [= MESH] */
            transStopCtx((this));
          }
          function onTransAbClick(frameIn) {
            /* @dqf:L7111 [= MESH] */
            var c = (this);
            var abFn = c.cfg.onAb;
            if (((typeof (abFn)) === "function")) {
              abFn();
            }
          }
          function onTransExportClick(frameIn) {
            /* @dqf:L7118 [= MESH] */
            transExportWavCtx((this), "");
          }
          function transMethodPlay(frameIn) {
            /* @dqf:L7121 [= MESH] */
            return transPlayCtx((this)._ctx);
          }
          function transMethodStop(frameIn) {
            /* @dqf:L7124 [= MESH] */
            transStopCtx((this)._ctx);
          }
          function transMethodToggleLoop(frameIn) {
            /* @dqf:L7127 [= MESH] */
            return transToggleLoopCtx((this)._ctx);
          }
          function transMethodNotifySplice(frameIn) {
            /* @dqf:L7130 [= MESH] */
            transNotifyHotSpliceCtx((this)._ctx);
          }
          function transMethodPumpSlabs(frameIn) {
            /* @dqf:L7133 [= MESH] */
            return transPumpLoopSlabsCtx((this)._ctx);
          }
          function transMethodExportWav(optCustomFilename) {
            /* @dqf:L7136 [= MESH] */
            return transExportWavCtx((this)._ctx, optCustomFilename);
          }
          function transMethodGetState(frameIn) {
            /* @dqf:L7139 [= MESH] */
            var c = (this)._ctx;
            return { "loopActive": c.loopActive, "slabsPushed": c.slabsPushed, "loopCursor": c.loopCursor, "lastExportBytes": c.lastExportBytes };
          }
          function transMethodUnbind(frameIn) {
            /* @dqf:L7150 [= MESH] */
            var c = (this)._ctx;
            transStopLoopOnlyCtx(c);
            if ((c.playBtn && c.playBtn.removeEventListener)) {
              c.playBtn.removeEventListener("click", c.onPlayClick);
            }
            if ((c.loopBtn && c.loopBtn.removeEventListener)) {
              c.loopBtn.removeEventListener("click", c.onLoopClick);
            }
            if ((c.stopBtn && c.stopBtn.removeEventListener)) {
              c.stopBtn.removeEventListener("click", c.onStopClick);
            }
            if ((c.abBtn && c.abBtn.removeEventListener)) {
              c.abBtn.removeEventListener("click", c.onAbClick);
            }
            if ((c.exportBtn && c.exportBtn.removeEventListener)) {
              c.exportBtn.removeEventListener("click", c.onExportClick);
            }
          }
          function mountTransportStrip(opts) {
            /* @dqf:L7161 [= MESH] */
            assertKnownKeys("mountTransportStrip", opts, KEYS_TRANSPORT_STRIP);
            var cfg = (opts || {});
            var forceDryRun = Boolean(cfg.dryRun);
            var sr = Math.max(8000, cleanZero(Math.trunc((cfg.sampleRate || 48000))));
            var slabSamples = Math.max(512, cleanZero(Math.trunc((cfg.slabSamples || 4800))));
            var spliceSamples = Math.max(16, cleanZero(Math.trunc((cfg.spliceSamples || 96))));
            var filePrefix = String((cfg.filePrefix || "dqf_wave"));
            var box = (cfg.containerEl || null);
            var playBtn = (cfg.playBtn || null);
            var loopBtn = (cfg.loopBtn || null);
            var stopBtn = (cfg.stopBtn || null);
            var abBtn = (cfg.abBtn || null);
            var exportBtn = (cfg.exportBtn || null);
            if (((box && (!playBtn)) && uiHasDocument())) {
              box.setAttribute("data-dqf-bound", "1");
              var abHtml = (((typeof (cfg.onAb)) === "function") ? "<button type=\"button\" class=\"btn-latch mono\" data-dqf-bound=\"1\" data-trans-act=\"ab\">A/B Compare<\/button>" : "");
              uiDomSetHtml(box, (((((("<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;\">" + "<button type=\"button\" class=\"btn-pri mono\" data-dqf-bound=\"1\" data-trans-act=\"play\">Play<\/button>") + "<button type=\"button\" class=\"btn-sec mono\" data-dqf-bound=\"1\" data-trans-act=\"loop\">Loop: Off<\/button>") + "<button type=\"button\" class=\"btn-stop mono\" data-dqf-bound=\"1\" data-trans-act=\"stop\">Stop<\/button>") + abHtml) + "<button type=\"button\" class=\"btn-sec mono\" data-dqf-bound=\"1\" data-trans-act=\"export\">Export 24b .wav<\/button>") + "<\/div>"));
              playBtn = box.querySelector("[data-trans-act=\"play\"]");
              loopBtn = box.querySelector("[data-trans-act=\"loop\"]");
              stopBtn = box.querySelector("[data-trans-act=\"stop\"]");
              abBtn = box.querySelector("[data-trans-act=\"ab\"]");
              exportBtn = box.querySelector("[data-trans-act=\"export\"]");
            }
            var ctx = { "cfg": cfg, "forceDryRun": forceDryRun, "sr": sr, "slabSamples": slabSamples, "spliceSamples": spliceSamples, "filePrefix": filePrefix, "playBtn": playBtn, "loopBtn": loopBtn, "stopBtn": stopBtn, "abBtn": abBtn, "exportBtn": exportBtn, "loopActive": 0, "slabsPushed": 0, "loopStream": null, "loopTimerId": 0, "loopCursor": 0, "loopCurrentL": null, "loopCurrentR": null, "loopSpliceOldL": null, "loopSpliceOldR": null, "loopSpliceOldCursor": 0, "loopNeedsHotSplice": 0, "lastExportBytes": 0, "onTimerBound": null, "onPlayClick": null, "onLoopClick": null, "onStopClick": null, "onAbClick": null, "onExportClick": null };
            ctx.onTimerBound = onTransLoopTimer.bind(ctx);
            ctx.onPlayClick = onTransPlayClick.bind(ctx);
            ctx.onLoopClick = onTransLoopClick.bind(ctx);
            ctx.onStopClick = onTransStopClick.bind(ctx);
            ctx.onAbClick = onTransAbClick.bind(ctx);
            ctx.onExportClick = onTransExportClick.bind(ctx);
            if ((playBtn && playBtn.addEventListener)) {
              playBtn.addEventListener("click", ctx.onPlayClick);
            }
            if ((loopBtn && loopBtn.addEventListener)) {
              loopBtn.addEventListener("click", ctx.onLoopClick);
            }
            if ((stopBtn && stopBtn.addEventListener)) {
              stopBtn.addEventListener("click", ctx.onStopClick);
            }
            if ((abBtn && abBtn.addEventListener)) {
              abBtn.addEventListener("click", ctx.onAbClick);
            }
            if ((exportBtn && exportBtn.addEventListener)) {
              exportBtn.addEventListener("click", ctx.onExportClick);
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "play": transMethodPlay.bind(wrap), "stop": transMethodStop.bind(wrap), "toggleLoop": transMethodToggleLoop.bind(wrap), "notifyHotSplice": transMethodNotifySplice.bind(wrap), "pumpLoopSlabs": transMethodPumpSlabs.bind(wrap), "exportWav": transMethodExportWav.bind(wrap), "getState": transMethodGetState.bind(wrap), "unbind": transMethodUnbind.bind(wrap) };
          }
          function proofTransportGetBuf(frameIn) {
            /* @dqf:L7253 [= MESH] */
            var p = (this);
            return { "pcmL": (p.useAlt ? p.altWave : p.synthWave), "pcmR": p.synthWave, "fileSlug": "test" };
          }
          var helixSinQ64Ref = mathPort.ops.HELIX_SIN_Q64;
          var uiMemStore = Object.create(null);
          var activePinController = null;
          var activeFlashTimer = 0;
          var activeFlashBox = null;
          var activeTopoVerifyGuard = 0;
          var activeMountScope = null;
          function verifyCompiledBrick() {
            if ((stepUiTrigRev(stepUiTrigFwd(37)) !== 37)) {
              return false;
            }
            if (((((sin256(0) !== 0) || (sin256(64) !== 1024)) || (sin256(128) !== 0)) || (sin256(192) !== (-1024)))) {
              return false;
            }
            if ((((cos256(0) !== 1024) || (cos256(64) !== 0)) || (cos256(128) !== (-1024)))) {
              return false;
            }
            var pos = 180;
            var vel = 0;
            var guard = 0;
            var _wbCap_11 = 48, _wbCnt_11 = 0;
            while (((pos > 0) && (guard < 40))) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.ui_q64_trig: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              var s = stepSpringRecoil(pos, vel);
              pos = s[0];
              vel = s[1];
              guard = (guard + 1);
            }
            if (((pos !== 0) || (vel !== 0))) {
              return false;
            }
            var csv = formatDelimitedTable(["Id", "Expr"], [["R_A", "a, \"b\""]], ",");
            if ((csv !== "Id,Expr\r\nR_A,\"a, \"\"b\"\"\"")) {
              return false;
            }
            var tsv = formatDelimitedTable(["Id", "Note"], [["R_A", "line1\tline2\nline3"]], "\t");
            if ((tsv !== "Id\tNote\nR_A\tline1 line2 line3")) {
              return false;
            }
            var th = initTheme({ "storageKey": "", "defaultTheme": "obsidian", "enableShortcuts": false });
            var detachedToggle = th.toggle;
            if ((((th.getTheme() !== "obsidian") || (detachedToggle() !== "paper")) || (detachedToggle() !== "obsidian"))) {
              return false;
            }
            var orb = createOrbitViewport({ "initialYaw": 254, "initialPitch": 54, "maxPitch": 56, "enableKeys": false });
            var ang = orb.stepAngles(6, 10, true);
            if (((ang.yaw !== 4) || (ang.pitch !== 56))) {
              return false;
            }
            var detachedCam = orb.drawNow();
            var detachedCamProj = detachedCam.project;
            var ptDet = detachedCamProj(64, 0, 0);
            if ((((!Array.isArray(ptDet)) || (!Number.isInteger(ptDet[0]))) || (!Number.isInteger(ptDet[1])))) {
              return false;
            }
            var pg = mountPreloadGauge({ "ceilingBps": 4142 });
            var g1 = pg.update({ "loadBps": 2426, "streakTicks": 1, "taps": [4, (-8), 12, 16, 12, 8, 4, 0] });
            var g2 = pg.update({ "loadBps": 5858, "streakTicks": 3, "taps": [16, 16, 16, 16, 16, 16, 16, 16] });
            if (((((g1.overCeiling || g1.tripped135) || (!g2.overCeiling)) || (!g2.tripped135)) || (g2.barHeights.length !== 8))) {
              return false;
            }
            if ((g1.dcPair && ((!Number.isInteger(g1.dcPair[0])) || (!Number.isInteger(g1.dcPair[1]))))) {
              return false;
            }
            var r5Port = r5Opt.get();
            if ((r5Port && ((typeof (r5Port.encode)) === "function"))) {
              var sampleR5 = r5Port.encode([17, 4]);
              var strip = mountEccStrip({ "initialHex": sampleR5, "enableKeys": false });
              var fl = strip.stepFault(1);
              if (((!fl) || (fl.hex === sampleR5))) {
                return false;
              }
              var hl = strip.heal();
              if ((((!hl) || hl.alreadyValid) || (hl.hex !== sampleR5))) {
                return false;
              }
            }
            var vw = initViews({ "storageKey": "", "defaultView": "focus", "enableShortcuts": false });
            if (((((vw.getView() !== "focus") || (vw.cycleView() !== "studio")) || (vw.cycleView() !== "bench")) || (vw.cycleView() !== "focus"))) {
              return false;
            }
            if ((scoreFuzzyInt("elec", "Skin: Electrical") <= scoreFuzzyInt("elec", "Verify All Bricks"))) {
              return false;
            }
            if (((scoreFuzzyInt("#21", "#21 Source Text") < 500) || (scoreFuzzyInt("zzz", "Source Text") !== 0))) {
              return false;
            }
            if ((((((padPin2("7") !== "07") || (pinZoneFromNum(7) !== 0)) || (pinZoneFromNum(22) !== 1)) || (pinZoneFromNum(44) !== 2)) || (pinZoneFromNum(64) !== 3))) {
              return false;
            }
            var caughtBadOpt = false;
            try {
              initTheme({ "buttonId": "legacy_drift_test" });
            } catch (_e1) {
              caughtBadOpt = true;
            }
            if ((!caughtBadOpt)) {
              return false;
            }
            var topo = inspectWiringTopology("", false);
            if (((((((!topo) || (topo.brickCount < 1)) || (topo.rootCauses.length !== 0)) || (topo.mermaidFlowchart.indexOf("flowchart TD") !== 0)) || (!topo.signalAudit)) || (!topo.signalAudit.ok))) {
              return false;
            }
            var wsUndo = initWorkspaceUndo({ "rootEl": null, "enableShortcuts": false, "maxHistory": 16 });
            var lpCheck = lensOpt.get();
            if (lpCheck) {
              wsUndo.dispatchField("selGenrePreset", "pumpkins_dream", "grunge_seattle");
              wsUndo.dispatchFlag("chkKickDuck", false, true);
              wsUndo.dispatchTab("drums", "songs");
              if ((((wsUndo.historyDepth() !== 3) || (!wsUndo.canUndo())) || wsUndo.canRedo())) {
                return false;
              }
              var u1 = wsUndo.undo();
              var u2 = wsUndo.undo();
              var u3 = wsUndo.undo();
              if (((((((!u1) || (u1.tab !== "songs")) || (!u2)) || (u2.flags.chkKickDuck !== true)) || (!u3)) || (u3.fields.selGenrePreset !== "grunge_seattle"))) {
                return false;
              }
              if ((wsUndo.canUndo() || (wsUndo.redoDepth() !== 3))) {
                return false;
              }
              var r1 = wsUndo.redo();
              if (((!r1) || (r1.fields.selGenrePreset !== "pumpkins_dream"))) {
                return false;
              }
            } else if ((wsUndo.canUndo() || (wsUndo.historyDepth() !== 0))) {
              return false;
            }
            wsUndo.destroy();
            var pmHeadless = mountPageModules({ "rootEl": null, "pgSpec": { "archetype": 1, "cockpitCapIdx": 1, "shaperColsIdx": 1, "drawerPolicy": 0 }, "cartridgeSlots": [{ "slotId": "headless_pg1", "socketKind": "layout_shaper", "defaultBrickId": "dqf.page_cartridge", "basePin": 110 }] });
            if (((((!pmHeadless) || (pmHeadless.slotCount() !== 1)) || (!pmHeadless.getSlot("headless_pg1"))) || (!pmHeadless.audit().ok))) {
              return false;
            }
            var caughtBadPmKey = false;
            try {
              mountPageModules({ "unknownDriftKey": true });
            } catch (_e2) {
              caughtBadPmKey = true;
            }
            if ((!caughtBadPmKey)) {
              return false;
            }
            pmHeadless.unmount();
            if ((packDebugFeedbackSealHex([1, 0, 0, 0, 0, 0], false, false).indexOf("FBK1") !== 0)) {
              return false;
            }
            var fbkDescCheck = uiBusDescribe("dqf.feedback_seal");
            if ((fbkDescCheck && fbkDescCheck.uiSpec)) {
              var fbkSlot = mountCartridgeSlot({ "slotId": "headless_fbk", "socketKind": "telemetry_seal", "defaultBrickId": "dqf.feedback_seal", "basePin": 120 });
              var fbkHex0 = fbkSlot.getPatchHex();
              if ((fbkHex0.indexOf("FBK1") !== 0)) {
                return false;
              }
              var fbkHex1 = fbkSlot.setField("v0", 2, false);
              if (((fbkHex1 === fbkHex0) || (fbkHex1.indexOf("FBK1") !== 0))) {
                return false;
              }
              if (((fbkSlot.undo() !== fbkHex0) || (fbkSlot.redo() !== fbkHex1))) {
                return false;
              }
              if ((fbkSlot.resetDatum(false) !== fbkHex0)) {
                return false;
              }
              if (((!fbkSlot.loadPatchHex(fbkHex1, false)) || (fbkSlot.getPatchHex() !== fbkHex1))) {
                return false;
              }
              fbkSlot.unmount();
            }
            var fsDescCheck = uiBusDescribe("dqf.fourier_synth");
            if ((fsDescCheck && fsDescCheck.uiSpec)) {
              var srcSlot = mountCartridgeSlot({ "slotId": "headless_tap1_src", "socketKind": "pcm_source_int24", "defaultBrickId": "dqf.fourier_synth", "basePin": 130 });
              if ((srcSlot.getPatchHex() !== "FS101008D03")) {
                return false;
              }
              if ((srcSlot.setBrick("dqf.ref_amp", null, false) !== "dqf.fourier_synth")) {
                return false;
              }
              if (uiBusDescribe("dqf.rosetta_synth")) {
                if ((srcSlot.setBrick("dqf.rosetta_synth", null, false) !== "dqf.rosetta_synth")) {
                  return false;
                }
                var rsSlotHex = srcSlot.getPatchHex();
                if ((rsSlotHex.indexOf("RS1") !== 0)) {
                  return false;
                }
                if (((srcSlot.undo() !== "FS101008D03") || (srcSlot.redo() !== rsSlotHex))) {
                  return false;
                }
              }
              srcSlot.unmount();
            }
            if (((((sin16384UiQ10(0) !== 0) || (sin16384UiQ10(4096) !== 1024)) || (sin16384UiQ10(8192) !== 0)) || (sin16384UiQ10(12288) !== (-1024)))) {
              return false;
            }
            var synthTestWave = new Int32Array(8192);
            for (var wi = 0; wi < 8192; wi++) {
              var ph1 = (wi & 255);
              var ph2 = ((wi * 2) & 255);
              synthTestWave[wi] = ((sin256(ph1) * 1000) + (sin256(ph2) * 500));
            }
            var mScope = mountWaveMicroscope({ "defaultZoom": 2, "enableKeys": false, "sampleRate": 48000 });
            var cycOut = mScope.render(synthTestWave, null, { "hintFreqTenths": 1875 });
            if ((((!cycOut) || (cycOut.periodSamples < 250)) || (cycOut.periodSamples > 262))) {
              return false;
            }
            if (((cycOut.h2ToH1Permil < 420) || (cycOut.h2ToH1Permil > 580))) {
              return false;
            }
            if ((((mScope.cycleZoom() !== 1) || (mScope.cycleZoom() !== 0)) || (mScope.cycleZoom() !== 2))) {
              return false;
            }
            var caughtBadScopeKey = false;
            try {
              mountWaveMicroscope({ "badDriftOption": 1 });
            } catch (_e3) {
              caughtBadScopeKey = true;
            }
            if ((!caughtBadScopeKey)) {
              return false;
            }
            mScope.unbind();
            var altTestWave = new Int32Array(8192);
            for (var ai = 0; ai < 8192; ai++) {
              altTestWave[ai] = (sin256(((ai * 3) & 255)) * 900);
            }
            var tProofCtx = { "useAlt": false, "synthWave": synthTestWave, "altWave": altTestWave };
            var tStrip = mountTransportStrip({ "dryRun": true, "sampleRate": 48000, "getBuffer": proofTransportGetBuf.bind(tProofCtx) });
            tStrip.toggleLoop();
            if (((tStrip.getState().loopActive !== 1) || (tStrip.getState().slabsPushed < 1))) {
              return false;
            }
            var pushedBefore = tStrip.getState().slabsPushed;
            tProofCtx.useAlt = true;
            tStrip.notifyHotSplice();
            tStrip.pumpLoopSlabs();
            if ((tStrip.getState().slabsPushed <= pushedBefore)) {
              return false;
            }
            tStrip.stop();
            if ((tStrip.getState().loopActive !== 0)) {
              return false;
            }
            var caughtBadTransKey = false;
            try {
              mountTransportStrip({ "badTransportKey": true });
            } catch (_e4) {
              caughtBadTransKey = true;
            }
            if ((!caughtBadTransKey)) {
              return false;
            }
            tStrip.unbind();
            return true;
            return true;
          }
          var uiApi = {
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
            scoreFuzzyInt: scoreFuzzyInt,
            analyzeWaveHarmonics32: analyzeWaveHarmonics32,
            downloadCsv: downloadCsv,
            copyTsv: copyTsv,
            bindTableExport: bindTableExport,
            registerHeadlessVerify: registerHeadlessVerify,
            assertKnownKeys: assertKnownKeys,
            auditMount: auditMount,
            initTheme: initTheme,
            mountEccStrip: mountEccStrip,
            createOrbitViewport: createOrbitViewport,
            mountPreloadGauge: mountPreloadGauge,
            initViews: initViews,
            ensureAutoPins: ensureAutoPins,
            flashControl: flashControl,
            pinMap: pinMapPublic,
            initPinOverlay: initPinOverlay,
            initShortcuts: initShortcuts,
            bindDualLabels: bindDualLabels,
            initSelfDocSpring: initSelfDocSpring,
            mountFeedbackStrip: mountFeedbackStrip,
            inspectWiringTopology: inspectWiringTopology,
            probeAllSeams: probeAllSeams,
            initDebugInspector: initDebugInspector,
            beginMountScope: beginMountScope,
            mountCartridgeSlot: mountCartridgeSlot,
            mountPageModules: mountPageModules,
            initWorkspaceUndo: initWorkspaceUndo,
            mountWaveMicroscope: mountWaveMicroscope,
            mountTransportStrip: mountTransportStrip,
            HELIX_SIN_Q64: helixSinQ64Ref
          };
          _compiledOpsRef = uiApi;
          var _built = {
            stepFwd: stepUiTrigFwd,
            stepRev: stepUiTrigRev,
            verify: verifyCompiledBrick,
            ops: uiApi
          };
          return _built;
        }
      }, install_ui_studio);
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("ui", _compiledOpsRef);
    })();

    return DQF;
  }

  install_ui_studio._dqfInstallId = "install_ui_studio";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_studio);
  }
  if (root && root.DQF) {
    root.DQF.install_ui_studio = install_ui_studio;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_studio: install_ui_studio };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
