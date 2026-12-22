/* ============================================================================
 * @dqf/ui-lens (src/ui_lens.js) — Reversible Headless UI State & Patch Stepper
 * Implements the formal Interface (|) UI Lens SISO contract:
 *   stepFwd({ state, intent, project }) -> { state, receipt, patch }
 *   stepRev({ state, receipt })         -> prevState (0-snapshot delta unwind!)
 * Allows every UI panel/tab workflow to execute & verify 100% headlessly in
 * Node (`document === undefined`) while providing a thin declarative DOM patch
 * applier (`applyDomPatch(rootEl, patch)`) and multi-step S20-style undo store.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfUiLensModule(root) {
  "use strict";

  function install_ui_lens(DQF) {
    function cloneShallowMap(src) {
      var out = Object.create(null);
      if (!src || typeof src !== "object") return out;
      var keys = Object.keys(src);
      for (var i = 0; i < keys.length; i++) out[keys[i]] = src[keys[i]];
      return out;
    }

    function createLensDatum() {
      return {
        origin: [0, 0],
        rev: 0,
        tab: "main",
        view: "studio",
        fields: Object.create(null),
        flags: Object.create(null)
      };
    }

    function normalizeLensState(st) {
      var base = st && typeof st === "object" ? st : createLensDatum();
      return {
        origin: [0, 0],
        rev: Math.trunc(base.rev || 0),
        tab: String(base.tab || "main"),
        view: String(base.view || "studio"),
        fields: cloneShallowMap(base.fields),
        flags: cloneShallowMap(base.flags)
      };
    }

    function defaultProjectPatch(st) {
      var classToggle = Object.create(null);
      var flagKeys = Object.keys(st.flags);
      for (var i = 0; i < flagKeys.length; i++) {
        classToggle[flagKeys[i]] = Boolean(st.flags[flagKeys[i]]);
      }
      return {
        tab: st.tab,
        view: st.view,
        textById: Object.create(null),
        valueById: cloneShallowMap(st.fields),
        attrById: Object.create(null),
        classToggle: classToggle
      };
    }

    function stepLensFwd(bundle) {
      var prev = normalizeLensState(bundle && bundle.state);
      var intent = (bundle && bundle.intent) || { type: "NOOP" };
      var next = normalizeLensState(prev);
      var receipt = {
        type: String(intent.type || "NOOP"),
        prevRev: prev.rev,
        prevTab: null,
        prevView: null,
        fieldPrev: Object.create(null),
        fieldExisted: Object.create(null),
        flagPrev: Object.create(null),
        flagExisted: Object.create(null),
        fullPrev: null
      };

      var tp = receipt.type;
      if (tp === "SET_TAB") {
        receipt.prevTab = prev.tab;
        next.tab = String(intent.tab || prev.tab);
        next.rev = prev.rev + 1;
      } else if (tp === "SET_VIEW") {
        receipt.prevView = prev.view;
        next.view = String(intent.view || prev.view);
        next.rev = prev.rev + 1;
      } else if (tp === "SET_FIELD") {
        var fk = String(intent.key || "");
        receipt.fieldExisted[fk] = Object.prototype.hasOwnProperty.call(prev.fields, fk);
        receipt.fieldPrev[fk] = prev.fields[fk];
        next.fields[fk] = intent.value;
        next.rev = prev.rev + 1;
      } else if (tp === "TOGGLE_FLAG") {
        var gk = String(intent.key || "");
        receipt.flagExisted[gk] = Object.prototype.hasOwnProperty.call(prev.flags, gk);
        receipt.flagPrev[gk] = prev.flags[gk];
        next.flags[gk] = intent.value !== undefined ? Boolean(intent.value) : !prev.flags[gk];
        next.rev = prev.rev + 1;
      } else if (tp === "BATCH") {
        if (intent.tab !== undefined) {
          receipt.prevTab = prev.tab;
          next.tab = String(intent.tab);
        }
        if (intent.view !== undefined) {
          receipt.prevView = prev.view;
          next.view = String(intent.view);
        }
        if (intent.fields && typeof intent.fields === "object") {
          var bfk = Object.keys(intent.fields);
          for (var i = 0; i < bfk.length; i++) {
            var k1 = bfk[i];
            receipt.fieldExisted[k1] = Object.prototype.hasOwnProperty.call(prev.fields, k1);
            receipt.fieldPrev[k1] = prev.fields[k1];
            next.fields[k1] = intent.fields[k1];
          }
        }
        if (intent.flags && typeof intent.flags === "object") {
          var bgk = Object.keys(intent.flags);
          for (var j = 0; j < bgk.length; j++) {
            var k2 = bgk[j];
            receipt.flagExisted[k2] = Object.prototype.hasOwnProperty.call(prev.flags, k2);
            receipt.flagPrev[k2] = prev.flags[k2];
            next.flags[k2] = Boolean(intent.flags[k2]);
          }
        }
        next.rev = prev.rev + 1;
      } else if (tp === "RESET_DATUM") {
        receipt.fullPrev = prev;
        next = createLensDatum();
      }

      var projector = bundle && typeof bundle.project === "function" ? bundle.project : defaultProjectPatch;
      return {
        state: next,
        receipt: receipt,
        patch: projector(next)
      };
    }

    function stepLensRev(bundle) {
      var cur = normalizeLensState(bundle && bundle.state);
      var rc = bundle && bundle.receipt;
      if (!rc) return cur;
      if (rc.fullPrev) return normalizeLensState(rc.fullPrev);

      var prev = normalizeLensState(cur);
      prev.rev = rc.prevRev;
      if (rc.prevTab !== null && rc.prevTab !== undefined) prev.tab = rc.prevTab;
      if (rc.prevView !== null && rc.prevView !== undefined) prev.view = rc.prevView;

      var fKeys = Object.keys(rc.fieldExisted || {});
      for (var i = 0; i < fKeys.length; i++) {
        var fk = fKeys[i];
        if (rc.fieldExisted[fk]) prev.fields[fk] = rc.fieldPrev[fk];
        else delete prev.fields[fk];
      }
      var gKeys = Object.keys(rc.flagExisted || {});
      for (var j = 0; j < gKeys.length; j++) {
        var gk = gKeys[j];
        if (rc.flagExisted[gk]) prev.flags[gk] = rc.flagPrev[gk];
        else delete prev.flags[gk];
      }
      return prev;
    }

    function findByIdScoped(rootEl, id) {
      if (!id || typeof document === "undefined") return null;
      if (rootEl && rootEl !== document && typeof rootEl.querySelector === "function") {
        var esc = id.replace(/([^A-Za-z0-9_-])/g, "\\$1");
        return rootEl.querySelector("#" + esc);
      }
      return document.getElementById(id);
    }

    function applyDomPatch(rootEl, patch) {
      if (!patch || typeof document === "undefined") return 0;
      var mutations = 0;
      if (patch.textById) {
        var tk = Object.keys(patch.textById);
        for (var i = 0; i < tk.length; i++) {
          var elT = findByIdScoped(rootEl, tk[i]);
          if (elT) { elT.textContent = String(patch.textById[tk[i]]); mutations++; }
        }
      }
      if (patch.valueById) {
        var vk = Object.keys(patch.valueById);
        for (var j = 0; j < vk.length; j++) {
          var elV = findByIdScoped(rootEl, vk[j]);
          if (elV && "value" in elV) { elV.value = String(patch.valueById[vk[j]]); mutations++; }
        }
      }
      if (patch.attrById) {
        var ak = Object.keys(patch.attrById);
        for (var a = 0; a < ak.length; a++) {
          var elA = findByIdScoped(rootEl, ak[a]);
          var attrs = patch.attrById[ak[a]];
          if (elA && attrs && typeof attrs === "object") {
            var an = Object.keys(attrs);
            for (var n = 0; n < an.length; n++) {
              elA.setAttribute(an[n], String(attrs[an[n]]));
              mutations++;
            }
          }
        }
      }
      if (patch.classToggle) {
        var ck = Object.keys(patch.classToggle);
        for (var c = 0; c < ck.length; c++) {
          var pair = ck[c].split(":");
          var elC = findByIdScoped(rootEl, pair[0]);
          var cls = pair[1] || "active";
          if (elC && elC.classList) {
            elC.classList.toggle(cls, Boolean(patch.classToggle[ck[c]]));
            mutations++;
          }
        }
      }
      return mutations;
    }

    function createLensStore(opts) {
      var cfg = opts || {};
      var projector = typeof cfg.project === "function" ? cfg.project : defaultProjectPatch;
      var onSync = typeof cfg.onSync === "function" ? cfg.onSync : null;
      var maxDepth = Math.max(8, Math.trunc(cfg.maxHistory || 128));
      var rootEl = cfg.rootEl || null;
      var curState = normalizeLensState(typeof cfg.datum === "function" ? cfg.datum() : createLensDatum());
      var receiptStack = [];
      var redoIntentStack = [];

      return {
        getState: function () { return curState; },
        historyDepth: function () { return receiptStack.length; },
        redoDepth: function () { return redoIntentStack.length; },
        canUndo: function () { return receiptStack.length > 0; },
        canRedo: function () { return redoIntentStack.length > 0; },
        project: function () { return projector(curState); },
        dispatch: function (intent) {
          var res = stepLensFwd({ state: curState, intent: intent, project: projector });
          curState = res.state;
          receiptStack.push({ receipt: res.receipt, intent: intent });
          if (receiptStack.length > maxDepth) receiptStack.shift();
          redoIntentStack = [];
          if (rootEl) applyDomPatch(rootEl, res.patch);
          if (onSync) onSync(curState, "dispatch", res.receipt);
          return res;
        },
        undo: function () {
          if (!receiptStack.length) return curState;
          var entry = receiptStack.pop();
          redoIntentStack.push(entry.intent);
          curState = stepLensRev({ state: curState, receipt: entry.receipt });
          var patch = projector(curState);
          if (rootEl) applyDomPatch(rootEl, patch);
          if (onSync) onSync(curState, "undo", entry.receipt);
          return curState;
        },
        redo: function () {
          if (!redoIntentStack.length) return curState;
          var intent = redoIntentStack.pop();
          var res = stepLensFwd({ state: curState, intent: intent, project: projector });
          curState = res.state;
          receiptStack.push({ receipt: res.receipt, intent: intent });
          if (rootEl) applyDomPatch(rootEl, res.patch);
          if (onSync) onSync(curState, "redo", res.receipt);
          return curState;
        },
        resetDatum: function () {
          receiptStack = [];
          redoIntentStack = [];
          curState = normalizeLensState(typeof cfg.datum === "function" ? cfg.datum() : createLensDatum());
          if (rootEl) applyDomPatch(rootEl, projector(curState));
          if (onSync) onSync(curState, "reset", null);
          return curState;
        }
      };
    }

    DQF.defineBrick({
      id: "ui.lens",
      requires: [],
      legacyAlias: "uiLens",
      doc: {
        summary: "Headless reversible UI view-state stepper & declarative DOM patch applier.",
        in: "{ state, intent, reducer, project }",
        out: "{ state, receipt, patch: { textById, valueById, attrById, classToggle } }",
        guards: [
          "Keep stepFwd/stepRev 100% pure & DOM-free so state transitions verify identically in headless Node (document === undefined)."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          stepFwd: stepLensFwd,
          stepRev: stepLensRev,
          ops: {
            createDatum: createLensDatum,
            applyDomPatch: applyDomPatch,
            createStore: createLensStore
          },
          verify: function () {
            var store = createLensStore();
            var d0 = JSON.stringify(store.getState());
            store.dispatch({ type: "SET_TAB", tab: "widgets" });
            store.dispatch({ type: "SET_FIELD", key: "txInput", value: "open bypass valve" });
            store.dispatch({ type: "TOGGLE_FLAG", key: "chkBlind:active" });
            store.dispatch({ type: "BATCH", fields: { txInput: "bleed heat" }, view: "bench" });
            var d4 = JSON.stringify(store.getState());
            if (store.getState().tab !== "widgets" || store.getState().view !== "bench" || store.historyDepth() !== 4) {
              return false;
            }
            while (store.historyDepth() > 0) store.undo();
            if (JSON.stringify(store.getState()) !== d0 || store.redoDepth() !== 4) return false;
            while (store.redoDepth() > 0) store.redo();
            if (JSON.stringify(store.getState()) !== d4) return false;
            while (store.historyDepth() > 0) store.undo();
            return JSON.stringify(store.getState()) === d0;
          }
        };
      }
    }, install_ui_lens);

    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_lens);
  }
  if (root.DQF) root.DQF.install_ui_lens = install_ui_lens;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_lens: install_ui_lens };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
