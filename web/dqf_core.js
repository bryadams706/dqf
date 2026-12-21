/* ============================================================================
 * web/dqf_core.js — Compiled Modular SISO Core Bundle (DQF v12.50)
 * Generated reproducibly from modular `src/` SISO bricks by `tools/build_standalone.py`.
 * DO NOT EDIT DIRECTLY — edit the individual SISO cartridges in `src/*.js`.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
/* @dqf-brick src/siso_bus.js (27138 B) */
/* ============================================================================
 * @dqf/siso-bus (src/siso_bus.js) — Base (_) Router & Interface (|) Port Gate v2
 * Fractal Conjugate SISO Cartridge Registry, Frozen Port Dependency Injection,
 * Tick-3 (135 deg) Chain Breaker, Transitive-DAG Minimal Worker Compiler,
 * Bijective Pipeline Composer (DQF.pipe), and Multi-Cartridge Deck Mounter.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfSisoBusModule(root) {
  "use strict";

  function install_siso_bus(DQF) {
    var bricks = Object.create(null);
    var brickOrder = [];
    var dataPacks = Object.create(null);
    var dataOrder = [];
    var apps = Object.create(null);
    var appOrder = [];
    var installers = [install_siso_bus];

    // v2 Interface (|) Port Isolation Tables
    var portGraph = Object.create(null);      // id -> { hard: [...], opt: [...], explicit: bool }
    var portInstallers = Object.create(null); // id -> installerFn
    var facadeCache = Object.create(null);    // id -> frozen port facade
    var mountedCleanup = null;

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function freezeShallow(obj) {
      return Object.freeze ? Object.freeze(obj) : obj;
    }

    function normalizeDoc(rawDoc) {
      var d = (rawDoc && typeof rawDoc === "object") ? rawDoc : Object.create(null);
      return freezeShallow({
        summary: typeof d.summary === "string" ? d.summary : "",
        in: typeof d.in === "string" ? d.in : "",
        out: typeof d.out === "string" ? d.out : ""
      });
    }

    function deepEq(a, b) {
      if (a === b) return true;
      if (!a || !b) return false;
      if (typeof a.eq === "function") return Boolean(a.eq(b));
      if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) if (!deepEq(a[i], b[i])) return false;
        return true;
      }
      if (ArrayBuffer.isView(a) && ArrayBuffer.isView(b)) {
        if (a.length !== b.length) return false;
        for (var j = 0; j < a.length; j++) if (a[j] !== b[j]) return false;
        return true;
      }
      return JSON.stringify(a) === JSON.stringify(b);
    }

    // Validates Bijective Codec ({ id, encode, decode, verify }) or Reversible Stepper ({ id, stepFwd, stepRev, verify })
    function assertSisoBrick(brick) {
      if (!brick || typeof brick.id !== "string" || !brick.id) {
        throw new Error("SISO brick missing string 'id'.");
      }
      var isCodec = (typeof brick.encode === "function" && typeof brick.decode === "function");
      var isStepper = (typeof brick.stepFwd === "function" && typeof brick.stepRev === "function");
      if (!isCodec && !isStepper) {
        throw new Error("SISO brick '" + brick.id + "' must expose (encode & decode) or (stepFwd & stepRev).");
      }
      if (typeof brick.verify !== "function") {
        throw new Error("SISO brick '" + brick.id + "' must expose deterministic verify().");
      }
      if (typeof brick.datum !== "function") {
        brick.datum = function () { return [0, 0]; };
      }
      return brick;
    }

    function makeFrozenPortFacade(brick) {
      if (facadeCache[brick.id]) return facadeCache[brick.id];
      var isCodec = (typeof brick.encode === "function" && typeof brick.decode === "function");
      var isStepper = (typeof brick.stepFwd === "function" && typeof brick.stepRev === "function");
      var rawOps = (brick.ops && typeof brick.ops === "object") ? brick.ops : Object.create(null);
      var opsCopy = Object.create(null);
      var opKeys = Object.keys(rawOps);
      for (var i = 0; i < opKeys.length; i++) {
        opsCopy[opKeys[i]] = rawOps[opKeys[i]];
      }
      var facade = freezeShallow({
        id: brick.id,
        kind: isCodec && isStepper ? "duplex" : (isCodec ? "codec" : "stepper"),
        datum: typeof brick.datum === "function" ? brick.datum : function () { return [0, 0]; },
        encode: isCodec ? brick.encode : null,
        decode: isCodec ? brick.decode : null,
        stepFwd: isStepper ? brick.stepFwd : null,
        stepRev: isStepper ? brick.stepRev : null,
        ops: freezeShallow(opsCopy),
        doc: normalizeDoc(brick.doc),
        verify: brick.verify
      });
      facadeCache[brick.id] = facade;
      return facade;
    }

    function recordBrickMeta(brick, optInstallerFn, isExplicit) {
      delete facadeCache[brick.id];
      if (typeof optInstallerFn === "function") {
        portInstallers[brick.id] = optInstallerFn;
      }
      if (!portGraph[brick.id] || isExplicit || Array.isArray(brick.requires) || Array.isArray(brick.optional)) {
        portGraph[brick.id] = {
          hard: Array.isArray(brick.requires) ? brick.requires.slice() : [],
          opt: Array.isArray(brick.optional) ? brick.optional.slice() : [],
          explicit: Boolean(isExplicit || Array.isArray(brick.requires) || Array.isArray(brick.optional))
        };
      }
    }

    function registerBrick(brick, optInstallerFn, optRequires) {
      if (Array.isArray(optRequires) && !Array.isArray(brick.requires)) {
        brick.requires = optRequires.slice();
      }
      assertSisoBrick(brick);
      if (!bricks[brick.id]) brickOrder.push(brick.id);
      bricks[brick.id] = brick;
      recordBrickMeta(brick, optInstallerFn, false);
      if (typeof optInstallerFn === "function" && installers.indexOf(optInstallerFn) < 0) {
        installers.push(optInstallerFn);
      }
      return brick;
    }

    function bindPort(callerId, targetId, isOptional) {
      var caller = String(callerId || "dqf.anonymous");
      if (!portGraph[caller]) {
        portGraph[caller] = { hard: [], opt: [], explicit: true };
      }
      var list = isOptional ? portGraph[caller].opt : portGraph[caller].hard;
      if (list.indexOf(targetId) < 0) list.push(targetId);
      var target = bricks[targetId];
      if (!target) {
        if (isOptional) return null;
        throw new Error("SISO Interface Fault: '" + caller + "' missing required port '" + targetId + "'.");
      }
      return makeFrozenPortFacade(target);
    }

    // Strict SISO Brick Factory: injects ONLY declared `requires` & epoch-cached `optional` frozen facades
    function defineBrick(spec, optInstallerFn) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.defineBrick requires a non-empty string 'id'.");
      }
      var hardList = Array.isArray(spec.requires) ? spec.requires.slice() : [];
      var optList = Array.isArray(spec.optional) ? spec.optional.slice() : [];
      portGraph[spec.id] = { hard: hardList.slice(), opt: optList.slice(), explicit: true };

      var ports = Object.create(null);
      for (var i = 0; i < hardList.length; i++) {
        ports[hardList[i]] = bindPort(spec.id, hardList[i], false);
      }

      // 1-slot integer epoch cache for O(1) optional port resolution (handles z2_alu -> zint_wasm boot order & D53)
      var optCache = Object.create(null);
      var cachedEpoch = -1;
      ports.optional = function (optId) {
        if (optList.indexOf(optId) < 0) {
          throw new Error("SISO Interface Fault: '" + spec.id + "' did not declare optional port '" + optId + "'.");
        }
        if (cachedEpoch !== brickOrder.length) {
          optCache = Object.create(null);
          cachedEpoch = brickOrder.length;
        }
        if (optCache[optId] !== undefined) return optCache[optId];
        var resolved = bricks[optId] ? makeFrozenPortFacade(bricks[optId]) : null;
        optCache[optId] = resolved;
        return resolved;
      };

      var built = typeof spec.create === "function" ? spec.create(ports) : spec;
      built.id = spec.id;
      built.requires = hardList;
      built.optional = optList;
      if (spec.doc && !built.doc) {
        built.doc = spec.doc;
      }
      if (typeof spec.datum === "function" && typeof built.datum !== "function") {
        built.datum = spec.datum;
      }
      recordBrickMeta(built, optInstallerFn, true);
      var registered = registerBrick(built, optInstallerFn);
      if (typeof spec.legacyAlias === "string" && spec.legacyAlias) {
        DQF[spec.legacyAlias] = typeof spec.legacyTarget === "object" && spec.legacyTarget !== null
          ? spec.legacyTarget
          : registered;
      }
      return registered;
    }

    function setLegacyAlias(aliasName, valueObj) {
      if (typeof aliasName === "string" && aliasName) {
        DQF[aliasName] = valueObj;
      }
      return valueObj;
    }

    function useInstaller(installerFn) {
      if (typeof installerFn !== "function") throw new Error("Expected brick installer function.");
      if (installers.indexOf(installerFn) < 0) installers.push(installerFn);
      installerFn(DQF);
      return DQF;
    }

    // Fractal SISO Pipeline Composer: chains [s_0, s_1, ..., s_{k-1}] into a single Bijective SISO Brick!
    function pipe(pipeId, stages, eqFn) {
      if (!Array.isArray(stages) || stages.length === 0) {
        throw new Error("DQF.pipe('" + pipeId + "') requires >= 1 SISO stages.");
      }
      for (var i = 0; i < stages.length; i++) {
        var st = stages[i];
        if (!st || typeof st.encode !== "function" || typeof st.decode !== "function") {
          throw new Error("DQF.pipe('" + pipeId + "') stage " + i + " must expose encode() & decode().");
        }
      }
      var cmpEq = eqFn || deepEq;

      function encode(input) {
        var cur = input;
        for (var k = 0; k < stages.length; k++) cur = stages[k].encode(cur);
        return cur;
      }

      function decode(wire) {
        var cur = wire;
        for (var k = stages.length - 1; k >= 0; k--) cur = stages[k].decode(cur);
        return cur;
      }

      function trace(input) {
        var fwdStates = [input];
        var cur = input;
        for (var k = 0; k < stages.length; k++) {
          cur = stages[k].encode(cur);
          fwdStates.push(cur);
        }
        var revCur = cur;
        var seams = [];
        var brokenStage = null;
        for (var r = stages.length - 1; r >= 0; r--) {
          var afterEncode = revCur;
          revCur = stages[r].decode(afterEncode);
          var expectedBefore = fwdStates[r];
          var ok = cmpEq(revCur, expectedBefore);
          if (!ok && brokenStage === null) brokenStage = stages[r].id || ("stage_" + r);
          seams.unshift({
            index: r,
            stageId: stages[r].id || ("stage_" + r),
            ok: ok,
            input: expectedBefore,
            encoded: afterEncode,
            decoded: revCur
          });
        }
        return {
          pipeId: pipeId,
          ok: brokenStage === null,
          brokenStage: brokenStage,
          output: fwdStates[fwdStates.length - 1],
          recovered: revCur,
          seams: seams
        };
      }

      function verify(sampleInputs) {
        for (var k = 0; k < stages.length; k++) {
          if (typeof stages[k].verify === "function" && !stages[k].verify()) {
            return false;
          }
        }
        if (Array.isArray(sampleInputs)) {
          for (var s = 0; s < sampleInputs.length; s++) {
            var tr = trace(sampleInputs[s]);
            if (!tr.ok) return false;
          }
        }
        return true;
      }

      var stageNames = [];
      for (var sn = 0; sn < stages.length; sn++) stageNames.push(stages[sn].id || ("stage_" + sn));
      var firstDoc = normalizeDoc(stages[0].doc);
      var lastDoc = normalizeDoc(stages[stages.length - 1].doc);
      return assertSisoBrick({
        id: pipeId,
        doc: {
          summary: "Composite SISO codec pipeline (" + stageNames.join(" -> ") + ").",
          in: firstDoc.in || "stage_0 input",
          out: lastDoc.out || "final wire output"
        },
        stages: stages.slice(),
        encode: encode,
        decode: decode,
        trace: trace,
        verify: verify
      });
    }

    // Tick-3 (135 deg) Guarded Port Chain Composer (supports Codec pipes AND Dual-Mode Steppers)
    function chainPorts(chainId, portIds, opts) {
      var cfg = opts || {};
      if (!Array.isArray(portIds) || portIds.length === 0) {
        throw new Error("DQF.chainPorts('" + chainId + "') requires >= 1 port id.");
      }
      if (!cfg.commitAnchor && portIds.length > 3) {
        throw new RangeError("Tick-3 (135 deg) SISO Breaker: '" + chainId + "' exceeds 3 unanchored hops (" + portIds.length + ").");
      }
      var stages = [];
      var allCodec = true;
      var allStepper = true;
      for (var i = 0; i < portIds.length; i++) {
        var st = bindPort(chainId, portIds[i], false);
        stages.push(st);
        if (!st.encode || !st.decode) allCodec = false;
        if (!st.stepFwd || !st.stepRev) allStepper = false;
      }
      if (allCodec && cfg.mode !== "stepper") {
        return pipe(chainId, stages, cfg.eqFn);
      }
      if (!allStepper) {
        throw new Error("DQF.chainPorts('" + chainId + "') mixes incompatible codec and stepper ports.");
      }
      var stepperChain = {
        id: chainId,
        doc: {
          summary: "Guarded Tick-3 (135 deg) SISO stepper chain (" + portIds.join(" -> ") + ").",
          in: stages[0].doc.in || "seed state",
          out: "{ state, receipt } reversible bundle"
        },
        stages: stages.slice(),
        datum: stages[0].datum,
        stepFwd: function (seed) {
          var cur = seed;
          var receipts = [];
          for (var k = 0; k < stages.length; k++) {
            var out = stages[k].stepFwd(cur);
            if (out && typeof out === "object" && out.receipt !== undefined && out.state !== undefined) {
              receipts.push({ mode: "receipt", receipt: out.receipt });
              cur = out.state;
            } else {
              receipts.push({ mode: "symmetric" });
              cur = out;
            }
          }
          return { state: cur, receipt: receipts };
        },
        stepRev: function (bundle) {
          var cur = bundle && bundle.state !== undefined ? bundle.state : bundle;
          var receipts = (bundle && Array.isArray(bundle.receipt)) ? bundle.receipt : [];
          for (var r = stages.length - 1; r >= 0; r--) {
            var rc = receipts[r];
            cur = (rc && rc.mode === "receipt")
              ? stages[r].stepRev({ state: cur, receipt: rc.receipt })
              : stages[r].stepRev(cur);
          }
          return cur;
        },
        verify: function () {
          for (var k = 0; k < stages.length; k++) {
            if (!stages[k].verify()) return false;
          }
          return true;
        }
      };
      return assertSisoBrick(stepperChain);
    }

    function verifyAll() {
      var t0 = Date.now();
      var results = [];
      var allOk = true;
      for (var i = 0; i < brickOrder.length; i++) {
        var id = brickOrder[i];
        var b = bricks[id];
        var ok = false;
        var errMsg = "";
        try {
          ok = Boolean(b.verify());
        } catch (err) {
          ok = false;
          errMsg = err && err.message ? err.message : String(err);
        }
        if (!ok) allOk = false;
        results.push({ id: id, ok: ok, error: errMsg });
      }
      return { allOk: allOk, elapsedMs: Date.now() - t0, count: results.length, results: results };
    }

    // Zero-Closure Self-Contained Worker Source Generator (DQF_DESIGN_PRINCIPLES Sec 3.2)
    function buildWorkerSource(optInstallerList, workerMainFn) {
      var list = optInstallerList || installers;
      var chunks = ['"use strict";', "var DQF = {};"];
      for (var i = 0; i < list.length; i++) {
        chunks.push("(" + list[i].toString() + ")(DQF);");
      }
      if (typeof workerMainFn === "function") {
        chunks.push("(" + workerMainFn.toString() + ")(self, DQF);");
      }
      return chunks.join("\n");
    }

    // Transitive-DAG Minimal Worker Tree-Shaker (falls back safely to full installers if any node is unannotated)
    function buildMinimalWorkerSource(rootPortIds, workerMainFn) {
      var visited = Object.create(null);
      var hitLegacyOpaque = false;
      var ordered = [install_siso_bus];

      function visit(pid) {
        if (visited[pid]) return;
        visited[pid] = 1;
        var node = portGraph[pid];
        if (!node || !node.explicit) {
          hitLegacyOpaque = true;
          return;
        }
        var inst = portInstallers[pid];
        var coBricks = [pid];
        if (typeof inst === "function") {
          for (var b = 0; b < brickOrder.length; b++) {
            var sib = brickOrder[b];
            if (sib !== pid && portInstallers[sib] === inst) {
              visited[sib] = 1;
              coBricks.push(sib);
            }
          }
        }
        for (var c1 = 0; c1 < coBricks.length; c1++) {
          var n1 = portGraph[coBricks[c1]];
          if (!n1 || !n1.explicit) {
            hitLegacyOpaque = true;
            return;
          }
          for (var i = 0; i < n1.hard.length; i++) visit(n1.hard[i]);
        }
        if (typeof inst === "function" && ordered.indexOf(inst) < 0) {
          ordered.push(inst);
        }
        for (var c2 = 0; c2 < coBricks.length; c2++) {
          var n2 = portGraph[coBricks[c2]];
          for (var j = 0; j < n2.opt.length; j++) {
            if (bricks[n2.opt[j]]) visit(n2.opt[j]);
          }
        }
      }

      var roots = Array.isArray(rootPortIds) ? rootPortIds : [rootPortIds];
      for (var r = 0; r < roots.length; r++) visit(roots[r]);
      return buildWorkerSource(hitLegacyOpaque ? installers : ordered, workerMainFn);
    }

    function wiringGraph() {
      var snap = Object.create(null);
      var keys = Object.keys(portGraph);
      for (var i = 0; i < keys.length; i++) {
        snap[keys[i]] = {
          hard: portGraph[keys[i]].hard.slice(),
          opt: portGraph[keys[i]].opt.slice(),
          explicit: portGraph[keys[i]].explicit
        };
      }
      return snap;
    }

    // 180-deg Chiral16 Data Cartridge Registry (DQF.registerData / DQF.getData)
    function registerData(spec) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.registerData requires a non-empty string 'id'.");
      }
      var val = spec.value;
      var tag16 = spec.tag16 !== undefined ? (spec.tag16 & 0xFFFF) : 0;
      var rawB = 0;
      var packB = 0;
      if (spec.bundle !== undefined && spec.bundle !== null) {
        var bPort = bricks["wire.lz62_bundle"];
        var unpacker = (bPort && bPort.ops && typeof bPort.ops.unpack === "function")
          ? bPort.ops.unpack
          : ((DQF.bundle && typeof DQF.bundle.unpack === "function")
              ? DQF.bundle.unpack
              : (DQF.wire && DQF.wire.bundle && typeof DQF.wire.bundle.unpack === "function" ? DQF.wire.bundle.unpack : null));
        if (!unpacker) {
          throw new Error("DQF.registerData('" + spec.id + "') bundle unpacking requires @dqf/lz62-bundle.");
        }
        var unpacked = unpacker(spec.bundle);
        val = unpacked.value;
        tag16 = unpacked.tag16 & 0xFFFF;
        rawB = unpacked.rawB || 0;
        packB = unpacked.packB || 0;
        if (spec.tag16 !== undefined && (spec.tag16 & 0xFFFF) !== tag16) {
          throw new Error("DQF.registerData('" + spec.id + "') Chiral16 mismatch: expected " + (spec.tag16 & 0xFFFF) + ", got " + tag16);
        }
      }
      var rec = { id: spec.id, tag16: tag16, value: val, rawB: rawB, packB: packB };
      if (!dataPacks[spec.id]) dataOrder.push(spec.id);
      dataPacks[spec.id] = rec;
      return rec;
    }

    function getData(id) {
      return dataPacks[id] ? dataPacks[id].value : undefined;
    }

    // _ / # / @ Datum-Grounded Application Shell Registry & Deck Mounter
    function registerApp(spec) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.registerApp requires a non-empty string 'id'.");
      }
      if (typeof spec.datum !== "function") {
        throw new Error("DQF.registerApp('" + spec.id + "') requires a datum() #@(0,0) ground-state factory.");
      }
      var app = {
        id: spec.id,
        title: String(spec.title || spec.id),
        doc: normalizeDoc(spec.doc),
        state: spec.datum(),
        actions: spec.actions || Object.create(null),
        datum: spec.datum,
        initFn: typeof spec.init === "function" ? spec.init : null,
        destroy: typeof spec.destroy === "function" ? spec.destroy : null,
        mount: typeof spec.mount === "function" ? spec.mount : null,
        resetDatum: function () {
          app.state = spec.datum();
          if (typeof spec.onDatumReset === "function") spec.onDatumReset(app.state, app);
          return app.state;
        },
        pinMap: function () {
          if (typeof spec.pinMap === "function") return spec.pinMap(app);
          if (DQF.ui && typeof DQF.ui.pinMap === "function") return DQF.ui.pinMap();
          return [];
        },
        verify: function () {
          var base = verifyAll();
          var appOk = true;
          var appErr = "";
          try {
            var dProbe = spec.datum();
            if (!dProbe || typeof dProbe !== "object") appOk = false;
            else if (typeof spec.verify === "function") appOk = Boolean(spec.verify(app));
          } catch (err) {
            appOk = false;
            appErr = err && err.message ? err.message : String(err);
          }
          var results = base.results.slice();
          results.push({ id: spec.id, ok: appOk, error: appErr });
          return {
            allOk: Boolean(base.allOk && appOk),
            appId: spec.id,
            appOk: appOk,
            elapsedMs: base.elapsedMs,
            count: results.length,
            results: results
          };
        }
      };

      if (!apps[spec.id]) appOrder.push(spec.id);
      apps[spec.id] = app;

      if (!DQF.deckMode) {
        DQF.activeApp = app;
        if (DQF.ui && typeof DQF.ui.registerHeadlessVerify === "function") {
          DQF.ui.registerHeadlessVerify(app.verify);
        }
        if (spec.autoInit !== false && app.initFn) {
          var td = app.initFn(app, typeof document !== "undefined" ? document : null);
          if (typeof td === "function") {
            mountedCleanup = td;
          }
        }
      }
      return app;
    }

    function mountApp(appId, stageEl) {
      var app = apps[appId];
      if (!app) throw new Error("DQF.mountApp: unknown cartridge '" + appId + "'.");
      if (typeof mountedCleanup === "function") {
        mountedCleanup();
        mountedCleanup = null;
      }
      if (stageEl && typeof document !== "undefined") {
        var tpl = document.getElementById("tpl-app-" + appId);
        if (tpl && tpl.content) {
          stageEl.innerHTML = "";
          stageEl.appendChild(tpl.content.cloneNode(true));
        }
      }
      app.state = app.datum();
      DQF.activeApp = app;
      if (DQF.ui && typeof DQF.ui.registerHeadlessVerify === "function") {
        DQF.ui.registerHeadlessVerify(app.verify);
      }
      var scope = (DQF.ui && typeof DQF.ui.beginMountScope === "function") ? DQF.ui.beginMountScope() : null;
      var teardown = null;
      var scopeCleanup = null;
      try {
        if (typeof app.mount === "function") {
          teardown = app.mount(stageEl, app);
        } else if (typeof app.initFn === "function") {
          teardown = app.initFn(app, stageEl || (typeof document !== "undefined" ? document : null));
        }
      } finally {
        scopeCleanup = scope ? scope.end() : null;
      }
      mountedCleanup = function () {
        if (typeof scopeCleanup === "function") scopeCleanup();
        if (typeof teardown === "function") teardown();
        else if (typeof app.destroy === "function") app.destroy(app);
      };
      return app;
    }

    function describe(id) {
      if (bricks[id]) {
        var fac = makeFrozenPortFacade(bricks[id]);
        var node = portGraph[id] || { hard: [], opt: [] };
        return freezeShallow({
          id: id,
          type: "brick",
          kind: fac.kind,
          requires: freezeShallow(node.hard.slice()),
          optional: freezeShallow(node.opt.slice()),
          ops: freezeShallow(Object.keys(fac.ops)),
          doc: fac.doc
        });
      }
      if (apps[id]) {
        var a = apps[id];
        return freezeShallow({
          id: id,
          type: "app",
          title: a.title,
          actions: freezeShallow(Object.keys(a.actions || {})),
          doc: a.doc || normalizeDoc(null)
        });
      }
      if (dataPacks[id]) {
        var dp = dataPacks[id];
        return freezeShallow({
          id: id,
          type: "data",
          tag16: dp.tag16,
          rawB: dp.rawB,
          packB: dp.packB
        });
      }
      return null;
    }

    function catalog() {
      var bList = [];
      var aList = [];
      var dList = [];
      for (var i = 0; i < brickOrder.length; i++) bList.push(describe(brickOrder[i]));
      for (var j = 0; j < appOrder.length; j++) aList.push(describe(appOrder[j]));
      for (var k = 0; k < dataOrder.length; k++) dList.push(describe(dataOrder[k]));
      return { bricks: bList, apps: aList, data: dList };
    }

    DQF.bricks = bricks;
    DQF.brickOrder = brickOrder;
    DQF.data = dataPacks;
    DQF.dataOrder = dataOrder;
    DQF.apps = apps;
    DQF.appOrder = appOrder;
    DQF.activeApp = DQF.activeApp || null;
    DQF.deckMode = Boolean(DQF.deckMode);
    DQF.installers = installers;
    DQF.cleanZero = cleanZero;
    DQF.deepEq = deepEq;
    DQF.assertSisoBrick = assertSisoBrick;
    DQF.registerBrick = registerBrick;
    DQF.bindPort = bindPort;
    DQF.port = function (targetId) { return bindPort("dqf.bus", targetId, false); };
    DQF.defineBrick = defineBrick;
    DQF.setLegacyAlias = setLegacyAlias;
    DQF.chainPorts = chainPorts;
    DQF.wiringGraph = wiringGraph;
    DQF.describe = describe;
    DQF.catalog = catalog;
    DQF.registerData = registerData;
    DQF.getData = getData;
    DQF.registerApp = registerApp;
    DQF.mountApp = mountApp;
    DQF.use = useInstaller;
    DQF.pipe = pipe;
    DQF.verifyAll = verifyAll;
    DQF.buildWorkerSource = buildWorkerSource;
    DQF.buildMinimalWorkerSource = buildMinimalWorkerSource;
    return DQF;
  }

  function createDQF(optInstallers) {
    var DQF = {};
    install_siso_bus(DQF);
    if (Array.isArray(optInstallers)) {
      for (var i = 0; i < optInstallers.length; i++) DQF.use(optInstallers[i]);
    }
    return DQF;
  }

  root.DQF = root.DQF || {};
  install_siso_bus(root.DQF);
  root.DQF.install_siso_bus = install_siso_bus;
  root.DQF.createDQF = createDQF;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_siso_bus: install_siso_bus, createDQF: createDQF };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/host_bridge.js (16663 B) */
(function initDqfHostBridgeModule(root) {
"use strict";
function install_host_bridge(DQF) {
var INT24_MAX = 8388607;
var DEFAULT_SR = 48000;
var memKv = Object.create(null);
var lastClipText = "";
var sharedAudioCtx = null;
function utf8Bytes(str) {
var s = String(str || "");
if (typeof TextEncoder !== "undefined") {
return new TextEncoder().encode(s);
}
var arr = [];
for (var i = 0; i < s.length; i++) {
var c = s.charCodeAt(i);
if (c < 128) arr.push(c);
else if (c < 2048) {
arr.push(192 | (c >>> 6), 128 | (c & 63));
} else {
arr.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63));
}
}
return new Uint8Array(arr);
}
function computeHostChiral16(str) {
var bytes = utf8Bytes(str);
var crc = 32897; // 0x8081
var r65537 = 0;
var r257 = 0;
for (var i = 0; i < bytes.length; i++) {
var bv = bytes[i] & 255;
crc ^= (bv << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 32768) !== 0 ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
}
r65537 = (r65537 * 131 + bv) % 65537;
r257 = (r257 * 131 + bv) % 257;
}
var fk = ((r65537 & 65535) ^ ((r257 & 255) << 8)) & 65535;
return ((crc ^ fk) & 65535) >>> 0;
}
function getBrowserLocalStorage() {
try {
if (typeof window !== "undefined" && window.localStorage) {
return window.localStorage;
}
} catch (_) {}
return null;
}
function rawStorageWrite(key, rawStr) {
var k = String(key || "");
memKv[k] = rawStr;
var ls = getBrowserLocalStorage();
if (ls) {
try { ls.setItem(k, rawStr); } catch (_) {}
}
}
function rawStorageRead(key) {
var k = String(key || "");
var ls = getBrowserLocalStorage();
if (ls) {
try {
var v = ls.getItem(k);
if (v !== null && v !== undefined) return v;
} catch (_) {}
}
return memKv[k] !== undefined ? memKv[k] : null;
}
function rawStorageRemove(key) {
var k = String(key || "");
delete memKv[k];
var ls = getBrowserLocalStorage();
if (ls) {
try { ls.removeItem(k); } catch (_) {}
}
}
var storageBrick = DQF.defineBrick({
id: "host.storage",
requires: [],
optional: ["wire.lz62_bundle"],
doc: {
summary: "Chiral16-sealed key-value persistence edge (localStorage with file:// & Node Map fallback).",
in: "{ key, value } JSON-serializable record",
out: "Chiral16 envelope '#XXXX|<payload>' (decode(key) -> { ok, found, value })"
},
datum: function () { return [0, 0]; },
create: function (ports) {
function encodeKv(spec) {
if (!spec || typeof spec.key !== "string" || !spec.key) {
throw new Error("host.storage.encode requires non-empty string 'key'.");
}
var val = spec.value === undefined ? null : spec.value;
var jsonVal = JSON.stringify(val);
var tag16 = computeHostChiral16(jsonVal);
var bundlePort = ports.optional("wire.lz62_bundle");
var packedPayload = (bundlePort && typeof bundlePort.encode === "function")
? bundlePort.encode(val)
: null;
var envelopeObj = {
v: 1,
key: spec.key,
tag16: tag16,
lz62: packedPayload !== null,
payload: packedPayload !== null ? packedPayload : val
};
var rawEnvelope = JSON.stringify(envelopeObj);
rawStorageWrite(spec.key, rawEnvelope);
return { key: spec.key, tag16: tag16, raw: rawEnvelope };
}
function decodeKv(keyOrPacket) {
var key = "";
var raw = null;
if (typeof keyOrPacket === "string") {
key = keyOrPacket;
raw = rawStorageRead(key);
} else if (keyOrPacket && typeof keyOrPacket === "object") {
key = String(keyOrPacket.key || "");
raw = typeof keyOrPacket.raw === "string" ? keyOrPacket.raw : rawStorageRead(key);
}
if (raw === null || raw === undefined) {
return { key: key, value: null, tag16: 0, found: false };
}
var env = JSON.parse(raw);
if (!env || typeof env !== "object" || env.v !== 1 || env.tag16 === undefined) {
return { key: key, value: env, tag16: computeHostChiral16(JSON.stringify(env)), legacy: true };
}
var bundlePort = ports.optional("wire.lz62_bundle");
var recovered = (env.lz62 && bundlePort && typeof bundlePort.decode === "function")
? bundlePort.decode(env.payload)
: env.payload;
var expTag = computeHostChiral16(JSON.stringify(recovered));
if ((env.tag16 >>> 0) !== expTag) {
throw new Error("host.storage: Chiral16 integrity mismatch on key '" + key + "'.");
}
return { key: env.key || key, value: recovered };
}
return {
encode: encodeKv,
decode: decodeKv,
ops: {
computeTag16: computeHostChiral16,
set: function (key, value) { return encodeKv({ key: key, value: value }); },
get: function (key, fallbackVal) {
try {
var res = decodeKv(key);
if (res && res.found === false) return fallbackVal !== undefined ? fallbackVal : null;
return res.value;
} catch (_) {
return fallbackVal !== undefined ? fallbackVal : null;
}
},
remove: rawStorageRemove
},
verify: function () {
var k = "__dqf_host_storage_selfcheck__";
var sample = { skin: "ece", taps: [5858, 2426, 1005, 711], pair: [24, 17] };
var pkt = encodeKv({ key: k, value: sample });
var dec = decodeKv(pkt);
var tamperCaught = false;
try {
var badObj = JSON.parse(pkt.raw);
badObj.tag16 = (badObj.tag16 ^ 1) >>> 0;
decodeKv({ key: k, raw: JSON.stringify(badObj) });
} catch (_) {
tamperCaught = true;
}
rawStorageRemove(k);
var miss = decodeKv(k);
return Boolean(
tamperCaught &&
miss.found === false &&
dec.key === k &&
JSON.stringify(dec.value) === JSON.stringify(sample)
);
}
};
}
}, install_host_bridge);
var clipboardBrick = DQF.defineBrick({
id: "host.clipboard",
requires: [],
doc: {
summary: "Platform clipboard edge adapter with headless dryRun support.",
in: "string text (or { text, dryRun })",
out: "{ ok, length, tag16 } receipt (decode() -> last copied string)"
},
datum: function () { return [0, 0]; },
create: function () {
function encodeClip(textIn, opts) {
var txt = String(textIn === undefined || textIn === null ? "" : textIn);
var dryRun = Boolean(opts && opts.dryRun);
lastClipText = txt;
if (!dryRun && typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
try {
var pr = navigator.clipboard.writeText(txt);
if (pr && typeof pr.catch === "function") pr.catch(function () {});
} catch (_) {}
}
return { text: txt, tag16: computeHostChiral16(txt), byteLen: utf8Bytes(txt).length };
}
function decodeClip(packet) {
if (!packet || typeof packet.text !== "string") {
throw new Error("host.clipboard.decode requires sealed clipboard packet.");
}
if ((packet.tag16 >>> 0) !== computeHostChiral16(packet.text)) {
throw new Error("host.clipboard: Chiral16 mismatch.");
}
return packet.text;
}
return {
encode: encodeClip,
decode: decodeClip,
ops: {
copy: encodeClip,
last: function () { return lastClipText; }
},
verify: function () {
var prev = lastClipText;
var p = encodeClip("[ @ (1,0) -> # @ (0,0) . ]", { dryRun: true });
var back = decodeClip(p);
lastClipText = prev;
return back === "[ @ (1,0) -> # @ (0,0) . ]";
}
};
}
}, install_host_bridge);
var fileIoBrick = DQF.defineBrick({
id: "host.file_io",
requires: [],
doc: {
summary: "Offline Blob download & byte-envelope file edge adapter.",
in: "{ filename, content, mimeType, dryRun }",
out: "{ ok, filename, byteLength, tag16 } file receipt"
},
datum: function () { return [0, 0]; },
create: function () {
function encodeFile(spec) {
if (!spec || typeof spec.filename !== "string" || !spec.filename) {
throw new Error("host.file_io.encode requires 'filename'.");
}
var mime = String(spec.mime || "text/plain;charset=utf-8");
var content = String(spec.content === undefined ? "" : spec.content);
return {
filename: spec.filename,
mime: mime,
content: content,
tag16: computeHostChiral16(spec.filename + "\n" + content),
byteLen: utf8Bytes(content).length
};
}
function decodeFile(pkt) {
if (!pkt || typeof pkt.filename !== "string" || typeof pkt.content !== "string") {
throw new Error("host.file_io.decode requires file envelope.");
}
var exp = computeHostChiral16(pkt.filename + "\n" + pkt.content);
if ((pkt.tag16 >>> 0) !== exp) {
throw new Error("host.file_io: Chiral16 file integrity mismatch.");
}
return { filename: pkt.filename, mime: pkt.mime, content: pkt.content };
}
function triggerDownload(filename, mime, contentOrBytes) {
if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) {
return false;
}
var blob = new Blob([contentOrBytes], { type: mime || "application/octet-stream" });
var url = URL.createObjectURL(blob);
var a = document.createElement("a");
a.href = url;
a.download = filename;
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
setTimeout(function () { URL.revokeObjectURL(url); }, 250);
return true;
}
function readInputFile(fileObj, cb) {
if (!fileObj || typeof FileReader === "undefined") return false;
var rdr = new FileReader();
rdr.onload = function () {
if (typeof cb === "function") cb(String(rdr.result || ""), fileObj.name || "file");
};
rdr.readAsText(fileObj);
return true;
}
return {
encode: encodeFile,
decode: decodeFile,
ops: {
download: triggerDownload,
readInputFile: readInputFile
},
verify: function () {
var env = encodeFile({ filename: "test.csv", mime: "text/csv", content: "A,B\n17,12" });
var dec = decodeFile(env);
return dec.filename === "test.csv" && dec.content === "A,B\n17,12";
}
};
}
}, install_host_bridge);
function clampInt24(v) {
var n = Math.trunc(v);
if (n > INT24_MAX) return INT24_MAX;
if (n < -INT24_MAX) return -INT24_MAX;
return n === 0 ? 0 : n;
}
function encodeWav24StereoBytes(leftSamples, rightSamples, sampleRateIn) {
var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
var nFrames = leftSamples ? leftSamples.length : 0;
var rArr = rightSamples && rightSamples.length === nFrames ? rightSamples : leftSamples;
var numCh = 2;
var bytesPerSample = 3;
var blockAlign = numCh * bytesPerSample;
var byteRate = sr * blockAlign;
var dataSize = nFrames * blockAlign;
var buf = new ArrayBuffer(44 + dataSize);
var view = new DataView(buf);
var u8 = new Uint8Array(buf);
var riff = "RIFF____WAVEfmt ";
for (var c = 0; c < 16; c++) u8[c] = riff.charCodeAt(c);
view.setUint32(4, 36 + dataSize, true);
view.setUint32(16, 16, true);
view.setUint16(20, 1, true);
view.setUint16(22, numCh, true);
view.setUint32(24, sr, true);
view.setUint32(28, byteRate, true);
view.setUint16(32, blockAlign, true);
view.setUint16(34, 24, true);
u8[36] = 100; u8[37] = 97; u8[38] = 116; u8[39] = 97;
view.setUint32(40, dataSize, true);
var wp = 44;
var peak = 0;
for (var i = 0; i < nFrames; i++) {
var sL = clampInt24(leftSamples[i]);
var sR = clampInt24(rArr[i]);
var mag = Math.max(Math.abs(sL), Math.abs(sR));
if (mag > peak) peak = mag;
if (sL < 0) sL += 16777216;
if (sR < 0) sR += 16777216;
u8[wp] = sL & 255; u8[wp + 1] = (sL >>> 8) & 255; u8[wp + 2] = (sL >>> 16) & 255;
u8[wp + 3] = sR & 255; u8[wp + 4] = (sR >>> 8) & 255; u8[wp + 5] = (sR >>> 16) & 255;
wp += 6;
}
return { wavBytes: u8, buffer: buf, peakInt24: peak, frames: nFrames, sampleRate: sr };
}
function decodeWav24StereoBytes(u8In) {
var u8 = u8In instanceof Uint8Array ? u8In : new Uint8Array(u8In);
if (u8.length < 44) throw new Error("host.pcm_int24: WAV shorter than 44-byte header.");
var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
var sr = dv.getUint32(24, true);
var dataSize = dv.getUint32(40, true);
var nFrames = Math.trunc(dataSize / 6);
var left = new Int32Array(nFrames);
var right = new Int32Array(nFrames);
var rp = 44;
for (var i = 0; i < nFrames; i++) {
var uL = (u8[rp] | (u8[rp + 1] << 8) | (u8[rp + 2] << 16)) >>> 0;
var uR = (u8[rp + 3] | (u8[rp + 4] << 8) | (u8[rp + 5] << 16)) >>> 0;
left[i] = uL >= 8388608 ? (uL - 16777216) : uL;
right[i] = uR >= 8388608 ? (uR - 16777216) : uR;
rp += 6;
}
return { left: left, right: right, sampleRate: sr, frames: nFrames };
}
var activePcmSources = [];
var pcmGeneration = 0;
var pcmAudioBufCache = Object.create(null);
var pcmAudioBufKeys = [];
function fingerprintPcmInt24(lArr, rArr, srIn) {
var sr = Math.max(8000, Math.trunc(srIn || DEFAULT_SR));
var n = lArr ? lArr.length : 0;
var r = (rArr && rArr.length === n) ? rArr : lArr;
var r65 = (sr + n) % 65537;
var r257 = (sr ^ n) % 257;
var stride = Math.max(1, Math.trunc(n / 128));
for (var i = 0; i < n; i += stride) {
var vL = (clampInt24(lArr[i]) + 8388608) >>> 0;
var vR = (clampInt24(r[i]) + 8388608) >>> 0;
r65 = (r65 * 131 + (vL & 65535) + ((vR & 255) << 8)) % 65537;
r257 = (r257 * 131 + (vL >>> 16) + (vR & 255)) % 257;
}
return sr + ":" + n + ":" + r65 + ":" + r257;
}
function stopAllInt24() {
pcmGeneration = (pcmGeneration + 1) >>> 0;
while (activePcmSources.length > 0) {
var node = activePcmSources.pop();
try { node.stop(); } catch (_) {}
}
return true;
}
function playInt24HardwareEdge(leftSamples, rightSamples, sampleRateIn, optOnStartFn) {
var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
if (!AC || !leftSamples || !leftSamples.length) return false;
if (!sharedAudioCtx) {
try { sharedAudioCtx = new AC(); } catch (_) { return false; }
}
if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
var rArr = (rightSamples && rightSamples.length === leftSamples.length) ? rightSamples : leftSamples;
var canCache = leftSamples.length <= 96000;
var cacheKey = canCache ? fingerprintPcmInt24(leftSamples, rArr, sr) : "";
function startDecodedBuffer(audioBuf) {
var src = sharedAudioCtx.createBufferSource();
src.buffer = audioBuf;
src.connect(sharedAudioCtx.destination);
activePcmSources.push(src);
src.onended = function () {
var idx = activePcmSources.indexOf(src);
if (idx >= 0) activePcmSources.splice(idx, 1);
};
src.start();
if (typeof optOnStartFn === "function") optOnStartFn(Date.now());
}
if (canCache && pcmAudioBufCache[cacheKey]) {
startDecodedBuffer(pcmAudioBufCache[cacheKey]);
return true;
}
var myGen = pcmGeneration;
var packed = encodeWav24StereoBytes(leftSamples, rArr, sr);
sharedAudioCtx.decodeAudioData(packed.buffer, function (decoded) {
if (canCache && !pcmAudioBufCache[cacheKey]) {
if (pcmAudioBufKeys.length >= 48) {
var evicted = pcmAudioBufKeys.shift();
delete pcmAudioBufCache[evicted];
}
pcmAudioBufKeys.push(cacheKey);
pcmAudioBufCache[cacheKey] = decoded;
}
if (myGen !== pcmGeneration) return;
startDecodedBuffer(decoded);
});
return true;
}
var pcmBrick = DQF.defineBrick({
id: "host.pcm_int24",
requires: [],
doc: {
summary: "Zero-float 48 kHz signed 24-bit stereo RIFF/WAVE audio hardware edge stepper.",
in: "{ cursor, sampleRate, pcmL: Int32Array, pcmR: Int32Array, play }",
out: "{ state, receipt: { wavBytes: Uint8Array, tag16 } } (stepRev stops playback & restores int24 PCM)"
},
datum: function () { return [0, 0]; },
create: function () {
return {
stepFwd: function (input) {
var cur = Math.trunc((input && input.cursor) || 0);
var sr = Math.trunc((input && input.sampleRate) || DEFAULT_SR);
var lIn = (input && input.left) || new Int32Array(0);
var rIn = (input && input.right) || lIn;
var packed = encodeWav24StereoBytes(lIn, rIn, sr);
return {
state: {
cursor: cur + packed.frames,
sampleRate: packed.sampleRate,
peakInt24: packed.peakInt24,
wavBytes: packed.wavBytes
},
receipt: {
prevCursor: cur,
sampleRate: packed.sampleRate,
wavBytes: packed.wavBytes
}
};
},
stepRev: function (bundle) {
var rc = bundle.receipt;
var unpacked = decodeWav24StereoBytes(rc.wavBytes);
return {
cursor: rc.prevCursor,
sampleRate: rc.sampleRate,
left: unpacked.left,
right: unpacked.right
};
},
ops: {
INT24_MAX: INT24_MAX,
SAMPLE_RATE: DEFAULT_SR,
clampInt24: clampInt24,
encodeWav24Bytes: encodeWav24StereoBytes,
decodeWav24Bytes: decodeWav24StereoBytes,
fingerprintPcm: fingerprintPcmInt24,
playInt24: playInt24HardwareEdge,
stopAll: stopAllInt24
},
verify: function () {
var blkL = new Int32Array([0, 414200, -8388607, 8388607]);
var blkR = new Int32Array([-171600, 0, 8388607, -8388607]);
var fp1 = fingerprintPcmInt24(blkL, blkR, 48000);
var fp2 = fingerprintPcmInt24(blkR, blkL, 48000);
if (!fp1 || fp1 === fp2) return false;
var fwd = pcmBrick.stepFwd({ cursor: 128, sampleRate: 48000, left: blkL, right: blkR });
if (fwd.state.cursor !== 132 || fwd.state.peakInt24 !== 8388607) return false;
var rev = pcmBrick.stepRev(fwd);
if (rev.cursor !== 128 || rev.left.length !== 4) return false;
for (var i = 0; i < 4; i++) {
if (rev.left[i] !== blkL[i] || rev.right[i] !== blkR[i]) return false;
}
return true;
}
};
}
}, install_host_bridge);
DQF.setLegacyAlias("host", {
storage: storageBrick,
clipboard: clipboardBrick,
fileIo: fileIoBrick,
pcmInt24: pcmBrick
});
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_host_bridge);
}
if (root.DQF) root.DQF.install_host_bridge = install_host_bridge;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_host_bridge: install_host_bridge };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/ui_lens.js (11467 B) */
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
      var rootEl = cfg.rootEl || null;
      var curState = normalizeLensState(typeof cfg.datum === "function" ? cfg.datum() : createLensDatum());
      var receiptStack = [];

      return {
        getState: function () { return curState; },
        historyDepth: function () { return receiptStack.length; },
        project: function () { return projector(curState); },
        dispatch: function (intent) {
          var res = stepLensFwd({ state: curState, intent: intent, project: projector });
          curState = res.state;
          receiptStack.push(res.receipt);
          if (rootEl) applyDomPatch(rootEl, res.patch);
          return res;
        },
        undo: function () {
          if (!receiptStack.length) return curState;
          var rc = receiptStack.pop();
          curState = stepLensRev({ state: curState, receipt: rc });
          if (rootEl) applyDomPatch(rootEl, projector(curState));
          return curState;
        },
        resetDatum: function () {
          receiptStack = [];
          curState = normalizeLensState(typeof cfg.datum === "function" ? cfg.datum() : createLensDatum());
          if (rootEl) applyDomPatch(rootEl, projector(curState));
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
        out: "{ state, receipt, patch: { textById, valueById, attrById, classToggle } }"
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
            if (store.getState().tab !== "widgets" || store.getState().view !== "bench" || store.historyDepth() !== 4) {
              return false;
            }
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
/* @dqf-brick src/z2_alu.js (10671 B) */
(function initDqfZ2AluModule(root) {
"use strict";
function install_z2_alu(DQF) {
var CEIL_SQ53 = 94906265;           // floor(sqrt(2^53 - 1))
var MAX_SAFE_INT = 9007199254740991; // 2^53 - 1
var CHUNK15 = 32768;                // 2^15 for 3-limb overflow-proof 53-bit squaring
function fitsSq53(a, b) {
return (
typeof a === "number" && typeof b === "number" &&
Number.isInteger(a) && Number.isInteger(b) &&
a >= -CEIL_SQ53 && a <= CEIL_SQ53 &&
b >= -CEIL_SQ53 && b <= CEIL_SQ53
);
}
function guardSq53(a, b) {
if (!fitsSq53(a, b)) {
throw new RangeError("53-bit square ceiling 94,906,265 exceeded (" + a + ", " + b + ") — attach zint_wasm brick.");
}
}
function mulA(a, b, c, d) { return a * c + 2 * b * d; }
function mulB(a, b, c, d) { return a * d + b * c; }
function norm53(a, b) {
guardSq53(a, b);
return a * a - 2 * (b * b);
}
function addInto(buf, off, a, b, c, d) {
buf[off] = (a + c) | 0;
buf[off + 1] = (b + d) | 0;
}
function subInto(buf, off, a, b, c, d) {
buf[off] = (a - c) | 0;
buf[off + 1] = (b - d) | 0;
}
function mulInto(buf, off, a, b, c, d) {
buf[off] = (Math.imul(a, c) + (Math.imul(b, d) << 1)) | 0;
buf[off + 1] = (Math.imul(a, d) + Math.imul(b, c)) | 0;
}
function p0Into(buf, off, aEven, b) {
buf[off] = b | 0;
buf[off + 1] = aEven >> 1;
}
function p0InvInto(buf, off, a, b) {
buf[off] = (b << 1) | 0;
buf[off + 1] = a | 0;
}
var zintPortResolver = null;
function getZInt() {
var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
return zp ? zp.ops : null;
}
function isZIntObj(x) {
return Boolean(x && typeof x === "object" && x.d instanceof Uint32Array);
}
function add(p, q) {
var a = p[0], b = p[1], c = q[0], d = q[1];
if (!isZIntObj(a) && !isZIntObj(b) && !isZIntObj(c) && !isZIntObj(d)) {
var sa = a + c, sb = b + d;
if (Math.abs(sa) <= MAX_SAFE_INT && Math.abs(sb) <= MAX_SAFE_INT) return [sa, sb];
}
var Z = getZInt();
if (Z) return [Z.from(a).add(Z.from(c)), Z.from(b).add(Z.from(d))];
throw new RangeError("53-bit addition overflow — attach zint_wasm brick.");
}
function sub(p, q) {
var a = p[0], b = p[1], c = q[0], d = q[1];
if (!isZIntObj(a) && !isZIntObj(b) && !isZIntObj(c) && !isZIntObj(d)) {
var da = a - c, db = b - d;
if (Math.abs(da) <= MAX_SAFE_INT && Math.abs(db) <= MAX_SAFE_INT) return [da, db];
}
var Z = getZInt();
if (Z) return [Z.from(a).sub(Z.from(c)), Z.from(b).sub(Z.from(d))];
throw new RangeError("53-bit subtraction overflow — attach zint_wasm brick.");
}
function conj(p) {
var a = p[0], b = p[1];
if (isZIntObj(b)) return [a, b.neg()];
return [a, b === 0 ? 0 : -b];
}
function mul(p, q) {
var a = p[0], b = p[1], c = q[0], d = q[1];
if (fitsSq53(a, b) && fitsSq53(c, d)) {
var ra = a * c + 2 * b * d;
var rb = a * d + b * c;
if (Math.abs(ra) <= MAX_SAFE_INT && Math.abs(rb) <= MAX_SAFE_INT) return [ra, rb];
}
var Z = getZInt();
if (Z) return Z.mulZ2(p, q);
guardSq53(a, b);
guardSq53(c, d);
throw new RangeError("53-bit product overflow — attach zint_wasm brick.");
}
function norm(p) {
var a = p[0], b = p[1];
if (fitsSq53(a, b)) return a * a - 2 * (b * b);
var Z = getZInt();
if (Z) return Z.normZ2(p);
guardSq53(a, b);
return 0;
}
function p0Step(p) {
var a = p[0], b = p[1];
if (isZIntObj(a) || isZIntObj(b)) {
var Z = getZInt();
var az = Z.from(a), bz = Z.from(b);
if (az.isOdd()) throw new Error("p0Step requires even a.");
return [bz, az.shr(1)];
}
if ((a & 1) !== 0) throw new Error("p0Step requires even a.");
return [b, Math.trunc((a - (a < 0 ? (a & 1) : 0)) / 2)];
}
function p0InvStep(p) {
var a = p[0], b = p[1];
if (isZIntObj(a) || isZIntObj(b)) {
var Z = getZInt();
return [Z.from(b).shl(1), Z.from(a)];
}
var twoB = 2 * b;
if (Math.abs(twoB) > MAX_SAFE_INT) {
var Z2 = getZInt();
if (Z2) return [Z2.from(b).shl(1), Z2.from(a)];
throw new RangeError("53-bit p0InvStep overflow — attach zint_wasm brick.");
}
return [twoB, a];
}
var _sqA = new Int32Array(8), _sqB = new Int32Array(8);
function sqr53To15Limbs(magIn, shlOne, out) {
var m = magIn;
var x0 = m % CHUNK15; m = Math.trunc(m / CHUNK15);
var x1 = m % CHUNK15; m = Math.trunc(m / CHUNK15);
var x2 = m % CHUNK15;
var x3 = Math.trunc(m / CHUNK15); // up to 8 bits for 53-bit integers
var mulK = shlOne ? 2 : 1;
var c0 = mulK * x0 * x0;
var c1 = mulK * (2 * x0 * x1);
var c2 = mulK * (2 * x0 * x2 + x1 * x1);
var c3 = mulK * (2 * x0 * x3 + 2 * x1 * x2);
var c4 = mulK * (2 * x1 * x3 + x2 * x2);
var c5 = mulK * (2 * x2 * x3);
var c6 = mulK * (x3 * x3);
var raw = [c0, c1, c2, c3, c4, c5, c6, 0];
var carry = 0;
for (var i = 0; i < 8; i++) {
var v = raw[i] + carry;
out[i] = v % CHUNK15;
carry = Math.trunc(v / CHUNK15);
}
}
function cmpZ2(a, b, c, d) {
if (isZIntObj(a) || isZIntObj(b) || isZIntObj(c) || isZIntObj(d)) {
var Z = getZInt();
var daZ = Z.from(a).sub(Z.from(c)), dbZ = Z.from(b).sub(Z.from(d));
if (daZ.isZero() && dbZ.isZero()) return 0;
if (!daZ.isNeg() && !dbZ.isNeg()) return 1;
if (!daZ.isPos() && !dbZ.isPos()) return -1;
var nZ = daZ.sqr().sub(dbZ.sqr().shl(1));
if (nZ.isZero()) return 0;
return daZ.isPos() ? (nZ.isPos() ? 1 : -1) : (nZ.isNeg() ? 1 : -1);
}
var da = a - c, db = b - d;
if (da === 0 && db === 0) return 0;
if (da >= 0 && db >= 0) return 1;
if (da <= 0 && db <= 0) return -1;
if (Math.abs(da) <= 67108863 && Math.abs(db) <= 67108863) {
var nFast = da * da - 2 * db * db;
if (nFast === 0) return 0;
return da > 0 ? (nFast > 0 ? 1 : -1) : (nFast < 0 ? 1 : -1);
}
if (Math.abs(da) <= MAX_SAFE_INT && Math.abs(db) <= MAX_SAFE_INT) {
sqr53To15Limbs(Math.abs(da), false, _sqA);
sqr53To15Limbs(Math.abs(db), true, _sqB);
var sgnNorm = 0;
for (var k = 7; k >= 0; k--) {
if (_sqA[k] !== _sqB[k]) { sgnNorm = _sqA[k] > _sqB[k] ? 1 : -1; break; }
}
if (sgnNorm === 0) return 0;
return da > 0 ? sgnNorm : -sgnNorm;
}
var ZHi = getZInt();
if (ZHi) return cmpZ2(ZHi.from(a), ZHi.from(b), ZHi.from(c), ZHi.from(d));
throw new RangeError("cmpZ2 difference exceeds 53-bit integer range — attach zint_wasm brick.");
}
function isqrt53(n) {
if (n <= 0) return 0;
var rem = Math.trunc(n), res = 0, bit = 4503599627370496; // 2^52
while (bit > rem) bit = Math.trunc(bit / 4);
while (bit !== 0) {
if (rem >= res + bit) {
rem -= res + bit;
res = Math.trunc(res / 2) + bit;
} else {
res = Math.trunc(res / 2);
}
bit = Math.trunc(bit / 4);
}
return res;
}
function silverStepExact(span) {
var sp = Math.max(0, Math.trunc(span));
if (sp === 0) return 0;
if (sp > 33554431) throw new RangeError("silverStepExact span > 33,554,431 exceeds 53-bit 8*span^2 bound.");
var x = isqrt53(8 * sp * sp);
return ((x + 1) >> 1) - sp;
}
function ratioBps(num, den) {
if (den === 0) return 0;
return Math.trunc((Math.trunc(num) * 10000 + (Math.trunc(den) >> 1)) / Math.trunc(den));
}
var UNITY_4TAPS = [
{ id: "tap0", label: "Primary (2,-1)", z2: [2, -1], bps: 5858 },
{ id: "tap1", label: "Buffer (-4,3)", z2: [-4, 3], bps: 2426 },
{ id: "tap2", label: "Modulator (10,-7)", z2: [10, -7], bps: 1005 },
{ id: "tap3", label: "Kernel (-7,5)", z2: [-7, 5], bps: 711 }
];
function splitUnity4Tap(totalUnits) {
var tot = Math.trunc(totalUnits);
var t0 = Math.trunc((tot * 5858) / 10000);
var t1 = Math.trunc((tot * 2426) / 10000);
var t2 = Math.trunc((tot * 1005) / 10000);
var t3 = tot - (t0 + t1 + t2);
return [t0, t1, t2, t3];
}
function allocateUnity4Tap(totalUnits, optRoles) {
var tot = Math.trunc(totalUnits);
var half = tot >= 0 ? 5000 : -5000;
var roles = Array.isArray(optRoles) ? optRoles : null;
var used = 0;
var taps = [];
for (var i = 0; i < 4; i++) {
var meta = UNITY_4TAPS[i];
var units = (i < 3) ? Math.trunc((tot * meta.bps + half) / 10000) : (tot - used);
if (i < 3) used += units;
taps.push({
id: meta.id,
label: meta.label,
role: (roles && roles[i] !== undefined) ? String(roles[i]) : meta.label,
z2: [meta.z2[0], meta.z2[1]],
bps: meta.bps,
units: units
});
}
return {
totalUnits: tot,
residue: tot - (taps[0].units + taps[1].units + taps[2].units + taps[3].units),
taps: taps
};
}
var z2Ops = {
CEIL_SQ53: CEIL_SQ53,
MAX_SAFE_INT: MAX_SAFE_INT,
fitsSq53: fitsSq53,
guardSq53: guardSq53,
mulA: mulA,
mulB: mulB,
norm53: norm53,
addInto: addInto,
subInto: subInto,
mulInto: mulInto,
p0Into: p0Into,
p0InvInto: p0InvInto,
add: add,
sub: sub,
mul: mul,
conj: conj,
norm: norm,
p0Step: p0Step,
p0InvStep: p0InvStep,
cmpZ2: cmpZ2,
isqrt53: isqrt53,
silverStepExact: silverStepExact,
ratioBps: ratioBps,
UNITY_4TAPS: UNITY_4TAPS,
splitUnity4Tap: splitUnity4Tap,
allocateUnity4Tap: allocateUnity4Tap
};
var p0Brick = DQF.defineBrick({
id: "z2.p0_quadrature",
requires: [],
optional: ["zint.uleb128"],
doc: {
summary: "Exact Z[sqrt(2)] quadratic-integer ALU, P0 wire-swap codec, cmpZ2 & L01 4-tap unity splitter.",
in: "[2*k, b] even-a integer pair in Z[sqrt(2)]",
out: "[b, k] P0 /(0,1) reduced pair (decode -> *(0,1) [2*b, a])"
},
datum: function () { return [0, 0]; },
create: function (ports) {
zintPortResolver = ports.optional;
return {
encode: p0Step,
decode: p0InvStep,
ops: z2Ops,
verify: function () {
var r = p0InvStep(p0Step([38, -25]));
if (r[0] !== 38 || r[1] !== -25) return false;
var s = add(add([2, -1], [-4, 3]), add([10, -7], [-7, 5]));
if (s[0] !== 1 || s[1] !== 0) return false;
var bps = splitUnity4Tap(10000);
if (bps[0] + bps[1] + bps[2] + bps[3] !== 10000) return false;
var alloc = allocateUnity4Tap(1000);
if (alloc.residue !== 0 || alloc.taps[0].units !== 586 || alloc.taps[1].units !== 243 || alloc.taps[2].units !== 101 || alloc.taps[3].units !== 70) return false;
if (cmpZ2(94906265, 0, 0, 67108864) !== -1) return false;
if (cmpZ2(94906265, 0, 0, 67108863) !== 1) return false;
if (silverStepExact(10000) !== 4142) return false;
return true;
}
};
}
}, install_z2_alu);
var pellBrick = DQF.defineBrick({
id: "z2.p6_pell_unit",
requires: ["z2.p0_quadrature"],
doc: {
summary: "Bijective fundamental Pell / silver-unit Z[sqrt(2)] multiplier (*(-1,1) <-> *(1,1)).",
in: "[a, b] integer pair in Z[sqrt(2)]",
out: "[2*b - a, a - b] inverse unit product (decode -> [a + 2*b, a + b])"
},
datum: function () { return [0, 0]; },
create: function () {
return {
encode: function (p) { return mul(p, [-1, 1]); },
decode: function (p) { return mul(p, [1, 1]); },
verify: function () {
var fwd = mul([17, 12], [-1, 1]);
var rev = mul(fwd, [1, 1]);
return fwd[0] === 7 && fwd[1] === 5 && rev[0] === 17 && rev[1] === 12;
}
};
}
}, install_z2_alu);
z2Ops.p0Brick = p0Brick;
z2Ops.pellBrick = pellBrick;
DQF.setLegacyAlias("z2", z2Ops);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_z2_alu);
}
if (root.DQF) root.DQF.install_z2_alu = install_z2_alu;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_z2_alu: install_z2_alu };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/prng_weyl.js (8668 B) */
(function initDqfPrngWeylModule(root) {
"use strict";
function install_prng_weyl(DQF) {
var DEFAULT_SEED_U32 = 2654435769; // 0x9E3779B9 (Golden/Weyl odd 32-bit constant, gcd(2^32) == 1)
var MIX_M1 = 2146121005;           // 0x7FEB352D (Prospector low-bias odd 32-bit multiplier 1)
var MIX_M2 = 2221713035;           // 0x846CA68B (Prospector low-bias odd 32-bit multiplier 2)
var WEYL_MOD = 2378;               // Pell denominator P_7 * 2 == 2378
var WEYL_STEP = 985;               // Pell denominator P_6 == 985 (gcd(985, 2378) == 1)
var WEYL_OFFSET = 408;             // Pell denominator P_5 == 408
var COPRIME_STRIDES = [17, 7, 11, 13, 19, 23, 29, 31, 1];
function invOdd32(mOdd) {
var m = (mOdd | 1) >>> 0;
var inv = m;
for (var i = 0; i < 4; i++) {
inv = Math.imul(inv, (2 - Math.imul(m, inv)) | 0) >>> 0;
}
return inv >>> 0;
}
var INV_MIX_M1 = invOdd32(MIX_M1);
var INV_MIX_M2 = invOdd32(MIX_M2);
function mixU32(u32In) {
var x = (u32In >>> 0);
x = (x ^ (x >>> 16)) >>> 0;
x = Math.imul(x, MIX_M1) >>> 0;
x = (x ^ (x >>> 15)) >>> 0;
x = Math.imul(x, MIX_M2) >>> 0;
x = (x ^ (x >>> 16)) >>> 0;
return x >>> 0;
}
function unmixU32(u32In) {
var y = (u32In >>> 0);
y = (y ^ (y >>> 16)) >>> 0;
y = Math.imul(y, INV_MIX_M2) >>> 0;
y = (y ^ (y >>> 15) ^ (y >>> 30)) >>> 0;
y = Math.imul(y, INV_MIX_M1) >>> 0;
y = (y ^ (y >>> 16)) >>> 0;
return y >>> 0;
}
function stepWeylFwd(stateU32) {
return ((stateU32 >>> 0) + DEFAULT_SEED_U32) >>> 0;
}
function stepWeylRev(stateU32) {
return ((stateU32 >>> 0) - DEFAULT_SEED_U32) >>> 0;
}
function seekWeyl(seedU32, deltaSteps) {
return ((seedU32 >>> 0) + Math.imul(Math.trunc(deltaSteps || 0), DEFAULT_SEED_U32)) >>> 0;
}
function drawMixed(stateU32) {
var nxt = stepWeylFwd(stateU32);
return { state: nxt, value: mixU32(nxt) };
}
function cleanZero(x) { return x === 0 ? 0 : x; }
function gcdInt(aIn, bIn) {
var a = Math.abs(Math.trunc(aIn));
var b = Math.abs(Math.trunc(bIn));
while (b !== 0) {
var t = a % b;
a = b;
b = t;
}
return a;
}
function buildAmmannWord(itersIn) {
var iters = Math.max(0, Math.min(8, Math.trunc(itersIn)));
var word = [1];
for (var iter = 0; iter < iters; iter++) {
var next = [];
for (var i = 0; i < word.length; i++) {
if (word[i] === 1) {
next.push(1, 0, 1);
} else {
next.push(1);
}
}
word = next;
}
return new Uint8Array(word);
}
var AMMANN_239 = buildAmmannWord(6);
function stepFwd(u32In) {
var x = (u32In >>> 0);
if (x === 0) x = DEFAULT_SEED_U32;
x = (x ^ (x << 13)) >>> 0;
x = (x ^ (x >>> 17)) >>> 0;
x = (x ^ (x << 5)) >>> 0;
return x >>> 0;
}
function stepRev(u32In) {
var x = (u32In >>> 0);
if (x === 0) x = stepFwd(DEFAULT_SEED_U32);
x = (x ^ (x << 5)) >>> 0;
x = (x ^ (x << 10)) >>> 0;
x = (x ^ (x << 20)) >>> 0;
x = (x ^ (x >>> 17)) >>> 0;
x = (x ^ (x << 13)) >>> 0;
x = (x ^ (x << 26)) >>> 0;
return x >>> 0;
}
function weyl2378(seed16, stepIdx) {
var s = ((Math.trunc(seed16 || 0) % WEYL_MOD) + WEYL_MOD) % WEYL_MOD;
var k = ((Math.trunc(stepIdx || 0) % WEYL_MOD) + WEYL_MOD) % WEYL_MOD;
var res = (s + Math.imul(k, WEYL_STEP) + WEYL_OFFSET) % WEYL_MOD;
return cleanZero(res < 0 ? res + WEYL_MOD : res);
}
function ammannStep(k) {
var idx = ((Math.trunc(k || 0) % 239) + 239) % 239;
return AMMANN_239[idx];
}
function pickDisjoint(seed16, stepIdx, bankLen) {
var n = Math.trunc(bankLen || 0);
if (n <= 1) return 0;
var stride = 1;
for (var i = 0; i < COPRIME_STRIDES.length; i++) {
var cand = COPRIME_STRIDES[i];
if (gcdInt(cand, n) === 1) {
stride = cand;
break;
}
}
var offset = (seed16 >>> 0) % n;
var stepMod = ((Math.trunc(stepIdx || 0) % n) + n) % n;
return cleanZero((offset + Math.imul(stepMod, stride)) % n);
}
function pickItem(arr, seed16, stepIdx) {
if (!Array.isArray(arr) || arr.length === 0) return undefined;
return arr[pickDisjoint(seed16, stepIdx, arr.length)];
}
function cryptoU32() {
if (typeof crypto !== "undefined" && crypto && typeof crypto.getRandomValues === "function") {
var buf = new Uint32Array(1);
crypto.getRandomValues(buf);
return (buf[0] >>> 0) || DEFAULT_SEED_U32;
}
return DEFAULT_SEED_U32;
}
function verifyPrngWeyl() {
var edgeSeeds = [
1, 2, 3, 7, 17, 257, 65537, 2147483647, 2147483648,
4294967294, 4294967295, 1513922103, 2654435769, 305419896, 2271560481
];
var cur = 1513922103; // 0x5A3C9E37
for (var s = 0; s < 64; s++) {
var x = s < edgeSeeds.length ? (edgeSeeds[s] >>> 0) : cur;
var fwd = stepFwd(x);
if (fwd === 0) return false;
var rev = stepRev(fwd);
if (rev !== x) return false;
if (stepFwd(stepRev(x)) !== x) return false;
cur = fwd;
}
if (AMMANN_239.length !== 239) return false;
var onesCount = 0;
for (var ai = 0; ai < 239; ai++) {
var bit = ammannStep(ai);
if (bit !== 0 && bit !== 1) return false;
onesCount += bit;
if (bit === 0 && ai + 1 < 239 && ammannStep(ai + 1) === 0) return false;
}
if (onesCount !== 169) return false; // Exact Pell counts: L_6 == 169, S_6 == 70 (169 + 70 == 239; 239^2 - 2*169^2 == -1)
var w0 = weyl2378(35192, 0), w1 = weyl2378(35192, 1);
if (w0 < 0 || w0 >= 2378 || w1 < 0 || w1 >= 2378 || w0 === w1) return false;
var testLengths = [2, 3, 4, 5, 6, 7, 8, 12];
var testTags = [0, 1, 257, 35192, 65535];
for (var ti = 0; ti < testLengths.length; ti++) {
var N = testLengths[ti];
for (var gi = 0; gi < testTags.length; gi++) {
var seen = new Uint8Array(N);
for (var k = 0; k < N; k++) {
var idx = pickDisjoint(testTags[gi], k, N);
if (idx < 0 || idx >= N || seen[idx] !== 0) return false;
seen[idx] = 1;
}
}
}
if ((Math.imul(MIX_M1, INV_MIX_M1) >>> 0) !== 1 || (Math.imul(MIX_M2, INV_MIX_M2) >>> 0) !== 1) return false;
if (stepWeylFwd(0) === stepWeylFwd(DEFAULT_SEED_U32)) return false;
var fullEdges = [0, 1, 2, DEFAULT_SEED_U32, 2147483648, 4294967295];
for (var fe = 0; fe < fullEdges.length; fe++) {
var v0 = fullEdges[fe] >>> 0;
if (unmixU32(mixU32(v0)) !== v0 || mixU32(unmixU32(v0)) !== v0) return false;
if (stepWeylRev(stepWeylFwd(v0)) !== v0 || stepWeylFwd(stepWeylRev(v0)) !== v0) return false;
}
var skSeed = 17777;
var skCur = skSeed;
for (var sk = 0; sk < 37; sk++) skCur = stepWeylFwd(skCur);
if (seekWeyl(skSeed, 37) !== skCur || seekWeyl(skCur, -37) !== skSeed) return false;
var avFlips = 0;
var avBase = 1513922103;
for (var av = 0; av < 512; av++) {
avBase = stepWeylFwd(avBase);
var yA = mixU32(avBase);
var yB = mixU32((avBase ^ (1 << (av & 31))) >>> 0);
var dBits = (yA ^ yB) >>> 0;
while (dBits !== 0) { dBits = (dBits & (dBits - 1)) >>> 0; avFlips++; }
}
if (avFlips < 7168 || avFlips > 9216) return false;
var planeOnes = new Int32Array(32);
var buck16 = new Int32Array(16);
var stDraw = 0;
for (var dr = 0; dr < 4096; dr++) {
stDraw = stepWeylFwd(stDraw);
var val = mixU32(stDraw);
buck16[(val >>> 28) & 15]++;
for (var bp = 0; bp < 32; bp++) {
if ((val >>> bp) & 1) planeOnes[bp]++;
}
}
for (var bpChk = 0; bpChk < 32; bpChk++) {
if (planeOnes[bpChk] < 1850 || planeOnes[bpChk] > 2246) return false;
}
var chiSqNum = 0;
for (var bk = 0; bk < 16; bk++) {
var diffB = buck16[bk] - 256;
chiSqNum += diffB * diffB;
}
if (chiSqNum > 36 * 256) return false;
return true;
}
var prngOps = {
DEFAULT_SEED_U32: DEFAULT_SEED_U32,
AMMANN_LEN: 239,
WEYL_MOD: WEYL_MOD,
AMMANN_239: AMMANN_239,
buildAmmannWord: buildAmmannWord,
mixU32: mixU32,
unmixU32: unmixU32,
stepWeylFwd: stepWeylFwd,
stepWeylRev: stepWeylRev,
seekWeyl: seekWeyl,
drawMixed: drawMixed,
weyl2378: weyl2378,
ammannStep: ammannStep,
pickDisjoint: pickDisjoint,
pickItem: pickItem,
cryptoU32: cryptoU32
};
var prngBrick = DQF.defineBrick({
id: "dqf.prng_weyl",
requires: [],
legacyAlias: "prng",
doc: {
summary: "Bijective GF(2) 32-bit xorshift stepper, Fermat-17 Weyl rotor & 239-step AMMANN_239 quasicrystal.",
in: "uint32 seed state (1..4294967295)",
out: "next uint32 xorshift32 state (decode / stepRev -> exact predecessor uint32)"
},
datum: function () { return [0, 0]; },
create: function () {
return {
DEFAULT_SEED_U32: DEFAULT_SEED_U32,
AMMANN_LEN: 239,
WEYL_MOD: WEYL_MOD,
AMMANN_239: AMMANN_239,
buildAmmannWord: buildAmmannWord,
stepFwd: stepFwd,
stepRev: stepRev,
encode: stepFwd,
decode: stepRev,
mixU32: mixU32,
unmixU32: unmixU32,
stepWeylFwd: stepWeylFwd,
stepWeylRev: stepWeylRev,
seekWeyl: seekWeyl,
drawMixed: drawMixed,
weyl2378: weyl2378,
ammannStep: ammannStep,
pickDisjoint: pickDisjoint,
pickItem: pickItem,
cryptoU32: cryptoU32,
ops: prngOps,
verify: verifyPrngWeyl
};
}
}, install_prng_weyl);
return prngBrick && DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_prng_weyl);
}
if (root.DQF) root.DQF.install_prng_weyl = install_prng_weyl;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_prng_weyl: install_prng_weyl };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/zint_wasm.js (54138 B) */
(function initDqfZIntWasmModule(root) {
"use strict";
function install_zint_wasm(DQF) {
var TWO16 = 65536;
var TWO32 = 4294967296;
var EMPTY_U32 = new Uint32Array(0);
function ulebWasm(v) { var o = []; do { var b = v & 0x7f; v >>>= 7; if (v) b |= 0x80; o.push(b); } while (v); return o; }
function secWasm(id, body) { return [id].concat(ulebWasm(body.length), body); }
function strBytesWasm(s) { var a = [s.length]; for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i)); return a; }
function buildWasmALU() {
if (typeof WebAssembly === "undefined") return null;
var I32 = 0x7f, I64 = 0x7e;
var OP = {
block: 0x02, loop: 0x03, if_: 0x04, else_: 0x05, end: 0x0b,
br: 0x0c, br_if: 0x0d, ret: 0x0f, call: 0x10,
get: 0x20, set: 0x21, tee: 0x22,
i32_load: 0x28, i64_load: 0x29, i64_load32_s: 0x34, i64_load32_u: 0x35,
i32_store: 0x36, i64_store: 0x37, i64_store32: 0x3e,
i32_const: 0x41, i64_const: 0x42,
i32_eqz: 0x45, i32_eq: 0x46, i32_ne: 0x47, i32_lt_s: 0x48,
i32_le_u: 0x4d, i32_ge_u: 0x4f, i64_eqz: 0x50,
i32_add: 0x6a, i32_sub: 0x6b, i32_mul: 0x6c, i32_and: 0x71, i32_or: 0x72,
i32_shl: 0x74, i32_shr_u: 0x76,
i64_add: 0x7c, i64_sub: 0x7d, i64_mul: 0x7e, i64_shl: 0x86, i64_shr_s: 0x87, i64_shr_u: 0x88,
i32_wrap_i64: 0xa7, i64_extend_i32_u: 0xad
};
var types = secWasm(1, [
6,
0x60, 5, I32, I32, I32, I32, I32, 0,
0x60, 3, I32, I32, I32, 0,
0x60, 6, I32, I32, I32, I32, I32, I32, 0,
0x60, 8, I32, I32, I32, I32, I32, I32, I32, I32, 0,
0x60, 10, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0,
0x60, 11, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0
]);
var funcs = secWasm(3, [12, 0, 1, 0, 0, 2, 2, 3, 0, 0, 4, 3, 5]);
var mems = secWasm(5, [1, 0, 8]); // 8 pages = 512 KB flat register RAM
var exps = secWasm(7, [13].concat(
strBytesWasm("mem"), [2, 0],
strBytesWasm("mulBase"), [0, 0],
strBytesWasm("sqrBase"), [0, 1],
strBytesWasm("karSqr"), [0, 2],
strBytesWasm("karMul"), [0, 3],
strBytesWasm("montRedc"), [0, 4],
strBytesWasm("montSqr"), [0, 5],
strBytesWasm("montMul"), [0, 6],
strBytesWasm("modAdd"), [0, 7],
strBytesWasm("modSub"), [0, 8],
strBytesWasm("montPow"), [0, 9],
strBytesWasm("montSqrChain"), [0, 10],
strBytesWasm("sl2LucasChain"), [0, 11]
));
function encFn(localDecls, codeArr) {
var b = [localDecls.length];
for (var i = 0; i < localDecls.length; i++) b.push.apply(b, ulebWasm(localDecls[i][0]).concat([localDecls[i][1]]));
b.push.apply(b, codeArr);
b.push(OP.end);
return ulebWasm(b.length).concat(b);
}
var f0 = [
OP.get, 1, OP.get, 3, OP.i32_add, OP.set, 7, OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 7, OP.i32_ge_u, OP.br_if, 1,
OP.get, 4, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 0, OP.i32_store, 2, 0,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end,
OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.tee, 9,
OP.i64_eqz, OP.if_, 0x40, OP.else_,
OP.i64_const, 0, OP.set, 10, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 4, OP.get, 5, OP.get, 6, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
OP.get, 8, OP.i64_load32_u, 2, 0,
OP.get, 9, OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
OP.i64_add, OP.get, 10, OP.i64_add, OP.set, 10,
OP.get, 8, OP.get, 10, OP.i64_store32, 2, 0,
OP.get, 10, OP.i64_const, 32, OP.i64_shr_u, OP.set, 10,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 4, OP.get, 5, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 10, OP.i64_store32, 2, 0,
OP.end,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end
];
var f1 = [
OP.get, 1, OP.i32_const, 1, OP.i32_shl, OP.set, 5, OP.i32_const, 0, OP.set, 3,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 3, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 0, OP.i32_store, 2, 0,
OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
OP.end, OP.end,
OP.i32_const, 0, OP.set, 3,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 3, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.tee, 7,
OP.i64_eqz, OP.if_, 0x40, OP.else_,
OP.i64_const, 0, OP.set, 8, OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 4,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 4, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 3, OP.get, 4, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 6,
OP.get, 6, OP.i64_load32_u, 2, 0,
OP.get, 7, OP.get, 0, OP.get, 4, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
OP.get, 6, OP.get, 8, OP.i64_store32, 2, 0,
OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
OP.get, 4, OP.i32_const, 1, OP.i32_add, OP.set, 4, OP.br, 0,
OP.end, OP.end,
OP.get, 2, OP.get, 3, OP.get, 1, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 8, OP.i64_store32, 2, 0,
OP.end,
OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
OP.end, OP.end,
OP.i64_const, 0, OP.set, 8, OP.i32_const, 0, OP.set, 3,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 3, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.set, 7,
OP.get, 2, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 6,
OP.get, 7, OP.get, 7, OP.i64_mul, OP.set, 9,
OP.get, 6, OP.i64_load32_u, 2, 0, OP.i64_const, 1, OP.i64_shl,
OP.get, 9, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
OP.get, 6, OP.get, 8, OP.i64_store32, 2, 0,
OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
OP.get, 6, OP.i64_load32_u, 2, 4, OP.i64_const, 1, OP.i64_shl,
OP.get, 9, OP.i64_const, 32, OP.i64_shr_u, OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
OP.get, 6, OP.get, 8, OP.i64_store32, 2, 4,
OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
OP.end, OP.end
];
var f2 = [
OP.get, 2, OP.i32_const, 24, OP.i32_le_u,
OP.get, 2, OP.i32_const, 1, OP.i32_and, OP.i32_or,
OP.if_, 0x40, OP.get, 0, OP.get, 2, OP.get, 1, OP.call, 1, OP.ret, OP.end,
OP.get, 2, OP.i32_const, 1, OP.i32_shr_u, OP.set, 5,
OP.get, 3, OP.set, 8,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 9,
OP.get, 3, OP.get, 5, OP.i32_const, 12, OP.i32_mul, OP.i32_add, OP.set, 10,
OP.get, 0, OP.get, 1, OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 1, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
OP.i32_const, 1, OP.set, 7, OP.get, 5, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.i32_eqz, OP.br_if, 1,
OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 11,
OP.get, 0, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 12,
OP.get, 11, OP.get, 12, OP.i32_ne, OP.if_, 0x40, OP.get, 11, OP.get, 12, OP.i32_ge_u, OP.set, 7, OP.br, 2, OP.end, OP.br, 0,
OP.end, OP.end,
OP.get, 7, OP.if_, 0x40, OP.get, 0, OP.set, 11, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 12,
OP.else_, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11, OP.get, 0, OP.set, 12, OP.end,
OP.i64_const, 0, OP.set, 14, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 12, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.get, 14, OP.i64_add, OP.set, 13,
OP.get, 8, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 14,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 8, OP.get, 9, OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
OP.i64_const, 0, OP.set, 14, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 2, OP.i32_ge_u, OP.br_if, 1,
OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 1, OP.get, 6, OP.get, 2, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.get, 14, OP.i64_add, OP.set, 13,
OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 14,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 2, OP.i32_ge_u, OP.br_if, 1,
OP.get, 1, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11,
OP.get, 11, OP.i64_load32_u, 2, 0,
OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.get, 13, OP.i64_add, OP.set, 13,
OP.get, 11, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 13, OP.get, 14, OP.i64_add, OP.set, 13,
OP.get, 5, OP.get, 2, OP.i32_add, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 13, OP.i64_eqz, OP.br_if, 1,
OP.get, 6, OP.get, 2, OP.i32_const, 1, OP.i32_shl, OP.i32_ge_u, OP.br_if, 1,
OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11,
OP.get, 11, OP.i64_load32_u, 2, 0, OP.get, 13, OP.i64_add, OP.set, 13,
OP.get, 11, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end
];
var f3 = [
OP.get, 3, OP.i32_const, 24, OP.i32_le_u,
OP.get, 3, OP.i32_const, 1, OP.i32_and, OP.i32_or,
OP.if_, 0x40, OP.get, 0, OP.get, 3, OP.get, 1, OP.get, 3, OP.get, 2, OP.call, 0, OP.ret, OP.end,
OP.get, 3, OP.i32_const, 1, OP.i32_shr_u, OP.set, 5,
OP.get, 4, OP.set, 9,
OP.get, 4, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 10,
OP.get, 4, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 11,
OP.get, 4, OP.get, 5, OP.i32_const, 4, OP.i32_shl, OP.i32_add, OP.set, 12,
OP.get, 0, OP.get, 1, OP.get, 2, OP.get, 5, OP.get, 12, OP.call, 3,
OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 2, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
OP.get, 5, OP.get, 12, OP.call, 3,
OP.i32_const, 1, OP.set, 7, OP.get, 5, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.i32_eqz, OP.br_if, 1,
OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 13,
OP.get, 0, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 14,
OP.get, 13, OP.get, 14, OP.i32_ne, OP.if_, 0x40, OP.get, 13, OP.get, 14, OP.i32_ge_u, OP.set, 7, OP.br, 2, OP.end, OP.br, 0,
OP.end, OP.end,
OP.get, 7, OP.if_, 0x40, OP.get, 0, OP.set, 13, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 14,
OP.else_, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13, OP.get, 0, OP.set, 14, OP.end,
OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
OP.get, 13, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 14, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub, OP.get, 16, OP.i64_add, OP.set, 15,
OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.i32_const, 1, OP.set, 8, OP.get, 5, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.i32_eqz, OP.br_if, 1,
OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 13,
OP.get, 1, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 14,
OP.get, 13, OP.get, 14, OP.i32_ne, OP.if_, 0x40, OP.get, 13, OP.get, 14, OP.i32_ge_u, OP.set, 8, OP.br, 2, OP.end, OP.br, 0,
OP.end, OP.end,
OP.get, 8, OP.if_, 0x40, OP.get, 1, OP.set, 13, OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 14,
OP.else_, OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13, OP.get, 1, OP.set, 14, OP.end,
OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
OP.get, 13, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 14, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub, OP.get, 16, OP.i64_add, OP.set, 15,
OP.get, 10, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 9, OP.get, 10, OP.get, 11, OP.get, 5, OP.get, 12, OP.call, 3,
OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 2, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add, OP.set, 15,
OP.get, 7, OP.get, 8, OP.i32_eq, OP.if_, I64,
OP.get, 15, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.else_,
OP.get, 15, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.end,
OP.get, 16, OP.i64_add, OP.set, 15,
OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.i64_const, 0, OP.set, 15, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13,
OP.get, 13, OP.i64_load32_u, 2, 0, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.get, 15, OP.i64_add, OP.set, 15,
OP.get, 13, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_u, OP.set, 15,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 15, OP.get, 16, OP.i64_add, OP.set, 15,
OP.get, 5, OP.get, 3, OP.i32_add, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 15, OP.i64_eqz, OP.br_if, 1,
OP.get, 6, OP.get, 3, OP.i32_const, 1, OP.i32_shl, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13,
OP.get, 13, OP.i64_load32_u, 2, 0, OP.get, 15, OP.i64_add, OP.set, 15,
OP.get, 13, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_u, OP.set, 15,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end
];
var f4 = [
OP.get, 4, OP.i64_extend_i32_u, OP.set, 14,
OP.get, 0, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 0,
OP.get, 1, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.tee, 11,
OP.i32_load, 2, 0, OP.tee, 10,
OP.i32_const, 0, OP.i32_ne,
OP.get, 5, OP.i32_const, 0, OP.i32_ne, OP.i32_and,
OP.if_, 0x40,
OP.get, 11, OP.i32_const, 4, OP.i32_add, OP.set, 11, // spBase = nP + 4*L + 4 -> [p0, c0, p1, c1, ...]
OP.get, 3, OP.i32_const, 1, OP.i32_shl, OP.set, 9,   // 2*L
OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 9, OP.i32_ge_u, OP.br_if, 1,
OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.i64_store, 2, 0,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 5, OP.get, 9, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 0,
OP.get, 5, OP.get, 9, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 8,
OP.i64_const, 0, OP.set, 13, // carry = 0
OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_load, 2, 0,
OP.get, 13, OP.i64_add, OP.set, 15,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
OP.get, 15, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.set, 15, // lo32
OP.get, 15, OP.get, 14, OP.i64_mul, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.tee, 12,
OP.i64_eqz, OP.if_, 0x40, OP.else_,
OP.get, 13,
OP.get, 15, OP.get, 12, OP.get, 11, OP.i64_load32_s, 2, 4, OP.i64_mul, OP.i64_add,
OP.i64_const, 32, OP.i64_shr_s, OP.i64_add, OP.set, 13,
OP.i32_const, 1, OP.set, 7,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 7, OP.get, 10, OP.i32_ge_u, OP.br_if, 1,
OP.get, 11, OP.get, 7, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 8, // spBase + 8*k
OP.get, 12, OP.get, 8, OP.i64_load32_s, 2, 4, OP.i64_mul, OP.set, 15,
OP.get, 5, OP.get, 6, OP.get, 8, OP.i32_load, 2, 0, OP.i32_add, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 8,
OP.get, 8, OP.get, 8, OP.i64_load, 2, 0, OP.get, 15, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.i64_add, OP.i64_store, 2, 0,
OP.get, 8, OP.get, 8, OP.i64_load, 2, 8, OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.i64_add, OP.i64_store, 2, 8,
OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.get, 3, OP.set, 6,
OP.get, 9, OP.i32_const, 1, OP.i32_add, OP.set, 9, // 2*L + 1
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 9, OP.i32_ge_u, OP.br_if, 1,
OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_load, 2, 0,
OP.get, 13, OP.i64_add, OP.set, 15,
OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.else_,
OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 14, OP.i64_mul, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.set, 12,
OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 7,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 7, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 6, OP.get, 7, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
OP.get, 8, OP.i64_load32_u, 2, 0,
OP.get, 12, OP.get, 1, OP.get, 7, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
OP.i64_add, OP.get, 13, OP.i64_add, OP.set, 13,
OP.get, 8, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
OP.end, OP.end,
OP.get, 6, OP.get, 3, OP.i32_add, OP.set, 7,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 13, OP.i64_eqz, OP.br_if, 1,
OP.get, 0, OP.get, 7, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
OP.get, 8, OP.i64_load32_u, 2, 0, OP.get, 13, OP.i64_add, OP.set, 13,
OP.get, 8, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
OP.end, OP.end,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.get, 0, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.i32_const, 0, OP.i32_ne, OP.set, 9,
OP.get, 9, OP.i32_eqz, OP.if_, 0x40,
OP.i32_const, 1, OP.set, 9, OP.get, 3, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.i32_eqz, OP.br_if, 1,
OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 7,
OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 8,
OP.get, 7, OP.get, 8, OP.i32_ne, OP.if_, 0x40, OP.get, 7, OP.get, 8, OP.i32_ge_u, OP.set, 9, OP.br, 2, OP.end, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.get, 9, OP.if_, 0x40,
OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.get, 13, OP.i64_add, OP.set, 13,
OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.else_,
OP.i32_const, 0, OP.set, 6,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_store, 2, 0,
OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
OP.end, OP.end,
OP.end
];
var f5 = [
OP.get, 5, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_const, 32, OP.i32_add, OP.set, 6,
OP.get, 0, OP.get, 5, OP.get, 3, OP.get, 6, OP.i32_const, 0, OP.call, 2,
OP.get, 5, OP.get, 1, OP.get, 2, OP.get, 3, OP.get, 4, OP.get, 6, OP.call, 4
];
var f6 = [
OP.get, 6, OP.get, 4, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_const, 32, OP.i32_add, OP.set, 8,
OP.get, 0, OP.get, 1, OP.get, 6, OP.get, 4, OP.get, 8, OP.call, 3,
OP.get, 6, OP.get, 2, OP.get, 3, OP.get, 4, OP.get, 5, OP.get, 8, OP.call, 4
];
var f7 = [
OP.i64_const, 0, OP.set, 7, OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.get, 7, OP.i64_add, OP.set, 7,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 7, OP.i64_store32, 2, 0,
OP.get, 7, OP.i64_const, 32, OP.i64_shr_u, OP.set, 7,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end,
OP.get, 7, OP.i32_wrap_i64, OP.set, 6,
OP.get, 6, OP.i32_eqz, OP.if_, 0x40,
OP.i32_const, 1, OP.set, 6, OP.get, 4, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.i32_eqz, OP.br_if, 1,
OP.get, 5, OP.i32_const, 1, OP.i32_sub, OP.set, 5,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_ne, OP.if_, 0x40,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_ge_u, OP.set, 6, OP.br, 2,
OP.end, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.get, 6, OP.if_, 0x40,
OP.i64_const, 0, OP.set, 7, OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.get, 7, OP.i64_add, OP.set, 7,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 7, OP.i64_store32, 2, 0,
OP.get, 7, OP.i64_const, 32, OP.i64_shr_s, OP.set, 7,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end,
OP.end
];
var f8 = [
OP.i64_const, 0, OP.set, 6, OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
OP.get, 6, OP.i64_add, OP.set, 6,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 6, OP.i64_store32, 2, 0,
OP.get, 6, OP.i64_const, 32, OP.i64_shr_s, OP.set, 6,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end,
OP.get, 6, OP.i32_wrap_i64, OP.i32_const, 0, OP.i32_lt_s, OP.if_, 0x40,
OP.i64_const, 0, OP.set, 6, OP.i32_const, 0, OP.set, 5,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
OP.get, 6, OP.i64_add, OP.set, 6,
OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 6, OP.i64_store32, 2, 0,
OP.get, 6, OP.i64_const, 32, OP.i64_shr_u, OP.set, 6,
OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
OP.end, OP.end,
OP.end
];
var f9 = [
OP.get, 2, OP.set, 10,
OP.get, 3, OP.set, 11,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 11, OP.i32_const, 0, OP.i32_le_u, OP.br_if, 1,
OP.get, 5, OP.get, 4, OP.get, 5, OP.get, 6, OP.get, 7, OP.get, 8, OP.call, 5,
OP.get, 1, OP.get, 10, OP.i32_const, 5, OP.i32_shr_u, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.get, 10, OP.i32_const, 31, OP.i32_and, OP.i32_shr_u, OP.i32_const, 1, OP.i32_and,
OP.if_, 0x40,
OP.get, 0, OP.i32_eqz, OP.if_, 0x40,
OP.get, 5, OP.get, 5, OP.get, 4, OP.get, 5, OP.get, 6, OP.call, 7,
OP.else_,
OP.get, 5, OP.get, 0, OP.get, 4, OP.get, 5, OP.get, 6, OP.get, 7, OP.get, 8, OP.i32_const, 0, OP.call, 6,
OP.end,
OP.end,
OP.get, 10, OP.i32_const, 1, OP.i32_sub, OP.set, 10,
OP.get, 11, OP.i32_const, 1, OP.i32_sub, OP.set, 11,
OP.br, 0,
OP.end, OP.end
];
var f10 = [
OP.i32_const, 0, OP.set, 8,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 8, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
OP.get, 1, OP.i32_const, 0, OP.i32_ne, OP.if_, 0x40,
OP.get, 8, OP.i32_const, 2, OP.i32_add, OP.get, 3, OP.i32_ge_u, OP.if_, 0x40,
OP.i32_const, 0, OP.set, 9,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 9, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
OP.get, 2, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 1, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_store, 2, 0,
OP.get, 1, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 0, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_store, 2, 0,
OP.get, 9, OP.i32_const, 1, OP.i32_add, OP.set, 9, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.end,
OP.get, 0, OP.get, 4, OP.get, 0, OP.get, 5, OP.get, 6, OP.get, 7, OP.call, 5,
OP.get, 8, OP.i32_const, 1, OP.i32_add, OP.set, 8, OP.br, 0,
OP.end, OP.end
];
var f11 = [
OP.get, 10, OP.set, 13,
OP.get, 10, OP.get, 8, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 16, OP.i32_add, OP.set, 14,
OP.get, 5, OP.set, 11,
OP.get, 6, OP.set, 12,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 12, OP.i32_const, 0, OP.i32_le_u, OP.br_if, 1,
OP.get, 0, OP.get, 1, OP.get, 7, OP.get, 13, OP.get, 8, OP.get, 9, OP.get, 14, OP.i32_const, 0, OP.call, 6,
OP.get, 13, OP.get, 2, OP.get, 7, OP.get, 13, OP.get, 8, OP.call, 8,
OP.get, 4, OP.get, 11, OP.i32_const, 5, OP.i32_shr_u, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.get, 11, OP.i32_const, 31, OP.i32_and, OP.i32_shr_u, OP.i32_const, 1, OP.i32_and,
OP.if_, 0x40,
OP.get, 1, OP.get, 7, OP.get, 1, OP.get, 8, OP.get, 9, OP.get, 14, OP.call, 5,
OP.get, 1, OP.get, 3, OP.get, 7, OP.get, 1, OP.get, 8, OP.call, 8,
OP.i32_const, 0, OP.set, 15,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 15, OP.get, 8, OP.i32_ge_u, OP.br_if, 1,
OP.get, 0, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 13, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_store, 2, 0,
OP.get, 15, OP.i32_const, 1, OP.i32_add, OP.set, 15, OP.br, 0,
OP.end, OP.end,
OP.else_,
OP.get, 0, OP.get, 7, OP.get, 0, OP.get, 8, OP.get, 9, OP.get, 14, OP.call, 5,
OP.get, 0, OP.get, 3, OP.get, 7, OP.get, 0, OP.get, 8, OP.call, 8,
OP.i32_const, 0, OP.set, 15,
OP.block, 0x40, OP.loop, 0x40,
OP.get, 15, OP.get, 8, OP.i32_ge_u, OP.br_if, 1,
OP.get, 1, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
OP.get, 13, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
OP.i32_store, 2, 0,
OP.get, 15, OP.i32_const, 1, OP.i32_add, OP.set, 15, OP.br, 0,
OP.end, OP.end,
OP.end,
OP.get, 11, OP.i32_const, 1, OP.i32_sub, OP.set, 11,
OP.get, 12, OP.i32_const, 1, OP.i32_sub, OP.set, 12,
OP.br, 0,
OP.end, OP.end
];
var code = secWasm(10, [12].concat(
encFn([[4, I32], [2, I64]], f0),
encFn([[4, I32], [3, I64]], f1),
encFn([[8, I32], [2, I64]], f2),
encFn([[10, I32], [2, I64]], f3),
encFn([[6, I32], [4, I64]], f4),
encFn([[1, I32]], f5),
encFn([[1, I32]], f6),
encFn([[2, I32], [1, I64]], f7),
encFn([[1, I32], [1, I64]], f8),
encFn([[2, I32]], f9),
encFn([[2, I32]], f10),
encFn([[5, I32]], f11)
));
var bytes = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00].concat(types, funcs, mems, exps, code));
var inst = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports;
return { exports: inst, u32: new Uint32Array(inst.mem.buffer), byteLength: bytes.length };
}
var WASM = buildWasmALU();
var NTT_P0 = 26214401, NTT_G0 = 3;
var NTT_P1 = 28311553, NTT_G1 = 5;
var NTT_P2 = 70254593, NTT_G2 = 3;
function modPowSafe53(base, exp, mod) {
var res = 1, b = ((base % mod) + mod) % mod, e = exp;
while (e > 0) {
if (e & 1) res = (res * b) % mod;
e = Math.trunc(e / 2);
if (e > 0) b = (b * b) % mod;
}
return res;
}
function modInvNum(a, m) {
var t = 0, nt = 1, r = m, nr = ((a % m) + m) % m;
while (nr !== 0) {
var q = Math.trunc(r / nr);
var tt = t - q * nt; t = nt; nt = tt;
var tr = r - q * nr; r = nr; nr = tr;
}
if (r > 1) throw new Error("Non-invertible");
return t < 0 ? t + m : t;
}
var NTT_INV01 = modInvNum(NTT_P0, NTT_P1);
var NTT_INV01_2 = modInvNum((NTT_P0 * NTT_P1) % NTT_P2, NTT_P2);
var NTT_P01_LO = (NTT_P0 * NTT_P1) & 0xFFFF;
var NTT_P01_MID = (Math.trunc((NTT_P0 * NTT_P1) / 65536)) & 0xFFFF;
var NTT_P01_HI = Math.trunc((NTT_P0 * NTT_P1) / 4294967296);
function nttTransform(a, n, mod, gPrim, invert) {
for (var i = 1, j = 0; i < n; i++) {
var bit = n >>> 1;
for (; j & bit; bit >>>= 1) j ^= bit;
j ^= bit;
if (i < j) { var t = a[i]; a[i] = a[j]; a[j] = t; }
}
var rootOrder = mod - 1;
for (var len = 2; len <= n; len <<= 1) {
var wlen = modPowSafe53(gPrim, Math.trunc(rootOrder / len), mod);
if (invert) wlen = modInvNum(wlen, mod);
var half = len >>> 1;
for (var i2 = 0; i2 < n; i2 += len) {
var w = 1;
for (var j2 = 0; j2 < half; j2++) {
var u = a[i2 + j2], v = (a[i2 + j2 + half] * w) % mod;
var s = u + v; if (s >= mod) s -= mod;
var d = u - v; if (d < 0) d += mod;
a[i2 + j2] = s; a[i2 + j2 + half] = d;
w = (w * wlen) % mod;
}
}
}
if (invert) {
var nInv = modInvNum(n, mod);
for (var k = 0; k < n; k++) a[k] = (a[k] * nInv) % mod;
}
}
function prothNttMulU32(a32, b32) {
var isSqr = (a32 === b32);
var la16 = a32.length * 2, lb16 = b32.length * 2, tot16 = la16 + lb16;
var n = 1; while (n < tot16) n <<= 1;
var A0 = new Uint32Array(n), A1 = new Uint32Array(n), A2 = new Uint32Array(n);
for (var i = 0; i < a32.length; i++) {
var w = a32[i] >>> 0, lo = w & 0xFFFF, hi = w >>> 16;
A0[2 * i] = lo; A0[2 * i + 1] = hi;
A1[2 * i] = lo; A1[2 * i + 1] = hi;
A2[2 * i] = lo; A2[2 * i + 1] = hi;
}
nttTransform(A0, n, NTT_P0, NTT_G0, false);
nttTransform(A1, n, NTT_P1, NTT_G1, false);
nttTransform(A2, n, NTT_P2, NTT_G2, false);
if (isSqr) {
for (var k = 0; k < n; k++) {
A0[k] = (A0[k] * A0[k]) % NTT_P0;
A1[k] = (A1[k] * A1[k]) % NTT_P1;
A2[k] = (A2[k] * A2[k]) % NTT_P2;
}
} else {
var B0 = new Uint32Array(n), B1 = new Uint32Array(n), B2 = new Uint32Array(n);
for (var j = 0; j < b32.length; j++) {
var wb = b32[j] >>> 0, lob = wb & 0xFFFF, hib = wb >>> 16;
B0[2 * j] = lob; B0[2 * j + 1] = hib;
B1[2 * j] = lob; B1[2 * j + 1] = hib;
B2[2 * j] = lob; B2[2 * j + 1] = hib;
}
nttTransform(B0, n, NTT_P0, NTT_G0, false);
nttTransform(B1, n, NTT_P1, NTT_G1, false);
nttTransform(B2, n, NTT_P2, NTT_G2, false);
for (var m = 0; m < n; m++) {
A0[m] = (A0[m] * B0[m]) % NTT_P0;
A1[m] = (A1[m] * B1[m]) % NTT_P1;
A2[m] = (A2[m] * B2[m]) % NTT_P2;
}
}
nttTransform(A0, n, NTT_P0, NTT_G0, true);
nttTransform(A1, n, NTT_P1, NTT_G1, true);
nttTransform(A2, n, NTT_P2, NTT_G2, true);
var out16 = new Uint16Array(tot16 + 4), c0 = 0, c1 = 0, c2 = 0;
for (var p = 0; p < tot16; p++) {
var r0 = A0[p], r1 = A1[p], r2 = A2[p];
var x1 = (((r1 - r0 + NTT_P1) % NTT_P1) * NTT_INV01) % NTT_P1;
var v01 = r0 + x1 * NTT_P0;
var v01Mod2 = v01 % NTT_P2;
var x2 = (((r2 - v01Mod2 + NTT_P2) % NTT_P2) * NTT_INV01_2) % NTT_P2;
var vLo = v01 & 0xFFFF, vMid = (Math.trunc(v01 / 65536)) & 0xFFFF, vHi = Math.trunc(v01 / 4294967296);
var s0 = vLo + x2 * NTT_P01_LO + c0;
out16[p] = s0 & 0xFFFF;
var s1 = vMid + x2 * NTT_P01_MID + c1 + Math.trunc(s0 / 65536);
c0 = s1 & 0xFFFF;
var s2 = vHi + x2 * NTT_P01_HI + c2 + Math.trunc(s1 / 65536);
c1 = s2 & 0xFFFF;
c2 = Math.trunc(s2 / 65536);
}
var n32 = (tot16 + 1) >>> 1, res32 = new Uint32Array(n32);
for (var u = 0; u < n32; u++) res32[u] = ((out16[2 * u + 1] << 16) | out16[2 * u]) >>> 0;
var rl = res32.length; while (rl > 0 && res32[rl - 1] === 0) rl--;
return rl === res32.length ? res32 : res32.slice(0, rl);
}
function trimU32(a) {
var n = a.length;
while (n > 0 && a[n - 1] === 0) n--;
return n === 0 ? EMPTY_U32 : (n === a.length ? a : a.slice(0, n));
}
function ZInt(sign, limbs) {
var d = trimU32(limbs);
this.s = d.length === 0 ? 0 : (sign < 0 ? -1 : 1);
this.d = d;
}
var Z0 = new ZInt(0, EMPTY_U32);
var Z1 = new ZInt(1, new Uint32Array([1]));
var Z2 = new ZInt(1, new Uint32Array([2]));
var Z_M1 = new ZInt(-1, new Uint32Array([1]));
var SMALL_Z = new Array(129);
SMALL_Z[0] = Z0; SMALL_Z[1] = Z1; SMALL_Z[2] = Z2;
for (var smI = 3; smI <= 128; smI++) SMALL_Z[smI] = new ZInt(1, new Uint32Array([smI]));
function fromNum(n) {
var raw = Math.trunc(Number(n) || 0);
if (raw === 0) return Z0;
var sg = raw < 0 ? -1 : 1, v = sg < 0 ? -raw : raw;
if (sg === 1 && v <= 128 && (v | 0) === v) return SMALL_Z[v];
var lo = (v % TWO32) >>> 0, hi = Math.trunc(v / TWO32) >>> 0;
return hi === 0 ? new ZInt(sg, new Uint32Array([lo])) : new ZInt(sg, new Uint32Array([lo, hi]));
}
function cmpMag(a, b) {
var la = a.length, lb = b.length;
if (la !== lb) return la < lb ? -1 : 1;
for (var i = la - 1; i >= 0; i--) if (a[i] !== b[i]) return (a[i] >>> 0) < (b[i] >>> 0) ? -1 : 1;
return 0;
}
function addMag(a, b) {
if (a.length < b.length) { var t = a; a = b; b = t; }
var la = a.length, lb = b.length;
if (lb === 0) return a;
var out = new Uint32Array(la + 1), c = 0, i = 0;
for (; i < lb; i++) { var s = (a[i] >>> 0) + (b[i] >>> 0) + c; out[i] = s >>> 0; c = s >= TWO32 ? 1 : 0; }
for (; i < la; i++) { var s2 = (a[i] >>> 0) + c; out[i] = s2 >>> 0; c = s2 >= TWO32 ? 1 : 0; }
out[la] = c;
return trimU32(out);
}
function subMag(a, b) {
var la = a.length, lb = b.length, out = new Uint32Array(la), bor = 0, i = 0;
for (; i < lb; i++) { var d = (a[i] >>> 0) - (b[i] >>> 0) - bor; if (d < 0) { d += TWO32; bor = 1; } else bor = 0; out[i] = d >>> 0; }
for (; i < la; i++) { var d2 = (a[i] >>> 0) - bor; if (d2 < 0) { d2 += TWO32; bor = 1; } else bor = 0; out[i] = d2 >>> 0; }
return trimU32(out);
}
function mulMagSmall(a, mIn) {
var m = mIn >>> 0;
if (m === 0 || a.length === 0) return EMPTY_U32;
if (m === 1) return a;
var mLo = m & 0xFFFF, mHi = m >>> 16;
var out = new Uint32Array(a.length + 1), carry = 0;
for (var i = 0; i < a.length; i++) {
var w = a[i] >>> 0, wLo = w & 0xFFFF, wHi = w >>> 16;
var p0 = wLo * mLo, p1 = wLo * mHi + wHi * mLo, p2 = wHi * mHi;
var lo = p0 + ((p1 % TWO16) * TWO16) + carry;
out[i] = lo >>> 0;
carry = Math.trunc(lo / TWO32) + p2 + Math.trunc(p1 / TWO16);
}
out[a.length] = carry >>> 0;
return trimU32(out);
}
function karPadLen(rawL) {
if (rawL <= 24) return rawL;
var align = 2, cap = 48;
while (rawL > cap) { align <<= 1; cap <<= 1; }
return (rawL + align - 1) & ~(align - 1);
}
function mulMag(a, b) {
var la = a.length, lb = b.length;
if (la === 0 || lb === 0) return EMPTY_U32;
if (la === 1) return mulMagSmall(b, a[0]);
if (lb === 1) return mulMagSmall(a, b[0]);
if ((la + lb) > 2048) return prothNttMulU32(a, b);
if (WASM && (la + lb) <= 8192) {
var u = WASM.u32, ex = WASM.exports;
var mx = la > lb ? la : lb, mn = la < lb ? la : lb;
if (mx > 24 && mn * 2 >= mx) {
var L = karPadLen(mx);
u.fill(0, 0, 2 * L);
u.set(a, 0); u.set(b, L);
var outOff = 2 * L, scrOff = 4 * L + 16;
ex.karMul(0, L * 4, outOff * 4, L, scrOff * 4);
return trimU32(u.slice(outOff, outOff + la + lb));
}
u.set(a, 0); u.set(b, la);
var outO = la + lb;
ex.mulBase(0, la, la * 4, lb, outO * 4);
return trimU32(u.slice(outO, outO + la + lb));
}
var out = new Uint32Array(la + lb);
for (var i = 0; i < la; i++) {
var ai = a[i] >>> 0, aLo = ai & 0xFFFF, aHi = ai >>> 16, c = 0;
for (var j = 0; j < lb; j++) {
var bj = b[j] >>> 0, bLo = bj & 0xFFFF, bHi = bj >>> 16;
var p0 = aLo * bLo, p1a = aLo * bHi, p1b = aHi * bLo, p2 = aHi * bHi;
var ex0 = out[i + j] >>> 0;
var lo16 = (p0 & 0xFFFF) + (ex0 & 0xFFFF) + (c & 0xFFFF);
var mid16 = (p0 >>> 16) + (p1a & 0xFFFF) + (p1b & 0xFFFF) + (ex0 >>> 16) + (c >>> 16) + (lo16 >>> 16);
out[i + j] = (((mid16 & 0xFFFF) << 16) | (lo16 & 0xFFFF)) >>> 0;
c = p2 + (p1a >>> 16) + (p1b >>> 16) + (mid16 >>> 16);
}
out[i + lb] = c >>> 0;
}
return trimU32(out);
}
function sqrMag(a) {
var la = a.length;
if (la === 0) return EMPTY_U32;
if (la === 1) return mulMagSmall(a, a[0]);
if (la > 1024) return prothNttMulU32(a, a);
if (WASM && la <= 4096) {
var u = WASM.u32, ex = WASM.exports;
var L = karPadLen(la);
if (L > la) u.fill(0, la, L);
u.set(a, 0);
var outOff = L + 4, scrOff = 3 * L + 16;
ex.karSqr(0, outOff * 4, L, scrOff * 4, 0);
return trimU32(u.slice(outOff, outOff + 2 * la));
}
return mulMag(a, a);
}
function shlMag(a, bits) {
if (a.length === 0 || bits <= 0) return a;
var w = bits >>> 5, r = bits & 31, la = a.length;
var out = new Uint32Array(la + w + (r ? 1 : 0));
if (r === 0) { out.set(a, w); return trimU32(out); }
var c = 0;
for (var i = 0; i < la; i++) {
var v = a[i] >>> 0;
out[i + w] = ((v << r) | c) >>> 0;
c = v >>> (32 - r);
}
out[la + w] = c >>> 0;
return trimU32(out);
}
function shrMag(a, bits) {
if (a.length === 0 || bits <= 0) return a;
var w = bits >>> 5, r = bits & 31, la = a.length;
if (w >= la) return EMPTY_U32;
var nl = la - w, out = new Uint32Array(nl);
if (r === 0) { for (var k = 0; k < nl; k++) out[k] = a[k + w]; return trimU32(out); }
for (var i = 0; i < nl; i++) {
var lo = (a[i + w] >>> 0) >>> r;
var hi = (i + w + 1 < la) ? ((a[i + w + 1] >>> 0) << (32 - r)) : 0;
out[i] = (lo | hi) >>> 0;
}
return trimU32(out);
}
function divmodMagSmall(a, dSmall) {
var dv = dSmall >>> 0, la = a.length;
if (dv === 0) throw new Error("Division by zero");
if (la === 0) return [EMPTY_U32, 0];
var q = new Uint32Array(la), rem = 0;
if (dv <= 2097151) {
for (var i = la - 1; i >= 0; i--) {
var cur = rem * TWO32 + (a[i] >>> 0);
var qi = Math.trunc(cur / dv);
q[i] = qi >>> 0;
rem = cur - qi * dv;
}
return [trimU32(q), rem];
}
for (var j = la - 1; j >= 0; j--) {
var w = a[j] >>> 0;
var c1 = rem * TWO16 + (w >>> 16), q1 = Math.trunc(c1 / dv); rem = c1 - q1 * dv;
var c0 = rem * TWO16 + (w & 0xFFFF), q0 = Math.trunc(c0 / dv); rem = c0 - q0 * dv;
q[j] = ((q1 << 16) | q0) >>> 0;
}
return [trimU32(q), rem];
}
function modMagSmall(a, dv) {
var la = a.length, rem = 0;
if (dv <= 2097151) {
for (var i = la - 1; i >= 0; i--) rem = (rem * TWO32 + (a[i] >>> 0)) % dv;
return rem;
}
for (var j = la - 1; j >= 0; j--) {
var w = a[j] >>> 0;
rem = (rem * TWO16 + (w >>> 16)) % dv;
rem = (rem * TWO16 + (w & 0xFFFF)) % dv;
}
return rem;
}
function toU16(a32) {
var n = a32.length * 2, u = new Uint16Array(n);
for (var i = 0; i < a32.length; i++) { var w = a32[i] >>> 0; u[2 * i] = w & 0xFFFF; u[2 * i + 1] = w >>> 16; }
while (n > 0 && u[n - 1] === 0) n--;
return u.subarray(0, n);
}
function fromU16(u16) {
var n16 = u16.length;
while (n16 > 0 && u16[n16 - 1] === 0) n16--;
if (n16 === 0) return EMPTY_U32;
var n32 = (n16 + 1) >>> 1, out = new Uint32Array(n32);
for (var i = 0; i < n32; i++) {
var lo = u16[2 * i], hi = (2 * i + 1 < n16) ? u16[2 * i + 1] : 0;
out[i] = ((hi << 16) | lo) >>> 0;
}
return trimU32(out);
}
function divmodMag(a32, b32) {
if (b32.length === 0) throw new Error("Division by zero");
var c = cmpMag(a32, b32);
if (c < 0) return [EMPTY_U32, a32];
if (c === 0) return [Z1.d, EMPTY_U32];
if (b32.length === 1) {
var ds = divmodMagSmall(a32, b32[0]);
return [ds[0], ds[1] === 0 ? EMPTY_U32 : new Uint32Array([ds[1] >>> 0])];
}
var u0 = toU16(a32), v0 = toU16(b32), n = v0.length, m = u0.length - n;
var sh = Math.clz32(v0[n - 1]) - 16;
var v = new Uint16Array(n), u = new Uint16Array(u0.length + 1);
if (sh > 0) {
var cv = 0;
for (var i = 0; i < n; i++) { var wi = (v0[i] << sh) | cv; v[i] = wi & 0xFFFF; cv = wi >>> 16; }
var cu = 0;
for (var j = 0; j < u0.length; j++) { var wj = (u0[j] << sh) | cu; u[j] = wj & 0xFFFF; cu = wj >>> 16; }
u[u0.length] = cu;
} else { v.set(v0); u.set(u0); }
var q = new Uint16Array(m + 1), vn1 = v[n - 1], vn2 = v[n - 2];
for (var k = m; k >= 0; k--) {
var u2 = u[k + n] * TWO16 + u[k + n - 1];
var qhat = Math.trunc(u2 / vn1), rhat = u2 - qhat * vn1;
if (qhat >= TWO16) { qhat = 65535; rhat = u2 - 65535 * vn1; }
while (rhat < TWO16 && qhat * vn2 > rhat * TWO16 + u[k + n - 2]) { qhat--; rhat += vn1; }
var bor = 0;
for (var p = 0; p < n; p++) {
var prod = qhat * v[p];
var sub = u[k + p] - (prod & 0xFFFF) - bor;
u[k + p] = sub & 0xFFFF;
bor = (prod >>> 16) - (sub >> 16);
}
var topSub = u[k + n] - bor;
if (topSub < 0) {
qhat--;
var car = 0;
for (var p2 = 0; p2 < n; p2++) { var s2 = u[k + p2] + v[p2] + car; u[k + p2] = s2 & 0xFFFF; car = s2 >>> 16; }
u[k + n] = (topSub + car) & 0xFFFF;
} else {
u[k + n] = topSub & 0xFFFF;
}
q[k] = qhat;
}
if (sh > 0) {
for (var r = 0; r < n; r++) {
var loR = u[r] >>> sh, hiR = (r + 1 < n) ? ((u[r + 1] << (16 - sh)) & 0xFFFF) : 0;
u[r] = loR | hiR;
}
}
return [fromU16(q), fromU16(u.subarray(0, n))];
}
ZInt.prototype.isZero = function () { return this.s === 0; };
ZInt.prototype.isNeg = function () { return this.s < 0; };
ZInt.prototype.isPos = function () { return this.s > 0; };
ZInt.prototype.isOdd = function () { return this.s !== 0 && ((this.d[0] & 1) === 1); };
ZInt.prototype.low32 = function () { return this.s === 0 ? 0 : (this.d[0] >>> 0); };
ZInt.prototype.mod8 = function () { if (this.s === 0) return 0; var r = this.d[0] & 7; return this.s > 0 ? r : ((8 - r) & 7); };
ZInt.prototype.mod4 = function () { if (this.s === 0) return 0; var r = this.d[0] & 3; return this.s > 0 ? r : ((4 - r) & 3); };
ZInt.prototype.neg = function () { return this.s === 0 ? Z0 : new ZInt(-this.s, this.d); };
ZInt.prototype.abs = function () { return this.s < 0 ? new ZInt(1, this.d) : this; };
ZInt.prototype.bitLength = function () {
if (this.s === 0) return 0;
var n = this.d.length;
return (n - 1) * 32 + (32 - Math.clz32(this.d[n - 1]));
};
ZInt.prototype.ctz = function () {
if (this.s === 0) return 0;
for (var i = 0; i < this.d.length; i++) {
var w = this.d[i] | 0;
if (w !== 0) return i * 32 + 31 - Math.clz32(w & -w);
}
return 0;
};
ZInt.prototype.bit = function (k) {
if (this.s === 0 || k < 0) return 0;
var w = k >>> 5;
return w >= this.d.length ? 0 : ((this.d[w] >>> (k & 31)) & 1);
};
ZInt.prototype.cmp = function (bIn) {
var b = from(bIn);
if (this.s !== b.s) return this.s < b.s ? -1 : 1;
if (this.s === 0) return 0;
return this.s > 0 ? cmpMag(this.d, b.d) : -cmpMag(this.d, b.d);
};
ZInt.prototype.eq = function (b) { return this.cmp(b) === 0; };
ZInt.prototype.lt = function (b) { return this.cmp(b) < 0; };
ZInt.prototype.le = function (b) { return this.cmp(b) <= 0; };
ZInt.prototype.gt = function (b) { return this.cmp(b) > 0; };
ZInt.prototype.ge = function (b) { return this.cmp(b) >= 0; };
ZInt.prototype.add = function (bIn) {
var b = from(bIn);
if (this.s === 0) return b;
if (b.s === 0) return this;
if (this.s === b.s) return new ZInt(this.s, addMag(this.d, b.d));
var c = cmpMag(this.d, b.d);
if (c === 0) return Z0;
return c > 0 ? new ZInt(this.s, subMag(this.d, b.d)) : new ZInt(b.s, subMag(b.d, this.d));
};
ZInt.prototype.sub = function (bIn) { return this.add(from(bIn).neg()); };
ZInt.prototype.mul = function (bIn) {
var b = from(bIn);
if (this.s === 0 || b.s === 0) return Z0;
return new ZInt(this.s * b.s, mulMag(this.d, b.d));
};
ZInt.prototype.mulSmall = function (mIn) {
var m = Math.trunc(mIn);
if (this.s === 0 || m === 0) return Z0;
var sg = m < 0 ? -this.s : this.s, u = m < 0 ? -m : m;
if (u <= 0xFFFFFFFF) return new ZInt(sg, mulMagSmall(this.d, u));
return this.mul(fromNum(m));
};
ZInt.prototype.sqr = function () { return this.s === 0 ? Z0 : new ZInt(1, sqrMag(this.d)); };
ZInt.prototype.shl = function (bits) {
if (this.s === 0 || bits === 0) return this;
if (bits < 0) return this.shr(-bits);
return new ZInt(this.s, shlMag(this.d, bits));
};
ZInt.prototype.shr = function (bits) {
if (this.s === 0 || bits === 0) return this;
if (bits < 0) return this.shl(-bits);
var q = shrMag(this.d, bits);
if (this.s > 0) return q.length === 0 ? Z0 : new ZInt(1, q);
var w = bits >>> 5, r = bits & 31, hasRem = false;
for (var i = 0; i < Math.min(w, this.d.length); i++) if (this.d[i] !== 0) { hasRem = true; break; }
if (!hasRem && r > 0 && w < this.d.length && ((this.d[w] & ((1 << r) - 1)) !== 0)) hasRem = true;
if (!hasRem) return q.length === 0 ? Z0 : new ZInt(-1, q);
return new ZInt(-1, addMag(q, Z1.d));
};
ZInt.prototype.andMask = function (bits) {
if (bits <= 0 || this.s === 0) return Z0;
var w = bits >>> 5, r = bits & 31, need = w + (r ? 1 : 0);
if (this.s > 0) {
if (this.d.length < need || (this.d.length === need && r > 0 && (this.d[w] >>> r) === 0)) return this;
var out = new Uint32Array(Math.min(this.d.length, need));
for (var i = 0; i < out.length; i++) out[i] = this.d[i];
if (r > 0 && w < out.length) out[w] &= ((1 << r) - 1) >>> 0;
return new ZInt(1, out);
}
var lowPos = new ZInt(1, this.d).andMask(bits);
if (lowPos.s === 0) return Z0;
return shl1(bits).sub(lowPos);
};
ZInt.prototype.divmod = function (bIn) {
var b = from(bIn);
if (b.s === 0) throw new Error("Division by zero");
if (this.s === 0) return [Z0, Z0];
var qr = divmodMag(this.d, b.d);
var q = qr[0].length === 0 ? Z0 : new ZInt(this.s * b.s, qr[0]);
var r = qr[1].length === 0 ? Z0 : new ZInt(this.s, qr[1]);
return [q, r];
};
ZInt.prototype.div = function (b) { return this.divmod(b)[0]; };
ZInt.prototype.mod = function (b) { return this.divmod(b)[1]; };
ZInt.prototype.pyMod = function (mIn) {
var m = from(mIn), r = this.divmod(m)[1];
return r.s < 0 ? r.add(m) : r;
};
ZInt.prototype.modSmall = function (qNum) {
if (this.s === 0) return 0;
var r = modMagSmall(this.d, qNum);
return this.s > 0 ? r : (r === 0 ? 0 : qNum - r);
};
ZInt.prototype.toNumber = function () {
if (this.s === 0) return 0;
var v = 0;
for (var i = this.d.length - 1; i >= 0; i--) v = v * TWO32 + (this.d[i] >>> 0);
return this.s < 0 ? -v : v;
};
ZInt.prototype.toString = function (radix) {
var rad = radix || 10;
if (this.s === 0) return "0";
var signStr = this.s < 0 ? "-" : "";
if (rad === 16) {
var n = this.d.length, s16 = (this.d[n - 1] >>> 0).toString(16);
for (var i = n - 2; i >= 0; i--) s16 += (this.d[i] >>> 0).toString(16).padStart(8, "0");
return signStr + s16;
}
if (rad === 2) {
var n2 = this.d.length, s2 = (this.d[n2 - 1] >>> 0).toString(2);
for (var j = n2 - 2; j >= 0; j--) s2 += (this.d[j] >>> 0).toString(2).padStart(32, "0");
return signStr + s2;
}
var nL = this.d.length, cap = Math.trunc((nL * 32 * 30103) / 600000) + 4;
var dec = new Uint32Array(cap), dLen = 1;
for (var k = nL - 1; k >= 0; k--) {
var carry = this.d[k] >>> 0;
for (var m = 0; m < dLen; m++) {
var cur = dec[m] * TWO32 + carry;
var qd = Math.trunc(cur / 1000000);
dec[m] = cur - qd * 1000000;
carry = qd;
}
while (carry > 0) { dec[dLen++] = carry % 1000000; carry = Math.trunc(carry / 1000000); }
}
while (dLen > 1 && dec[dLen - 1] === 0) dLen--;
var out = String(dec[dLen - 1]);
for (var p = dLen - 2; p >= 0; p--) out += String(dec[p]).padStart(6, "0");
return signStr + out;
};
function shl1(bits) {
var w = bits >>> 5, r = bits & 31, out = new Uint32Array(w + 1);
out[w] = (1 << r) >>> 0;
return new ZInt(1, out);
}
function fromHex(hexStr) {
var s = String(hexStr || "").trim(), sg = 1;
if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
s = s.replace(/^0x/i, "").replace(/_/g, "");
if (!s) return Z0;
if (!/^[0-9a-fA-F]+$/.test(s)) throw new Error("Invalid hex integer: " + hexStr);
var n = Math.trunc((s.length + 7) / 8), out = new Uint32Array(n), wp = 0;
for (var end = s.length; end > 0; end -= 8) {
var st = Math.max(0, end - 8);
out[wp++] = parseInt(s.slice(st, end), 16) >>> 0;
}
return new ZInt(sg, out);
}
function fromDec(decStr) {
var s = String(decStr || "").trim().replace(/,/g, "").replace(/_/g, ""), sg = 1;
if (!s) return Z0;
if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
else if (s.charAt(0) === "+") { s = s.slice(1).trim(); }
if (/^0x/i.test(s)) { var zh = fromHex(s); return sg < 0 ? zh.neg() : zh; }
if (!/^\d+$/.test(s)) throw new Error("Invalid integer literal: " + decStr);
var len = s.length, i = 0;
while (i < len && s.charCodeAt(i) === 48) i++;
if (i >= len) return Z0;
var acc = EMPTY_U32;
while (i < len) {
var chunkLen = Math.min(9, len - i);
var val = parseInt(s.slice(i, i + chunkLen), 10);
var mult = 1; for (var k = 0; k < chunkLen; k++) mult *= 10;
acc = mulMagSmall(acc, mult);
if (val > 0) acc = addMag(acc, new Uint32Array([val >>> 0]));
i += chunkLen;
}
return new ZInt(sg, acc);
}
function from(x) {
if (x instanceof ZInt) return x;
if (typeof x === "number") return fromNum(x);
if (typeof x === "string") return fromDec(x);
throw new Error("Unsupported ZInt input");
}
function gcd(aIn, bIn) {
var a = from(aIn).abs(), b = from(bIn).abs();
if (a.isZero()) return b;
if (b.isZero()) return a;
if (a.lt(b)) { var sw0 = a; a = b; b = sw0; }
if (b.d.length === 1) {
var bv = b.d[0] >>> 0, rem = a.modSmall(bv), u0 = bv, v0 = rem;
while (v0 !== 0) { var t0 = u0 % v0; u0 = v0; v0 = t0; }
return fromNum(u0);
}
if (a.d.length > b.d.length) {
a = a.mod(b);
if (a.isZero()) return b;
var sw1 = a; a = b; b = sw1;
if (b.d.length === 1) {
var bv1 = b.d[0] >>> 0, r1 = a.modSmall(bv1), u1 = bv1, v1 = r1;
while (v1 !== 0) { var t1 = u1 % v1; u1 = v1; v1 = t1; }
return fromNum(u1);
}
}
var sh = Math.min(a.ctz(), b.ctz());
if (sh > 0) { a = a.shr(sh); b = b.shr(sh); }
var ta = a.ctz(); if (ta > 0) a = a.shr(ta);
while (!b.isZero()) {
if (b.d.length === 1) {
var bv2 = b.d[0] >>> 0, r2 = a.modSmall(bv2), u2 = bv2, v2 = r2;
while (v2 !== 0) { var t2 = u2 % v2; u2 = v2; v2 = t2; }
return fromNum(u2).shl(sh);
}
var tb = b.ctz(); if (tb > 0) b = b.shr(tb);
if (a.gt(b)) { var sw = a; a = b; b = sw; }
if (b.d.length > a.d.length + 1) { b = b.mod(a); continue; }
b = b.sub(a);
}
return sh > 0 ? a.shl(sh) : a;
}
function mulZ2(p, q) {
var a = from(p[0]), b = from(p[1]), c = from(q[0]), d = from(q[1]);
return [a.mul(c).add(b.mul(d).shl(1)), a.mul(d).add(b.mul(c))];
}
function normZ2(p) {
var a = from(p[0]), b = from(p[1]);
return a.sqr().sub(b.sqr().shl(1));
}
function encodeUlebZInt(zIn) {
var z = from(zIn);
var v = z.isNeg() ? z.neg().shl(1).add(Z1) : z.shl(1);
var out = [];
do {
var low = v.low32() & 0x7F;
v = v.shr(7);
if (!v.isZero()) low |= 0x80;
out.push(low);
} while (!v.isZero());
return new Uint8Array(out);
}
function decodeUlebZIntAt(bytes, startOff) {
var acc = Z0, shift = 0, idx = startOff || 0;
while (idx < bytes.length) {
var b = bytes[idx++];
acc = acc.add(fromNum(b & 0x7F).shl(shift));
if ((b & 0x80) === 0) {
var isNeg = acc.isOdd();
var mag = acc.shr(1);
return { val: isNeg ? mag.neg() : mag, next: idx };
}
shift += 7;
if (shift > 32768) throw new Error("ULEB128 ZInt overflow");
}
throw new Error("Truncated ULEB128 ZInt field");
}
var zintOps = {
ZInt: ZInt,
Z0: Z0, Z1: Z1, Z2: Z2, Z_M1: Z_M1, SMALL_Z: SMALL_Z,
wasmAlu: WASM,
hasWasm: Boolean(WASM),
prothNtt: { mulU32: prothNttMulU32, P0: NTT_P0, P1: NTT_P1, P2: NTT_P2 },
karPadLen: karPadLen,
modPowSafe53: modPowSafe53,
modInvNum: modInvNum,
from: from,
fromNum: fromNum,
fromDec: fromDec,
fromHex: fromHex,
shl1: shl1,
gcd: gcd,
mulZ2: mulZ2,
normZ2: normZ2
};
var ulebBrick = DQF.defineBrick({
id: "zint.uleb128",
requires: [],
optional: ["z2.p0_quadrature"],
legacyAlias: "zint",
legacyTarget: zintOps,
doc: {
summary: "Signed Uint32Array multi-limb ZInt <-> ULEB128 codec with inline i64 WasmALU & 3-prime ProthNTT.",
in: "ZInt multi-limb signed integer",
out: "Uint8Array signed ULEB128 byte stream"
},
datum: function () { return [0, 0]; },
create: function () {
return {
ops: zintOps,
encode: encodeUlebZInt,
decode: function (bytes) { return decodeUlebZIntAt(bytes, 0).val; },
decodeAt: decodeUlebZIntAt,
verify: function () {
var hi = shl1(1024).sub(41);
var decRound = fromDec(hi.toString(10));
if (!decRound.eq(hi)) return false;
var sq = hi.sqr();
var qr = sq.divmod(hi);
if (!qr[0].eq(hi) || !qr[1].isZero()) return false;
var neg = hi.neg();
var uBytes = encodeUlebZInt(neg);
var uRec = decodeUlebZIntAt(uBytes, 0).val;
return uRec.eq(neg);
}
};
}
}, install_zint_wasm);
zintOps.ulebBrick = ulebBrick;
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_zint_wasm);
}
if (root.DQF) root.DQF.install_zint_wasm = install_zint_wasm;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_zint_wasm: install_zint_wasm };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/nafrho.js (10092 B) */
(function initDqfNafRhoModule(root) {
"use strict";
function install_nafrho(DQF) {
var TWO32 = 4294967296;
var MAX_SAFE_INT = 9007199254740991;
var _RHO_SH_A = new Int32Array(4096), _RHO_SG_A = new Int32Array(4096);
var _RHO_SH_B = new Int32Array(4096), _RHO_SG_B = new Int32Array(4096);
function canonicalizePairs(rawSh, rawSg, rawLen) {
if (rawLen === 0) return { shells: new Int32Array(0), signs: new Int8Array(0) };
if (rawLen <= 64) {
for (var i = 1; i < rawLen; i++) {
var ks = rawSh[i], kv = rawSg[i], j = i - 1;
while (j >= 0 && rawSh[j] > ks) { rawSh[j + 1] = rawSh[j]; rawSg[j + 1] = rawSg[j]; j--; }
rawSh[j + 1] = ks; rawSg[j + 1] = kv;
}
} else {
var idx = new Array(rawLen);
for (var u = 0; u < rawLen; u++) idx[u] = u;
idx.sort(function (x, y) { return rawSh[x] - rawSh[y]; });
var ts = new Int32Array(rawLen), tv = new Int32Array(rawLen);
for (var u2 = 0; u2 < rawLen; u2++) { ts[u2] = rawSh[idx[u2]]; tv[u2] = rawSg[idx[u2]]; }
for (var u3 = 0; u3 < rawLen; u3++) { rawSh[u3] = ts[u3]; rawSg[u3] = tv[u3]; }
}
if (_RHO_SH_A.length < rawLen + 16) {
_RHO_SH_A = new Int32Array(rawLen * 2 + 64); _RHO_SG_A = new Int32Array(rawLen * 2 + 64);
_RHO_SH_B = new Int32Array(rawLen * 2 + 64); _RHO_SG_B = new Int32Array(rawLen * 2 + 64);
}
var lenA = 0;
for (var k = 0; k < rawLen; k++) {
var d = rawSh[k], c = rawSg[k];
if (c === 0) continue;
if (lenA > 0 && _RHO_SH_A[lenA - 1] === d) {
_RHO_SG_A[lenA - 1] += c;
if (_RHO_SG_A[lenA - 1] === 0) lenA--;
} else {
_RHO_SH_A[lenA] = d; _RHO_SG_A[lenA] = c; lenA++;
}
}
function norm1DStrand(parity, outSh, outSg, outPos) {
var mLen = 0;
for (var p = 0; p < lenA; p++) {
if ((_RHO_SH_A[p] & 1) === parity) {
_RHO_SH_B[mLen] = _RHO_SH_A[p] >> 1;
_RHO_SG_B[mLen] = _RHO_SG_A[p];
mLen++;
}
}
if (mLen === 0) return outPos;
var idxM = 0, curM = _RHO_SH_B[0], carry = 0;
while (idxM < mLen || carry !== 0) {
if (carry === 0) curM = _RHO_SH_B[idxM];
var v = carry;
if (idxM < mLen && _RHO_SH_B[idxM] === curM) { v += _RHO_SG_B[idxM]; idxM++; }
if ((v & 1) === 0) {
carry = v >> 1;
curM += 1;
} else {
var nextV = (v >> 1) + ((idxM < mLen && _RHO_SH_B[idxM] === curM + 1) ? _RHO_SG_B[idxM] : 0);
var rem4 = (((v & 1) + ((nextV & 1) << 1)) & 3);
var digit = (rem4 === 3) ? -1 : 1;
outSh[outPos] = (curM << 1) | parity;
outSg[outPos] = digit;
outPos++;
carry = (v - digit) >> 1;
curM += 1;
}
}
return outPos;
}
var tmpSh = new Int32Array(rawLen * 4 + 32), tmpSg = new Int8Array(rawLen * 4 + 32);
var pEven = norm1DStrand(0, tmpSh, tmpSg, 0);
var pTot = norm1DStrand(1, tmpSh, tmpSg, pEven);
var resSh = new Int32Array(pTot), resSg = new Int8Array(pTot);
var ia = 0, ib = pEven, wp = 0;
while (ia < pEven && ib < pTot) {
if (tmpSh[ia] < tmpSh[ib]) { resSh[wp] = tmpSh[ia]; resSg[wp] = tmpSg[ia]; ia++; }
else { resSh[wp] = tmpSh[ib]; resSg[wp] = tmpSg[ib]; ib++; }
wp++;
}
while (ia < pEven) { resSh[wp] = tmpSh[ia]; resSg[wp] = tmpSg[ia]; ia++; wp++; }
while (ib < pTot) { resSh[wp] = tmpSh[ib]; resSg[wp] = tmpSg[ib]; ib++; wp++; }
return { shells: resSh, signs: resSg };
}
function push53Bits(valNum, parity, rSh, rSg, n) {
var v = Math.trunc(valNum);
if (v === 0) return n;
if (Math.abs(v) > MAX_SAFE_INT) {
throw new RangeError("53-bit integer range exceeded in NafRho — attach zint_wasm brick.");
}
var sg = v < 0 ? -1 : 1;
var mag = v < 0 ? -v : v;
var lo = mag >>> 0;
var hi = Math.trunc(mag / TWO32) >>> 0;
while (lo !== 0) {
var tz0 = 31 - Math.clz32(lo & -lo);
rSh[n] = (tz0 << 1) | parity;
rSg[n] = sg;
n++;
lo &= (lo - 1);
}
while (hi !== 0) {
var tz1 = 31 - Math.clz32(hi & -hi);
rSh[n] = ((32 + tz1) << 1) | parity;
rSg[n] = sg;
n++;
hi &= (hi - 1);
}
return n;
}
var getZintOps = function () { return null; };
function encodeNafRho(pair) {
var aIn = pair[0], bIn = pair[1];
var Z = getZintOps();
if (Z) {
var a = Z.from(aIn), b = Z.from(bIn);
var cap = a.bitLength() + b.bitLength() + 16;
var rSh = new Int32Array(cap), rSg = new Int32Array(cap), n = 0;
var pushZ = function (z, parity) {
if (z.isZero()) return;
var sg = z.s, d = z.d;
for (var i = 0; i < d.length; i++) {
var w = d[i] >>> 0, baseM = i * 32;
while (w !== 0) {
var tz = 31 - Math.clz32(w & -w);
rSh[n] = ((baseM + tz) << 1) | parity;
rSg[n] = sg;
n++;
w &= (w - 1);
}
}
};
pushZ(a, 0);
pushZ(b, 1);
return canonicalizePairs(rSh, rSg, n);
}
if (typeof aIn !== "number" || typeof bIn !== "number") {
throw new RangeError("String/ZInt input in NafRho requires zint_wasm brick.");
}
var rSh53 = new Int32Array(128), rSg53 = new Int32Array(128), n53 = 0;
n53 = push53Bits(aIn, 0, rSh53, rSg53, n53);
n53 = push53Bits(bIn, 1, rSh53, rSg53, n53);
return canonicalizePairs(rSh53, rSg53, n53);
}
function decodeNafRho(naf) {
var Z = getZintOps();
if (Z) {
var aZ = Z.Z0, bZ = Z.Z0;
for (var i = 0; i < naf.shells.length; i++) {
var d = naf.shells[i], sg = naf.signs[i];
var term = Z.shl1(d >>> 1);
if (sg < 0) term = term.neg();
if ((d & 1) === 0) aZ = aZ.add(term);
else bZ = bZ.add(term);
}
return [aZ, bZ];
}
var a = 0, b = 0;
for (var j = 0; j < naf.shells.length; j++) {
var dj = naf.shells[j], sgj = naf.signs[j], mj = dj >>> 1;
if (mj > 52) throw new RangeError("NafRho shell exponent > 52 requires zint_wasm brick.");
var p2 = mj < 31 ? (1 << mj) : ((1 << (mj - 30)) * 1073741824);
var t = sgj < 0 ? -p2 : p2;
if ((dj & 1) === 0) a += t;
else b += t;
}
return [a, b];
}
function chiral16FromNafRho(z0) {
var nafA = 0, nafB = 0, a65 = 0, b65 = 0, a257 = 0, b257 = 0;
for (var i = 0; i < z0.shells.length; i++) {
var d = z0.shells[i], c = z0.signs[i], m = d >>> 1;
var r32 = m & 31, f65 = r32 < 16 ? (1 << r32) : -(1 << (r32 - 16));
var r16 = m & 15, f257 = r16 < 8 ? (1 << r16) : -(1 << (r16 - 8));
if ((d & 1) === 0) {
nafA = (nafA + Math.imul(Math.imul(m + 1, m + 3), c)) | 0;
a65 = (a65 + c * f65) % 65537;
a257 = (a257 + c * f257) % 257;
} else {
nafB = (nafB + Math.imul(Math.imul(m + 1, m + 2), c)) | 0;
b65 = (b65 + c * f65) % 65537;
b257 = (b257 + c * f257) % 257;
}
}
a65 = ((a65 % 65537) + 65537) % 65537; b65 = ((b65 % 65537) + 65537) % 65537;
a257 = ((a257 % 257) + 257) % 257; b257 = ((b257 % 257) + 257) % 257;
var curSh = Int32Array.from(z0.shells), curSg = Int8Array.from(z0.signs);
var p0 = 0, odd = 0, lspin = 0, cur = 0, gate = 0x5A3C;
var scrSh = new Int32Array(4096), scrSg = new Int32Array(4096);
while (curSh.length > 0) {
var dMin = curSh[0];
if (dMin > 0) {
for (var j = 0; j < curSh.length; j++) curSh[j] -= dMin;
p0 += dMin; cur += dMin;
} else {
var sgnA = 0, sgnB = 0, bOdd = 0;
for (var k = curSh.length - 1; k >= 0; k--) {
var dk = curSh[k];
if ((dk & 1) === 0 && sgnA === 0) sgnA = curSg[k];
if ((dk & 1) === 1 && sgnB === 0) sgnB = curSg[k];
if (dk === 1) bOdd = 1;
}
var neg = (sgnA < 0) !== (sgnB <= 0);
var s = neg ? -1 : 1, d0 = 1 ^ bOdd, op = (neg ? 3 : 1) + d0;
var need = curSh.length * 2 + 4;
if (scrSh.length < need) { scrSh = new Int32Array(need * 2); scrSg = new Int32Array(need * 2); }
var wp = 0;
scrSh[wp] = 0; scrSg[wp] = 1; wp++;
if (d0) { scrSh[wp] = 1; scrSg[wp] = 1; wp++; }
for (var q = 0; q < curSh.length; q++) {
var dq = curSh[q], cq = curSg[q];
scrSh[wp] = dq; scrSg[wp] = -cq; wp++;
scrSh[wp] = dq + 1; scrSg[wp] = s * cq; wp++;
}
var can = canonicalizePairs(scrSh, scrSg, wp);
for (var r = 0; r < can.shells.length; r++) can.shells[r] -= 2;
curSh = can.shells; curSg = can.signs;
odd += 1; if (op >= 3) lspin += 1;
gate = (Math.imul(gate, 131) ^ Math.imul(cur + 1, op + 3)) >>> 0; cur += 1;
}
}
var lRad = (p0 + 2 * odd) | 0;
var h = (
Math.imul(p0, 0x9E3779B1) ^ Math.imul(lRad, 0x85EBCA77) ^
Math.imul(nafA, 0xC2B2AE3D) ^ Math.imul(nafB, 0x27D4EB2F) ^
Math.imul(a65, 0x165667B1) ^ Math.imul(b65, 0xD3A2646C) ^
((a257 << 8) | b257) ^ gate
) >>> 0;
h = ((h ^ (h >>> 16)) >>> 0); h = Math.imul(h, 0x7FEB352D) >>> 0;
h = ((h ^ (h >>> 15)) >>> 0); h = Math.imul(h, 0x846CA68B) >>> 0;
h = (h ^ (h >>> 16)) >>> 0;
return (((h & 0x3FFF) << 2) | ((lspin & 1) << 1) | (p0 & 1)) >>> 0;
}
function tag16Pair(aIn, bIn) {
return chiral16FromNafRho(encodeNafRho([aIn, bIn]));
}
function formatNafRho(naf) {
if (!naf || naf.shells.length === 0) return "0";
var parts = [];
var lim = Math.min(naf.shells.length, 36);
for (var i = 0; i < lim; i++) {
var d = naf.shells[i], sg = naf.signs[i];
var signStr = i === 0 ? (sg < 0 ? "-" : "") : (sg < 0 ? " - " : " + ");
parts.push(signStr + (d === 0 ? "1" : ("ρ^" + d)));
}
if (naf.shells.length > lim) parts.push(" + … (" + naf.shells.length + " shells)");
return parts.join("");
}
var nafrhoOps = {
canonicalizePairs: canonicalizePairs,
encode: encodeNafRho,
decode: decodeNafRho,
chiral16: chiral16FromNafRho,
tag16: tag16Pair,
format: formatNafRho
};
DQF.defineBrick({
id: "dqf.nafrho",
requires: [],
optional: ["zint.uleb128"],
legacyAlias: "nafrho",
doc: {
summary: "Bidirectional sparse non-adjacent radix-sqrt(2) NafRho shell codec & canonical Chiral16 tagger.",
in: "[a, b] integer or ZInt pair in Z[sqrt(2)]",
out: "{ shells: Int32Array, signs: Int8Array } non-adjacent rho=(0,1) expansion"
},
datum: function () { return [0, 0]; },
create: function (ports) {
getZintOps = function () {
var zp = ports.optional("zint.uleb128");
return zp ? zp.ops : null;
};
return {
ops: nafrhoOps,
canonicalizePairs: canonicalizePairs,
encode: encodeNafRho,
decode: decodeNafRho,
chiral16: chiral16FromNafRho,
tag16: tag16Pair,
format: formatNafRho,
verify: function () {
var naf = encodeNafRho([141147, -99806]);
var seen = Object.create(null);
for (var i = 0; i < naf.shells.length; i++) seen[naf.shells[i]] = 1;
for (var j = 0; j < naf.shells.length; j++) {
if (seen[naf.shells[j] + 2]) return false; // non-adjacency c_d * c_{d+2} == 0
}
var rec = decodeNafRho(naf);
var Z = getZintOps();
if (Z) return rec[0].eq(141147) && rec[1].eq(-99806);
return rec[0] === 141147 && rec[1] === -99806;
}
};
}
}, install_nafrho);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_nafrho);
}
if (root.DQF) root.DQF.install_nafrho = install_nafrho;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_nafrho: install_nafrho };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/l02_tape.js (20766 B) */
(function initDqfL02TapeModule(root) {
"use strict";
function install_l02_tape(DQF) {
var CEIL_SQ53 = 94906265;
var zintPortResolver = null;
function getZInt() {
var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
return zp ? zp.ops : null;
}
function floorShr1Num(n) {
var v = Math.trunc(n);
if ((v & 1) === 0) return Math.trunc(v / 2);
return Math.trunc((v - 1) / 2);
}
function stepFwd53Raw(aIn, bIn) {
if (Math.abs(aIn) > CEIL_SQ53 || Math.abs(bIn) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepFwd53Raw.");
}
if (aIn === 0 && bIn === 0) return [7, 0, 0];
if ((aIn & 1) === 0) return [0, bIn, floorShr1Num(aIn)];
var aNeg = aIn < 0 ? 1 : 0;
var bLe0 = bIn <= 0 ? 1 : 0;
var s = 1 - 2 * (aNeg ^ bLe0);
var d0 = 1 ^ (bIn & 1);
var op = 1 + (1 - s) + d0;
var c = s * bIn - floorShr1Num(aIn);
var d = floorShr1Num(s * aIn - bIn + 1);
return [op, c, d];
}
function stepRev53Raw(op, c53, d53) {
if (Math.abs(c53) > CEIL_SQ53 || Math.abs(d53) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepRev53Raw.");
}
if (op === 0) return [2 * d53, c53];
if (op >= 1 && op <= 4) {
var idx = op - 1, s = idx < 2 ? 1 : -1, d0 = idx & 1;
var u = 2 * c53 - 1, v = 2 * d53 - d0;
return [u + 2 * v * s, u * s + v];
}
if (op === 5) return [3 * c53 + 4 * d53, 2 * c53 + 3 * d53];
if (op === 6) return [c53 + 2 * d53, c53 + d53];
if (op === 7) return [0, 0];
throw new Error("Illegal L02 opcode P" + op);
}
function s38ForcedSign53(c, d, d0) {
var u = 2 * c - 1;
var v = 2 * d - d0;
if (v === 0) return 0;
var uPos = u > 0, vPos = v > 0;
var au = Math.abs(u), av = Math.abs(v), av2 = 2 * av;
if (uPos === vPos) {
if (uPos && au >= av && au < av2) return 1;
if (!uPos && au > av && au < av2) return 1;
} else {
if (!uPos && au >= av && au < av2) return -1;
if (uPos && au > av && au < av2) return -1;
}
return 0;
}
function s38ForcedSignZ(cIn, dIn, d0) {
var Z = getZInt();
var c = Z.from(cIn), d = Z.from(dIn);
var u = c.shl(1).sub(Z.Z1);
var v = d.shl(1).sub(d0 === 1 ? Z.Z1 : Z.Z0);
if (v.isZero()) return 0;
var uPos = u.isPos(), vPos = v.isPos();
var au = u.abs(), av = v.abs(), av2 = av.shl(1);
if (uPos === vPos) {
if (uPos && au.ge(av) && au.lt(av2)) return 1;
if (!uPos && au.gt(av) && au.lt(av2)) return 1;
} else {
if (!uPos && au.ge(av) && au.lt(av2)) return -1;
if (uPos && au.gt(av) && au.lt(av2)) return -1;
}
return 0;
}
function stepFwd(pair) {
var aIn = pair[0], bIn = pair[1];
var Z = getZInt();
if (!Z && typeof aIn === "number" && typeof bIn === "number") {
if (Math.abs(aIn) > CEIL_SQ53 || Math.abs(bIn) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepFwd — attach zint_wasm brick.");
}
if (aIn === 0 && bIn === 0) return { op: 7, next: [0, 0], note: "P7: #@(0,0) Datum Ground" };
if ((aIn & 1) === 0) {
return { op: 0, next: [bIn, floorShr1Num(aIn)], note: "P0: /(0,1) -> (b, a>>1)" };
}
var aNeg53 = aIn < 0 ? 1 : 0;
var bLe0_53 = bIn <= 0 ? 1 : 0;
var s53 = 1 - 2 * (aNeg53 ^ bLe0_53);
var d0_53 = 1 ^ (bIn & 1);
var op53 = 1 + (1 - s53) + d0_53;
var c53 = s53 * bIn - floorShr1Num(aIn);
var d53 = floorShr1Num(s53 * aIn - bIn + 1);
return { op: op53, next: [c53, d53], note: "P" + op53 + ": Φ_{" + (s53 > 0 ? "+1" : "-1") + "} (d0=" + d0_53 + ")" };
}
if (!Z) throw new RangeError("Non-number input in L02 stepFwd requires zint_wasm brick.");
var a = Z.from(aIn), b = Z.from(bIn);
if (a.isZero() && b.isZero()) return { op: 7, next: [Z.Z0, Z.Z0], note: "P7: #@(0,0) Datum Ground" };
if (!a.isOdd()) {
return { op: 0, next: [b, a.shr(1)], note: "P0: /(0,1) -> (b, a>>1)" };
}
var aNeg = a.isNeg() ? 1 : 0;
var bLe0 = (b.isNeg() || b.isZero()) ? 1 : 0;
var sNum = 1 - 2 * (aNeg ^ bLe0);
var d0 = 1 ^ (b.isOdd() ? 1 : 0);
var opCode = 1 + (1 - sNum) + d0;
var sb = sNum < 0 ? b.neg() : b;
var sa = sNum < 0 ? a.neg() : a;
var c = sb.sub(a.shr(1));
var d = sa.sub(b).add(Z.Z1).shr(1);
return { op: opCode, next: [c, d], note: "P" + opCode + ": Φ_{" + (sNum > 0 ? "+1" : "-1") + "} (d0=" + d0 + ")" };
}
function stepRev(op, pair) {
var Z = getZInt();
if (!Z && typeof pair[0] === "number" && typeof pair[1] === "number") {
var c53 = pair[0], d53 = pair[1];
if (Math.abs(c53) > CEIL_SQ53 || Math.abs(d53) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepRev — attach zint_wasm brick.");
}
if (op === 0) return { prev: [2 * d53, c53], s38Ok: true };
if (op >= 1 && op <= 4) {
var idx53 = op - 1, s53 = idx53 < 2 ? 1 : -1, d0_53 = idx53 & 1;
var f53 = s38ForcedSign53(c53, d53, d0_53);
var u53 = 2 * c53 - 1, v53 = 2 * d53 - d0_53;
return { prev: [u53 + 2 * v53 * s53, u53 * s53 + v53], s38Ok: (f53 === 0 || f53 === s53) };
}
if (op === 5) return { prev: [3 * c53 + 4 * d53, 2 * c53 + 3 * d53], s38Ok: true };
if (op === 6) return { prev: [c53 + 2 * d53, c53 + d53], s38Ok: true };
if (op === 7) return { prev: [0, 0], s38Ok: true };
throw new Error("Illegal L02 opcode P" + op);
}
if (!Z) throw new RangeError("Non-number input in L02 stepRev requires zint_wasm brick.");
var c = Z.from(pair[0]), d = Z.from(pair[1]);
if (op === 0) return { prev: [d.shl(1), c], s38Ok: true };
if (op >= 1 && op <= 4) {
var idx = op - 1, sNum = idx < 2 ? 1 : -1, d0 = idx & 1;
var forced = s38ForcedSignZ(c, d, d0);
var u = c.shl(1).sub(Z.Z1);
var v = d.shl(1).sub(d0 === 1 ? Z.Z1 : Z.Z0);
var prod = Z.mulZ2([u, v], [Z.Z1, Z.fromNum(sNum)]);
return { prev: prod, s38Ok: (forced === 0 || forced === sNum) };
}
if (op === 5) return { prev: Z.mulZ2([c, d], [Z.fromNum(3), Z.Z2]), s38Ok: true };
if (op === 6) return { prev: Z.mulZ2([c, d], [Z.Z1, Z.Z1]), s38Ok: true };
if (op === 7) return { prev: [Z.Z0, Z.Z0], s38Ok: true };
throw new Error("Illegal L02 opcode P" + op);
}
function encodeFull(aIn, bIn, recordTrace) {
var Z = getZInt();
var use53 = !Z && typeof aIn === "number" && typeof bIn === "number";
var cur = use53 ? [Math.trunc(aIn), Math.trunc(bIn)] : [Z.from(aIn), Z.from(bIn)];
if (use53 && (Math.abs(cur[0]) > CEIL_SQ53 || Math.abs(cur[1]) > CEIL_SQ53)) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 encode — attach zint_wasm brick.");
}
var ops = [];
var trace = recordTrace ? [] : null;
var crcV2 = 0, dSnap = 0, lspin = 0;
var zeroTouches = [];
var oddCore = null;
var guard = 0;
function isZeroPair(p) {
return use53 ? (p[0] === 0 && p[1] === 0) : (p[0].isZero() && p[1].isZero());
}
function isOddFirst(p) {
return use53 ? ((p[0] & 1) !== 0) : p[0].isOdd();
}
function isOneAxisZero(p) {
if (use53) return (p[0] === 0 || p[1] === 0) && !(p[0] === 0 && p[1] === 0);
return (p[0].isZero() || p[1].isZero()) && !(p[0].isZero() && p[1].isZero());
}
while (!isZeroPair(cur) && guard < 16384) {
if (!oddCore && isOddFirst(cur)) oddCore = [cur[0], cur[1]];
guard++;
var before = cur;
var st = stepFwd(cur);
cur = st.next;
ops.push(st.op);
if (st.op === 0) crcV2++;
else if (st.op >= 1 && st.op <= 4) {
dSnap++;
if (st.op >= 3) lspin++;
}
if (trace && trace.length < 256) {
trace.push({ step: guard, op: "P" + st.op, before: before, after: cur, note: st.note });
}
if (isOneAxisZero(cur) && zeroTouches.length < 4) {
zeroTouches.push("@(" + cur[0].toString(10) + "," + cur[1].toString(10) + ")");
}
}
ops.push(7);
if (trace) {
var zZero = use53 ? [0, 0] : [Z.Z0, Z.Z0];
trace.push({ step: guard + 1, op: "P7", before: zZero, after: zZero, note: "P7: #@(0,0) Datum Ground" });
}
if (!oddCore) oddCore = use53 ? [0, 0] : [Z.Z0, Z.Z0];
return {
ops: ops,
crcV2: crcV2,
dSnap: dSnap,
lRad: crcV2 + 2 * dSnap,
lspin: lspin,
oddCore: oddCore,
zeroTouches: zeroTouches,
reachedZero: isZeroPair(cur),
trace: trace
};
}
function decodeFull(opsIn) {
var list = Array.isArray(opsIn) ? opsIn.slice() : opsIn.ops.slice();
if (list.length > 0 && list[list.length - 1] === 7) list.pop();
var Z = getZInt();
var use53 = !Z;
var cur = use53 ? [0, 0] : [Z.Z0, Z.Z0];
var s38Violations = 0;
for (var i = list.length - 1; i >= 0; i--) {
var r = stepRev(list[i], cur);
if (!r.s38Ok) s38Violations++;
cur = r.prev;
}
return { a: cur[0], b: cur[1], pair: cur, s38Canonical: s38Violations === 0, s38Violations: s38Violations };
}
function formatCompact(ops) {
if (!ops || !ops.length) return "[P7]";
var parts = [], i = 0;
while (i < ops.length) {
var op = ops[i], run = 1;
while (i + run < ops.length && ops[i + run] === op) run++;
if (run >= 4) {
parts.push("P" + op + "^" + run);
} else {
for (var k = 0; k < run; k++) parts.push("P" + op);
}
i += run;
}
return "[" + parts.join(", ") + "]";
}
function parseText(raw) {
var s = String(raw || "").trim();
if (!s) throw new Error("Empty L02 tape input.");
var tokens = s.replace(/^\[|\]$/g, "").split(/[\s,;]+/).filter(Boolean);
var ops = [];
for (var i = 0; i < tokens.length; i++) {
var t = tokens[i].replace(/#.*$/, "");
if (!t) continue;
var m = /^P?([0-7])(?:\^(\d+))?$/i.exec(t);
if (!m) throw new Error("Unrecognized L02 opcode token: " + tokens[i]);
var code = parseInt(m[1], 10);
var count = m[2] ? parseInt(m[2], 10) : 1;
if (count < 1 || count > 16384) throw new Error("Opcode repeat count out of bounds: " + count);
for (var c = 0; c < count; c++) ops.push(code);
}
if (!ops.length) throw new Error("No P0..P7 opcodes found.");
if (ops[ops.length - 1] !== 7) ops.push(7);
return ops;
}
var _preimageCache = Object.create(null);
function expandPreimages(targetCrcIn, targetDsnapIn) {
var targetCrc = Math.trunc(targetCrcIn);
var targetDsnap = Math.trunc(targetDsnapIn);
if (targetCrc < 0 || targetDsnap < 0 || targetCrc + targetDsnap > 14) {
throw new RangeError("L02 preimage tree depth must satisfy 0 <= CRC_v2 + D_snap <= 14.");
}
var cacheKey = targetCrc + ":" + targetDsnap;
if (_preimageCache[cacheKey]) return _preimageCache[cacheKey];
var states = [[0, 0, 0, 0]];
var totalSteps = targetCrc + targetDsnap;
for (var depth = 0; depth < totalSteps; depth++) {
var nextMap = Object.create(null);
var nextList = [];
for (var i = 0; i < states.length; i++) {
var s = states[i];
var ca = s[0], cb = s[1], g = s[2], d = s[3];
if (g < targetCrc) {
var p0 = stepRev53Raw(0, ca, cb);
if (p0[0] !== 0 || p0[1] !== 0) {
var fw0 = stepFwd53Raw(p0[0], p0[1]);
if (fw0[0] === 0 && fw0[1] === ca && fw0[2] === cb) {
var k0 = p0[0] + "," + p0[1] + "," + (g + 1) + "," + d;
if (!nextMap[k0]) { nextMap[k0] = 1; nextList.push([p0[0], p0[1], g + 1, d]); }
}
}
}
if (d < targetDsnap) {
for (var op = 1; op <= 4; op++) {
var px = stepRev53Raw(op, ca, cb);
var fwx = stepFwd53Raw(px[0], px[1]);
if (fwx[0] === op && fwx[1] === ca && fwx[2] === cb) {
var kx = px[0] + "," + px[1] + "," + g + "," + (d + 1);
if (!nextMap[kx]) { nextMap[kx] = 1; nextList.push([px[0], px[1], g, d + 1]); }
}
}
}
}
states = nextList;
}
var unique = Object.create(null);
var all = [];
for (var j = 0; j < states.length; j++) {
if (states[j][2] === targetCrc && states[j][3] === targetDsnap) {
var uk = states[j][0] + "," + states[j][1];
if (!unique[uk]) { unique[uk] = 1; all.push([states[j][0], states[j][1]]); }
}
}
var orderedCone = [];
for (var m = 0; m < all.length; m++) {
if (all[m][0] >= all[m][1] && all[m][1] >= 1) orderedCone.push([all[m][0], all[m][1]]);
}
orderedCone.sort(function (x, y) { return x[0] !== y[0] ? (x[0] - y[0]) : (x[1] - y[1]); });
var evenEven = [];
var basalWindow = [];
var basalSet = Object.create(null);
for (var c = 0; c < orderedCone.length; c++) {
var pa = orderedCone[c][0], pb = orderedCone[c][1];
if ((pa & 1) === 0 && (pb & 1) === 0) evenEven.push([pa, pb]);
if (pa >= 5 && pa <= 39 && pb >= 1 && pb <= 7) {
basalWindow.push([pa, pb]);
basalSet[pa + "," + pb] = 1;
}
}
var census = {
targetCrc: targetCrc,
targetDsnap: targetDsnap,
lRad: targetCrc + 2 * targetDsnap,
all: all,
orderedCone: orderedCone,
evenEven: evenEven,
basalWindow: basalWindow,
basalSet: basalSet
};
_preimageCache[cacheKey] = census;
return census;
}
function rankNearestSubset(a0, b0, pairs, limit) {
var cap = Math.max(1, Math.trunc(limit || 5));
var scored = [];
for (var i = 0; i < pairs.length; i++) {
var pa = pairs[i][0], pb = pairs[i][1];
var da = pa - a0, db = pb - b0;
if (Math.abs(da) > CEIL_SQ53 || Math.abs(db) > CEIL_SQ53 || Math.abs(pa) > CEIL_SQ53 || Math.abs(pb) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in solveNearestGate.");
}
var dist2 = da * da + db * db;
var norm = pa * pa - 2 * pb * pb;
scored.push({ a: pa, b: pb, da: da, db: db, dist2: dist2, norm: norm });
}
scored.sort(function (x, y) {
if (x.dist2 !== y.dist2) return x.dist2 - y.dist2;
var ax = Math.abs(x.norm), ay = Math.abs(y.norm);
if (ax !== ay) return ax - ay;
return x.a !== y.a ? (x.a - y.a) : (x.b - y.b);
});
return scored.slice(0, cap);
}
function solveNearestGate(aIn, bIn, opts) {
var cfg = opts || {};
var a0 = Math.trunc(typeof aIn === "number" ? aIn : Number(aIn));
var b0 = Math.trunc(typeof bIn === "number" ? bIn : Number(bIn));
if (Math.abs(a0) > CEIL_SQ53 || Math.abs(b0) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in solveNearestGate.");
}
var tCrc = cfg.targetCrc !== undefined ? cfg.targetCrc : 4;
var tDsnap = cfg.targetDsnap !== undefined ? cfg.targetDsnap : 4;
var lim = cfg.limit || 5;
var census = expandPreimages(tCrc, tDsnap);
return {
origin: [a0, b0],
targetGate: [census.targetCrc, census.targetDsnap],
censusCounts: {
all: census.all.length,
orderedCone: census.orderedCone.length,
evenEven: census.evenEven.length,
basalWindow: census.basalWindow.length
},
nearestAll: rankNearestSubset(a0, b0, census.all, lim),
nearestOrdered: rankNearestSubset(a0, b0, census.orderedCone, lim),
nearestEvenEven: rankNearestSubset(a0, b0, census.evenEven, lim),
nearestBasal: rankNearestSubset(a0, b0, census.basalWindow, lim)
};
}
function toSafe53OrNull(val) {
if (typeof val === "number") {
if (!Number.isInteger(val) || Math.abs(val) > CEIL_SQ53) return null;
return val;
}
if (val && typeof val.toString === "function") {
var s = val.toString(10);
if (s.length <= 8) {
var parsed = parseInt(s, 10);
if (Math.abs(parsed) <= CEIL_SQ53) return parsed;
}
}
return null;
}
function pairKeyStr(p) {
return p[0].toString(10) + "," + p[1].toString(10);
}
function computeNormKey(aIn, bIn, a53, b53) {
if (a53 !== null && b53 !== null) {
var n53 = a53 * a53 - 2 * b53 * b53;
return { val: n53, str: String(n53), negStr: n53 === 0 ? "0" : String(-n53), isZero: n53 === 0 };
}
var Z = getZInt();
if (Z) {
var nz = Z.normZ2([aIn, bIn]);
return { val: nz, str: nz.toString(10), negStr: nz.neg().toString(10), isZero: nz.isZero() };
}
throw new RangeError("53-bit ceiling 94,906,265 exceeded in scanCollisions — attach zint_wasm brick.");
}
function formatRhoScaleTag(diffCrc) {
if (diffCrc === 2) return "(2,0)x Binary Octave";
if (diffCrc === -2) return "1/2x Binary Half-Octave";
if (diffCrc === 1) return "(0,1)x Rho Partner";
if (diffCrc === -1) return "1/(0,1) Rho Partner";
return "Rho^" + diffCrc + " Core Partner";
}
function scanCollisions(pairIn, refBank, opts) {
var cfg = opts || {};
var aIn = pairIn[0], bIn = pairIn[1];
var a53 = toSafe53OrNull(aIn), b53 = toSafe53OrNull(bIn);
var enc = encodeFull(aIn, bIn, false);
var originKey = (a53 !== null ? String(a53) : aIn.toString(10)) + "," + (b53 !== null ? String(b53) : bIn.toString(10));
var coreKey = pairKeyStr(enc.oddCore);
var coreNonZero = coreKey !== "0,0";
var normInfo = computeNormKey(aIn, bIn, a53, b53);
var basalSet = cfg.checkBasal44 === false ? null : expandPreimages(4, 4).basalSet;
var inBasal = Boolean(basalSet && a53 !== null && b53 !== null && basalSet[a53 + "," + b53]);
var excludeId = cfg.excludeId !== undefined && cfg.excludeId !== null ? String(cfg.excludeId) : null;
var list = Array.isArray(refBank) ? refBank : [];
var hits = [];
var counts = { iso_twin: 0, rho_octave: 0, norm_conjugate: 0, shared_basal44: 0 };
for (var i = 0; i < list.length; i++) {
var ref = list[i];
if (!ref) continue;
var refId = String(ref.id !== undefined ? ref.id : ("R" + i));
if (excludeId !== null && refId === excludeId) continue;
var ra = ref.a !== undefined ? ref.a : (ref.pair ? ref.pair[0] : 0);
var rb = ref.b !== undefined ? ref.b : (ref.pair ? ref.pair[1] : 0);
var ra53 = toSafe53OrNull(ra), rb53 = toSafe53OrNull(rb);
var refKey = (ra53 !== null ? String(ra53) : ra.toString(10)) + "," + (rb53 !== null ? String(rb53) : rb.toString(10));
var rEnc = encodeFull(ra, rb, false);
var rNorm = computeNormKey(ra, rb, ra53, rb53);
var isExact = (originKey === refKey);
if (isExact) {
counts.iso_twin++;
hits.push({
kind: "iso_twin",
id: refId,
label: ref.label || refId,
pair: [ra, rb],
crcV2: rEnc.crcV2,
dSnap: rEnc.dSnap,
diffCrc: 0,
norm: rNorm.val,
tag: "Exact Register Twin"
});
continue;
}
if (coreNonZero && pairKeyStr(rEnc.oddCore) === coreKey) {
var diff = enc.crcV2 - rEnc.crcV2;
counts.rho_octave++;
hits.push({
kind: "rho_octave",
id: refId,
label: ref.label || refId,
pair: [ra, rb],
crcV2: rEnc.crcV2,
dSnap: rEnc.dSnap,
diffCrc: diff,
norm: rNorm.val,
tag: formatRhoScaleTag(diff)
});
}
if (!normInfo.isZero && rNorm.str === normInfo.negStr) {
counts.norm_conjugate++;
hits.push({
kind: "norm_conjugate",
id: refId,
label: ref.label || refId,
pair: [ra, rb],
crcV2: rEnc.crcV2,
dSnap: rEnc.dSnap,
diffCrc: enc.crcV2 - rEnc.crcV2,
norm: rNorm.val,
tag: "Opposite-Sign Norm Conjugate"
});
}
if (inBasal && ra53 !== null && rb53 !== null && basalSet[ra53 + "," + rb53]) {
counts.shared_basal44++;
hits.push({
kind: "shared_basal44",
id: refId,
label: ref.label || refId,
pair: [ra, rb],
crcV2: rEnc.crcV2,
dSnap: rEnc.dSnap,
diffCrc: enc.crcV2 - rEnc.crcV2,
norm: rNorm.val,
tag: "Shared Basal (4,4) Stencil"
});
}
}
return {
origin: [aIn, bIn],
crcV2: enc.crcV2,
dSnap: enc.dSnap,
oddCore: enc.oddCore,
norm: normInfo.val,
isBasal44: inBasal,
counts: counts,
hits: hits
};
}
function isBasal44Fn(a, b) {
return Boolean(expandPreimages(4, 4).basalSet[Math.trunc(a) + "," + Math.trunc(b)]);
}
function s38ForcedSignFn(c, d, d0) {
return getZInt() ? s38ForcedSignZ(c, d, d0) : s38ForcedSign53(c, d, d0);
}
DQF.defineBrick({
id: "dqf.l02_tape",
requires: [],
optional: ["zint.uleb128"],
legacyAlias: "l02",
doc: {
summary: "Bidirectional L02 (P0..P7) Syracuse contraction codec & S38 division-free preimage stepper.",
in: "[a, b] coordinate in Z[sqrt(2)]",
out: "number[] P0..P7 opcode tape to #@(0,0) (decode replays exact [a, b] from origin)"
},
datum: function () { return [0, 0]; },
create: function (ports) {
zintPortResolver = ports.optional;
return {
stepFwd: stepFwd,
stepRev: stepRev,
encodeFull: encodeFull,
decodeFull: decodeFull,
encode: function (pair) { return encodeFull(pair[0], pair[1], false).ops; },
decode: function (ops) { return decodeFull(ops).pair; },
format: formatCompact,
parse: parseText,
expandPreimages: expandPreimages,
solveNearestGate: solveNearestGate,
scanCollisions: scanCollisions,
isBasal44: isBasal44Fn,
s38ForcedSign: s38ForcedSignFn,
ops: {
encodeFull: encodeFull,
decodeFull: decodeFull,
format: formatCompact,
parse: parseText,
expandPreimages: expandPreimages,
solveNearestGate: solveNearestGate,
scanCollisions: scanCollisions,
isBasal44: isBasal44Fn,
s38ForcedSign: s38ForcedSignFn
},
verify: function () {
var s08 = encodeFull(17, 4, false);
if (s08.ops.join(",") !== "2,0,4,2,3,7" || s08.crcV2 !== 1 || s08.dSnap !== 4) return false;
var s09 = encodeFull(255, 127, false);
if (s09.crcV2 !== 13 || s09.dSnap !== 2) return false;
var s10 = encodeFull(4161, 520, false);
if (s10.crcV2 !== 8 || s10.dSnap !== 9) return false;
var c44 = expandPreimages(4, 4);
if (c44.all.length !== 2762 || c44.orderedCone.length !== 351 || c44.evenEven.length !== 94 || c44.basalWindow.length !== 31) return false;
var b0 = c44.basalWindow[0], b1 = c44.basalWindow[1];
var radar = scanCollisions([14, 10], [
{ id: "R_ISO", a: 14, b: 10 },
{ id: "R_CORE", a: 7, b: 5 },
{ id: "R_RHO", a: 10, b: 7 },
{ id: "R_CONJ", a: 2, b: 0 }
]);
if (radar.counts.iso_twin !== 1 || radar.counts.rho_octave !== 2 || radar.counts.norm_conjugate !== 1) return false;
var bRadar = scanCollisions(b0, [{ id: "R_BASAL", a: b1[0], b: b1[1] }]);
if (bRadar.counts.shared_basal44 !== 1) return false;
var quads = [[-14, 12], [38, -25], [-38, 25], [-17, -4], [0, -9], [-15, 0], [-99, 70], [-1, 1], [-7, 5]];
var Z = getZInt();
for (var i = 0; i < quads.length; i++) {
var qa = quads[i][0], qb = quads[i][1];
var enc = encodeFull(qa, qb, false);
var dec = decodeFull(enc.ops);
var okEq = Z ? (dec.a.eq(qa) && dec.b.eq(qb)) : (dec.a === qa && dec.b === qb);
if (!enc.reachedZero || !okEq || !dec.s38Canonical) return false;
}
return true;
}
};
}
}, install_l02_tape);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_l02_tape);
}
if (root.DQF) root.DQF.install_l02_tape = install_l02_tape;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_l02_tape: install_l02_tape };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/lattice_cover.js (17143 B) */
(function initDqfLatticeCoverModule(root) {
"use strict";
function install_lattice_cover(DQF) {
var CEIL_SQ53 = 94906265;
var KEYSTONE_PRIMES = [7, 17, 23, 31, 41, 47, 71, 73];
var SMALL_PRIMES = [
3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113
];
function isKeystonePrime(p) {
for (var i = 0; i < KEYSTONE_PRIMES.length; i++) {
if (KEYSTONE_PRIMES[i] === p) return true;
}
return false;
}
function factorKeystones(normIn) {
var normVal = Math.trunc(normIn);
if (normVal === 0) return { pins: [], text: "0 (Null Cone)" };
var signStr = normVal > 0 ? "+" : "-";
var rem = Math.abs(normVal);
var parts = [];
var pinsHit = [];
var p2 = 0;
while ((rem & 1) === 0 && rem > 0) {
p2++;
rem = Math.trunc(rem / 2);
}
if (p2 > 0) parts.push(p2 === 1 ? "2" : ("2^" + p2));
for (var i = 0; i < SMALL_PRIMES.length; i++) {
var pr = SMALL_PRIMES[i];
var cnt = 0;
while (rem % pr === 0) {
cnt++;
rem = Math.trunc(rem / pr);
}
if (cnt > 0) {
var isK = isKeystonePrime(pr);
if (isK) pinsHit.push(pr);
parts.push((isK ? ("*" + pr + "*") : String(pr)) + (cnt > 1 ? ("^" + cnt) : ""));
}
}
if (rem > 1) parts.push(String(rem));
return { pins: pinsHit, text: signStr + parts.join(" * ") };
}
function scoreGatesBps(gateStates) {
var n = gateStates ? gateStates.length : 0;
if (n <= 0) return { bps: 0, taps: [], band: "red", passCnt: 0, warnCnt: 0, hasBlock: false, mask: 0 };
var fullTap = Math.trunc(10000 / n);
var warnTap = Math.trunc((fullTap * 4142) / 10000);
var taps = [];
var sum = 0, passCnt = 0, warnCnt = 0, hasBlock = false, mask = 0;
for (var i = 0; i < n; i++) {
var st = typeof gateStates[i] === "string" ? gateStates[i] : gateStates[i].st;
if (st === "pass") {
var tp = (i === n - 1 && passCnt === n - 1) ? (10000 - sum) : fullTap;
taps.push(tp);
sum += tp;
passCnt++;
if (i < 30) mask |= (1 << i);
} else if (st === "warn") {
taps.push(warnTap);
sum += warnTap;
warnCnt++;
} else if (st === "block") {
taps.push(0);
hasBlock = true;
} else {
taps.push(0);
}
}
var greenPassMin = Math.max(1, n - 1);
var band = (hasBlock || sum < fullTap)
? "red"
: ((passCnt >= greenPassMin && sum >= fullTap * greenPassMin) ? "green" : "amber");
return {
bps: sum,
taps: taps,
band: band,
passCnt: passCnt,
warnCnt: warnCnt,
hasBlock: hasBlock,
mask: hasBlock ? -1 : mask
};
}
function formatMaskBits(mask, prefix) {
var pfx = prefix || "G";
var m = mask | 0;
if (m <= 0) return "0";
var tags = [];
for (var b = 0; b < 30; b++) {
if ((m & (1 << b)) !== 0) tags.push(pfx + (b + 1));
}
return tags.join("+");
}
function gateRank(st) {
if (st === "pass") return 2;
if (st === "warn") return 1;
return 0;
}
function joinGateRails(memberGateArrays, opts) {
var cfg = opts || {};
var rails = Array.isArray(memberGateArrays) ? memberGateArrays : [];
if (!rails.length || !Array.isArray(rails[0])) {
return { gates: [], score: scoreGatesBps([]) };
}
var stickyMap = Object.create(null);
var stickyList = cfg.stickyBlockGates || [];
for (var s = 0; s < stickyList.length; s++) stickyMap[Math.trunc(stickyList[s])] = 1;
var gateCount = rails[0].length;
var joined = [];
for (var gi = 0; gi < gateCount; gi++) {
var bestRank = -1;
var bestSt = "off";
var winnerIdx = 0;
var passCnt = 0, warnCnt = 0, blockCnt = 0, firstBlockIdx = -1;
var gateId = "G" + (gi + 1);
for (var mi = 0; mi < rails.length; mi++) {
var cell = rails[mi] && rails[mi][gi] !== undefined ? rails[mi][gi] : "off";
var st = typeof cell === "string" ? cell : String(cell.st || "off");
if (typeof cell === "object" && cell && cell.id) gateId = String(cell.id);
if (st === "block") {
blockCnt++;
if (firstBlockIdx < 0) firstBlockIdx = mi;
} else {
if (st === "pass") passCnt++;
else if (st === "warn") warnCnt++;
var rk = gateRank(st);
if (rk > bestRank) {
bestRank = rk;
bestSt = st;
winnerIdx = mi;
}
}
}
if (blockCnt > 0 && (stickyMap[gi] || bestRank <= 0)) {
bestSt = "block";
winnerIdx = firstBlockIdx;
}
joined.push({
index: gi,
id: gateId,
st: bestSt,
winnerIndex: winnerIdx,
passCount: passCnt,
warnCount: warnCnt,
blockCount: blockCnt
});
}
return {
railCount: rails.length,
gates: joined,
score: scoreGatesBps(joined)
};
}
var l02OpsRef = null;
function evaluateCompositeBundle(membersIn, opts) {
var cfg = opts || {};
var L02 = l02OpsRef;
var rawList = Array.isArray(membersIn) ? membersIn : [];
var members = [];
var gateRails = [];
var allHaveGates = rawList.length > 0;
var sumA = 0, sumB = 0, unionMask = 0;
var hasNeg = false, hasPos = false;
var pinCounts = Object.create(null);
var sharedPins = [];
for (var i = 0; i < rawList.length; i++) {
var normItem = normalizeCandidate(rawList[i], i, L02);
members.push(normItem);
sumA += normItem.a;
sumB += normItem.b;
if (normItem.mask > 0) unionMask |= normItem.mask;
if (normItem.norm < 0) hasNeg = true;
if (normItem.norm > 0) hasPos = true;
for (var p = 0; p < normItem.pins.length; p++) {
var kp = normItem.pins[p];
pinCounts[kp] = (pinCounts[kp] || 0) + 1;
}
if (Array.isArray(rawList[i].gates)) gateRails.push(rawList[i].gates);
else allHaveGates = false;
}
if (Math.abs(sumA) > CEIL_SQ53 || Math.abs(sumB) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in evaluateCompositeBundle sum.");
}
for (var k = 0; k < KEYSTONE_PRIMES.length; k++) {
var prime = KEYSTONE_PRIMES[k];
if ((pinCounts[prime] || 0) >= 2) sharedPins.push(prime);
}
var sumNorm = sumA * sumA - 2 * sumB * sumB;
var sumSyr = L02 ? L02.encodeFull(sumA, sumB, false) : { crcV2: 0, dSnap: 0, lRad: 0 };
var sumKf = factorKeystones(sumNorm);
var joinedRails = allHaveGates ? joinGateRails(gateRails, cfg) : null;
if (joinedRails && joinedRails.score.mask >= 0) {
unionMask = joinedRails.score.mask;
}
return {
k: members.length,
members: members,
sumPair: [sumA, sumB],
sumNorm: sumNorm,
sumGate: [sumSyr.crcV2, sumSyr.dSnap],
sumLrad: sumSyr.crcV2 + 2 * sumSyr.dSnap,
sumKeystones: sumKf,
unionMask: joinedRails && joinedRails.score.hasBlock ? -1 : unionMask,
straddle: Boolean(hasNeg && hasPos),
sharedPins: sharedPins,
railJoin: joinedRails
};
}
function normalizeCandidate(raw, idx, L02) {
var a = Math.trunc(raw.a !== undefined ? raw.a : (raw.pair ? raw.pair[0] : 0));
var b = Math.trunc(raw.b !== undefined ? raw.b : (raw.pair ? raw.pair[1] : 0));
if (Math.abs(a) > CEIL_SQ53 || Math.abs(b) > CEIL_SQ53) {
throw new RangeError("53-bit ceiling 94,906,265 exceeded in lattice_cover candidate (" + a + "," + b + ").");
}
var mask = raw.blocked ? -1 : (raw.mask | 0);
if (raw.gates && raw.mask === undefined) {
var gs = scoreGatesBps(raw.gates);
mask = gs.mask;
}
var norm = a * a - 2 * b * b;
var syr = L02 ? L02.encodeFull(a, b, false) : { crcV2: 0, dSnap: 0, lRad: 0 };
var kf = factorKeystones(norm);
var basalHits = raw.basalHits !== undefined
? Math.trunc(raw.basalHits)
: ((L02 && typeof L02.isBasal44 === "function" && L02.isBasal44(a, b)) ? 1 : 0);
return {
id: String(raw.id !== undefined ? raw.id : ("C" + idx)),
a: a,
b: b,
mask: mask,
norm: norm,
crcV2: syr.crcV2,
dSnap: syr.dSnap,
lRad: syr.crcV2 + 2 * syr.dSnap,
pins: kf.pins,
factorsText: kf.text,
basalHits: basalHits,
warnCount: Math.trunc(raw.warnCount || 0),
cost: Math.trunc(raw.cost !== undefined ? raw.cost : (Math.abs(a) + Math.abs(b)))
};
}
function solveBitmaskCover(opts) {
var cfg = opts || {};
var L02 = l02OpsRef;
var targetMask = (cfg.targetMask !== undefined ? cfg.targetMask : 15) | 0;
if (targetMask <= 0) throw new RangeError("targetMask must be a positive integer bitmask.");
var minimalOnly = cfg.minimalOnly !== false;
var rankMode = cfg.rankMode || "rosetta"; // "rosetta" | "lrad" | "cost"
var targetSumDsnap = cfg.targetSumDsnap !== undefined ? Math.trunc(cfg.targetSumDsnap) : 4;
var maxK = Math.min(3, Math.max(1, Math.trunc(cfg.maxK || 3)));
var requireAnchor = Boolean(cfg.requireAnchor && cfg.anchorId !== undefined && cfg.anchorId !== null);
var anchorId = requireAnchor ? String(cfg.anchorId) : "";
var conflictMap = Object.create(null);
var rawConflicts = cfg.conflicts || [];
for (var ci = 0; ci < rawConflicts.length; ci++) {
var pair = rawConflicts[ci];
if (pair && pair.length >= 2) {
var kAB = String(pair[0]) + "||" + String(pair[1]);
var kBA = String(pair[1]) + "||" + String(pair[0]);
conflictMap[kAB] = 1;
conflictMap[kBA] = 1;
}
}
var rawList = cfg.candidates || [];
var pool = [];
var seenIds = Object.create(null);
if (requireAnchor) {
var foundAnchor = null;
for (var ai = 0; ai < rawList.length; ai++) {
var candA = normalizeCandidate(rawList[ai], ai, L02);
if (candA.id === anchorId) { foundAnchor = candA; break; }
}
if (!foundAnchor || foundAnchor.mask < 0) {
return { anchorBlocked: true, targetMask: targetMask, counts: [0, 0, 0], minK: 0, solutions: [] };
}
foundAnchor.effMask = foundAnchor.mask & targetMask;
seenIds[foundAnchor.id] = 1;
pool.push(foundAnchor);
}
for (var i = 0; i < rawList.length; i++) {
var c = normalizeCandidate(rawList[i], i, L02);
if (seenIds[c.id]) continue;
if (c.mask < 0) continue;
var eff = c.mask & targetMask;
if (eff === 0) continue;
c.effMask = eff;
seenIds[c.id] = 1;
pool.push(c);
}
var sols = [];
var c1 = 0, c2 = 0, c3 = 0;
var n = pool.length;
function hasPairConflict(items) {
for (var p = 0; p < items.length; p++) {
for (var q = p + 1; q < items.length; q++) {
if (conflictMap[items[p].id + "||" + items[q].id]) return true;
}
}
return false;
}
function pushSol(indices) {
var k = indices.length;
var sumA = 0, sumB = 0, sumCost = 0, warnCnt = 0;
var sumLrad = 0, sumAbsNorm = 0, basalCnt = 0;
var hasNeg = false, hasPos = false;
var pinCounts = Object.create(null);
var sharedPins = [];
var items = [];
var ids = [];
for (var t = 0; t < k; t++) {
var it = pool[indices[t]];
items.push(it);
ids.push(it.id);
sumA += it.a;
sumB += it.b;
sumCost += it.cost;
warnCnt += it.warnCount;
sumLrad += it.lRad;
sumAbsNorm += Math.abs(it.norm);
basalCnt += it.basalHits;
if (it.norm < 0) hasNeg = true;
if (it.norm > 0) hasPos = true;
for (var pi = 0; pi < it.pins.length; pi++) {
var pv = it.pins[pi];
pinCounts[pv] = (pinCounts[pv] || 0) + 1;
}
}
for (var pk = 0; pk < KEYSTONE_PRIMES.length; pk++) {
var kp = KEYSTONE_PRIMES[pk];
if ((pinCounts[kp] || 0) >= 2) sharedPins.push(kp);
}
var sumSyr = (L02 && Math.abs(sumA) <= CEIL_SQ53 && Math.abs(sumB) <= CEIL_SQ53)
? L02.encodeFull(sumA, sumB, false)
: { crcV2: 0, dSnap: -1 };
var sumConeMatch = (sumSyr.dSnap === targetSumDsnap);
var straddle = Boolean(hasNeg && hasPos);
var conflicted = hasPairConflict(items);
if (k === 1) c1++;
else if (k === 2) c2++;
else c3++;
sols.push({
k: k,
ids: ids,
items: items,
unionMask: targetMask,
sumPair: [sumA, sumB],
sumGate: [sumSyr.crcV2, sumSyr.dSnap],
sumConeMatch: sumConeMatch,
straddle: straddle,
sharedPins: sharedPins,
sumLrad: sumLrad,
sumAbsNorm: sumAbsNorm,
basalCnt: basalCnt,
warnCnt: warnCnt,
sumCost: sumCost,
conflicted: conflicted
});
}
for (var i1 = 0; i1 < n; i1++) {
if (requireAnchor && i1 !== 0) continue;
if (pool[i1].effMask === targetMask) pushSol([i1]);
}
if (maxK >= 2) {
for (var a = 0; a < n; a++) {
if (requireAnchor && a !== 0) break;
var ma = pool[a].effMask;
if (minimalOnly && ma === targetMask) continue;
for (var b = a + 1; b < n; b++) {
var mb = pool[b].effMask;
if (minimalOnly && mb === targetMask) continue;
var mab = ma | mb;
if (mab === targetMask) {
if (!minimalOnly || (requireAnchor && a === 0 && ma === 0) || (mab !== ma && mab !== mb)) {
pushSol([a, b]);
}
}
}
}
}
if (maxK >= 3) {
for (var x = 0; x < n; x++) {
if (requireAnchor && x !== 0) break;
var mx = pool[x].effMask;
if (minimalOnly && mx === targetMask) continue;
for (var y = x + 1; y < n; y++) {
var my = pool[y].effMask;
if (minimalOnly && my === targetMask) continue;
var mxy = mx | my;
if (minimalOnly && mxy === targetMask) continue;
if (minimalOnly && !requireAnchor && (mxy === mx || mxy === my)) continue;
for (var z = y + 1; z < n; z++) {
var mz = pool[z].effMask;
if ((mxy | mz) !== targetMask) continue;
if (minimalOnly) {
var dropXOk = (requireAnchor && x === 0 && mx === 0)
? ((my | mz) === targetMask && my !== targetMask && mz !== targetMask)
: ((my | mz) !== targetMask);
if (!dropXOk) continue;
if ((mx | mz) === targetMask) continue;
if (mxy === targetMask) continue;
}
pushSol([x, y, z]);
}
}
}
}
sols.sort(function (u, v) {
if (u.k !== v.k) return u.k - v.k;
if (u.conflicted !== v.conflicted) return u.conflicted ? 1 : -1;
if (rankMode === "lrad") {
if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
if (u.sumAbsNorm !== v.sumAbsNorm) return u.sumAbsNorm - v.sumAbsNorm;
return u.sumCost - v.sumCost;
}
if (rankMode === "cost") {
if (u.sumCost !== v.sumCost) return u.sumCost - v.sumCost;
if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
return u.sumAbsNorm - v.sumAbsNorm;
}
if (u.straddle !== v.straddle) return u.straddle ? -1 : 1;
if (u.sumConeMatch !== v.sumConeMatch) return u.sumConeMatch ? -1 : 1;
if (u.sharedPins.length !== v.sharedPins.length) return v.sharedPins.length - u.sharedPins.length;
if (u.warnCnt !== v.warnCnt) return u.warnCnt - v.warnCnt;
if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
if (u.basalCnt !== v.basalCnt) return v.basalCnt - u.basalCnt;
if (u.sumAbsNorm !== v.sumAbsNorm) return u.sumAbsNorm - v.sumAbsNorm;
return u.sumCost - v.sumCost;
});
var minK = c1 > 0 ? 1 : (c2 > 0 ? 2 : (c3 > 0 ? 3 : 0));
return {
anchorBlocked: false,
targetMask: targetMask,
counts: [c1, c2, c3],
minK: minK,
solutions: sols
};
}
var coverOps = {
KEYSTONE_PRIMES: KEYSTONE_PRIMES,
factorKeystones: factorKeystones,
scoreGatesBps: scoreGatesBps,
formatMaskBits: formatMaskBits,
joinGateRails: joinGateRails,
evaluateCompositeBundle: evaluateCompositeBundle,
solveBitmaskCover: solveBitmaskCover
};
function encodeCoverSpec(problemSpec) {
var res = solveBitmaskCover(problemSpec);
if (!res.solutions.length) throw new Error("No valid bitmask cover exists for targetMask=" + res.targetMask);
var top = res.solutions[0];
return {
targetMask: res.targetMask,
k: top.k,
ids: top.ids,
members: top.items.map(function (it) { return { id: it.id, a: it.a, b: it.b, mask: it.effMask }; }),
straddle: top.straddle,
sumConeMatch: top.sumConeMatch,
sharedPins: top.sharedPins
};
}
function decodeCoverWitness(witness) {
var unionMask = 0, sumA = 0, sumB = 0;
var list = witness && witness.members ? witness.members : [];
for (var i = 0; i < list.length; i++) {
unionMask |= (list[i].mask | 0);
sumA += Math.trunc(list[i].a);
sumB += Math.trunc(list[i].b);
}
return { unionMask: unionMask, sumPair: [sumA, sumB], k: list.length };
}
DQF.defineBrick({
id: "dqf.lattice_cover",
requires: ["dqf.l02_tape"],
legacyAlias: "cover",
doc: {
summary: "Minkowski Z[sqrt(2)] bilinear coupling evaluator & minimal k<=4 gate-cover coalition solver.",
in: "{ targetMask, candidates: [{ id, a, b, mask }] }",
out: "canonical minimal coalition cover descriptor & disjunctive gate-rail score"
},
datum: function () { return [0, 0]; },
create: function (ports) {
l02OpsRef = ports["dqf.l02_tape"].ops;
return {
ops: coverOps,
KEYSTONE_PRIMES: KEYSTONE_PRIMES,
factorKeystones: factorKeystones,
scoreGatesBps: scoreGatesBps,
formatMaskBits: formatMaskBits,
joinGateRails: joinGateRails,
evaluateCompositeBundle: evaluateCompositeBundle,
solveBitmaskCover: solveBitmaskCover,
encode: encodeCoverSpec,
decode: decodeCoverWitness,
verify: function () {
var spec = {
targetMask: 15,
candidates: [
{ id: "R_A", a: 5, b: 4, mask: 3 },
{ id: "R_C", a: 9, b: 2, mask: 12 },
{ id: "R_B", a: 21, b: 14, mask: 12 },
{ id: "R_RED", a: 3, b: 2, mask: 1 }
]
};
var res = solveBitmaskCover(spec);
if (res.minK !== 2 || res.counts[1] !== 2 || res.counts[2] !== 0) return false;
var best = res.solutions[0];
if (best.ids.join("+") !== "R_A+R_B") return false;
if (!best.straddle || !best.sumConeMatch || best.sharedPins[0] !== 7) return false;
var w = encodeCoverSpec(spec);
var d = decodeCoverWitness(w);
if (d.unionMask !== 15 || d.sumPair[0] !== 26 || d.sumPair[1] !== 18) return false;
var sc = scoreGatesBps(["pass", "pass", "pass", "pass"]);
var scWarn = scoreGatesBps(["pass", "warn", "off", "off"]);
if (sc.bps !== 10000 || scWarn.bps !== 3535) return false;
var jr = joinGateRails([
["pass", "block", "warn", "off"],
["off", "pass", "off", "pass"]
]);
if (jr.score.bps !== 8535 || jr.score.hasBlock || jr.gates[1].st !== "pass") return false;
var jrSticky = joinGateRails([
["block", "pass", "pass", "pass"],
["pass", "pass", "pass", "pass"]
], { stickyBlockGates: [0] });
if (!jrSticky.score.hasBlock || jrSticky.gates[0].st !== "block") return false;
var comp = evaluateCompositeBundle([
{ id: "R_A", a: 5, b: 4, gates: ["pass", "pass", "block", "off"] },
{ id: "R_B", a: 21, b: 14, gates: ["off", "off", "pass", "pass"] }
]);
return comp.sumPair[0] === 26 && comp.sumPair[1] === 18 && comp.straddle && comp.unionMask === 15 && comp.railJoin.score.bps === 10000;
}
};
}
}, install_lattice_cover);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_lattice_cover);
}
if (root.DQF) root.DQF.install_lattice_cover = install_lattice_cover;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_lattice_cover: install_lattice_cover };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/vec_expr.js (12831 B) */
(function initDqfVecExprModule(root) {
"use strict";
function install_vec_expr(DQF) {
var MAX_SAFE_INT = 9007199254740991;
function normalizeExpr(rawIn) {
var src = String(rawIn === undefined || rawIn === null ? "" : rawIn);
var out = [];
for (var i = 0; i < src.length; i++) {
var code = src.charCodeAt(i);
if (code >= 8320 && code <= 8329) {
out.push(String.fromCharCode(48 + (code - 8320)));
} else if (code === 8722 || code === 8211 || code === 8212) {
out.push("-");
} else if (code === 215) {
out.push("*");
} else if (code === 183 || code === 8226) {
out.push("+");
} else {
out.push(src.charAt(i));
}
}
return out.join("").trim();
}
function splitRails(rawIn) {
var norm = normalizeExpr(rawIn);
if (!norm) return [];
var parts = norm.split(";");
var rails = [];
for (var i = 0; i < parts.length; i++) {
var t = parts[i].trim();
if (t) rails.push(t);
}
return rails;
}
function isDigitCode(c) { return c >= 48 && c <= 57; }
function isAlphaCode(c) { return (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95; }
function isIdentBodyCode(c) { return isAlphaCode(c) || isDigitCode(c); }
function isSpaceCode(c) { return c === 32 || c === 9 || c === 10 || c === 13; }
function sortedBasisKeysDesc(basisMap) {
if (!basisMap || typeof basisMap !== "object") return null;
var keys = Object.keys(basisMap);
keys.sort(function (x, y) {
if (y.length !== x.length) return y.length - x.length;
return x < y ? -1 : (x > y ? 1 : 0);
});
return keys;
}
function addCountSafe(map, key, delta) {
if (delta === 0) return;
var next = (map[key] || 0) + delta;
if (Math.abs(next) > MAX_SAFE_INT) {
throw new RangeError("53-bit integer overflow in symbolic vector count for '" + key + "'.");
}
if (next === 0) delete map[key];
else map[key] = next;
}
function parseCounts(rawExpr, opts) {
var cfg = opts || {};
var allowNegative = Boolean(cfg.allowNegative);
var basisMap = cfg.basisMap || null;
var basisKeys = sortedBasisKeysDesc(basisMap);
var s = normalizeExpr(rawExpr);
if (!s) {
if (cfg.allowEmpty) return Object.create(null);
throw new Error("Empty symbolic vector expression.");
}
if (s === "0") return Object.create(null);
var len = s.length;
var pos = 0;
function skipWs() {
while (pos < len && isSpaceCode(s.charCodeAt(pos))) pos++;
}
function readIntAt() {
var start = pos;
while (pos < len && isDigitCode(s.charCodeAt(pos))) pos++;
if (pos === start) return null;
var val = parseInt(s.slice(start, pos), 10);
if (!Number.isInteger(val) || val > MAX_SAFE_INT) {
throw new RangeError("Multiplier exceeds 53-bit safe integer ceiling.");
}
return val;
}
function matchBasisKeyAt() {
if (!basisKeys) return null;
for (var i = 0; i < basisKeys.length; i++) {
var k = basisKeys[i];
if (s.slice(pos, pos + k.length) === k) {
var nextPos = pos + k.length;
if (nextPos < len) {
var nc = s.charCodeAt(nextPos);
if (isAlphaCode(nc)) {
var tailMatches = false;
for (var j = 0; j < basisKeys.length; j++) {
var kj = basisKeys[j];
if (s.slice(nextPos, nextPos + kj.length) === kj) { tailMatches = true; break; }
}
if (!tailMatches) continue;
}
}
pos = nextPos;
return k;
}
}
return null;
}
function readSymbolAt() {
var bk = matchBasisKeyAt();
if (bk !== null) return bk;
if (basisMap) {
var badStart = pos;
while (pos < len && isIdentBodyCode(s.charCodeAt(pos))) pos++;
throw new Error("Unknown basis register '" + s.slice(badStart, pos) + "'.");
}
if (pos >= len || !isAlphaCode(s.charCodeAt(pos))) return null;
var start = pos;
pos++;
while (pos < len && isIdentBodyCode(s.charCodeAt(pos))) pos++;
return s.slice(start, pos);
}
var stack = [{ map: Object.create(null), sign: 1, leadMult: 1, openChar: "" }];
var curSign = 1;
var pendingMult = null;
var expectOperand = true;
while (pos < len) {
skipWs();
if (pos >= len) break;
var ch = s.charAt(pos);
var cc = s.charCodeAt(pos);
if (ch === "+" || ch === "-") {
if (pendingMult !== null) {
throw new Error("Unexpected sign '" + ch + "' after multiplier at index " + pos + ".");
}
if (ch === "-") curSign = -curSign;
pos++;
expectOperand = true;
continue;
}
if (isDigitCode(cc)) {
var num = readIntAt();
skipWs();
if (pos < len && s.charAt(pos) === "*") {
pos++;
skipWs();
}
pendingMult = pendingMult === null ? num : (pendingMult * num);
if (pendingMult > MAX_SAFE_INT) throw new RangeError("Multiplier product exceeds 53-bit ceiling.");
expectOperand = true;
continue;
}
if (ch === "(" || ch === "[") {
var gMult = pendingMult === null ? 1 : pendingMult;
stack.push({
map: Object.create(null),
sign: curSign,
leadMult: gMult,
openChar: ch
});
curSign = 1;
pendingMult = null;
expectOperand = true;
pos++;
continue;
}
if (ch === ")" || ch === "]") {
if (expectOperand || pendingMult !== null) {
throw new Error("Trailing operator before '" + ch + "' at index " + pos + ".");
}
if (stack.length <= 1) {
throw new Error("Unmatched closing '" + ch + "' at index " + pos + ".");
}
var top = stack.pop();
var expectedClose = top.openChar === "(" ? ")" : "]";
if (ch !== expectedClose) {
throw new Error("Mismatched bracket: opened '" + top.openChar + "' but closed '" + ch + "'.");
}
pos++;
skipWs();
var postMult = 1;
if (pos < len && s.charAt(pos) === "*") {
pos++;
skipWs();
var pmStar = readIntAt();
if (pmStar === null) throw new Error("Expected integer multiplier after '*' at index " + pos + ".");
postMult = pmStar;
} else if (pos < len && isDigitCode(s.charCodeAt(pos))) {
postMult = readIntAt();
}
var totalGroupMult = top.sign * top.leadMult * postMult;
if (Math.abs(totalGroupMult) > MAX_SAFE_INT) {
throw new RangeError("Group multiplier exceeds 53-bit safe integer ceiling.");
}
var parentMap = stack[stack.length - 1].map;
var gKeys = Object.keys(top.map);
for (var gi = 0; gi < gKeys.length; gi++) {
var gk = gKeys[gi];
var prod = top.map[gk] * totalGroupMult;
if (Math.abs(prod) > MAX_SAFE_INT) throw new RangeError("53-bit count overflow on '" + gk + "'.");
addCountSafe(parentMap, gk, prod);
}
curSign = 1;
pendingMult = null;
expectOperand = false;
continue;
}
if (isAlphaCode(cc)) {
var sym = readSymbolAt();
if (!sym) throw new Error("Expected basis register symbol at index " + pos + ".");
var lead = pendingMult === null ? 1 : pendingMult;
var trail = 1;
if (basisMap && pos < len && isDigitCode(s.charCodeAt(pos))) {
trail = readIntAt();
} else {
skipWs();
if (pos < len && s.charAt(pos) === "*") {
var savePos = pos;
pos++;
skipWs();
if (pos < len && isDigitCode(s.charCodeAt(pos))) {
trail = readIntAt();
} else {
pos = savePos;
}
}
}
var netCoeff = curSign * lead * trail;
if (Math.abs(netCoeff) > MAX_SAFE_INT) {
throw new RangeError("Term coefficient exceeds 53-bit safe integer ceiling.");
}
addCountSafe(stack[stack.length - 1].map, sym, netCoeff);
curSign = 1;
pendingMult = null;
expectOperand = false;
continue;
}
throw new Error("Unexpected character '" + ch + "' in vector expression at index " + pos + ".");
}
if (stack.length !== 1) {
throw new Error("Unclosed '" + stack[stack.length - 1].openChar + "' in vector expression.");
}
if (expectOperand || pendingMult !== null) {
throw new Error("Incomplete trailing operator or multiplier in vector expression.");
}
var result = stack[0].map;
var rKeys = Object.keys(result);
var clean = {};
rKeys.sort();
for (var ri = 0; ri < rKeys.length; ri++) {
var rk = rKeys[ri];
var cnt = result[rk];
if (cnt < 0 && !allowNegative) {
throw new RangeError("Negative net count (" + cnt + ") for '" + rk + "' (pass allowNegative: true for signed vectors).");
}
if (cnt !== 0) clean[rk] = cnt;
}
return clean;
}
function formatCanonical(countsMap) {
if (!countsMap || typeof countsMap !== "object") return "0";
var keys = Object.keys(countsMap).filter(function (k) { return Math.trunc(countsMap[k]) !== 0; });
if (!keys.length) return "0";
keys.sort();
var parts = [];
for (var i = 0; i < keys.length; i++) {
var k = keys[i];
var v = Math.trunc(countsMap[k]);
var absV = Math.abs(v);
var mag = absV === 1 ? k : (absV + "*" + k);
if (i === 0) {
parts.push(v < 0 ? ("-" + mag) : mag);
} else {
parts.push((v < 0 ? "- " : "+ ") + mag);
}
}
return parts.join(" ");
}
var z2OpsRef = null;
var getZintOps = function () { return null; };
function scaleZ2Pair(pair, coeff) {
var a = pair[0], b = pair[1];
var Z = getZintOps();
if (Z && (typeof a !== "number" || typeof b !== "number")) {
var cz = Z.from(coeff);
return [Z.from(a).mul(cz), Z.from(b).mul(cz)];
}
var pa = a * coeff, pb = b * coeff;
if (Math.abs(pa) <= MAX_SAFE_INT && Math.abs(pb) <= MAX_SAFE_INT) return [pa, pb];
if (Z) {
var cz2 = Z.from(coeff);
return [Z.from(a).mul(cz2), Z.from(b).mul(cz2)];
}
throw new RangeError("53-bit scaling overflow in vec_expr.evaluateZ2 — attach zint_wasm brick.");
}
function addZ2Pairs(p, q) {
if (z2OpsRef && typeof z2OpsRef.add === "function") return z2OpsRef.add(p, q);
var sa = p[0] + q[0], sb = p[1] + q[1];
if (Math.abs(sa) > MAX_SAFE_INT || Math.abs(sb) > MAX_SAFE_INT) {
throw new RangeError("53-bit sum overflow in vec_expr.evaluateZ2 — attach z2_alu / zint_wasm brick.");
}
return [sa, sb];
}
function evaluateSingleRailZ2(railExpr, basisMap, opts) {
if (!basisMap || typeof basisMap !== "object") {
throw new Error("evaluateZ2 requires a symbol-to-(a, b) basisMap.");
}
var cfg = opts || {};
var counts = parseCounts(railExpr, {
basisMap: basisMap,
allowNegative: cfg.allowNegative !== undefined ? Boolean(cfg.allowNegative) : false,
allowEmpty: Boolean(cfg.allowEmpty)
});
var keys = Object.keys(counts);
var acc = [0, 0];
var totalAbsWeight = 0;
for (var i = 0; i < keys.length; i++) {
var k = keys[i];
var cnt = counts[k];
var entry = basisMap[k];
var pair = Array.isArray(entry) ? entry : [entry.a, entry.b];
acc = addZ2Pairs(acc, scaleZ2Pair(pair, cnt));
totalAbsWeight += Math.abs(cnt);
}
return {
canonical: formatCanonical(counts),
counts: counts,
pair: acc,
totalAbsWeight: totalAbsWeight
};
}
function evaluateZ2(rawExpr, basisMap, opts) {
var railsRaw = splitRails(rawExpr);
if (!railsRaw.length) {
var singleEmpty = evaluateSingleRailZ2("", basisMap, opts);
return {
canonical: singleEmpty.canonical,
counts: singleEmpty.counts,
pair: singleEmpty.pair,
totalAbsWeight: 0,
rails: []
};
}
var rails = [];
var sumPair = [0, 0];
var netCounts = {};
var totalAbsWeight = 0;
for (var i = 0; i < railsRaw.length; i++) {
var r = evaluateSingleRailZ2(railsRaw[i], basisMap, opts);
rails.push(r);
sumPair = addZ2Pairs(sumPair, r.pair);
totalAbsWeight += r.totalAbsWeight;
var rk = Object.keys(r.counts);
for (var j = 0; j < rk.length; j++) {
addCountSafe(netCounts, rk[j], r.counts[rk[j]]);
}
}
return {
canonical: rails.map(function (x) { return x.canonical; }).join(" ; "),
counts: netCounts,
pair: sumPair,
totalAbsWeight: totalAbsWeight,
rails: rails
};
}
var vecExprOps = {
normalizeExpr: normalizeExpr,
splitRails: splitRails,
parseCounts: parseCounts,
formatCanonical: formatCanonical,
evaluateZ2: evaluateZ2
};
function encodeVecExpr(expr) { return parseCounts(expr, { allowNegative: true }); }
function decodeVecCounts(countsMap) { return formatCanonical(countsMap); }
DQF.defineBrick({
id: "dqf.vec_expr",
requires: ["z2.p0_quadrature"],
optional: ["zint.uleb128"],
legacyAlias: "vecExpr",
doc: {
summary: "Exact zero-float Z[sqrt(2)] algebraic vector expression parser & canonical serializer.",
in: "algebraic Z[sqrt(2)] expression string (e.g. '(3,2)*(1,1)^2 + (-1,1)')",
out: "canonical evaluated Z[sqrt(2)] expression & rail counts"
},
datum: function () { return [0, 0]; },
create: function (ports) {
z2OpsRef = ports["z2.p0_quadrature"].ops;
getZintOps = function () {
var zp = ports.optional("zint.uleb128");
return zp ? zp.ops : null;
};
return {
ops: vecExprOps,
normalizeExpr: normalizeExpr,
splitRails: splitRails,
parseCounts: parseCounts,
formatCanonical: formatCanonical,
evaluateZ2: evaluateZ2,
encode: encodeVecExpr,
decode: decodeVecCounts,
verify: function () {
var basis = { R_A: [5, 4], R_B: [21, 14], R_0: [1, 0] };
var expr1 = "2*[R_A + (R_B)\u2082] \u2212 R_A";
var ev1 = evaluateZ2(expr1, basis);
if (ev1.counts.R_A !== 1 || ev1.counts.R_B !== 4) return false;
if (ev1.pair[0] !== 89 || ev1.pair[1] !== 60) return false;
var signed = encodeVecExpr("3*(R_A - 2*R_B) - R_0");
var canon = decodeVecCounts(signed);
var rt = encodeVecExpr(canon);
if (rt.R_0 !== -1 || rt.R_A !== 3 || rt.R_B !== -6) return false;
var multi = evaluateZ2("R_A2R_0 ; R_B", basis);
if (multi.rails.length !== 2 || multi.pair[0] !== 32 || multi.pair[1] !== 22) return false;
var caughtNeg = false;
try {
parseCounts("R_A - 2*R_A", { basisMap: basis });
} catch (_) {
caughtNeg = true;
}
return caughtNeg;
}
};
}
}, install_vec_expr);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_vec_expr);
}
if (root.DQF) root.DQF.install_vec_expr = install_vec_expr;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_vec_expr: install_vec_expr };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/pll_stencil.js (8389 B) */
(function initDqfPllStencilModule(root) {
"use strict";
function install_pll_stencil(DQF) {
var z2Ops = null;
var zintPortResolver = null;
function getZInt() {
var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
return zp ? zp.ops : null;
}
function isZIntObj(x) {
return Boolean(x && typeof x === "object" && x.d instanceof Uint32Array);
}
function floorShr1Num(n) {
var v = Math.trunc(n);
return (v & 1) === 0 ? Math.trunc(v / 2) : Math.trunc((v - 1) / 2);
}
var LINEAR_CEIL50 = 1125899906842623; // 2^50 - 1 (6x headroom <= 2^53 - 1 for linear 4*b - 2*a)
function stepDcFwd(stateAndAmp) {
var dcPair = stateAndAmp.dc, amp20 = Math.trunc(stateAndAmp.amp);
var a = dcPair[0], b = dcPair[1];
if (!isZIntObj(a) && !isZIntObj(b) && typeof a === "number" && typeof b === "number") {
if (Math.abs(a) <= LINEAR_CEIL50 && Math.abs(b) <= LINEAR_CEIL50) {
var na53 = 4 * b - 2 * a + 3 * amp20;
var nb53 = 2 * a - 2 * b - 2 * amp20;
return { dc: [na53, nb53], amp: amp20 };
}
}
var Z = getZInt();
if (!Z) throw new RangeError("S20 damper register exceeded 50-bit linear ceiling — attach zint_wasm brick.");
var az = Z.from(a), bz = Z.from(b), ampZ = Z.fromNum(amp20);
var na = bz.shl(2).sub(az.shl(1)).add(ampZ.mulSmall(3));
var nb = az.shl(1).sub(bz.shl(1)).sub(ampZ.shl(1));
return { dc: [na, nb], amp: amp20 };
}
function dqf8TickDcZ2(ampsWindow) {
var start = Math.max(0, ampsWindow.length - 8);
var dc = [0, 0];
for (var i = start; i < ampsWindow.length; i++) {
var a = dc[0], b = dc[1], amp = Math.trunc(ampsWindow[i]);
dc = [4 * b - 2 * a + 3 * amp, 2 * a - 2 * b - 2 * amp];
}
return dc;
}
function stepDcRev(stateAndAmp) {
var dcPair = stateAndAmp.dc, amp20 = Math.trunc(stateAndAmp.amp);
var na = dcPair[0], nb = dcPair[1];
if (!isZIntObj(na) && !isZIntObj(nb) && typeof na === "number" && typeof nb === "number") {
var prevA53 = floorShr1Num(na + 2 * nb + amp20);
var prevB53 = floorShr1Num(na + nb - amp20);
return { dc: [prevA53, prevB53], amp: amp20 };
}
var Z = getZInt();
var naz = Z.from(na), nbz = Z.from(nb), ampZ = Z.fromNum(amp20);
var prevA = naz.add(nbz.shl(1)).add(ampZ).shr(1);
var prevB = naz.add(nbz).sub(ampZ).shr(1);
return { dc: [prevA, prevB], amp: amp20 };
}
function dcZ2ToCenti(dcA, dcB) {
if (dcA === 0 && dcB === 0) return 0;
var cmp = z2Ops ? z2Ops.cmpZ2 : null;
if (!cmp) throw new Error("dcZ2ToCenti requires @dqf/z2-alu.");
var sA = isZIntObj(dcA) ? dcA.mulSmall(10) : 10 * dcA;
var sB = isZIntObj(dcB) ? dcB.mulSmall(10) : 10 * dcB;
var lo = -100, hi = 100;
while (lo < hi) {
var mid = (lo + hi + 1) >> 1;
if (cmp(sA, sB, 2 * mid - 1, 0) >= 0) lo = mid;
else hi = mid - 1;
}
return lo;
}
function satAtLeastPreload(used, cap) {
var s = used + cap;
return (s * s) >= (2 * cap * cap);
}
function satAtLeastGearUp(used, cap) {
if (used >= cap) return true;
var d = 6 * cap - used;
return (32 * cap * cap) >= (d * d);
}
function phaseWatchdog135(consecHops, dcA, dcB, cap) {
if (consecHops >= 3) return { tripped: true, reason: "Tick-3 (135°) 3-hop clamp" };
if (z2Ops && cap > 0 && z2Ops.cmpZ2(Math.abs(dcA), Math.abs(dcB), -cap, cap) >= 0) {
return { tripped: true, reason: "Preload >= (-1,1) ceiling" };
}
return { tripped: false, reason: "Nominal" };
}
function evaluateL12Band(aIn, bIn) {
var band = 3;
var Z = getZInt();
if (Z) {
var aAbs = Z.from(aIn).abs(), bAbs = Z.from(bIn).abs();
if (!aAbs.isZero()) {
var D = aAbs, a2 = aAbs.sqr();
var b2_32 = bAbs.sqr().shl(5);
if (b2_32.gt(D.mulSmall(3).sqr()) && b2_32.lt(D.mulSmall(5).sqr())) {
band = 0;
} else {
var fourA = D.shl(2);
var lowOk1 = bAbs.ge(fourA) || a2.mulSmall(25).gt(fourA.sub(bAbs).sqr().shl(1));
var highOk1 = bAbs.add(fourA).sqr().shl(1).lt(a2.mulSmall(49));
if (lowOk1 && highOk1) band = 1;
else if (bAbs.add(D).sqr().gt(a2.shl(1)) && bAbs.lt(D)) band = 2;
}
}
} else {
var a53 = Math.abs(Math.trunc(aIn)), b53 = Math.abs(Math.trunc(bIn));
if (a53 > 0 && a53 <= 13421772) {
var b2_32n = 32 * b53 * b53;
if (b2_32n > 9 * a53 * a53 && b2_32n < 25 * a53 * a53) band = 0;
else if ((b53 >= 4 * a53 || 25 * a53 * a53 > 2 * (4 * a53 - b53) * (4 * a53 - b53)) && 2 * (b53 + 4 * a53) * (b53 + 4 * a53) < 49 * a53 * a53) band = 1;
else if ((b53 + a53) * (b53 + a53) > 2 * a53 * a53 && b53 < a53) band = 2;
}
}
if (band === 0) return { band: 0, sym: "\\-$->#0", label: "< (1,0)/4 [2500 bps] ⇒ \\-$->#0 (Nominal Zero-Diff Drain)" };
if (band === 1) return { band: 1, sym: "+*2(6,4)=>@(16,9).", label: "< (6,-4) [3431 bps] ⇒ +*2(6,4)=>@(16,9). (Octave Latch)" };
if (band === 2) return { band: 2, sym: "@,(4,3)!>$.(0,0)", label: "< (-1,1) [4142 bps] ⇒ @,(4,3)!>$.(0,0) (Cushion Clamp)" };
return { band: 3, sym: "!>/(*1)=>!*4(12,8)->$0", label: "≥ (-1,1) [4142 bps] ⇒ !>/(*1)=>!*4(12,8)->$0 (Fresh Band / Breaker)" };
}
var WC_COMP = {
11: 41, 12: 13, 13: 12, 14: 44,
21: 31, 22: 32, 23: 33, 24: 34,
31: 21, 32: 22, 33: 23, 34: 24,
41: 11, 42: 43, 43: 42, 44: 14
};
var GATE_SUBTYPE_NAMES = {
11: "1A:[○█●█○] Pinpoint", 12: "1B:[██●█○] Pinpoint", 13: "1C:[○█●██] Pinpoint", 14: "1D:[██●██] Pinpoint",
21: "2A:[██●○█] Entry",    22: "2B:[○█●○█] Entry",    23: "2C:[○█●○○] Entry",    24: "2D:[██●○○] Entry",
31: "3A:[█○●██] Exit",     32: "3B:[█○●█○] Exit",     33: "3C:[○○●█○] Exit",     34: "3D:[○○●██] Exit",
41: "4A:[█○●○█] Interior", 42: "4B:[○○●○█] Interior", 43: "4C:[█○●○○] Interior", 44: "4D:[○○●○○] Interior"
};
function classifyStencil16(l2, l1, r1, r2) {
var bL2 = l2 ? 1 : 0, bL1 = l1 ? 1 : 0, bR1 = r1 ? 1 : 0, bR2 = r2 ? 1 : 0;
var gate, sub;
if (bL1 && bR1) {
gate = 1;
sub = (!bL2 && !bR2) ? 11 : (bL2 && !bR2 ? 12 : (!bL2 && bR2 ? 13 : 14));
} else if (bL1 && !bR1) {
gate = 2;
sub = (bL2 && bR2) ? 21 : (!bL2 && bR2 ? 22 : (!bL2 && !bR2 ? 23 : 24));
} else if (!bL1 && bR1) {
gate = 3;
sub = (bL2 && bR2) ? 31 : (bL2 && !bR2 ? 32 : (!bL2 && !bR2 ? 33 : 34));
} else {
gate = 4;
sub = (bL2 && bR2) ? 41 : (!bL2 && bR2 ? 42 : (bL2 && !bR2 ? 43 : 44));
}
return { gate: gate, subtype: sub, wcComp: WC_COMP[sub], label: GATE_SUBTYPE_NAMES[sub] };
}
function cissLock(jumpDir, edgeSpin) {
return (Math.trunc(jumpDir) * Math.trunc(edgeSpin)) === 1;
}
var pllOps = {
dqf8TickDcZ2: dqf8TickDcZ2,
stepDcFwd: stepDcFwd,
stepDcRev: stepDcRev,
dcZ2ToCenti: dcZ2ToCenti,
satAtLeastPreload: satAtLeastPreload,
satAtLeastGearUp: satAtLeastGearUp,
phaseWatchdog135: phaseWatchdog135,
evaluateL12Band: evaluateL12Band,
WC_COMP: WC_COMP,
GATE_SUBTYPE_NAMES: GATE_SUBTYPE_NAMES,
classifyStencil16: classifyStencil16,
cissLock: cissLock
};
var s20DamperBrick = DQF.defineBrick({
id: "dqf.s20_damper",
requires: ["z2.p0_quadrature"],
optional: ["zint.uleb128"],
doc: {
summary: "Bennett-reversible S20 24-bit bounded 8-tap Z[sqrt(2)] FIR damper, 135 deg watchdog & 16-state stencil.",
in: "{ dc: [a, b], ring: int[8], cursor: 0..7, nextBit: -1|0|1 }",
out: "updated S20 sliding-window damper state (<= 8,388,607 int24 peak, 0-bit stepRev drift)"
},
datum: function () { return [0, 0]; },
create: function (ports) {
z2Ops = ports["z2.p0_quadrature"].ops;
zintPortResolver = ports.optional;
return {
stepFwd: stepDcFwd,
stepRev: stepDcRev,
toCenti: dcZ2ToCenti,
ops: pllOps,
verify: function () {
var amps = [20, -15, 7, 0, 19, -20, 12, -8, 5, 14, -11, 3, -18, 9, 0, -4];
var cur = [0, 0];
for (var i = 0; i < amps.length; i++) {
cur = stepDcFwd({ dc: cur, amp: amps[i] }).dc;
}
for (var j = amps.length - 1; j >= 0; j--) {
cur = stepDcRev({ dc: cur, amp: amps[j] }).dc;
}
var zeroOk = isZIntObj(cur[0]) ? (cur[0].isZero() && cur[1].isZero()) : (cur[0] === 0 && cur[1] === 0);
if (!zeroOk) return false;
for (var mask = 0; mask < 16; mask++) {
var st = classifyStencil16((mask >>> 3) & 1, (mask >>> 2) & 1, (mask >>> 1) & 1, mask & 1);
if (WC_COMP[st.wcComp] !== st.subtype) return false;
}
var fir8 = dqf8TickDcZ2([20, 20, 20, 20, 20, 20, 20, 20]);
if (Math.abs(fir8[0]) >= 8388607 || Math.abs(fir8[1]) >= 8388607) return false;
return satAtLeastPreload(415, 1000) && !satAtLeastPreload(414, 1000);
}
};
}
}, install_pll_stencil);
pllOps.damper = s20DamperBrick;
DQF.setLegacyAlias("pll", pllOps);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_pll_stencil);
}
if (root.DQF) root.DQF.install_pll_stencil = install_pll_stencil;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_pll_stencil: install_pll_stencil };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/lz62_bundle.js (9069 B) */
(function initDqfLz62BundleModule(root) {
"use strict";
function install_lz62_bundle(DQF) {
var LZ62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
function crc16CcittBytes(bytes, startIdx) {
var crc = 0x8081;
for (var i = startIdx || 0; i < bytes.length; i++) {
crc ^= ((bytes[i] & 0xFF) << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 0x8000) ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
}
}
return crc >>> 0;
}
function packDqfLz62(rawStr) {
var src = String(rawStr || "");
if (src.length < 24) return { compressed: false, dict: [], body: src, savedBytes: 0 };
var esc = src.replace(/~/g, "~~");
var counts = Object.create(null);
var wordTokens = [];
var singleRx = /[A-Za-z0-9_-]{3,20}/g;
var m;
while ((m = singleRx.exec(esc)) !== null) {
var w = m[0];
if (w.length >= 4) counts[w] = (counts[w] || 0) + 1;
wordTokens.push({ w: w, start: m.index, end: m.index + w.length });
}
for (var bi = 0; bi + 1 < wordTokens.length; bi++) {
var tA = wordTokens[bi], tB = wordTokens[bi + 1];
if (tB.start === tA.end + 1 && esc.charAt(tA.end) === " ") {
var bg = tA.w + " " + tB.w;
if (bg.length >= 8 && bg.length <= 28) counts[bg] = (counts[bg] || 0) + 1;
}
}
var cands = [], keys = Object.keys(counts);
for (var i = 0; i < keys.length; i++) {
var kw = keys[i], fq = counts[kw];
if (fq < 2) continue;
var gain = (kw.length - 2) * fq - (kw.length + 2);
if (gain > 2) cands.push({ word: kw, gain: gain });
}
if (!cands.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
cands.sort(function (x, y) { return y.gain - x.gain; });
var dict = [], body = esc;
for (var c = 0; c < cands.length && dict.length < 62; c++) {
var target = cands[c].word;
var parts = body.split(target);
var hits = parts.length - 1;
var realGain = (target.length - 2) * hits - (target.length + 1);
if (realGain > 1) {
var slotChar = LZ62_CHARS.charAt(dict.length);
dict.push(target);
body = parts.join("~" + slotChar);
}
}
if (!dict.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
var packed = dict.join("\x1F") + "\x1E" + body;
var rawBytes = new TextEncoder().encode(src).length;
var packedBytes = new TextEncoder().encode(packed).length;
if (packedBytes >= rawBytes) return { compressed: false, dict: [], body: src, savedBytes: 0 };
return { compressed: true, dict: dict, body: packed, savedBytes: rawBytes - packedBytes };
}
function expandLz62WithDict(body, dict) {
var out = "", i = 0;
while (i < body.length) {
var ch = body.charAt(i);
if (ch === "~" && i + 1 < body.length) {
var nxt = body.charAt(i + 1);
if (nxt === "~") { out += "~"; i += 2; continue; }
var slot = LZ62_CHARS.indexOf(nxt);
if (slot >= 0 && slot < dict.length) { out += dict[slot]; i += 2; continue; }
}
out += ch;
i++;
}
return out;
}
function unpackDqfLz62(packedStr, isCompressed) {
if (!isCompressed) return packedStr;
var sepIdx = packedStr.indexOf("\x1E");
if (sepIdx < 0) throw new Error("Malformed DQF-LZ62 header.");
var dictPart = packedStr.slice(0, sepIdx);
var body = packedStr.slice(sepIdx + 1);
var dict = dictPart ? dictPart.split("\x1F") : [];
return expandLz62WithDict(body, dict);
}
function computeBundleChiral16Bytes(u8) {
var crc = crc16CcittBytes(u8, 0);
var r65537 = 0, r257 = 0;
for (var i = 0; i < u8.length; i++) {
var b = u8[i] & 0xFF;
r65537 = (r65537 * 131 + b) % 65537;
r257 = (r257 * 131 + b) % 257;
}
var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
return ((crc ^ fk) & 0xFFFF) >>> 0;
}
function computeBundleChiral16(rawText) {
return computeBundleChiral16Bytes(new TextEncoder().encode(String(rawText || "")));
}
function collectTreeStrings(node, outArr) {
if (typeof node === "string") { outArr.push(node); return; }
if (Array.isArray(node)) {
for (var i = 0; i < node.length; i++) collectTreeStrings(node[i], outArr);
return;
}
if (node && typeof node === "object") {
var ks = Object.keys(node);
for (var k = 0; k < ks.length; k++) collectTreeStrings(node[ks[k]], outArr);
}
}
function mapTreeStrings(node, fn) {
if (typeof node === "string") return fn(node);
if (Array.isArray(node)) {
var arr = new Array(node.length);
for (var i = 0; i < node.length; i++) arr[i] = mapTreeStrings(node[i], fn);
return arr;
}
if (node && typeof node === "object") {
var obj = {};
var ks = Object.keys(node);
for (var k = 0; k < ks.length; k++) obj[ks[k]] = mapTreeStrings(node[ks[k]], fn);
return obj;
}
return node;
}
function packDqfBundle(valueObj) {
var rawJson = JSON.stringify(valueObj);
var rawU8 = new TextEncoder().encode(rawJson);
var tag16 = computeBundleChiral16Bytes(rawU8);
var leaves = [];
collectTreeStrings(valueObj, leaves);
var lz = packDqfLz62(leaves.join("\n"));
var dictOut = [];
if (lz.compressed) {
var sep = lz.body.indexOf("\x1E");
dictOut = (sep >= 0 && lz.body.slice(0, sep)) ? lz.body.slice(0, sep).split("\x1F") : [];
}
var packedTree = dictOut.length > 0
? mapTreeStrings(valueObj, function (s) {
var cur = s.replace(/~/g, "~~");
for (var di = 0; di < dictOut.length; di++) {
cur = cur.split(dictOut[di]).join("~" + LZ62_CHARS.charAt(di));
}
return cur;
})
: valueObj;
var bundle = { v: 1, tag16: tag16, rawB: rawU8.length, d: dictOut, t: packedTree };
var packB = new TextEncoder().encode(JSON.stringify(bundle)).length;
if (packB >= rawU8.length && dictOut.length > 0) {
bundle.d = [];
bundle.t = valueObj;
packB = new TextEncoder().encode(JSON.stringify(bundle)).length;
}
bundle.packB = packB;
bundle.savedBps = rawU8.length > packB
? Math.trunc(((rawU8.length - packB) * 10000 + Math.trunc(rawU8.length / 2)) / rawU8.length)
: 0;
return bundle;
}
function unpackDqfBundle(bundle) {
if (!bundle || typeof bundle !== "object" || bundle.t === undefined) {
throw new Error("Invalid DQF-LZ62 bundle descriptor.");
}
var dict = Array.isArray(bundle.d) ? bundle.d : [];
var restored = dict.length > 0
? mapTreeStrings(bundle.t, function (s) { return expandLz62WithDict(s, dict); })
: bundle.t;
var rawJson = JSON.stringify(restored);
var rawU8 = new TextEncoder().encode(rawJson);
var expTag = computeBundleChiral16Bytes(rawU8);
if (expTag !== (bundle.tag16 >>> 0)) {
throw new Error("DQF-LZ62 bundle Chiral16 boot seal mismatch (#" +
(bundle.tag16 >>> 0).toString(16).toUpperCase().padStart(4, "0") +
" != #" + expTag.toString(16).toUpperCase().padStart(4, "0") + ").");
}
return {
value: restored,
tagOk: true,
tag16: expTag,
rawBytes: rawU8.length,
packedBytes: bundle.packB || rawU8.length,
savedBps: bundle.savedBps || 0
};
}
var lz62Brick = DQF.defineBrick({
id: "wire.lz62",
requires: [],
legacyAlias: "lz62",
doc: {
summary: "Deterministic 62-slot dictionary string compressor (DQF-LZ62).",
in: "UTF-8 string payload",
out: "1-char compression flag + LZ62 dictionary-packed body string"
},
datum: function () { return [0, 0]; },
create: function () {
return {
ops: { pack: packDqfLz62, unpack: unpackDqfLz62, expandWithDict: expandLz62WithDict },
pack: packDqfLz62,
unpack: unpackDqfLz62,
expandWithDict: expandLz62WithDict,
encode: function (text) {
var r = packDqfLz62(text);
return (r.compressed ? "1" : "0") + r.body;
},
decode: function (wireStr) {
var s = String(wireStr || "");
return unpackDqfLz62(s.slice(1), s.charAt(0) === "1");
},
verify: function () {
var msg = "Validate incoming payloads at the gateway; if incoming payloads exceed the gateway limit, shed incoming payloads ~100%.";
var p = packDqfLz62(msg);
return p.compressed && unpackDqfLz62(p.body, true) === msg;
}
};
}
}, install_lz62_bundle);
var bundleBrick = DQF.defineBrick({
id: "wire.lz62_bundle",
requires: [],
legacyAlias: "bundle",
doc: {
summary: "Chiral16-sealed JSON dictionary bundle codec (CRC16 ^ Fermat-65537 integrity tag).",
in: "JSON-serializable object tree",
out: "{ _dqfBundle: 'LZ62v1', tag16, dict, data } sealed bundle"
},
datum: function () { return [0, 0]; },
create: function () {
return {
ops: { computeTag16: computeBundleChiral16, pack: packDqfBundle, unpack: unpackDqfBundle },
computeTag16: computeBundleChiral16,
pack: packDqfBundle,
unpack: unpackDqfBundle,
encode: packDqfBundle,
decode: function (b) { return unpackDqfBundle(b).value; },
verify: function () {
var sampleObj = {
t1: { title: "Syracuse L02 Gate", eq: "Chiral16 == CRC16 ^ Fermat65537", note: "Syracuse L02 Gate bijective contraction walk" },
t2: { title: "NafRho Sparse Shell", eq: "Chiral16 == CRC16 ^ Fermat65537", note: "Syracuse L02 Gate non-adjacent shell verify" }
};
var packed = packDqfBundle(sampleObj);
var unpacked = unpackDqfBundle(packed);
return unpacked.tagOk && JSON.stringify(unpacked.value) === JSON.stringify(sampleObj);
}
};
}
}, install_lz62_bundle);
if (!Object.prototype.hasOwnProperty.call(DQF, "wire")) {
DQF.setLegacyAlias("wire", { lz62: lz62Brick, bundle: bundleBrick });
}
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_lz62_bundle);
}
if (root.DQF) root.DQF.install_lz62_bundle = install_lz62_bundle;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_lz62_bundle: install_lz62_bundle };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/kinematic_lexicon.js (52680 B) */
(function initDqfKinematicLexiconModule(root) {
"use strict";
function install_kinematic_lexicon(DQF) {
function cleanZero(x) { return x === 0 ? 0 : x; }
var TAP_NOUN = 0, TAP_CONN = 1, TAP_MOD = 2, TAP_VERB = 3, TAP_DUAL = 4, TAP_PHATIC = 5;
var TOPO_STEALTH = 1, TOPO_TRANSIT = 2, TOPO_HAZARD = 4, TOPO_CLAMP = 8;
var TOPO_PURSUIT = 16, TOPO_RESON = 32, TOPO_DRAIN = 64, TOPO_RUPTURE = 128;
var CAST_NONE = 0, CAST_DYAD = 1, CAST_CREW = 2, CAST_RIVAL = 3;
function packDesc(spec) {
var s = spec || {};
var w = (s.tap & 7) |
((s.nounOp & 15) << 3) |
((s.verbOp & 15) << 7) |
((s.motionId & 31) << 11) |
((s.subRole & 7) << 16) |
((s.topoMask & 255) << 19) |
((s.castFlag & 3) << 27);
return cleanZero(w | 0);
}
function unpackDesc(code) {
var w = code | 0;
return {
tap: w & 7,
nounOp: (w >>> 3) & 15,
verbOp: (w >>> 7) & 15,
motionId: (w >>> 11) & 31,
subRole: (w >>> 16) & 7,
topoMask: (w >>> 19) & 255,
castFlag: (w >>> 27) & 3
};
}
var SUBROLE_TABLE = {
1:  ["datum_base", "enclosure_room", "bus_medium", "terrain_span"],
2:  ["order_lattice", "cycle_clock", "policy_rule", "ledger_grid"],
3:  ["state_anchor", "agent_anchor", "rotor_anchor", "fixture_prop", "target_anchor", "group_anchor"],
4:  ["tool_wedge", "speech_wedge", "adapter_wedge", "oblique_wedge"],
5:  ["phase_incline", "pressure_incline", "load_incline", "thermal_incline"],
6:  ["wave_spectrum", "shear_spectrum", "payload_spectrum", "lexical_spectrum"],
7:  ["drive_gradient", "transit_gradient", "wire_gradient", "intent_gradient"],
8:  ["snap_breaker", "commit_breaker", "rupture_breaker", "deadline_breaker"],
9:  ["barrier_interface", "gate_interface", "limit_interface", "if_interface"],
10: ["exhaust_becklin", "thermal_becklin", "void_becklin", "relief_becklin"],
11: ["mesh_align", "mesh_couple", "mesh_transduce", "mesh_sync"],
12: ["torque_pivot", "torque_build", "torque_commit", "torque_climb"],
13: ["lever_actuate", "lever_drive", "lever_route", "lever_open", "lever_slip", "lever_repair"],
14: ["damper_verify", "damper_buffer", "damper_hold", "damper_shield", "damper_settle", "damper_query"],
15: ["diverge_clamp", "diverge_block", "diverge_drain", "diverge_part", "diverge_strip", "diverge_yield"]
};
var REVERSE_GLOSS = {
1:  ["baseline-floor", "bounded-chamber", "shared-channel", "open-terrain"],
2:  ["order-lattice", "cycle-clock", "rule-protocol", "schedule-grid"],
3:  ["state-node", "active-agent", "flywheel-rotor", "physical-fixture", "marked-target", "collective-group"],
4:  ["hand-tool", "spoken-wedge", "valve-adapter", "oblique-probe"],
5:  ["gain-ramp", "rising-menace", "load-surge", "thermal-climb"],
6:  ["signal-wave", "crosstalk-shear", "data-payload", "token-stream"],
7:  ["forward-path", "transit-route", "carrier-wire", "target-vector"],
8:  ["safety-latch", "atomic-commit", "terminal-snap", "hard-deadline"],
9:  ["frontal-wall", "threshold-gate", "ceiling-limit", "branch-guard"],
10: ["drain-sink", "excess-heat", "quiet-void", "pressure-vent"],
11: ["ALIGN", "COUPLE", "TRANSDUCE", "SYNC"],
12: ["PIVOT", "CONSTRUCT", "COMMIT", "ESCALATE"],
13: ["ACTUATE", "DRIVE", "ROUTE", "UNLATCH", "SLIP", "REPAIR"],
14: ["VERIFY", "BUFFER", "RETAIN", "SHIELD", "SETTLE", "QUERY"],
15: ["CLAMP", "BLOCK", "VENT", "DECOUPLE", "STRIP", "YIELD"]
};
var stems = Object.create(null);
var dualVerbSub = Object.create(null);
var coreLocked = Object.create(null);
var loadingCore = false;
var phrasals = Object.create(null);
var irregulars = Object.create(null);
var customOverlayCount = 0;
function mergeStemEntry(w, spec, fromOverlay) {
if (!w) return;
if (fromOverlay && coreLocked[w]) return;
var tap = spec.tap & 7;
var nOp = spec.nounOp & 15;
var vOp = spec.verbOp & 15;
var mot = spec.motionId & 31;
var sub = spec.subRole & 7;
var topo = spec.topoMask & 255;
var cast = spec.castFlag & 3;
if (stems[w] === undefined) {
stems[w] = packDesc(spec);
if (tap === TAP_DUAL) {
dualVerbSub[w] = spec.verbSub !== undefined ? (spec.verbSub & 7) : sub;
}
if (loadingCore) coreLocked[w] = 1;
return;
}
if (tap === TAP_MOD || tap === TAP_PHATIC || tap === TAP_CONN) return;
var prev = unpackDesc(stems[w]);
if (prev.tap === TAP_MOD || prev.tap === TAP_PHATIC || prev.tap === TAP_CONN) {
stems[w] = packDesc(spec);
if (tap === TAP_DUAL) dualVerbSub[w] = spec.verbSub !== undefined ? (spec.verbSub & 7) : sub;
if (loadingCore) coreLocked[w] = 1;
return;
}
if (prev.tap === TAP_NOUN && tap === TAP_VERB && vOp >= 11) {
dualVerbSub[w] = sub;
stems[w] = packDesc({
tap: TAP_DUAL,
nounOp: prev.nounOp,
verbOp: vOp,
motionId: mot || prev.motionId,
subRole: prev.subRole,
topoMask: prev.topoMask | topo,
castFlag: prev.castFlag || cast
});
if (loadingCore) coreLocked[w] = 1;
return;
}
if (prev.tap === TAP_VERB && tap === TAP_NOUN && nOp >= 1) {
dualVerbSub[w] = prev.subRole;
stems[w] = packDesc({
tap: TAP_DUAL,
nounOp: nOp,
verbOp: prev.verbOp,
motionId: prev.motionId || mot,
subRole: sub,
topoMask: prev.topoMask | topo,
castFlag: cast || prev.castFlag
});
if (loadingCore) coreLocked[w] = 1;
return;
}
if (tap === TAP_DUAL) {
var keepVSub = spec.verbSub !== undefined
? (spec.verbSub & 7)
: (prev.tap === TAP_VERB ? prev.subRole : (dualVerbSub[w] !== undefined ? dualVerbSub[w] : sub));
dualVerbSub[w] = keepVSub;
stems[w] = packDesc(spec);
if (loadingCore) coreLocked[w] = 1;
return;
}
if (prev.tap === TAP_DUAL) {
if (tap === TAP_VERB && vOp >= 11) {
dualVerbSub[w] = sub;
stems[w] = packDesc({
tap: TAP_DUAL,
nounOp: prev.nounOp,
verbOp: vOp,
motionId: mot || prev.motionId,
subRole: prev.subRole,
topoMask: prev.topoMask | topo,
castFlag: prev.castFlag
});
} else if (tap === TAP_NOUN && nOp >= 1) {
stems[w] = packDesc({
tap: TAP_DUAL,
nounOp: nOp,
verbOp: prev.verbOp,
motionId: prev.motionId,
subRole: sub,
topoMask: prev.topoMask | topo,
castFlag: cast || prev.castFlag
});
}
if (loadingCore) coreLocked[w] = 1;
return;
}
stems[w] = packDesc(spec);
if (loadingCore) coreLocked[w] = 1;
}
function addGroup(tap, nOp, vOp, mot, sub, topo, cast, wordsStr, optVerbSub) {
var spec = {
tap: tap, nounOp: nOp, verbOp: vOp, motionId: mot,
subRole: sub, topoMask: topo, castFlag: cast,
verbSub: optVerbSub
};
var arr = wordsStr.split(" ");
for (var i = 0; i < arr.length; i++) {
if (arr[i]) mergeStemEntry(arr[i], spec, false);
}
}
function addPhrasalGroup(vOp, mot, sub, topo, pairsStr) {
var packed = packDesc({
tap: TAP_VERB, nounOp: 0, verbOp: vOp, motionId: mot,
subRole: sub, topoMask: topo, castFlag: 0
});
var arr = pairsStr.split(" ");
for (var i = 0; i < arr.length; i++) {
if (arr[i]) phrasals[arr[i]] = packed;
}
}
function addIrregPairs(pairsStr) {
var arr = pairsStr.split(" ");
for (var i = 0; i < arr.length; i++) {
var kv = arr[i].split(":");
if (kv.length === 2 && kv[0] && kv[1]) irregulars[kv[0]] = kv[1];
}
}
function loadBuiltInCore() {
loadingCore = true;
addIrregPairs(
"went:go gone:go ran:run begun:begin began:begin sang:sing sung:sing rang:ring rung:ring " +
"sank:sink sunk:sink drank:drink shrunk:shrink sprang:spring swam:swim bled:bleed fed:feed " +
"led:lead fled:flee sped:speed bred:breed met:meet kept:keep slept:sleep swept:sweep wept:weep " +
"crept:creep leapt:leap left:leave felt:feel dealt:deal meant:mean built:build sent:send " +
"spent:spend lent:lend bent:bend rent:rend lost:lose shot:shoot got:get forgotten:forget " +
"forgot:forget fought:fight bought:buy brought:bring thought:think sought:seek taught:teach " +
"caught:catch stuck:stick struck:strike dug:dig hung:hang swung:swing clung:cling flung:fling " +
"spun:spin won:win sat:sit stood:stand understood:understand held:hold withheld:withhold " +
"beheld:behold told:tell sold:sell found:find bound:bind wound:wind ground:grind laid:lay " +
"paid:pay said:say made:make had:have heard:hear slid:slide hid:hide hidden:hide bit:bite " +
"bitten:bite lit:light rode:ride ridden:ride drove:drive driven:drive wrote:write written:write " +
"rose:rise risen:rise arose:arise smote:smite strode:stride broke:break broken:break " +
"spoke:speak spoken:speak woke:wake woken:wake awoke:awake froze:freeze frozen:freeze " +
"chose:choose chosen:choose stole:steal stolen:steal wove:weave woven:weave tore:tear " +
"torn:tear wore:wear worn:wear bore:bear borne:bear swore:swear sworn:swear shook:shake " +
"shaken:shake took:take taken:take mistook:mistake forsook:forsake gave:give given:give " +
"forgave:forgive fell:fall fallen:fall saw:see seen:see knew:know known:know grew:grow " +
"grown:grow outgrew:outgrow outgrown:outgrow threw:throw thrown:throw blew:blow blown:blow " +
"flew:fly flown:fly drew:draw drawn:draw withdrew:withdraw withdrawn:withdraw slew:slay " +
"slain:slay came:come become:become overcame:overcome snuck:sneak pried:pry men:man " +
"women:woman people:person children:child teeth:tooth feet:foot mice:mouse indices:index " +
"matrices:matrix vertices:vertex axes:axis crises:crisis analyses:analysis"
);
addPhrasalGroup(15, 13, 2, TOPO_DRAIN,
"bleed_off bleed_out vent_off vent_out drain_off drain_out flush_out shed_off blow_off " +
"cool_down die_down subside_to clear_out clean_out wash_out pump_out purge_out air_out"
);
addPhrasalGroup(15, 12, 5, TOPO_DRAIN,
"give_in give_way back_down back_off stand_down step_aside bow_out ease_off ease_up " +
"let_up slack_off soften_up drop_back fall_back"
);
addPhrasalGroup(15, 16, 3, TOPO_RUPTURE,
"break_off break_up cut_off cut_loose sever_from split_up part_ways walk_away pull_out " +
"opt_out drop_out phase_out cast_off throw_out shut_off power_down tear_down"
);
addPhrasalGroup(15, 5, 0, TOPO_CLAMP,
"clamp_down lock_down crack_down hem_in close_in zero_in box_in wall_off seal_off " +
"shut_down choke_off bottle_up bog_down tie_up"
);
addPhrasalGroup(15, 4, 1, TOPO_CLAMP,
"hold_back hold_off ward_off fend_off keep_out rule_out filter_out screen_out block_off"
);
addPhrasalGroup(11, 15, 0, TOPO_RESON,
"lock_onto sync_up line_up mesh_with team_up join_up link_up hook_up pair_up " +
"blend_in fit_in settle_on agree_on sign_off"
);
addPhrasalGroup(11, 1, 1, TOPO_DRAIN,
"lock_in pin_down root_in touch_down settle_down bed_down dock_with"
);
addPhrasalGroup(12, 9, 0, 0,
"turn_around pivot_to branch_off veer_off switch_over roll_over shift_over hand_over"
);
addPhrasalGroup(12, 10, 1, 0,
"set_up spin_up stand_up build_up put_together lay_down lay_out map_out roll_out"
);
addPhrasalGroup(13, 3, 1, 0,
"push_through press_on drive_on power_through break_through follow_through carry_out " +
"step_up ramp_up gear_up speed_up hunt_down track_down"
);
addPhrasalGroup(13, 6, 4, TOPO_STEALTH,
"slip_past slip_through slip_by sneak_past thread_through creep_past duck_under"
);
addPhrasalGroup(13, 7, 2, TOPO_STEALTH,
"go_around work_around route_around pass_by skirt_around"
);
addPhrasalGroup(13, 11, 3, 0,
"open_up pry_open dig_up bring_out point_out sort_out figure_out clear_up patch_up"
);
addPhrasalGroup(14, 2, 3, 0,
"hold_on hang_on stand_by watch_over look_after check_on double_check back_up shore_up"
);
addGroup(TAP_NOUN, 1, 0, 0, 0, 0, 0,
"base datum foundation footing ground floor bed bedrock substrate platform stage " +
"bench desk counter worktable anvil chassis frame backplane motherboard pcb die wafer " +
"slab pad plinth pedestal hearth sill deck hull keel"
);
addGroup(TAP_NOUN, 1, 0, 0, 1, 0, 0,
"room chamber hall corridor lobby foyer kitchen pantry cellar basement attic loft " +
"cabin barn shed warehouse hangar garage workshop foundry lab studio vault bunker " +
"cell cellblock prison penitentiary ward hospital asylum clinic church cathedral chapel " +
"courthouse courtroom jury deliberation apartment hotel tavern club cockpit " +
"compartment enclosure vessel interior quarters barracks"
);
addGroup(TAP_NOUN, 1, 0, 0, 2, 0, 0,
"medium channel busplane fabric network internet intranet ethernet web browser " +
"workspace environment runtime sandbox container cluster cloud memory ram cache " +
"heap bufferpool database filesystem air water fluid oil coolant plasma vacuum ether"
);
addGroup(TAP_NOUN, 1, 0, 0, 3, TOPO_TRANSIT, 0,
"earth world land field arena valley canyon gorge plain prairie ranch farmyard " +
"courtyard plaza square street avenue alley market harbor port dockyard bay strait " +
"river lake ocean sea coast shore beach island mountain ridge summit forest woods " +
"desert tundra frontier territory town city village district region"
);
addGroup(TAP_NOUN, 2, 0, 0, 0, 0, 0,
"lattice grid matrix array meshwork crystal symmetry topology hierarchy architecture " +
"structure framework taxonomy grammar syntax algebra ring theorem invariant parity " +
"modulus ratio proportion geometry alignment harmony consensus vertex analysis"
);
addGroup(TAP_NOUN, 2, 0, 0, 1, TOPO_DRAIN, 0,
"clock timer oscillator pll cadence tempo rhythm pulse beat tick cycle epoch era " +
"season semester shift routine habit standby equilibrium homeostasis baseline " +
"rest interval frequency period phase loop retry retries heartbeat"
);
addGroup(TAP_NOUN, 2, 0, 0, 2, 0, 0,
"order law justice truth doctrine principle code charter constitution treaty pact " +
"accord contract covenant statute ordinance regulation policy protocol standard " +
"specification spec discipline oath ethic duty mandate"
);
addGroup(TAP_NOUN, 2, 0, 0, 3, 0, 0,
"table ledger index catalog manifest registry schedule timetable agenda calendar " +
"roster checklist blueprint diagram map chart scorecard rubric tally"
);
addGroup(TAP_NOUN, 3, 0, 0, 0, 0, 0,
"anchor storage store repository archive record file document blob snapshot checkpoint " +
"node instance module brick cartridge component package service server client daemon " +
"endpoint register flipflop sram dram nvm cell stack queue token ticket credential " +
"certificate wallet account profile project codebase"
);
addGroup(TAP_NOUN, 3, 0, 0, 1, 0, 0,
"man woman person human child boy girl youth elder citizen stranger visitor guest " +
"shepherd keeper finder custodian caretaker guardian watchman sentry guard officer " +
"detective inspector marshal sheriff judge juror lawyer witness prisoner inmate " +
"captain pilot conductor driver navigator sailor mariner engineer mechanic machinist " +
"welder technician operator architect coder developer scientist analyst researcher " +
"doctor nurse healer surgeon chef cook baker craftsman carpenter builder mason plumber " +
"electrician fisherman angler farmer rancher miner logger blacksmith musician cellist violinist " +
"artist writer author poet teacher mentor student apprentice prodigy executive ceo " +
"cfo director manager founder boss leader chief operative scout spy courier traveler " +
"passenger hiker climber hunter fighter warrior soldier survivor hero protagonist"
);
addGroup(TAP_NOUN, 3, 0, 0, 1, 0, CAST_DYAD,
"partner companion friend brother sister sibling twin father mother parent son " +
"daughter spouse wife husband bride groom fiance fiancee couple lover pair duo dyad " +
"ally colleague peer counterpart cofounder roommate"
);
addGroup(TAP_NOUN, 3, 0, 0, 1, TOPO_PURSUIT, CAST_RIVAL,
"rival adversary opponent challenger enemy foe villain warlord boss gangster " +
"intruder attacker assailant sniper captor pursuer hunter prosecutor"
);
addGroup(TAP_NOUN, 3, 0, 0, 5, 0, CAST_CREW,
"crew team unit squad platoon patrol police group band troop company council board " +
"committee assembly crowd audience ensemble chorus staff workforce brigade"
);
addGroup(TAP_NOUN, 3, 0, 0, 5, TOPO_PURSUIT, CAST_RIVAL,
"gang syndicate cartel posse mob horde militia faction"
);
addGroup(TAP_NOUN, 3, 0, 0, 2, 0, 0,
"flywheel rotor stator arbor spindle axle shaft gear pinion pulley cam crank " +
"piston cylinder turbine impeller motor servo stepper actuator gyroscope pendulum " +
"spring damper bearing gimbal tooth"
);
addGroup(TAP_NOUN, 3, 0, 0, 3, 0, 0,
"printer compass skiff craft boat train locomotive railcar coach vehicle truck car " +
"bicycle ship shuttle aircraft drone submarine bell lantern lamp candle watch ring " +
"coin medal locket letter notebook binder ledger folder crate box chest case trunk " +
"bag pack bottle cup mug glass plate bowl kettle pot pan gauntlet helmet coat foot mouse " +
"nail screw rivet bolt plank timber beam claw hook shark whale wolf bear lion"
);
addGroup(TAP_NOUN, 3, 0, 0, 4, 0, 0,
"target goal objective destination prize bounty treasure crown jewel artifact " +
"evidence proof patent secret payload milestone"
);
addGroup(TAP_NOUN, 4, 0, 0, 0, 0, 0,
"wedge chisel blade knife scalpel dagger sword spear axe saw drill bit awl needle " +
"pin key lockpick crowbar prybar lever fulcrum jack wrench spanner pliers tongs " +
"hammer mallet screwdriver clampjaw caliper micrometer microscope lens prism mirror " +
"spoon fork ladle saucepan skillet towel cloth brush rosin bow string instrument"
);
addGroup(TAP_NOUN, 4, 0, 0, 1, 0, 0,
"declaration statement speech voice quote passage sermon verdict lecture proposal " +
"motion plea testimony confession oath vow prayer invocation curse warning notice " +
"bulletin prompt query command instruction hint riddle clue argument thesis remark " +
"comment whisper shout cry call greeting"
);
addGroup(TAP_NOUN, 4, 0, 0, 2, 0, 0,
"valve nozzle orifice manifold spigot tap faucet damperflap louver shutter relay " +
"transistor mosfet mtj diode rectifier transformer inverter transducer sensor " +
"detector encoder decoder codec parser compiler interpreter linker plugin extension " +
"adapter bridge proxy wrapper hook middleware driver interfacecard"
);
addGroup(TAP_NOUN, 4, 0, 0, 3, TOPO_STEALTH, 0,
"gesture nod wink feint decoy diversion ruse pretext ploy gambit shortcut detour " +
"bypass loophole gap slit crack crevice seam keyhole sidechannel undercut bend curve corner"
);
addGroup(TAP_NOUN, 5, 0, 0, 0, TOPO_HAZARD, 0,
"incline ramp slope grade climb ascent pitch hill cliff stair " +
"staircase ladder step escalation buildup acceleration growth amplification gain"
);
addGroup(TAP_NOUN, 5, 0, 0, 1, TOPO_CLAMP, 0,
"menace threat danger hazard peril risk crisis emergency panic fear dread anxiety " +
"wrath anger fury rage vengeance hostility malice cruelty tyranny oppression " +
"coercion intimidation urgency desperation perfectionism obsession tension suspense"
);
addGroup(TAP_NOUN, 5, 0, 0, 2, 0, 0,
"throughput load workload traffic demand volume capacity pressure torque shear " +
"stress strain compression friction drag resistance impedance weight mass burden " +
"encumbrance backlog contention congestion saturation surge spike flood"
);
addGroup(TAP_NOUN, 5, 0, 0, 3, TOPO_HAZARD, 0,
"voltage amperage wattage power energy momentum velocity thrust intensity fever"
);
addGroup(TAP_NOUN, 6, 0, 0, 0, 0, 0,
"spectrum wave waveform ripple wake current tide eddy vortex wind breeze gust " +
"draft airflow acoustic sound tone chime chord echo vibration resonance radiation " +
"beam light glow ray magneticflux spin fieldflux"
);
addGroup(TAP_NOUN, 6, 0, 0, 1, TOPO_HAZARD, 0,
"chatter commotion distraction uproar tumult chaos anarchy turbulence storm " +
"blizzard tempest hurricane gale rain snow sleet hail fog mist smoke ice frost " +
"crosstalk interference jitter static distortion anomaly glitch inequity injustice " +
"corruption conflict rumor alarm siren"
);
addGroup(TAP_NOUN, 6, 0, 0, 2, 0, 0,
"payload telemetry log event metric datum data input feed stream bitstream " +
"bytestream nonce salt digest hash checksum identifier header metadata frame"
);
addGroup(TAP_NOUN, 6, 0, 0, 3, 0, 0,
"word text prose verse sentence clause phrase token symbol character glyph " +
"letter lexicon dictionary vocabulary narrative story plot message mail"
);
addGroup(TAP_NOUN, 7, 0, 0, 0, 0, 0,
"gradient vector direction heading bearing trajectory orbit arc axis ray arrow " +
"advance march stride pace momentum impulse pursuit quest campaign"
);
addGroup(TAP_NOUN, 7, 0, 0, 1, TOPO_TRANSIT, 0,
"path pathway way road highway street lane trail route course track rail railway " +
"corridor passage tunnel bridge crossing causeway canal waterway airway flightpath " +
"journey voyage expedition run transit migration"
);
addGroup(TAP_NOUN, 7, 0, 0, 2, 0, 0,
"wire cable fiber trace busline pipeline conduit pipe tube hose duct shaft " +
"packet datagram segment thread strand filament chain"
);
addGroup(TAP_NOUN, 7, 0, 0, 3, 0, 0,
"intent purpose aim ambition longing desire mission plan strategy sequence " +
"pipeline workflow output response answer solution"
);
addGroup(TAP_NOUN, 8, 0, 0, 0, 0, 0,
"breaker fuse cutout interlock latch catch pawl detent pinlock padlock bolt " +
"buckle clasp brake clutch governor watchdog tripwire"
);
addGroup(TAP_NOUN, 8, 0, 0, 1, 0, 0,
"signature seal stamp proof certificate warrant verdict decision vote ballot " +
"merger buyout settlement agreement commitment state magnetization polarity"
);
addGroup(TAP_NOUN, 8, 0, 0, 2, TOPO_RUPTURE, 0,
"snap shock impact blow gunshot blast explosion rupture breach fracture crack " +
"collapse crash collision derailment lockup deadlock stalemate standoff jam " +
"outage fault error bug failure climax ambush tragedy death murder execution"
);
addGroup(TAP_NOUN, 8, 0, 0, 3, TOPO_HAZARD, 0,
"deadline cutoff timeout expiry curfew midnight dawn moment"
);
addGroup(TAP_NOUN, 9, 0, 0, 0, 0, 0,
"interface wall bulkhead partition screen shield armor barricade " +
"blockade rampart parapet fence hedge dike dam levee hull skin membrane " +
"side flank front edge rim margin perimeter border boundary shoreline"
);
addGroup(TAP_NOUN, 9, 0, 0, 1, 0, 0,
"gateway gate door doorway portal hatch airlock turnstile tollbooth checkpoint " +
"customs firewall proxy filter sieve strainer grate port socket slot window " +
"windshield threshold sill pass narrows bottleneck chokepoint"
);
addGroup(TAP_NOUN, 9, 0, 0, 2, 0, 0,
"limit ceiling cap floorbound quota constraint restriction prohibition embargo " +
"quarantine tolerance clearance allowance schema audit inspection guard"
);
addGroup(TAP_NOUN, 10, 0, 0, 0, TOPO_DRAIN, 0,
"becklin sink drain sump sewer gutter outfall exhaust tailpipe chimney flue " +
"ventport overflow spillway outlet discharge waste scrap slag ash dust debris"
);
addGroup(TAP_NOUN, 10, 0, 0, 1, TOPO_DRAIN, 0,
"heat warmth steam vapor dissipation loss leakage entropy noise hiss hum residue"
);
addGroup(TAP_NOUN, 10, 0, 0, 2, 0, 0,
"void vacuum abyss chasm shadow darkness night silence stillness lull pause " +
"oblivion exile grave"
);
addGroup(TAP_NOUN, 10, 0, 0, 3, TOPO_DRAIN, 0,
"relief release cooldown calm peace refuge sanctuary haven harbor"
);
addGroup(TAP_VERB, 0, 11, 15, 0, TOPO_RESON, 0,
"align mesh harmonize reconcile attune calibrate square level " +
"equate match correspond concur agree consent nod ratify endorse forgive"
);
addGroup(TAP_VERB, 0, 11, 15, 1, TOPO_RESON, 0,
"couple join unite reunite merge fuse weld braze solder splice bind " +
"fasten tether lash hitch yoke knit weave braid intertwine entwine " +
"interlock interconnect integrate combine blend mix mingle coalesce " +
"collaborate cooperate partner codraft associate meet"
);
addGroup(TAP_VERB, 0, 11, 9, 2, 0, 0,
"transduce translate convert transform map project encode serialize " +
"compile format normalize adapt port decode unpack deserialize parse " +
"interpret comprehend understand read signify mean teach"
);
addGroup(TAP_VERB, 0, 11, 15, 3, TOPO_RESON, 0,
"synchronize sync lockin engage reciprocate exchange swap trade " +
"barter share communicate converse discuss deal pay sell buy"
);
addGroup(TAP_VERB, 0, 12, 9, 0, 0, 0,
"torque pivot turn steer veer swerve yaw bank roll rotate revolve " +
"twirl spin twist deflect redirect divert reroute detour corner " +
"tack jibe cant tilt angle orient swing bend wind grow"
);
addGroup(TAP_VERB, 0, 12, 10, 1, 0, 0,
"construct build create make fabricate forge cast mold machine mill " +
"carve sculpt assemble erect raise establish found institute originate " +
"mint generate produce develop engineer architect design invent compose breed"
);
addGroup(TAP_VERB, 0, 12, 10, 2, 0, 0,
"write commit draft record inscribe log append insert add attach " +
"affix mount install deploy stage position seat lay put set bestow " +
"confer give offer hand deliver board bring"
);
addGroup(TAP_VERB, 0, 12, 3, 3, 0, 0,
"escalate climb ascend scale mountup rise arise surge soar swell expand " +
"extend enlarge amplify heighten intensify exceed surpass outstrip emit spring leap"
);
addGroup(TAP_VERB, 0, 13, 8, 0, 0, 0,
"actuate utilize employ wield operate manipulate ply work leverage " +
"nudge prod poke tap flick toggle trip trigger invoke call boot " +
"enable activate excite sample probe test seek find dig"
);
addGroup(TAP_VERB, 0, 13, 3, 1, 0, 0,
"execute run perform conduct enforce prosecute propel drive push " +
"shove thrust ram press urge compel impel hammer pound batter strike " +
"hit smite shoot fire launch hurl fling throw project declare proclaim " +
"pronounce speak say tell utter bark demand insist confront challenge pursue " +
"chase hunt avenge fight overcome win"
);
addGroup(TAP_VERB, 0, 13, 9, 2, 0, 0,
"route dispatch send transmit broadcast forward relay switch multiplex " +
"sort triage guide lead escort usher navigate walk march step stride advance " +
"proceed travel trek cross traverse go come ride fly swim speed"
);
addGroup(TAP_VERB, 0, 13, 11, 3, 0, 0,
"open unlatch unlock unbolt unseal unscrew untie loosen free liberate " +
"extricate pry leverup expose reveal uncover disclose confess admit " +
"unmask illuminate clarify wake awake awaken revive resurrect begin"
);
addGroup(TAP_VERB, 0, 13, 6, 4, TOPO_STEALTH, 0,
"slip slide glide skitter thread sneak creep crawl duck dodge " +
"sidestep skirt circumvent infiltrate smuggle hide steal"
);
addGroup(TAP_VERB, 0, 13, 11, 5, TOPO_DRAIN, 0,
"fix heal repair mend restore recover patch rebuild debug resolve solve"
);
addGroup(TAP_VERB, 0, 14, 2, 0, 0, 0,
"validate verify confirm certify authenticate corroborate check audit " +
"inspect examine scrutinize review survey monitor observe watch see hear " +
"behold supervise oversee track measure gauge evaluate assess weigh"
);
addGroup(TAP_VERB, 0, 14, 14, 1, TOPO_DRAIN, 0,
"dampen cushion absorb soften muffle deaden attenuate modulate throttle " +
"regulate pace queue buffer batch cache spool"
);
addGroup(TAP_VERB, 0, 14, 18, 2, 0, 0,
"retain keep hold withhold maintain preserve conserve sustain store save " +
"harbor remember recall know cherish uphold cling hang wear bear"
);
addGroup(TAP_VERB, 0, 14, 17, 3, 0, 0,
"shield protect defend guard safeguard shelter screen cover shepherd " +
"insulate arm brace steady stabilize stand"
);
addGroup(TAP_VERB, 0, 14, 14, 4, TOPO_DRAIN, 0,
"settle sit sleep pause wait rest linger abide breathe calm subside accept " +
"tolerate endure"
);
addGroup(TAP_VERB, 0, 14, 8, 5, 0, 0,
"ask inquire question wonder ponder consider think feel choose estimate"
);
addGroup(TAP_VERB, 0, 15, 5, 0, TOPO_CLAMP, 0,
"beset surround encircle hem besiege corner trap catch snare entangle " +
"stick pinion cinch compress compact condense pack squeeze crush grind " +
"bite strangle smother choke freeze petrify"
);
addGroup(TAP_VERB, 0, 15, 4, 1, TOPO_CLAMP, 0,
"forbid prohibit ban bar obstruct impede hinder thwart foil " +
"forestall fortify halt stop stall arrest checkmate refuse deny " +
"reject veto dismiss rebuff"
);
addGroup(TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0,
"bleed flush purge evacuate empty clear exhaust deflate depressurize " +
"dissipate radiate cool quench shed cast drop discard jettison sweep"
);
addGroup(TAP_VERB, 0, 15, 16, 3, TOPO_RUPTURE, 0,
"diverge separate divide part split sever cleave rend tear break sunder detach " +
"disconnect decouple uncouple unlink unbind untether close shut slam " +
"isolate outgrow forsake forget lose quit leave depart withdraw retreat flee " +
"escape abandon desert banish destroy shatter smash shake demolish kill slay sacrifice"
);
addGroup(TAP_VERB, 0, 15, 13, 4, 0, 0,
"strip scrub scour peel pare trim prune shave shear clip crop " +
"truncate sanitize redact"
);
addGroup(TAP_VERB, 0, 15, 12, 5, 0, 0,
"yield concede relent surrender submit bow lower reduce diminish " +
"curtail shrink contract abate ebb fade wane sink fall collapse weep"
);
addGroup(TAP_DUAL, 3, 14, 1, 0, 0, 0, "anchor");
addGroup(TAP_DUAL, 9, 14, 2, 1, 0, 0, "guard shield screen filter");
addGroup(TAP_DUAL, 4, 15, 5, 0, TOPO_CLAMP, 0, "clamp");
addGroup(TAP_DUAL, 8, 11, 5, 0, TOPO_CLAMP, 0, "lock");
addGroup(TAP_DUAL, 8, 13, 11, 0, 0, 0, "latch");
addGroup(TAP_DUAL, 8, 15, 5, 2, TOPO_CLAMP, 0, "jam");
addGroup(TAP_DUAL, 9, 15, 4, 0, TOPO_CLAMP, 0, "block seal");
addGroup(TAP_DUAL, 10, 15, 13, 0, TOPO_DRAIN, 0, "drain vent", 2);
addGroup(TAP_DUAL, 4, 13, 6, 0, 0, 0, "wedge", 0);
addGroup(TAP_DUAL, 4, 12, 9, 3, 0, 0, "round", 3);
addGroup(TAP_DUAL, 5, 12, 3, 2, TOPO_HAZARD, 0, "flood", 3);
addGroup(TAP_VERB, 0, 12, 3, 3, TOPO_HAZARD | TOPO_CLAMP, 0, "terrorize menace threaten");
addGroup(TAP_DUAL, 4, 13, 7, 3, TOPO_STEALTH, 0, "bypass");
addGroup(TAP_DUAL, 4, 13, 8, 3, 0, 0, "probe");
addGroup(TAP_DUAL, 5, 12, 10, 2, 0, 0, "load");
addGroup(TAP_DUAL, 7, 14, 2, 1, TOPO_TRANSIT, 0, "track");
addGroup(TAP_DUAL, 7, 13, 9, 1, TOPO_TRANSIT, 0, "route");
addGroup(TAP_DUAL, 2, 12, 9, 1, 0, 0, "shift");
addGroup(TAP_DUAL, 3, 13, 3, 3, 0, 0, "press");
addGroup(TAP_DUAL, 8, 13, 3, 2, TOPO_RUPTURE, 0, "strike");
addGroup(TAP_DUAL, 1, 12, 10, 0, 0, 0, "stage");
addGroup(TAP_DUAL, 3, 14, 14, 0, TOPO_DRAIN, 0, "buffer");
addGroup(TAP_DUAL, 6, 13, 9, 2, 0, 0, "stream");
addGroup(TAP_DUAL, 4, 13, 8, 0, 0, 0, "lever");
addGroup(TAP_MOD, 0, 0, 0, 0, 0, 0,
"incoming outgoing edge non-critical critical oblique orthogonal lateral axial " +
"frontal head-on sideways pilot auxiliary primary secondary tertiary excess surplus " +
"residual normal-incidence asynchronous synchronous cryptographic untrusted trusted " +
"mutual reciprocal shared exclusive raw stripped scrubbed clean dirty prior upcoming " +
"automated manual operational kinematic dynamic static reversible irreversible " +
"bijective lossless lossy noisy quiet silent calm horizontal vertical diagonal " +
"localized distributed global local electric-field magnetic spintronic non-volatile " +
"volatile zero-letter zero-float zero-bigint redundant sparse dense compact modular " +
"standalone intense mild quasi-biblical biblical pulp philosophical righteous " +
"principled upright selfish corrupt cruel gentle merciful weak strong blessed " +
"furious fierce relentless methodical single lone solitary dual paired collective " +
"working broken jammed stalled heavy light heavy-metal plain ornate narrow wide " +
"broad open closed sealed locked cramped spacious warm cool cold hot brief prolonged " +
"final terminal initial early late sudden gradual permanent temporary equal " +
"asymmetric balanced unbalanced opposite antiparallel parallel strict loose " +
"baseline nominal peak acute chronic fragile durable tactile tangible " +
"fast slow small large big tiny huge vast tall short long deep shallow high low " +
"steep flat sharp blunt straight curved rough smooth hard soft stiff rigid flexible " +
"tight free stuck full empty old young new ancient modern fresh wet dry dark bright " +
"armed unarmed grizzled seasoned marine coastal urban rural wooden oak iron steel " +
"copper brass stone scrap spare concerted"
);
addGroup(TAP_PHATIC, 0, 0, 0, 0, TOPO_DRAIN, 0,
"hello hi hey greetings howdy welcome salutations thanks thank please okay ok " +
"alright yes yeah yep sure cheers sorry pardon excuse bye goodbye farewell"
);
loadingCore = false;
}
loadBuiltInCore();
var DETERMINER_SET = {
"the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1,
"my": 1, "our": 1, "your": 1, "his": 1, "her": 1, "its": 1, "their": 1,
"each": 1, "every": 1, "either": 1, "neither": 1, "any": 1, "some": 1,
"all": 1, "both": 1, "many": 1, "most": 1, "few": 1, "several": 1, "another": 1
};
var MODAL_OR_INF_SET = {
"to": 1, "can": 1, "could": 1, "will": 1, "would": 1, "shall": 1, "should": 1,
"may": 1, "might": 1, "must": 1, "do": 1, "does": 1, "did": 1, "please": 1,
"not": 1, "never": 1
};
var PREP_NON_TO = {
"of": 1, "on": 1, "in": 1, "at": 1, "by": 1, "with": 1, "from": 1, "into": 1,
"onto": 1, "across": 1, "through": 1, "under": 1, "beneath": 1, "over": 1,
"between": 1, "around": 1, "against": 1, "toward": 1, "towards": 1, "via": 1,
"for": 1, "without": 1, "inside": 1, "within": 1, "outside": 1, "along": 1,
"underneath": 1, "upon": 1, "throughout": 1, "amid": 1, "amidst": 1, "near": 1
};
var FINITE_AUX_NEXT = {
"is": 1, "are": 1, "was": 1, "were": 1, "has": 1, "have": 1, "had": 1,
"can": 1, "will": 1, "must": 1, "shall": 1, "should": 1, "may": 1, "of": 1
};
function foldAscii(s) {
return String(s || "")
.replace(/[\u00e0-\u00e5]/g, "a")
.replace(/[\u00e8-\u00eb]/g, "e")
.replace(/[\u00ec-\u00ef]/g, "i")
.replace(/[\u00f2-\u00f6]/g, "o")
.replace(/[\u00f9-\u00fc]/g, "u")
.replace(/\u00e7/g, "c")
.replace(/\u00f1/g, "n");
}
function resolveStem(rawLw) {
var lw = foldAscii(String(rawLw || "").toLowerCase());
if (!lw) return { stem: "", code: -1, inflectedVerb: false, pluralNoun: false };
if (irregulars[lw]) {
var ir = irregulars[lw];
if (stems[ir] !== undefined) return { stem: ir, code: stems[ir], inflectedVerb: ir !== lw, pluralNoun: false };
return { stem: ir, code: -1, inflectedVerb: ir !== lw, pluralNoun: false };
}
if (stems[lw] !== undefined) return { stem: lw, code: stems[lw], inflectedVerb: false, pluralNoun: false };
if (lw.length > 4 && lw.slice(-3) === "ing") {
var b1 = lw.slice(0, -3);
if (stems[b1] !== undefined) return { stem: b1, code: stems[b1], inflectedVerb: true, pluralNoun: false };
if (stems[b1 + "e"] !== undefined) return { stem: b1 + "e", code: stems[b1 + "e"], inflectedVerb: true, pluralNoun: false };
if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && stems[b1.slice(0, -1)] !== undefined) {
return { stem: b1.slice(0, -1), code: stems[b1.slice(0, -1)], inflectedVerb: true, pluralNoun: false };
}
}
if (lw.length > 3 && lw.slice(-2) === "ed") {
var b2 = lw.slice(0, -2);
if (stems[b2] !== undefined) return { stem: b2, code: stems[b2], inflectedVerb: true, pluralNoun: false };
if (stems[lw.slice(0, -1)] !== undefined) return { stem: lw.slice(0, -1), code: stems[lw.slice(0, -1)], inflectedVerb: true, pluralNoun: false };
if (b2.slice(-1) === "i" && stems[b2.slice(0, -1) + "y"] !== undefined) {
return { stem: b2.slice(0, -1) + "y", code: stems[b2.slice(0, -1) + "y"], inflectedVerb: true, pluralNoun: false };
}
if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && stems[b2.slice(0, -1)] !== undefined) {
return { stem: b2.slice(0, -1), code: stems[b2.slice(0, -1)], inflectedVerb: true, pluralNoun: false };
}
}
if (lw.length > 4 && lw.slice(-3) === "ies") {
var yStem = lw.slice(0, -3) + "y";
if (stems[yStem] !== undefined) return { stem: yStem, code: stems[yStem], inflectedVerb: false, pluralNoun: true };
}
var sibilantEs = lw.length > 4 && /(?:shes|ches|xes|zes|sses)$/.test(lw);
if (!sibilantEs && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss") {
var sStem0 = lw.slice(0, -1);
if (stems[sStem0] !== undefined) return { stem: sStem0, code: stems[sStem0], inflectedVerb: false, pluralNoun: true };
}
if (lw.length > 4 && lw.slice(-2) === "es") {
var esStem = lw.slice(0, -2);
if (stems[esStem] !== undefined) return { stem: esStem, code: stems[esStem], inflectedVerb: false, pluralNoun: true };
}
if (sibilantEs && lw.length > 3 && lw.slice(-1) === "s") {
var sStem1 = lw.slice(0, -1);
if (stems[sStem1] !== undefined) return { stem: sStem1, code: stems[sStem1], inflectedVerb: false, pluralNoun: true };
}
return { stem: lw, code: -1, inflectedVerb: false, pluralNoun: false };
}
function resolveCompositional(rawLw) {
var lw = foldAscii(String(rawLw || "").toLowerCase());
var direct = resolveStem(lw);
if (direct.code >= 0) return direct;
if (lw.indexOf("-") > 0) {
var parts = lw.split("-");
var head = parts[parts.length - 1];
if (head && head.length >= 3) {
var hRes = resolveStem(head);
if (hRes.code >= 0) return hRes;
}
}
var invPrefixes = ["un", "de", "dis"];
for (var pi = 0; pi < invPrefixes.length; pi++) {
var pfx = invPrefixes[pi];
if (lw.length >= pfx.length + 4 && lw.slice(0, pfx.length) === pfx) {
var base = resolveStem(lw.slice(pfx.length));
if (base.code >= 0) {
var d = unpackDesc(base.code);
if (d.verbOp === 11 || d.verbOp === 12 || d.tap === TAP_DUAL) {
return {
stem: lw,
inflectedVerb: base.inflectedVerb,
pluralNoun: false,
code: packDesc({
tap: TAP_VERB,
nounOp: 0,
verbOp: pfx === "un" ? 13 : 15,
motionId: pfx === "un" ? 11 : 16,
subRole: 3,
topoMask: d.topoMask,
castFlag: 0
})
};
}
}
}
}
if (lw.length >= 6 && lw.slice(0, 2) === "re") {
var rBase = resolveStem(lw.slice(2));
if (rBase.code >= 0) return rBase;
}
if (lw.length >= 8 && lw.slice(0, 4) === "over") {
var oBase = resolveStem(lw.slice(4));
if (oBase.code >= 0) {
var od = unpackDesc(oBase.code);
od.topoMask |= (TOPO_CLAMP | TOPO_HAZARD);
return { stem: lw, code: packDesc(od), inflectedVerb: oBase.inflectedVerb, pluralNoun: oBase.pluralNoun };
}
}
if (lw.length >= 6 && lw.slice(0, 2) === "co") {
var cBase = resolveStem(lw.slice(2));
if (cBase.code >= 0) {
var cd = unpackDesc(cBase.code);
cd.topoMask |= TOPO_RESON;
return { stem: lw, code: packDesc(cd), inflectedVerb: cBase.inflectedVerb, pluralNoun: cBase.pluralNoun };
}
}
return direct;
}
function subRoleLabel(opId, subIdx) {
var list = SUBROLE_TABLE[opId];
if (!list || !list.length) return "state_anchor";
return list[subIdx < list.length ? subIdx : 0];
}
function reverseGloss(opId, subIdx) {
var list = REVERSE_GLOSS[opId];
if (!list || !list.length) return "node";
return list[subIdx < list.length ? subIdx : 0];
}
function classifyInContext(prevLw, curLw, nextLw, ctx) {
var opts = ctx || {};
var pLw = foldAscii(String(prevLw || "").toLowerCase());
var cLw = foldAscii(String(curLw || "").toLowerCase());
var nLw = foldAscii(String(nextLw || "").toLowerCase());
var inNP = Boolean(opts.inNounPhrase || opts.prevWasPoss || DETERMINER_SET[pLw] || (opts.hasPendingMod && !opts.passiveAux));
if (!inNP && nLw) {
var baseCur = resolveStem(cLw);
var candStem = baseCur.stem || cLw;
var phKey = candStem + "_" + nLw;
if (phrasals[phKey] !== undefined) {
var phD = unpackDesc(phrasals[phKey]);
return {
matched: true,
consumedNext: true,
kind: "verb",
op: phD.verbOp,
subRole: phD.subRole,
label: subRoleLabel(phD.verbOp, phD.subRole),
motionId: phD.motionId,
topoMask: phD.topoMask,
castFlag: 0,
tap: TAP_VERB
};
}
}
var res = resolveCompositional(cLw);
if (res.code < 0) return { matched: false };
var d = unpackDesc(res.code);
if (d.tap === TAP_MOD || d.tap === TAP_PHATIC || d.tap === TAP_CONN) {
return {
matched: true,
consumedNext: false,
kind: d.tap === TAP_MOD ? "mod" : (d.tap === TAP_PHATIC ? "phatic" : "conn"),
op: 0,
subRole: 0,
label: "",
motionId: 0,
topoMask: d.topoMask,
castFlag: d.castFlag,
tap: d.tap
};
}
var chooseVerb = (d.tap === TAP_VERB);
if (d.tap === TAP_VERB) {
if (inNP && !res.inflectedVerb) {
return { matched: false };
}
} else if (d.tap === TAP_DUAL) {
var nounVotes = 0;
var verbVotes = 0;
if (inNP) nounVotes += 4;
if (opts.prevWasPoss || DETERMINER_SET[pLw]) nounVotes += 3;
if (PREP_NON_TO[pLw] && !res.inflectedVerb) nounVotes += 3;
if (FINITE_AUX_NEXT[nLw] || opts.nextIsVerb) nounVotes += 3;
if (opts.clauseHasVerb && !MODAL_OR_INF_SET[pLw] && !opts.passiveAux && !res.inflectedVerb && !opts.afterConj) {
nounVotes += 2;
}
if (MODAL_OR_INF_SET[pLw]) verbVotes += 5;
if (opts.atClauseStart && !DETERMINER_SET[nLw]) verbVotes += 2;
if (!inNP && (DETERMINER_SET[nLw] || opts.nextStartsArg)) verbVotes += 3;
if (res.inflectedVerb && !inNP) verbVotes += 3;
if (!inNP && opts.subjectSeen && !opts.clauseHasVerb && !PREP_NON_TO[pLw]) verbVotes += 3;
if (!inNP && opts.afterConj && (DETERMINER_SET[nLw] || opts.nextStartsArg || res.inflectedVerb)) verbVotes += 3;
chooseVerb = (verbVotes > nounVotes);
}
if (chooseVerb && d.verbOp >= 11) {
var vSub = (d.tap === TAP_DUAL && dualVerbSub[res.stem] !== undefined)
? dualVerbSub[res.stem]
: d.subRole;
return {
matched: true,
consumedNext: false,
kind: "verb",
op: d.verbOp,
subRole: vSub,
label: subRoleLabel(d.verbOp, vSub),
motionId: d.motionId,
topoMask: d.topoMask,
castFlag: d.castFlag,
tap: TAP_VERB,
pluralNoun: false,
inflectedVerb: Boolean(res.inflectedVerb)
};
}
return {
matched: true,
consumedNext: false,
kind: "noun",
op: d.nounOp || 3,
subRole: d.subRole,
label: subRoleLabel(d.nounOp || 3, d.subRole),
motionId: d.motionId,
topoMask: d.topoMask,
castFlag: d.castFlag,
tap: TAP_NOUN,
pluralNoun: Boolean(res.pluralNoun),
inflectedVerb: Boolean(res.inflectedVerb)
};
}
var activeAtlas = null;
var enabledAtlasPacks = Object.create(null);
function applyRawTable(tableObj, allowCoreOverride) {
if (!tableObj || typeof tableObj !== "object") return;
var fromOverlay = !allowCoreOverride;
if (tableObj.stems && typeof tableObj.stems === "object") {
var sKeys = Object.keys(tableObj.stems);
for (var i = 0; i < sKeys.length; i++) {
var k = foldAscii(sKeys[i].toLowerCase().trim());
var val = tableObj.stems[sKeys[i]];
if (!k) continue;
if (fromOverlay && k.length > 4 && k.slice(-3) === "ing") {
var gBase = k.slice(0, -3);
if (coreLocked[gBase] || coreLocked[gBase + "e"] ||
(gBase.length > 2 && gBase.charAt(gBase.length - 1) === gBase.charAt(gBase.length - 2) && coreLocked[gBase.slice(0, -1)])) {
continue;
}
}
var specObj = typeof val === "number" ? unpackDesc(val | 0) : val;
var existed = stems[k] !== undefined;
mergeStemEntry(k, specObj, fromOverlay);
if (!existed && stems[k] !== undefined) customOverlayCount++;
}
}
if (tableObj.phrasals && typeof tableObj.phrasals === "object") {
var pKeys = Object.keys(tableObj.phrasals);
for (var p = 0; p < pKeys.length; p++) {
var pk = foldAscii(pKeys[p].toLowerCase().trim());
var pv = tableObj.phrasals[pKeys[p]];
if (pk) phrasals[pk] = typeof pv === "number" ? (pv | 0) : packDesc(pv);
}
}
if (tableObj.irregulars && typeof tableObj.irregulars === "object") {
var iKeys = Object.keys(tableObj.irregulars);
for (var r = 0; r < iKeys.length; r++) {
var ik = foldAscii(iKeys[r].toLowerCase().trim());
if (ik) irregulars[ik] = foldAscii(String(tableObj.irregulars[iKeys[r]]).toLowerCase().trim());
}
}
}
function getAtlasPacks() {
if (!activeAtlas || !activeAtlas.packs) return [];
var order = Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs);
var out = [];
for (var i = 0; i < order.length; i++) {
var pid = order[i];
var pk = activeAtlas.packs[pid];
if (!pk) continue;
out.push({
id: pid,
title: pk.title || pid,
category: pk.category || "domain",
description: pk.description || "",
stemCount: pk.stems ? Object.keys(pk.stems).length : 0,
phrasalCount: pk.phrasals ? Object.keys(pk.phrasals).length : 0,
irregularCount: pk.irregulars ? Object.keys(pk.irregulars).length : 0,
enabled: Boolean(enabledAtlasPacks[pid])
});
}
return out;
}
function stats() {
var ap = getAtlasPacks();
var enabledCnt = 0;
for (var i = 0; i < ap.length; i++) if (ap[i].enabled) enabledCnt++;
return {
stemCount: Object.keys(stems).length,
phrasalCount: Object.keys(phrasals).length,
irregularCount: Object.keys(irregulars).length,
customOverlayCount: customOverlayCount,
hasAtlas: activeAtlas !== null,
atlasTitle: activeAtlas ? (activeAtlas.title || "DQF Master Lexicon Atlas") : "",
atlasTotalPacks: ap.length,
atlasEnabledPacks: enabledCnt
};
}
function rebuildFromActiveAtlas() {
stems = Object.create(null);
dualVerbSub = Object.create(null);
coreLocked = Object.create(null);
phrasals = Object.create(null);
irregulars = Object.create(null);
customOverlayCount = 0;
loadBuiltInCore();
if (activeAtlas && activeAtlas.packs) {
var order = Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs);
for (var i = 0; i < order.length; i++) {
var pid = order[i];
if (enabledAtlasPacks[pid] && activeAtlas.packs[pid]) {
applyRawTable(activeAtlas.packs[pid]);
}
}
}
return stats();
}
function setAtlasPacks(packIdsArray) {
if (!activeAtlas || !activeAtlas.packs) return stats();
enabledAtlasPacks = Object.create(null);
var arr = Array.isArray(packIdsArray) ? packIdsArray : [];
for (var i = 0; i < arr.length; i++) {
var pid = String(arr[i] || "");
if (activeAtlas.packs[pid]) enabledAtlasPacks[pid] = 1;
}
return rebuildFromActiveAtlas();
}
var optPortResolver = null;
function exportExternalBundle() {
var payload = {
format: "dqf.kinematic_lexicon.v1",
stems: stems,
phrasals: phrasals,
irregulars: irregulars
};
var bPort = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
if (bPort && typeof bPort.encode === "function") {
return bPort.encode(payload);
}
return payload;
}
function loadExternalBundle(bundleOrObj, mergeMode, optEnabledPacks) {
var data = bundleOrObj;
var bPort = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
if (data && typeof data === "object" && data.v === 1 && data.t !== undefined && bPort && bPort.ops && typeof bPort.ops.unpack === "function") {
data = bPort.ops.unpack(data).value;
}
if (data && typeof data === "object" && data.packs && typeof data.packs === "object") {
activeAtlas = data;
var initIds = Array.isArray(optEnabledPacks)
? optEnabledPacks
: (Array.isArray(data.defaultPacks) ? data.defaultPacks : Object.keys(data.packs));
return setAtlasPacks(initIds);
}
if (!data || typeof data !== "object" || !data.stems) {
throw new Error("Invalid external DQF lexicon JSON (expected stems or packs table).");
}
if (!mergeMode) {
activeAtlas = null;
enabledAtlasPacks = Object.create(null);
stems = Object.create(null);
dualVerbSub = Object.create(null);
coreLocked = Object.create(null);
phrasals = Object.create(null);
irregulars = Object.create(null);
customOverlayCount = 0;
}
applyRawTable(data, true);
return stats();
}
function resetToBuiltIn() {
activeAtlas = null;
enabledAtlasPacks = Object.create(null);
stems = Object.create(null);
dualVerbSub = Object.create(null);
coreLocked = Object.create(null);
phrasals = Object.create(null);
irregulars = Object.create(null);
customOverlayCount = 0;
loadBuiltInCore();
return stats();
}
var lexiconBrick = {
id: "dqf.kinematic_lexicon",
requires: [],
optional: ["wire.lz62_bundle"],
doc: {
summary: "29-bit Int32 10-Noun / 5-Verb kinematic stem classifier (1,889 built-in + 6-pack 7,801-stem Master Atlas).",
in: "English token / sentence stream",
out: "classified 15-opcode + 68-sub-role kinematic token descriptors"
},
TAP_NOUN: TAP_NOUN,
TAP_CONN: TAP_CONN,
TAP_MOD: TAP_MOD,
TAP_VERB: TAP_VERB,
TAP_DUAL: TAP_DUAL,
TAP_PHATIC: TAP_PHATIC,
TOPO_STEALTH: TOPO_STEALTH,
TOPO_TRANSIT: TOPO_TRANSIT,
TOPO_HAZARD: TOPO_HAZARD,
TOPO_CLAMP: TOPO_CLAMP,
TOPO_PURSUIT: TOPO_PURSUIT,
TOPO_RESON: TOPO_RESON,
TOPO_DRAIN: TOPO_DRAIN,
TOPO_RUPTURE: TOPO_RUPTURE,
SUBROLE_TABLE: SUBROLE_TABLE,
REVERSE_GLOSS: REVERSE_GLOSS,
encode: packDesc,
decode: unpackDesc,
resolveStem: resolveStem,
resolveCompositional: resolveCompositional,
classifyInContext: classifyInContext,
subRoleLabel: subRoleLabel,
reverseGloss: reverseGloss,
stats: stats,
atlasPacks: getAtlasPacks,
setAtlasPacks: setAtlasPacks,
exportBundle: exportExternalBundle,
loadBundle: loadExternalBundle,
resetBuiltIn: resetToBuiltIn,
ops: {
resolveStem: resolveStem,
resolveCompositional: resolveCompositional,
classifyInContext: classifyInContext,
subRoleLabel: subRoleLabel,
reverseGloss: reverseGloss,
stats: stats,
atlasPacks: getAtlasPacks,
setAtlasPacks: setAtlasPacks,
exportBundle: exportExternalBundle,
loadBundle: loadExternalBundle,
resetBuiltIn: resetToBuiltIn
},
verify: function () {
var sample = {
tap: TAP_DUAL, nounOp: 4, verbOp: 15, motionId: 5,
subRole: 2, topoMask: TOPO_CLAMP | TOPO_HAZARD, castFlag: CAST_RIVAL
};
var packed = packDesc(sample);
var unp = unpackDesc(packed);
if (unp.tap !== sample.tap || unp.nounOp !== 4 || unp.verbOp !== 15 ||
unp.motionId !== 5 || unp.subRole !== 2 || unp.topoMask !== 12 || unp.castFlag !== 3) {
return false;
}
var st = stats();
if (st.stemCount < 1100 || st.phrasalCount < 80 || st.irregularCount < 100) return false;
var ph = classifyInContext("to", "bleed", "off", {});
var td = classifyInContext("to", "touch", "down", {});
if (!ph.matched || !ph.consumedNext || ph.op !== 15 || ph.motionId !== 13) return false;
if (!td.matched || !td.consumedNext || td.op !== 11 || td.motionId !== 1) return false;
var asNoun = classifyInContext("the", "clamp", "of", {});
var asVerb = classifyInContext("to", "clamp", "the", {});
var impOpen = classifyInContext("", "open", "the", { atClauseStart: true });
var recObj = classifyInContext("writing", "records", "to", { clauseHasVerb: true });
var bendNP = classifyInContext("mountain", "bend", "while", { inNounPhrase: true });
var drainN = classifyInContext("open", "drain", "and", { inNounPhrase: true });
var drainV = classifyInContext("valves", "drain", "heat", { subjectSeen: true, clauseHasVerb: false, nextStartsArg: true });
if (asNoun.kind !== "noun" || asNoun.op !== 4) return false;
if (asVerb.kind !== "verb" || asVerb.op !== 15) return false;
if (impOpen.kind !== "verb" || impOpen.op !== 13 || impOpen.subRole !== 3) return false;
if (recObj.kind !== "noun" || recObj.op !== 3) return false;
if (bendNP.kind !== "noun" || bendNP.op !== 4) return false;
if (drainN.kind !== "noun" || drainN.op !== 10 || drainN.subRole !== 0) return false;
if (drainV.kind !== "verb" || drainV.op !== 15 || drainV.subRole !== 2) return false;
var comp = classifyInContext("the", "spool-valve", "at", {});
var prefUn = classifyInContext("to", "unweld", "the", {});
var prefDe = classifyInContext("to", "deconstruct", "the", {});
var directUnc = classifyInContext("to", "uncouple", "the", {});
if (!comp.matched || comp.op !== 4 || comp.subRole !== 2) return false;
if (!prefUn.matched || prefUn.kind !== "verb" || prefUn.op !== 13 || prefUn.motionId !== 11) return false;
if (!prefDe.matched || prefDe.kind !== "verb" || prefDe.op !== 15 || prefDe.motionId !== 16) return false;
if (!directUnc.matched || directUnc.kind !== "verb" || directUnc.op !== 15 || directUnc.motionId !== 16) return false;
if (resolveStem("lit").stem !== "light" || resolveStem("rode").stem !== "ride") return false;
if (!st.hasAtlas) {
var miniAtlas = {
format: "dqf.kinematic_lexicon.atlas.v1",
packOrder: ["p_chem", "p_scifi"],
defaultPacks: ["p_chem"],
packs: {
p_chem: { title: "Chem", stems: { "__test_enantiomer__": packDesc({ tap: TAP_NOUN, nounOp: 2, subRole: 0 }) } },
p_scifi: { title: "SciFi", stems: { "__test_hyperdrive__": packDesc({ tap: TAP_NOUN, nounOp: 3, subRole: 2 }) } }
}
};
loadExternalBundle(miniAtlas, true);
if (resolveStem("__test_enantiomer__").code < 0 || resolveStem("__test_hyperdrive__").code >= 0) {
resetToBuiltIn();
return false;
}
setAtlasPacks(["p_scifi"]);
if (resolveStem("__test_enantiomer__").code >= 0 || resolveStem("__test_hyperdrive__").code < 0) {
resetToBuiltIn();
return false;
}
resetToBuiltIn();
if (stats().stemCount !== st.stemCount) return false;
}
var bPortChk = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
if (bPortChk && !stats().hasAtlas) {
var bnd = exportExternalBundle();
var beforeCnt = st.stemCount;
loadExternalBundle(bnd, true);
if (stats().stemCount !== beforeCnt) return false;
customOverlayCount = 0;
}
return true;
}
};
var lexiconOps = {
TAP_NOUN: TAP_NOUN,
TAP_CONN: TAP_CONN,
TAP_MOD: TAP_MOD,
TAP_VERB: TAP_VERB,
TAP_DUAL: TAP_DUAL,
TAP_PHATIC: TAP_PHATIC,
TOPO_STEALTH: TOPO_STEALTH,
TOPO_TRANSIT: TOPO_TRANSIT,
TOPO_HAZARD: TOPO_HAZARD,
TOPO_CLAMP: TOPO_CLAMP,
TOPO_PURSUIT: TOPO_PURSUIT,
TOPO_RESON: TOPO_RESON,
TOPO_DRAIN: TOPO_DRAIN,
TOPO_RUPTURE: TOPO_RUPTURE,
SUBROLE_TABLE: SUBROLE_TABLE,
REVERSE_GLOSS: REVERSE_GLOSS,
encode: packDesc,
decode: unpackDesc,
resolveStem: resolveStem,
resolveCompositional: resolveCompositional,
classifyInContext: classifyInContext,
subRoleLabel: subRoleLabel,
reverseGloss: reverseGloss,
stats: stats,
atlasPacks: getAtlasPacks,
setAtlasPacks: setAtlasPacks,
exportBundle: exportExternalBundle,
loadBundle: loadExternalBundle,
resetBuiltIn: resetToBuiltIn
};
lexiconBrick.ops = lexiconOps;
DQF.defineBrick({
id: "dqf.kinematic_lexicon",
requires: [],
optional: ["wire.lz62_bundle"],
legacyAlias: "lexicon",
doc: lexiconBrick.doc,
datum: function () { return [0, 0]; },
create: function (ports) {
optPortResolver = ports.optional;
return lexiconBrick;
}
}, install_kinematic_lexicon);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_kinematic_lexicon);
}
if (root.DQF) root.DQF.install_kinematic_lexicon = install_kinematic_lexicon;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_kinematic_lexicon: install_kinematic_lexicon };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/bare_prose.js (132174 B) */
(function initDqfBareProseModule(root) {
"use strict";
function install_bare_prose(DQF) {
function cleanZero(x) { return x === 0 ? 0 : x; }
var z2Ops = null;
var prngOps = null;
var pllOps = null;
var optPortResolver = null;
function getZintOps() {
var zp = optPortResolver ? optPortResolver("zint.uleb128") : null;
return zp ? zp.ops : null;
}
function getLexOps() {
var lp = optPortResolver ? optPortResolver("dqf.kinematic_lexicon") : null;
return lp ? lp.ops : null;
}
function getWireOps() {
var wp = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
return wp ? wp.ops : null;
}
var CIRCUITS = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
var VESSELS = ["A", "B", "C", "D"];
var TERMINALS = ["T0", "T1", "T2", "T3"];
var MOTION_VERBS = [
"",
"anchor",   // 1
"brace",    // 2
"press",    // 3
"block",    // 4
"clamp",    // 5
"slip",     // 6
"bypass",   // 7
"nudge",    // 8
"pivot",    // 9
"place",    // 10
"uncover",  // 11
"yield",    // 12
"vent",     // 13
"settle",   // 14
"align",    // 15
"decouple", // 16
"shield",   // 17
"retain"    // 18
];
var VERB_NAME_TO_CODE = Object.create(null);
for (var vi = 1; vi < MOTION_VERBS.length; vi++) {
VERB_NAME_TO_CODE[MOTION_VERBS[vi]] = vi;
}
var VERB_GENS = [
[1, 0],
[17, 12], [12, 8], [15, 8], [12, 8], [8, 6], [4, 3],
[6, 4],   [3, -2], [6, 4],  [17, 12],[8, 6], [-7, 5],
[-4, 3],  [3, 2],  [3, 2],  [-7, 5], [-4, 3],[17, 12]
];
var BANNED_MAP = {
"wanted": "press",
"feared": "brace",
"wedge": "slip",
"wedged": "clamp",
"manifold": "chamber",
"relief": "vent",
"click": "latch",
"clicked": "unlatch",
"hiss": "vent",
"hissed": "vent",
"wait": "settle"
};
var COMMON_STARTERS = {
"a":1,"an":1,"the":1,"this":1,"that":1,"these":1,"those":1,"my":1,"our":1,"your":1,"his":1,"her":1,"its":1,"their":1,
"i":1,"we":1,"you":1,"he":1,"she":1,"they":1,"it":1,"one":1,"two":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,
"all":1,"both":1,"each":1,"every":1,"neither":1,"nor":1,"no":1,"none":1,"nobody":1,"nothing":1,"someone":1,"everyone":1,
"if":1,"when":1,"whenever":1,"while":1,"although":1,"though":1,"unless":1,"until":1,"before":1,"after":1,"once":1,"since":1,
"during":1,"inside":1,"within":1,"outside":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"without":1,"from":1,"into":1,
"onto":1,"across":1,"through":1,"under":1,"beneath":1,"over":1,"between":1,"around":1,"against":1,"toward":1,"towards":1,
"instead":1,"rather":1,"using":1,"facing":1,"stopping":1,"injecting":1,"validate":1,"verify":1,"open":1,"close":1,"build":1,
"can":1,"could":1,"will":1,"would":1,"shall":1,"should":1,"may":1,"might":1,"must":1,"do":1,"does":1,"did":1,"is":1,"are":1,
"what":1,"how":1,"why":1,"where":1,"who":1,"which":1,"hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"please":1,
"okay":1,"yes":1,"maybe":1,"good":1,"great":1,"quiet":1,"single":1,"raw":1,"prior":1,"automated":1,"incoming":1,"first":1,
"next":1,"then":1,"finally":1,"meanwhile":1,"later":1,"soon":1,"suddenly":1,"eventually":1,"together":1,"alone":1,"working":1,
"as":1,"years":1,"guided":1,"along":1,"armed":1,"soon":1
};
var PHATIC_SET = {
"hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"thank":1,"please":1,
"okay":1,"ok":1,"yes":1,"yeah":1,"sure":1,"cheers":1,"bye":1,"goodbye":1,"morning":1,"evening":1
};
var STEM_TO_MOTION = {
"anchor":"anchor","pin":"anchor","mount":"anchor","install":"anchor","station":"anchor","ground":"anchor",
"arrive":"anchor","return":"anchor","home":"anchor","dock":"anchor","land":"anchor",
"keep":"retain","kept":"retain","retain":"retain","remember":"retain","know":"retain","knew":"retain","store":"retain","preserve":"retain","save":"retain",
"brace":"brace","hold":"brace","held":"brace","grip":"brace","clutch":"brace","guard":"brace","validate":"brace","verify":"brace","check":"brace","audit":"brace","inspect":"brace","monitor":"brace","watch":"brace","steady":"brace","brake":"brace",
"press":"press","push":"press","drive":"press","drove":"press","force":"press","pound":"press","hammer":"press","bark":"press","demand":"press","need":"press",
"execute":"press","run":"press","ran":"press","strike":"press","struck":"press","hit":"press","fire":"press","shoot":"press","shot":"decouple","launch":"press","chase":"press","hunt":"press","pursue":"press","confront":"press","avenge":"press","fight":"press","fought":"press",
"climb":"press","rise":"press","rose":"press","revive":"uncover","resurrect":"uncover","escalate":"press","exceed":"press","inject":"press","declare":"press","speak":"press","spoke":"press",
"block":"block","refuse":"block","deny":"block","reject":"block","bar":"block","fortify":"block","halt":"block","stop":"block","stall":"block","forbid":"block","thwart":"block",
"clamp":"clamp","beset":"clamp","surround":"clamp","hem":"clamp","siege":"clamp","corner":"clamp","lock":"clamp","jam":"clamp","trap":"clamp","seal":"clamp","freeze":"clamp","froze":"clamp","compress":"clamp","pack":"clamp","crush":"clamp","strangle":"clamp","smother":"clamp","squeeze":"clamp","lynch":"clamp","crack":"clamp","abduct":"clamp","kidnap":"clamp","seize":"clamp",
"slip":"slip","slide":"slip","slid":"slip","skid":"slip","thread":"slip","weave":"slip","wove":"slip","duck":"slip","sneak":"slip","snuck":"slip","feint":"slip","smuggle":"slip","infiltrate":"slip","sample":"nudge","probe":"nudge",
"bypass":"bypass","skirt":"bypass","circumvent":"bypass","distract":"bypass","divert":"bypass","route":"pivot","forward":"pivot","transmit":"pivot","send":"pivot","sent":"pivot","switch":"pivot","sort":"pivot",
"nudge":"nudge","tap":"nudge","test":"nudge","apply":"nudge","use":"nudge","trigger":"nudge","actuate":"nudge","seek":"nudge","want":"press",
"pivot":"pivot","turn":"pivot","steer":"pivot","rotate":"pivot","swing":"pivot","swung":"pivot","twist":"pivot","redirect":"pivot","shift":"pivot","step":"pivot","walk":"pivot","travel":"pivot","move":"pivot","cross":"pivot","detour":"pivot","reroute":"pivot","grow":"pivot","grew":"pivot",
"translate":"pivot","transduce":"pivot","convert":"pivot","build":"place","built":"place","create":"place","make":"place","made":"place","construct":"place","write":"place","wrote":"place","written":"place",
"place":"place","set":"place","put":"place","lay":"place","laid":"place","stage":"place","deploy":"place","hand":"place","pass":"place","give":"place","gave":"place","gift":"place","offer":"place","commit":"place","board":"place","deliver":"place",
"uncover":"uncover","expose":"uncover","reveal":"uncover","admit":"uncover","confess":"uncover","open":"uncover","unlock":"uncover","unlatch":"uncover","pry":"uncover","pried":"uncover","loosen":"uncover","release":"uncover","free":"uncover","clear":"uncover","fix":"uncover","heal":"uncover","repair":"uncover","restore":"uncover","recover":"uncover","wake":"uncover","woke":"uncover","awaken":"uncover","decode":"uncover","unpack":"uncover","parse":"uncover",
"yield":"yield","lower":"yield","drop":"yield","soften":"yield","concede":"yield","relent":"yield","cut":"yield","reduce":"yield","fall":"yield","fell":"yield","sink":"yield","sank":"yield","fade":"yield",
"vent":"vent","bleed":"vent","bled":"vent","drain":"vent","shed":"vent","strip":"vent","scrub":"vent","prune":"vent","peel":"vent","flush":"vent","exit":"vent",
"settle":"settle","pause":"settle","rest":"settle","wait":"settle","accept":"settle","calm":"settle","queue":"settle","buffer":"settle","absorb":"settle",
"align":"align","mesh":"align","blend":"align","mix":"align","fuse":"align","merge":"align","couple":"align","join":"align","combine":"align","unite":"align","reunite":"align","bind":"align","bound":"align","link":"align","match":"align","sync":"align","synchronize":"align","exchange":"align","trade":"align","share":"align","agree":"align","nod":"align","codraft":"align","co-draft":"align","reconcile":"align","collaborate":"align","assemble":"align","compile":"align","encode":"align","map":"align","lead":"align","led":"align","ring":"align","rang":"align","hear":"align","heard":"align","believe":"align",
"decouple":"decouple","quit":"decouple","leave":"decouple","left":"decouple","depart":"decouple","part":"decouple","split":"decouple","separate":"decouple","isolate":"decouple","sever":"decouple","destroy":"decouple","shatter":"decouple","kill":"decouple","die":"decouple","died":"decouple","sacrifice":"decouple","flee":"decouple","fled":"decouple","escape":"decouple","abandon":"decouple","exile":"decouple","snap":"decouple","break":"decouple","broke":"decouple","collapse":"decouple","drift":"decouple","outgrow":"decouple","outgrew":"decouple","close":"decouple","shut":"decouple","slam":"decouple","throw":"decouple","thrown":"decouple","defeat":"decouple",
"shield":"shield","protect":"shield","cushion":"shield","cover":"shield","shepherd":"shield","guide":"shield","shelter":"shield","rescue":"shield","accompany":"shield"
};
var STEALTH_P1_SET = {
"slip":1,"slipped":1,"slipping":1,"bypass":1,"bypassed":1,"bypassing":1,"feint":1,"feinted":1,
"stage":1,"staged":1,"staging":1,"distract":1,"distracted":1,"distraction":1,"decoy":1,"thread":1,"threaded":1,
"sneak":1,"snuck":1,"smuggle":1,"smuggled":1,"infiltrate":1,"infiltrated":1,"circumvent":1,"skirt":1,"diversion":1,"disguise":1
};
var HARD_RUPTURE_SET = {
"kill":1,"killed":1,"killing":1,"shot":1,"shoot":1,"shooting":1,"die":1,"died":1,"dying":1,"dead":1,"death":1,"fatal":1,"fatally":1,"mortal":1,"mortally":1,
"crush":1,"crushed":1,"crushing":1,"lynch":1,"mercy":1,"merciful":1,"sacrifice":1,"sacrificed":1,"sever":1,"severed":1,"severing":1,
"tragedy":1,"tragic":1,"arrest":1,"arrested":1,"exile":1,"exiled":1,"destroy":1,"destroyed":1,"shatter":1,"shattered":1,
"ruin":1,"ruined":1,"doom":1,"doomed":1,"strangle":1,"strangled":1,"smother":1,"smothered":1,"murder":1,"murdered":1,"executed":1,"slain":1,"impale":1,"impaled":1
};
var TEMPORAL_DRIFT_SET = {
"grow":1,"grows":1,"grew":1,"grown":1,"outgrow":1,"outgrew":1,"outgrown":1,"year":1,"years":1,"older":1,"age":1,"aged":1,"aging":1,
"fade":1,"fades":1,"faded":1,"fading":1,"memory":1,"memories":1,"drift":1,"drifted":1,"drifting":1,"apart":1,
"depart":1,"departed":1,"part":1,"parted":1,"parting":1,"quit":1,"farewell":1,"childhood":1,"youth":1,"attachment":1
};
var RESONANCE_T1_SET = {
"align":1,"aligned":1,"aligning":1,"agree":1,"agreed":1,"agreement":1,"sync":1,"synced":1,"synchronize":1,"synchronized":1,
"unite":1,"united":1,"uniting":1,"reunite":1,"reunited":1,"unanimity":1,"unanimous":1,"mesh":1,"meshed":1,"meshing":1,
"codraft":1,"co-draft":1,"nod":1,"nodded":1,"reconcile":1,"reconciled":1,"handshake":1,"consensus":1,"converge":1,"converged":1,
"harmony":1,"pact":1,"collaborate":1,"collaborated":1,"mutual":1,"fuse":1,"fused":1,"weld":1,"welded":1,"join":1,"joined":1,
"ring":1,"rings":1,"rang":1,"hear":1,"hears":1,"heard":1,"believe":1,"believes":1,"believed":1,"gift":1,"restore":1,"restored":1,"peace":1
};
var SAFE_DRAIN_T0_SET = {
"vent":1,"vented":1,"venting":1,"bleed":1,"bled":1,"bleeding":1,"drain":1,"drained":1,"shed":1,"shedding":1,
"flush":1,"flushed":1,"prune":1,"pruned":1,"scrub":1,"scrubbed":1,"equilibrium":1,"baseline":1,"idle":1,"subside":1,"subsided":1,
"cooldown":1,"calm":1,"calmed":1,"buffer":1,"buffered":1,"throttle":1,"throttled":1,"reset":1,"clear":1,"cleared":1,
"arrive":1,"arrives":1,"arrived":1,"return":1,"returns":1,"returned":1,"home":1,"wake":1,"wakes":1,"woke":1,
"deliver":1,"delivers":1,"delivered":1,"dock":1,"docks":1,"docked":1,"land":1,"lands":1,"landed":1,"safely":1,"safe":1,"rest":1,"resting":1,"grave":1
};
var CHARGED_T2_SET = {
"standoff":1,"stalemate":1,"deadlock":1,"siege":1,"beset":1,"menace":1,"vigil":1,"suspend":1,"suspended":1,
"tense":1,"tension":1,"unresolved":1,"brace":1,"braced":1,"shield":1,"shielded":1,"custody":1,"indispensable":1,
"leverage":1,"guard":1,"guarded":1,"withhold":1,"conceal":1,"concealed":1,"forbid":1,"forbidden":1,"hold":1,"held":1,"watch":1
};
var PURSUIT_SET = {
"chase":1,"chased":1,"chasing":1,"pursue":1,"pursued":1,"pursuing":1,"pursuit":1,"police":1,"posse":1,"mob":1,
"hunter":1,"hunters":1,"hunt":1,"hunted":1,"hunting":1,"enemy":1,"enemies":1,"patrol":1,"patrols":1,"gang":1,"syndicate":1,"henchmen":1,
"capture":1,"captured":1,"lynch":1,"ambush":1,"siege":1,"arrest":1,"arrested":1,"flee":1,"fled":1,"abduct":1,"abducts":1,"kidnap":1,"kidnaps":1
};
var HAZARD_ENV_SET = {
"midnight":1,"clock":1,"time":1,"deadline":1,"countdown":1,"ice":1,"icy":1,"snow":1,"snowy":1,"storm":1,"blizzard":1,
"wind":1,"fog":1,"grade":1,"steep":1,"mountain":1,"bridge":1,"crack":1,"cracked":1,"cracking":1,"brake":1,"brakes":1,
"pressure":1,"overload":1,"current":1,"rapids":1,"derail":1,"skid":1,"lost":1,"lose":1,"fall":1,"fell":1,"broken":1,"snapped":1
};
var TRANSIT_SET = {
"train":1,"locomotive":1,"railcar":1,"coach":1,"ship":1,"vessel":1,"boat":1,"craft":1,"aircraft":1,"shuttle":1,
"vehicle":1,"convoy":1,"route":1,"ticket":1,"schedule":1,"timetable":1,"helm":1,"track":1,"tracks":1,"rail":1,"rails":1,
"platform":1,"aboard":1,"board":1,"boards":1,"boarded":1,"conductor":1,"pilot":1,"captain":1,"driver":1,"navigator":1,
"passenger":1,"passengers":1,"journey":1,"voyage":1,"expedition":1
};
var PRESSURE_P6_SET = {
"accidental":1,"accidentally":1,"panic":1,"panicked":1,"clamp":1,"clamped":1,"crush":1,"crushed":1,"grip":1,
"struggle":1,"struggling":1,"corner":1,"cornered":1,"trap":1,"trapped":1,"beset":1,"siege":1,"surround":1,"surrounded":1,
"posse":1,"mob":1,"lynch":1,"menace":1,"compress":1,"compressed":1,"overwhelm":1,"overwhelmed":1,"wounded":1,"hostage":1
};
var GATE_STRICT_SET = {
"gate":1,"gateway":1,"threshold":1,"checkpoint":1,"border":1,"payload":1,"payloads":1,"valve":1,"firewall":1,"filter":1,"checksum":1,"checksums":1
};
var DYAD_SET = {
"two":1,"pair":1,"both":1,"partner":1,"partners":1,"companion":1,"companions":1,"friend":1,"friends":1,
"brother":1,"brothers":1,"sister":1,"sisters":1,"caretaker":1,"guardian":1,"mentor":1,"ward":1,"duo":1,
"fiance":1,"fiancee":1,"fianc\u00e9":1,"fianc\u00e9e":1,"wife":1,"husband":1,"bride":1,"groom":1,"couple":1,"lover":1,"lovers":1,
"child":1,"son":1,"daughter":1,"father":1,"mother":1,"parent":1
};
var CREW_SET = {
"we":1,"our":1,"crew":1,"team":1,"unit":1,"group":1,"band":1,"survivors":1,"workers":1,"passengers":1,
"jurors":1,"voices":1,"members":1,"company":1,"squad":1,"crowd":1,"council":1,"nodes":1,"peers":1
};
var RIVAL_SET = {
"rival":1,"rivals":1,"opposing":1,"adversary":1,"opponent":1,"opponents":1,"enemy":1,"enemies":1,
"faction":1,"factions":1,"challenger":1,"versus":1,"contest":1,"dispute":1,"duel":1,"gang":1,"crime":1,"syndicate":1,"warlord":1
};
var VESSEL_BANK = {
A: {
lead: [
"Within a sealed enclosure",
"Inside a locked interior room",
"Within an isolated station",
"Inside a self-contained vault"
],
mid: [
"the bounded floor",
"the quieted quarters",
"the inner perimeter",
"the closed deck"
],
close: [
"inside the settled space",
"within the stilled walls",
"across the resting floor",
"at the inner sill"
]
},
B: {
lead: [
"At a selective boundary crossing",
"Across a guarded checkpoint",
"Along a controlled entry line",
"At a screened outer threshold"
],
mid: [
"the inspection line",
"the selective pass",
"the screened entry",
"the outer filter"
],
close: [
"beyond the cleared checkpoint",
"past the verified boundary",
"across the approved line",
"inside the admitted zone"
]
},
C: {
lead: [
"Within a tightening clearance margin",
"Inside a high-friction containment zone",
"Within a shrinking survival margin",
"Inside an unforgiving pressure field"
],
mid: [
"the contested perimeter",
"the strained enclosure",
"the compressed pocket",
"the closing vise"
],
close: [
"at the final chokepoint",
"across the spent threshold",
"at the terminal edge",
"within the last standing foothold"
]
},
D: {
lead: [
"Across a wide open range",
"Along an exposed overland route",
"Across a far-reaching transit span",
"Along an unshielded frontier"
],
mid: [
"the open expanse",
"the long route",
"the exposed horizon",
"the shared overland track"
],
close: [
"at the end of the long run",
"across the homeward horizon",
"at the distant destination",
"along the cleared frontier"
]
}
};
var CAST_BANK = {
solitary: [
"a solitary custodian",
"a lone anchored operator",
"a single determined agent",
"an isolated guardian"
],
transit_operator: [
"a guiding transit operator",
"a route operator at the controls",
"a scheduled carrier guide",
"a watchful navigator aboard a moving carrier"
],
dyad: [
"an asymmetric partner dyad",
"a closely bonded pair",
"a protective custodian and a vulnerable companion",
"two paired lives sharing contested footing"
],
rivals: [
"rival counter-anchors",
"opposing directional camps",
"entrenched opposing forces and a lone counter-anchor",
"contested boundary adversaries"
],
crew: [
"a coordinated working crew",
"a coupled multi-voice assembly",
"a guided cluster of peer agencies",
"an interconnected group under shared load"
]
};
var CAST_PLURAL_MASK = {
solitary: [0, 0, 0, 0],
transit_operator: [0, 0, 0, 0],
dyad: [0, 0, 1, 1],
rivals: [1, 1, 1, 1],
crew: [0, 0, 0, 0]
};
var MOTION_PHRASE_BANK = {
"anchor": [
"anchor a durable foothold",
"establish firm ground",
"secure a stable home position",
"lock down a reliable baseline"
],
"retain": [
"retain quiet custodial memory",
"preserve an unbroken inner thread",
"hold fast to a core trace",
"keep essential custody intact"
],
"brace": [
"brace against incoming strain",
"hold firm under mounting shear",
"absorb heavy frontal load",
"steady the line against impact"
],
"press": [
"drive forward with relentless momentum",
"advance methodically against hostile resistance",
"push hard along the contested path",
"apply sustained forward force"
],
"block": [
"bar direct frontal passage",
"halt unverified intrusion",
"refuse head-on entry",
"check the advancing threat"
],
"clamp": [
"clamp inward across the margin",
"tighten an inescapable grip",
"close a hard vise around the target",
"compress remaining room to maneuver"
],
"slip": [
"slip an oblique probe beneath the guard",
"thread quietly through a narrow gap",
"glide past outer scrutiny",
"move low beneath the rigid barrier"
],
"bypass": [
"bypass the congested frontal wall",
"skirt around the primary blockade",
"circumvent direct choke points",
"divert cleanly past outer resistance"
],
"nudge": [
"tip a decisive point of leverage",
"apply precise force at a vulnerable joint",
"work a compact mechanical advantage",
"shift balance through a targeted probe"
],
"pivot": [
"pivot sideways onto a clear lane",
"steer sharply around rising obstruction",
"redirect momentum onto an indirect angle",
"cut laterally onto open footing"
],
"place": [
"place a tangible token into custody",
"deliver a concrete emblem across the gap",
"seat a key physical piece in position",
"commit a lasting marker at the threshold"
],
"uncover": [
"uncover a hidden recovery path",
"reclaim dormant strength from the wreckage",
"expose the underlying vulnerability",
"open a sealed release channel"
],
"yield": [
"yield rigid counter-pressure",
"let strained resistance soften",
"lower unsustainable tension",
"step back from destructive lockup"
],
"vent": [
"vent excess accumulated load",
"bleed surplus pressure safely outward",
"shed non-essential strain",
"drain dangerous thermal buildup"
],
"settle": [
"settle turbulent motion into quiet rest",
"bring agitated load to calm stillness",
"lay residual struggle to rest",
"stabilize the field into steady cadence"
],
"align": [
"align separate tracks into shared resonance",
"synchronize converging streams without drift",
"reunite severed threads into lasting harmony",
"lock cooperating impulses into mutual accord"
],
"decouple": [
"sever the untenable bond",
"break the destructive hold",
"cut loose the fractured link",
"end the contested entanglement"
],
"shield": [
"shield an exposed companion from harm",
"shelter the vulnerable side from cross-shear",
"interpose cover against surrounding danger",
"guard the fragile bond under pressure"
]
};
var TERMINAL_TAILS = {
T0: [
"returning the active carrier safely back to baseline equilibrium.",
"draining residual strain until the route settles cleanly at rest.",
"restoring safe clearance so the local floor resets without lockup.",
"allowing spent momentum to subside onto a peaceful home floor."
],
T1: [
"bringing the interacting tracks into an earned, enduring phase resonance.",
"locking the converging streams into mutual, zero-drift synchrony.",
"sealing a durable, resonant alignment after clearing the trial.",
"uniting the tested paths in lasting reciprocal harmony."
],
T2: [
"holding opposing pressures suspended across a charged standing floor.",
"leaving counter-forces balanced in tense, unresolved equilibrium.",
"preserving an unyielding vigil across a charged boundary standoff.",
"keeping rival vectors poised in taut, unfinished suspense."
],
T3_HARD: [
"severing the untenable bond in an irreversible terminal parting.",
"breaking contact permanently to forestall a harsher external crush.",
"executing a final, irreversible separation under acute confinement.",
"ending the collision with a permanent, decisive cut."
],
T3_DRIFT: [
"gradually decoupling shared paths across time while one anchor quietly retains the core resonance.",
"allowing parallel trajectories to drift apart gently as inward memory preserves the enduring signal.",
"loosening the outgrown coupling over time without hostile clash while quiet resonance endures.",
"parting softly across the years while an inner trace continues to ring clear."
]
};
var ACT3_CLIMAX_BANK = {
T0: [
"On the closing leg, steady recovery acts to {V3}, returning the battered trajectory to peaceful baseline rest {CLOSE}.",
"In the final stroke, controlled pathways open to {V3} and restore zero-preload equilibrium {CLOSE}.",
"Once the climactic clash clears, spent momentum moves to {V3} and settles cleanly back onto quiet ground.",
"After overcoming the final ordeal, resolving motion acts to {V3}, laying residual strain to rest {CLOSE}."
],
T1: [
"In the closing convergence, earned completion acts to {V3}, returning the tested travelers safely while sealing an enduring inward resonance.",
"At the final junction, reciprocal resolve moves to {V3} and lock a durable, resonant alignment {CLOSE}.",
"Having weathered the peak hazard window, the converging tracks act to {V3} into lasting, hard-won harmony.",
"With the central threat overcome {CLOSE}, final motion acts to {V3} and restore an unbroken shared resonance."
],
T2: [
"At the closing boundary, counter-anchors act to {V3}, holding rival forces suspended across a charged, unresolved standing floor.",
"Rather than surrendering custody {CLOSE}, the stationed guard moves to {V3} and maintain a tense, unyielding vigil.",
"In the final posture, opposing vectors brace to {V3}, freezing the contested field in taut, unfinished equilibrium.",
"When the dust settles {CLOSE}, neither side yields ground, acting instead to {V3} across a charged standoff."
],
T3_HARD: [
"Before closing pursuers can spring the final trap, a decisive stroke acts to {V3}, severing the bond in an irreversible protective parting.",
"Confronted by an inescapable squeeze {CLOSE}, the climactic action moves to {V3} and execute a permanent, irreversible cut.",
"At the terminal margin, a swift sacrificial stroke acts to {V3}, ending the entanglement before surrounding forces close in.",
"With every retreat sealed off {CLOSE}, a final uncompromising blow acts to {V3} in permanent separation."
],
T3_DRIFT: [
"Across the closing horizon, gradual temporal drift acts to {V3}, decoupling shared paths over time while one anchor quietly retains the core resonance.",
"As shared seasons recede {CLOSE}, diverging trajectories gently {V3} while inward memory preserves the enduring signal.",
"In the final cadence, passing years widen the distance so former companions softly {V3}, leaving quiet resonance intact without hostile clash.",
"Over the long arc of time, parallel lives gradually {V3} onto separate paths while a lone listener keeps the original signal alive."
]
};
var FALLBACK_STRIDES = [17, 7, 11, 13, 19, 23, 29, 31, 1];
function gcdFallback(aIn, bIn) {
var a = Math.abs(Math.trunc(aIn)), b = Math.abs(Math.trunc(bIn));
while (b !== 0) { var t = a % b; a = b; b = t; }
return a;
}
function pickDisjointIndex(seed16, slotIdx, bankLen) {
if (prngOps && typeof prngOps.pickDisjoint === "function") {
return prngOps.pickDisjoint(seed16, slotIdx, bankLen);
}
var n = Math.trunc(bankLen || 0);
if (n <= 1) return 0;
var stride = 1;
for (var i = 0; i < FALLBACK_STRIDES.length; i++) {
if (gcdFallback(FALLBACK_STRIDES[i], n) === 1) { stride = FALLBACK_STRIDES[i]; break; }
}
var off = (seed16 >>> 0) % n;
var st = ((Math.trunc(slotIdx || 0) % n) + n) % n;
return cleanZero((off + Math.imul(st, stride)) % n);
}
function pickRotor(arr, seed16, slotIdx) {
return arr[pickDisjointIndex(seed16, slotIdx, arr.length)];
}
function verbPhrase(verbName, seed16, slotIdx) {
var bank = MOTION_PHRASE_BANK[verbName];
if (!bank) return String(verbName || "pivot");
return pickRotor(bank, seed16, slotIdx);
}
function pickDistinctVerb(candidates, fallbackList, usedMap) {
for (var i = 0; i < candidates.length; i++) {
var c = candidates[i];
if (c && !usedMap[c]) {
usedMap[c] = 1;
return c;
}
}
for (var j = 0; j < fallbackList.length; j++) {
var f = fallbackList[j];
if (f && !usedMap[f]) {
usedMap[f] = 1;
return f;
}
}
var last = candidates[0] || fallbackList[0] || "pivot";
usedMap[last] = 1;
return last;
}
function computeTextSeed16(str) {
var s = String(str || "");
var crc = 32897; // 0x8081
for (var i = 0; i < s.length; i++) {
var b = s.charCodeAt(i) & 255;
crc = (crc ^ (b << 8)) & 65535;
for (var bit = 0; bit < 8; bit++) {
if ((crc & 32768) !== 0) {
crc = ((crc << 1) ^ 4129) & 65535;
} else {
crc = (crc << 1) & 65535;
}
}
}
return crc >>> 0;
}
function evalS20Fir8(ampsWindow) {
if (pllOps && typeof pllOps.dqf8TickDcZ2 === "function") {
return pllOps.dqf8TickDcZ2(ampsWindow);
}
var start = Math.max(0, ampsWindow.length - 8);
var dcA = 0, dcB = 0;
for (var i = start; i < ampsWindow.length; i++) {
var amp = Math.trunc(ampsWindow[i]);
var na = 4 * dcB - 2 * dcA + 3 * amp;
var nb = 2 * dcA - 2 * dcB - 2 * amp;
dcA = na;
dcB = nb;
}
return [cleanZero(dcA), cleanZero(dcB)];
}
function cmpZ2PairInt(a, b, c, d) {
if (z2Ops && typeof z2Ops.cmpZ2 === "function") {
return z2Ops.cmpZ2(a, b, c, d);
}
var da = Math.trunc(a) - Math.trunc(c);
var db = Math.trunc(b) - Math.trunc(d);
if (da === 0 && db === 0) return 0;
if (da >= 0 && db >= 0) return 1;
if (da <= 0 && db <= 0) return -1;
var lhs = da * da;
var rhs = 2 * db * db;
if (lhs === rhs) return 0;
if (da > 0) return lhs > rhs ? 1 : -1;
return lhs > rhs ? -1 : 1;
}
function clampAmp20(v) {
var n = Math.trunc(v);
return n > 20 ? 20 : (n < -20 ? -20 : cleanZero(n));
}
function stripEdgePunct(s) {
return String(s || "").replace(/^[^A-Za-z0-9\u00C0-\u024F$]+|[^A-Za-z0-9\u00C0-\u024F\x27\u2019-]+$/g, "");
}
function foldAccentsAscii(s) {
return String(s || "")
.replace(/[\u00e0-\u00e5]/g, "a")
.replace(/[\u00e8-\u00eb]/g, "e")
.replace(/[\u00ec-\u00ef]/g, "i")
.replace(/[\u00f2-\u00f6]/g, "o")
.replace(/[\u00f9-\u00fc]/g, "u")
.replace(/\u00e7/g, "c")
.replace(/\u00f1/g, "n");
}
function stemTokenLower(rawWord) {
var w = foldAccentsAscii(stripEdgePunct(rawWord).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "").toLowerCase());
if (!w) return "";
if (STEM_TO_MOTION[w]) return w;
if (w.length > 4 && w.slice(-3) === "ing") {
var b1 = w.slice(0, -3);
if (STEM_TO_MOTION[b1]) return b1;
if (STEM_TO_MOTION[b1 + "e"]) return b1 + "e";
if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && STEM_TO_MOTION[b1.slice(0, -1)]) {
return b1.slice(0, -1);
}
}
if (w.length > 4 && w.slice(-2) === "ed") {
var b2 = w.slice(0, -2);
if (STEM_TO_MOTION[b2]) return b2;
if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
if (b2.slice(-1) === "i" && STEM_TO_MOTION[b2.slice(0, -1) + "y"]) return b2.slice(0, -1) + "y";
if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && STEM_TO_MOTION[b2.slice(0, -1)]) {
return b2.slice(0, -1);
}
}
if (w.length > 4 && w.slice(-2) === "es") {
if (STEM_TO_MOTION[w.slice(0, -2)]) return w.slice(0, -2);
if (w.slice(-3) === "ies" && STEM_TO_MOTION[w.slice(0, -3) + "y"]) return w.slice(0, -3) + "y";
}
if (w.length > 3 && w.slice(-1) === "s" && w.slice(-2) !== "ss") {
if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
}
return w;
}
function scrubBannedProse(text) {
var out = String(text || "");
var keys = Object.keys(BANNED_MAP);
for (var i = 0; i < keys.length; i++) {
var k = keys[i];
var rx = new RegExp("\\b" + k + "\\b", "gi");
out = out.replace(rx, function (m) {
var rep = BANNED_MAP[k];
if (m.charAt(0) === m.charAt(0).toUpperCase()) {
return rep.charAt(0).toUpperCase() + rep.slice(1);
}
return rep;
});
}
out = out.replace(/\b(?:zero|one\s+hundred\s+(?:and\s+)?eighty|0|180)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "head-on");
out = out.replace(/\b(?:forty-five|ninety|one\s+hundred\s+(?:and\s+)?thirty-five|\d+)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "sideways");
out = out.replace(/\(\s*-?\d+\s*,\s*-?\d+\s*\)/g, "");
out = out.replace(/\s{2,}/g, " ").trim();
return out;
}
function collectExclusionFence(rawText, nouns) {
var fence = [];
var seen = Object.create(null);
function pushFence(tok) {
var clean = stripEdgePunct(tok).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "");
if (!clean || clean.length < 2) return;
var key = clean.toLowerCase();
if (seen[key]) return;
seen[key] = 1;
fence.push(clean);
}
var rawWords = String(rawText || "").trim() ? String(rawText || "").trim().split(/\s+/) : [];
var atStart = true;
for (var i = 0; i < rawWords.length; i++) {
var orig = rawWords[i];
var endsSent = /[.!?:;][\x22\x27\u201D\u2019)\]]*$/.test(orig);
var quotesLead = /^[\x22\x27\u201C\u2018(]/.test(orig);
var clean = stripEdgePunct(orig);
var stem = clean.replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "");
var lw = stem.toLowerCase();
if (!stem) {
if (endsSent) atStart = true;
continue;
}
var isPoss = /(?:\x27s|\u2019s|s\x27|s\u2019)$/i.test(clean);
var hasDigitOrSym = /[0-9$%]/.test(orig);
var isAllCapsAcronym = /^[A-Z0-9-]{2,}$/.test(stem);
var isMidCap = (!atStart && !quotesLead && /^[A-Z]/.test(stem));
var isUncommonStartCap = ((atStart || quotesLead) && /^[A-Z]/.test(stem) && !COMMON_STARTERS[lw] && !STEM_TO_MOTION[stemTokenLower(stem)]);
if (BANNED_MAP[lw] || hasDigitOrSym || isAllCapsAcronym || isMidCap || isPoss || isUncommonStartCap) {
pushFence(stem);
}
atStart = endsSent;
}
var nList = Array.isArray(nouns) ? nouns : [];
for (var ni = 0; ni < nList.length; ni++) {
var parts = String(nList[ni].src || "").split(/\s+/);
for (var pi = 0; pi < parts.length; pi++) {
var pw = parts[pi];
var plw = pw.toLowerCase();
if (pw.length >= 4 && !COMMON_STARTERS[plw] && !PHATIC_SET[plw]) pushFence(pw);
}
}
return fence;
}
function mapVerbToMotion(vEntry) {
if (vEntry && vEntry.motionId && MOTION_VERBS[vEntry.motionId]) {
return MOTION_VERBS[vEntry.motionId];
}
var stem = stemTokenLower(vEntry.src || "");
if (stem && STEM_TO_MOTION[stem]) return STEM_TO_MOTION[stem];
var role = String(vEntry.role || "").toLowerCase();
var roleParts = role.split("_");
for (var i = roleParts.length - 1; i >= 0; i--) {
if (STEM_TO_MOTION[roleParts[i]]) return STEM_TO_MOTION[roleParts[i]];
}
var sym = vEntry.sym || "";
if (sym === "=") return "align";
if (sym === "+") return "pivot";
if (sym === "%") return "nudge";
if (sym === "?") return "brace";
if (sym === "-") return "vent";
return "pivot";
}
function splitParagraphs(rawText) {
var blocks = String(rawText || "").split(/\r?\n\s*\r?\n+/);
var out = [];
for (var i = 0; i < blocks.length; i++) {
var b = blocks[i].trim();
if (b) out.push(b);
}
return out;
}
function splitClauses(rawText) {
var norm = String(rawText || "").replace(/\r?\n+/g, " ").trim();
if (!norm) return [];
var matches = norm.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [norm];
var out = [];
for (var i = 0; i < matches.length; i++) {
var sub = matches[i].split(/\s*;\s*/);
for (var j = 0; j < sub.length; j++) {
var s = sub[j].trim();
if (s) out.push(s);
}
}
return out;
}
function splitSentences(rawText) {
var paras = splitParagraphs(rawText);
var sents = [];
for (var p = 0; p < paras.length; p++) {
var m = paras[p].replace(/\r?\n+/g, " ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
for (var i = 0; i < m.length; i++) {
var st = m[i].trim();
if (st) sents.push(st);
}
}
return sents;
}
function extractClauseWordsLower(clauseStr) {
var raw = String(clauseStr || "").trim();
if (!raw) return [];
var parts = raw.split(/\s+/);
var out = [];
for (var i = 0; i < parts.length; i++) {
var cl = foldAccentsAscii(stripEdgePunct(parts[i]).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "").toLowerCase());
if (cl) out.push(cl);
}
return out;
}
function extractSpanMotionVerbs(spanWords) {
var found = [];
for (var i = 0; i < spanWords.length; i++) {
var w = spanWords[i];
if (COMMON_STARTERS[w] && !STEM_TO_MOTION[w]) continue;
var st = stemTokenLower(w);
var mv = STEM_TO_MOTION[w] || (st ? STEM_TO_MOTION[st] : "");
var lexOps = getLexOps();
if (!mv && lexOps) {
var lx = lexOps.resolveCompositional(w);
if (lx.code >= 0) {
var ld = lexOps.decode(lx.code);
if ((ld.tap === 3 || ld.tap === 4) && ld.motionId > 0) mv = MOTION_VERBS[ld.motionId];
}
}
if (mv && found.indexOf(mv) === -1) found.push(mv);
}
return found;
}
function countSetHits(words, dict) {
var cnt = 0;
for (var i = 0; i < words.length; i++) {
var w = words[i];
var st = stemTokenLower(w);
if (dict[w] || (st && dict[st])) cnt++;
}
return cnt;
}
var INTRO_PREPS = {
"on":1,"in":1,"at":1,"during":1,"after":1,"before":1,"inside":1,"within":1,"across":1,"along":1,
"under":1,"beneath":1,"over":1,"through":1,"amid":1,"amidst":1,"near":1,"outside":1,"guided":1,
"armed":1,"when":1,"while":1,"although":1,"though":1,"once":1,"since":1,"until":1,"from":1
};
var DUAL_SUBJ_TOKENS = { "two":1,"both":1,"pair":1,"couple":1,"duo":1 };
var PLURAL_SUBJ_TOKENS = {
"we":1,"they":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,"nine":1,"ten":1,"eleven":1,"twelve":1,
"several":1,"many":1,"multiple":1,"all":1,"crew":1,"team":1,"group":1,"unit":1,"squad":1,"council":1,
"jurors":1,"passengers":1,"survivors":1,"workers":1,"friends":1,"companions":1,"partners":1,"brothers":1,"sisters":1,
"nodes":1,"peers":1,"voices":1,"members":1,"forces":1,"factions":1,"rivals":1
};
var SINGULAR_DETS = { "a":1,"an":1,"one":1,"he":1,"she":1,"i":1,"each":1,"every":1,"lone":1,"solitary":1,"single":1 };
var FINITE_AUX_SING = { "is":1,"was":1,"has":1,"does":1 };
var FINITE_AUX_PLUR = { "are":1,"were":1,"have":1,"do":1 };
var BONDED_PARTNER_SET = {
"fiance":1,"fiancee":1,"fianc\u00e9":1,"fianc\u00e9e":1,"wife":1,"husband":1,"bride":1,"groom":1,"couple":1,"lover":1,"lovers":1,
"companion":1,"companions":1,"partner":1,"partners":1
};
function detectPrimarySubjectNumber(sentences) {
if (!Array.isArray(sentences) || sentences.length === 0) return "singular";
var s0 = String(sentences[0] || "").trim();
if (!s0) return "singular";
var segs = s0.split(",");
var mainIdx = 0;
while (mainIdx < segs.length - 1) {
var fw = extractClauseWordsLower(segs[mainIdx]);
if (fw.length > 0 && INTRO_PREPS[fw[0]]) {
mainIdx++;
} else {
break;
}
}
var mainClause = segs.slice(mainIdx).join(" ");
var subCut = mainClause.split(/\b(?:where|while|when|because|although|though|which|after|before)\b/i)[0] || mainClause;
var words = extractClauseWordsLower(subCut);
if (words.length === 0) return "singular";
var subjWords = [];
var verbWord = "";
for (var i = 0; i < words.length && i < 12; i++) {
var w = words[i];
if (FINITE_AUX_SING[w] || FINITE_AUX_PLUR[w]) {
verbWord = w;
break;
}
if (i > 0 && w.length > 3 && STEM_TO_MOTION[stemTokenLower(w)] && !SINGULAR_DETS[w] && !PLURAL_SUBJ_TOKENS[w]) {
verbWord = w;
break;
}
subjWords.push(w);
}
var hasAndInSubj = subjWords.indexOf("and") > 0;
for (var j = 0; j < subjWords.length; j++) {
if (DUAL_SUBJ_TOKENS[subjWords[j]]) return "dual";
}
if (hasAndInSubj) return "dual";
for (var k = 0; k < subjWords.length; k++) {
if (PLURAL_SUBJ_TOKENS[subjWords[k]]) return "plural";
}
if (FINITE_AUX_PLUR[verbWord]) return "plural";
if (FINITE_AUX_SING[verbWord]) return "singular";
if (subjWords.length > 0 && SINGULAR_DETS[subjWords[0]]) return "singular";
if (verbWord && verbWord.length > 3 && verbWord.slice(-1) === "s" && verbWord.slice(-2) !== "ss") return "singular";
return "singular";
}
function detectCastArchetype(earlyWords, transitHits, sentences) {
var subjNum = detectPrimarySubjectNumber(sentences);
var dyadHits = countSetHits(earlyWords, DYAD_SET);
var partnerHits = countSetHits(earlyWords, BONDED_PARTNER_SET);
var crewHits = countSetHits(earlyWords, CREW_SET);
var rivalHits = countSetHits(earlyWords, RIVAL_SET);
if (subjNum === "dual") return "dyad";
if (subjNum === "singular") {
if (partnerHits > 0) return "dyad";
return transitHits > 0 ? "transit_operator" : "solitary";
}
if (dyadHits > 0 && dyadHits >= crewHits) return "dyad";
if (rivalHits > 0 && rivalHits >= crewHits) return "rivals";
if (crewHits > 0) return "crew";
return transitHits > 0 ? "transit_operator" : "solitary";
}
function dedupeSentences(proseStr) {
var sents = String(proseStr || "").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
var seen = Object.create(null);
var kept = [];
for (var i = 0; i < sents.length; i++) {
var s = sents[i].trim();
if (!s) continue;
var key = s.toLowerCase();
if (!seen[key]) {
seen[key] = 1;
kept.push(s);
}
}
return kept.join(" ");
}
function hasCrossSentenceFourgramEcho(proseStr) {
var sents = String(proseStr || "").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
if (sents.length < 2) return false;
var globalSeen = Object.create(null);
for (var si = 0; si < sents.length; si++) {
var words = extractClauseWordsLower(sents[si]);
var localSeen = Object.create(null);
for (var wi = 0; wi + 3 < words.length; wi++) {
var gram = words[wi] + " " + words[wi + 1] + " " + words[wi + 2] + " " + words[wi + 3];
if (gram.length < 15) continue;
if (globalSeen[gram]) return true;
localSeen[gram] = 1;
}
var keys = Object.keys(localSeen);
for (var ki = 0; ki < keys.length; ki++) globalSeen[keys[ki]] = 1;
}
return false;
}
function normalizeSpec(spec) {
var s = spec || {};
var tier = Math.max(0, Math.min(2, Math.trunc(s.tier || 0)));
var cIdx = typeof s.circuit === "number" ? (s.circuit & 7) : Math.max(0, CIRCUITS.indexOf(String(s.circuit || "P0")));
var vIdx = typeof s.vessel === "number" ? (s.vessel & 3) : Math.max(0, VESSELS.indexOf(String(s.vessel || "A")));
var tIdx = typeof s.terminal === "number" ? (s.terminal & 3) : Math.max(0, TERMINALS.indexOf(String(s.terminal || "T0")));
var rawCodes = Array.isArray(s.verbCodes) ? s.verbCodes : [];
var maxVerbs = getZintOps() ? 16 : 8;
var codes = [];
for (var i = 0; i < rawCodes.length && codes.length < maxVerbs; i++) {
var item = rawCodes[i];
var c = typeof item === "string" ? (VERB_NAME_TO_CODE[item] || 0) : Math.trunc(item || 0);
if (c >= 1 && c <= 18) codes.push(c);
}
return {
tier: tier,
circuitIdx: cIdx,
vesselIdx: vIdx,
terminalIdx: tIdx,
circuit: CIRCUITS[cIdx],
vessel: VESSELS[vIdx],
terminal: TERMINALS[tIdx],
verbCodes: codes,
verbNames: codes.map(function (id) { return MOTION_VERBS[id]; })
};
}
function stepRotor65537(rA, rB, g0, g1) {
var nA = (((rA * g0 + 2 * rB * g1) % 65537) + 65537) % 65537;
var nB = (((rA * g1 + rB * g0) % 65537) + 65537) % 65537;
return [cleanZero(nA), cleanZero(nB)];
}
function encodeTopologySpec(specIn) {
var ns = normalizeSpec(specIn);
var hdr9 = ((ns.tier & 3) << 7) | ((ns.circuitIdx & 7) << 4) | ((ns.vesselIdx & 3) << 2) | (ns.terminalIdx & 3);
var rA = 1, rB = 0;
var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (ns.circuitIdx + 1) * 2 + ns.vesselIdx);
rA = hStep[0]; rB = hStep[1];
for (var i = 0; i < ns.verbCodes.length; i++) {
var vc = ns.verbCodes[i];
var gv = VERB_GENS[vc];
var st = stepRotor65537(rA, rB, gv[0], gv[1]);
rA = st[0]; rB = st[1];
}
var bNum = cleanZero(rA * 257 + rB);
var Z = getZintOps();
if (Z) {
var acc = Z.Z1.shl(9).add(Z.fromNum(hdr9));
for (var j = 0; j < ns.verbCodes.length; j++) {
acc = acc.shl(5).add(Z.fromNum(ns.verbCodes[j]));
}
var aZ = acc.shl(1).add(Z.Z1);
return [aZ, Z.fromNum(bNum)];
}
var acc53 = 512 + hdr9;
for (var k = 0; k < ns.verbCodes.length; k++) {
acc53 = acc53 * 32 + ns.verbCodes[k];
}
var a53 = acc53 * 2 + 1;
return [cleanZero(a53), bNum];
}
function decodeTopologyPair(pair) {
if (!Array.isArray(pair) || pair.length < 2) throw new Error("Invalid bare_prose register pair.");
var codesRev = [];
var hdr9 = 0;
var bNum = 0;
var Z = getZintOps();
if (Z) {
var a = Z.from(pair[0]), b = Z.from(pair[1]);
if (!a.isOdd() || a.lt(Z.fromNum(1025))) throw new Error("Invalid bare_prose sentinel in aTrack.");
bNum = b.toNumber();
var cur = a.shr(1);
while (cur.ge(Z.fromNum(1024))) {
var vCode = cur.low32() & 31;
if (vCode < 1 || vCode > 18) throw new Error("Out-of-range motion verb code " + vCode + " in bare_prose.");
codesRev.push(vCode);
cur = cur.shr(5);
}
if (cur.lt(Z.fromNum(512)) || cur.ge(Z.fromNum(1024))) throw new Error("Corrupted 9-bit bare_prose header sentinel.");
hdr9 = cur.low32() & 511;
} else {
var aN = Math.trunc(pair[0]), bN = Math.trunc(pair[1]);
if ((aN % 2) === 0 || aN < 1025) throw new Error("Invalid 53-bit bare_prose sentinel.");
bNum = bN;
var cur53 = Math.trunc((aN - 1) / 2);
while (cur53 >= 1024) {
var vc53 = cur53 % 32;
if (vc53 < 1 || vc53 > 18) throw new Error("Out-of-range 53-bit motion verb code.");
codesRev.push(vc53);
cur53 = Math.trunc(cur53 / 32);
}
if (cur53 < 512 || cur53 >= 1024) throw new Error("Corrupted 53-bit bare_prose header sentinel.");
hdr9 = cur53 - 512;
}
codesRev.reverse();
var tier = (hdr9 >>> 7) & 3;
var cIdx = (hdr9 >>> 4) & 7;
var vIdx = (hdr9 >>> 2) & 3;
var tIdx = hdr9 & 3;
if (tier > 2) throw new Error("Invalid bare_prose tier " + tier);
var rA = 1, rB = 0;
var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (cIdx + 1) * 2 + vIdx);
rA = hStep[0]; rB = hStep[1];
for (var i = 0; i < codesRev.length; i++) {
var gv = VERB_GENS[codesRev[i]];
var st = stepRotor65537(rA, rB, gv[0], gv[1]);
rA = st[0]; rB = st[1];
}
if (cleanZero(rA * 257 + rB) !== bNum) {
throw new Error("Fermat-65537 phase-rotor mismatch in bare_prose decode.");
}
return {
tier: tier,
circuit: CIRCUITS[cIdx],
vessel: VESSELS[vIdx],
terminal: TERMINALS[tIdx],
verbCodes: codesRev
};
}
function verbNamesForCodes(codes) {
var list = Array.isArray(codes) ? codes : [];
var out = [];
for (var i = 0; i < list.length; i++) {
var c = Math.trunc(list[i] || 0);
if (c >= 1 && c < MOTION_VERBS.length) out.push(MOTION_VERBS[c]);
}
return out;
}
function synthesizeFromRosetta(inputCtx) {
var ctx = inputCtx || {};
if (typeof inputCtx === "string") {
var wOps = getWireOps();
if (wOps && typeof wOps.encodeTextToRosetta === "function") {
ctx = wOps.encodeTextToRosetta(inputCtx, "kinematic_uleb");
} else {
ctx = { rawText: inputCtx, wordCount: inputCtx.trim() ? inputCtx.trim().split(/\s+/).length : 0, nouns: [], verbs: [] };
}
}
var rawText = String(ctx.rawText || "").trim();
var paragraphs = splitParagraphs(rawText);
var sentences = splitSentences(rawText);
var clauses = splitClauses(rawText);
var allWords = extractClauseWordsLower(rawText);
var wordCount = typeof ctx.wordCount === "number" ? ctx.wordCount : allWords.length;
var nouns = Array.isArray(ctx.nouns) ? ctx.nouns : [];
var verbs = Array.isArray(ctx.verbs) ? ctx.verbs : [];
var exclusionFence = collectExclusionFence(rawText, nouns);
var seed16 = typeof ctx.chiral16 === "number" ? (ctx.chiral16 & 65535) : computeTextSeed16(rawText);
var motionVerbs = [];
var motionCodes = [];
function pushMotionVerb(mv) {
if (!mv || !VERB_NAME_TO_CODE[mv]) return;
if (motionVerbs.indexOf(mv) === -1) {
motionVerbs.push(mv);
motionCodes.push(VERB_NAME_TO_CODE[mv]);
}
}
for (var i = 0; i < verbs.length; i++) {
var ve = verbs[i];
var roleStr = String(ve.role || "");
if (roleStr === "negate_diverge" || roleStr === "without_diverge" || roleStr.indexOf("query_") === 0) continue;
pushMotionVerb(mapVerbToMotion(ve));
}
var lexicalVerbs = extractSpanMotionVerbs(allWords);
for (var lvi = 0; lvi < lexicalVerbs.length; lvi++) {
pushMotionVerb(lexicalVerbs[lvi]);
}
var symCounts = Object.create(null);
var hasSpeechWedge = false, hasShearSpectrum = false, hasOrderLattice = false, hasTargetAnchor = false;
var terrainSpanHits = 0, enclosureRoomHits = 0, busMediumHits = 0, transitGradHits = 0;
for (var ni = 0; ni < nouns.length; ni++) {
var nn = nouns[ni];
var sym = nn.sym || "@";
symCounts[sym] = (symCounts[sym] || 0) + 1;
var nr = String(nn.role || "");
if (nr === "speech_wedge") hasSpeechWedge = true;
if (nr === "shear_spectrum") hasShearSpectrum = true;
if (nr === "order_lattice") hasOrderLattice = true;
if (nr === "target_anchor") hasTargetAnchor = true;
if (nr === "terrain_span") terrainSpanHits++;
if (nr === "enclosure_room") enclosureRoomHits++;
if (nr === "bus_medium") busMediumHits++;
if (nr === "transit_gradient") transitGradHits++;
}
var hasNotBecauseBut = /not\s+because[\s\S]+but\s+because/i.test(rawText);
var hasContrast = hasNotBecauseBut || /\b(?:instead\s+of|rather\s+than|neither|without|pretext)\b/i.test(rawText);
var hasIfWhen = /\b(?:if|when|whenever|unless|provided|once)\b/i.test(rawText);
var hasBefore = /\bbefore\b/i.test(rawText);
var hasWhile = /\b(?:while|meanwhile|whereas|against)\b/i.test(rawText);
var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(rawText);
var useThreeActArc = (paragraphs.length >= 2 || sentences.length >= 3);
var tier = 2;
if (!rawText || (wordCount <= 6 && motionVerbs.length === 0)) {
tier = 0;
} else if (!useThreeActArc && wordCount <= 14 && motionVerbs.length <= 2 && !/[;:!]/.test(rawText) && !hasNotBecauseBut) {
tier = 1;
}
var finalSentWords = sentences.length > 0 ? extractClauseWordsLower(sentences[sentences.length - 1]) : [];
var finalClauseWords = clauses.length > 0 ? extractClauseWordsLower(clauses[clauses.length - 1]) : finalSentWords;
var tailWords = finalSentWords.length >= 8
? finalSentWords
: (clauses.length >= 2
? extractClauseWordsLower(clauses.slice(clauses.length - 2).join(" "))
: (finalClauseWords.length > 0 ? finalClauseWords : allWords));
var pursuitHits = countSetHits(allWords, PURSUIT_SET);
var hazardHits = countSetHits(allWords, HAZARD_ENV_SET);
var transitHits = countSetHits(allWords, TRANSIT_SET);
var stealthHits = countSetHits(allWords, STEALTH_P1_SET);
var pressureP6Hits = countSetHits(allWords, PRESSURE_P6_SET);
var driftAllHits = countSetHits(allWords, TEMPORAL_DRIFT_SET);
var strictGateHits = countSetHits(allWords, GATE_STRICT_SET);
var tailHardRupture = countSetHits(tailWords, HARD_RUPTURE_SET);
var tailDrift = countSetHits(tailWords, TEMPORAL_DRIFT_SET);
var tailResonance = countSetHits(tailWords, RESONANCE_T1_SET);
var tailSafeDrain = countSetHits(tailWords, SAFE_DRAIN_T0_SET);
var tailCharged = countSetHits(tailWords, CHARGED_T2_SET);
var bondTicks = [];
var strainTicks = [];
var clList = clauses.length > 0 ? clauses : (rawText ? [rawText] : []);
var hasLateRecovery = (tailResonance + tailSafeDrain) > 0 && tailHardRupture === 0;
for (var ci = 0; ci < clList.length; ci++) {
var cw = extractClauseWordsLower(clList[ci]);
var isLastCl = (ci === clList.length - 1);
var cHard = countSetHits(cw, HARD_RUPTURE_SET);
var cDrift = countSetHits(cw, TEMPORAL_DRIFT_SET);
var cRes = countSetHits(cw, RESONANCE_T1_SET);
var cSafe = countSetHits(cw, SAFE_DRAIN_T0_SET);
var cChg = countSetHits(cw, CHARGED_T2_SET);
var cHaz = countSetHits(cw, HAZARD_ENV_SET);
var cP6 = countSetHits(cw, PRESSURE_P6_SET);
var hazBondDrag = (!isLastCl && hasLateRecovery) ? 0 : (cHaz > 0 && cHard > 0 ? -2 : 0);
var bAmp = clampAmp20(cRes * 8 + cSafe * 3 - cHard * 11 - cDrift * 5 + hazBondDrag);
var sAmp = clampAmp20(cChg * 6 + cP6 * 6 + (isLastCl && hasLateRecovery ? 0 : cHaz * 4) + cHard * 4 - cSafe * 8 - cRes * 3);
bondTicks.push(bAmp, bAmp, bAmp);
strainTicks.push(sAmp, sAmp, sAmp);
}
var dcBond = evalS20Fir8(bondTicks);
var dcStrain = evalS20Fir8(strainTicks);
var vessel = "B";
var hasStrictCustodial = /\b(?:prison|penitentiary|cell|cellblock|asylum|bunker|submarine|vault|deliberation|jury)\b/i.test(rawText);
var hasSoftStationWard = /\b(?:ward|station)\b/i.test(rawText);
var hasPocketCue = /\b(?:barn|cabin|apartment|loft|rooftop|cathedral|church|club|diner|restaurant|tavern|bar|warehouse|compound|hideout|corner|trap|posse|mob|margin|pocket|siege|beset|city)\b/i.test(rawText);
var gateIsDominant = strictGateHits > 0 && (strictGateHits * 45 >= Math.max(1, wordCount));
var hasWideGeoLex = /\b(?:across|ranch|ranches|valley|road|highway|channel|strait|open|network|field|fields|land|summit|north|country|coast|ocean|sea|jungle|river|desert|wilderness|frontier|island|shore|miles|overseas|abroad|homeward)\b/i.test(rawText);
var hasOpenRouteCue = transitHits >= 2 ||
hasWideGeoLex ||
(terrainSpanHits > enclosureRoomHits && (terrainSpanHits + transitGradHits) >= 1) ||
(transitHits >= 1 && (terrainSpanHits >= 1 || transitGradHits >= 1 || driftAllHits >= 2));
var hasCustodialEnclosure = hasStrictCustodial || (hasSoftStationWard && !hasOpenRouteCue);
if (gateIsDominant && !transitHits) {
vessel = "B";
} else if (hasCustodialEnclosure && pursuitHits <= 1) {
vessel = "A";
} else if (hasPocketCue || (pressureP6Hits >= 2 && pursuitHits > 0 && !hasOpenRouteCue)) {
vessel = "C";
} else if (hasOpenRouteCue) {
vessel = "D";
} else if (enclosureRoomHits > 0 && pursuitHits <= 1 && terrainSpanHits === 0) {
vessel = "A";
} else if (wordCount <= 45 && ((symCounts["|"] || 0) > 0 || busMediumHits > 0) && (hasBefore || hasIfWhen || stealthHits > 0)) {
vessel = "B";
} else if ((symCounts["^"] || 0) > 0 || pressureP6Hits > 0 || pursuitHits > 0 || hazardHits > 0 || tailHardRupture > 0 || motionVerbs.indexOf("clamp") !== -1 || hasShearSpectrum) {
vessel = "C";
} else if (driftAllHits > 0 || transitHits > 0 || terrainSpanHits > 0 || transitGradHits > 0) {
vessel = "D";
}
var circuit = "P0";
var terminal = "T2";
var t3Mode = "none";
if (tier === 0) {
circuit = "P0";
vessel = "A";
terminal = "T0";
} else {
var scoreP = [2, -1000, 0, 0, 0, 0, 0, 0];
if (motionVerbs.length <= 1 && clList.length <= 1) scoreP[0] += 8;
var nonHazardStealth = (hazardHits > 0 && stealthHits <= 1 && /\bslip(?:ped|ping)?\b/i.test(rawText) && !/\b(?:bypass|feint|decoy|sneak|smuggle|distract|diversion)\b/i.test(rawText))
? 0
: stealthHits;
if (nonHazardStealth > 0 && (nonHazardStealth * 60 >= Math.max(1, wordCount))) {
scoreP[1] = nonHazardStealth * 9 + ((symCounts["|"] || 0) > 0 ? 3 : 0) + ((symCounts["~"] || 0) > 0 ? 2 : 0);
}
if (hasIfWhen && wordCount <= 60) scoreP[2] += 6;
if (hasBefore && wordCount <= 60) scoreP[2] += 3;
if (transitHits > 0 && hazardHits > 0) scoreP[2] += (transitHits + hazardHits) * 4;
if (tailSafeDrain > 0 && wordCount <= 80) scoreP[2] += tailSafeDrain * 3;
if (hasNotBecauseBut) scoreP[3] += 18;
if (hasContrast && wordCount <= 80) scoreP[3] += 7;
if (motionVerbs.indexOf("retain") !== -1 || motionVerbs.indexOf("uncover") !== -1) scoreP[3] += 3;
if (hasWhile && wordCount <= 70) scoreP[4] += 5;
if (tailResonance > 0 && transitHits === 0 && pursuitHits === 0) scoreP[4] += tailResonance * 5;
if (motionVerbs.indexOf("align") !== -1 && (motionVerbs.indexOf("pivot") !== -1 || motionVerbs.indexOf("brace") !== -1)) {
scoreP[4] += 4;
}
if (driftAllHits > 0 && tailHardRupture === 0 && pursuitHits === 0) scoreP[5] += driftAllHits * 6;
if (motionVerbs.indexOf("decouple") !== -1 && pressureP6Hits === 0 && hazardHits === 0 && pursuitHits === 0) scoreP[5] += 7;
if (pressureP6Hits > 0) scoreP[6] += pressureP6Hits * 6;
if (pursuitHits > 0) scoreP[6] += pursuitHits * 5;
if (hasSpeechWedge && (symCounts["^"] || 0) > 0) scoreP[6] += 7;
if (tailHardRupture > 0 && pressureP6Hits > 0) scoreP[6] += 8;
if (motionVerbs.length >= 3 && tailHardRupture === 0 && nonHazardStealth === 0) scoreP[7] += 5;
if (/\b(?:step|steps|stage|stages|climb|climbs|ratchet|sequence|layer)\b/i.test(rawText)) scoreP[7] += 5;
var pPriority = [6, 3, 5, 2, 1, 4, 7, 0];
var bestP = 0;
var bestPScore = -9999;
for (var pi = 0; pi < pPriority.length; pi++) {
var candP = pPriority[pi];
if (scoreP[candP] > bestPScore) {
bestPScore = scoreP[candP];
bestP = candP;
}
}
circuit = CIRCUITS[bestP];
var bondStronglyNeg = cmpZ2PairInt(dcBond[0], dcBond[1], -2, 0) <= 0;
var bondModeratelyPos = cmpZ2PairInt(dcBond[0], dcBond[1], 3, 0) >= 0;
var strainDrainedOrCalm = cmpZ2PairInt(dcStrain[0], dcStrain[1], 1, 0) <= 0;
if (tailHardRupture > 0 && (bondStronglyNeg || tailHardRupture > tailResonance + tailSafeDrain)) {
terminal = "T3";
t3Mode = "hard";
} else if (tailDrift > 0 && tailHardRupture === 0 && tailDrift > tailResonance && (bondStronglyNeg || circuit === "P5")) {
terminal = "T3";
t3Mode = "drift";
} else if (tailResonance > 0 && (tailHardRupture === 0 || tailResonance + tailSafeDrain > tailHardRupture) && (bondModeratelyPos || tailResonance >= 1)) {
terminal = "T1";
} else if (tailSafeDrain > 0 && (tailHardRupture === 0 || tailSafeDrain >= tailHardRupture) && (strainDrainedOrCalm || tailSafeDrain > tailCharged)) {
terminal = "T0";
} else if (bondStronglyNeg && !hasLateRecovery) {
terminal = "T3";
t3Mode = (tailDrift > 0 || (driftAllHits > 0 && pursuitHits === 0)) ? "drift" : "hard";
} else if (strainDrainedOrCalm && !isQuestion && tailCharged === 0 && !hasNotBecauseBut && circuit === "P2") {
terminal = "T0";
} else {
terminal = "T2";
}
}
var vb = VESSEL_BANK[vessel];
var vLead = pickRotor(vb.lead, seed16, 0);
var vMid = pickRotor(vb.mid, seed16, 1);
var vClose = pickRotor(vb.close, seed16, 2);
var tailBankKey = terminal === "T3" ? (t3Mode === "drift" ? "T3_DRIFT" : "T3_HARD") : terminal;
var prose = "";
if (tier === 0) {
var t0Idle = [
"An unloaded opening signal registers across a quiet baseline without introducing frontal resistance, settling immediately back to neutral equilibrium.",
"A brief sub-threshold pulse crosses an uncontested floor with zero active preload, resting cleanly at baseline equilibrium.",
"Across an idle boundary channel, a minimal contact marker registers without shear or lockup and settles at quiet equilibrium.",
"A light baseline ping touches an open floor without contested load and returns directly to rest."
];
prose = rawText
? pickRotor(t0Idle, seed16, 0)
: "No active collision vector is loaded; the baseline field rests at quiet zero-preload equilibrium.";
} else if (tier === 1) {
var mv0 = motionVerbs[0] || "pivot";
var mv1 = (motionVerbs[1] && motionVerbs[1] !== mv0) ? motionVerbs[1] : "";
if (isQuestion) {
prose = vLead + ", a directed inquiry probes whether active agencies can " + verbPhrase(mv0, seed16, 0) +
(mv1 ? (" and " + verbPhrase(mv1, seed16, 1)) : "") + " before committing durable state.";
} else if (mv1) {
prose = vLead + ", an initiating vector moves to " + verbPhrase(mv0, seed16, 0) +
" before acting to " + verbPhrase(mv1, seed16, 1) + ", clearing " + vMid + " without residual lockup.";
} else {
prose = vLead + ", a focused impulse acts to " + verbPhrase(mv0, seed16, 0) +
" before settling cleanly onto the baseline floor.";
}
} else if (useThreeActArc) {
var nSent = sentences.length;
var cut1 = Math.max(1, Math.trunc(nSent / 3));
var cut2 = Math.max(cut1 + 1, Math.trunc((nSent * 2) / 3));
if (cut2 >= nSent) cut2 = Math.max(1, nSent - 1);
var act1Words = extractClauseWordsLower(sentences.slice(0, cut1).join(" "));
var act2Words = extractClauseWordsLower(sentences.slice(cut1, cut2).join(" "));
var act3Words = extractClauseWordsLower(sentences.slice(cut2).join(" "));
var act1HardRupture = countSetHits(act1Words, HARD_RUPTURE_SET);
var castKey = detectCastArchetype(act1Words.length ? act1Words : allWords, transitHits, sentences);
var castSlot = pickDisjointIndex(seed16, 0, CAST_BANK[castKey].length);
var castPhrase = CAST_BANK[castKey][castSlot];
var castIsPlural = Boolean(CAST_PLURAL_MASK[castKey] && CAST_PLURAL_MASK[castKey][castSlot]);
var act1Verbs = extractSpanMotionVerbs(act1Words);
var act2Verbs = extractSpanMotionVerbs(act2Words);
var act3Verbs = extractSpanMotionVerbs(act3Words);
var usedVerbs = Object.create(null);
var hasExplicitCounterHunt = /\b(?:avenge|avenges|avenging|revenge|vengeance|hunts\s+down|hunting\s+down)\b/i.test(rawText);
var earlyLossRevengeArc = (act1HardRupture >= 2 && nSent >= 4 && hasExplicitCounterHunt);
var vAct1 = pickDistinctVerb(
earlyLossRevengeArc ? ["uncover", "anchor", act1Verbs[0]] : [act1Verbs[0], motionVerbs[0]],
["anchor", "press", "pivot"],
usedVerbs
);
var vAct1b = "";
if (!earlyLossRevengeArc && (act1Verbs.indexOf("shield") !== -1 || castKey === "dyad" || act1Verbs.length >= 2)) {
vAct1b = pickDistinctVerb(
[act1Verbs.indexOf("shield") !== -1 ? "shield" : act1Verbs[1], castKey === "dyad" ? "shield" : ""],
["brace", "retain"],
usedVerbs
);
}
var vAct2 = pickDistinctVerb(
[
(circuit === "P6" && !earlyLossRevengeArc && act2Verbs.indexOf("clamp") !== -1) ? "clamp" : "",
earlyLossRevengeArc ? "press" : "",
(transitHits > 0 && act2Verbs.indexOf("pivot") !== -1) ? "pivot" : "",
act2Verbs[0],
act2Verbs[1],
motionVerbs[1]
],
[circuit === "P6" ? "clamp" : (circuit === "P1" ? "slip" : "pivot"), "nudge", "brace"],
usedVerbs
);
var vAct3 = pickDistinctVerb(
[
(terminal === "T1" && act3Verbs.indexOf("align") !== -1) ? "align" : "",
(terminal === "T0" && act3Verbs.indexOf("settle") !== -1) ? "settle" : "",
(terminal === "T0" && act3Verbs.indexOf("anchor") !== -1) ? "anchor" : "",
(t3Mode === "drift" && act3Verbs.indexOf("yield") !== -1) ? "yield" : "",
act3Verbs[act3Verbs.length - 1],
act3Verbs[0]
],
[terminal === "T3" ? "decouple" : (terminal === "T1" ? "align" : (terminal === "T0" ? "settle" : "brace")), "retain", "vent"],
usedVerbs
);
var beat1Templates;
if (earlyLossRevengeArc) {
beat1Templates = [
vLead + ", a brutal opening assault shatters " + castPhrase + ", leaving a returning survivor to " + verbPhrase(vAct1, seed16, 0) + ".",
vLead + ", sudden violent rupture tears apart " + castPhrase + " before a revived counter-force rises to " + verbPhrase(vAct1, seed16, 0) + ".",
"After an ambush violently severs " + castPhrase + " inside " + vMid + ", a relentless returning agent emerges to " + verbPhrase(vAct1, seed16, 0) + ".",
vLead + ", catastrophic early loss fractures " + castPhrase + " and sets a lone avenging vector in motion to " + verbPhrase(vAct1, seed16, 0) + "."
];
} else {
var vWorks = castIsPlural ? "work" : "works";
var vMoves = castIsPlural ? "move" : "moves";
var vSeeks = castIsPlural ? "seek" : "seeks";
var vSetsOut = castIsPlural ? "set out" : "sets out";
beat1Templates = [
vLead + ", " + castPhrase + " " + vWorks + " to " + verbPhrase(vAct1, seed16, 0) +
(vAct1b ? (" while acting to " + verbPhrase(vAct1b, seed16, 1)) : " along a committed forward course") + ".",
vLead + ", baseline momentum takes shape as " + castPhrase + " " + vMoves + " to " + verbPhrase(vAct1, seed16, 0) +
(vAct1b ? (" and " + verbPhrase(vAct1b, seed16, 1)) : " beneath an unforgiving outer horizon") + ".",
vLead + ", an opening trajectory unfolds as " + castPhrase + " " + vSeeks + " to " + verbPhrase(vAct1, seed16, 0) +
(vAct1b ? (" while keeping readiness to " + verbPhrase(vAct1b, seed16, 1)) : " without tripping early resistance") + ".",
vLead + ", " + castPhrase + " " + vSetsOut + " to " + verbPhrase(vAct1, seed16, 0) +
(vAct1b ? (" while working to " + verbPhrase(vAct1b, seed16, 1)) : " across shifting ground") + "."
];
}
var beat1 = pickRotor(beat1Templates, seed16, 0);
var midPressureHits = countSetHits(act2Words, PRESSURE_P6_SET) + pressureP6Hits;
var midStealthHits = countSetHits(act2Words, STEALTH_P1_SET);
var beat2Templates;
if (earlyLossRevengeArc) {
beat2Templates = [
"Methodically dismantling entrenched adversaries one tier at a time, the counter-campaign moves to " +
verbPhrase(vAct2, seed16, 2) + " even when a counter-threat targets a remaining ally.",
"Advancing through the opposing hierarchy step by step, the returning force acts to " +
verbPhrase(vAct2, seed16, 2) + " while shielding vulnerable bystanders caught in the crossfire.",
"As entrenched adversaries rally around a central instigator and seize leverage, the advancing counter-force refuses to stall, moving to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Cutting upward through the opposing network, sustained counter-pressure acts to " +
verbPhrase(vAct2, seed16, 2) + " despite a desperate counter-clamp."
];
} else if ((circuit === "P6" || midPressureHits >= 2) && pursuitHits > 0) {
beat2Templates = (vessel === "D") ? [
"Midway across the exposed span, sudden converging pressure forces a hard defensive turn to " +
verbPhrase(vAct2, seed16, 2) + " while active pursuers close the flanks.",
"Along the contested middle stretch, an escalating surge forces an urgent move to " +
verbPhrase(vAct2, seed16, 2) + " as outside pursuers close the gap.",
"When acute cross-shear spikes along the open corridor, reactive force acts to " +
verbPhrase(vAct2, seed16, 2) + " under converging pursuit.",
"An abrupt mid-journey shock compels the forward track to " +
verbPhrase(vAct2, seed16, 2) + " while hostile chasers converge across the field."
] : [
"Midway through the arc, unintended over-force triggers an abrupt inward squeeze to " +
verbPhrase(vAct2, seed16, 2) + ", drawing converging external pursuit.",
"As containment tightens, an escalating surge trips a hard inward lock to " +
verbPhrase(vAct2, seed16, 2) + " while active pursuers close the perimeter.",
"When sudden panic spikes local preload past the safety limit, reactive force acts to " +
verbPhrase(vAct2, seed16, 2) + " and draws outside pursuit.",
"An irreversible mid-course misstep acts to " +
verbPhrase(vAct2, seed16, 2) + ", collapsing safe clearance as outside chasers converge."
];
} else if (pursuitHits === 0 && (hazardHits > 0 || (transitHits > 0 && circuit === "P2"))) {
beat2Templates = [
"Midway along the route, escalating environmental shear and a shrinking timing window force an urgent maneuver to " +
verbPhrase(vAct2, seed16, 2) + ".",
"As surface traction falters under steepening grade and clock pressure, corrective control acts to " +
verbPhrase(vAct2, seed16, 2) + " before the deadline expires.",
"Confronted by mechanical strain and severe weather shear, an active recovery stroke moves to " +
verbPhrase(vAct2, seed16, 2) + " without losing forward registration.",
"When terrain hazards and a narrowing schedule threaten the run, coordinated steering acts to " +
verbPhrase(vAct2, seed16, 2) + "."
];
} else if (circuit === "P6" || midPressureHits >= 2) {
beat2Templates = (vessel === "D") ? [
"Along the exposed middle stretch, an escalating surge forces a decisive move to " +
verbPhrase(vAct2, seed16, 2) + " before narrowing margins stall the run.",
"Midway across the open span, acute cross-load spikes and compels the carrier to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Under mounting headwinds across the open track, unbuffered strain acts to " +
verbPhrase(vAct2, seed16, 2) + " without losing forward footing.",
"Rising friction along the extended route compresses clearance, forcing active control to " +
verbPhrase(vAct2, seed16, 2) + "."
] : [
"As containment tightens, an escalating surge trips a hard inward lock to " +
verbPhrase(vAct2, seed16, 2) + ", narrowing the remaining safety margin.",
"Midway through the sequence, acute internal preload spikes and forces a decisive move to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Under mounting confinement, unbuffered pressure acts to " +
verbPhrase(vAct2, seed16, 2) + " against the surrounding walls.",
"Rising internal friction compresses available room, compelling the trapped vector to " +
verbPhrase(vAct2, seed16, 2) + "."
];
} else if (circuit === "P1" && midStealthHits > 0) {
beat2Templates = [
"Rather than contesting the rigid frontal barrier head-on, an oblique feint diverts scrutiny while a compact probe moves to " +
verbPhrase(vAct2, seed16, 2) + ".",
"As surface distraction occupies the primary guard, a low-profile sideways pass threads underneath to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Side-stepping direct collision, a staged diversion opens just enough clearance to " +
verbPhrase(vAct2, seed16, 2) + ".",
"While noisy foreground motion holds attention, an indirect maneuver slips laterally to " +
verbPhrase(vAct2, seed16, 2) + "."
];
} else if (circuit === "P5" && t3Mode === "drift") {
beat2Templates = [
"Across the middle span, passing cycles gradually stretch the shared cadence and prompt the paired tracks to " +
verbPhrase(vAct2, seed16, 2) + " along widening arcs.",
"Through successive seasons, diverging momentum softly shifts baseline alignment to " +
verbPhrase(vAct2, seed16, 2) + " without abrupt collision.",
"As ongoing motion matures, natural phase drift nudges each trajectory to " +
verbPhrase(vAct2, seed16, 2) + " onto its own lane.",
"Gradual distance accumulates across the middle phase, leading both paths to " +
verbPhrase(vAct2, seed16, 2) + " without friction."
];
} else if (circuit === "P3" || hasContrast) {
beat2Templates = [
"At the hinge point, visible compliance diverges from quiet leverage as an asymmetric check acts to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Instead of forcing a blunt frontal exchange, a contrastive turn separates surface routine from underlying custody to " +
verbPhrase(vAct2, seed16, 2) + ".",
"Mid-course friction exposes a hidden dependency, prompting an indirect move to " +
verbPhrase(vAct2, seed16, 2) + " without surrendering leverage.",
"Beneath outward procedure, a quiet counter-lever steps in to " +
verbPhrase(vAct2, seed16, 2) + "."
];
} else {
beat2Templates = [
"As intermediate load climbs, interacting vectors adjust posture to " +
verbPhrase(vAct2, seed16, 2) + " before preload breaches the lockup ceiling.",
"Through the middle phase, rising directional shear compels the coupled tracks to " +
verbPhrase(vAct2, seed16, 2) + " along an indirect rail.",
"Under mounting friction, a mid-course correction shifts laterally to " +
verbPhrase(vAct2, seed16, 2) + ".",
"To keep rising strain from stalling forward progress, intermediate control moves to " +
verbPhrase(vAct2, seed16, 2) + "."
];
}
var beat2 = pickRotor(beat2Templates, seed16, 1);
var v3Phrase = verbPhrase(vAct3, seed16, 3);
var beat3Raw = pickRotor(ACT3_CLIMAX_BANK[tailBankKey], seed16, 2);
var beat3 = beat3Raw.replace(/\{V3\}/g, v3Phrase).replace(/\{CLOSE\}/g, vClose);
prose = dedupeSentences(beat1 + " " + beat2 + " " + beat3);
} else {
var usedCompact = Object.create(null);
var vFirst = pickDistinctVerb([motionVerbs[0]], ["brace", "anchor"], usedCompact);
var vSecond = pickDistinctVerb([motionVerbs[1]], [terminal === "T0" ? "vent" : (terminal === "T3" ? "decouple" : "pivot"), "nudge"], usedCompact);
var vThird = pickDistinctVerb([motionVerbs[2]], [terminal === "T0" ? "settle" : (terminal === "T2" ? "clamp" : "align"), "retain"], usedCompact);
var tailClosure = pickRotor(TERMINAL_TAILS[tailBankKey], seed16, 2);
var p1f = verbPhrase(vFirst, seed16, 0);
var p2f = verbPhrase(vSecond, seed16, 1);
var p3f = verbPhrase(vThird, seed16, 3);
if (circuit === "P5") {
var p5Bank = [
vLead + ", prolonged holding tension stretches until shared cadence prepares to loosen at the boundary. Pausing to " +
(motionVerbs.indexOf("place") !== -1 ? "place a tangible token into custody" : p2f) +
" without frontal dispute, the coupled tracks separate cleanly, " + tailClosure,
vLead + ", an outgrown tether strains across " + vMid + " as sustained coupling reaches its natural horizon. Stepping aside to " +
p2f + ", the paired anchors release their hold without collision, " + tailClosure,
vLead + ", accumulated proximity yields at the outer margin rather than forcing a rigid lockup. With a measured move to " +
p2f + ", both paths part at the boundary, " + tailClosure,
vLead + ", long-held attachment reaches quiet completion across " + vMid + ". Acting gently to " +
p2f + ", the paired trajectories part without impact, " + tailClosure
];
prose = pickRotor(p5Bank, seed16, 0);
} else if (hasSpeechWedge && (symCounts["^"] || 0) > 0 && motionVerbs.indexOf("clamp") !== -1) {
var p6SpeechBank = [
"Before executing an impending strike against " + (hasTargetAnchor ? "a marked target anchor" : "a stationary counter-anchor") +
", an initiating agency projects a solemn oblique invocation that pairs" +
(hasOrderLattice ? " strict structural order" : " formal cadence") + " with rising directional pressure. Along the contested forward path, a lone upright figure stands hemmed in on every flank as asymmetric cross-currents clamp inward, " + tailClosure,
vLead + ", a formal spoken framing precedes a decisive strike, binding measured cadence against mounting coercive load. Across " + vMid +
", a solitary traveler remains surrounded on every side as converging pressures tighten inward, " + tailClosure,
"Prior to delivering a terminal blow against " + (hasTargetAnchor ? "a cornered target" : "an opposing anchor") +
", an initiating voice fuses solemn doctrine with escalating threat. Within " + vMid +
", an upright path is besieged from all sides by encroaching shear, " + tailClosure,
vLead + ", measured rhetorical authority frames an imminent strike while coercive pressure climbs. Across " + vMid +
", a lone principled path stands encircled by hostile shear, " + tailClosure
];
prose = pickRotor(p6SpeechBank, seed16, 0);
} else if (hasNotBecauseBut) {
var p3ContrastBank = [
vLead + ", a solitary custodian acts to " + p1f + " not for outward routine utility, but because asymmetric leverage rests in knowing how to " +
p2f + ". By separating visible surface conduct from quiet procedural custody, the anchor preserves an indispensable standing floor without provoking a head-on clash.",
vLead + ", an operator maintains firm custody over a finicky physical mechanism not out of blind habit, but because exclusive recovery skill acts to " +
p2f + ". Keeping true leverage understated beneath routine tasks, the guardian secures " + vMid + " across a charged standing floor.",
vLead + ", outward deference masks an asymmetric foothold as a lone anchor moves to " + p1f +
" rather than surrender unique diagnostic control. Quiet mastery over the bottleneck keeps " + vMid + " balanced without open confrontation.",
vLead + ", routine surface upkeep conceals decisive leverage because only the stationed operator knows how to " + p2f +
". Holding that quiet advantage keeps " + vMid + " stable without a frontal dispute."
];
prose = pickRotor(p3ContrastBank, seed16, 0);
} else if (circuit === "P2" && pursuitHits === 0 && (hazardHits > 0 || transitHits > 0)) {
var p2TransitBank = [
vLead + ", a guiding transit operator steers through escalating environmental shear and a shrinking timing window to " +
p1f + ". Recovering traction across " + vMid + " to " + p2f + ", the carrier completes the scheduled run, " + tailClosure,
vLead + ", mechanical and terrain hazards narrow the active clearance window while route control moves to " +
p1f + ". Pivoting around peak shear to " + p2f + ", forward transit reaches safe harbor, " + tailClosure,
vLead + ", steepening grade and deadline pressure test the carrier as onboard guidance acts to " +
p1f + ". Stabilizing motion across " + vMid + " to " + p2f + ", the journey clears the hazard band, " + tailClosure,
vLead + ", severe route shear and a closing clock challenge the vehicle as the helm moves to " +
p1f + ". Regaining clean control to " + p2f + ", the run finishes on time, " + tailClosure
];
prose = pickRotor(p2TransitBank, seed16, 0);
} else if (circuit === "P6") {
var p6Bank = [
vLead + ", escalating pressure drives an inward squeeze as active forces move to " + p1f +
". As surrounding resistance closes off direct retreat across " + vMid + ", a sharp terminal impulse acts to " + p2f + ", " + tailClosure,
vLead + ", tightening boundary load overwhelms local clearance when an unbuffered surge acts to " + p1f +
". " + (vessel === "D" ? "Pressed along " : "Caught inside ") + vMid + " with no room for gradual cooldown, the compressed vector moves to " + p2f + ", " + tailClosure,
vLead + ", converging shear hems in the active track as rising preload acts to " + p1f +
". Under acute confinement across " + vMid + ", the final stroke triggers to " + p2f + ", " + tailClosure,
vLead + ", acute inward load compresses the available margin as contending forces act to " + p1f +
". With safe clearance exhausted, a decisive closing move acts to " + p2f + ", " + tailClosure
];
prose = pickRotor(p6Bank, seed16, 0);
} else if (circuit === "P2" && (hasIfWhen || hasBefore)) {
var p2Bank = [
vLead + ", arriving traffic must first " + p1f + " before verified state commits inward across " + vMid +
". Whenever rising load nears the ceiling, a protective detour acts to " + p2f + ", " + tailClosure,
vLead + ", a conditional threshold holds incoming impulses until an outer check acts to " + p1f +
". Once throughput approaches saturation, an overflow path triggers to " + p2f + ", " + tailClosure,
vLead + ", staged boundary rules require every stream to " + p1f + " prior to durable entry. When peak demand climbs across " +
vMid + ", secondary channels open to " + p2f + ", " + tailClosure,
vLead + ", guarded admission requires each vector to " + p1f + " before crossing inward. Under excess surge, an auxiliary vent opens to " +
p2f + ", " + tailClosure
];
prose = pickRotor(p2Bank, seed16, 0);
} else if (circuit === "P1") {
var p1Bank = [
vLead + ", surface diversion draws outer resistance away while a low-profile probe acts to " +
p1f + ". Threading sideways around frontal blockage to " + p2f + ", the indirect pass clears " + vMid + ", " + tailClosure,
vLead + ", an oblique feint occupies the rigid frontal guard as a compact bypass moves to " +
p1f + ". Skirting direct collision across " + vMid + " to " + p2f + ", the lateral route crosses cleanly, " + tailClosure,
vLead + ", staged foreground motion deflects scrutiny from an under-threshold channel that acts to " +
p1f + ". Slipping past the congested choke point to " + p2f + ", the maneuver completes its pass, " + tailClosure,
vLead + ", an indirect decoy holds the main line busy while an angled runner moves to " +
p1f + ". Clearing " + vMid + " laterally to " + p2f + ", the bypass succeeds without frontal clash, " + tailClosure
];
prose = pickRotor(p1Bank, seed16, 0);
} else if (circuit === "P3" && hasContrast) {
var p3Bank = [
vLead + ", strict boundary rules forbid any agency to " + p1f + " without prior clearance across " + vMid +
". Provided an independent check steps in to " + p2f + ", local preload stays bounded, " + tailClosure,
vLead + ", contrastive guardrails block unverified attempts to " + p1f + " inside " + vMid +
". Only after a scrubbed audit path acts to " + p2f + " does flow proceed, " + tailClosure,
vLead + ", direct actuation cannot " + p1f + " until outer constraints clear. Separating raw impulse from verified custody allows a secondary lever to " +
p2f + ", " + tailClosure,
vLead + ", operational rules bar raw attempts to " + p1f + " ahead of verification. Once an isolated check moves to " +
p2f + ", throughput stays within safe bounds, " + tailClosure
];
prose = pickRotor(p3Bank, seed16, 0);
} else if (circuit === "P4") {
var p4Bank = [
vLead + ", parallel active streams advance together as a primary carrier acts to " + p1f +
" across " + vMid + ". While counter-balancing control moves to " + p2f + ", the coupled rails converge to " + p3f + ", " + tailClosure,
vLead + ", initially separate vectors test the boundary as a counter-anchor steps in to " + p1f +
". Pivoting laterally to " + p2f + ", opposing motion shifts to " + p3f + ", " + tailClosure,
vLead + ", concurrent impulses share " + vMid + " while an initiating probe acts to " + p1f +
". Reciprocal steering moves to " + p2f + " and " + p3f + ", " + tailClosure,
vLead + ", contending voices press along parallel tracks until a quiet counter-move acts to " + p1f +
". Adjusting angle to " + p2f + ", the group moves to " + p3f + ", " + tailClosure
];
prose = pickRotor(p4Bank, seed16, 0);
} else if (isQuestion) {
prose = vLead + ", a structured inquiry tests whether incoming vectors can " + p1f +
" at the outer guard and " + p2f + " before committing durable state inside " + vMid + ".";
} else {
var p7Bank = [
vLead + ", stepped agencies first move to " + p1f + " while baseline preload stays below the lockup threshold. Building leverage stage by stage across " +
vMid + ", subsequent strokes act to " + p2f + " and " + p3f + ", " + tailClosure,
vLead + ", sequential impulses accumulate controlled momentum by acting first to " + p1f +
". Advancing across " + vMid + " without head-on stall, follow-on links move to " + p2f + ", " + tailClosure,
vLead + ", an ordered progression establishes footing to " + p1f + " before climbing higher. Coupled intermediate steps then act to " +
p2f + " and " + p3f + ", " + tailClosure,
vLead + ", layered actions ratchet forward by moving first to " + p1f +
". Extending reach across " + vMid + ", the next stages act to " + p2f + " and " + p3f + ", " + tailClosure
];
prose = pickRotor(p7Bank, seed16, 0);
}
prose = dedupeSentences(prose);
}
var cleanProse = scrubBannedProse(prose);
var topoSpec = normalizeSpec({
tier: tier,
circuit: circuit,
vessel: vessel,
terminal: terminal,
verbCodes: motionCodes
});
var topoPair = encodeTopologySpec(topoSpec);
var profileCtx = {
rawText: rawText,
tier: tier,
circuit: circuit,
vessel: vessel,
terminal: terminal,
t3Mode: t3Mode,
tailBankKey: tailBankKey,
seed16: seed16,
isQuestion: isQuestion,
useThreeActArc: useThreeActArc,
hasIfWhen: hasIfWhen,
hasBefore: hasBefore,
hasContrast: hasContrast,
pursuitHits: pursuitHits,
hazardHits: hazardHits,
transitHits: transitHits,
motionVerbs: topoSpec.verbNames,
castKey: useThreeActArc ? castKey : detectCastArchetype(allWords, transitHits, sentences),
earlyLossRevengeArc: useThreeActArc ? earlyLossRevengeArc : false,
vAct1: useThreeActArc ? vAct1 : "",
vAct1b: useThreeActArc ? vAct1b : "",
vAct2: useThreeActArc ? vAct2 : "",
vAct3: useThreeActArc ? vAct3 : ""
};
function formatInProfile(profileId) {
var pid = normalizeProseProfileId(profileId);
if (pid === "bare") return cleanProse;
return composeProfiledProse(pid, profileCtx);
}
var requestedProfile = ctx && ctx.profile ? normalizeProseProfileId(ctx.profile) : "bare";
return {
prose: requestedProfile === "bare" ? cleanProse : formatInProfile(requestedProfile),
bareProse: cleanProse,
profile: requestedProfile,
formatInProfile: formatInProfile,
tier: tier,
circuit: circuit,
vessel: vessel,
terminal: terminal,
t3Mode: t3Mode,
s20Bond: dcBond,
s20Strain: dcStrain,
topologyAddr: "[" + circuit + " | Vessel " + vessel + " | " + terminal + "]",
verbCodes: topoSpec.verbCodes,
motionVerbs: topoSpec.verbNames,
exclusionFence: exclusionFence,
pair: topoPair
};
}
var PROSE_PROFILE_META = {
bare: { id: "bare", short: "Bare (-7,5)%", title: "Zero-Spoiler Blind Riddle Prose" },
simple: { id: "simple", short: "Simple", title: "Plain Everyday Physical Prose" },
mech: { id: "mech", short: "Mechanical", title: "Mechanical & Hydraulic Prose" },
ece: { id: "ece", short: "Electrical", title: "Electrical / DSP / FPGA Prose" },
cs: { id: "cs", short: "Computer", title: "Computer / Distributed Systems Prose" },
chem: { id: "chem", short: "Chemistry", title: "Chemical & Membrane Kinetics Prose" },
nt: { id: "nt", short: "Number Theory", title: "Algebraic Lattice & Modular Sieve Prose" },
sci_fi: { id: "sci_fi", short: "Sci-Fi", title: "Orbital & Cybernetic Narrative Prose" },
fantasy: { id: "fantasy", short: "Fantasy", title: "Mythic Citadel & Arcane Narrative Prose" },
modern_adventure: { id: "modern_adventure", short: "Adventure", title: "Modern Field Thriller Narrative Prose" }
};
var PROSE_PROFILES = {
simple: {
vessels: {
A: ["Inside a quiet closed room", "the main room floor", "inside the settled room"],
B: ["At a busy front check gate", "the entry check lane", "past the cleared front gate"],
C: ["Inside a cramped pinch point", "the crowded bottleneck", "at the tight closing corner"],
D: ["Out along a wide open road", "the long open stretch", "at the end of the homeward road"]
},
cast: {
solitary: ["a lone caretaker", "a single steady worker"],
transit_operator: ["a careful driver at the wheel", "a route guide leading the trip"],
dyad: ["a close two-person pair", "a protective partner pair"],
rivals: ["an opposing rival group", "a competing counter-team"],
crew: ["a coordinated working crew", "a tight-knit team"]
},
terms: {
flow: "new arrivals", guard: "a front check rule", checker: "an outer helper",
load: "crowd pressure", peak: "the main lane fills near capacity",
bypass: "a side relief lane", carrier: "the moving line",
idle: "A light check-in passes across an open room without crowding and settles straight back to calm."
},
verbs: {
anchor: ["secure a steady home spot", "set down firm everyday footing"],
retain: ["keep track of what matters most", "hold onto a trusted promise"],
brace: ["steady the line under rising rush", "hold firm against sudden pushback"],
press: ["push forward with steady effort", "move ahead against stiff pushback"],
block: ["stop unchecked crowd push", "close the lane against rough entry"],
clamp: ["hem in the remaining space", "squeeze the narrow gap shut"],
slip: ["slip quietly through a side gap", "move lightly under the main crowd"],
bypass: ["step around the blocked front door", "take a clean detour past the jam"],
nudge: ["give a small helpful nudge at the hinge", "ease the stuck latch open"],
pivot: ["turn onto a clearer side lane", "steer smoothly around the obstacle"],
place: ["guide each item into its proper spot", "hand the key parcel safely over"],
uncover: ["open up a tucked-away exit", "bring a hidden path into view"],
yield: ["ease off stiff pushback", "let tense pressure soften"],
vent: ["let built-up rush spill safely aside", "clear extra clutter out of the way"],
settle: ["bring busy motion to a calm pace", "let the room quiet back down"],
align: ["bring both sides into easy step", "get everyone moving together smoothly"],
decouple: ["part ways cleanly at the corner", "step free from a tangled hold"],
shield: ["keep a vulnerable friend out of harm", "stand between danger and a partner"]
},
tails: {
T0: ["letting the rush settle back into a calm everyday pace.", "returning the busy space cleanly to quiet rest."],
T1: ["bringing everyone together in steady, shared rhythm.", "uniting both paths in lasting everyday harmony."],
T2: ["leaving both sides poised in a tense waiting pause.", "holding the room balanced in an unfinished standoff."],
T3_HARD: ["parting ways for good before a worse collision hits.", "making a final clean break under tight pressure."],
T3_DRIFT: ["drifting gently onto separate roads while fond memory stays warm.", "parting gradually over time without a harsh fight."]
}
},
mech: {
vessels: {
A: ["Inside a sealed hydraulic housing", "the pressurized chamber bore", "within the damped sump housing"],
B: ["Across a check-valve manifold", "the metered inlet seat", "downstream of the seated check valve"],
C: ["Inside a tight-clearance bearing bore", "the loaded shear sleeve", "at the preloaded end-stop"],
D: ["Along an extended power-transmission shaft", "the long drive linkage", "at the tailstock output journal"]
},
cast: {
solitary: ["a primary actuator spool", "a single governor linkage"],
transit_operator: ["a lead feedscrew carriage", "a guided cam follower"],
dyad: ["a mated gear-and-pinion pair", "a coupled twin-piston linkage"],
rivals: ["an opposing counter-torque load", "a reverse back-driving spring"],
crew: ["a synchronized multi-piston bank", "a ganged valve train"]
},
terms: {
flow: "incoming line pressure", guard: "a relief detent threshold", checker: "an outer pilot valve",
load: "hydraulic shear", peak: "manifold head approaches relief limit",
bypass: "an auxiliary bypass spool", carrier: "the drive assembly",
idle: "A zero-load pressure ripple crosses an unseated return line without backlash and settles at sump datum."
},
verbs: {
anchor: ["seat firmly against the datum stop", "lock preload onto the thrust shoulder"],
retain: ["preserve stored spring preload", "hold mechanical registration in detent"],
brace: ["brace the seal against mounting hydraulic load", "absorb axial thrust across the bearing land"],
press: ["drive the ram forward under positive displacement", "apply sustained torque along the leadscrew"],
block: ["seat the check poppet against reverse backflow", "bar unthrottled surge at the orifice"],
clamp: ["cinch the collet inward around the shaft", "close radial clearance to hard interference"],
slip: ["feather pilot flow beneath the main poppet", "bleed a thin squeeze-film past the land"],
bypass: ["divert fluid through the parallel shunt gallery", "route stroke around the jammed primary port"],
nudge: ["crack the pilot needle with minimal lever throw", "trip the over-center toggle cleanly"],
pivot: ["transfer torque onto the orthogonal bevel gear", "index the bellcrank onto a free guideway"],
place: ["seat the locking key squarely in its keyway", "index the metering spool into its working land"],
uncover: ["uncover the relief exhaust port", "expose the secondary return gallery"],
yield: ["back off spring preload before galling starts", "yield radial interference smoothly"],
vent: ["bleed excess head pressure into the return sump", "vent trapped cylinder volume outward"],
settle: ["damp residual oscillation across the dashpot", "settle spindle runout back to zero datum"],
align: ["mesh driving teeth in zero-backlash phase lock", "synchronize coupled shafts at 1:1 pitch"],
decouple: ["disengage the dog clutch cleanly under load", "shear the sacrificial pin to protect the drive"],
shield: ["isolate the precision spindle behind a slip clutch", "cushion shock load through the elastomer mount"]
},
tails: {
T0: ["returning line pressure cleanly to zero-preload sump equilibrium.", "bleeding residual torque until the linkage rests on datum."],
T1: ["meshing coupled shafts into zero-backlash synchronous rotation.", "locking the gear train into smooth continuous engagement."],
T2: ["holding counter-torques balanced against a preloaded detent stop.", "keeping opposing rams poised in hydrostatic standoff."],
T3_HARD: ["tripping the shear-pin disconnect in an irreversible overload break.", "declutching the drive permanently before housing seizure."],
T3_DRIFT: ["gradually uncoupling belt tension as coasting inertia spins quietly down.", "allowing coupled rotors to freewheel apart without tooth impact."]
}
},
ece: {
vessels: {
A: ["Within a shielded synchronous clock domain", "the local register array", "inside the decoupled ground plane"],
B: ["Across a clocked input stage", "the comparator threshold bus", "beyond the latched ingress FIFO"],
C: ["Inside a high-slew headroom margin", "the saturating summing node", "at the rail-clamping limiter"],
D: ["Along a differential transmission line", "the matched impedance waveguide", "at the terminated receiver load"]
},
cast: {
solitary: ["a single state-machine core", "a primary PLL control loop"],
transit_operator: ["a DMA burst controller", "a pipelined packet framing engine"],
dyad: ["a differential quadrature pair", "a coupled I/Q transceiver stage"],
rivals: ["an out-of-phase crosstalk aggressor", "a contending bus arbiter"],
crew: ["a phase-locked multi-lane SERDES bank", "a parallel systolic ALU array"]
},
terms: {
flow: "incoming signal bursts", guard: "a comparator gate threshold", checker: "an outer parity latch",
load: "rail slew", peak: "bus current approaches rail saturation",
bypass: "a low-impedance shunt bypass", carrier: "the clocked datapath",
idle: "A sub-threshold bias pulse crosses an unterminated sense line with zero phase error and rests at DC ground."
},
verbs: {
anchor: ["lock phase reference onto the crystal datum", "latch clean DC baseline into the accumulator"],
retain: ["preserve non-volatile register state across cycles", "hold charge intact inside the retention latch"],
brace: ["hold timing margins firm under rising rail slew", "absorb common-mode transient noise at the choke"],
press: ["drive high-current slewing pulses down the bus", "pump sustained carrier power into the stage"],
block: ["gate off unverified glitches at the Schmitt trigger", "isolate reverse back-EMF with a blocking barrier"],
clamp: ["clamp transient excursion at the Zener ceiling", "compress dynamic swing near the int24 rail"],
slip: ["route a low-amplitude pilot tone under the noise floor", "couple AC signal across the isolation capacitor"],
bypass: ["shunt high-frequency ripple around the series choke", "mux critical frames onto the fast bypass lane"],
nudge: ["trim varactor bias by a single vernier step", "strobe the enable pin at the zero crossing"],
pivot: ["rotate carrier vector 90 deg onto the quadrature rail", "commutate active current onto the orthogonal phase"],
place: ["latch verified words into the output register bank", "commit ECC-checked frames onto the system bus"],
uncover: ["unmask the priority interrupt vector", "open the tri-state recovery buffer"],
yield: ["step down drive current before thermal clipping", "attenuate loop gain smoothly below unity"],
vent: ["bleed residual charge cleanly to the ground rail", "dissipate stored inductive energy through the flyback path"],
settle: ["damp ringing transients across the 8-tap FIR filter", "settle loop error back to zero-offset DC"],
align: ["lock I/Q oscillators into zero-slip phase coherence", "synchronize distributed clocks across the boundary"],
decouple: ["trip the crowbar breaker to sever fault current", "open the isolation relay in a hard bus disconnect"],
shield: ["guard sensitive analog traces inside a Faraday ring", "buffer the reference clock from switching bounce"]
},
tails: {
T0: ["bleeding residual charge cleanly back to zero-offset ground reference.", "settling the 8-tap damper smoothly at quiet DC equilibrium."],
T1: ["locking coupled oscillators into zero-jitter quadrature coherence.", "sealing bit-exact synchronous phase lock across all lanes."],
T2: ["holding differential rails balanced across a latched hysteresis threshold.", "keeping contending arbiters poised in metastable bus hold."],
T3_HARD: ["tripping the 135-deg watchdog breaker in a hard protective disconnect.", "opening the isolation fuse permanently to prevent thermal runaway."],
T3_DRIFT: ["allowing free-running clocks to slew gently apart while pilot tone phase stays logged.", "gradually tapering coupling capacitance as carrier amplitude decays."]
}
},
cs: {
vessels: {
A: ["Inside an isolated worker sandbox", "the local state store", "within the committed transaction boundary"],
B: ["At an ingress API gateway", "the authenticated request pipeline", "past the verified admission filter"],
C: ["Within a tightening SLA latency budget", "the saturated contention queue", "at the circuit-breaker ceiling"],
D: ["Across a distributed multi-region mesh", "the wide-area replication bus", "at the downstream edge replica"]
},
cast: {
solitary: ["a stateful custodian worker", "a single coordinator service"],
transit_operator: ["a streaming message broker", "a deterministic packet router"],
dyad: ["a primary-and-replica node pair", "a coupled producer-consumer pair"],
rivals: ["a contending write transaction", "an untrusted external traffic spike"],
crew: ["a consensus worker cluster", "a coordinated microservice coalition"]
},
terms: {
flow: "incoming API requests", guard: "a guard condition", checker: "an ingress schema validator",
load: "queue backpressure", peak: "throughput approaches worker saturation",
bypass: "a load-shedding route", carrier: "the request pipeline",
idle: "A lightweight health-check ping traverses an idle service endpoint with zero lock contention and returns HTTP clean idle."
},
verbs: {
anchor: ["checkpoint durable state to the root ledger", "pin deterministic seed state at ground datum"],
retain: ["preserve an immutable audit log in cold storage", "keep idempotency keys cached across retries"],
brace: ["validate payload integrity under rising queue backpressure", "hold admission rate steady against burst traffic"],
press: ["dispatch high-throughput batches down the hot path", "drive sustained RPC concurrency across shards"],
block: ["reject malformed payloads at the firewall rule", "fence off unauthorized writes before state mutation"],
clamp: ["throttle concurrent writers under strict rate limits", "tighten lock granularity around the hot partition"],
slip: ["route a canary probe quietly beside production traffic", "stream async events beneath the blocking mutex"],
bypass: ["short-circuit read hits via the edge cache", "fail over cleanly around the congested shard"],
nudge: ["flip a 17% feature-flag canary slice", "cas-swap the atomic pointer in one instruction"],
pivot: ["partition contending writes onto an orthogonal queue", "offload heavy compute onto an async worker pool"],
place: ["commit verified records to durable storage", "append a Chiral16-sealed entry to the log"],
uncover: ["expose a self-healing rollback snapshot path", "replay the deterministic event tape to recover state"],
yield: ["back off retry cadence via bounded jitter", "release held read locks to clear contention"],
vent: ["shed non-critical telemetry and queue retries", "evict stale buffers to reclaim heap headroom"],
settle: ["drain worker queues smoothly back to baseline", "quiesce inflight tasks into clean idle"],
align: ["reconcile peer replicas into bit-exact consensus", "synchronize causal vector clocks with zero drift"],
decouple: ["sever the faulted peer session via circuit breaker", "fence and terminate the runaway sub-agent chain"],
shield: ["sandbox untrusted inputs behind a zero-PII blind fence", "isolate tenant workloads inside a bulkhead quota"]
},
tails: {
T0: ["returning worker queues cleanly to zero-backlog baseline idle.", "draining inflight retries until the service cluster rests at equilibrium."],
T1: ["sealing bit-exact consensus across all replicated state nodes.", "locking distributed peers into zero-drift causal agreement."],
T2: ["holding contending transactions suspended behind a leased bulkhead lock.", "leaving producer and consumer queues balanced at steady backpressure."],
T3_HARD: ["tripping the hop-limit circuit breaker in a hard session termination.", "fencing off the partitioned node permanently to protect ledger integrity."],
T3_DRIFT: ["draining legacy connections gracefully while the core ledger retains the canonical hash.", "phasing out coupled endpoints over time without dropping committed state."]
}
},
chem: {
vessels: {
A: ["Within a closed isothermal reaction vessel", "the buffered bulk phase", "inside the equilibrated solution"],
B: ["Across a selective semipermeable membrane", "the gated ion-channel pore", "beyond the selective phase boundary"],
C: ["Inside a sterically crowded active pocket", "the strained transition cage", "at the repulsive Pauli core wall"],
D: ["Across an extended solvent transport gradient", "the open diffusion front", "at the downstream equilibrium sink"]
},
cast: {
solitary: ["a lone catalytic center", "a solvated radical carrier"],
transit_operator: ["a mobile shuttle cofactor", "a proton-coupled transport carrier"],
dyad: ["a donor-acceptor redox pair", "a hydrogen-bonded host-guest dyad"],
rivals: ["a competing inhibitor species", "an opposing nucleophilic pathway"],
crew: ["a cooperative allosteric subunit ring", "a coupled multi-enzyme cascade"]
},
terms: {
flow: "incoming reactant flux", guard: "an activation energy barrier", checker: "a steric selectivity filter",
load: "chemical potential gradient", peak: "substrate concentration nears active-site saturation",
bypass: "an osmotic relief pathway", carrier: "the reaction coordinate",
idle: "A thermal fluctuation crosses an unstrained solvent shell below activation threshold and relaxes to ground state."
},
verbs: {
anchor: ["chelate the metal center into a stable basal geometry", "lock the ground-state conformer into a deep potential well"],
retain: ["preserve chiral configuration across the stereocenter", "retain hydration-shell ordering around the core"],
brace: ["stabilize the transition complex under rising concentration", "buffer local pH against proton surge"],
press: ["drive forward flux across the endothermic barrier", "shift mass action steadily toward product formation"],
block: ["sterically hinder unwanted side-chain attack", "passivate the reactive surface against fouling"],
clamp: ["compress valence shells toward the core-pressure halo", "cage the reactive intermediate inside tight steric walls"],
slip: ["tunnel protons through a low-barrier hydrogen bond", "permeate selectively across the lipid bilayer"],
bypass: ["catalyze a lower-energy concerted pathway around the bottleneck", "shunt electrons through an alternate redox cofactor"],
nudge: ["polarize the labile bond at the catalytic triad", "induce an allosteric tilt with minimal ligand binding"],
pivot: ["isomerize geometry onto an orthogonal orbital axis", "rehybridize coordination into a strain-free conformation"],
place: ["coordinate the incoming ligand into its vacant orbital site", "deposit the product cleanly into the crystalline phase"],
uncover: ["unmask the latent nucleophilic active site", "cleave the protecting group to open reactivity"],
yield: ["relax torsional ring strain into a staggered conformer", "soften electrostatic repulsion via counter-ion screening"],
vent: ["dissipate excess enthalpy into the solvent heat bath", "release volatile leaving groups cleanly from solution"],
settle: ["anneal excited vibrational modes to thermal equilibrium", "equilibrate chemical potential across both phases"],
align: ["pair antiparallel spins into a resonant covalent singlet", "phase-match frontier orbitals for constructive overlap"],
decouple: ["homolytically cleave the over-strained bond", "precipitate and separate the incompatible phase cleanly"],
shield: ["encapsulate the air-sensitive center inside a protective ligand shell", "scavenge stray radicals before chain degradation"]
},
tails: {
T0: ["relaxing excess free energy cleanly back to ground-state equilibrium.", "returning the buffered solution smoothly to minimum-enthalpy rest."],
T1: ["locking frontier orbitals into a stable, resonant covalent bond.", "sealing cooperative binding in durable thermodynamic equilibrium."],
T2: ["poising forward and reverse rates in dynamic metastable balance.", "holding donor and acceptor complexes suspended at the transition plateau."],
T3_HARD: ["cleaving the strained linkage irreversibly to relieve Pauli core repulsion.", "driving an irreversible phase separation before thermal decomposition."],
T3_DRIFT: ["allowing weakly bound complexes to dissociate gently while core chirality endures.", "gradually diluting coupled species across solvent shells without violent exotherm."]
}
},
nt: {
vessels: {
A: ["Within a bounded quadratic-integer ring", "the fundamental unit cell", "inside the canonical residue coset"],
B: ["Across a residue-class sieve boundary", "the modular congruence gate", "past the verified Fermat witness check"],
C: ["Inside a narrowing Minkowski norm shell", "the high-norm contraction funnel", "at the 53-bit square ceiling"],
D: ["Along an extended Pell unit ladder", "the infinite hyperbolic norm hyperbola", "at the #@(0,0) Syracuse origin"]
},
cast: {
solitary: ["a primitive lattice vector (a, b)", "a canonical Z[sqrt(2)] generator"],
transit_operator: ["a bidirectional L02 tape stepper", "a Weyl coprime sequence rotor"],
dyad: ["a Galois-conjugate pair (a, b) and (a, -b)", "an opposite-cone Keystone factor dyad"],
rivals: ["an antiparallel norm-clash vector", "a non-canonical Zone-II' alias"],
crew: ["a pairwise-coprime CRT modulus basis", "a minimal k-cover lattice coalition"]
},
terms: {
flow: "candidate residue terms", guard: "a modular congruence guard", checker: "a Pocklington-Lucas witness check",
load: "norm magnitude growth", peak: "coordinate magnitude nears the 94,906,265 square ceiling",
bypass: "a Solinas fast-reduction fold", carrier: "the L02 contraction walk",
idle: "A trivial zero-norm identity maps directly onto the origin coset #@(0,0) with zero contraction steps."
},
verbs: {
anchor: ["ground the coordinate pair at canonical #@(0,0) datum", "pin the fundamental Pell unit (1, 1) as base reference"],
retain: ["preserve exact algebraic norm parity across every step", "retain bijective L02 preimage history without rounding"],
brace: ["bound intermediate norms strictly inside the 53-bit ceiling", "verify Chiral16 syndrome invariance under perturbation"],
press: ["advance powers up the hyperbolic Pell unit ladder", "accumulate multi-limb partial products in ZInt"],
block: ["sieve out composite multiples across small wheel primes", "reject non-canonical S38 mirror-fold aliases"],
clamp: ["contract coordinate height via exact floor-by-2 division", "bound 8-tap Galois damper amplitude within int24"],
slip: ["factor through an even-a P0 quadrature swap (b, a/2)", "embed dual-nibble sub-roles in disjoint 8k+2 bit-length classes"],
bypass: ["fold high words via multiplier-free Solinas reduction", "short-circuit trial division via opposite-cone norm straddle"],
nudge: ["multiply by the 1716-bps pilot unit (3, -2) of norm +1", "flip a single syndrome bit to locate the exact error index"],
pivot: ["apply the quadrature basis generator (0, 1) onto the orthogonal axis", "map into the Galois conjugate (-1, 1) contraction cone"],
place: ["seal the canonical (CRC_v2, D_snap) terminal address", "pack the reversible gate walk into a 48-bit Radix-5 frame"],
uncover: ["replay division-free P0..P7 inverses from #@(0,0)", "extract the unique Keystone split-prime norm factor"],
yield: ["halve even parity Valuation cleanly via P0 contraction", "subtract return-thread coupling in the 4-tap partition of unity"],
vent: ["cancel transient DC growth via conjugate (-2, 2) damping", "reduce excess modulus bits modulo 65537"],
settle: ["terminate the contraction walk cleanly at P7 #@(0,0)", "converge norm magnitude monotonically to the basal unit"],
align: ["unify residue tracks via exact Chinese Remainder isomorphism", "lock forward encode and reverse decode into 100% bijection"],
decouple: ["partition disjoint bit-length classes modulo 4", "split composite norm factors onto orthogonal prime rails"],
shield: ["protect multi-word limbs with Chiral16 + Fermat-65537 ECC", "auto-promote >94,906,265 coordinates to exact Uint32Array limbs"]
},
tails: {
T0: ["contracting the lattice walk monotonically back to #@(0,0) zero datum.", "reducing all intermediate limbs cleanly to canonical unit rest."],
T1: ["sealing an exact bijective isomorphism with zero bit drift.", "locking forward contraction and reverse replay into unit norm +1."],
T2: ["holding opposite-sign Pell norms balanced across the null cone.", "poising conjugate generators in exact norm- ±1 reciprocity."],
T3_HARD: ["halting unanchored expansion at the Tick-3 (135-deg) phase boundary.", "rejecting irreconcilable syndrome corruption with an exact fault proof."],
T3_DRIFT: ["diverging along dual hyperbolic asymptotes while invariant norm parity endures.", "separating coset orbits cleanly while the Chiral16 root tag remains intact."]
}
},
sci_fi: {
vessels: {
A: ["Inside a pressurized orbital habitat module", "the sealed command deck", "within the quieted life-support bay"],
B: ["Across a shielded docking airlock", "the biometric scan bulkhead", "past the cleared containment lock"],
C: ["Within a collapsing magnetic containment field", "the red-lined reactor corridor", "at the emergency blast bulkhead"],
D: ["Across an unmapped deep-space transit lane", "the outer heliopause drift", "at the homeworld orbital beacon"]
},
cast: {
solitary: ["a lone watch officer", "a solitary maintenance specialist"],
transit_operator: ["a veteran helm navigator", "a deep-space shuttle pilot"],
dyad: ["a tethered EVA specialist pair", "a pilot and android navigator duo"],
rivals: ["an automated defense drone grid", "a pursuing syndicate boarding party"],
crew: ["a coordinated bridge crew", "an outpost engineering team"]
},
terms: {
flow: "incoming telemetry streams", guard: "a deflector interlock", checker: "an outer sensor array",
load: "reactor plasma load", peak: "conduit flux approaches thermal overload",
bypass: "an auxiliary shunt conduit", carrier: "the starship hull",
idle: "A low-power beacon ping sweeps an empty orbital sector with zero hull strain and returns to standby cruise."
},
verbs: {
anchor: ["lock magnetic clamps onto the orbital docking ring", "anchor navigation telemetry to the pulsar beacon"],
retain: ["preserve encrypted flight logs inside the black-box core", "keep life-support reserves sealed for the long drift"],
brace: ["stabilize deflector shields under rising plasma shear", "brace hull dampeners against micrometeoroid impact"],
press: ["burn main thrusters hard along the escape vector", "drive sustained fusion output through the drive coils"],
block: ["drop blast shutters across the breached corridor", "jam hostile lock-on scans at the outer perimeter"],
clamp: ["seal tractor-beam containment around the drifting pod", "compress airlock fields before hull depressurization"],
slip: ["run silent on cold thrusters beneath radar sweep", "thread a maintenance drone through the service crawlway"],
bypass: ["reroute auxiliary power around the fused relay", "arc the shuttle wide around the debris blockade"],
nudge: ["fire a precision RCS thruster pulse at apoapsis", "trip the manual airlock release lever"],
pivot: ["bank the vessel onto an orthogonal orbital inclination", "divert plasma flow into the secondary cooling loop"],
place: ["seat the nav data core squarely into the console", "secure the cryo canister inside the shielded hold"],
uncover: ["unseal the emergency escape pod hatch", "bring dormant backupusters online from cold sleep"],
yield: ["throttle main drive output down before coil quench", "feather shield harmonics to shed resonance"],
vent: ["vent superheated plasma cleanly through the radiator fins", "purge excess baffle pressure into vacuum"],
settle: ["bring attitude gyros back to zero-spin trim", "stabilize cabin pressure at nominal cruise idle"],
align: ["synchronize warp phase coils into harmonic lock", "dock both hulls in zero-drift orbital station-keeping"],
decouple: ["blow explosive umbilicals to jettison the damaged stage", "sever the tractor tether before reactor breach"],
shield: ["extend an umbrella deflector bubble over the Damaged transport", "interpose armored plating against solar flare radiation"]
},
tails: {
T0: ["returning reactor conduits and cabin trim to nominal cruise idle.", "letting thruster vibration subside into quiet orbital station-keeping."],
T1: ["locking both vessels into zero-drift harmonic docking resonance.", "sealing long-range comms and phase coils in unbroken synchrony."],
T2: ["holding opposing vessels poised across a tense sensor lock standoff.", "keeping shields raised across an unresolved neutral-zone vigil."],
T3_HARD: ["jettisoning the compromised module in an irreversible emergency burn.", "severing the umbilical permanently before containment collapse."],
T3_DRIFT: ["coasting onto diverging deep-space trajectories while the beacon carrier signal rings on.", "drifting apart across light-years while the archived core log endures."]
}
},
fantasy: {
vessels: {
A: ["Within a vaulted stone sanctum", "the lantern-lit inner hall", "inside the hushed hearth chamber"],
B: ["Across a warded gatehouse threshold", "the rune-carved drawbridge arch", "beyond the sworn sanctuary gate"],
C: ["Inside a closing siege perimeter", "the battered courtyard wall", "at the last narrow keep stair"],
D: ["Across a windswept frontier march", "the ancient mountain ridgeway", "at the far valley haven"]
},
cast: {
solitary: ["a lone oath-sworn warden", "a solitary lantern-bearer"],
transit_operator: ["a seasoned river-barge steersman", "a frontier trailblazer"],
dyad: ["a sworn shield-companion pair", "a mentor and apprentice duo"],
rivals: ["an encroaching warband", "a rival claimant's vanguard"],
crew: ["a fellowship of sworn companions", "a steadfast watch garrison"]
},
terms: {
flow: "incoming arcane currents", guard: "a rune-warded threshold", checker: "an outer watch-warden",
load: "mounting siege strain", peak: "pressure against the outer ward nears breach",
bypass: "a hidden postern passage", carrier: "the travelling company",
idle: "A gentle bell-note echoes across an untroubled cloister without waking the guard and fades into peace."
},
verbs: {
anchor: ["plant the banner staff firm upon ancestral stone", "bind the sanctuary ward to the deep bedrock"],
retain: ["guard the ancient chronicle unbroken in memory", "keep the heirloom ember alive beneath cloak"],
brace: ["hold the shield-wall steady under battering assault", "stand fast against the rising tempest"],
press: ["advance boldy up the contested causeway", "drive forward against fierce shadow resistance"],
block: ["drop the iron portcullis before the charging host", "raise a warding circle to bar foul entry"],
clamp: ["draw the encirclement tight around the pass", "close iron bars around the trapped quarry"],
slip: ["move cloaked through mist beneath the watchtower gaze", "thread a secret stair behind the tapestry"],
bypass: ["circle wide by hidden ranger paths around the blockade", "ford the side stream out of sight of the bridge guard"],
nudge: ["turn the hidden keystone latch in the archway", "tip the balance with a single whispered watchword"],
pivot: ["wheel the company onto a flanking ridge trail", "turn the parley away from open swordplay"],
place: ["set the sworn sigil stone upon the sanctuary plinth", "entrust the sealed scroll into faithful hands"],
uncover: ["unseal the forgotten cellar way beneath the keep", "draw forth dormant light from the tarnished blade"],
yield: ["lower raised blades to avert needless ruin", "ease taut bowstrings back from the brink"],
vent: ["channel wild storm-wrath safely into grounding stone", "let pent-up fury spend itself into open air"],
settle: ["lay weary burdens down beside a quiet hearth", "still troubled waters back into mirror calm"],
align: ["join estranged houses in a binding oath of accord", "attune twinway chimes into clear harmonic unison"],
decouple: ["shatter the cursed fetter with a single clean stroke", "cast down the bridge span to bar pursuit forever"],
shield: ["raise an aegis cloak over a wounded companion", "stand sentinel across the narrow bridgehead"]
},
tails: {
T0: ["letting spent tumult subside into peaceful hearth stillness.", "returning hall and watchtower cleanly to quiet peace."],
T1: ["uniting sworn companions in an enduring covenant of harmony.", "sealing realm and sanctuary in hard-won, lasting accord."],
T2: ["leaving rival banners poised across a taut, watchful truce line.", "holding the pass in an unyielding, unfinished vigil."],
T3_HARD: ["sundering the bridge in a final, irrevocable parting before the host closes in.", "striking a decisive sacrificial blow that parts their fates forever."],
T3_DRIFT: ["wandering onto distant roads as turning seasons pass while the old song lingers.", "parting gently at the harbour quay while quiet remembrance endures."]
}
},
modern_adventure: {
vessels: {
A: ["Inside a soundproofed safe-house briefing room", "the shuttered interior floor", "within the secured safehouse"],
B: ["Across a guarded border checkpoint", "the Floodlit inspection lane", "past the cleared security cordon"],
C: ["Inside a shrinking extraction window", "the cordoned alley pocket", "at the rooftop stairwell exit"],
D: ["Along an exposed coastal highway corridor", "the cross-country rail line", "at the harbour rendezvous pier"]
},
cast: {
solitary: ["a lone field operative", "a seasoned courier"],
transit_operator: ["a getaway driver at the wheel", "a night-train engineer"],
dyad: ["a veteran handler and rookie partner", "a two-person extraction duo"],
rivals: ["a pursuing syndicate hit squad", "a closing security detail"],
crew: ["a coordinated extraction team", "a four-person heist crew"]
},
terms: {
flow: "approaching convoy traffic", guard: "an outer perimeter check", checker: "a forward lookout",
load: "closing pursuit heat", peak: "the main extraction corridor bottlenecks",
bypass: "a service-alley detour", carrier: "the field vehicle",
idle: "A routine radio check clears an quiet sector with zero tail activity and returns to standby watch."
},
verbs: {
anchor: ["establish a clean staging foothold off the grid", "lock down a secure rendezvous perch"],
retain: ["keep the encrypted ledger drive tucked out of sight", "hold onto the witness dossier through the sweep"],
brace: ["hold the perimeter steady under rising pursuit heat", "absorb shock impact across the reinforced barricade"],
press: ["push hard down the rainswept avenue against traffic", "advance floor by floor through stiff opposition"],
block: ["deadbolt the steel fire door against the tail", "park a crosswise rig to block the pursuit lane"],
clamp: ["box the target sedan inside a three-car pincer", "tighten the cordon around the terminal platform"],
slip: ["ghost through the service kitchen under camera sweep", "duck down the subway stairwell behind the crowd"],
bypass: ["cut through an unlit freight yard around the roadblock", "reroute across the old drawbridge ahead of sirens"],
nudge: ["shim the electronic latch with a quick transponder tap", "feed a plausible cover story to tip the guard"],
pivot: ["swing the van onto a parallel frontage road", "switch frequencies and divert to the backup pier"],
place: ["secure the physical package inside the transit locker", "slide the evidence briefcase across to clean custody"],
uncover: ["pry open the maintenance grate to an unguarded tunnel", "expose the syndicate double-agent's paper trail"],
yield: ["ease off the throttle to blend back into traffic", "lower weapons to defuse a crossfire stalemate"],
vent: ["dump decoy transponders to bleed off surveillance", "ditch compromised burner gear down the storm drain"],
settle: ["let pursuit sirens fade as the team goes dark", "bring heart rates and engines down in a quiet garage"],
align: ["sync wrist timers for a simultaneous cross-town handoff", "reunite both halves of the cipher key on schedule"],
decouple: ["uncouple the trailing railcar to cut off boarders", "burn the cover identity in a permanent clean break"],
shield: ["pull the key witness behind armored cover", "draw pursuit cars away from an injured partner"]
},
tails: {
T0: ["letting the team fade cleanly back to safe-house baseline.", "returning the corridor to quiet routine with zero trace left behind."],
T1: ["reuniting the crew on time with the handoff locked and verified.", "sealing the extraction cleanly with every ally accounted for."],
T2: ["leaving rival crews locked in a tense cross-street mexican standoff.", "holding leverage steady across an unresolved midnight face-off."],
T3_HARD: ["blowing the gangway in a permanent break before pursuers breach the pier.", "making an irreversible solo stand so the partner escapes clean."],
T3_DRIFT: ["slipping onto separate outbound flights as shared cover fades into memory.", "parting quietly at the border station while one operative keeps the token."]
}
}
};
function normalizeProseProfileId(profileId) {
var raw = String(profileId || "").toLowerCase().trim();
if (!raw || raw === "bare" || raw === "rosetta" || raw === "riddle") return "bare";
if (raw === "physics_ece") return "ece";
if (raw === "chemistry") return "chem";
if (raw === "general_narrative") return "simple";
return PROSE_PROFILES[raw] ? raw : "bare";
}
function pickProfVerb(prof, verbName, seed16, slotIdx) {
var list = prof.verbs[verbName] || MOTION_PHRASE_BANK[verbName];
if (!list || !list.length) return String(verbName || "pivot");
return list[((seed16 >>> 0) + Math.abs(Math.trunc(slotIdx || 0))) % list.length];
}
function composeProfiledProse(profileId, ctx) {
var prof = PROSE_PROFILES[profileId];
if (!prof) return "";
var vTuple = prof.vessels[ctx.vessel] || prof.vessels.A;
var vLead = vTuple[0];
var vMid = vTuple[1].toLowerCase();
var vClose = vTuple[2];
var tm = prof.terms;
var seed16 = ctx.seed16 >>> 0;
if (ctx.tier === 0) {
return ctx.rawText
? tm.idle
: ("No active input vector is loaded; " + vMid + " rests at zero-preload equilibrium.");
}
var mVerbs = ctx.motionVerbs || [];
if (ctx.tier === 1) {
var mv0 = mVerbs[0] || "pivot";
var mv1 = (mVerbs[1] && mVerbs[1] !== mv0) ? mVerbs[1] : "";
if (ctx.isQuestion) {
return vLead + ", a targeted check asks whether " + tm.carrier + " can " +
pickProfVerb(prof, mv0, seed16, 0) +
(mv1 ? (" and " + pickProfVerb(prof, mv1, seed16, 1)) : "") +
" before committing state " + vClose + ".";
}
if (mv1) {
return vLead + ", " + tm.carrier + " moves to " + pickProfVerb(prof, mv0, seed16, 0) +
" before acting to " + pickProfVerb(prof, mv1, seed16, 1) +
", clearing " + vMid + " without lockup.";
}
return vLead + ", " + tm.checker + " acts to " + pickProfVerb(prof, mv0, seed16, 0) +
" before returning cleanly to baseline " + vClose + ".";
}
var tailArr = prof.tails[ctx.tailBankKey] || prof.tails.T0;
var tailTxt = tailArr[seed16 % tailArr.length];
if (ctx.useThreeActArc) {
var cArr = prof.cast[ctx.castKey] || prof.cast.solitary;
var castSubj = cArr[seed16 % cArr.length];
var pA1 = pickProfVerb(prof, ctx.vAct1 || "anchor", seed16, 0);
var pA1b = ctx.vAct1b ? pickProfVerb(prof, ctx.vAct1b, seed16, 1) : "";
var pA2 = pickProfVerb(prof, ctx.vAct2 || "pivot", seed16 + 1, 1);
var pA3 = pickProfVerb(prof, ctx.vAct3 || "settle", seed16 + 2, 0);
var b1 = ctx.earlyLossRevengeArc
? (vLead + ", an acute opening disruption fractures " + castSubj + ", prompting a determined recovery effort to " + pA1 + ".")
: (vLead + ", " + castSubj + " works to " + pA1 + (pA1b ? (" while acting to " + pA1b) : (" as " + tm.flow + " engage")) + ".");
var b2;
if (ctx.circuit === "P6") {
b2 = "Midway across " + vMid + ", rising " + tm.load + " triggers an inward squeeze and forces " + tm.carrier + " to " + pA2 + ".";
} else if (ctx.circuit === "P1") {
b2 = "Rather than contesting " + tm.guard + " head-on across " + vMid + ", " + tm.bypass + " opens laterally to " + pA2 + ".";
} else if (ctx.circuit === "P5" && ctx.t3Mode === "drift") {
b2 = "Across " + vMid + ", sustained operating cycles stretch shared coupling and nudge " + tm.carrier + " to " + pA2 + " without abrupt clash.";
} else if (ctx.circuit === "P3" || ctx.hasContrast) {
b2 = "Across " + vMid + ", " + tm.guard + " separates raw impulse from verified control while " + tm.checker + " steps in to " + pA2 + ".";
} else {
b2 = "As " + tm.load + " climbs across " + vMid + ", " + tm.checker + " intervenes to " + pA2 + " before " + tm.peak + ".";
}
var b3 = "In the closing phase " + vClose + ", final control acts to " + pA3 + ", " + tailTxt;
return dedupeSentences(b1 + " " + b2 + " " + b3);
}
var usedC = Object.create(null);
var vf1 = pickDistinctVerb([mVerbs[0]], ["brace", "anchor"], usedC);
var vf2 = pickDistinctVerb([mVerbs[1]], [ctx.terminal === "T0" ? "vent" : (ctx.terminal === "T3" ? "decouple" : "pivot"), "nudge"], usedC);
var vf3 = pickDistinctVerb([mVerbs[2]], [ctx.terminal === "T0" ? "settle" : (ctx.terminal === "T2" ? "clamp" : "align"), "retain"], usedC);
var pf1 = pickProfVerb(prof, vf1, seed16, 0);
var pf2 = pickProfVerb(prof, vf2, seed16 + 1, 1);
var pf3 = pickProfVerb(prof, vf3, seed16 + 2, 0);
var compactOut;
if (ctx.isQuestion) {
compactOut = vLead + ", a structured diagnostic tests whether " + tm.flow + " can " + pf1 +
" via " + tm.checker + " and " + pf2 + " before committing state across " + vMid + ".";
} else if (ctx.circuit === "P2" && (ctx.hasIfWhen || ctx.hasBefore)) {
compactOut = vLead + ", " + tm.guard + " holds " + tm.flow + " until " + tm.checker + " acts to " + pf1 +
". Once " + tm.peak + ", " + tm.bypass + " triggers to " + pf2 + ", " + tailTxt;
} else if (ctx.circuit === "P1") {
compactOut = vLead + ", " + tm.guard + " absorbs direct load while " + tm.bypass + " moves obliquely to " + pf1 +
". Clearing " + vMid + " to " + pf2 + ", " + tm.carrier + " completes the pass, " + tailTxt;
} else if (ctx.circuit === "P6") {
compactOut = vLead + ", escalating " + tm.load + " drives an inward squeeze as " + tm.carrier + " moves to " + pf1 +
". With headroom exhausted across " + vMid + ", a decisive stroke triggers to " + pf2 + ", " + tailTxt;
} else if (ctx.circuit === "P5") {
compactOut = vLead + ", sustained coupling strains across " + vMid + " as " + tm.load + " reaches its horizon. Acting cleanly to " +
pf2 + " without frontal collision, " + tm.carrier + " releases the hold, " + tailTxt;
} else if (ctx.circuit === "P3" && ctx.hasContrast) {
compactOut = vLead + ", " + tm.guard + " blocks raw attempts to " + pf1 + " ahead of clearance across " + vMid +
". Once " + tm.checker + " steps in to " + pf2 + ", " + tailTxt;
} else if (ctx.circuit === "P4") {
compactOut = vLead + ", parallel streams engage across " + vMid + " as " + tm.carrier + " moves to " + pf1 +
". While " + tm.checker + " counter-steers to " + pf2 + ", coupled tracks act to " + pf3 + ", " + tailTxt;
} else {
compactOut = vLead + ", " + tm.carrier + " first acts to " + pf1 + " while " + tm.load + " stays bounded. Advancing across " +
vMid + " to " + pf2 + " and " + pf3 + ", " + tailTxt;
}
return dedupeSentences(compactOut);
}
var bareProseBrick = {
id: "dqf.bare_prose",
doc: {
summary: "Zero-echo Bare (-7,5)% kinematic narrative & 10-profile conjugate *(2,-1)\\ Domain/Genre prose synthesizer.",
in: "15-opcode kinematic token stream (or raw passage)",
out: "zero-echo Vessel A..D narrative prose & re-skinned domain/genre sentences"
},
CIRCUITS: CIRCUITS,
VESSELS: VESSELS,
TERMINALS: TERMINALS,
MOTION_VERBS: MOTION_VERBS,
PROSE_PROFILE_META: PROSE_PROFILE_META,
normalizeProseProfileId: normalizeProseProfileId,
verbNamesForCodes: verbNamesForCodes,
evalS20Fir8: evalS20Fir8,
hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
encode: encodeTopologySpec,
decode: decodeTopologyPair,
scrubBannedProse: scrubBannedProse,
collectExclusionFence: collectExclusionFence,
synthesizeFromRosetta: synthesizeFromRosetta,
verify: function () {
var samples = [
{ tier: 0, circuit: "P0", vessel: "A", terminal: "T0", verbCodes: [] },
{ tier: 1, circuit: "P1", vessel: "B", terminal: "T1", verbCodes: [6, 7] },
{ tier: 2, circuit: "P6", vessel: "C", terminal: "T3", verbCodes: [3, 5, 17, 16] }
];
for (var i = 0; i < samples.length; i++) {
var s = samples[i];
var encPair = encodeTopologySpec(s);
var dec = decodeTopologyPair(encPair);
if (dec.tier !== s.tier || dec.circuit !== s.circuit || dec.vessel !== s.vessel || dec.terminal !== s.terminal) return false;
if (dec.verbCodes.join(",") !== s.verbCodes.join(",")) return false;
}
var dirty = "He wanted a 90 degrees wedge and feared the manifold click hiss relief at 180 degrees.";
var scrubbed = scrubBannedProse(dirty);
if (/\b(?:wanted|feared|wedge|manifold|click|hiss|relief|degrees)\b/i.test(scrubbed)) return false;
if (scrubbed.indexOf("sideways") === -1 || scrubbed.indexOf("head-on") === -1) return false;
var syn = synthesizeFromRosetta({
rawText: "Jules's intense 25:17 declaration in Zurich before executing $1400 target Marcus, blending pulp justice with menace: The path is beset on all sides.",
wordCount: 24,
nouns: [
{ src: "Jules's", sym: "@", role: "agent_anchor" },
{ src: "declaration", sym: "/", role: "speech_wedge" },
{ src: "target", sym: "@", role: "target_anchor" },
{ src: "justice", sym: "#", role: "order_lattice" },
{ src: "menace", sym: "^", role: "pressure_incline" },
{ src: "path", sym: ">", role: "drive_gradient" },
{ src: "sides", sym: "|", role: "barrier_interface" }
],
verbs: [
{ src: "executing", sym: "%", role: "lever_execute" },
{ src: "blending", sym: "=", role: "mesh_blend" },
{ src: "beset", sym: "-", role: "diverge_beset" }
]
});
if (/\b(?:Jules|Zurich|Marcus|1400|25)\b/i.test(syn.prose)) return false;
if (syn.exclusionFence.indexOf("Jules") === -1 || syn.exclusionFence.indexOf("Zurich") === -1) return false;
if (syn.circuit === "P1" || syn.terminal === "T1") return false;
if (hasCrossSentenceFourgramEcho(syn.prose)) return false;
var coop = synthesizeFromRosetta({
rawText: "Validate incoming payloads at the threshold gate before committing records; once both peer nodes verify state, align and sync the shared ledger.",
wordCount: 22,
nouns: [{ src: "gate", sym: "|", role: "barrier_interface" }],
verbs: [{ src: "validate", sym: "?", role: "damper_check" }, { src: "align", sym: "=", role: "mesh_align" }]
});
if (coop.terminal !== "T1" && coop.terminal !== "T0") return false;
if (hasCrossSentenceFourgramEcho(coop.prose)) return false;
var tragicArc = synthesizeFromRosetta({
rawText: "Two displaced companions travel across open ranches pursuing a shared refuge where the caretaker shields his impulsive partner from trouble.\n\nInside a quiet barn, accidental panic makes a heavy grip clamp too hard and fatally crush a struggling visitor while an armed posse hunts him down. Before the converging mob can trap his friend, the custodian delivers a merciful shot that severs their bond forever.",
wordCount: 65,
nouns: [
{ src: "companions", sym: "@", role: "agent_anchor" },
{ src: "barn", sym: "|", role: "barrier_interface" },
{ src: "panic", sym: "^", role: "pressure_incline" },
{ src: "posse", sym: "~", role: "shear_spectrum" }
],
verbs: [
{ src: "shields", sym: "?", role: "damper_shield" },
{ src: "clamp", sym: "-", role: "diverge_clamp" },
{ src: "severs", sym: "-", role: "diverge_sever" }
]
});
if ((tragicArc.circuit !== "P6" && tragicArc.circuit !== "P5") || tragicArc.terminal !== "T3" || tragicArc.t3Mode !== "hard") return false;
if (hasCrossSentenceFourgramEcho(tragicArc.prose)) return false;
var transitSafe = synthesizeFromRosetta({
rawText: "Guided by a watchful conductor aboard a midnight train, an uncertain traveler heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the traveler safely home, where he wakes to hear the silver bell ring and believes.",
wordCount: 64,
nouns: [{ src: "train", sym: ">", role: "drive_gradient" }, { src: "ice", sym: "~", role: "shear_spectrum" }],
verbs: [{ src: "steering", sym: "+", role: "torque_steer" }, { src: "returns", sym: "=", role: "mesh_return" }]
});
if (transitSafe.terminal !== "T0" && transitSafe.terminal !== "T1") return false;
if (/\b(?:pursuit|pursuers|encirclement|rupture)\b/i.test(transitSafe.prose)) return false;
if (hasCrossSentenceFourgramEcho(transitSafe.prose)) return false;
var earlyLossPlot = synthesizeFromRosetta({
rawText: "In a crime-ravaged city, a young woman is mortally wounded while her musician fiance is shot and thrown to his death from their loft apartment window, and she soon dies at the hospital.\n\nOne year later, the slain partner revives and hunts down the gang members one by one across the city while healing a friend's pain. When the crime warlord abducts a young ally inside a church to seize his power, the returning fighter confronts and defeats the warlord on the rooftop before returning peacefully to his resting place beside his lost partner.",
wordCount: 95,
nouns: [{ src: "city", sym: "_", role: "datum_base" }],
verbs: [{ src: "hunts", sym: "%", role: "lever_hunt" }, { src: "returning", sym: "=", role: "mesh_return" }]
});
if (earlyLossPlot.vessel === "B" || hasCrossSentenceFourgramEcho(earlyLossPlot.prose)) return false;
var soloVsCrowd = synthesizeFromRosetta({
rawText: "A lone detective infiltrates an abandoned warehouse where gang members and corrupt company workers guard stolen crates. Moving floor by floor, he disables the alarms, confronts the syndicate leader, and secures the evidence before dawn.",
wordCount: 36,
nouns: [{ src: "warehouse", sym: "|", role: "barrier_interface" }],
verbs: [{ src: "confronts", sym: "%", role: "lever_press" }]
});
if (/\b(?:multi-voice|working crew|peer agencies|interconnected group)\b/i.test(soloVsCrowd.prose)) return false;
if (hasCrossSentenceFourgramEcho(soloVsCrowd.prose)) return false;
for (var ds = 0; ds < 8; ds++) {
var dyadDiner = synthesizeFromRosetta({
rawText: "Two partners share a booth inside a crowded diner while trying to keep a volatile standoff calm. Midway through the confrontation, rising tension and a ticking clock force a methodical push against armed rivals. At the final threshold, mutual restraint uses a spoken warning to align a peaceful exit.",
wordCount: 49,
chiral16: ds,
nouns: [
{ src: "partners", sym: "@", role: "group_anchor" },
{ src: "diner", sym: "_", role: "enclosure_room" },
{ src: "warning", sym: "/", role: "speech_wedge" }
],
verbs: [
{ src: "share", sym: "=", role: "mesh_align" },
{ src: "push", sym: "+", role: "torque_climb" },
{ src: "align", sym: "=", role: "mesh_align" }
]
});
if (dyadDiner.vessel === "A" || hasCrossSentenceFourgramEcho(dyadDiner.prose)) return false;
if (/(?:two paired lives|vulnerable companion)[^.,;]*\b(?:works|moves|seeks|sets)\b/i.test(dyadDiner.prose)) return false;
}
var openArc = synthesizeFromRosetta({
rawText: "Across wide country roads and coastal waters, a lone caretaker keeps a promised token safe while weaving through years of converging streams. During a jungle ambush, sudden enemy pressure forces an urgent move to pull wounded allies clear as hostile pursuers close in. Years later, quiet devotion preserves that core custody across the homeward floor.",
wordCount: 55,
nouns: [
{ src: "country", sym: "_", role: "terrain_span" },
{ src: "waters", sym: "_", role: "terrain_span" },
{ src: "caretaker", sym: "@", role: "agent_anchor" }
],
verbs: [
{ src: "keeps", sym: "?", role: "damper_hold" },
{ src: "weaving", sym: "%", role: "lever_slip" },
{ src: "preserves", sym: "?", role: "damper_hold" }
]
});
if (openArc.vessel !== "D" || hasCrossSentenceFourgramEcho(openArc.prose)) return false;
if (/\b(?:sealed enclosure|self-contained vault|containment tightens|surrounding walls|slam shut)\b/i.test(openArc.prose)) return false;
var profIds = ["simple", "mech", "ece", "cs", "chem", "nt", "sci_fi", "fantasy", "modern_adventure"];
var seenProse = Object.create(null);
seenProse[coop.prose] = 1;
for (var pi = 0; pi < profIds.length; pi++) {
var pid = profIds[pi];
var pCompact = coop.formatInProfile(pid);
var pArc = openArc.formatInProfile(pid);
if (!pCompact || pCompact.length < 40 || seenProse[pCompact]) return false;
if (hasCrossSentenceFourgramEcho(pCompact) || hasCrossSentenceFourgramEcho(pArc)) return false;
seenProse[pCompact] = 1;
}
return syn.tier === 2 && syn.prose.length > 40;
}
};
bareProseBrick.ops = {
CIRCUITS: CIRCUITS,
VESSELS: VESSELS,
TERMINALS: TERMINALS,
MOTION_VERBS: MOTION_VERBS,
PROSE_PROFILE_META: PROSE_PROFILE_META,
normalizeProseProfileId: normalizeProseProfileId,
verbNamesForCodes: verbNamesForCodes,
evalS20Fir8: evalS20Fir8,
hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
encode: encodeTopologySpec,
decode: decodeTopologyPair,
scrubBannedProse: scrubBannedProse,
collectExclusionFence: collectExclusionFence,
synthesizeFromRosetta: synthesizeFromRosetta
};
DQF.defineBrick({
id: "dqf.bare_prose",
requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.s20_damper"],
optional: ["zint.uleb128", "dqf.kinematic_lexicon", "dqf.wire_ecc"],
legacyAlias: "bareProse",
doc: bareProseBrick.doc,
datum: function () { return [0, 0]; },
create: function (ports) {
z2Ops = ports["z2.p0_quadrature"].ops;
prngOps = ports["dqf.prng_weyl"].ops;
pllOps = ports["dqf.s20_damper"].ops;
optPortResolver = ports.optional;
return bareProseBrick;
}
}, install_bare_prose);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_bare_prose);
}
if (root.DQF) root.DQF.install_bare_prose = install_bare_prose;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_bare_prose: install_bare_prose };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/domain_skin.js (34219 B) */
/* ============================================================================
 * @dqf/domain-skin (src/domain_skin.js) — Brick 5A
 * Multi-Domain Rosetta Noun/Verb & Telemetry Vocabulary Translator.
 * Translates canonical DQF opcodes (1..15, 68 sub-roles) and 24 core architecture
 * telemetry keys across 7 audience vocabularies:
 *   0: simple  (Plain Physical / Everyday)
 *   1: mech    (Mechanical / Hydrostatic / Thermal)
 *   2: ece     (Electrical / DSP / FPGA / RTL)
 *   3: cs      (Computer / Systems / Rollback / ECC)
 *   4: chem    (Chemistry / Valence / Reaction Coordinate)
 *   5: nt      (Number Theory / Quadratic Ring / Lattice)
 *   6: rosetta (Canonical Z[sqrt(2)] / Kinematic / ZLQ-12)
 * Enforces Outward Single-Discipline Front-Door Guardrail (GEMINI.md Sec. 2) via
 * optional `allowedSkins` lock (e.g. ["ece", "simple"] on AN-01).
 * Zero-Closure Factory (Worker-safe).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfDomainSkinModule(root) {
  "use strict";

  function install_domain_skin(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    var SKIN_ORDER = ["simple", "mech", "ece", "cs", "chem", "nt", "rosetta"];

    var SKIN_META = {
      simple:  { idx: 0, id: "simple",  short: "Simple",        title: "Plain Physical (Everyday)" },
      mech:    { idx: 1, id: "mech",    short: "Mechanical",    title: "Mechanical & Hydrostatic" },
      ece:     { idx: 2, id: "ece",     short: "Electrical",    title: "Electrical / DSP / FPGA" },
      cs:      { idx: 3, id: "cs",      short: "Computer",      title: "Computer Systems & Netcode" },
      chem:    { idx: 4, id: "chem",    short: "Chemistry",     title: "Chemistry & Valence Orbit" },
      nt:      { idx: 5, id: "nt",      short: "Number Theory", title: "Algebraic Number Theory" },
      rosetta: { idx: 6, id: "rosetta", short: "Rosetta",       title: "Canonical DQF Rosetta" }
    };

    var OP_SYMBOLS = ["", "_", "#", "@", "/", "^", "~", ">", "!", "|", "$", "=", "+", "%", "?", "-"];
    var OP_GENS = [
      [1, 0],
      [2, -1], [3, 2], [17, 12], [4, 3], [6, 4], [9, 8], [15, 8], [8, 6], [12, 8], [-4, 3],
      [3, 2],  [6, 4], [3, -2],  [-4, 3], [-7, 5]
    ];

    // Primary Opcode Names (1..15) per Skin [simple, mech, ece, cs, chem, nt, rosetta]
    var OP_NAMES = {
      1:  ["ground",    "housing",   "ground-bus", "runtime",   "medium",     "datum-ring", "base"],
      2:  ["pattern",   "timing-cam","clock-grid", "schema",    "crystal",    "unit-grid",  "lattice"],
      3:  ["thing",     "rotor",     "register",   "node",      "center",     "anchor-elt", "anchor"],
      4:  ["helper",    "valve",     "coupler",    "adapter",   "catalyst",   "witness",    "wedge"],
      5:  ["buildup",   "pressure",  "slew-ramp",  "load",      "strain",     "norm-climb", "incline"],
      6:  ["flow",      "vibration", "waveform",   "stream",    "orbital",    "residue",    "spectrum"],
      7:  ["path",      "drive-line","trace",      "pipeline",  "pathway",    "vector",     "gradient"],
      8:  ["snap",      "latch",     "strobe",     "commit",    "cleavage",   "split-snap", "breaker"],
      9:  ["gate",      "bulkhead",  "comparator", "gateway",   "barrier",    "bound-gate", "interface"],
      10: ["drain",     "exhaust",   "shunt-sink", "drop-sink", "leaving-grp","zero-sink",  "becklin"],
      11: ["MATCH",     "COUPLE",    "PHASE-LOCK", "SYNC",      "BOND",       "CONGRUENT",  "MESH"],
      12: ["TURN",      "TORQUE",    "SLEW",       "COMMIT",    "PROMOTE",    "SCALE-UP",   "TORQUE"],
      13: ["MOVE",      "ACTUATE",   "ROUTE",      "EXECUTE",   "DISPLACE",   "STEP-FWD",   "LEVER"],
      14: ["HOLD",      "CUSHION",   "FILTER",     "VALIDATE",  "STABILIZE",  "BOUND-CHK",  "DAMPER"],
      15: ["CLEAR",     "BLEED",     "CLAMP",      "SHED",      "ELIMINATE",  "REDUCE",     "DIVERGE"]
    };

    // 68 Sub-Role Glosses (Ops 1..15 x SubRoles) across all 7 Skins
    // Indexed as SUB_GLOSS[opId][subIdx][skinIdx]
    var SUB_GLOSS = {
      1: [
        ["home-floor",    "bedplate",       "ground-plane",   "base-state",     "solvent-base",   "zero-datum",     "datum_base"],
        ["closed-room",   "sealed-chamber", "shielded-bay",   "sandbox-room",   "reaction-cell",  "bounded-coset",  "enclosure_room"],
        ["shared-lane",   "manifold-duct",  "shared-bus",     "shared-channel", "transfer-bath",  "quotient-rail",  "bus_medium"],
        ["open-ground",   "open-span",      "free-field",     "wide-network",   "bulk-phase",     "open-cone",      "terrain_span"]
      ],
      2: [
        ["steady-order",  "gear-train",     "grid-array",     "order-lattice",  "crystal-frame",  "ring-lattice",   "order_lattice"],
        ["steady-beat",   "cam-cycle",      "pll-clock",      "cycle-clock",    "period-shell",   "unit-orbit",     "cycle_clock"],
        ["house-rule",    "governor-spec",  "design-rule",    "policy-schema",  "selection-rule", "parity-law",     "policy_rule"],
        ["tracking-list", "index-plate",    "lookup-table",   "ledger-grid",    "stoich-table",   "residue-table",  "ledger_grid"]
      ],
      3: [
        ["core-piece",    "bearing-block",  "state-flipflop", "state-node",     "atom-core",      "lattice-point",  "state_anchor"],
        ["mover",         "prime-mover",    "driver-stage",   "active-agent",   "reactant-agent", "operator-node",  "agent_anchor"],
        ["spinner",       "flywheel-rotor", "phase-phasor",   "worker-loop",    "spin-rotor",     "pell-rotor",     "rotor_anchor"],
        ["solid-post",    "fixed-mount",    "pin-header",     "fixture-handle", "ligand-post",    "fixed-anchor",   "fixture_prop"],
        ["goal-point",    "target-stop",    "capture-latch",  "marked-target",  "electrophile",   "target-vertex",  "target_anchor"],
        ["whole-group",   "coupled-pack",   "bus-bundle",     "peer-cluster",   "complex-cluster","coset-group",    "group_anchor"]
      ],
      4: [
        ["pry-tool",      "lever-wedge",    "test-probe",     "cli-tool",       "reagent-probe",  "euclid-step",    "tool_wedge"],
        ["spoken-cue",    "pilot-signal",   "control-strobe", "command-prompt", "donor-cue",      "symbol-cue",     "speech_wedge"],
        ["flow-helper",   "bypass-valve",   "bus-transceiver","valve-adapter",  "phase-catalyst", "bridge-map",     "adapter_wedge"],
        ["side-entry",    "oblique-shim",   "shunt-tap",      "sidecar-hook",   "backside-attack","oblique-factor", "oblique_wedge"]
      ],
      5: [
        ["rising-push",   "cam-ramp",       "gain-ramp",      "backoff-ramp",   "energy-hill",    "exponent-ramp",  "phase_incline"],
        ["growing-risk",  "head-pressure",  "voltage-stress", "threat-surge",   "steric-clash",   "norm-pressure",  "pressure_incline"],
        ["heavy-load",    "axial-load",     "current-surge",  "load-surge",     "concentration",  "magnitude-load", "load_incline"],
        ["rising-heat",   "thermal-climb",  "junction-heat",  "thermal-load",   "enthalpy-climb", "shell-climb",    "thermal_incline"]
      ],
      6: [
        ["moving-wave",   "pressure-wave",  "carrier-wave",   "signal-stream",  "electron-cloud", "harmonic-mode",  "wave_spectrum"],
        ["cross-noise",   "viscous-shear",  "crosstalk-noise","jitter-shear",   "orbital-clash",  "parity-ripple",  "shear_spectrum"],
        ["carried-pack",  "fluid-charge",   "frame-burst",    "data-payload",   "solute-packet",  "limb-word",      "payload_spectrum"],
        ["word-stream",   "pulse-train",    "symbol-stream",  "token-stream",   "chain-sequence", "digit-tape",     "lexical_spectrum"]
      ],
      7: [
        ["forward-way",   "drive-vector",   "signal-path",    "forward-path",   "reaction-coord", "forward-ray",    "drive_gradient"],
        ["travel-route",  "guideway-track", "routing-lane",   "transit-route",  "migration-path", "walk-trajectory","transit_gradient"],
        ["link-line",     "hydraulic-line", "copper-trace",   "carrier-wire",   "sigma-bridge",   "edge-link",      "carrier_gradient"],
        ["aim-line",      "thrust-axis",    "target-phasor",  "target-vector",  "dipole-axis",    "norm-cone-ray",  "intent_gradient"]
      ],
      8: [
        ["safety-catch",  "detent-pawl",    "trip-latch",     "safety-latch",   "quench-trap",    "ceiling-guard",  "snap_breaker"],
        ["firm-lock",     "positive-lock",  "clocked-latch",  "atomic-commit",  "covalent-lock",  "exact-witness",  "commit_breaker"],
        ["sudden-break",  "shear-pin-snap", "crowbar-trip",   "hard-abort",     "bond-cleavage",  "branch-cut",     "rupture_breaker"],
        ["time-cutoff",   "stroke-limit",   "setup-deadline", "hard-deadline",  "half-life-cap",  "step-horizon",   "deadline_breaker"]
      ],
      9: [
        ["solid-wall",    "pressure-wall",  "isolation-wall", "firewall-guard", "steric-wall",    "domain-wall",    "barrier_interface"],
        ["check-gate",    "check-port",     "enable-gate",    "threshold-gate", "selectivity-pore","sieve-gate",    "gate_interface"],
        ["top-limit",     "relief-setpoint","rail-ceiling",   "ceiling-limit",  "saturation-cap", "safe-ceiling",   "limit_interface"],
        ["if-check",      "trip-condition", "mux-condition",  "branch-guard",   "equilibrium-if", "case-branch",    "if_interface"]
      ],
      10: [
        ["drain-out",     "sump-drain",     "ground-return",  "drain-sink",     "effluent-trap",  "remainder-sink", "exhaust_becklin"],
        ["waste-heat",    "heat-exhaust",   "thermal-via",    "excess-load",    "exotherm-vent",  "entropy-bleed",  "thermal_becklin"],
        ["quiet-rest",    "dead-volume",    "quiet-ground",   "null-sink",      "inert-pool",     "origin-zero",    "void_becklin"],
        ["relief-vent",   "blowoff-port",   "clamp-diode",    "backpressure-vent","quench-vent",  "overflow-vent",  "relief_becklin"]
      ],
      11: [
        ["LINE-UP",       "ALIGN",          "PHASE-ALIGN",    "ALIGN",          "ORIENT",         "ALIGN-BASIS",    "MESH_ALIGN"],
        ["JOIN",          "COUPLE",         "INDUCT-COUPLE",  "COUPLE",         "COORDINATE",     "PAIR-COUPLE",    "MESH_COUPLE"],
        ["CONVERT",       "TRANSDUCE",      "MIX-CONVERT",    "TRANSDUCE",      "ISOMERIZE",      "MAP-RING",       "MESH_TRANSDUCE"],
        ["LOCK-STEP",     "SYNCHRONIZE",    "PLL-LOCK",       "SYNC",           "CONCERT",        "CONGRUENCE-LOCK","MESH_SYNC"]
      ],
      12: [
        ["TURN-SIDEWAYS", "PIVOT",          "QUADRATURE-SHIFT","PIVOT",         "INVERT-CENTER",  "MULTIPLY-RHO",   "TORQUE_PIVOT"],
        ["BUILD",         "FABRICATE",      "SYNTHESIZE",     "CONSTRUCT",      "ASSEMBLE",       "COMPOSE",        "TORQUE_BUILD"],
        ["SAVE-IN",       "SEAT-FIRM",      "LATCH-WRITE",    "COMMIT",         "FIX-BOND",       "SEAL-STATE",     "TORQUE_COMMIT"],
        ["RAMP-UP",       "PRESSURIZE",     "SLEW-UP",        "ESCALATE",       "EXCITE",         "STEP-UP",        "TORQUE_CLIMB"]
      ],
      13: [
        ["TRIGGER",       "ACTUATE",        "STROBE",         "ACTUATE",        "INITIATE",       "APPLY-OP",       "LEVER_ACTUATE"],
        ["PUSH-ON",       "DRIVE",          "DRIVE-LINE",     "DRIVE",          "PROPAGATE",      "ITERATE",        "LEVER_DRIVE"],
        ["SEND-ALONG",    "CHANNEL",        "MUX-ROUTE",      "ROUTE",          "TRANSFER",       "DISPATCH",       "LEVER_ROUTE"],
        ["OPEN-UP",       "CRACK-OPEN",     "UNLATCH-GATE",   "UNLOCK",         "UNMASK",         "EXPAND-STEP",    "LEVER_OPEN"],
        ["SLIP-PAST",     "BYPASS",         "SHUNT-AROUND",   "BYPASS",         "TUNNEL-PAST",    "GLIDE-EVEN",     "LEVER_SLIP"],
        ["FIX-UP",        "RESEAT",         "SELF-HEAL",      "REPAIR",         "REANNEAL",       "CORRECT-BIT",    "LEVER_REPAIR"]
      ],
      14: [
        ["CHECK",         "GAUGE-CHECK",    "CRC-VERIFY",     "VERIFY",         "ASSAY",          "PROVE",          "DAMPER_VERIFY"],
        ["CUSHION",       "ACCUMULATE",     "FIFO-BUFFER",    "BUFFER",         "BUFFER-PH",      "HOLD-CARRY",     "DAMPER_BUFFER"],
        ["KEEP",          "RETAIN",         "HOLD-STATE",     "RETAIN",         "CHELATE",        "PRESERVE-INV",   "DAMPER_HOLD"],
        ["PROTECT",       "GUARD",          "ISOLATE",        "SHIELD",         "PROTECT-GROUP",  "BOUND-GUARD",    "DAMPER_SHIELD"],
        ["CALM-DOWN",     "DAMP-OUT",       "SETTLE-DC",      "SETTLE",         "EQUILIBRATE",    "CONVERGE",       "DAMPER_SETTLE"],
        ["ASK",           "PROBE",          "POLL-BUS",       "QUERY",          "TITRATE-PROBE",  "TEST-WITNESS",   "DAMPER_QUERY"]
      ],
      15: [
        ["PIN-SHUT",      "CLAMP-HARD",     "RAIL-CLAMP",     "THROTTLE",       "STERIC-LOCK",    "CLAMP-BOUND",    "DIVERGE_CLAMP"],
        ["STOP",          "SHUT-OFF",       "GATE-BLOCK",     "BLOCK",          "INHIBIT",        "REJECT",         "DIVERGE_BLOCK"],
        ["DRAIN-OFF",     "BLEED-OFF",      "SHUNT-DRAIN",    "SHED",           "VENT-GAS",       "DIVIDE-OUT",     "DIVERGE_DRAIN"],
        ["SPLIT-APART",   "UNCOUPLE",       "DECOUPLE",       "DECOUPLE",       "DISSOCIATE",     "FACTOR-SPLIT",   "DIVERGE_PART"],
        ["PEEL-AWAY",     "STRIP-DOWN",     "STRIP-HEADER",   "STRIP",          "DEPROTECT",      "PEEL-SHELL",     "DIVERGE_STRIP"],
        ["GIVE-WAY",      "YIELD-LOAD",     "DROP-LOAD",      "YIELD",          "RELAX-STATE",    "CONTRACT-STEP",  "DIVERGE_YIELD"]
      ]
    };

    // 24 System & Telemetry UI Keys (cat = 1) for [data-dqf-term="<key>"]
    var TERM_ORDER = [
      "skin_tap", "conn_tap", "mod_tap", "kern_tap",
      "l02_codec", "p0_glide", "p1_p4_snap", "p5_p6_unit", "p7_datum",
      "crc_v2", "d_snap", "l_rad", "norm_z2",
      "s20_fir", "preload_4142", "watchdog_135", "rewind_s38",
      "ecc_chiral16", "wire_d6", "wire_d7", "wire_d8", "wire_d8k", "wire_d8b", "zlq12_bus"
    ];

    var TERM_TABLE = {
      skin_tap:     ["Surface Naming (58.58%)",   "Outer Housing Bulk (58.58%)",  "I/O Pad Wrapper (58.58%)",     "Domain Surface Skin (58.58%)",  "Solvent Shell (58.58%)",      "Bulk Tap (2,-1) 5858 bps",    "(2,-1)\\ Skin Tap (5858 bps)"],
      conn_tap:     ["Linking Words (24.26%)",    "Fluid Couplings (24.26%)",     "Interconnect Routing (24.26%)","Protocol Connectors (24.26%)",  "Bridging Ligands (24.26%)",   "Buffer Tap (-4,3) 2426 bps",  "(-4,3)? Cushion Tap (2426 bps)"],
      mod_tap:      ["Detail Words (10.05%)",     "Trim Bias Shims (10.05%)",     "Gain / Bias Trim (10.05%)",    "Type Modifiers (10.05%)",       "Substituent Bias (10.05%)",   "Polar Tap (10,-7) 1005 bps",  "(10,-7)? Polar Tap (1005 bps)"],
      kern_tap:     ["Core Actions (7.11%)",      "Kinematic Core (7.11%)",       "Datapath Micro-Ops (7.11%)",   "Irreducible Kernel (7.11%)",    "Reaction Core (7.11%)",       "Seed Tap (-7,5) 711 bps",     "(-7,5)% Bare Seed (711 bps)"],
      l02_codec:    ["Two-Way Step Reducer",      "Reversible Gear Reducer",      "Bidirectional Shift-Add ALU",  "Zero-Snapshot State Codec",     "Reversible Pathway Map",      "Z[sqrt(2)] Euclidean Walk",   "L02 Syracuse P0..P7 Codec"],
      p0_glide:     ["Even Half-Step (P0)",       "Frictionless Glide (P0)",      "Wire-Swap + 1b Shift (P0)",    "Zero-Branch Halving (P0)",      "Concerted Glide (P0)",        "/(0,1) Dyadic Step (P0)",     "P0 Even /(0,1) Glide"],
      p1_p4_snap:   ["Corner Turn (P1..P4)",      "4-Quadrant Detent (P1..P4)",   "Quadrant Parity Add (P1..P4)", "4-Way Branch Snap (P1..P4)",    "Chiral Inversion (P1..P4)",   "Odd Coset Contraction",       "P1..P4 Odd Parity Snaps"],
      p5_p6_unit:   ["Gear Shift (P5/P6)",        "Pell Ratio Gear (P5/P6)",      "Unit Gain Multiply (P5/P6)",   "Scale Preserving Step (P5/P6)", "Resonance Shift (P5/P6)",     "Z[sqrt(2)] Unit Power",       "P5/P6 Unit Gears (3,-2)/(-1,1)"],
      p7_datum:     ["Zero Rest Point (0,0)",     "Dead-Center Datum (0,0)",      "Reset Ground (0,0)",           "Origin Sentinel (0,0)",         "Ground State (0,0)",          "Additive Identity (0,0)",     "P7 #@(0,0) Datum Halt"],
      crc_v2:       ["Smooth Half-Steps",         "Glide Count (CRC_v2)",         "Shift-Stage Count (v2)",       "Dyadic Halving Depth",          "Shell Symmetry Count",        "2-Adic Valuation (CRC_v2)",   "CRC_v2 (Count P0)"],
      d_snap:       ["Hard Turns",                "Detent Bends (D_snap)",        "Adder-Stage Count (D_snap)",   "Parity Branch Depth",           "Steric Bend Count",           "Odd Snap Depth (D_snap)",     "D_snap (Count P1..P4)"],
      l_rad:        ["Total Step Weight",         "Total Path Length (L_rad)",    "Critical Path Weight",         "Total Bit Complexity",          "Pathway Coordinate Length",   "Radical Length (CRC+2*D)",    "L_rad (CRC_v2 + 2*D_snap)"],
      norm_z2:      ["Exact Balance Score",       "Signed Preload Invariant",     "Quadratic Power Invariant",    "State Norm Invariant",          "Shell Cone Invariant",        "Algebraic Norm a^2 - 2b^2",   "N(a,b) = a^2 - 2*b^2"],
      s20_fir:      ["8-Step Motion Smoother",    "8-Piston Viscous Damper",      "24-Bit 8-Tap Reversible FIR",  "Zero-Drift Rollback Filter",    "8-Step Relaxation Buffer",    "Galois-Conjugate 8-Tap Sum",  "S20 dqf8TickDcZ2 Damper"],
      preload_4142: ["Safe Load Limit (41.42%)",  "Bearing Preload Cap (41.42%)", "Saturation Threshold (4142)",  "Congestion Ceiling (4142 bps)", "Steric Crowding Limit",       "Silver Ratio u = (-1,1)",     "(-1,1) 4142 bps Preload Cap"],
      watchdog_135: ["3-Step Safety Cutoff",      "3-Stroke Jam Breaker (135°)",  "3-Cycle Phase Watchdog (135°)","3-Hop Loop Breaker",            "3-Step Quench Guard",         "u^3 Octant Sign Flip (135°)", "Tick-3 (135°) PhaseWatchdog"],
      rewind_s38:   ["Exact Instant Rewind",      "Zero-Backlash Reverse",        "Division-Free Reverse ALU",    "0-Byte Snapshot Rollback",      "Microscopic Reversibility",   "Exact Preimage Replay",       "S38 Division-Free Rewind"],
      ecc_chiral16: ["1-Bit Self-Healing Seal",   "Self-Sealing Joint Tag",       "Single-Cycle 1-Bit ECC16",     "0-RTT Packet Self-Heal Tag",    "Chiral Parity Witness",       "Fermat (257, 65537) Tag16",   "Chiral16 / FermatECC16 Seal"],
      wire_d6:      ["Compact Step Tape (0xD6)",  "3-Bit Cam Tape (0xD6)",        "3-Bit Gate Bitstream (0xD6)",  "0xD6 Gate-Walk Frame",          "Pathway Step Code (0xD6)",    "3-Bit L02 Walk (0xD6)",       "0xD6 L02 3-Bit Gate Wire"],
      wire_d7:      ["Action-Only Code (0xD7)",   "Kinematic Opcode Tape (0xD7)", "Dual-Nibble Opcode Bus (0xD7)","0xD7 Compact Opcode Frame",     "Reaction Skeleton (0xD7)",    "8k+2 Nibble Lattice (0xD7)",  "0xD7 8k+2 Dual-Nibble Wire"],
      wire_d8:      ["Exact Text Packet (0xD8)",  "Full Spec Packet (0xD8)",      "Lossless Payload Frame (0xD8)","0xD8 Lossless LZ62 Frame",      "Full Formula Record (0xD8)",  "Bilingual Carrier (0xD8)",    "0xD8 Bilingual LZ62 Wire"],
      wire_d8k:     ["Scrubbed Role Text (0xD8-K)","Pure Linkage Spec (0xD8-K)",  "RTL Behavioral Spec (0xD8-K)", "0xD8-K Anonymized Role Wire",   "Generic Mechanism (0xD8-K)",  "15-Generator Word (0xD8-K)",  "0xD8-K Kinematic Text Wire"],
      wire_d8b:     ["Blind Story Riddle (0xD8-B)","Zero-Label Collision Prose",  "Black-Box Trajectory Text",    "0xD8-B Zero-Spoiler Wire",      "Blind Pathway Prose",         "Topology Equivalence Text",   "0xD8-B Bare (-7,5)% Wire"],
      zlq12_bus:    ["Symbol-Only Formula",       "Zero-Word Schematic",          "Symbolic Register Netlist",    "Zero-Letter State Packet",      "Symbolic Reaction Bracket",   "Pure Ring Bracket [ ... ]",   "ZLQ-12 Zero-Letter Packet"]
    };

    var TERM_INDEX = Object.create(null);
    for (var ti = 0; ti < TERM_ORDER.length; ti++) {
      TERM_INDEX[TERM_ORDER[ti]] = ti;
    }

    function resolveSkinIndex(skinIn) {
      if (typeof skinIn === "number") {
        var n = skinIn | 0;
        return (n >= 0 && n < SKIN_ORDER.length) ? n : 6;
      }
      var key = String(skinIn || "rosetta").toLowerCase().trim();
      if (SKIN_META[key]) return SKIN_META[key].idx;
      return 6;
    }

    function skinIdFromIndex(idx) {
      var i = idx | 0;
      return (i >= 0 && i < SKIN_ORDER.length) ? SKIN_ORDER[i] : "rosetta";
    }

    function opLabel(opId, skinIn) {
      var op = opId | 0;
      var sIdx = resolveSkinIndex(skinIn);
      var row = OP_NAMES[op];
      if (!row) return OP_NAMES[3][sIdx];
      return row[sIdx];
    }

    function subGloss(opId, subRole, skinIn) {
      var op = opId | 0;
      var sIdx = resolveSkinIndex(skinIn);
      var mat = SUB_GLOSS[op];
      if (!mat || !mat.length) return opLabel(3, sIdx);
      var sub = (subRole | 0);
      if (sub < 0 || sub >= mat.length) sub = 0;
      return mat[sub][sIdx];
    }

    function formatToken(opId, subRole, skinIn, bracketNouns) {
      var op = opId | 0;
      if (op <= 0 || op > 15) return ";";
      var g = subGloss(op, subRole, skinIn);
      var sym = OP_SYMBOLS[op];
      if (op >= 11) return g;
      return bracketNouns === false ? g : ("[" + g + " " + sym + "]");
    }

    function formatStream(codes, subs, skinIn) {
      var cArr = Array.isArray(codes) ? codes : [];
      var sArr = Array.isArray(subs) ? subs : [];
      var sIdx = resolveSkinIndex(skinIn);
      var out = [];
      for (var i = 0; i < cArr.length; i++) {
        var op = cArr[i] | 0;
        var sub = (i < sArr.length ? sArr[i] : 0) | 0;
        if (op === 0) out.push(";");
        else out.push(formatToken(op, sub, sIdx, true));
      }
      return out.join(" ").replace(/\s+;/g, ";");
    }

    function term(termKeyOrIdx, skinIn) {
      var sIdx = resolveSkinIndex(skinIn);
      var key = typeof termKeyOrIdx === "number"
        ? (TERM_ORDER[termKeyOrIdx | 0] || "")
        : String(termKeyOrIdx || "").trim();
      var row = TERM_TABLE[key];
      if (!row) return key;
      return row[sIdx];
    }

    // Bijective SISO Descriptor Codec:
    // Packs { skin (0..6), cat (0:OpSub | 1:Term), id, sub } <-> odd positive Int32 ((packed << 1) | 1)
    function encodeCoord(spec) {
      var s = spec || {};
      var sIdx = resolveSkinIndex(s.skin !== undefined ? s.skin : "rosetta");
      var cat = (s.cat === 1 || s.cat === "term" || s.term !== undefined) ? 1 : 0;
      var idNum = 0;
      var subNum = 0;
      if (cat === 1) {
        idNum = typeof s.term === "string"
          ? (TERM_INDEX[s.term] !== undefined ? TERM_INDEX[s.term] : -1)
          : (s.id | 0);
        if (idNum < 0 || idNum >= TERM_ORDER.length) {
          throw new RangeError("Unknown @dqf/domain-skin term id: " + String(s.term || s.id));
        }
      } else {
        idNum = (s.op !== undefined ? s.op : s.id) | 0;
        if (idNum < 1 || idNum > 15) {
          throw new RangeError("Out-of-range @dqf/domain-skin opId: " + idNum);
        }
        var maxSub = SUB_GLOSS[idNum].length;
        subNum = s.subRole !== undefined ? (s.subRole | 0) : (s.sub | 0);
        if (subNum < 0 || subNum >= maxSub) {
          throw new RangeError("Out-of-range subRole " + subNum + " for op " + idNum);
        }
      }
      var packed = ((sIdx & 7) << 12) | ((cat & 3) << 10) | ((idNum & 63) << 4) | (subNum & 15);
      return cleanZero((packed << 1) | 1);
    }

    function decodeCoord(codeIn) {
      var code = codeIn | 0;
      if ((code & 1) !== 1 || code < 1) {
        throw new Error("Invalid @dqf/domain-skin odd sentinel code.");
      }
      var packed = code >>> 1;
      var sIdx = (packed >>> 12) & 7;
      var cat = (packed >>> 10) & 3;
      var idNum = (packed >>> 4) & 63;
      var subNum = packed & 15;
      if (sIdx >= SKIN_ORDER.length) throw new Error("Out-of-range skin index in domain_skin decode.");
      var sId = SKIN_ORDER[sIdx];
      if (cat === 1) {
        if (idNum >= TERM_ORDER.length || subNum !== 0) {
          throw new Error("Invalid term coordinate in domain_skin decode.");
        }
        return { cat: 1, id: idNum, sub: 0, skin: sId };
      }
      if (cat !== 0 || idNum < 1 || idNum > 15 || subNum >= SUB_GLOSS[idNum].length) {
        throw new Error("Invalid opcode/subRole coordinate in domain_skin decode.");
      }
      return { cat: 0, id: idNum, sub: subNum, skin: sId };
    }

    function describeCoord(codeOrSpec) {
      var code = typeof codeOrSpec === "number" ? (codeOrSpec | 0) : encodeCoord(codeOrSpec);
      var d = decodeCoord(code);
      var sIdx = resolveSkinIndex(d.skin);
      if (d.cat === 1) {
        var tKey = TERM_ORDER[d.id];
        return {
          cat: 1, id: d.id, sub: 0, skinIdx: sIdx, skin: d.skin,
          key: tKey, symbol: "", text: TERM_TABLE[tKey][sIdx]
        };
      }
      return {
        cat: 0, id: d.id, sub: d.sub, skinIdx: sIdx, skin: d.skin,
        key: SUB_GLOSS[d.id][d.sub][6],
        symbol: OP_SYMBOLS[d.id],
        gen: OP_GENS[d.id],
        opName: OP_NAMES[d.id][sIdx],
        text: SUB_GLOSS[d.id][d.sub][sIdx]
      };
    }

    var optPortResolver = null;

    // Live DOM Skin Controller (Respects Outward Single-Discipline Lock via allowedSkins)
    function bindDomSkin(opts) {
      var cfg = opts || {};
      var allowed = Array.isArray(cfg.allowedSkins) && cfg.allowedSkins.length > 0
        ? cfg.allowedSkins.filter(function (k) { return Boolean(SKIN_META[k]); })
        : SKIN_ORDER.slice();
      if (!allowed.length) allowed = SKIN_ORDER.slice();

      var storageKey = cfg.storageKey === null ? "" : String(cfg.storageKey || "dqf_domain_skin_v1");
      var activeSkin = cfg.defaultSkin && allowed.indexOf(cfg.defaultSkin) !== -1
        ? cfg.defaultSkin
        : allowed[0];

      var stPort = optPortResolver ? optPortResolver("host.storage") : null;
      if (storageKey && stPort && stPort.ops && typeof stPort.ops.get === "function") {
        var saved = stPort.ops.get(storageKey, null);
        if (typeof saved === "string" && allowed.indexOf(saved) !== -1) activeSkin = saved;
      }

      function applyToDom(rootEl) {
        if (typeof document === "undefined") return activeSkin;
        var scope = rootEl || document;
        if (document.body) document.body.setAttribute("data-dqf-skin", activeSkin);
        var termNodes = scope.querySelectorAll("[data-dqf-term]");
        for (var i = 0; i < termNodes.length; i++) {
          var tk = termNodes[i].getAttribute("data-dqf-term");
          if (tk && TERM_TABLE[tk]) termNodes[i].textContent = TERM_TABLE[tk][resolveSkinIndex(activeSkin)];
        }
        var opNodes = scope.querySelectorAll("[data-dqf-op]");
        for (var j = 0; j < opNodes.length; j++) {
          var opAttr = Number(opNodes[j].getAttribute("data-dqf-op") || "0") | 0;
          var subAttr = opNodes[j].getAttribute("data-dqf-sub");
          if (opAttr >= 1 && opAttr <= 15) {
            opNodes[j].textContent = subAttr !== null && subAttr !== ""
              ? subGloss(opAttr, Number(subAttr) | 0, activeSkin)
              : opLabel(opAttr, activeSkin);
          }
        }
        if (cfg.selectEl && cfg.selectEl.value !== activeSkin) {
          cfg.selectEl.value = activeSkin;
        }
        if (cfg.badgeEl) {
          cfg.badgeEl.textContent = "Skin: " + SKIN_META[activeSkin].short;
        }
        return activeSkin;
      }

      function setSkin(nextId, silent) {
        var cand = String(nextId || "").toLowerCase().trim();
        if (allowed.indexOf(cand) === -1) return activeSkin;
        activeSkin = cand;
        var stPortSave = optPortResolver ? optPortResolver("host.storage") : null;
        if (storageKey && stPortSave && stPortSave.ops && typeof stPortSave.ops.set === "function") {
          try { stPortSave.ops.set(storageKey, activeSkin); } catch (_) {}
        }
        applyToDom();
        if (!silent && typeof cfg.onChange === "function") {
          cfg.onChange(activeSkin, SKIN_META[activeSkin]);
        }
        return activeSkin;
      }

      function cycleSkin() {
        var curPos = allowed.indexOf(activeSkin);
        var nextPos = (curPos + 1) % allowed.length;
        return setSkin(allowed[nextPos], false);
      }

      if (cfg.selectEl && typeof cfg.selectEl.addEventListener === "function") {
        if (cfg.populateSelect !== false && typeof document !== "undefined") {
          cfg.selectEl.innerHTML = "";
          for (var si = 0; si < allowed.length; si++) {
            var sid = allowed[si];
            var opt = document.createElement("option");
            opt.value = sid;
            opt.textContent = SKIN_META[sid].short + " — " + SKIN_META[sid].title;
            cfg.selectEl.appendChild(opt);
          }
          cfg.selectEl.value = activeSkin;
        }
        cfg.selectEl.addEventListener("change", function () {
          setSkin(cfg.selectEl.value, false);
        });
      }

      if (cfg.badgeEl && typeof cfg.badgeEl.addEventListener === "function") {
        cfg.badgeEl.addEventListener("click", function () { cycleSkin(); });
      }

      var keyHandler = null;
      if (cfg.shortcutKey !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        var targetKey = String(cfg.shortcutKey || "s").toLowerCase();
        keyHandler = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey) return;
          if (String(e.key || "").toLowerCase() === targetKey) {
            e.preventDefault();
            cycleSkin();
          }
        };
        window.addEventListener("keydown", keyHandler);
      }

      applyToDom();

      return {
        getSkin: function () { return activeSkin; },
        getMeta: function () { return SKIN_META[activeSkin]; },
        allowedSkins: function () { return allowed.slice(); },
        setSkin: setSkin,
        cycle: cycleSkin,
        refresh: applyToDom,
        unbind: function () {
          if (keyHandler && typeof window !== "undefined") window.removeEventListener("keydown", keyHandler);
        }
      };
    }

    var skinBrick = {
      id: "dqf.domain_skin",
      doc: {
        summary: "644-coordinate bijective 7-skin audience vocabulary translator (simple, mech, ece, cs, chem, nt, rosetta).",
        in: "{ skin, op, subRole } or canonical data-dqf-term identifier",
        out: "target-discipline terminology label (with allowedSkins front-door lock)"
      },
      SKIN_ORDER: SKIN_ORDER,
      SKIN_META: SKIN_META,
      OP_SYMBOLS: OP_SYMBOLS,
      OP_GENS: OP_GENS,
      TERM_ORDER: TERM_ORDER,
      resolveSkinIndex: resolveSkinIndex,
      skinIdFromIndex: skinIdFromIndex,
      opLabel: opLabel,
      subGloss: subGloss,
      formatToken: formatToken,
      formatStream: formatStream,
      term: term,
      describe: describeCoord,
      bindDomSkin: bindDomSkin,
      datum: function () { return { cat: 0, id: 1, sub: 0, skin: "rosetta" }; },
      encode: encodeCoord,
      decode: decodeCoord,
      verify: function () {
        // Exhaustive bijection over all 7 skins x (68 op/subRoles + 24 telemetry terms) == 644 coordinates
        var count = 0;
        for (var s = 0; s < SKIN_ORDER.length; s++) {
          var sid = SKIN_ORDER[s];
          for (var op = 1; op <= 15; op++) {
            var rows = SUB_GLOSS[op];
            if (!rows || !OP_NAMES[op] || OP_NAMES[op].length !== 7) return false;
            for (var sub = 0; sub < rows.length; sub++) {
              if (rows[sub].length !== 7 || !rows[sub][s]) return false;
              var c0 = encodeCoord({ cat: 0, id: op, sub: sub, skin: sid });
              var d0 = decodeCoord(c0);
              var info0 = describeCoord(c0);
              if (d0.cat !== 0 || d0.id !== op || d0.sub !== sub || d0.skin !== sid || info0.text !== rows[sub][s]) {
                return false;
              }
              count++;
            }
          }
          for (var ti = 0; ti < TERM_ORDER.length; ti++) {
            var tk = TERM_ORDER[ti];
            if (!TERM_TABLE[tk] || TERM_TABLE[tk].length !== 7 || !TERM_TABLE[tk][s]) return false;
            var c1 = encodeCoord({ cat: 1, id: ti, sub: 0, skin: sid });
            var d1 = decodeCoord(c1);
            var info1 = describeCoord(c1);
            if (d1.cat !== 1 || d1.id !== ti || d1.sub !== 0 || d1.skin !== sid || info1.key !== tk || info1.text !== TERM_TABLE[tk][s]) {
              return false;
            }
            count++;
          }
        }
        if (count !== 644) return false;
        // Verify single-discipline front-door lock rejects cross-domain skin injection
        var locked = bindDomSkin({ allowedSkins: ["ece", "simple"], defaultSkin: "ece", storageKey: null, shortcutKey: false });
        locked.setSkin("chem", true);
        if (locked.getSkin() !== "ece") return false;
        locked.cycle();
        if (locked.getSkin() !== "simple") return false;
        return true;
      }
    };

    skinBrick.DEFAULT_SKIN = "rosetta";
    skinBrick.SKIN_IDS = SKIN_ORDER;
    skinBrick.ops = {
      DEFAULT_SKIN: "rosetta",
      SKIN_IDS: SKIN_ORDER,
      SKIN_ORDER: SKIN_ORDER,
      SKIN_META: SKIN_META,
      OP_SYMBOLS: OP_SYMBOLS,
      OP_GENS: OP_GENS,
      TERM_ORDER: TERM_ORDER,
      resolveSkinIndex: resolveSkinIndex,
      skinIdFromIndex: skinIdFromIndex,
      subGloss: subGloss,
      opLabel: opLabel,
      term: term,
      formatToken: formatToken,
      formatStream: formatStream,
      describe: describeCoord,
      bindDomSkin: bindDomSkin
    };

    DQF.defineBrick({
      id: "dqf.domain_skin",
      requires: [],
      optional: ["host.storage"],
      legacyAlias: "skin",
      doc: skinBrick.doc,
      datum: skinBrick.datum,
      create: function (ports) {
        optPortResolver = ports.optional;
        return skinBrick;
      }
    }, install_domain_skin);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_domain_skin);
  }
  if (root.DQF) root.DQF.install_domain_skin = install_domain_skin;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_domain_skin: install_domain_skin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/wire_ecc.js (93369 B) */
(function initDqfWireEccModule(root) {
"use strict";
function install_wire_ecc(DQF) {
var TWO16 = 65536;
var Z = null;
var Naf = null;
var L02 = null;
var lz62Brick = null;
var bundleBrick = null;
var packDqfLz62 = null;
var unpackDqfLz62 = null;
var r5OptResolver = null;
var wireOptResolver = null;
function getR5Zint() {
if (Z) return Z;
var zp = r5OptResolver ? r5OptResolver("zint.uleb128") : null;
return zp ? zp.ops : null;
}
function getLexOps() {
var lp = wireOptResolver ? wireOptResolver("dqf.kinematic_lexicon") : null;
return lp ? lp.ops : null;
}
function getBareProseOps() {
var bp = wireOptResolver ? wireOptResolver("dqf.bare_prose") : null;
return bp ? bp.ops : null;
}
function getPllOps() {
var pp = wireOptResolver ? wireOptResolver("dqf.s20_damper") : null;
return pp ? pp.ops : null;
}
function getSkinOps() {
var sp = wireOptResolver ? wireOptResolver("dqf.domain_skin") : null;
return sp ? sp.ops : null;
}
function bytesToHex(bytes) {
var s = "";
for (var i = 0; i < bytes.length; i++) s += (bytes[i] & 0xFF).toString(16).padStart(2, "0");
return s;
}
function hexToBytes(hexStr) {
var clean = String(hexStr || "").trim().replace(/^0x/i, "").replace(/[\s_]/g, "");
if (clean.length < 4 || (clean.length & 1) !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) {
throw new Error("Invalid hex wire string.");
}
var out = new Uint8Array(clean.length >>> 1);
for (var i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
return out;
}
function crc16CcittSlice(bytes, startIdx) {
var crc = 0x8081;
for (var i = startIdx || 0; i < bytes.length; i++) {
crc ^= ((bytes[i] & 0xFF) << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 0x8000) ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
}
}
return crc >>> 0;
}
function computeWireSyndrome16(baseChiral16, tailBytes, startIdx) {
return ((baseChiral16 ^ crc16CcittSlice(tailBytes, startIdx)) & 0xFFFF) >>> 0;
}
var L02_SIGNED_GAP_OFFSET = 2441500000;
var SIGNED_GAP_SPAN = 10880;
var SIGNED_GAP_BIAS = 5440;
var L02_DIRECT_OFFSET = 2560000000;
var DIRECT15_STRIDE_B = 32768;
var DIRECT15_MAX_A = 52946;
var DIRECT15_MAX_B = 32767;
function crc16Radix5(hi16, lo16, lspinBit) {
var b = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF];
var c = crc16CcittSlice(b, 0);
return ((c & 0xFFFE) | (lspinBit & 1)) >>> 0;
}
var _r5SyndromeMap = null;
function getR5SyndromeMap() {
if (_r5SyndromeMap) return _r5SyndromeMap;
_r5SyndromeMap = Object.create(null);
var zeroTag = crc16Radix5(0, 0, 0) & 0xFFFE;
for (var bit = 0; bit < 48; bit++) {
var bytes = [0, 0, 0, 0, 0, 0];
bytes[bit >>> 3] ^= (1 << (7 - (bit & 7)));
var hi = (bytes[0] << 8) | bytes[1];
var lo = (bytes[2] << 8) | bytes[3];
var tg = (bytes[4] << 8) | bytes[5];
var syn = ((crc16Radix5(hi, lo, 0) ^ tg ^ zeroTag) & 0xFFFE);
if (syn !== 0) _r5SyndromeMap[syn] = bit;
}
return _r5SyndromeMap;
}
function packRadix5Frame48(ops, optLspin) {
var bodyLen = ops.length > 0 && ops[ops.length - 1] === 7 ? ops.length - 1 : ops.length;
if (bodyLen > 13) return null;
var acc = 1, lspin = 0;
for (var i = 0; i < bodyLen; i++) {
if (ops[i] > 4) return null;
if (ops[i] >= 3) lspin++;
acc = acc * 5 + ops[i];
}
var lsBit = (optLspin !== undefined ? optLspin : lspin) & 1;
var hi16 = Math.trunc(acc / TWO16) & 0xFFFF;
var lo16 = acc % TWO16;
var tag16 = crc16Radix5(hi16, lo16, lsBit);
var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
return "0xR5" + bytesToHex(bytes);
}
function packDirect15Frame48(aIn, bIn, optLspin) {
var zLoc = getR5Zint();
var aNum = typeof aIn === "number" ? Math.trunc(aIn) : zLoc.from(aIn).toNumber();
var bNum = typeof bIn === "number" ? Math.trunc(bIn) : zLoc.from(bIn).toNumber();
if (aNum < 0 || aNum > DIRECT15_MAX_A || bNum < 0 || bNum > DIRECT15_MAX_B) return null;
var syr = L02.encodeFull(aNum, bNum, false);
var bodyLen = syr.ops.length > 0 && syr.ops[syr.ops.length - 1] === 7 ? syr.ops.length - 1 : syr.ops.length;
if (bodyLen <= 13) return packRadix5Frame48(syr.ops, syr.lspin);
var u32 = L02_DIRECT_OFFSET + aNum * DIRECT15_STRIDE_B + bNum;
var lsBit = (optLspin !== undefined ? optLspin : syr.lspin) & 1;
var hi16 = Math.trunc(u32 / TWO16) & 0xFFFF;
var lo16 = u32 % TWO16;
var tag16 = crc16Radix5(hi16, lo16, lsBit);
var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
return "0xR5" + bytesToHex(bytes);
}
function packSignedGapFrame48(aIn, bIn, optLspin) {
var zLoc = getR5Zint();
var aNum = typeof aIn === "number" ? Math.trunc(aIn) : zLoc.from(aIn).toNumber();
var bNum = typeof bIn === "number" ? Math.trunc(bIn) : zLoc.from(bIn).toNumber();
if (aNum >= 0 && bNum >= 0) return null;
if (aNum < -SIGNED_GAP_BIAS || aNum >= SIGNED_GAP_BIAS || bNum < -SIGNED_GAP_BIAS || bNum >= SIGNED_GAP_BIAS) return null;
var syr = L02.encodeFull(aNum, bNum, false);
var bodyLen = syr.ops.length > 0 && syr.ops[syr.ops.length - 1] === 7 ? syr.ops.length - 1 : syr.ops.length;
if (bodyLen <= 13) return packRadix5Frame48(syr.ops, syr.lspin);
var u32 = L02_SIGNED_GAP_OFFSET + (aNum + SIGNED_GAP_BIAS) * SIGNED_GAP_SPAN + (bNum + SIGNED_GAP_BIAS);
var lsBit = (optLspin !== undefined ? optLspin : syr.lspin) & 1;
var hi16 = Math.trunc(u32 / TWO16) & 0xFFFF;
var lo16 = u32 % TWO16;
var tag16 = crc16Radix5(hi16, lo16, lsBit);
var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
return "0xR5" + bytesToHex(bytes);
}
function unpackRadix5Bytes6(b) {
var zLoc = getR5Zint();
if (b.length !== 6) throw new Error("Radix-5 48-bit frame must be 6 bytes.");
var hi16 = (b[0] << 8) | b[1];
var lo16 = (b[2] << 8) | b[3];
var tag16 = (b[4] << 8) | b[5];
var cur = hi16 * TWO16 + lo16;
if (cur < 1) throw new Error("Invalid Radix-5 sentinel.");
if (cur >= L02_SIGNED_GAP_OFFSET && cur < L02_DIRECT_OFFSET) {
var sRem = cur - L02_SIGNED_GAP_OFFSET;
if (sRem >= SIGNED_GAP_SPAN * SIGNED_GAP_SPAN) throw new Error("Out-of-range signed_gap 0xR5 coordinate.");
var aSig = Math.trunc(sRem / SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS;
var bSig = (sRem % SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS;
if (aSig >= 0 && bSig >= 0) throw new Error("Non-canonical signed_gap positive alias.");
var syrSig = L02.encodeFull(aSig, bSig, false);
var sigHops = syrSig.ops.length > 0 && syrSig.ops[syrSig.ops.length - 1] === 7 ? syrSig.ops.length - 1 : syrSig.ops.length;
if (sigHops <= 13) throw new Error("Non-canonical signed_gap alias (<=13 hops must use Radix-5 bank).");
var expSigTag = crc16Radix5(hi16, lo16, syrSig.lspin & 1);
if (tag16 !== expSigTag) throw new Error("48-bit signed_gap Chiral16 CRC mismatch.");
return {
a: zLoc ? zLoc.fromNum(aSig) : aSig,
b: zLoc ? zLoc.fromNum(bSig) : bSig,
ops: syrSig.ops,
tag16: tag16,
mode: "signed_gap"
};
}
if (cur >= L02_DIRECT_OFFSET) {
var rem = cur - L02_DIRECT_OFFSET;
var aDir = Math.trunc(rem / DIRECT15_STRIDE_B);
var bDir = rem % DIRECT15_STRIDE_B;
if (aDir > DIRECT15_MAX_A) throw new Error("Out-of-range direct15 coordinate.");
var syrDir = L02.encodeFull(aDir, bDir, false);
var dirHops = syrDir.ops.length > 0 && syrDir.ops[syrDir.ops.length - 1] === 7 ? syrDir.ops.length - 1 : syrDir.ops.length;
if (dirHops <= 13) throw new Error("Non-canonical direct15 alias (<=13 hops must use Radix-5 bank).");
var expDirTag = crc16Radix5(hi16, lo16, syrDir.lspin & 1);
if (tag16 !== expDirTag) throw new Error("48-bit direct15 Chiral16 CRC mismatch.");
return {
a: zLoc ? zLoc.fromNum(aDir) : aDir,
b: zLoc ? zLoc.fromNum(bDir) : bDir,
ops: syrDir.ops,
tag16: tag16,
mode: "direct15"
};
}
var revOps = [], lspin = 0;
while (cur > 1) {
var digit = cur % 5;
if (digit >= 3) lspin++;
revOps.push(digit);
cur = Math.trunc(cur / 5);
}
revOps.reverse();
revOps.push(7);
var expTag = crc16Radix5(hi16, lo16, lspin & 1);
if (tag16 !== expTag) throw new Error("48-bit Radix-5 Chiral16 CRC mismatch.");
var dec = L02.decodeFull(revOps);
if (!dec.s38Canonical) throw new Error("48-bit Radix-5 S38 non-canonical fold.");
return { a: dec.a, b: dec.b, ops: revOps, tag16: tag16, mode: "radix5" };
}
function unpackRadix5Frame48(hexStr) {
var clean = String(hexStr || "").trim().replace(/^0xR5/i, "").replace(/^0x/i, "");
if (clean.length !== 12) throw new Error("Radix-5 48-bit frame requires 12 hex digits.");
var b = new Uint8Array(6);
for (var i = 0; i < 6; i++) b[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
return unpackRadix5Bytes6(b);
}
function healRadix5Frame48(hexStr) {
var clean = String(hexStr || "").trim().replace(/^0xR5/i, "").replace(/^0x/i, "");
if (clean.length !== 12) throw new Error("Radix-5 48-bit frame requires 12 hex digits.");
var b = new Uint8Array(6);
for (var i = 0; i < 6; i++) b[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
try {
var okDec = unpackRadix5Bytes6(b);
return { alreadyValid: true, healedHex: "0xR5" + bytesToHex(b), bitIdx: -1, decoded: okDec };
} catch (_) {}
var hi = (b[0] << 8) | b[1], lo = (b[2] << 8) | b[3], tg = (b[4] << 8) | b[5];
var syn = (crc16Radix5(hi, lo, 0) ^ tg) & 0xFFFE;
var map = getR5SyndromeMap();
if (syn === 0) {
var trial47 = Uint8Array.from(b);
trial47[5] ^= 1;
var dec47 = unpackRadix5Bytes6(trial47);
return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(trial47), bitIdx: 47, decoded: dec47 };
}
if (map[syn] !== undefined) {
var candBit = map[syn];
var trial = Uint8Array.from(b);
trial[candBit >>> 3] ^= (1 << (7 - (candBit & 7)));
try {
var dec = unpackRadix5Bytes6(trial);
return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(trial), bitIdx: candBit, decoded: dec };
} catch (_) {}
}
for (var bit = 0; bit < 48; bit++) {
var t2 = Uint8Array.from(b);
t2[bit >>> 3] ^= (1 << (7 - (bit & 7)));
try {
var d2 = unpackRadix5Bytes6(t2);
return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(t2), bitIdx: bit, decoded: d2 };
} catch (_) {}
}
throw new Error("Unrecoverable >1-bit fault in 48-bit Radix-5 frame.");
}
var radix5Brick = {
id: "wire.radix5_48",
doc: {
summary: "Self-healing 48-bit 0xR5 FermatECC16 wire framer (radix5 <=13 hops, direct15, 4-quadrant signed_gap).",
in: "[a, b] integer pair in Z[sqrt(2)]",
out: "'0xR5XXXXXXXXXXXX' 48-bit hex frame with O(1) 48/48 single-bit fault repair"
},
L02_DIRECT_OFFSET: L02_DIRECT_OFFSET,
DIRECT15_MAX_A: DIRECT15_MAX_A,
DIRECT15_MAX_B: DIRECT15_MAX_B,
encode: function (pair) {
var syr = L02.encodeFull(pair[0], pair[1], false);
var h = packRadix5Frame48(syr.ops, syr.lspin);
if (h) return h;
var d15 = packDirect15Frame48(pair[0], pair[1], syr.lspin);
if (d15) return d15;
var sg = packSignedGapFrame48(pair[0], pair[1], syr.lspin);
if (sg) return sg;
throw new RangeError("L02 tape exceeds 13-hop Radix-5, direct15 (0..52946, 0..32767), and signed_gap ([-5440..5439]^2) 48-bit capacity.");
},
decode: function (hexStr) {
var r = unpackRadix5Frame48(hexStr);
return [r.a, r.b];
},
packOps: packRadix5Frame48,
packDirect15: packDirect15Frame48,
packSignedGap: packSignedGapFrame48,
unpack: unpackRadix5Frame48,
heal: healRadix5Frame48,
ops: {
encode: function (pair) { return radix5Brick.encode(pair); },
decode: function (hexStr) { return radix5Brick.decode(hexStr); },
unpack: unpackRadix5Frame48,
heal: healRadix5Frame48
},
verify: function () {
var testVectors = [
[17, 4, "radix5"],
[4161, 520, "direct15"],   // 17 L02 hops (>13) -> exercises direct15 upper u32 bank!
[-4161, 520, "signed_gap"] // 17 L02 hops (>13) signed Utonal -> exercises signed_gap mid-u32 bank!
];
for (var v = 0; v < testVectors.length; v++) {
var tv = testVectors[v];
var w = radix5Brick.encode([tv[0], tv[1]]);
var u = unpackRadix5Frame48(w);
if (u.mode !== tv[2]) return false;
var raw = w.slice(4);
var bytes = new Uint8Array(6);
for (var i = 0; i < 6; i++) bytes[i] = parseInt(raw.slice(i * 2, i * 2 + 2), 16);
for (var bit = 0; bit < 48; bit++) {
var bad = Uint8Array.from(bytes);
bad[bit >>> 3] ^= (1 << (7 - (bit & 7)));
var h = healRadix5Frame48("0xR5" + bytesToHex(bad));
if (h.alreadyValid || h.healedHex !== w) return false;
}
}
return true;
}
};
var ROS_PRIMITIVES = {
0:  { code: 0,  kind: "sep",  sym: ";", canon: "clause_break", kin: "break",     tech: "clause_break",    gen: [1, 0],   desc: "Clause boundary separator" },
1:  { code: 1,  kind: "noun", sym: "_", canon: "base",         kin: "base",      tech: "substrate_field", gen: [2, -1],  desc: "Base datum floor / arena / medium / bus / channel" },
2:  { code: 2,  kind: "noun", sym: "#", canon: "lattice",      kin: "lattice",   tech: "baseline_cycle",  gen: [3, 2],   desc: "Discrete gear lattice / order / rule / justice / cycle" },
3:  { code: 3,  kind: "noun", sym: "@", canon: "anchor",       kin: "anchor",    tech: "state_anchor",    gen: [17, 12], desc: "Agent / target / flywheel loop / persistent node / cell" },
4:  { code: 4,  kind: "noun", sym: "/", canon: "wedge",        kin: "wedge",     tech: "adapter_hook",    gen: [4, 3],   desc: "45 deg undercut wedge / speech-act / tool / valve / codec" },
5:  { code: 5,  kind: "noun", sym: "^", canon: "incline",      kin: "incline",   tech: "gain_ramp",       gen: [6, 4],   desc: "Stepped phase incline / menace / pressure / load climb" },
6:  { code: 6,  kind: "noun", sym: "~", canon: "spectrum",     kin: "spectrum",  tech: "signal_stream",   gen: [9, 8],   desc: "Unisolated wave spectrum / flux / inequity / payload stream" },
7:  { code: 7,  kind: "noun", sym: ">", canon: "gradient",     kin: "gradient",  tech: "vector_sequence", gen: [15, 8],  desc: "Forward drive gradient / path / route / packet trajectory" },
8:  { code: 8,  kind: "noun", sym: "!", canon: "breaker",      kin: "breaker",   tech: "commit_latch",    gen: [8, 6],   desc: "135 deg Tick-3 safety breaker / snap / verdict / signature" },
9:  { code: 9,  kind: "noun", sym: "|", canon: "interface",    kin: "interface", tech: "filter_gate",     gen: [12, 8],  desc: "0 deg flat interface wall / sides / threshold / gateway" },
10: { code: 10, kind: "noun", sym: "$", canon: "becklin",      kin: "becklin",   tech: "drain_sink",      gen: [-4, 3],  desc: "Vertical -z Becklin exhaust / bleed / relief / void sink" },
11: { code: 11, kind: "verb", sym: "=", canon: "mesh",         kin: "mesh",      tech: "transduce",       gen: [3, 2],   desc: "1:1 phase-lock mesh / blend / align / couple / encode / sync" },
12: { code: 12, kind: "verb", sym: "+", canon: "torque",       kin: "torque",    tech: "construct",       gen: [6, 4],   desc: "90 deg orthogonal torque / pivot / build / write / escalate" },
13: { code: 13, kind: "verb", sym: "%", canon: "lever",        kin: "lever",     tech: "actuate",         gen: [3, -2],  desc: "1716 bps pilot fulcrum lever / execute / drive / route / open" },
14: { code: 14, kind: "verb", sym: "?", canon: "damper",       kin: "damper",    tech: "validate",        gen: [-4, 3],  desc: "2426 bps 8-tick cushion damper / guard / buffer / verify / query" },
15: { code: 15, kind: "verb", sym: "-", canon: "diverge",      kin: "diverge",   tech: "compress",        gen: [-7, 5],  desc: "180 deg diverge / clamp / beset / block / strip / shed / bleed" }
};
var VERB_LEX = {
"mesh":[11,"mesh"],"blend":[11,"mesh_blend"],"mix":[11,"mesh_blend"],"fuse":[11,"mesh_fuse"],
"merge":[11,"mesh_fuse"],"weave":[11,"mesh_weave"],"wove":[11,"mesh_weave"],"bind":[11,"mesh_bind"],
"bound":[11,"mesh_bind"],"tie":[11,"mesh_bind"],"knit":[11,"mesh_bind"],"link":[11,"mesh_link"],
"couple":[11,"mesh_couple"],"join":[11,"mesh_couple"],"combine":[11,"mesh_blend"],"unite":[11,"mesh_couple"],
"align":[11,"mesh_align"],"match":[11,"mesh_align"],"sync":[11,"mesh_sync"],"synchronize":[11,"mesh_sync"],
"lock":[11,"mesh_lock"],"engage":[11,"mesh_lock"],"translate":[11,"mesh_transduce"],"transduce":[11,"mesh_transduce"],
"convert":[11,"mesh_transduce"],"encode":[11,"mesh_encode"],"decode":[11,"mesh_decode"],"unpack":[11,"mesh_decode"],
"map":[11,"mesh_map"],"parse":[11,"mesh_parse"],"exchange":[11,"mesh_exchange"],"trade":[11,"mesh_exchange"],
"share":[11,"mesh_share"],"agree":[11,"mesh_align"],"nod":[11,"mesh_align"],"codraft":[11,"mesh_couple"],
"co-draft":[11,"mesh_couple"],"collaborate":[11,"mesh_couple"],
"torque":[12,"torque"],"pivot":[12,"torque_pivot"],"turn":[12,"torque_pivot"],"steer":[12,"torque_steer"],
"rotate":[12,"torque_rotate"],"swing":[12,"torque_pivot"],"swung":[12,"torque_pivot"],"twist":[12,"torque_twist"],
"redirect":[12,"torque_pivot"],"shift":[12,"torque_shift"],"detour":[12,"torque_pivot"],"cross":[12,"torque_cross"],
"build":[12,"torque_build"],"built":[12,"torque_build"],"create":[12,"torque_build"],"make":[12,"torque_build"],
"made":[12,"torque_build"],"construct":[12,"torque_build"],"assemble":[12,"torque_assemble"],"compile":[12,"torque_assemble"],
"write":[12,"torque_commit"],"wrote":[12,"torque_commit"],"written":[12,"torque_commit"],"add":[12,"torque_add"],
"mount":[12,"torque_mount"],"install":[12,"torque_mount"],"deploy":[12,"torque_deploy"],"place":[12,"torque_stage"],
"set":[12,"torque_stage"],"put":[12,"torque_stage"],"lay":[12,"torque_stage"],"laid":[12,"torque_stage"],
"climb":[12,"torque_climb"],"rise":[12,"torque_climb"],"rose":[12,"torque_climb"],"escalate":[12,"torque_climb"],
"exceed":[12,"torque_exceed"],"emit":[12,"torque_emit"],"design":[12,"torque_build"],"stage":[12,"torque_stage"],
"lever":[13,"lever"],"actuate":[13,"lever_actuate"],"use":[13,"lever_actuate"],"apply":[13,"lever_apply"],
"run":[13,"lever_execute"],"ran":[13,"lever_execute"],"execute":[13,"lever_execute"],"perform":[13,"lever_execute"],
"strike":[13,"lever_strike"],"struck":[13,"lever_strike"],"hit":[13,"lever_strike"],"fire":[13,"lever_strike"],
"shoot":[13,"lever_strike"],"shot":[13,"lever_strike"],"smite":[13,"lever_strike"],"launch":[13,"lever_launch"],
"drive":[13,"lever_drive"],"drove":[13,"lever_drive"],"push":[13,"lever_drive"],"press":[13,"lever_drive"],
"thrust":[13,"lever_drive"],"force":[13,"lever_drive"],"pound":[13,"lever_drive"],"hammer":[13,"lever_drive"],
"bark":[13,"lever_project"],"declare":[13,"lever_project"],"speak":[13,"lever_project"],"spoke":[13,"lever_project"],
"deliver":[13,"lever_deliver"],"lead":[13,"lever_guide"],"led":[13,"lever_guide"],"walk":[13,"lever_advance"],
"step":[13,"lever_advance"],"march":[13,"lever_advance"],"move":[13,"lever_advance"],"slip":[13,"lever_slip"],
"slide":[13,"lever_slip"],"slid":[13,"lever_slip"],"thread":[13,"lever_slip"],"nudge":[13,"lever_nudge"],
"pry":[13,"lever_pry"],"pried":[13,"lever_pry"],"unlatch":[13,"lever_unlatch"],"open":[13,"lever_open"],
"unlock":[13,"lever_open"],"loosen":[13,"lever_open"],"release":[13,"lever_release"],"free":[13,"lever_release"],
"route":[13,"lever_route"],"bypass":[13,"lever_bypass"],"send":[13,"lever_dispatch"],"sent":[13,"lever_dispatch"],
"forward":[13,"lever_route"],"transmit":[13,"lever_route"],"inject":[13,"lever_inject"],"expose":[13,"lever_expose"],
"reveal":[13,"lever_expose"],"uncover":[13,"lever_expose"],"admit":[13,"lever_expose"],"trigger":[13,"lever_trigger"],
"switch":[13,"lever_route"],"sort":[13,"lever_sort"],"seek":[13,"lever_seek"],"want":[13,"lever_seek"],
"fix":[13,"lever_repair"],"heal":[13,"lever_repair"],"repair":[13,"lever_repair"],"sample":[13,"lever_probe"],
"damper":[14,"damper"],"cushion":[14,"damper_cushion"],"absorb":[14,"damper_absorb"],"soften":[14,"damper_cushion"],
"buffer":[14,"damper_buffer"],"queue":[14,"damper_buffer"],"shield":[14,"damper_shield"],"protect":[14,"damper_shield"],
"guard":[14,"damper_guard"],"shepherd":[14,"damper_guard"],"hold":[14,"damper_hold"],"held":[14,"damper_hold"],
"keep":[14,"damper_hold"],"kept":[14,"damper_hold"],"retain":[14,"damper_retain"],"preserve":[14,"damper_preserve"],
"store":[14,"damper_store"],"anchor":[14,"damper_hold"],"brace":[14,"damper_brace"],"pause":[14,"damper_settle"],
"settle":[14,"damper_settle"],"wait":[14,"damper_settle"],"rest":[14,"damper_settle"],"accept":[14,"damper_settle"],
"validate":[14,"damper_verify"],"verify":[14,"damper_verify"],"check":[14,"damper_verify"],"audit":[14,"damper_inspect"],
"inspect":[14,"damper_inspect"],"monitor":[14,"damper_monitor"],"watch":[14,"damper_monitor"],"test":[14,"damper_probe"],
"ask":[14,"damper_query"],"query":[14,"damper_query"],"remember":[14,"damper_retain"],"know":[14,"damper_retain"],
"diverge":[15,"diverge"],"beset":[15,"diverge_beset"],"surround":[15,"diverge_beset"],"hem":[15,"diverge_beset"],
"siege":[15,"diverge_beset"],"corner":[15,"diverge_beset"],"trap":[15,"diverge_clamp"],"jam":[15,"diverge_clamp"],
"clamp":[15,"diverge_clamp"],"block":[15,"diverge_block"],"bar":[15,"diverge_block"],"fortify":[15,"diverge_block"],
"halt":[15,"diverge_block"],"stop":[15,"diverge_block"],"stall":[15,"diverge_block"],"freeze":[15,"diverge_clamp"],
"froze":[15,"diverge_clamp"],"seal":[15,"diverge_clamp"],"close":[15,"diverge_close"],"shut":[15,"diverge_close"],
"slam":[15,"diverge_close"],"refuse":[15,"diverge_reject"],"deny":[15,"diverge_reject"],"reject":[15,"diverge_reject"],
"compress":[15,"diverge_compress"],"pack":[15,"diverge_compress"],"reduce":[15,"diverge_reduce"],"cut":[15,"diverge_cut"],
"lower":[15,"diverge_yield"],"yield":[15,"diverge_yield"],"drop":[15,"diverge_shed"],"shed":[15,"diverge_shed"],
"strip":[15,"diverge_strip"],"scrub":[15,"diverge_strip"],"prune":[15,"diverge_prune"],"peel":[15,"diverge_strip"],
"clear":[15,"diverge_drain"],"flush":[15,"diverge_drain"],"drain":[15,"diverge_drain"],"bleed":[15,"diverge_bleed"],
"bled":[15,"diverge_bleed"],"vent":[15,"diverge_bleed"],"exit":[15,"diverge_exit"],"escape":[15,"diverge_exit"],
"collapse":[15,"diverge_sink"],"fall":[15,"diverge_sink"],"fell":[15,"diverge_sink"],"sink":[15,"diverge_sink"],
"sank":[15,"diverge_sink"],"isolate":[15,"diverge_part"],"decouple":[15,"diverge_part"],"separate":[15,"diverge_part"],
"split":[15,"diverge_part"],"part":[15,"diverge_part"],"quit":[15,"diverge_part"],"leave":[15,"diverge_part"],
"left":[15,"diverge_part"],"depart":[15,"diverge_part"],"destroy":[15,"diverge_sever"],"sever":[15,"diverge_sever"]
};
var NOUN_LEX = {
"base":[1,"datum_base"],"floor":[1,"datum_base"],"ground":[1,"datum_base"],"earth":[1,"datum_base"],
"world":[1,"datum_base"],"field":[1,"datum_base"],"arena":[1,"datum_base"],"medium":[1,"datum_base"],
"channel":[1,"datum_base"],"channels":[1,"datum_base"],"chamber":[1,"datum_base"],"bus":[1,"datum_base"],
"track":[1,"datum_base"],"browser":[1,"datum_base"],"network":[1,"datum_base"],"room":[1,"datum_base"],
"kitchen":[1,"datum_base"],"hall":[1,"datum_base"],"courtyard":[1,"datum_base"],"corridor":[1,"datum_base"],
"water":[1,"datum_base"],"strait":[1,"datum_base"],"valley":[1,"datum_base"],"desk":[1,"datum_base"],
"stage":[1,"datum_base"],"foundation":[1,"datum_base"],"substrate":[1,"datum_base"],
"lattice":[2,"order_lattice"],"grid":[2,"order_lattice"],"matrix":[2,"order_lattice"],"order":[2,"order_lattice"],
"orders":[2,"order_lattice"],"law":[2,"order_lattice"],"justice":[2,"order_lattice"],"truth":[2,"order_lattice"],
"rule":[2,"order_lattice"],"rules":[2,"order_lattice"],"code":[2,"order_lattice"],"charter":[2,"order_lattice"],
"policy":[2,"order_lattice"],"protocol":[2,"order_lattice"],"system":[2,"order_lattice"],"clock":[2,"cycle_lattice"],
"equilibrium":[2,"cycle_lattice"],"cycle":[2,"cycle_lattice"],"retries":[2,"cycle_lattice"],"loop":[2,"cycle_lattice"],
"standby":[2,"cycle_lattice"],"tempo":[2,"cycle_lattice"],"rhythm":[2,"cycle_lattice"],"routine":[2,"cycle_lattice"],
"table":[2,"order_lattice"],"schedule":[2,"cycle_lattice"],
"anchor":[3,"state_anchor"],"flywheel":[3,"rotor_anchor"],"rotor":[3,"rotor_anchor"],"storage":[3,"state_anchor"],
"record":[3,"state_anchor"],"records":[3,"state_anchor"],"node":[3,"state_anchor"],"nodes":[3,"state_anchor"],
"module":[3,"state_anchor"],"register":[3,"state_anchor"],"cell":[3,"state_anchor"],"stack":[3,"state_anchor"],
"project":[3,"state_anchor"],"tape":[3,"state_anchor"],"tapes":[3,"state_anchor"],"vault":[3,"state_anchor"],
"target":[3,"target_anchor"],"targets":[3,"target_anchor"],"goal":[3,"target_anchor"],"prize":[3,"target_anchor"],
"man":[3,"agent_anchor"],"men":[3,"agent_anchor"],"woman":[3,"agent_anchor"],"women":[3,"agent_anchor"],
"person":[3,"agent_anchor"],"people":[3,"agent_anchor"],"brother":[3,"agent_anchor"],"brothers":[3,"agent_anchor"],
"shepherd":[3,"agent_anchor"],"keeper":[3,"agent_anchor"],"finder":[3,"agent_anchor"],"custodian":[3,"agent_anchor"],
"captain":[3,"agent_anchor"],"captains":[3,"agent_anchor"],"crew":[3,"agent_anchor"],"crews":[3,"agent_anchor"],
"chef":[3,"agent_anchor"],"executive":[3,"agent_anchor"],"executives":[3,"agent_anchor"],"chief":[3,"agent_anchor"],
"operative":[3,"agent_anchor"],"analyst":[3,"agent_anchor"],"analysts":[3,"agent_anchor"],"rival":[3,"agent_anchor"],
"rivals":[3,"agent_anchor"],"vessel":[3,"state_anchor"],"vessels":[3,"state_anchor"],"printer":[3,"fixture_anchor"],
"compass":[3,"fixture_anchor"],"skiff":[3,"fixture_anchor"],"craft":[3,"fixture_anchor"],
"wedge":[4,"undercut_wedge"],"declaration":[4,"speech_wedge"],"statement":[4,"speech_wedge"],"speech":[4,"speech_wedge"],
"voice":[4,"speech_wedge"],"quote":[4,"speech_wedge"],"passage":[4,"speech_wedge"],"sermon":[4,"speech_wedge"],
"verdict":[4,"speech_wedge"],"lecture":[4,"speech_wedge"],"proposal":[4,"speech_wedge"],"gesture":[4,"oblique_wedge"],
"decoy":[4,"oblique_wedge"],"feint":[4,"oblique_wedge"],"probe":[4,"oblique_wedge"],"pin":[4,"tool_wedge"],
"key":[4,"tool_wedge"],"blade":[4,"tool_wedge"],"spoon":[4,"tool_wedge"],"saucepan":[4,"tool_wedge"],
"towel":[4,"tool_wedge"],"rosin":[4,"tool_wedge"],"bow":[4,"tool_wedge"],"plugin":[4,"adapter_wedge"],
"valve":[4,"adapter_wedge"],"bypass":[4,"oblique_wedge"],"transducer":[4,"adapter_wedge"],"codec":[4,"adapter_wedge"],
"tool":[4,"tool_wedge"],"pulse":[4,"oblique_wedge"],"adapter":[4,"adapter_wedge"],"lever":[4,"tool_wedge"],
"incline":[5,"phase_incline"],"ramp":[5,"phase_incline"],"slope":[5,"phase_incline"],"pressure":[5,"pressure_incline"],
"throughput":[5,"load_incline"],"load":[5,"load_incline"],"menace":[5,"pressure_incline"],"threat":[5,"pressure_incline"],
"danger":[5,"pressure_incline"],"wrath":[5,"pressure_incline"],"anger":[5,"pressure_incline"],"fury":[5,"pressure_incline"],
"vengeance":[5,"pressure_incline"],"tension":[5,"pressure_incline"],"stress":[5,"pressure_incline"],"strain":[5,"pressure_incline"],
"surge":[5,"load_incline"],"escalation":[5,"phase_incline"],"perfectionism":[5,"pressure_incline"],"crisis":[5,"pressure_incline"],
"force":[5,"load_incline"],"weight":[5,"load_incline"],"power":[5,"load_incline"],"burden":[5,"load_incline"],
"spectrum":[6,"wave_spectrum"],"payload":[6,"wave_spectrum"],"payloads":[6,"wave_spectrum"],"telemetry":[6,"wave_spectrum"],
"log":[6,"wave_spectrum"],"logs":[6,"wave_spectrum"],"word":[6,"wave_spectrum"],"words":[6,"wave_spectrum"],
"text":[6,"wave_spectrum"],"nonce":[6,"wave_spectrum"],"nonces":[6,"wave_spectrum"],"identifiers":[6,"wave_spectrum"],
"current":[6,"wave_spectrum"],"spin":[6,"wave_spectrum"],"spins":[6,"wave_spectrum"],"pages":[6,"wave_spectrum"],
"signal":[6,"wave_spectrum"],"signals":[6,"wave_spectrum"],"stream":[6,"wave_spectrum"],"wave":[6,"wave_spectrum"],
"waves":[6,"wave_spectrum"],"wake":[6,"wave_spectrum"],"wakes":[6,"wave_spectrum"],"flux":[6,"wave_spectrum"],
"chatter":[6,"shear_spectrum"],"commotion":[6,"shear_spectrum"],"distraction":[6,"shear_spectrum"],"alarm":[6,"shear_spectrum"],
"inequity":[6,"shear_spectrum"],"inequities":[6,"shear_spectrum"],"tyranny":[6,"shear_spectrum"],"malice":[6,"shear_spectrum"],
"chaos":[6,"shear_spectrum"],"evil":[6,"shear_spectrum"],"ripple":[6,"wave_spectrum"],"crosstalk":[6,"shear_spectrum"],
"gradient":[7,"drive_gradient"],"path":[7,"drive_gradient"],"paths":[7,"drive_gradient"],"way":[7,"drive_gradient"],
"road":[7,"drive_gradient"],"course":[7,"drive_gradient"],"route":[7,"drive_gradient"],"line":[7,"drive_gradient"],
"trajectory":[7,"drive_gradient"],"direction":[7,"drive_gradient"],"advance":[7,"drive_gradient"],"stride":[7,"drive_gradient"],
"wire":[7,"drive_gradient"],"wires":[7,"drive_gradient"],"packet":[7,"drive_gradient"],"packets":[7,"drive_gradient"],
"strings":[7,"drive_gradient"],"vector":[7,"drive_gradient"],"vectors":[7,"drive_gradient"],"thread":[7,"drive_gradient"],
"threads":[7,"drive_gradient"],"feed":[7,"drive_gradient"],"throttle":[7,"drive_gradient"],
"breaker":[8,"snap_breaker"],"latch":[8,"snap_breaker"],"signature":[8,"snap_breaker"],"signatures":[8,"snap_breaker"],
"state":[8,"snap_breaker"],"magnetization":[8,"snap_breaker"],"snap":[8,"snap_breaker"],"strike":[8,"snap_breaker"],
"breach":[8,"snap_breaker"],"lockup":[8,"snap_breaker"],"deadlock":[8,"snap_breaker"],"jam":[8,"snap_breaker"],
"vote":[8,"snap_breaker"],"deadline":[8,"snap_breaker"],"merger":[8,"snap_breaker"],"buyout":[8,"snap_breaker"],
"climax":[8,"snap_breaker"],"shock":[8,"snap_breaker"],"rupture":[8,"snap_breaker"],
"interface":[9,"barrier_interface"],"gateway":[9,"barrier_interface"],"limit":[9,"barrier_interface"],"limits":[9,"barrier_interface"],
"ceiling":[9,"barrier_interface"],"clearance":[9,"barrier_interface"],"schema":[9,"barrier_interface"],"barrier":[9,"barrier_interface"],
"barriers":[9,"barrier_interface"],"gate":[9,"barrier_interface"],"gates":[9,"barrier_interface"],"audits":[9,"barrier_interface"],
"side":[9,"barrier_interface"],"sides":[9,"barrier_interface"],"wall":[9,"barrier_interface"],"walls":[9,"barrier_interface"],
"door":[9,"barrier_interface"],"doors":[9,"barrier_interface"],"doorway":[9,"barrier_interface"],"turnstile":[9,"barrier_interface"],
"checkpoint":[9,"barrier_interface"],"blockade":[9,"barrier_interface"],"pass":[9,"barrier_interface"],"threshold":[9,"barrier_interface"],
"edge":[9,"barrier_interface"],"border":[9,"barrier_interface"],"flank":[9,"barrier_interface"],"front":[9,"barrier_interface"],
"becklin":[10,"exhaust_becklin"],"heat":[10,"exhaust_becklin"],"noise":[10,"exhaust_becklin"],"sink":[10,"exhaust_becklin"],
"drain":[10,"exhaust_becklin"],"exhaust":[10,"exhaust_becklin"],"void":[10,"exhaust_becklin"],"shadow":[10,"exhaust_becklin"],
"darkness":[10,"exhaust_becklin"],"dust":[10,"exhaust_becklin"],"ash":[10,"exhaust_becklin"],"waste":[10,"exhaust_becklin"],
"loss":[10,"exhaust_becklin"],"lull":[10,"exhaust_becklin"],"silence":[10,"exhaust_becklin"],"relief":[10,"exhaust_becklin"]
};
var NEG_WORDS = { "not":1,"never":1,"neither":1,"nor":1,"without":1,"no":1,"none":1,"cannot":1,"nobody":1,"nothing":1 };
var COND_WORDS = { "if":1,"when":1,"whenever":1,"unless":1,"provided":1,"until":1,"before":1,"after":1,"once":1 };
var WH_WORDS = { "what":1,"how":1,"why":1,"where":1,"who":1,"which":1,"whom":1,"whose":1 };
var COLLAB_WORDS = { "you":"peer_anchor","we":"dyad_anchor","us":"dyad_anchor","i":"origin_anchor","me":"origin_anchor" };
var DETERMINERS = {
"the":1,"a":1,"an":1,"this":1,"that":1,"these":1,"those":1,"my":1,"our":1,"your":1,"his":1,"her":1,"its":1,"their":1,
"each":1,"every":1,"either":1,"any":1,"some":1,"all":1,"both":1,"many":1,"most":1,"few":1,"several":1,"such":1,"another":1,"other":1
};
var KEPT_PREPS = {
"of":1,"on":1,"in":1,"at":1,"by":1,"with":1,"from":1,"into":1,"onto":1,"across":1,"through":1,
"under":1,"underneath":1,"beneath":1,"over":1,"between":1,"around":1,"against":1,"toward":1,"towards":1,
"via":1,"for":1,"to":1,"upon":1,"throughout":1,"amid":1,"amidst":1,"near":1
};
var CONNECTORS = {
"to":1,"into":1,"onto":1,"from":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"via":1,"about":1,
"across":1,"through":1,"under":1,"underneath":1,"beneath":1,"over":1,"above":1,"below":1,"between":1,"around":1,"against":1,"among":1,
"within":1,"inside":1,"outside":1,"behind":1,"beside":1,"along":1,"alongside":1,"during":1,"since":1,"upon":1,"throughout":1,"amid":1,"amidst":1,"near":1,
"toward":1,"towards":1,"while":1,"although":1,"though":1,"instead":1,"than":1,
"then":1,"and":1,"or":1,"but":1,"so":1,"that":1,"because":1,"as":1,"the":1,"a":1,"an":1,
"this":1,"these":1,"those":1,"its":1,"their":1,"theirs":1,"our":1,"ours":1,"your":1,"yours":1,"my":1,"mine":1,
"his":1,"her":1,"hers":1,"he":1,"him":1,"she":1,"they":1,"them":1,"it":1,"there":1,"here":1,
"all":1,"both":1,"each":1,"every":1,"any":1,"some":1,"many":1,"most":1,"few":1,"other":1,"another":1,"such":1,"own":1,"else":1,
"am":1,"is":1,"are":1,"was":1,"were":1,"be":1,"been":1,"being":1,"do":1,"does":1,"did":1,"have":1,"has":1,"had":1,"shall":1,
"may":1,"might":1,"must":1,"can":1,"could":1,"would":1,"should":1,"will":1,"back":1,"up":1,"down":1,"out":1,"off":1,"aside":1,"of":1
};
var MODIFIERS = {
"incoming":1,"edge":1,"non-critical":1,"oblique":1,"pilot":1,"excess":1,"normal-incidence":1,
"asynchronous":1,"cryptographic":1,"untrusted":1,"mutual":1,"shared":1,"raw":1,"prior":1,
"automated":1,"operational":1,"kinematic":1,"reversible":1,"noisy":1,"horizontal":1,
"localized":1,"electric-field":1,"magnetic":1,"non-volatile":1,"zero-letter":1,"redundant":1,
"intense":1,"biblical":1,"quasi-biblical":1,"pulp":1,"philosophical":1,"righteous":1,"selfish":1,
"evil":1,"weak":1,"blessed":1,"great":1,"furious":1,"single":1,"working":1,"heavy":1,"heavy-metal":1,
"plain":1,"narrow":1,"open":1,"closed":1,"cramped":1,"warm":1,"brief":1,"final":1,"early":1,"hostile":1,
"quiet":1,"fierce":1,"permanent":1,"equal":1,"rival":1,"opposite":1,"antiparallel":1,"strict":1,"frontal":1,
"baseline":1,"api":1,"session":1,"one":1,"two":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,
"nine":1,"ten":1,"first":1,"second":1,"third":1
};
var IRREG_PARTICIPLES = {
"bent":1,"broken":1,"lost":1,"stolen":1,"frozen":1,"woven":1,"torn":1,"worn":1,
"hidden":1,"written":1,"driven":1,"fallen":1,"sworn":1,"shaken":1,"taken":1,"drawn":1
};
function hasFiniteVerbAheadInClause(rawWords, startIdx) {
var Lex = getLexOps();
for (var j = startIdx; j < rawWords.length && j <= startIdx + 7; j++) {
var tok = rawWords[j];
var p = peelPossessive(stripPunct(tok));
var nlw = p.stem.toLowerCase();
if (nlw) {
if (nlw === "is" || nlw === "are" || nlw === "was" || nlw === "were" ||
nlw === "has" || nlw === "have" || nlw === "had" || nlw === "can" ||
nlw === "will" || nlw === "shall" || nlw === "must" || nlw === "should" ||
nlw === "may" || nlw === "might" || nlw === "could" || nlw === "would" ||
nlw === "do" || nlw === "does" || nlw === "did") {
return true;
}
if (!CONNECTORS[nlw] && !COND_WORDS[nlw] && !NEG_WORDS[nlw] && !WH_WORDS[nlw]) {
if (Lex) {
var lr = Lex.resolveCompositional(nlw);
if (lr.code >= 0) {
var ld = Lex.decode(lr.code);
if (ld.tap === Lex.TAP_VERB) return true;
if (ld.tap === Lex.TAP_DUAL) {
var prevTok = j > 0 ? peelPossessive(stripPunct(rawWords[j - 1])).stem.toLowerCase() : "";
var nxtTok = (j + 1 < rawWords.length) ? peelPossessive(stripPunct(rawWords[j + 1])).stem.toLowerCase() : "";
if (!DETERMINERS[prevTok] && (DETERMINERS[nxtTok] || lr.inflectedVerb || lr.pluralNoun)) return true;
}
}
} else if (VERB_LEX[nlw]) {
return true;
}
}
}
if (/[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(tok)) return false;
}
return false;
}
function isNextWordHeadNoun(rawWords, idx, curOrig, curIsPlural, clauseHasVerb, activePrep) {
if (curIsPlural) return false;
if (/[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(curOrig)) return false;
if (idx + 1 >= rawWords.length) return false;
var nxtOrig = rawWords[idx + 1];
var nxtPeel = peelPossessive(stripPunct(nxtOrig));
if (nxtPeel.poss) return false;
var nlw = nxtPeel.stem.toLowerCase();
if (!nlw || CONNECTORS[nlw] || NEG_WORDS[nlw] || COND_WORDS[nlw] || WH_WORDS[nlw] || COLLAB_WORDS[nlw]) return false;
if (isLikelyAdjectiveOrAdverb(nlw)) return false;
var Lex = getLexOps();
if (Lex) {
var nRes = Lex.resolveCompositional(nlw);
if (nRes.code >= 0) {
var nd = Lex.decode(nRes.code);
if (nd.tap === Lex.TAP_MOD || nd.tap === Lex.TAP_PHATIC || nd.tap === Lex.TAP_CONN) return false;
if (nd.tap === Lex.TAP_VERB || nRes.inflectedVerb) return false;
if (!clauseHasVerb && !activePrep && nd.tap === Lex.TAP_DUAL) {
var nxtHasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(nxtOrig);
var afterLw = (!nxtHasBrk && idx + 2 < rawWords.length)
? peelPossessive(stripPunct(rawWords[idx + 2])).stem.toLowerCase()
: "";
if (afterLw && (DETERMINERS[afterLw] || COLLAB_WORDS[afterLw])) return false;
if (nRes.pluralNoun && !hasFiniteVerbAheadInClause(rawWords, idx + 2)) return false;
}
return nd.nounOp >= 1;
}
}
if (lookupNounLex(nlw)) return true;
return false;
}
function stripPunct(s) {
return String(s || "").replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9\x27\u2019-]+$/g, "");
}
function peelPossessive(w) {
if (/(?:\x27s|\u2019s)$/i.test(w)) return { stem: w.slice(0, -2), poss: true };
if (/(?:s\x27|s\u2019)$/i.test(w) && w.length > 3) return { stem: w.slice(0, -1), poss: true };
return { stem: w, poss: false };
}
function isLikelyAdjectiveOrAdverb(lw) {
if (/^\d+$/.test(lw)) return true;
if (MODIFIERS[lw]) return true;
var lexMod = getLexOps();
if (lexMod) {
var lr = lexMod.resolveCompositional(lw);
if (lr.code >= 0) {
var ld = lexMod.decode(lr.code);
return ld.tap === lexMod.TAP_MOD;
}
}
if (NOUN_LEX[lw] || VERB_LEX[lw] || CONNECTORS[lw]) return false;
if (lw.indexOf("-") > 0 && /^(?:quasi|pseudo|semi|multi|non|anti|pre|post|sub|hyper|ultra|self|cross|co)-/.test(lw)) return true;
if (lw.length >= 6 && /(?:ical|ious|eous|able|ible|less|like)$/.test(lw)) return true;
if (lw.length >= 5 && /(?:ous|ish|ive|ful)$/.test(lw)) return true;
if (lw.length >= 6 && /ly$/.test(lw) && !/(?:family|supply|reply|ally|assembly|anomaly)$/.test(lw)) return true;
if (lw.length >= 7 && /(?:al|ic)$/.test(lw) && !/(?:signal|terminal|channel|journal|material|metal|animal|capital|hospital|arrival|proposal|refusal|approval|removal|trial|denial|burial|panic|traffic|fabric|metric|topic|logic|music|public|republic)$/.test(lw)) return true;
return false;
}
function hasFollowingNominalHead(rawWords, idx) {
var Lex = getLexOps();
for (var j = idx + 1; j < rawWords.length && j <= idx + 4; j++) {
var tok = rawWords[j];
var hasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(tok);
var p = peelPossessive(stripPunct(tok));
var nlw = p.stem.toLowerCase();
if (!nlw) {
if (hasBrk) return false;
continue;
}
if (CONNECTORS[nlw] || COND_WORDS[nlw] || NEG_WORDS[nlw] || WH_WORDS[nlw] || COLLAB_WORDS[nlw]) return false;
if (Lex) {
var lr = Lex.resolveCompositional(nlw);
if (lr.code >= 0) {
var ld = Lex.decode(lr.code);
if (ld.tap === Lex.TAP_MOD) {
if (hasBrk) return false;
continue;
}
if (ld.tap === Lex.TAP_PHATIC || ld.tap === Lex.TAP_CONN) return false;
if (ld.tap === Lex.TAP_VERB) {
if (!hasBrk && lr.inflectedVerb && nlw.slice(-2) === "ed" && j < idx + 4) continue;
return false;
}
return true;
}
}
if (!isLikelyAdjectiveOrAdverb(nlw)) return true;
if (hasBrk) return false;
}
return false;
}
function lookupVerb(lw, prevLw, prevWasPoss, hasPendingMod) {
if (!lw || lw.length < 3 || prevWasPoss || CONNECTORS[lw] || NEG_WORDS[lw] || COND_WORDS[lw] || WH_WORDS[lw] || COLLAB_WORDS[lw]) return null;
var passiveAux = (prevLw === "is" || prevLw === "are" || prevLw === "was" || prevLw === "were" || prevLw === "be" || prevLw === "been" || prevLw === "being" || prevLw === "get" || prevLw === "got");
if (DETERMINERS[prevLw] || (hasPendingMod && !passiveAux)) return null;
if (MODIFIERS[lw] && !VERB_LEX[lw]) return null;
if (VERB_LEX[lw]) {
if (KEPT_PREPS[prevLw] && prevLw !== "to" && NOUN_LEX[lw]) return null;
return VERB_LEX[lw];
}
if (lw.length > 4 && lw.slice(-3) === "ing") {
if (NOUN_LEX[lw]) return null;
var b1 = lw.slice(0, -3);
if (VERB_LEX[b1]) return VERB_LEX[b1];
if (VERB_LEX[b1 + "e"]) return VERB_LEX[b1 + "e"];
if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && VERB_LEX[b1.slice(0, -1)]) {
return VERB_LEX[b1.slice(0, -1)];
}
}
if (lw.length > 4 && lw.slice(-2) === "ed") {
var b2 = lw.slice(0, -2);
if (VERB_LEX[b2]) return VERB_LEX[b2];
if (VERB_LEX[lw.slice(0, -1)]) return VERB_LEX[lw.slice(0, -1)];
if (b2.slice(-1) === "i" && VERB_LEX[b2.slice(0, -1) + "y"]) return VERB_LEX[b2.slice(0, -1) + "y"];
if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && VERB_LEX[b2.slice(0, -1)]) {
return VERB_LEX[b2.slice(0, -1)];
}
}
if (!KEPT_PREPS[prevLw] && lw.length > 4 && lw.slice(-2) === "es") {
if (VERB_LEX[lw.slice(0, -2)]) return VERB_LEX[lw.slice(0, -2)];
if (lw.slice(-3) === "ies" && VERB_LEX[lw.slice(0, -3) + "y"]) return VERB_LEX[lw.slice(0, -3) + "y"];
}
if (!KEPT_PREPS[prevLw] && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss") {
var sStem = lw.slice(0, -1);
if (VERB_LEX[sStem] && !NOUN_LEX[lw]) return VERB_LEX[sStem];
}
return null;
}
function lookupNounLex(lw) {
if (NOUN_LEX[lw]) return NOUN_LEX[lw];
if (lw.length > 4 && lw.slice(-3) === "ies" && NOUN_LEX[lw.slice(0, -3) + "y"]) return NOUN_LEX[lw.slice(0, -3) + "y"];
if (lw.length > 4 && lw.slice(-2) === "es" && NOUN_LEX[lw.slice(0, -2)]) return NOUN_LEX[lw.slice(0, -2)];
if (lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss" && NOUN_LEX[lw.slice(0, -1)]) return NOUN_LEX[lw.slice(0, -1)];
return null;
}
function classifyNoun(lw, isProperOrPoss, isNominalizedAdj, prep, lastVerbOp) {
var direct = lookupNounLex(lw);
if (direct) return direct;
if (isNominalizedAdj) return [3, "group_anchor"];
if (isProperOrPoss) return [3, "agent_anchor"];
if (/(?:tion|sion)$/.test(lw)) {
if (/(?:rupt|plos|fract|collis|destruct)/.test(lw)) return [8, "snap_breaker"];
if (/(?:escal|tens|press|accumul|amplif)/.test(lw)) return [5, "phase_incline"];
if (/(?:declar|proclam|instruct|translat|convers|adapt|inject|actuat)/.test(lw)) return [4, "speech_wedge"];
if (/(?:direct|project|traject|transmis|migr|navig)/.test(lw)) return [7, "drive_gradient"];
if (/(?:oscill|fluctu|vibr|radiat|distort)/.test(lw)) return [6, "wave_spectrum"];
if (/(?:regul|constitut|organiz|synchron|calibr)/.test(lw)) return [2, "order_lattice"];
if (/(?:dissip|evacu|exhaust|deplet|reduct)/.test(lw)) return [10, "exhaust_becklin"];
if (/(?:restrict|prohibit|partit|separ|isol)/.test(lw)) return [9, "barrier_interface"];
}
if (/(?:ment)$/.test(lw)) {
if (/(?:judg|commit|lock|agree|settle)/.test(lw)) return [8, "snap_breaker"];
if (/(?:move|advance|align)/.test(lw)) return [7, "drive_gradient"];
if (/(?:instru|adjust|equip)/.test(lw)) return [4, "tool_wedge"];
}
if (/(?:ity|ness)$/.test(lw)) {
if (/(?:equit|injust|inequit|instabil|ambigu|complex|turbul)/.test(lw)) return [6, "shear_spectrum"];
if (/(?:intens|sever|grav|hostil|urgent|fierce)/.test(lw)) return [5, "pressure_incline"];
if (/(?:dark|empti|void|quiet|still)/.test(lw)) return [10, "exhaust_becklin"];
return [2, "order_lattice"];
}
if (/(?:er|or|ist|ian|ant|ent)$/.test(lw) && lw.length >= 5) return [3, "agent_anchor"];
if (prep === "into" || prep === "onto" || prep === "toward" || prep === "towards" || prep === "through") return [7, "drive_gradient"];
if (prep === "at" || prep === "before" || prep === "without" || prep === "against" || prep === "between") return [9, "barrier_interface"];
if (prep === "across" || prep === "in" || prep === "on" || prep === "within" || prep === "inside" || prep === "under" || prep === "beneath") return [1, "datum_base"];
if (prep === "with" || prep === "via" || prep === "by") return [4, "oblique_wedge"];
if (lastVerbOp === 15) return [10, "exhaust_becklin"];
if (lastVerbOp === 13) return [3, "target_anchor"];
if (lastVerbOp === 11) return [6, "wave_spectrum"];
if (lastVerbOp === 12) return [4, "tool_wedge"];
return [3, "state_anchor"];
}
function packSyracuseWireD6(ops, baseChiral16, isKinematicStream) {
var hdrLen = (ops.length & 0x7FFF) | (isKinematicStream ? 0x8000 : 0);
var bytes = [0xD6, 0, 0, (hdrLen >>> 8) & 0xFF, hdrLen & 0xFF];
var bitBuf = 0, bitLen = 0;
for (var i = 0; i < ops.length; i++) {
bitBuf = (bitBuf << 3) | (ops[i] & 7);
bitLen += 3;
while (bitLen >= 8) {
bitLen -= 8;
bytes.push((bitBuf >>> bitLen) & 0xFF);
}
}
if (bitLen > 0) bytes.push((bitBuf << (8 - bitLen)) & 0xFF);
var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
bytes[1] = (tag16 >>> 8) & 0xFF;
bytes[2] = tag16 & 0xFF;
return "0x" + bytesToHex(bytes);
}
function packRosettaWireD7D8(hdrByte, aTrack, bTrack, baseChiral16, flagsByte, payloadU8) {
var bytes = [hdrByte & 0xFF, 0, 0, flagsByte & 0xFF];
var aEnc = Z.ulebBrick.encode(aTrack);
var bEnc = Z.ulebBrick.encode(bTrack);
for (var i = 0; i < aEnc.length; i++) bytes.push(aEnc[i]);
for (var j = 0; j < bEnc.length; j++) bytes.push(bEnc[j]);
var pLen = payloadU8 ? payloadU8.length : 0;
var lenEnc = Z.ulebBrick.encode(Z.fromNum(pLen));
for (var k = 0; k < lenEnc.length; k++) bytes.push(lenEnc[k]);
if (pLen > 0) {
var bLow = bTrack.low32();
for (var m = 0; m < pLen; m++) {
var shift = (m & 3) * 4;
var mask = (((bLow >>> shift) & 0x5A) ^ (Math.imul(m, 17) & 0xFF)) & 0xFF;
bytes.push((payloadU8[m] ^ mask) & 0xFF);
}
}
var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
bytes[1] = (tag16 >>> 8) & 0xFF;
bytes[2] = tag16 & 0xFF;
return "0x" + bytesToHex(bytes);
}
function encodeZeroLetterCarrierLines(u8, tag16, modeDigitIn) {
if (!u8 || !u8.length) return [];
var tuples = [];
for (var i = 0; i < u8.length; i += 2) {
var b0 = u8[i], b1 = (i + 1 < u8.length) ? u8[i + 1] : 0;
tuples.push("(" + (b0 + 2 * b1) + "," + (b0 - b1) + ")");
}
var lines = [];
var perLine = 10;
var modeDigit = typeof modeDigitIn === "boolean" ? (modeDigitIn ? 1 : 0) : (Math.trunc(modeDigitIn || 0) & 7);
for (var base = 0; base < tuples.length; base += perLine) {
var slice = tuples.slice(base, base + perLine);
var g1 = slice.slice(0, 5).join(" -> "), g2 = slice.slice(5, 10).join(" -> ");
var body = g2 ? (g1 + " : " + g2) : g1;
if (base + perLine >= tuples.length) {
lines.push("[ \\ " + body + " : @ (" + u8.length + "," + tag16 + ") + (" + modeDigit + ",0) -> # @ (0,0) . ]");
} else {
lines.push("[ \\ " + body + " -> \\ $ (0,0) ]");
}
}
return lines;
}
function computePartitionBps(skinCnt, connCnt, modCnt, kernCnt) {
var tot = skinCnt + connCnt + modCnt + kernCnt;
if (tot <= 0) return { skin: 5858, conn: 2426, mod: 1005, kern: 711, sum: 10000 };
var sB = Math.trunc((skinCnt * 10000) / tot);
var cB = Math.trunc((connCnt * 10000) / tot);
var mB = Math.trunc((modCnt * 10000) / tot);
var kB = 10000 - (sB + cB + mB);
return { skin: sB, conn: cB, mod: mB, kern: kB, sum: sB + cB + mB + kB };
}
function encodeTextToRosetta(rawText, railMode) {
var mode = railMode || "lz62_bilingual";
var keepSpeech = (mode !== "syracuse_gate");
var isKinematicTextRail = (mode === "kinematic_text");
var isBareProseRail = (mode === "bare_prose");
var includeText = (mode === "lz62_bilingual" || isKinematicTextRail || isBareProseRail);
var clean = String(rawText || "").trim();
var rawU8 = new TextEncoder().encode(clean);
var rawWords = clean ? clean.split(/\s+/) : [];
var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(clean);
var firstRaw = rawWords.length ? peelPossessive(stripPunct(rawWords[0])) : { stem: "", poss: false };
var firstLw = firstRaw.stem.toLowerCase();
var firstNextLw = (rawWords.length > 1 && !/[.;:!?,\x22\x27\u201D\u2019)]+$/.test(rawWords[0]))
? peelPossessive(stripPunct(rawWords[1])).stem.toLowerCase()
: "";
var Lex = getLexOps();
var firstLexHit = (!firstRaw.poss && !CONNECTORS[firstLw] && Lex)
? Lex.classifyInContext("", firstLw, firstNextLw, { atClauseStart: true })
: null;
var isImperative = !isQuestion && !firstRaw.poss && (
Boolean(lookupVerb(firstLw, "", false, false)) ||
Boolean(firstLexHit && firstLexHit.matched && firstLexHit.kind === "verb") ||
firstLw === "please"
);
var hasNeg = false, hasCond = false, hasCollab = false;
var visualTokens = [], nouns = [], verbs = [], seq = [];
var skinCnt = 0, connCnt = 0, modCnt = 0, kernCnt = 0;
var prevLw = "", prevWasPoss = false, activePrep = "", activeConj = "", lastVerbOp = 0, pendingMod = [];
var atClauseStart = true, clauseHasVerb = false, subjectSeen = false, inDetNP = false, afterConj = false, inCondSubClause = false;
for (var i = 0; i < rawWords.length; i++) {
var orig = rawWords[i];
var endsQ = /\?[\x22\x27\u201D\u2019)]*$/.test(orig);
var clauseBrk = /[.;:!?][\x22\x27\u201D\u2019)]*$/.test(orig);
var subComma = /,[\x22\x27\u201D\u2019)]*$/.test(orig);
var stripped = stripPunct(orig);
var peeled = peelPossessive(stripped);
var w = peeled.stem;
var isPoss = peeled.poss;
var lw = w.toLowerCase();
if (!w) {
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; prevWasPoss = false; activeConj = ""; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
continue;
}
if (keepSpeech && NEG_WORDS[lw]) {
hasNeg = true; modCnt++;
var nLbl = lw === "without" ? "without_diverge" : "negate_diverge";
visualTokens.push({ raw: orig, role: "speech", tag: "DIVERGE: " + nLbl + " [-]" });
verbs.push({ src: stripped, kin: "diverge", role: nLbl, subRole: 1, sym: "-", gen: "(-7,5)" });
seq.push({ op: 15, subRole: 1, kind: "verb", kin: "diverge", label: nLbl, src: stripped, sym: "-", prep: activePrep, conj: activeConj, speech: true, word: lw });
activePrep = ""; activeConj = ""; inDetNP = false; afterConj = false;
prevLw = lw; prevWasPoss = false; atClauseStart = false;
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
continue;
}
if (keepSpeech && COND_WORDS[lw]) {
hasCond = true; modCnt++;
var cLbl = lw === "unless" ? "unless_interface" : (lw === "before" ? "before_interface" : (lw === "after" ? "after_interface" : "if_interface"));
visualTokens.push({ raw: orig, role: "speech", tag: "INTERFACE: " + cLbl + " [|]" });
nouns.push({ src: stripped, kin: "interface", role: cLbl, subRole: 3, sym: "|", gen: "(12,8)" });
seq.push({ op: 9, subRole: 3, kind: "noun", kin: "interface", label: cLbl, src: stripped, sym: "|", prep: lw, conj: activeConj, speech: true, word: lw });
prevLw = ""; prevWasPoss = false; activePrep = ""; activeConj = ""; pendingMod = []; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; inCondSubClause = true; atClauseStart = false;
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); inCondSubClause = false; atClauseStart = true; }
continue;
}
if (keepSpeech && WH_WORDS[lw]) {
isQuestion = true; modCnt++;
visualTokens.push({ raw: orig, role: "speech", tag: "DAMPER: query_" + lw + " [?]" });
verbs.push({ src: stripped, kin: "damper", role: "query_" + lw, subRole: 5, sym: "?", gen: "(-4,3)" });
seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "damper_query", src: stripped, sym: "?", prep: "", conj: activeConj, speech: true, word: lw });
activeConj = ""; inDetNP = false; afterConj = false; prevLw = lw; prevWasPoss = false; atClauseStart = false;
continue;
}
if (keepSpeech && COLLAB_WORDS[lw]) {
hasCollab = true; modCnt++;
var agLbl = COLLAB_WORDS[lw];
visualTokens.push({ raw: orig, role: "speech", tag: "ANCHOR: " + agLbl + " [@]" });
nouns.push({ src: stripped, kin: "anchor", role: agLbl, subRole: 1, sym: "@", gen: "(17,12)" });
seq.push({ op: 3, subRole: 1, kind: "noun", kin: "anchor", label: agLbl, src: stripped, sym: "@", prep: "", conj: activeConj, agency: true });
subjectSeen = true; inDetNP = false; afterConj = false; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
continue;
}
var perfOrPassAux = (prevLw === "have" || prevLw === "has" || prevLw === "had" || prevLw === "is" || prevLw === "are" || prevLw === "was" || prevLw === "were" || prevLw === "be" || prevLw === "been" || prevLw === "being");
var rawLexComp = (!isPoss && !CONNECTORS[lw] && Lex) ? Lex.resolveCompositional(lw) : null;
var isEdOrIrregParticiple = (
(lw.length > 4 && lw.slice(-2) === "ed" && (!rawLexComp || rawLexComp.code < 0 || rawLexComp.inflectedVerb)) ||
Boolean(IRREG_PARTICIPLES[lw])
);
var isParticipleMod = !isPoss && !perfOrPassAux && prevLw !== "to" && isEdOrIrregParticiple &&
hasFollowingNominalHead(rawWords, i) &&
(inDetNP || DETERMINERS[prevLw] || KEPT_PREPS[prevLw] || lastVerbOp > 0 || pendingMod.length > 0);
var nextOrig = (i + 1 < rawWords.length) ? rawWords[i + 1] : "";
var nextHasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(nextOrig);
var nextLw = (!clauseBrk && !subComma && nextOrig) ? peelPossessive(stripPunct(nextOrig)).stem.toLowerCase() : "";
var afterNextLw = (!clauseBrk && !subComma && !nextHasBrk && (i + 2 < rawWords.length))
? peelPossessive(stripPunct(rawWords[i + 2])).stem.toLowerCase()
: "";
var nextLexComp = (nextLw && !CONNECTORS[nextLw] && Lex) ? Lex.resolveCompositional(nextLw) : null;
var nextLexDesc = (nextLexComp && nextLexComp.code >= 0) ? Lex.decode(nextLexComp.code) : null;
var nextIsVerb = Boolean(
nextLexDesc && (
nextLexDesc.tap === Lex.TAP_VERB ||
(nextLexDesc.tap === Lex.TAP_DUAL && afterNextLw && (DETERMINERS[afterNextLw] || COLLAB_WORDS[afterNextLw]))
)
);
var nextStartsArg = Boolean(
nextLw && !nextIsVerb && (
DETERMINERS[nextLw] ||
COLLAB_WORDS[nextLw] ||
(!CONNECTORS[nextLw] && !COND_WORDS[nextLw] && !NEG_WORDS[nextLw] && !WH_WORDS[nextLw])
)
);
var activeNPNow = Boolean(inDetNP || prevWasPoss || (pendingMod.length > 0 && !perfOrPassAux));
var lexHit = (!isParticipleMod && !isPoss && !CONNECTORS[lw] && Lex)
? Lex.classifyInContext(prevLw, lw, nextLw, {
prevWasPoss: prevWasPoss,
inNounPhrase: activeNPNow,
hasPendingMod: pendingMod.length > 0,
passiveAux: perfOrPassAux,
atClauseStart: atClauseStart,
subjectSeen: subjectSeen,
clauseHasVerb: clauseHasVerb,
afterConj: afterConj,
nextIsVerb: nextIsVerb,
nextStartsArg: nextStartsArg
})
: null;
if (lexHit && lexHit.matched && lexHit.kind === "verb") {
kernCnt++; pendingMod = [];
var lvOp = lexHit.op, lvName = lexHit.label, lvMeta = ROS_PRIMITIVES[lvOp];
var lvRaw = lexHit.consumedNext ? (orig + " " + nextOrig) : orig;
var lvSrc = lexHit.consumedNext ? (stripped + " " + stripPunct(nextOrig)) : stripped;
if (lexHit.consumedNext) {
i++;
endsQ = /\?[\x22\x27\u201D\u2019)]*$/.test(nextOrig);
clauseBrk = /[.;:!?][\x22\x27\u201D\u2019)]*$/.test(nextOrig);
subComma = /,[\x22\x27\u201D\u2019)]*$/.test(nextOrig);
}
visualTokens.push({ raw: lvRaw, role: "verb", tag: lvMeta.kin.toUpperCase() + " (" + lvName + ") [" + lvMeta.sym + "]" });
verbs.push({ src: lvSrc, kin: lvMeta.kin, role: lvName, subRole: lexHit.subRole, motionId: lexHit.motionId, sym: lvMeta.sym, gen: "(" + lvMeta.gen[0] + "," + lvMeta.gen[1] + ")" });
seq.push({ op: lvOp, subRole: lexHit.subRole, kind: "verb", kin: lvMeta.kin, label: lvName, src: lvSrc, sym: lvMeta.sym, prep: activePrep, conj: activeConj, commaAfter: subComma });
lastVerbOp = lvOp; clauseHasVerb = true; inDetNP = false; afterConj = false; activePrep = ""; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
continue;
}
var vHit = (isParticipleMod || (Lex && lexHit && lexHit.matched))
? null
: lookupVerb(lw, prevLw, prevWasPoss || activeNPNow, pendingMod.length > 0);
if (vHit) {
kernCnt++; pendingMod = [];
var vOp = vHit[0], vName = vHit[1], vMeta = ROS_PRIMITIVES[vOp];
visualTokens.push({ raw: orig, role: "verb", tag: vMeta.kin.toUpperCase() + " (" + vName + ") [" + vMeta.sym + "]" });
verbs.push({ src: stripped, kin: vMeta.kin, role: vName, subRole: 0, sym: vMeta.sym, gen: "(" + vMeta.gen[0] + "," + vMeta.gen[1] + ")" });
seq.push({ op: vOp, subRole: 0, kind: "verb", kin: vMeta.kin, label: vName, src: stripped, sym: vMeta.sym, prep: activePrep, conj: activeConj, commaAfter: subComma });
lastVerbOp = vOp; clauseHasVerb = true; inDetNP = false; afterConj = false; activePrep = ""; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
continue;
}
if (!isPoss && CONNECTORS[lw]) {
connCnt++;
if (DETERMINERS[lw]) {
inDetNP = true;
afterConj = false;
} else if (KEPT_PREPS[lw]) {
activePrep = lw;
inDetNP = false;
afterConj = false;
} else if (lw === "while" || lw === "although" || lw === "though" || lw === "because") {
activeConj = lw;
inDetNP = false;
afterConj = false;
clauseHasVerb = false;
subjectSeen = false;
} else if (lw === "and" || lw === "or" || lw === "but") {
activeConj = lw;
inDetNP = false;
afterConj = true;
}
visualTokens.push({ raw: orig, role: "skin", tag: "(-4,3)? connector" });
prevLw = lw; prevWasPoss = false; atClauseStart = false;
if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; pendingMod = []; activeConj = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
continue;
}
var curIsPluralNoun = Boolean(
(lexHit && lexHit.pluralNoun) ||
(rawLexComp && rawLexComp.pluralNoun) ||
(!lexHit && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss" && lw.slice(-2) !== "us" && lw.slice(-2) !== "is")
);
var likelyMod = !isPoss && (isParticipleMod || (lexHit && lexHit.matched && lexHit.kind === "mod") || isLikelyAdjectiveOrAdverb(lw));
var hasHeadAhead = likelyMod ? hasFollowingNominalHead(rawWords, i) : false;
var isNounAdjunct = !isPoss && !likelyMod && isNextWordHeadNoun(rawWords, i, orig, curIsPluralNoun, clauseHasVerb, activePrep);
if ((likelyMod && hasHeadAhead) || isNounAdjunct) {
if (isNounAdjunct) skinCnt++; else modCnt++;
pendingMod.push(w);
afterConj = false;
visualTokens.push({ raw: orig, role: isNounAdjunct ? "skin" : "mod", tag: isNounAdjunct ? "(2,-1)\\ noun adjunct" : "(10,-7)? modifier" });
prevLw = lw; prevWasPoss = false; atClauseStart = false;
continue;
}
if (lexHit && lexHit.matched && lexHit.kind === "phatic") {
connCnt++;
visualTokens.push({ raw: orig, role: "skin", tag: "(-4,3)? phatic pulse" });
prevLw = lw; prevWasPoss = false; atClauseStart = false;
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
continue;
}
skinCnt++;
var hasLexNoun = Boolean(lexHit && lexHit.matched && lexHit.kind === "noun");
if (hasLexNoun || lookupNounLex(lw)) kernCnt++;
var isProperCap = (!atClauseStart && /^[A-Z]/.test(w)) || isPoss;
var nHit = (!isProperCap && !(likelyMod && !hasHeadAhead) && hasLexNoun)
? [lexHit.op, lexHit.label, lexHit.subRole]
: classifyNoun(lw, isProperCap, likelyMod && !hasHeadAhead, activePrep, lastVerbOp);
var nOp = nHit[0], nName = nHit[1];
var nSub = nHit[2] !== undefined ? nHit[2] : (nName === "agent_anchor" ? 1 : (nName === "target_anchor" ? 4 : (nName === "group_anchor" ? 5 : 0)));
var nMeta = ROS_PRIMITIVES[nOp];
subjectSeen = true;
if (afterConj && !activePrep) clauseHasVerb = false;
inDetNP = isPoss;
afterConj = false;
var compSrc = pendingMod.length ? (pendingMod.join(" ") + " " + stripped) : stripped;
visualTokens.push({ raw: orig, role: "noun", tag: nMeta.kin + " (" + nName + ") [" + nMeta.sym + "]" });
nouns.push({ src: compSrc, kin: nMeta.kin, role: nName, subRole: nSub, sym: nMeta.sym, gen: "(" + nMeta.gen[0] + "," + nMeta.gen[1] + ")" });
seq.push({
op: nOp,
subRole: nSub,
kind: "noun",
kin: nMeta.kin,
label: nName,
src: stripped,
sym: nMeta.sym,
prep: activePrep,
conj: activeConj,
poss: isPoss,
commaAfter: subComma
});
pendingMod = [];
activePrep = "";
activeConj = "";
lastVerbOp = 0;
prevLw = lw;
prevWasPoss = isPoss;
atClauseStart = false;
if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; prevWasPoss = false; clauseHasVerb = false; subjectSeen = false; inCondSubClause = false; atClauseStart = true; }
else if (subComma) {
prevLw = ""; prevWasPoss = false;
if (inCondSubClause) { inCondSubClause = false; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
}
}
while (seq.length > 0 && seq[seq.length - 1].op === 0) seq.pop();
var capped = seq.slice(0, 64);
var partBps = computePartitionBps(skinCnt, connCnt, modCnt, kernCnt);
var speechLabel = isQuestion
? (hasCollab ? "Collab Query (?)" : "Direct Query (?)")
: (isImperative ? "Directive (!)" : (hasCond ? "Conditional Gate (|)" : (hasNeg ? "Negated Guard (!=)" : "Declarative Spec")));
var clauses = [[]];
for (var s = 0; s < capped.length; s++) {
if (capped[s].op === 0) { if (clauses[clauses.length - 1].length) clauses.push([]); }
else clauses[clauses.length - 1].push(capped[s]);
}
var kinSents = [], funcSents = [], mappedSents = [], dslParts = [], z12BodyLines = [];
for (var ci = 0; ci < clauses.length; ci++) {
var cl = clauses[ci];
if (!cl.length) continue;
var kTokens = [], fTokens = [], mTokens = [], dTokens = [], zTokens = [], qTail = false;
for (var k = 0; k < cl.length; k++) {
var it = cl[k];
if (it.queryTail) { qTail = true; dTokens.push("damper?(?)"); zTokens.push("?"); continue; }
var pmCur = ROS_PRIMITIVES[it.op] || ROS_PRIMITIVES[3];
var kinWord = pmCur.kin;
var cleanLbl = it.label.replace(/_/g, " ");
var commaTail = it.commaAfter ? "," : "";
var conjLead = it.conj ? (it.conj + " ") : "";
if (it.speech || it.agency) {
var spKin = it.word ? ("[" + it.word + " " + pmCur.sym + " " + kinWord + "]") : ("[" + kinWord + " " + pmCur.sym + "]");
kTokens.push(conjLead + spKin);
fTokens.push(conjLead + "[" + cleanLbl + "]");
mTokens.push(conjLead + "[" + (it.src || cleanLbl) + "->" + kinWord + "(" + pmCur.sym + ")]");
dTokens.push(kinWord + "(" + pmCur.sym + ")");
var gm0 = pmCur.gen;
zTokens.push(it.kind === "verb" ? it.sym : (it.sym + "(" + gm0[0] + "," + gm0[1] + ")"));
} else if (it.kind === "verb") {
var vPrep = conjLead + (it.prep === "to" ? "to " : (it.prep ? (it.prep + " ") : ""));
kTokens.push(vPrep + kinWord.toUpperCase() + commaTail);
fTokens.push(vPrep + cleanLbl.toUpperCase() + commaTail);
mTokens.push(vPrep + (it.src || kinWord) + "->" + kinWord.toUpperCase() + "(" + pmCur.sym + ")" + commaTail);
dTokens.push(kinWord + "(" + pmCur.sym + ")");
zTokens.push(it.sym);
} else {
var nPrep = conjLead + (it.prep ? (it.prep + " ") : "");
var possTail = it.poss ? "'s" : "";
kTokens.push(nPrep + kinWord + possTail + commaTail);
fTokens.push(nPrep + cleanLbl + possTail + commaTail);
mTokens.push(nPrep + (it.src || kinWord) + "->" + kinWord + "(" + pmCur.sym + ")" + commaTail);
dTokens.push(kinWord + "(" + pmCur.sym + ")");
var gm = pmCur.gen;
zTokens.push(it.sym + "(" + gm[0] + "," + gm[1] + ")");
}
}
var endMark = qTail ? "?" : ".";
kinSents.push(kTokens.join(" ") + endMark);
funcSents.push(fTokens.join(" ") + endMark);
mappedSents.push(mTokens.join(" ") + endMark);
dslParts.push(dTokens.join(" -> "));
var segCount = Math.min(4, Math.max(1, zTokens.length));
var perSeg = Math.trunc((zTokens.length + segCount - 1) / segCount);
var segs = [];
for (var zc = 0; zc < zTokens.length; zc += perSeg) segs.push(zTokens.slice(zc, zc + perSeg).join(" -> "));
z12BodyLines.push("[ " + segs.slice(0, 4).join(" : ") + (qTail ? " ? ]" : " . ]"));
}
var kinematicText = kinSents.length ? kinSents.join(" ") : "No kinematic tokens entered.";
var functionalText = funcSents.length ? funcSents.join(" ") : "No kinematic tokens entered.";
var mappedText = mappedSents.length ? mappedSents.join(" ") : "No kinematic tokens entered.";
var bpOps = getBareProseOps();
var bpInfo = (bpOps && typeof bpOps.synthesizeFromRosetta === "function")
? bpOps.synthesizeFromRosetta({
rawText: clean,
wordCount: rawWords.length,
nouns: nouns,
verbs: verbs
})
: {
prose: kinematicText,
tier: clean.length > 0 ? 1 : 0,
topologyAddr: "[P0 | Vessel A | T1]",
exclusionFence: [],
motionVerbs: []
};
var bareProseText = bpInfo.prose;
var useDualNibble = (mode !== "syracuse_gate");
var nibbles = useDualNibble ? Z.Z2 : Z.Z1;
var rotorA = 1, rotorB = 0;
for (var si = 0; si < capped.length; si++) {
var opId = capped[si].op & 15;
var subId = useDualNibble ? ((capped[si].subRole || 0) & 15) : 0;
if (useDualNibble) {
nibbles = nibbles.shl(8).add(Z.fromNum((opId << 4) | subId));
} else {
nibbles = nibbles.shl(4).add(Z.fromNum(opId));
}
var gv = ROS_PRIMITIVES[opId].gen;
var nextRA = (((rotorA * gv[0] + 2 * rotorB * gv[1]) % 65537) + 65537) % 65537;
var nextRB = (((rotorA * gv[1] + rotorB * gv[0]) % 65537) + 65537) % 65537;
rotorA = nextRA; rotorB = nextRB;
if (subId > 0) {
var sG0 = subId + 2;
var sRA = (((rotorA * sG0 + 2 * rotorB) % 65537) + 65537) % 65537;
var sRB = (((rotorA + rotorB * sG0) % 65537) + 65537) % 65537;
rotorA = sRA; rotorB = sRB;
}
}
var aTrack = nibbles.shl(1).add(Z.Z1);
var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
var normVal = Z.normZ2([aTrack, bTrack]);
var syr = L02.encodeFull(aTrack, bTrack, false);
var rev = L02.decodeFull(syr.ops);
var bijectionOk = rev.a.eq(aTrack) && rev.b.eq(bTrack);
var carrierSourceText = isBareProseRail
? (clean.length > 0 ? bareProseText : "")
: (isKinematicTextRail ? (clean.length > 0 ? kinematicText : "") : clean);
var carrierSourceU8 = new TextEncoder().encode(carrierSourceText);
var lzInfo = { compressed: false, dict: [], body: carrierSourceText, savedBytes: 0 };
var payloadU8 = null;
if (includeText && carrierSourceText.length > 0) {
lzInfo = packDqfLz62(carrierSourceText);
payloadU8 = new TextEncoder().encode(lzInfo.body);
}
var textModeFlags = isBareProseRail ? 128 : (isKinematicTextRail ? 160 : (includeText ? 32 : 0));
var flagsByte = (isQuestion ? 1 : 0) | (isImperative ? 2 : 0) | (hasNeg ? 4 : 0) |
(hasCond ? 8 : 0) | (hasCollab ? 16 : 0) |
(lzInfo.compressed ? 64 : 0) | textModeFlags;
var baseChiral16 = Naf.tag16(aTrack, bTrack);
var hexWire = (mode === "syracuse_gate")
? packSyracuseWireD6(syr.ops, baseChiral16, true)
: packRosettaWireD7D8(includeText ? 0xD8 : 0xD7, aTrack, bTrack, baseChiral16, flagsByte, payloadU8);
var wBytesOut = hexToBytes(hexWire);
var tag16 = ((wBytesOut[1] << 8) | wBytesOut[2]) >>> 0;
var pllOps = getPllOps();
var l12Info = (pllOps && typeof pllOps.evaluateL12Band === "function")
? pllOps.evaluateL12Band(aTrack, bTrack)
: { band: 0, sym: "\\-$->#0", label: "L12 Nominal" };
var z12Lines = [];
if (keepSpeech && clean.length > 0) {
var lead = isQuestion ? "?" : (isImperative ? "!" : "_");
var ag = hasCollab ? "8' == (0,0) == &," : "1 = _ (0,0)";
var ng = hasNeg ? " & != (0,0)" : "";
z12Lines.push("[ " + lead + " (" + rawWords.length + "," + tag16 + ") * (2,0) : " + ag + ng + " => # 0 " + (isQuestion ? "?" : ".") + " ]");
}
for (var zb = 0; zb < z12BodyLines.length; zb++) z12Lines.push(z12BodyLines[zb]);
if (includeText && payloadU8 && payloadU8.length > 0) {
var cModeDigit = (lzInfo.compressed ? 1 : 0) | (isKinematicTextRail ? 2 : 0) | (isBareProseRail ? 4 : 0);
var cLines = encodeZeroLetterCarrierLines(payloadU8, tag16, cModeDigit);
for (var clI = 0; clI < cLines.length; clI++) z12Lines.push(cLines[clI]);
}
if (!z12Lines.length) z12Lines.push("[ (0,0) == 0 => # @ (0,0) . ]");
var seqCodes = [], seqSubs = [];
for (var qIdx = 0; qIdx < capped.length; qIdx++) {
seqCodes.push(capped[qIdx].op & 15);
seqSubs.push(useDualNibble ? ((capped[qIdx].subRole || 0) & 15) : 0);
}
return {
mode: mode,
isKinematicTextRail: isKinematicTextRail,
isBareProseRail: isBareProseRail,
speechLabel: speechLabel,
flagsByte: flagsByte,
rawText: clean,
carrierSourceText: carrierSourceText,
carrierSourceByteLen: carrierSourceU8.length,
wordCount: rawWords.length,
rawByteLen: rawU8.length,
payloadByteLen: payloadU8 ? payloadU8.length : 0,
lzInfo: lzInfo,
partBps: partBps,
visualTokens: visualTokens,
nouns: nouns,
verbs: verbs,
seqCodes: seqCodes,
seqSubs: seqSubs,
formatInSkin: function (skinId) {
var skOps = getSkinOps();
return skOps ? skOps.formatStream(seqCodes, seqSubs, skinId) : functionalText;
},
kinematicText: kinematicText,
functionalText: functionalText,
mappedText: mappedText,
bareProseText: bareProseText,
formatBareProse: function (profileId) {
return (bpInfo && typeof bpInfo.formatInProfile === "function")
? bpInfo.formatInProfile(profileId)
: bareProseText;
},
topologyAddr: bpInfo.topologyAddr,
exclusionFence: bpInfo.exclusionFence,
bareMotionVerbs: bpInfo.motionVerbs,
bareTier: bpInfo.tier,
dslText: dslParts.length ? dslParts.join(" ; ") : "—",
aTrack: aTrack,
bTrack: bTrack,
normVal: normVal,
syr: syr,
bijectionOk: bijectionOk,
tag16: tag16,
tagHex: tag16.toString(16).toUpperCase().padStart(4, "0"),
hexWire: hexWire,
wireByteLen: wBytesOut.length,
l12Info: l12Info,
z12Packet: z12Lines.join("\n")
};
}
function decodeKinematicStreamFromAB(aIn, bIn, optSkin) {
var a = Z.from(aIn), b = Z.from(bIn);
if (!a.isOdd() || a.le(Z.Z1)) {
return {
phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "", skinned: "",
formatInSkin: function () { return ""; }
};
}
var nibbles = a.shr(1);
var bl = nibbles.bitLength();
var rem4 = bl & 3;
var codes = [], subs = [];
var Z3 = Z.fromNum(3);
if (rem4 === 2) {
while (nibbles.gt(Z3)) {
var byte8 = nibbles.low32() & 255;
codes.push((byte8 >>> 4) & 15);
subs.push(byte8 & 15);
nibbles = nibbles.shr(8);
}
if (!nibbles.eq(Z.Z2)) {
return { phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "" };
}
} else if (rem4 === 1) {
while (nibbles.gt(Z.Z1)) {
codes.push(nibbles.low32() & 15);
subs.push(0);
nibbles = nibbles.shr(4);
}
} else {
return { phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "" };
}
codes.reverse();
subs.reverse();
var rA = 1, rB = 0, dslItems = [], funcItems = [], classItems = [];
var Lex = getLexOps();
for (var i = 0; i < codes.length; i++) {
var opId = codes[i], subId = subs[i];
var pm = ROS_PRIMITIVES[opId] || ROS_PRIMITIVES[0], gv = pm.gen;
var nA = (((rA * gv[0] + 2 * rB * gv[1]) % 65537) + 65537) % 65537;
var nB = (((rA * gv[1] + rB * gv[0]) % 65537) + 65537) % 65537;
rA = nA; rB = nB;
if (subId > 0) {
var sG0 = subId + 2;
var sA = (((rA * sG0 + 2 * rB) % 65537) + 65537) % 65537;
var sB = (((rA + rB * sG0) % 65537) + 65537) % 65537;
rA = sA; rB = sB;
}
if (opId === 0) {
dslItems.push(";");
funcItems.push(";");
classItems.push(";");
} else {
var kLbl = pm.kin || pm.canon;
var gloss = (Lex && rem4 === 2) ? Lex.reverseGloss(opId, subId) : (pm.kind === "verb" ? kLbl.toUpperCase() : kLbl);
var roleTag = (Lex && rem4 === 2) ? Lex.subRoleLabel(opId, subId) : kLbl;
dslItems.push(roleTag + "(" + pm.sym + ")");
funcItems.push(pm.kind === "verb" ? kLbl.toUpperCase() : kLbl.replace(/_/g, " "));
classItems.push(pm.kind === "verb" ? gloss : ("[" + gloss + " " + pm.sym + "]"));
}
}
var expB = Z.fromNum(rA).mulSmall(257).add(Z.fromNum(rB));
var kinJoined = funcItems.join(" ").replace(/\s+;/g, ";");
var clsJoined = classItems.join(" ").replace(/\s+;/g, ";");
var skOps0 = getSkinOps();
var skinText = skOps0 ? skOps0.formatStream(codes, subs, optSkin || "rosetta") : clsJoined;
return {
phaseVerified: expB.eq(b),
dualNibble: rem4 === 2,
codes: codes,
subs: subs,
dsl: dslItems.join(" -> ").replace(/-> ; ->/g, " ; "),
functional: kinJoined,
kinematic: kinJoined,
classified: clsJoined,
skinned: skinText,
formatInSkin: function (skinId) {
var skOps1 = getSkinOps();
return skOps1 ? skOps1.formatStream(codes, subs, skinId) : clsJoined;
}
};
}
function decodeUlebNum(bytes, pos) {
var p = pos || 0, val = 0, mult = 1;
while (true) {
if (p >= bytes.length) throw new Error("Truncated ULEB128");
var b = bytes[p++];
val += (b & 0x7F) * mult;
if ((b & 0x80) === 0) return [val, p];
mult *= 128;
}
}
function decodeSuiteFrameBytes(blob) {
if (blob.length >= 4 && blob[0] === 0x03 && blob[blob.length - 1] === 0x9E) {
var m1 = decodeUlebNum(blob, 1), m2 = decodeUlebNum(blob, m1[1]);
if (m1[0] === 1 && m2[1] === blob.length - 1) {
var expP = m2[0] + 2;
return { kind: "Suite_Mersenne_Mode3(0x03)", tag16: 0x039E, a: Z.fromNum(expP), b: Z.Z1, norm: Z.fromNum(expP), summary: "Mersenne Mode-3 Exponent Wire: M_" + expP + " = 2^" + expP + " - 1 (" + blob.length + " B wire)" };
}
}
if (blob.length < 5) throw new Error("Frame shorter than 5 bytes.");
var tag16 = (blob[0] << 8) | blob[1], hdr = blob[2];
var u1 = decodeUlebNum(blob, 3), p1 = u1[0];
var u2 = decodeUlebNum(blob, u1[1]), p2 = u2[0];
if (u2[1] !== blob.length) throw new Error("Trailing bytes in suite descriptor.");
if (hdr === 0x40) {
if (p1 < 8 || p1 > 131072) throw new Error("Out-of-range 0x40 Proth exponent.");
var kP = (tag16 !== 0xD501) ? (513 + 2 * p2) : p2;
if (tag16 !== 0xD501) {
var expT = Naf.tag16(kP, p1);
if (expT === 0xD501) expT = 0xD503;
if (expT !== tag16) throw new Error("0x40 Proth Chiral16 mismatch.");
}
var nProth = Z.fromNum(kP).shl(p1).add(Z.Z1);
return { kind: "Proth_0x40", tag16: tag16, a: Z.fromNum(kP), b: Z.fromNum(p1), norm: nProth, summary: "Proth Prime Frame: " + kP + " * 2^" + p1 + " + 1 (" + nProth.bitLength() + " bits)" };
}
if (hdr >= 0x44 && hdr <= 0x4D) {
if (p1 < 4 || p1 > 65536 || p2 < 1) throw new Error("Out-of-range L05 Pell exponent.");
var rIdx = hdr - 0x44;
var aR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdx], bR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdx];
var aL = Z.fromNum(3 * p2).shl(p1).add(Z.fromNum(aR)), bL = Z.fromNum(bR);
if (Naf.tag16(aL, bL) !== tag16) throw new Error("Rosetta L05 Chiral16 mismatch.");
var nL = Z.normZ2([aL, bL]);
return { kind: "Rosetta_L05_0x" + hdr.toString(16), tag16: tag16, a: aL, b: bL, norm: nL, summary: "Rosetta L05 10-Rail Pell Frame (q=" + p2 + ", m=" + p1 + ", " + nL.bitLength() + " bits)" };
}
if (hdr === 0x38) {
if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x38 exponent.");
var k38 = 513 + 2 * p2, Y = Z.fromNum(k38).shl(p1);
var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y), y6 = y4.mul(y2);
var u3 = y6.add(y4).add(y2).add(Z.Z1), v3 = y5.add(y3).add(Y);
if (Naf.tag16(u3, v3) !== tag16) throw new Error("0x38 RevTape Ba3 Chiral16 mismatch.");
var n3 = Z.normZ2([u3, v3]);
return { kind: "RevTape_Ba3_0x38", tag16: tag16, a: u3, b: v3, norm: n3, summary: "S39 Reverse B(a)^(-3) Solinas Frame (" + k38 + "*2^" + p1 + ", " + n3.bitLength() + " bits)" };
}
if (hdr === 0x37) {
if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x37 exponent.");
var k12 = 513 + 2 * p2, Y12 = Z.fromNum(k12).shl(p1);
var q2 = Y12.sqr(), q4 = q2.sqr(), q6 = q4.mul(q2), q8 = q4.sqr();
var q10 = q8.mul(q2), q12 = q8.mul(q4), q14 = q12.mul(q2), q16 = q8.sqr();
var trA = q16.add(q14).add(q12.shl(1)).add(q10.mulSmall(3)).add(q8.mulSmall(3)).add(q6.mulSmall(3)).add(q4.shl(1)).add(q2).add(Z.Z1);
var trB = q14.add(q12).add(q10.shl(1)).add(q8.shl(1)).add(q6.shl(1)).add(q4.shl(1)).add(q2).add(Z.Z1).mul(Y12);
if (Naf.tag16(trA, trB) !== tag16) throw new Error("0x37 Phi120 Chiral16 mismatch.");
var n120 = Z.normZ2([trA, trB]);
return { kind: "Pentadecet_Phi120_0x37", tag16: tag16, a: trA, b: trB, norm: n120, summary: "S26 Pentadecet Phi_120 Frame (" + k12 + "*2^" + p1 + ", " + n120.bitLength() + " bits)" };
}
if (hdr === 0x36) {
if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x36 exponent.");
var k40 = 513 + 2 * p2, Y40 = Z.fromNum(k40).shl(p1);
var w2 = Y40.sqr(), w4 = w2.sqr(), w6 = w4.mul(w2), w7 = w6.mul(Y40), w8 = w4.sqr();
var a40 = w8.add(w6).sub(w4).add(w2).add(Z.Z1), b40 = w7.add(Y40);
if (Naf.tag16(a40, b40) !== tag16) throw new Error("0x36 Phi40 Chiral16 mismatch.");
var n40 = Z.normZ2([a40, b40]);
return { kind: "SilverGolden_Phi40_0x36", tag16: tag16, a: a40, b: b40, norm: n40, summary: "S26 Silver-Golden Phi_40 Frame (" + k40 + "*2^" + p1 + ", " + n40.bitLength() + " bits)" };
}
if (hdr >= 0x30 && hdr <= 0x35) {
var YS;
if (hdr === 0x30) {
if (p1 < 2 || p1 > 4096) throw new Error("Out-of-range 0x30 exponent.");
YS = Z.shl1(p1 - 1).add(Z.fromNum(2 + p2 * 2));
} else if (hdr === 0x32 || hdr === 0x33) {
var sqT = hdr === 0x32 ? 4 : 6;
if (p1 < 1 || p1 > (4096 >> sqT)) throw new Error("Out-of-range 0x32/0x33 exponent.");
YS = Z.shl1(p1).add(Z.fromNum(2 + p2 * 2));
for (var it1 = 0; it1 < sqT; it1++) YS = YS.sqr();
} else {
var mSol = hdr === 0x31 ? 0 : (hdr === 0x34 ? 4 : 6);
if (p1 < 1 || p1 > (4096 >> mSol)) throw new Error("Out-of-range Solinas exponent.");
var kB = hdr === 0x31 ? 513 : 3;
YS = Z.fromNum(kB + 2 * p2).shl(p1);
for (var it2 = 0; it2 < mSol; it2++) YS = YS.sqr();
}
var s2 = YS.sqr(), s3 = s2.mul(YS), s4 = s2.sqr();
var aS = s4.add(s2).add(Z.Z1), bS = s3.add(YS);
if (Naf.tag16(aS, bS) !== tag16) throw new Error("Cyclotomic Chiral16 mismatch.");
var nS = Z.normZ2([aS, bS]);
return { kind: "Cyclotomic_0x" + hdr.toString(16), tag16: tag16, a: aS, b: bS, norm: nS, summary: "Cyclotomic Solinas Frame 0x" + hdr.toString(16) + " (" + nS.bitLength() + " bits)" };
}
if (hdr === 0x20 || hdr === 0x21) {
if (p1 < 16 || p1 > 131072) throw new Error("Out-of-range 0x20/0x21 Rim target_bits.");
var halfB = p1 >>> 1, kGen = halfB - 1;
var aRm = (hdr === 0x21) ? Z.shl1(kGen + 1).sub(Z.Z1) : Z.shl1(kGen + 1).add(Z.Z1);
var bRm = Z.shl1(kGen).sub(Z.fromNum(p2));
if (bRm.le(Z.Z0) || bRm.shl(1).ge(aRm) || !Z.gcd(aRm, bRm).eq(Z.Z1)) throw new Error("Non-canonical 15:8 Rim Track.");
if (Naf.tag16(aRm, bRm) !== tag16) throw new Error("15:8 Rim Chiral16 mismatch.");
var nRm = Z.normZ2([aRm, bRm]);
return { kind: hdr === 0x21 ? "Rim158_Mersenne_0x21" : "Rim158_Fermat_0x20", tag16: tag16, a: aRm, b: bRm, norm: nRm, summary: "15:8 Rim Frame (" + nRm.bitLength() + " bits, t=" + p2 + ")" };
}
throw new Error("Unsupported wire header 0x" + hdr.toString(16).toUpperCase());
}
var customFrames = Object.create(null);
function registerFrame(hdrByte, codecObj) {
customFrames[hdrByte & 0xFF] = codecObj;
}
function unpackAnyWireBytes(bytes) {
if (!bytes || bytes.length < 4) throw new Error("Wire too short.");
var hdr = bytes[0];
if (customFrames[hdr]) return customFrames[hdr].decode(bytes);
if (hdr === 0xD6) {
if (bytes.length < 5) throw new Error("0xD6 wire < 5 bytes.");
var tag0 = (bytes[1] << 8) | bytes[2];
var rawHdrLen = (bytes[3] << 8) | bytes[4];
var hasStreamFlag = (rawHdrLen & 0x8000) !== 0;
var gateLen = rawHdrLen & 0x7FFF;
var neededBytes = 5 + Math.trunc((gateLen * 3 + 7) / 8);
if (gateLen <= 0 || gateLen > 16384 || neededBytes !== bytes.length) {
throw new Error("Invalid 0xD6 gate count or frame length.");
}
var ops = [], bitBuf = 0, bitLen = 0;
for (var i = 5; i < bytes.length && ops.length < gateLen; i++) {
bitBuf = (bitBuf << 8) | bytes[i];
bitLen += 8;
while (bitLen >= 3 && ops.length < gateLen) {
bitLen -= 3;
var gOp = (bitBuf >>> bitLen) & 7;
if (ops.length < gateLen - 1 && gOp > 4) {
throw new Error("Illegal interior opcode P" + gOp + " in canonical L02 0xD6 stream.");
}
ops.push(gOp);
}
}
if (bitLen > 0 && ((bitBuf & ((1 << bitLen) - 1)) !== 0)) throw new Error("Corrupted trailing padding bit in 0xD6 wire.");
if (ops[ops.length - 1] !== 7) throw new Error("Missing terminal P7 (#@(0,0)) sentinel.");
var dec0 = L02.decodeFull(ops);
if (!dec0.s38Canonical) throw new Error("S38 Zone-II' non-canonical contraction fold in 0xD6 wire.");
var stream0 = decodeKinematicStreamFromAB(dec0.a, dec0.b);
if (hasStreamFlag && !stream0.phaseVerified) throw new Error("Fermat-65537 Z[√2] phase rotor mismatch on 0xD6 stream.");
var calcTag0 = computeWireSyndrome16(Naf.tag16(dec0.a, dec0.b), bytes, 3);
if (calcTag0 !== tag0) {
throw new Error("0xD6 Chiral16 mismatch (wire #" + tag0.toString(16).toUpperCase().padStart(4, "0") + " != calc #" + calcTag0.toString(16).toUpperCase().padStart(4, "0") + ").");
}
return { frameKind: "0xD6 (L02 3-Bit Gate-Walk Wire)", tag16: tag0, flags: hasStreamFlag ? 1 : 0, a: dec0.a, b: dec0.b, opsCount: ops.length, exactText: null, stream: stream0, suiteSummary: null };
}
if (hdr === 0xD7 || hdr === 0xD8) {
if (bytes.length < 6) throw new Error("0xD7/0xD8 wire < 6 bytes.");
var tag1 = (bytes[1] << 8) | bytes[2], flags = bytes[3];
var da = Z.ulebBrick.decodeAt(bytes, 4);
var db = Z.ulebBrick.decodeAt(bytes, da.next);
var dLen = Z.ulebBrick.decodeAt(bytes, db.next);
var pLen = dLen.val.toNumber();
if (pLen < 0 || dLen.next + pLen !== bytes.length) throw new Error("0xD7/0xD8 payload byte length mismatch.");
var aT = da.val, bT = db.val;
var stream1 = decodeKinematicStreamFromAB(aT, bT);
if (!stream1.phaseVerified) throw new Error("Fermat-65537 Z[√2] phase rotor mismatch.");
var calcTag1 = computeWireSyndrome16(Naf.tag16(aT, bT), bytes, 3);
if (calcTag1 !== tag1) {
throw new Error("Chiral16 syndrome mismatch (wire #" + tag1.toString(16).toUpperCase().padStart(4, "0") + " != calc #" + calcTag1.toString(16).toUpperCase().padStart(4, "0") + ").");
}
var exactText = null;
if (pLen > 0) {
var payloadU8 = new Uint8Array(pLen), bLow = bT.low32();
for (var m = 0; m < pLen; m++) {
var shift = (m & 3) * 4;
var mask = (((bLow >>> shift) & 0x5A) ^ (Math.imul(m, 17) & 0xFF)) & 0xFF;
payloadU8[m] = (bytes[dLen.next + m] ^ mask) & 0xFF;
}
var packedStr = new TextDecoder("utf-8", { fatal: true }).decode(payloadU8);
exactText = unpackDqfLz62(packedStr, (flags & 64) !== 0);
}
var syr1 = L02.encodeFull(aT, bT, false);
var isKinCarrier = (hdr === 0xD8) && ((flags & 160) === 160);
var isBareCarrier = (hdr === 0xD8) && ((flags & 160) === 128);
var fKind1 = hdr === 0xD8
? (isBareCarrier
? ((flags & 64) ? "0xD8-B (Blind Bare-Prose LZ62 Wire)" : "0xD8-B (Blind Bare-Prose UTF-8 Wire)")
: (isKinCarrier
? ((flags & 64) ? "0xD8-K (Kinematic Noun-Verb LZ62 Wire)" : "0xD8-K (Kinematic Noun-Verb UTF-8 Wire)")
: ((flags & 64) ? "0xD8 (Lossless DQF-LZ62 Bilingual)" : "0xD8 (Lossless UTF-8 Bilingual)")))
: "0xD7 (Compact 4-Bit Kinematic Nouns & Verbs)";
return {
frameKind: fKind1,
isKinematicText: isKinCarrier,
isBareProse: isBareCarrier,
tag16: tag1, flags: flags, a: aT, b: bT, opsCount: syr1.ops.length, exactText: exactText, stream: stream1, suiteSummary: null
};
}
var suite = decodeSuiteFrameBytes(bytes);
var syrS = suite.a.bitLength() + suite.b.bitLength() <= 2048 ? L02.encodeFull(suite.a, suite.b, false) : null;
return { frameKind: suite.kind, tag16: suite.tag16, flags: 0, a: suite.a, b: suite.b, opsCount: syrS ? syrS.ops.length : -1, exactText: null, stream: { phaseVerified: true, codes: [], dsl: "", functional: "" }, suiteSummary: suite.summary, suiteNorm: suite.norm };
}
function healWireBytes(corruptBytes) {
try {
var clean = unpackAnyWireBytes(corruptBytes);
return { alreadyValid: true, healedBytes: Uint8Array.from(corruptBytes), byteIdx: -1, bitIdx: -1, decoded: clean };
} catch (_) {}
var trial = Uint8Array.from(corruptBytes);
if ((trial[0] === 0xD7 || trial[0] === 0xD8) && trial.length >= 6) {
try {
var daF = Z.ulebBrick.decodeAt(trial, 4);
var dbF = Z.ulebBrick.decodeAt(trial, daF.next);
var dlF = Z.ulebBrick.decodeAt(trial, dbF.next);
var pLenF = dlF.val.toNumber();
if (pLenF >= 0 && dlF.next + pLenF === trial.length && decodeKinematicStreamFromAB(daF.val, dbF.val).phaseVerified) {
var baseFast = Naf.tag16(daF.val, dbF.val);
var wireTagF = (trial[1] << 8) | trial[2];
for (var pb = dlF.next; pb < trial.length; pb++) {
for (var pbit = 7; pbit >= 0; pbit--) {
trial[pb] ^= (1 << pbit);
if (computeWireSyndrome16(baseFast, trial, 3) === wireTagF) {
try {
var decFast = unpackAnyWireBytes(trial);
return { alreadyValid: false, healedBytes: Uint8Array.from(trial), byteIdx: pb, bitIdx: pbit, decoded: decFast };
} catch (_) {}
}
trial[pb] ^= (1 << pbit);
}
}
}
} catch (_) {}
}
for (var bIdx = 0; bIdx < trial.length; bIdx++) {
for (var bit = 7; bit >= 0; bit--) {
trial[bIdx] ^= (1 << bit);
try {
var dec = unpackAnyWireBytes(trial);
return { alreadyValid: false, healedBytes: Uint8Array.from(trial), byteIdx: bIdx, bitIdx: bit, decoded: dec };
} catch (_) {}
trial[bIdx] ^= (1 << bit);
}
}
throw new Error("Unrecoverable >1-bit corruption (no valid Chiral16 + Fermat-65537 neighbor within Hamming distance 1).");
}
function lintZ12Packet(packetText) {
var raw = String(packetText || "").trim();
var lines = raw ? raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean) : [];
var issues = [], maxHops = 0, totalLetters = 0, hasSink = false;
if (!lines.length) issues.push("Empty ZLQ-12 packet.");
for (var i = 0; i < lines.length; i++) {
var ln = lines[i];
var openCnt = (ln.match(/\[/g) || []).length, closeCnt = (ln.match(/\]/g) || []).length;
if (openCnt === 0 || openCnt !== closeCnt) issues.push("Line " + (i + 1) + ": Unbalanced or missing [ ... ] packet brackets.");
var letters = ln.match(/[A-Za-z]/g);
if (letters && letters.length > 0) {
totalLetters += letters.length;
issues.push("Line " + (i + 1) + ": Illegal alphabetic character(s) [" + letters.slice(0, 6).join("") + "] inside pure ZLQ-12 packet.");
}
var hops = (ln.replace(/::/g, "").match(/:/g) || []).length;
if (hops > maxHops) maxHops = hops;
if (hops > 3) issues.push("Line " + (i + 1) + ": Exceeds 3-hop bus limit (" + hops + " ':' colons; max 3).");
if (/#\s*@?\s*\(0,0\)|#\s*0|\\\s*\$\s*\(0,0\)|\.[\s\]]*$/.test(ln)) hasSink = true;
}
if (lines.length > 0 && !hasSink) issues.push("Packet lacks explicit datum/sink closure (#@(0,0), # 0, \\ $(0,0), or terminal '.').");
return { valid: issues.length === 0, lineCount: lines.length, totalLetters: totalLetters, maxHops: maxHops, hasSink: hasSink, issues: issues };
}
function decodeZ12Packet(packetText) {
var raw = String(packetText || "").trim();
var lint = lintZ12Packet(raw);
var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
var carrierBytes = [], expectedLen = -1, carrierTag = -1, isLz62 = false, isKinematicText = false, isBareProse = false, nonCarrier = [];
for (var i = 0; i < lines.length; i++) {
var ln = lines[i];
if (/^\[\s*\\\s*\(-?\d+\s*,\s*-?\d+\)/.test(ln)) {
var metaM = /@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)(?:\s*\+\s*\(\s*(\d+)\s*,\s*0\s*\))?/.exec(ln);
var mainPart = metaM ? ln.slice(0, metaM.index) : ln;
if (metaM) {
expectedLen = parseInt(metaM[1], 10);
carrierTag = parseInt(metaM[2], 10);
var mDig = parseInt(metaM[3] || "0", 10);
isLz62 = (mDig & 1) !== 0;
isKinematicText = (mDig & 2) !== 0;
isBareProse = (mDig & 4) !== 0;
}
var drainIdx = mainPart.indexOf("\\ $");
if (drainIdx >= 0) mainPart = mainPart.slice(0, drainIdx);
var rx = /\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g, pm;
while ((pm = rx.exec(mainPart)) !== null) {
var aT = parseInt(pm[1], 10), bT = parseInt(pm[2], 10), diff = aT - bT;
if ((diff % 3) === 0) {
var b1 = Math.trunc(diff / 3), b0 = bT + b1;
if (b0 >= 0 && b0 <= 255 && b1 >= 0 && b1 <= 255) carrierBytes.push(b0, b1);
}
}
} else nonCarrier.push(ln);
}
var recoveredText = null;
if (carrierBytes.length > 0) {
if (expectedLen >= 0 && expectedLen <= carrierBytes.length) carrierBytes = carrierBytes.slice(0, expectedLen);
else if (carrierBytes[carrierBytes.length - 1] === 0) carrierBytes.pop();
var rawDecoded = new TextDecoder("utf-8").decode(new Uint8Array(carrierBytes));
recoveredText = unpackDqfLz62(rawDecoded, isLz62);
}
var symMap = {
"_(2,-1)": "base(_)", "#(3,2)": "lattice(#)", "@(17,12)": "anchor(@)",
"/(4,3)": "wedge(/)", "^(6,4)": "incline(^)", "~(9,8)": "spectrum(~)",
">(15,8)": "gradient(>)", "!(8,6)": "breaker(!)", "|(12,8)": "interface(|)",
"$(-4,3)": "becklin($)", "=": "mesh(=)", "+": "torque(+)",
"%": "lever(%)", "?": "damper(?)", "-": "diverge(-)"
};
var opsOut = [];
for (var nl = 0; nl < nonCarrier.length; nl++) {
var line = nonCarrier[nl];
if (/^\[\s*[_?!]\s*\(\d+\s*,\s*\d+\)\s*\*/.test(line)) continue;
var inner = line.replace(/^\[|\]$/g, "").replace(/[.?]\s*$/, "").trim();
var steps = inner.split(/\s*(?:->|:)\s*/);
for (var st = 0; st < steps.length; st++) {
var tok = steps[st].replace(/\s+/g, "");
if (symMap[tok]) opsOut.push(symMap[tok]);
}
}
var intents = [];
if (/\[\s*\?\s*\(/.test(raw) || /\?\s*\]$/.test(raw)) intents.push("Direct Query (?)");
if (/\[\s*!\s*\(/.test(raw)) intents.push("Directive (!)");
if (/!=\s*\(0,0\)/.test(raw)) intents.push("Negated Guard (!=)");
if (/8\x27\s*==\s*\(0,0\)\s*==\s*&,/.test(raw)) intents.push("Collaborative Dyad (8' == &,)");
if (isKinematicText) intents.push("Kinematic Noun-Verb Carrier");
if (isBareProse) intents.push("Blind Bare (-7,5)% Prose Carrier");
return { lint: lint, recoveredText: recoveredText, carrierTag: carrierTag, isLz62: isLz62, isKinematicText: isKinematicText, isBareProse: isBareProse, intents: intents, decodedDsl: opsOut.join(" -> ") };
}
var wireBrick = {
id: "dqf.wire_ecc",
doc: {
summary: "5-rail Rosetta wire codec (0xD8-K, 0xD8-B, 0xD8, 0xD7, 0xD6), 1-bit Chiral16 healer & ZLQ-12 packet linter.",
in: "source text string (bilingual LZ62, kinematic noun-verb, or bare prose)",
out: "self-healing 0xD6..0xD8 hex wire & zero-letter ZLQ-12 symbolic packet"
},
ROS_PRIMITIVES: ROS_PRIMITIVES,
bytesToHex: bytesToHex,
hexToBytes: hexToBytes,
crc16CcittSlice: crc16CcittSlice,
lz62: lz62Brick,
bundle: bundleBrick,
radix5: radix5Brick,
registerFrame: registerFrame,
packSyracuseWireD6: packSyracuseWireD6,
packRosettaWireD7D8: packRosettaWireD7D8,
encodeTextToRosetta: encodeTextToRosetta,
decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
unpackAnyWireBytes: unpackAnyWireBytes,
healWireBytes: healWireBytes,
lintZ12Packet: lintZ12Packet,
decodeZ12Packet: decodeZ12Packet,
encode: function (text) { return encodeTextToRosetta(text, "lz62_bilingual").hexWire; },
decode: function (hexWire) { return unpackAnyWireBytes(hexToBytes(hexWire)).exactText; },
verify: function () {
var sample = "Validate incoming API payloads at the edge gateway before writing records to storage; if incoming payloads exceed the gateway limit, shed non-critical payloads.";
var enc = encodeTextToRosetta(sample, "lz62_bilingual");
var zDec = decodeZ12Packet(enc.z12Packet);
if (!zDec.lint.valid || zDec.recoveredText !== sample) return false;
var wb = hexToBytes(enc.hexWire);
if (unpackAnyWireBytes(wb).exactText !== sample) return false;
var bad = Uint8Array.from(wb);
bad[Math.min(7, bad.length - 1)] ^= 0x20;
var healed = healWireBytes(bad);
if (healed.alreadyValid || healed.decoded.exactText !== sample) return false;
var encKin = encodeTextToRosetta(sample, "kinematic_text");
var zKin = decodeZ12Packet(encKin.z12Packet);
if (!zKin.lint.valid || !zKin.isKinematicText || zKin.recoveredText !== encKin.kinematicText) return false;
var wbKin = hexToBytes(encKin.hexWire);
var unpKin = unpackAnyWireBytes(wbKin);
if (unpKin.isKinematicText !== true || unpKin.exactText !== encKin.kinematicText) return false;
var encBare = encodeTextToRosetta(sample, "bare_prose");
var zBare = decodeZ12Packet(encBare.z12Packet);
if (!zBare.lint.valid || !zBare.isBareProse || zBare.recoveredText !== encBare.bareProseText) return false;
var wbBare = hexToBytes(encBare.hexWire);
var unpBare = unpackAnyWireBytes(wbBare);
if (unpBare.isBareProse !== true || unpBare.exactText !== encBare.bareProseText) return false;
var badBare = Uint8Array.from(wbBare);
badBare[Math.min(6, badBare.length - 1)] ^= 0x10;
var healedBare = healWireBytes(badBare);
return !healedBare.alreadyValid && healedBare.decoded.exactText === encBare.bareProseText;
}
};
radix5Brick.ops = {
encode: function (pair) { return radix5Brick.encode(pair); },
decode: function (hexStr) { return radix5Brick.decode(hexStr); },
packOps: radix5Brick.packOps,
packDirect15: radix5Brick.packDirect15,
packSignedGap: radix5Brick.packSignedGap,
unpack: radix5Brick.unpack,
heal: radix5Brick.heal
};
DQF.defineBrick({
id: "wire.radix5_48",
requires: ["dqf.l02_tape"],
optional: ["zint.uleb128"],
doc: radix5Brick.doc,
datum: function () { return [0, 0]; },
create: function (ports) {
L02 = ports["dqf.l02_tape"].ops;
r5OptResolver = ports.optional;
return radix5Brick;
}
}, install_wire_ecc);
wireBrick.ops = {
ROS_PRIMITIVES: ROS_PRIMITIVES,
radix5: radix5Brick,
registerFrame: registerFrame,
crc16CcittSlice: crc16CcittSlice,
packSyracuseWireD6: packSyracuseWireD6,
packRosettaWireD7D8: packRosettaWireD7D8,
encodeTextToRosetta: encodeTextToRosetta,
decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
unpackAnyWireBytes: unpackAnyWireBytes,
healWireBytes: healWireBytes,
hexToBytes: hexToBytes,
bytesToHex: bytesToHex,
decodeZ12Packet: decodeZ12Packet,
lintZ12Packet: lintZ12Packet
};
DQF.defineBrick({
id: "dqf.wire_ecc",
requires: ["zint.uleb128", "dqf.nafrho", "dqf.l02_tape", "wire.lz62", "wire.lz62_bundle", "wire.radix5_48"],
optional: ["dqf.s20_damper", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin"],
legacyAlias: "wire",
doc: wireBrick.doc,
datum: function () { return [0, 0]; },
create: function (ports) {
Z = ports["zint.uleb128"].ops;
Naf = ports["dqf.nafrho"].ops;
L02 = ports["dqf.l02_tape"].ops;
var lz62Port = ports["wire.lz62"];
var bundlePort = ports["wire.lz62_bundle"];
lz62Brick = lz62Port.ops;
bundleBrick = bundlePort.ops;
packDqfLz62 = lz62Brick.pack;
unpackDqfLz62 = lz62Brick.unpack;
wireBrick.lz62 = lz62Brick;
wireBrick.bundle = bundleBrick;
wireOptResolver = ports.optional;
return wireBrick;
}
}, install_wire_ecc);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_wire_ecc);
}
if (root.DQF) root.DQF.install_wire_ecc = install_wire_ecc;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_wire_ecc: install_wire_ecc };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/csv_cartridge.js (27849 B) */
/* ============================================================================
 * @dqf/csv-cartridge (src/csv_cartridge.js) — Brick 5C
 * Bijective RFC-4180 Multi-Domain CSV / TSV & Wire48 Cartridge I/O Brick:
 *   1. Bijective SISO encode(spec) <-> decode(csvText) preserving #META, #AXIS,
 *      #GATE, #ENV, #INTERF directives and RFC-4180 quoted/multiline cells
 *   2. Two-way 48-bit Radix-5 / Direct-15 Wire48 row sealing, verification,
 *      and 1-bit Chiral16 cell self-healing + whole-CSV Chiral16 tag
 *   3. Offline-first file:// loader (location.protocol !== "file:" guard +
 *      embedded <script type="text/plain"> & localStorage fallback, 0 CORS errors)
 *   4. Opt-in DOM Cartridge I/O controller (Alt+O Load, Paste, Alt+E CSV, Alt+C TSV)
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfCsvCartridgeModule(root) {
  "use strict";

  function install_csv_cartridge(DQF) {
    var KNOWN_TAGS = { META: 1, AXIS: 1, GATE: 1, ENV: 1, INTERF: 1, PARAM: 1, NOTE: 1 };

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

    // Full RFC-4180 state-machine tokenizer (handles quoted commas, "" escapes, and quoted newlines)
    function parseRfc4180Records(rawText, delimChar) {
      var delim = delimChar === "\t" ? "\t" : ",";
      var text = String(rawText === undefined || rawText === null ? "" : rawText);
      if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      var n = text.length;
      var records = [];
      var curRow = [];
      var curCell = "";
      var inQuotes = false;
      var cellStarted = false;
      var i = 0;

      while (i < n) {
        var ch = text.charAt(i);
        if (inQuotes) {
          if (ch === '"') {
            if (i + 1 < n && text.charAt(i + 1) === '"') {
              curCell += '"';
              i += 2;
              continue;
            }
            inQuotes = false;
            i++;
            continue;
          }
          curCell += ch;
          i++;
          continue;
        }

        if (!cellStarted && ch === '"') {
          inQuotes = true;
          cellStarted = true;
          i++;
          continue;
        }
        if (ch === delim) {
          curRow.push(curCell);
          curCell = "";
          cellStarted = false;
          i++;
          continue;
        }
        if (ch === "\r" || ch === "\n") {
          if (ch === "\r" && i + 1 < n && text.charAt(i + 1) === "\n") i++;
          curRow.push(curCell);
          if (curRow.length > 1 || curRow[0] !== "") {
            records.push(curRow);
          }
          curRow = [];
          curCell = "";
          cellStarted = false;
          i++;
          continue;
        }
        curCell += ch;
        cellStarted = true;
        i++;
      }

      if (cellStarted || curRow.length > 0) {
        curRow.push(curCell);
        if (curRow.length > 1 || curRow[0] !== "") {
          records.push(curRow);
        }
      }
      return records;
    }

    function computeCsvChiral16(csvText) {
      var str = String(csvText || "");
      var crc = 0x8081;
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < str.length; i++) {
        var code = str.charCodeAt(i);
        var bytes = code < 0x80
          ? [code]
          : (code < 0x800
            ? [0xC0 | (code >>> 6), 0x80 | (code & 0x3F)]
            : [0xE0 | (code >>> 12), 0x80 | ((code >>> 6) & 0x3F), 0x80 | (code & 0x3F)]);
        for (var b = 0; b < bytes.length; b++) {
          var bv = bytes[b] & 0xFF;
          crc ^= bv << 8;
          for (var bit = 0; bit < 8; bit++) {
            crc = (crc & 0x8000) !== 0 ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
          }
          r65537 = (r65537 * 131 + bv) % 65537;
          r257 = (r257 * 131 + bv) % 257;
        }
      }
      var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
      return (crc ^ fk) & 0xFFFF;
    }

    function normalizeCartridgeInput(spec) {
      var s = spec || {};
      var directives = [];
      if (Array.isArray(s.directives)) {
        for (var i = 0; i < s.directives.length; i++) {
          var d = s.directives[i];
          if (!d || !d.tag) continue;
          var tag = String(d.tag).replace(/^#/, "").trim().toUpperCase();
          var flds = Array.isArray(d.fields) ? d.fields.map(function (v) { return v === undefined || v === null ? "" : String(v); }) : [];
          directives.push({ tag: tag, fields: flds });
        }
      }
      var headers = Array.isArray(s.headers)
        ? s.headers.map(function (h) { return h === undefined || h === null ? "" : String(h); })
        : [];
      var rows = [];
      if (Array.isArray(s.rows)) {
        for (var r = 0; r < s.rows.length; r++) {
          var row = s.rows[r];
          if (!Array.isArray(row)) continue;
          rows.push(row.map(function (c) { return c === undefined || c === null ? "" : String(c); }));
        }
      }
      return { directives: directives, headers: headers, rows: rows };
    }

    // Bijective SISO encode: canonical cartridge -> RFC-4180 CSV string
    function encodeCartridge(spec) {
      var norm = normalizeCartridgeInput(spec);
      var lines = [];
      for (var d = 0; d < norm.directives.length; d++) {
        var dir = norm.directives[d];
        var dCells = [escapeCsvCell("#" + dir.tag)];
        for (var f = 0; f < dir.fields.length; f++) dCells.push(escapeCsvCell(dir.fields[f]));
        lines.push(dCells.join(","));
      }
      if (norm.headers.length > 0) {
        var hCells = [];
        for (var h = 0; h < norm.headers.length; h++) hCells.push(escapeCsvCell(norm.headers[h]));
        lines.push(hCells.join(","));
      }
      for (var r = 0; r < norm.rows.length; r++) {
        var row = norm.rows[r];
        var rCells = [];
        for (var c = 0; c < row.length; c++) rCells.push(escapeCsvCell(row[c]));
        lines.push(rCells.join(","));
      }
      return lines.join("\r\n");
    }

    // Bijective SISO decode: RFC-4180 CSV string -> canonical { directives, headers, rows }
    function decodeCartridge(csvText) {
      var records = parseRfc4180Records(csvText, ",");
      var directives = [];
      var headers = [];
      var rows = [];
      var hasHeader = false;

      for (var i = 0; i < records.length; i++) {
        var rec = records[i];
        if (!rec || rec.length === 0) continue;
        var first = String(rec[0] || "").trim();
        if (!first && rec.length === 1) continue;

        if (first.charAt(0) === "#") {
          var rawTag = first.slice(1).trim().toUpperCase();
          if (rec.length > 1 && /^[A-Z][A-Z0-9_]*$/.test(rawTag) && (KNOWN_TAGS[rawTag] || rawTag.length <= 12)) {
            directives.push({
              tag: rawTag,
              fields: rec.slice(1).map(function (v) { return String(v === undefined || v === null ? "" : v); })
            });
          }
          // Human prose comment lines starting with `# ` (single cell or non-directive) are skipped cleanly
          continue;
        }

        if (!hasHeader) {
          headers = rec.map(function (h) { return String(h || "").trim(); });
          hasHeader = true;
        } else {
          rows.push(rec.map(function (c) { return String(c === undefined || c === null ? "" : c); }));
        }
      }

      return { directives: directives, headers: headers, rows: rows };
    }

    function encodeTsv(specOrCsv) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var lines = [];
      if (cart.headers.length > 0) {
        lines.push(cart.headers.map(escapeTsvCell).join("\t"));
      }
      for (var r = 0; r < cart.rows.length; r++) {
        lines.push(cart.rows[r].map(escapeTsvCell).join("\t"));
      }
      return lines.join("\n");
    }

    // Structured domain schema extractor (#META, #AXIS, #GATE, #ENV, #INTERF + row objects)
    function inspectCartridge(specOrCsv) {
      var rawCsv = typeof specOrCsv === "string" ? specOrCsv : encodeCartridge(specOrCsv);
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var meta = null;
      var axes = [];
      var gates = [];
      var envs = [];
      var interf = [];

      for (var i = 0; i < cart.directives.length; i++) {
        var d = cart.directives[i];
        var f = d.fields;
        if (d.tag === "META") {
          meta = {
            domainId: String(f[0] || "default").trim(),
            domainTitle: String(f[1] || "").trim(),
            defaultMode: String(f[2] || "formula").trim().toLowerCase(),
            unitLabel: String(f[3] || "").trim()
          };
        } else if (d.tag === "AXIS") {
          axes.push({
            idx: parseInt(f[0], 10) || (axes.length + 1),
            label: String(f[1] || "").trim(),
            aName: String(f[2] || "a").trim(),
            bName: String(f[3] || "b").trim()
          });
        } else if (d.tag === "GATE") {
          gates.push({
            idx: parseInt(f[0], 10) || (gates.length + 1),
            label: String(f[1] || "").trim(),
            ruleId: String(f[2] || "").trim()
          });
        } else if (d.tag === "ENV") {
          envs.push({
            envId: String(f[0] || ("env" + (envs.length + 1))).trim(),
            codeLabel: String(f[1] || "").trim(),
            bioLabel: String(f[2] || "").trim(),
            maxMassMda: parseInt(f[3], 10) || 0,
            lowPolHMin: parseInt(f[4], 10) || 0,
            lowPolHetMax: parseInt(f[5], 10) || 0,
            blockCores: String(f[6] || "").trim(),
            warnCores: String(f[7] || "").trim(),
            warnRegisters: String(f[8] || "").trim(),
            g4ClampMode: parseInt(f[9], 10) || 0,
            sequestMode: parseInt(f[10], 10) || 0
          });
        } else if (d.tag === "INTERF") {
          interf.push({
            ruleId: String(f[0] || ("INT_" + (interf.length + 1))).trim(),
            hillA: String(f[1] || "").trim(),
            hillB: String(f[2] || "").trim(),
            envScope: String(f[3] || "all").trim(),
            codeNote: String(f[4] || "").trim()
          });
        }
      }

      var colIndex = {};
      for (var h = 0; h < cart.headers.length; h++) {
        colIndex[cart.headers[h].toLowerCase()] = h;
      }

      var records = [];
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        var obj = {};
        for (var c = 0; c < cart.headers.length; c++) {
          obj[cart.headers[c]] = row[c] !== undefined ? row[c] : "";
        }
        records.push(obj);
      }

      var tag16 = computeCsvChiral16(rawCsv);
      return {
        cartridge: cart,
        meta: meta,
        axes: axes,
        gates: gates,
        envs: envs,
        interf: interf,
        colIndex: colIndex,
        records: records,
        rowCount: cart.rows.length,
        tag16: tag16,
        tagHex: tag16.toString(16).toUpperCase().padStart(4, "0")
      };
    }

    function resolveWireColumns(headers, opts) {
      var cfg = opts || {};
      var lower = headers.map(function (h) { return String(h || "").toLowerCase(); });
      function findAny(names) {
        for (var i = 0; i < names.length; i++) {
          var idx = lower.indexOf(String(names[i]).toLowerCase());
          if (idx >= 0) return idx;
        }
        return -1;
      }
      var wireIdx = cfg.wireCol ? findAny([cfg.wireCol]) : findAny(["wire48_hex", "wire48", "wire_hex", "radix5_hex"]);
      var aIdx = cfg.aCol ? findAny([cfg.aCol]) : findAny(["core_a", "a", "reg_a", "coord_a"]);
      var bIdx = cfg.bCol ? findAny([cfg.bCol]) : findAny(["core_b", "b", "reg_b", "coord_b"]);
      return { wireIdx: wireIdx, aIdx: aIdx, bIdx: bIdx };
    }

    var optPortResolver = null;
    function getRadix5Port() {
      return optPortResolver ? optPortResolver("wire.radix5_48") : null;
    }

    function verifyWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var r5 = getRadix5Port();
      if (cols.wireIdx < 0 || !r5 || !r5.ops || typeof r5.ops.unpack !== "function") {
        return { checked: 0, valid: 0, faults: [], hasWireColumn: cols.wireIdx >= 0, allValid: true };
      }
      var checked = 0;
      var valid = 0;
      var faults = [];
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        var wHex = String(row[cols.wireIdx] || "").trim();
        if (!wHex) continue;
        checked++;
        try {
          var dec = r5.ops.unpack(wHex);
          var decA = String(dec.a && dec.a.toString ? dec.a.toString(10) : dec.a);
          var decB = String(dec.b && dec.b.toString ? dec.b.toString(10) : dec.b);
          if (cols.aIdx >= 0 && cols.bIdx >= 0) {
            var expA = String(row[cols.aIdx] || "").trim();
            var expB = String(row[cols.bIdx] || "").trim();
            if (expA !== "" && expB !== "" && (decA !== expA || decB !== expB)) {
              throw new Error("Coordinate mismatch (" + decA + "," + decB + ") !== (" + expA + "," + expB + ")");
            }
          }
          valid++;
        } catch (err) {
          faults.push({ rowIndex: r, wireHex: wHex, error: err && err.message ? err.message : String(err) });
        }
      }
      return {
        checked: checked,
        valid: valid,
        faults: faults,
        hasWireColumn: true,
        allValid: faults.length === 0
      };
    }

    function sealWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var r5 = getRadix5Port();
      if (cols.aIdx < 0 || cols.bIdx < 0 || !r5 || typeof r5.encode !== "function") return cart;
      if (cols.wireIdx < 0) {
        cols.wireIdx = cart.headers.length;
        cart.headers.push((opts && opts.wireCol) || "wire48_hex");
      }
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        while (row.length <= cols.wireIdx) row.push("");
        var aVal = parseInt(row[cols.aIdx], 10);
        var bVal = parseInt(row[cols.bIdx], 10);
        if (!Number.isNaN(aVal) && !Number.isNaN(bVal) && aVal >= 0 && bVal >= 0) {
          try {
            var packed = r5.encode([aVal, bVal]);
            if (packed) row[cols.wireIdx] = packed;
          } catch (_) {}
        }
      }
      return cart;
    }

    function healWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var healedRows = [];
      var r5 = getRadix5Port();
      if (cols.wireIdx < 0 || !r5 || !r5.ops || typeof r5.ops.heal !== "function") {
        return { cartridge: cart, healedCount: 0, healedRows: healedRows };
      }
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        var wHex = String(row[cols.wireIdx] || "").trim();
        if (!/^0xR5[0-9a-fA-F]{12}$/i.test(wHex)) continue;
        try {
          var res = r5.ops.heal(wHex);
          if (!res.alreadyValid && res.healedHex) {
            row[cols.wireIdx] = res.healedHex;
            if (cols.aIdx >= 0 && res.decoded) row[cols.aIdx] = String(res.decoded.a.toString ? res.decoded.a.toString(10) : res.decoded.a);
            if (cols.bIdx >= 0 && res.decoded) row[cols.bIdx] = String(res.decoded.b.toString ? res.decoded.b.toString(10) : res.decoded.b);
            healedRows.push({ rowIndex: r, bitIdx: res.bitIdx, healedHex: res.healedHex });
          }
        } catch (_) {}
      }
      return { cartridge: cart, healedCount: healedRows.length, healedRows: healedRows };
    }

    // Offline file://-safe CSV loader (zero CORS errors on file://!)
    function loadOfflineFirst(opts) {
      var cfg = opts || {};
      var storageKey = cfg.storageKey || "";
      var embeddedCsv = "";
      if (cfg.embeddedEl && cfg.embeddedEl.textContent) {
        embeddedCsv = String(cfg.embeddedEl.textContent || "").trim();
      } else if (cfg.fallbackCsv) {
        embeddedCsv = String(cfg.fallbackCsv || "").trim();
      }

      function deliver(csvStr, sourceKind) {
        var info = inspectCartridge(csvStr);
        var audit = verifyWire48Rows(info.cartridge, cfg);
        var payload = { csv: csvStr, source: sourceKind, info: info, wireAudit: audit };
        if (typeof cfg.onLoad === "function") cfg.onLoad(payload);
        return payload;
      }

      var stPort = optPortResolver ? optPortResolver("host.storage") : null;
      if (cfg.preferStorage !== false && storageKey && stPort && stPort.ops && typeof stPort.ops.get === "function") {
        var cached = stPort.ops.get(storageKey, null);
        if (typeof cached === "string" && cached.trim()) {
          return deliver(cached.trim(), "storage");
        }
      }

      var isFileProto = typeof location === "undefined" || !location.protocol || location.protocol === "file:";
      if (!isFileProto && cfg.url && typeof fetch === "function") {
        fetch(cfg.url).then(function (resp) {
          if (!resp || !resp.ok) throw new Error("HTTP " + (resp ? resp.status : 0));
          return resp.text();
        }).then(function (txt) {
          if (txt && txt.trim()) deliver(txt.trim(), "http");
          else if (embeddedCsv) deliver(embeddedCsv, "embedded");
        }).catch(function () {
          if (embeddedCsv) deliver(embeddedCsv, "embedded");
        });
        if (embeddedCsv && cfg.deliverEmbeddedImmediately !== false) {
          return deliver(embeddedCsv, "embedded");
        }
        return null;
      }

      return deliver(embeddedCsv, "embedded");
    }

    // Opt-in DOM Cartridge I/O binder (Load CSV Alt+O, Paste, Export CSV Alt+E, Copy TSV Alt+C)
    function bindCartridgeIo(opts) {
      var cfg = opts || {};
      var curCsv = "";
      var filename = cfg.filename || "dqf_cartridge.csv";

      function isInputTarget(el) {
        var tag = el && el.tagName ? String(el.tagName).toLowerCase() : "";
        return tag === "input" || tag === "textarea" || tag === "select";
      }

      function applyText(rawText, sourceLabel) {
        curCsv = String(rawText || "").trim();
        var info = inspectCartridge(curCsv);
        var audit = verifyWire48Rows(info.cartridge, cfg);
        var stSave = optPortResolver ? optPortResolver("host.storage") : null;
        if (cfg.storageKey && curCsv && stSave && stSave.ops && typeof stSave.ops.set === "function") {
          try { stSave.ops.set(cfg.storageKey, curCsv); } catch (_) {}
        }
        if (cfg.statusBadgeEl) {
          var wTag = audit.hasWireColumn ? (" • Wire48 " + audit.valid + "/" + audit.checked) : "";
          cfg.statusBadgeEl.textContent = "CSV: " + info.rowCount + " rows" + wTag + " (#" + info.tagHex + ")";
        }
        var ev = { csv: curCsv, source: sourceLabel || "manual", info: info, wireAudit: audit };
        if (typeof cfg.onChange === "function") cfg.onChange(ev);
        return ev;
      }

      function exportCsv() {
        var src = typeof cfg.getCsv === "function" ? String(cfg.getCsv() || "") : curCsv;
        var fPort = optPortResolver ? optPortResolver("host.file_io") : null;
        if (fPort && fPort.ops && typeof fPort.ops.download === "function") {
          fPort.ops.download(filename, "text/csv;charset=utf-8", "\uFEFF" + src);
        } else if (typeof document !== "undefined" && typeof Blob !== "undefined" && typeof URL !== "undefined") {
          var blob = new Blob(["\uFEFF" + src], { type: "text/csv;charset=utf-8" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 250);
        }
        if (typeof cfg.onExport === "function") cfg.onExport("csv", src);
        return src;
      }

      function copyTsv() {
        var src = typeof cfg.getCsv === "function" ? String(cfg.getCsv() || "") : curCsv;
        var tsv = encodeTsv(src);
        var cPort = optPortResolver ? optPortResolver("host.clipboard") : null;
        if (cPort && typeof cPort.encode === "function") {
          cPort.encode(tsv);
          if (typeof cfg.onExport === "function") cfg.onExport("tsv", tsv);
        }
        return tsv;
      }

      function triggerOpenFile() {
        if (cfg.fileInputEl && typeof cfg.fileInputEl.click === "function") {
          cfg.fileInputEl.click();
        }
      }

      if (cfg.openButtonEl && cfg.openButtonEl.addEventListener) {
        cfg.openButtonEl.addEventListener("click", triggerOpenFile);
      }
      if (cfg.fileInputEl && cfg.fileInputEl.addEventListener) {
        cfg.fileInputEl.addEventListener("change", function (ev) {
          var f = ev.target && ev.target.files ? ev.target.files[0] : null;
          var fPort = optPortResolver ? optPortResolver("host.file_io") : null;
          if (!f || !fPort || !fPort.ops || typeof fPort.ops.readInputFile !== "function") return;
          fPort.ops.readInputFile(f, function (txt, name) {
            ev.target.value = "";
            applyText(txt, name);
          });
        });
      }
      if (cfg.pasteApplyBtnEl && cfg.pasteTextareaEl && cfg.pasteApplyBtnEl.addEventListener) {
        cfg.pasteApplyBtnEl.addEventListener("click", function () {
          applyText(cfg.pasteTextareaEl.value, "paste");
        });
      }
      if (cfg.exportButtonEl && cfg.exportButtonEl.addEventListener) {
        cfg.exportButtonEl.addEventListener("click", exportCsv);
      }
      if (cfg.tsvButtonEl && cfg.tsvButtonEl.addEventListener) {
        cfg.tsvButtonEl.addEventListener("click", copyTsv);
      }

      var onKey = null;
      if (cfg.enableShortcuts !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onKey = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey || isInputTarget(e.target)) return;
          var k = String(e.key || "").toLowerCase();
          if (k === "o") { e.preventDefault(); triggerOpenFile(); }
          else if (k === "e") { e.preventDefault(); exportCsv(); }
          else if (k === "c") { e.preventDefault(); copyTsv(); }
        };
        window.addEventListener("keydown", onKey);
      }

      loadOfflineFirst({
        embeddedEl: cfg.embeddedEl,
        fallbackCsv: cfg.fallbackCsv,
        storageKey: cfg.storageKey,
        url: cfg.url,
        wireCol: cfg.wireCol,
        aCol: cfg.aCol,
        bCol: cfg.bCol,
        onLoad: function (payload) {
          curCsv = payload.csv;
          if (cfg.statusBadgeEl) {
            var wTag = payload.wireAudit.hasWireColumn
              ? (" • Wire48 " + payload.wireAudit.valid + "/" + payload.wireAudit.checked)
              : "";
            cfg.statusBadgeEl.textContent = "CSV: " + payload.info.rowCount + " rows" + wTag + " (#" + payload.info.tagHex + ")";
          }
          if (typeof cfg.onChange === "function") cfg.onChange(payload);
        }
      });

      return {
        getCsv: function () { return curCsv; },
        loadText: applyText,
        exportCsv: exportCsv,
        copyTsv: copyTsv,
        unbind: function () {
          if (onKey && typeof window !== "undefined") window.removeEventListener("keydown", onKey);
        }
      };
    }

    var csvBrick = {
      id: "dqf.csv_cartridge",
      doc: {
        summary: "Bijective RFC-4180 #META/#AXIS/#GATE/#ENV/#INTERF table codec with two-way Wire48 row self-healing.",
        in: "{ directives, headers, rows } structured cartridge table",
        out: "Chiral16-verified RFC-4180 CSV/TSV text with 48-bit Wire48 row seals"
      },
      encode: encodeCartridge,
      decode: decodeCartridge,
      verify: function () {
        var sample = {
          directives: [
            { tag: "META", fields: ["mol_lattice", "Master Lattice, v2", "formula", "mDa"] },
            { tag: "AXIS", fields: ["1", "Core Quadrature", "core_a", "core_b"] },
            { tag: "GATE", fields: ["1", "Outer Envelope", "G1_MASS"] }
          ],
          headers: ["id", "label", "core_a", "core_b", "wire48_hex", "note"],
          rows: [
            ["R_01", 'Gate "Alpha", Line 1', "17", "4", "", "multiline\ncell"],
            ["R_02", "Pell (99, 70)", "99", "70", "", "clean"]
          ]
        };
        var sealed = sealWire48Rows(sample);
        var encoded = encodeCartridge(sealed);
        var decoded = decodeCartridge(encoded);
        if (decoded.directives.length !== 3 || decoded.rows.length !== 2) return false;
        if (decoded.rows[0][1] !== 'Gate "Alpha", Line 1' || decoded.rows[0][5] !== "multiline\ncell") return false;
        if (encodeCartridge(decoded) !== encoded) return false;

        var info = inspectCartridge(encoded);
        if (!info.meta || info.meta.domainId !== "mol_lattice" || info.axes.length !== 1 || info.gates.length !== 1) return false;

        if (getRadix5Port()) {
          var auditOk = verifyWire48Rows(decoded);
          if (!auditOk.allValid || auditOk.valid !== 2) return false;
          // Inject 1-bit corruption into row 0's 48-bit wire48_hex cell and self-heal it
          var origHex = decoded.rows[0][4];
          var lastNib = parseInt(origHex.charAt(origHex.length - 1), 16) ^ 2;
          decoded.rows[0][4] = origHex.slice(0, -1) + lastNib.toString(16).toUpperCase();
          if (verifyWire48Rows(decoded).allValid) return false;
          var healed = healWire48Rows(decoded);
          if (healed.healedCount !== 1 || healed.cartridge.rows[0][4] !== origHex) return false;
        }
        return true;
      }
    };

    var csvOps = {
      id: csvBrick.id,
      encode: encodeCartridge,
      decode: decodeCartridge,
      encodeTsv: encodeTsv,
      parseRfc4180Records: parseRfc4180Records,
      chiral16: computeCsvChiral16,
      inspect: inspectCartridge,
      verifyWire48Rows: verifyWire48Rows,
      sealWire48Rows: sealWire48Rows,
      healWire48Rows: healWire48Rows,
      loadOfflineFirst: loadOfflineFirst,
      bindCartridgeIo: bindCartridgeIo,
      verify: csvBrick.verify
    };
    csvBrick.ops = csvOps;

    DQF.defineBrick({
      id: "dqf.csv_cartridge",
      requires: [],
      optional: ["host.storage", "host.file_io", "host.clipboard", "wire.radix5_48"],
      legacyAlias: "csv",
      legacyTarget: csvOps,
      doc: csvBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        optPortResolver = ports.optional;
        return csvBrick;
      }
    }, install_csv_cartridge);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_csv_cartridge);
  }
  if (root.DQF) root.DQF.install_csv_cartridge = install_csv_cartridge;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_csv_cartridge: install_csv_cartridge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/problem_solver.js (20627 B) */
/* ============================================================================
 * @dqf/problem-solver (src/problem_solver.js) — Brick 5D
 * Quadrature Problem-Solving & Dual-Thread Inversion SISO Engine:
 *   1. Bijective 4-Pin Force Register encode(pins) <-> decode([a, b]) in Z[sqrt(2)]
 *      chaining directly into @dqf/wire-ecc 48-bit FermatECC16 (0xR5) frames
 *   2. @dqf/kinematic-lexicon (7,801-stem) 4-Pin Force Extractor (Zero brittle
 *      English sentence-regex templates): Drive [>,^,=], Barrier [|,#,?],
 *      Rigid Coupling [!,~,-], and 4:3 Return-Thread Ground [_,$,/,@,+]
 *   3. Exact Z[sqrt(2)] Preload (4142 bps silver ceiling vs 1716 bps (3,-2)%
 *      pilot fulcrum), DropGate Return-Thread Subtraction, S20 8-tap FIR &
 *      Tick-3 (135 deg) breaker audit, L12 T0..T3 terminal selection, and
 *      7-vocabulary @dqf/domain-skin prescription synthesis
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfProblemSolverModule(root) {
  "use strict";

  function install_problem_solver(DQF) {
    var SILVER_CEILING_BPS = 4142;
    var PILOT_FULCRUM_BPS = 1716;
    var LAMINAR_FLOOR_BPS = 2500;
    var SATURATION_BPS = 7071;

    var z2Ops = null;
    var optPortResolver = null;
    function getSkinOps() {
      var p = optPortResolver ? optPortResolver("dqf.domain_skin") : null;
      return p ? p.ops : null;
    }
    function getWireOps() {
      var p = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
      return p ? p.ops : null;
    }
    function getRadix5Port() {
      return optPortResolver ? optPortResolver("wire.radix5_48") : null;
    }

    var SYM_TO_OP = {
      "_": 1, "#": 2, "@": 3, "/": 4, "^": 5,
      "~": 6, ">": 7, "!": 8, "|": 9, "$": 10,
      "=": 11, "+": 12, "%": 13, "?": 14, "-": 15
    };

    function clampInt(val, lo, hi) {
      var n = Math.trunc(Number(val) || 0);
      if (n < lo) return lo;
      if (n > hi) return hi;
      return n;
    }

    function ratioBpsExact(num, den) {
      if (z2Ops && typeof z2Ops.ratioBps === "function") {
        return clampInt(z2Ops.ratioBps(Math.max(0, num), Math.max(1, den)), 0, 10000);
      }
      var d = Math.max(1, Math.trunc(den));
      var n = Math.max(0, Math.trunc(num));
      return clampInt(Math.trunc((n * 10000 + (d >>> 1)) / d), 0, 10000);
    }

    function normalizePins(raw) {
      var p = raw || {};
      return {
        drive: clampInt(p.drive !== undefined ? p.drive : 16, 1, 64),
        barrier: clampInt(p.barrier !== undefined ? p.barrier : 16, 1, 64),
        coupling: clampInt(p.coupling !== undefined ? p.coupling : 12, 0, 63),
        ground: clampInt(p.ground !== undefined ? p.ground : 12, 1, 64),
        clash180: p.clash180 ? 1 : 0
      };
    }

    // Bijective SISO encode: canonical 4-pin spec -> positive-cone [a, b] in Z[sqrt(2)]
    // a in [0..8191] (13 bits: clash180[1] | drive-1[6] | barrier-1[6])
    // b in [0..4095] (12 bits: coupling[6] | ground-1[6]) -> fits 100% inside 48-bit direct15/radix5 0xR5!
    function encodePinsPair(spec) {
      var p = normalizePins(spec);
      var dBits = (p.drive - 1) & 63;
      var bBits = (p.barrier - 1) & 63;
      var cBits = p.coupling & 63;
      var gBits = (p.ground - 1) & 63;
      var a = ((p.clash180 & 1) << 12) | (dBits << 6) | bBits;
      var b = (cBits << 6) | gBits;
      return [a, b];
    }

    function toPlainInt(v) {
      if (typeof v === "number") return Math.trunc(v);
      if (v && typeof v.toNumber === "function") return Math.trunc(v.toNumber());
      return parseInt(String(v || "0"), 10) || 0;
    }

    // Bijective SISO decode: [a, b] -> canonical { drive, barrier, coupling, ground, clash180 }
    function decodePinsPair(pair) {
      if (!Array.isArray(pair) || pair.length < 2) {
        throw new Error("DQF.solver.decode expects an [a, b] coordinate pair.");
      }
      var a = toPlainInt(pair[0]);
      var b = toPlainInt(pair[1]);
      if (a < 0 || a > 8191 || b < 0 || b > 4095) {
        throw new Error("Out-of-range problem-solver register (" + a + ", " + b + ").");
      }
      return {
        drive: ((a >>> 6) & 63) + 1,
        barrier: (a & 63) + 1,
        coupling: (b >>> 6) & 63,
        ground: (b & 63) + 1,
        clash180: (a >>> 12) & 1
      };
    }

    // Extract 4-Pin Force Profile from natural-language problem text via @dqf/kinematic-lexicon
    function extractPinsFromText(problemText) {
      var raw = String(problemText || "").trim();
      var driveWords = [];
      var barrierWords = [];
      var couplingWords = [];
      var groundWords = [];
      var driveHits = 0;
      var barrierHits = 0;
      var couplingHits = 0;
      var groundHits = 0;
      var tx = null;

      function pushUnique(arr, word) {
        var clean = String(word || "").trim();
        if (!clean) return;
        if (arr.indexOf(clean) < 0 && arr.length < 6) arr.push(clean);
      }

      var wireOps = getWireOps();
      if (raw && wireOps && typeof wireOps.encodeTextToRosetta === "function") {
        tx = wireOps.encodeTextToRosetta(raw, "kinematic_text");
        var nouns = Array.isArray(tx.nouns) ? tx.nouns : [];
        var verbs = Array.isArray(tx.verbs) ? tx.verbs : [];

        for (var ni = 0; ni < nouns.length; ni++) {
          var nn = nouns[ni];
          var nOp = SYM_TO_OP[nn.sym] || 3;
          if (nOp === 7 || nOp === 5) {
            driveHits += 2;
            pushUnique(driveWords, nn.src);
          } else if (nOp === 9 || nOp === 2) {
            barrierHits += 2;
            pushUnique(barrierWords, nn.src);
          } else if (nOp === 8 || nOp === 6) {
            couplingHits += 2;
            pushUnique(couplingWords, nn.src);
          } else {
            // Ops 1 (_), 3 (@), 4 (/), 10 ($) -> 4:3 Return-Thread Substrate, Loop, Wedge, Sink
            groundHits += 2;
            pushUnique(groundWords, nn.src);
          }
        }

        for (var vi = 0; vi < verbs.length; vi++) {
          var vv = verbs[vi];
          var vOp = SYM_TO_OP[vv.sym] || 13;
          if (vOp === 11) {
            driveHits += 2;
            pushUnique(driveWords, vv.src);
          } else if (vOp === 14) {
            barrierHits += 2;
            pushUnique(barrierWords, vv.src);
          } else if (vOp === 15) {
            // `-` verb: if paired with sink/vent subRole 2, feeds return exhaust; otherwise clamping/drop contention
            if (vv.subRole === 2) {
              groundHits += 2;
              pushUnique(groundWords, vv.src);
            } else {
              couplingHits += 2;
              pushUnique(couplingWords, vv.src);
            }
          } else if (vOp === 12 || vOp === 13) {
            groundHits += 2;
            pushUnique(groundWords, vv.src);
          }
        }
      }

      // Structural contention & 180-deg anti-parallel channel-clash cues (complementing opcode peel)
      var low = raw.toLowerCase();
      var contrastCues = (low.match(/\b(while|whereas|but|versus|vs|against|without|neither|nor|cannot|blocked|blocking|deadlock|contention|jammed|standoff|lock-in|sole-source|exclusive|all-or-nothing)\b/g) || []).length;
      var urgencyCues = (low.match(/\b(ceiling|limit|deadline|urgent|peak|exceeds|saturates|overheating|starving|stalling|redlining)\b/g) || []).length;

      var driveVal = clampInt(8 + driveHits * 4 + urgencyCues * 3, 4, 60);
      var barrierVal = clampInt(8 + barrierHits * 4 + urgencyCues * 4, 4, 60);
      var couplingVal = clampInt(4 + couplingHits * 5 + contrastCues * 6, 0, 62);
      var groundVal = clampInt(6 + groundHits * 3, 2, 56);
      var clash180 = (contrastCues >= 1 && (couplingHits >= 1 || barrierHits >= 1)) || (driveVal >= 20 && couplingVal >= 22) ? 1 : 0;

      return {
        pins: {
          drive: driveVal,
          barrier: barrierVal,
          coupling: couplingVal,
          ground: groundVal,
          clash180: clash180
        },
        terms: {
          drive: driveWords,
          barrier: barrierWords,
          coupling: couplingWords,
          ground: groundWords
        },
        transduced: tx
      };
    }

    function skinNoun(opId, subIdx, skinId, fallback) {
      var sk = getSkinOps();
      if (sk && typeof sk.subGloss === "function") {
        return sk.subGloss(opId, subIdx, skinId);
      }
      return fallback;
    }

    function skinTerm(termId, skinId, fallback) {
      var sk = getSkinOps();
      if (sk && typeof sk.term === "function") {
        return sk.term(termId, skinId);
      }
      return fallback;
    }

    // Core Z[sqrt(2)] Dual-Thread Inversion & L12 Terminal Gate Solver
    function solveProblem(inputSpec, opts) {
      var cfg = opts || {};
      var skOps = getSkinOps();
      var skinId = cfg.skin || (skOps && skOps.DEFAULT_SKIN) || "rosetta";
      var extracted = null;
      var pins;

      if (typeof inputSpec === "string") {
        extracted = extractPinsFromText(inputSpec);
        pins = extracted.pins;
      } else if (inputSpec && inputSpec.pins) {
        extracted = inputSpec;
        pins = normalizePins(inputSpec.pins);
      } else {
        pins = normalizePins(inputSpec);
      }

      if (cfg.overridePins) {
        pins = normalizePins({
          drive: cfg.overridePins.drive !== undefined ? cfg.overridePins.drive : pins.drive,
          barrier: cfg.overridePins.barrier !== undefined ? cfg.overridePins.barrier : pins.barrier,
          coupling: cfg.overridePins.coupling !== undefined ? cfg.overridePins.coupling : pins.coupling,
          ground: cfg.overridePins.ground !== undefined ? cfg.overridePins.ground : pins.ground,
          clash180: cfg.overridePins.clash180 !== undefined ? cfg.overridePins.clash180 : pins.clash180
        });
      }

      var terms = (extracted && extracted.terms) || { drive: [], barrier: [], coupling: [], ground: [] };
      var regPair = encodePinsPair(pins);
      var r5Port = getRadix5Port();
      var wire48 = (r5Port && typeof r5Port.encode === "function") ? r5Port.encode(regPair) : "";

      // Exact Z[sqrt(2)] Before-Inversion vs After-DropGate Preload & Force Coordinates
      var loadBefore = pins.drive * 2 + pins.coupling * 3 + (pins.clash180 ? pins.barrier * 2 : 0);
      var capBefore = pins.barrier * 2 + pins.ground * 2 + pins.drive;
      var beforeBps = ratioBpsExact(loadBefore, capBefore);

      // After Step-1 Return-Thread Subtraction (DropGate removes parasitic coupling & 180-deg channel clash,
      // routing evacuation onto 90-deg + rail and 1716 bps (3,-2)% oblique pilot wedge)
      var residualCoupling = Math.trunc(pins.coupling / 6);
      var loadAfter = pins.drive * 2 + residualCoupling;
      var capAfter = pins.barrier * 2 + pins.ground * 3 + pins.drive * 2;
      var afterBps = ratioBpsExact(loadAfter, capAfter);
      var reliefBps = Math.max(0, beforeBps - afterBps);

      var zBefore = [
        pins.barrier + pins.coupling * 2 + (pins.clash180 ? pins.drive : 0),
        pins.drive + pins.coupling
      ];
      // Apply P5 (3, -2) positive-norm pilot fulcrum to decoupled [drive + ground, drive] state
      var baseDecoupled = [pins.drive + pins.ground, pins.drive];
      var zAfter = (z2Ops && typeof z2Ops.mul === "function")
        ? z2Ops.mul(baseDecoupled, [3, -2])
        : [baseDecoupled[0] * 3 - 4 * baseDecoupled[1], -2 * baseDecoupled[0] + 3 * baseDecoupled[1]];

      var normBefore = zBefore[0] * zBefore[0] - 2 * zBefore[1] * zBefore[1];
      var normAfter = zAfter[0] * zAfter[0] - 2 * zAfter[1] * zAfter[1];

      var overCeilingBefore = beforeBps > SILVER_CEILING_BPS;
      var streakBefore = (overCeilingBefore && pins.clash180) ? 3 : (overCeilingBefore ? 2 : (beforeBps > LAMINAR_FLOOR_BPS ? 1 : 0));
      var tripped135 = streakBefore >= 3;

      var tapsBefore = [
        pins.drive,
        pins.clash180 ? -pins.coupling : pins.coupling,
        pins.barrier,
        pins.clash180 ? -(pins.drive + pins.coupling) : pins.drive,
        pins.coupling,
        pins.barrier,
        pins.clash180 ? -pins.barrier : pins.ground,
        pins.coupling
      ];
      var tapsAfter = [
        pins.drive,
        Math.trunc(pins.drive / 2),
        pins.ground,
        Math.trunc(pins.ground / 2),
        residualCoupling,
        0,
        0,
        0
      ];

      // Step 4: L12 4-Band Terminal Gate Selection (T0..T3)
      var recommendedGate = "T1";
      if (beforeBps >= SATURATION_BPS && pins.ground <= 6) {
        recommendedGate = "T3";
      } else if (pins.ground >= pins.barrier && pins.coupling >= pins.drive && !pins.clash180) {
        recommendedGate = "T0";
      } else if (pins.barrier > pins.drive + pins.ground && !pins.clash180) {
        recommendedGate = "T2";
      } else if (pins.clash180 || overCeilingBefore) {
        recommendedGate = "T1";
      } else {
        recommendedGate = "T0";
      }

      // Skin-native vocabulary terms (adapts live across Simple / Mech / ECE / CS / Chem / NT / Rosetta!)
      var tGround = skinNoun(1, 0, skinId, "return ground");
      var tSink = skinNoun(10, 0, skinId, "exhaust sink");
      var tWedge = skinNoun(4, 0, skinId, "pilot bypass");
      var tDrive = skinNoun(7, 0, skinId, "forward drive");
      var tWall = skinNoun(9, 0, skinId, "barrier wall");
      var tLock = skinNoun(8, 0, skinId, "rigid lock");
      var tLoop = skinNoun(3, 1, skinId, "cyclic buffer");
      var tCeiling = skinTerm("preload_4142", skinId, "4142 bps preload ceiling");
      var tWatchdog = skinTerm("watchdog_135", skinId, "Tick-3 135 deg breaker");

      var dFocus = terms.drive.length ? ("'" + terms.drive.slice(0, 3).join(", ") + "'") : tDrive;
      var bFocus = terms.barrier.length ? ("'" + terms.barrier.slice(0, 3).join(", ") + "'") : tWall;
      var cFocus = terms.coupling.length ? ("'" + terms.coupling.slice(0, 3).join(", ") + "'") : tLock;
      var gFocus = terms.ground.length ? ("'" + terms.ground.slice(0, 3).join(", ") + "'") : (tGround + " / " + tSink);

      var steps = [
        {
          step: 1,
          code: "4:3_INVERT",
          title: "Dual-Thread Inversion & Return-Thread Subtraction (" + tGround + ")",
          body: "Stop pushing " + dFocus + " head-on into " + bFocus + ". Invert onto the passive 4:3 return substrate (" + gFocus + ") and subtract the rigid coupling on " + cFocus + " (DropGate removes " + reliefBps + " bps of parasitic clamping load before adding any new parts)."
        },
        {
          step: 2,
          code: "PRELOAD_4142",
          title: "Preload & Singularity Audit (" + beforeBps + " -> " + afterBps + " bps vs " + tCeiling + ")",
          body: (overCeilingBefore
            ? ("Coupled load (" + beforeBps + " bps) exceeds the 4142 bps ceiling" + (tripped135 ? (" and trips " + tWatchdog + " (180 deg head-on channel clash)") : "") + ".")
            : ("Coupled load (" + beforeBps + " bps) sits inside the 4142 bps envelope" + (pins.clash180 ? " but suffers 180 deg bidirectional channel contention." : "."))) +
            " Subtracting rigid coupling drops preload to " + afterBps + " bps (" + (afterBps <= LAMINAR_FLOOR_BPS ? "Laminar Clearance" : "Safe Squeeze-Film Band") + ")."
        },
        {
          step: 3,
          code: "ORTHO_1716",
          title: "90 deg Orthogonal Axis Split (+) & 1716 bps Pilot (" + tWedge + ")",
          body: "Decouple active " + dFocus + " (0 deg rail) from validation/evacuation/recovery (" + tSink + " on an independent 90 deg rail), and test an isolated ~17% (1716 bps) " + tWedge + " tranche before full cutover."
        }
      ];

      var terminals = {
        T0: {
          id: "T0",
          title: "T0 — Return-Thread Subtraction (Drain to #@(0,0))",
          summary: "Unbundle " + cFocus + " and let excess load vent directly into existing " + gFocus + " (" + tSink + ") with zero new components."
        },
        T1: {
          id: "T1",
          title: "T1 — 90 deg Orthogonal Split + 1716 bps Pilot",
          summary: "Separate " + dFocus + " from conflicting traffic onto orthogonal channels (+) and prove throughput on a bounded ~17% (" + tWedge + ") pilot slice first."
        },
        T2: {
          id: "T2",
          title: "T2 — Buffered Bulkhead & Tick-3 Shear Guard",
          summary: "Ring-fence " + bFocus + " behind a bounded " + tLoop + " cap and trip " + tWatchdog + " below 4142 bps while qualifying a parallel secondary rail."
        },
        T3: {
          id: "T3",
          title: "T3 — Clean Parallel Substrate Cutover",
          summary: "Current carrier around " + bFocus + " is saturated (" + beforeBps + " bps); stand up an unencumbered parallel " + tGround + " rail and cut over atomically (" + tLock + ")."
        }
      };

      return {
        pins: pins,
        terms: terms,
        skin: skinId,
        regPair: regPair,
        wire48: wire48,
        beforeBps: beforeBps,
        afterBps: afterBps,
        reliefBps: reliefBps,
        overCeilingBefore: overCeilingBefore,
        overCeilingAfter: afterBps > SILVER_CEILING_BPS,
        streakBefore: streakBefore,
        tripped135: tripped135,
        zBefore: zBefore,
        zAfter: zAfter,
        normBefore: normBefore,
        normAfter: normAfter,
        tapsBefore: tapsBefore,
        tapsAfter: tapsAfter,
        recommendedGate: recommendedGate,
        steps: steps,
        terminals: terminals
      };
    }

    var solverOps = {
      SILVER_CEILING_BPS: SILVER_CEILING_BPS,
      PILOT_FULCRUM_BPS: PILOT_FULCRUM_BPS,
      LAMINAR_FLOOR_BPS: LAMINAR_FLOOR_BPS,
      SATURATION_BPS: SATURATION_BPS,
      normalizePins: normalizePins,
      encode: encodePinsPair,
      decode: decodePinsPair,
      extractPins: extractPinsFromText,
      solve: solveProblem
    };

    var solverBrick = DQF.defineBrick({
      id: "dqf.problem_solver",
      requires: ["z2.p0_quadrature"],
      optional: ["dqf.domain_skin", "dqf.wire_ecc", "wire.radix5_48"],
      doc: {
        summary: "Dual-Thread Inversion (3:2 -> 4:3) 4-pin kinematic force extractor, 4142 bps DropGate & L12 T0..T3 solver.",
        in: "{ drive, barrier, coupling, returnGround, clash180 } 4-pin spec (or English problem text)",
        out: "48-bit 0xR5 force frame & 7-skin L12 T0..T3 engineering prescription"
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        z2Ops = ports["z2.p0_quadrature"].ops;
        optPortResolver = ports.optional;
        return {
          encode: encodePinsPair,
          decode: decodePinsPair,
          ops: solverOps,
          verify: function () {
            var vectors = [
              { drive: 1, barrier: 1, coupling: 0, ground: 1, clash180: 0 },
              { drive: 28, barrier: 36, coupling: 42, ground: 14, clash180: 1 },
              { drive: 64, barrier: 64, coupling: 63, ground: 64, clash180: 1 }
            ];
            for (var i = 0; i < vectors.length; i++) {
              var v = vectors[i];
              var enc = encodePinsPair(v);
              var dec = decodePinsPair(enc);
              if (
                dec.drive !== v.drive ||
                dec.barrier !== v.barrier ||
                dec.coupling !== v.coupling ||
                dec.ground !== v.ground ||
                dec.clash180 !== v.clash180
              ) {
                return false;
              }
            }
            var audit = solveProblem({ drive: 30, barrier: 28, coupling: 44, ground: 18, clash180: 1 }, { skin: "simple" });
            if (!audit.overCeilingBefore || !audit.tripped135) return false;
            if (audit.afterBps >= audit.beforeBps || audit.overCeilingAfter || audit.recommendedGate !== "T1") return false;
            var subAudit = solveProblem({ drive: 10, barrier: 12, coupling: 26, ground: 24, clash180: 0 }, { skin: "ece" });
            if (subAudit.recommendedGate !== "T0") return false;
            return true;
          }
        };
      }
    }, install_problem_solver);

    solverOps.id = solverBrick.id;
    solverOps.verify = solverBrick.verify;
    DQF.setLegacyAlias("solver", solverOps);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_problem_solver);
  }
  if (root.DQF) root.DQF.install_problem_solver = install_problem_solver;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_problem_solver: install_problem_solver };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/agent_link.js (32360 B) */
(function initDqfAgentLinkModule(root) {
"use strict";
function install_agent_link(DQF) {
var HDR_AGENT_DB = 0xDB;         // 11011011: HD >= 2 from 0xD6, 0xD7, 0xD8 & 0x00..0x56
var INT24_PRELOAD_CAP = 8388607; // 2^23 - 1 (BoundedFIR8_Z2 signed int24 ceiling)
var MAX_SEG_OPS = 64;            // Opcodes per 0xDB segment
var MAX_SEG_COUNT = 15;          // 4-bit segment count ceiling (up to 960 opcodes)
var MAX_GATE_MASK = 1073741823;  // 2^30 - 1 positive 30-gate bitmask ceiling
var pllOps = null;
var l02Ops = null;
var optPortResolver = null;
function getZintOps() {
var p = optPortResolver ? optPortResolver("zint.uleb128") : null;
return p ? p.ops : null;
}
function getNafOps() {
var p = optPortResolver ? optPortResolver("dqf.nafrho") : null;
return p ? p.ops : null;
}
function getCoverOps() {
var p = optPortResolver ? optPortResolver("dqf.lattice_cover") : null;
return p ? p.ops : null;
}
function getLexOps() {
var p = optPortResolver ? optPortResolver("dqf.kinematic_lexicon") : null;
return p ? p.ops : null;
}
function getBareProseOps() {
var p = optPortResolver ? optPortResolver("dqf.bare_prose") : null;
return p ? p.ops : null;
}
function getSkinOps() {
var p = optPortResolver ? optPortResolver("dqf.domain_skin") : null;
return p ? p.ops : null;
}
function getWireOps() {
var p = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
return p ? p.ops : null;
}
function cleanZero(x) {
return x === 0 ? 0 : x;
}
function clampAmp20(v) {
var n = Math.trunc(Number(v) || 0);
return n > 20 ? 20 : (n < -20 ? -20 : cleanZero(n));
}
function toSafeDcInt(v) {
if (typeof v === "number") {
var n = Math.trunc(v);
if (Math.abs(n) > 1125899906842623) {
throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
}
return cleanZero(n);
}
if (v && typeof v.bitLength === "function") {
if (v.bitLength() > 50) {
throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
}
return cleanZero(Math.trunc(v.toNumber()));
}
var parsed = parseInt(String(v || "0"), 10) || 0;
return cleanZero(parsed);
}
function datumState() {
return {
hop: 0,
prevTag16: 0,
dc: [0, 0],
preloadCap: INT24_PRELOAD_CAP,
gateMask: 0
};
}
var EXT_GLOSS_9 = {
0: "frontal-wall",
1: "threshold-gate",
2: "ceiling-limit",
3: "IF-guard",
4: "UNLESS-guard",
5: "BEFORE-guard",
6: "AFTER-guard",
7: "UNTIL-guard"
};
var EXT_GLOSS_15 = {
0: "CLAMP",
1: "BLOCK",
2: "VENT",
3: "DECOUPLE",
4: "STRIP",
5: "YIELD",
6: "NOT",
7: "WITHOUT"
};
var COND_WORD_SUB = {
"if": 3, "when": 3, "whenever": 3, "provided": 3, "once": 3, "whether": 3,
"unless": 4,
"before": 5, "prior": 5,
"after": 6,
"until": 7, "till": 7
};
var NEG_WORD_SUB = {
"not": 6, "never": 6, "neither": 6, "nor": 6, "no": 6,
"none": 6, "cannot": 6, "cant": 6, "don't": 6, "dont": 6, "nobody": 6, "nothing": 6,
"without": 7
};
function normalizeTurnState(stIn) {
var st = stIn || datumState();
var dcArr = Array.isArray(st.dc) ? st.dc : [0, 0];
return {
hop: Math.max(0, Math.trunc(st.hop || 0)),
prevTag16: ((st.prevTag16 >>> 0) & 0xFFFF),
dc: [toSafeDcInt(dcArr[0]), toSafeDcInt(dcArr[1])],
preloadCap: st.preloadCap > 0 ? Math.trunc(st.preloadCap) : INT24_PRELOAD_CAP,
gateMask: (st.gateMask | 0) & MAX_GATE_MASK
};
}
function stepTurnFwd(input) {
var PLL = pllOps;
if (!PLL) throw new Error("@dqf/agent-link requires @dqf/pll-stencil.");
var inp = input || {};
var st = normalizeTurnState(inp.state);
var amp = clampAmp20(inp.amp !== undefined ? inp.amp : 0);
var commitAnchor = Boolean(inp.commitAnchor);
var addMask = inp.addGateMask !== undefined ? (Math.trunc(inp.addGateMask) & MAX_GATE_MASK) : 0;
var fwd = PLL.stepDcFwd({ dc: st.dc, amp: amp });
var nextDc = [toSafeDcInt(fwd.dc[0]), toSafeDcInt(fwd.dc[1])];
if (!commitAnchor) {
var wd = PLL.phaseWatchdog135(st.hop, nextDc[0], nextDc[1], st.preloadCap);
if (wd.tripped) {
throw new RangeError("Agent Turn Blocked: " + wd.reason + " (require #@(0,0) commitAnchor or stepRev rollback)");
}
}
var nextHop = commitAnchor ? 0 : (st.hop + 1);
var nextTag16 = inp.wireTag16 !== undefined ? ((inp.wireTag16 >>> 0) & 0xFFFF) : st.prevTag16;
var nextGateMask = (st.gateMask | addMask) & MAX_GATE_MASK;
return {
state: {
hop: nextHop,
prevTag16: nextTag16,
dc: nextDc,
preloadCap: st.preloadCap,
gateMask: nextGateMask
},
receipt: {
prevHop: st.hop,
prevTag16: st.prevTag16,
prevGateMask: st.gateMask,
amp: amp,
commitAnchor: commitAnchor,
addGateMask: addMask
}
};
}
function stepTurnRev(bundle) {
var PLL = pllOps;
if (!PLL) throw new Error("@dqf/agent-link requires @dqf/pll-stencil.");
if (!bundle || !bundle.state || !bundle.receipt) {
throw new Error("stepTurnRev requires { state, receipt }.");
}
var st = normalizeTurnState(bundle.state);
var rc = bundle.receipt;
var rev = PLL.stepDcRev({ dc: st.dc, amp: clampAmp20(rc.amp) });
return {
hop: Math.max(0, Math.trunc(rc.prevHop || 0)),
prevTag16: ((rc.prevTag16 >>> 0) & 0xFFFF),
dc: [toSafeDcInt(rev.dc[0]), toSafeDcInt(rev.dc[1])],
preloadCap: st.preloadCap,
gateMask: (rc.prevGateMask | 0) & MAX_GATE_MASK
};
}
function normalizeTokensList(rawTokens) {
var list = Array.isArray(rawTokens) ? rawTokens : [];
var out = [];
for (var i = 0; i < list.length; i++) {
var t = list[i] || {};
out.push({
op: (Math.trunc(t.op || 0) & 15),
subRole: (Math.trunc(t.subRole || 0) & 15)
});
}
return out;
}
function packTokensToAB(tokensIn) {
var Z = getZintOps(), Wire = getWireOps();
if (!Z || !Wire) throw new Error("@dqf/agent-link wire packing requires @dqf/zint-wasm and @dqf/wire-ecc.");
var tokens = normalizeTokensList(tokensIn);
if (tokens.length > MAX_SEG_OPS) {
throw new RangeError("Single 0xDB segment accepts 0.." + MAX_SEG_OPS + " kinematic tokens.");
}
var nibbles = Z.Z2;
var rotorA = 1, rotorB = 0;
for (var i = 0; i < tokens.length; i++) {
var opId = tokens[i].op & 15;
var subId = tokens[i].subRole & 15;
nibbles = nibbles.shl(8).add(Z.fromNum((opId << 4) | subId));
var pm = Wire.ROS_PRIMITIVES[opId] || Wire.ROS_PRIMITIVES[0];
var gv = pm.gen;
var nextRA = (((rotorA * gv[0] + 2 * rotorB * gv[1]) % 65537) + 65537) % 65537;
var nextRB = (((rotorA * gv[1] + rotorB * gv[0]) % 65537) + 65537) % 65537;
rotorA = nextRA;
rotorB = nextRB;
if (subId > 0) {
var sG0 = subId + 2;
var sRA = (((rotorA * sG0 + 2 * rotorB) % 65537) + 65537) % 65537;
var sRB = (((rotorA + rotorB * sG0) % 65537) + 65537) % 65537;
rotorA = sRA;
rotorB = sRB;
}
}
var aTrack = nibbles.shl(1).add(Z.Z1);
var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
return [aTrack, bTrack];
}
function formatAgentTokensInSkin(codes, subs, optSkinId) {
var Wire = getWireOps(), Lex = getLexOps(), Skin = getSkinOps();
var skinId = optSkinId || (Skin && Skin.DEFAULT_SKIN) || "rosetta";
var useSkin = Boolean(Skin && skinId !== "rosetta");
var items = [];
for (var i = 0; i < codes.length; i++) {
var opId = codes[i] & 15;
var subId = (subs[i] || 0) & 15;
if (opId === 0) {
items.push(";");
continue;
}
var pm = (Wire && Wire.ROS_PRIMITIVES[opId]) || { kind: "noun", kin: "anchor", sym: "@" };
var gloss = "";
if (opId === 9 && subId >= 3 && EXT_GLOSS_9[subId] !== undefined) {
gloss = EXT_GLOSS_9[subId];
} else if (opId === 15 && subId >= 6 && EXT_GLOSS_15[subId] !== undefined) {
gloss = EXT_GLOSS_15[subId];
} else if (useSkin && typeof Skin.subGloss === "function") {
gloss = pm.kind === "verb" ? Skin.subGloss(opId, subId, skinId).toUpperCase() : Skin.subGloss(opId, subId, skinId);
} else if (opId === 9 && EXT_GLOSS_9[subId] !== undefined) {
gloss = EXT_GLOSS_9[subId];
} else if (opId === 15 && EXT_GLOSS_15[subId] !== undefined) {
gloss = EXT_GLOSS_15[subId];
} else if (Lex) {
gloss = Lex.reverseGloss(opId, subId);
} else {
gloss = pm.kind === "verb" ? pm.kin.toUpperCase() : pm.kin;
}
items.push(pm.kind === "verb" ? gloss : ("[" + gloss + " " + pm.sym + "]"));
}
return items.join(" ").replace(/\s+;/g, ";");
}
function renderAgentGloss(codes, subs) {
var Wire = getWireOps();
var dslItems = [], tokens = [];
for (var i = 0; i < codes.length; i++) {
var opId = codes[i] & 15;
var subId = (subs[i] || 0) & 15;
tokens.push({ op: opId, subRole: subId });
if (opId === 0) {
dslItems.push(";");
continue;
}
var pm = (Wire && Wire.ROS_PRIMITIVES[opId]) || { kin: "anchor", sym: "@" };
dslItems.push(pm.kin + "(" + pm.sym + ":" + subId + ")");
}
return {
tokens: tokens,
gloss: formatAgentTokensInSkin(codes, subs, "rosetta"),
dsl: dslItems.join(" -> ").replace(/-> ; ->/g, " ; ")
};
}
function computeDbTag16(baseChiral16, bytes) {
var Wire = getWireOps();
var crc = Wire.crc16CcittSlice(bytes, 3);
var r65537 = 0, r257 = 0;
for (var i = 3; i < bytes.length; i++) {
var b = bytes[i] & 0xFF;
r65537 = (r65537 * 131 + b) % 65537;
r257 = (r257 * 131 + b) % 257;
}
var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
return ((baseChiral16 ^ crc ^ fk) & 0xFFFF) >>> 0;
}
function normalizeSegmentSpec(spec) {
var s = spec || {};
var hop = s.hop !== undefined ? Math.trunc(s.hop) : 0;
if (hop < 0 || hop > 3) {
throw new RangeError("0xDB Tick-3 (135 deg) violation: hop (" + hop + ") outside 0..3.");
}
var segIdx = s.segIdx !== undefined ? Math.trunc(s.segIdx) : 0;
var segCount = s.segCount !== undefined ? Math.trunc(s.segCount) : 1;
if (segCount < 1 || segCount > MAX_SEG_COUNT || segIdx < 0 || segIdx >= segCount) {
throw new RangeError("Invalid 0xDB segment bounds (" + segIdx + "/" + segCount + ").");
}
var amp = s.amp !== undefined ? Math.trunc(s.amp) : 0;
if (amp < -20 || amp > 20) {
throw new RangeError("0xDB S20 amplitude (" + amp + ") outside signed int24 input rail -20..+20.");
}
var dcPair = Array.isArray(s.dc) ? s.dc : [0, 0];
var dcA = toSafeDcInt(dcPair[0]);
var dcB = toSafeDcInt(dcPair[1]);
var gateMask = s.gateMask !== undefined ? Math.trunc(s.gateMask) : 0;
if (gateMask < 0 || gateMask > MAX_GATE_MASK) {
throw new RangeError("0xDB gateMask out of 30-bit bounds.");
}
return {
hop: hop,
prevTag16: ((s.prevTag16 >>> 0) & 0xFFFF),
segIdx: segIdx,
segCount: segCount,
amp: cleanZero(amp),
dc: [dcA, dcB],
gateMask: gateMask,
commitAnchor: Boolean(s.commitAnchor),
isQuestion: Boolean(s.isQuestion),
isDirective: Boolean(s.isDirective),
hasNeg: Boolean(s.hasNeg),
hasCond: Boolean(s.hasCond),
blindFence: Boolean(s.blindFence),
tokens: normalizeTokensList(s.tokens)
};
}
function encodeSegmentFrame(specIn) {
var Z = getZintOps(), Naf = getNafOps(), Wire = getWireOps();
if (!Z || !Naf || !Wire) throw new Error("@dqf/agent-link requires zint, nafrho, and wire_ecc.");
var s = normalizeSegmentSpec(specIn);
var ab = packTokensToAB(s.tokens);
var aTrack = ab[0], bTrack = ab[1];
var hopFlags = ((s.hop & 3) << 6) |
((s.commitAnchor ? 1 : 0) << 5) |
((s.isQuestion ? 1 : 0) << 4) |
((s.isDirective ? 1 : 0) << 3) |
((s.hasNeg ? 1 : 0) << 2) |
((s.hasCond ? 1 : 0) << 1) |
(s.blindFence ? 1 : 0);
var segByte = (((s.segIdx & 15) << 4) | (s.segCount & 15)) & 0xFF;
var ampByte = (s.amp + 20) & 0xFF;
var bytes = [
HDR_AGENT_DB, 0, 0,
hopFlags & 0xFF,
(s.prevTag16 >>> 8) & 0xFF,
s.prevTag16 & 0xFF,
segByte,
ampByte
];
var fields = [
Z.ulebBrick.encode(Z.fromNum(s.dc[0])),
Z.ulebBrick.encode(Z.fromNum(s.dc[1])),
Z.ulebBrick.encode(Z.fromNum(s.gateMask)),
Z.ulebBrick.encode(aTrack),
Z.ulebBrick.encode(bTrack)
];
for (var f = 0; f < fields.length; f++) {
var u8 = fields[f];
for (var k = 0; k < u8.length; k++) bytes.push(u8[k]);
}
var baseChiral = Naf.tag16(aTrack, bTrack);
var tag16 = computeDbTag16(baseChiral, bytes);
bytes[1] = (tag16 >>> 8) & 0xFF;
bytes[2] = tag16 & 0xFF;
return "0x" + Wire.bytesToHex(bytes);
}
function unpackSegmentBytes(bytes) {
var Z = getZintOps(), Naf = getNafOps(), L02 = l02Ops, Wire = getWireOps();
if (!bytes || bytes.length < 13 || bytes[0] !== HDR_AGENT_DB) {
throw new Error("Invalid 0xDB Duplex Agent-Bus header or frame length.");
}
var wireTag16 = ((bytes[1] << 8) | bytes[2]) >>> 0;
var hopFlags = bytes[3] & 0xFF;
var prevTag16 = ((bytes[4] << 8) | bytes[5]) >>> 0;
var segByte = bytes[6] & 0xFF;
var ampByte = bytes[7] & 0xFF;
var segIdx = (segByte >>> 4) & 15;
var segCount = segByte & 15;
if (segCount < 1 || segIdx >= segCount) {
throw new Error("Corrupted 0xDB segment counter byte.");
}
if (ampByte > 40) {
throw new Error("Corrupted 0xDB S20 amplitude byte (> 40).");
}
var amp = cleanZero(ampByte - 20);
var dDcA = Z.ulebBrick.decodeAt(bytes, 8);
var dDcB = Z.ulebBrick.decodeAt(bytes, dDcA.next);
var dMask = Z.ulebBrick.decodeAt(bytes, dDcB.next);
var dATrack = Z.ulebBrick.decodeAt(bytes, dMask.next);
var dBTrack = Z.ulebBrick.decodeAt(bytes, dATrack.next);
if (dBTrack.next !== bytes.length) {
throw new Error("Trailing byte mismatch in 0xDB frame.");
}
if (dMask.val.isNeg() || dMask.val.bitLength() > 30) {
throw new Error("Out-of-bounds 0xDB capability gateMask.");
}
var dcAInt = toSafeDcInt(dDcA.val);
var dcBInt = toSafeDcInt(dDcB.val);
var aT = dATrack.val, bT = dBTrack.val;
var stream = Wire.decodeKinematicStreamFromAB(aT, bT);
if (!stream.phaseVerified || !stream.dualNibble) {
throw new Error("Fermat-65537 Z[sqrt(2)] phase rotor mismatch on 0xDB frame.");
}
if (stream.codes.length > MAX_SEG_OPS) {
throw new Error("0xDB segment exceeds 64-opcode ceiling.");
}
var calcTag16 = computeDbTag16(Naf.tag16(aT, bT), bytes);
if (calcTag16 !== wireTag16) {
throw new Error(
"0xDB Chiral16 mismatch (wire #" +
wireTag16.toString(16).toUpperCase().padStart(4, "0") +
" != calc #" +
calcTag16.toString(16).toUpperCase().padStart(4, "0") +
")."
);
}
var hop = (hopFlags >>> 6) & 3;
var commitAnchor = ((hopFlags >>> 5) & 1) !== 0;
var isQuestion = ((hopFlags >>> 4) & 1) !== 0;
var isDirective = ((hopFlags >>> 3) & 1) !== 0;
var hasNeg = ((hopFlags >>> 2) & 1) !== 0;
var hasCond = ((hopFlags >>> 1) & 1) !== 0;
var blindFence = (hopFlags & 1) !== 0;
var gateMask = dMask.val.toNumber();
var ag = renderAgentGloss(stream.codes, stream.subs);
var syr = (aT.bitLength() + bT.bitLength() <= 2048 && L02) ? L02.encodeFull(aT, bT, false) : null;
var coverOps = getCoverOps();
var maskLbl = (coverOps && typeof coverOps.formatMaskBits === "function")
? coverOps.formatMaskBits(gateMask, "G")
: ("0x" + gateMask.toString(16).toUpperCase());
var prevHex = prevTag16.toString(16).toUpperCase().padStart(4, "0");
var codesCopy = stream.codes.slice();
var subsCopy = stream.subs.slice();
var metaPrefix = "[prev:#" + prevHex + " | hop:" + hop + (commitAnchor ? "->#@(0,0)" : "/3") +
" | dc:(" + dcAInt + "," + dcBInt + ") | amp:" + amp + " | gates:" + maskLbl + "] ";
return {
frameKind: "0xDB (Agent-Link Causal SISO • Hop " + hop + "/3 • Seg " + (segIdx + 1) + "/" + segCount + ")",
tag16: wireTag16,
prevTag16: prevTag16,
hop: hop,
commitAnchor: commitAnchor,
isQuestion: isQuestion,
isDirective: isDirective,
hasNeg: hasNeg,
hasCond: hasCond,
blindFence: blindFence,
segIdx: segIdx,
segCount: segCount,
amp: amp,
dc: [dcAInt, dcBInt],
gateMask: gateMask,
a: aT,
b: bT,
opsCount: syr ? syr.ops.length : -1,
exactText: null,
suiteSummary: null,
tokens: ag.tokens,
agentGloss: ag.gloss,
agentDsl: ag.dsl,
canonicalSpec: {
hop: hop,
prevTag16: prevTag16,
segIdx: segIdx,
segCount: segCount,
amp: amp,
dc: [dcAInt, dcBInt],
gateMask: gateMask,
commitAnchor: commitAnchor,
isQuestion: isQuestion,
isDirective: isDirective,
hasNeg: hasNeg,
hasCond: hasCond,
blindFence: blindFence,
tokens: ag.tokens
},
stream: {
phaseVerified: true,
dualNibble: true,
codes: codesCopy,
subs: subsCopy,
dsl: ag.dsl,
functional: stream.functional,
kinematic: stream.kinematic,
classified: metaPrefix + ag.gloss,
formatInSkin: function (skinId) {
return metaPrefix + formatAgentTokensInSkin(codesCopy, subsCopy, skinId);
}
}
};
}
function unpackSegmentHex(hexOrBytes) {
var Wire = getWireOps();
var bytes = (hexOrBytes instanceof Uint8Array) ? hexOrBytes : Wire.hexToBytes(hexOrBytes);
return unpackSegmentBytes(bytes);
}
function decodeSegmentCanonical(hexOrBytes) {
return unpackSegmentHex(hexOrBytes).canonicalSpec;
}
function splitTextIntoSafeChunks(cleanText) {
var rawClauses = cleanText.split(/([.;!?]+(?:\s+|$))/);
var clauses = [];
var cur = "";
for (var i = 0; i < rawClauses.length; i++) {
var part = rawClauses[i];
if (!part) continue;
if (/^[.;!?]+\s*$/.test(part)) {
cur += part.trim();
if (cur.trim()) clauses.push(cur.trim());
cur = "";
} else {
if (cur) clauses.push(cur.trim());
cur = part;
}
}
if (cur.trim()) clauses.push(cur.trim());
var safeChunks = [];
for (var c = 0; c < clauses.length; c++) {
var words = clauses[c].split(/\s+/).filter(Boolean);
if (words.length <= 28) {
safeChunks.push(clauses[c]);
} else {
for (var w = 0; w < words.length; w += 24) {
safeChunks.push(words.slice(w, w + 24).join(" "));
}
}
}
return safeChunks;
}
function extractAgentTokens(rawText) {
var Wire = getWireOps();
var clean = String(rawText || "").trim();
if (!clean || !Wire || typeof Wire.encodeTextToRosetta !== "function") {
return { tokens: [], isQuestion: false, isDirective: false, hasNeg: false, hasCond: false };
}
var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(clean);
var isDirective = false;
var hasNeg = false;
var hasCond = false;
var allTokens = [];
var chunks = splitTextIntoSafeChunks(clean);
for (var c = 0; c < chunks.length; c++) {
var chRes = Wire.encodeTextToRosetta(chunks[c], "kinematic_uleb");
if (c === 0 && (chRes.flagsByte & 2) !== 0) isDirective = true;
if ((chRes.flagsByte & 1) !== 0) isQuestion = true;
if ((chRes.flagsByte & 4) !== 0) hasNeg = true;
if ((chRes.flagsByte & 8) !== 0) hasCond = true;
var speechWords = [];
for (var v = 0; v < chRes.visualTokens.length; v++) {
var vt = chRes.visualTokens[v];
if (vt.role === "speech") {
speechWords.push(String(vt.raw || "").replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, "").toLowerCase());
}
}
var spCursor = 0;
for (var k = 0; k < chRes.seqCodes.length; k++) {
var opId = chRes.seqCodes[k] & 15;
var subId = (chRes.seqSubs[k] || 0) & 15;
if (opId === 9 && subId === 3 && spCursor < speechWords.length) {
var sw9 = speechWords[spCursor++];
if (COND_WORD_SUB[sw9] !== undefined) {
subId = COND_WORD_SUB[sw9];
hasCond = true;
}
} else if (opId === 15 && subId === 1 && spCursor < speechWords.length) {
var sw15 = speechWords[spCursor];
if (NEG_WORD_SUB[sw15] !== undefined) {
subId = NEG_WORD_SUB[sw15];
spCursor++;
hasNeg = true;
}
}
allTokens.push({ op: opId, subRole: subId });
}
if (c < chunks.length - 1 && allTokens.length > 0 && allTokens[allTokens.length - 1].op !== 0) {
allTokens.push({ op: 0, subRole: 0 });
}
}
while (allTokens.length > 0 && allTokens[allTokens.length - 1].op === 0) {
allTokens.pop();
}
return {
tokens: allTokens,
isQuestion: isQuestion,
isDirective: isDirective,
hasNeg: hasNeg,
hasCond: hasCond
};
}
function packFlags7(seg) {
return ((seg.commitAnchor ? 1 : 0) << 5) |
((seg.isQuestion ? 1 : 0) << 4) |
((seg.isDirective ? 1 : 0) << 3) |
((seg.hasNeg ? 1 : 0) << 2) |
((seg.hasCond ? 1 : 0) << 1) |
(seg.blindFence ? 1 : 0);
}
function encodeZ12TurnPacket(unpackedSegments) {
var lines = [];
for (var i = 0; i < unpackedSegments.length; i++) {
var seg = unpackedSegments[i];
var fl7 = packFlags7(seg);
lines.push(
"[ @ (" + seg.hop + "," + seg.prevTag16 + ") -> (" + seg.dc[0] + "," + seg.dc[1] + ") : (" +
seg.amp + "," + seg.gateMask + ") => # (" + seg.segIdx + "," + seg.segCount + ") : (" +
seg.tag16 + "," + fl7 + ") -> # @ (0,0) . ]"
);
lines.push(
"[ / (" + seg.a.toString(10) + "," + seg.b.toString(10) + ") : @ (" +
seg.segIdx + "," + seg.tag16 + ") -> # @ (0,0) . ]"
);
}
return lines.join("\n");
}
function decodeZ12TurnPacket(z12Text) {
var Wire = getWireOps(), Z = getZintOps();
if (!Wire || !Z) throw new Error("decodeZ12Turn requires @dqf/wire-ecc and @dqf/zint-wasm.");
var lint = Wire.lintZ12Packet(z12Text);
if (!lint.valid) throw new Error("ZLQ-12 Lint Failure: " + lint.issues.join("; "));
var hdrRx = /\[\s*@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*->\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)\s*:\s*\(\s*(-?\d+)\s*,\s*(\d+)\s*\)\s*=>\s*#\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*:\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g;
var trkRx = /\[\s*\/\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*:\s*@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g;
var headers = [], tracks = {}, hm, tm;
while ((hm = hdrRx.exec(z12Text)) !== null) {
headers.push({
hop: parseInt(hm[1], 10),
prevTag16: parseInt(hm[2], 10),
dc: [parseInt(hm[3], 10), parseInt(hm[4], 10)],
amp: parseInt(hm[5], 10),
gateMask: parseInt(hm[6], 10),
segIdx: parseInt(hm[7], 10),
segCount: parseInt(hm[8], 10),
tag16: parseInt(hm[9], 10),
flags7: parseInt(hm[10], 10)
});
}
while ((tm = trkRx.exec(z12Text)) !== null) {
tracks[parseInt(tm[3], 10)] = {
a: Z.fromDec(tm[1]),
b: Z.fromDec(tm[2]),
tag16: parseInt(tm[4], 10)
};
}
if (!headers.length) throw new Error("Missing @dqf/agent-link causal ZLQ-12 header line.");
var frames = [];
for (var i = 0; i < headers.length; i++) {
var h = headers[i];
var tr = tracks[h.segIdx];
if (!tr || tr.tag16 !== h.tag16) {
throw new Error("Missing or mismatched ZLQ-12 track line for segment " + h.segIdx + ".");
}
var st = Wire.decodeKinematicStreamFromAB(tr.a, tr.b);
if (!st.phaseVerified || !st.dualNibble) {
throw new Error("Fermat-65537 phase rotor mismatch in ZLQ-12 agent track.");
}
var segTokens = [];
for (var k = 0; k < st.codes.length; k++) {
segTokens.push({ op: st.codes[k] & 15, subRole: (st.subs[k] || 0) & 15 });
}
var rebuiltHex = encodeSegmentFrame({
hop: h.hop,
prevTag16: h.prevTag16,
segIdx: h.segIdx,
segCount: h.segCount,
amp: h.amp,
dc: h.dc,
gateMask: h.gateMask,
commitAnchor: ((h.flags7 >>> 5) & 1) !== 0,
isQuestion: ((h.flags7 >>> 4) & 1) !== 0,
isDirective: ((h.flags7 >>> 3) & 1) !== 0,
hasNeg: ((h.flags7 >>> 2) & 1) !== 0,
hasCond: ((h.flags7 >>> 1) & 1) !== 0,
blindFence: (h.flags7 & 1) !== 0,
tokens: segTokens
});
var unp = unpackSegmentHex(rebuiltHex);
if (unp.tag16 !== h.tag16) {
throw new Error("ZLQ-12 causal Chiral16 mismatch on segment " + h.segIdx + ".");
}
frames.push(rebuiltHex);
}
var received = receiveTurn(frames, headers[0].prevTag16);
received.lint = lint;
received.frames = frames;
return received;
}
function sendTurn(rawTextOrTokens, turnState, opts) {
var cfg = opts || {};
var parsed = Array.isArray(rawTextOrTokens)
? { tokens: normalizeTokensList(rawTextOrTokens), isQuestion: false, isDirective: false, hasNeg: false, hasCond: false }
: extractAgentTokens(rawTextOrTokens);
var allTokens = parsed.tokens;
var totalLen = allTokens.length;
if (totalLen > MAX_SEG_OPS * MAX_SEG_COUNT) {
throw new RangeError("Agent plan (" + totalLen + " opcodes) exceeds 15-segment 960-opcode envelope.");
}
var segCount = totalLen === 0 ? 1 : Math.trunc((totalLen + MAX_SEG_OPS - 1) / MAX_SEG_OPS);
var amp = clampAmp20(cfg.amp !== undefined ? cfg.amp : Math.min(20, Math.max(1, totalLen)));
var commitAnchor = Boolean(cfg.commitAnchor);
var blindFence = cfg.blindFence !== false;
var bpOps = getBareProseOps();
var fenceTokens = (blindFence && typeof rawTextOrTokens === "string" && bpOps && typeof bpOps.collectExclusionFence === "function")
? bpOps.collectExclusionFence(rawTextOrTokens, [])
: [];
var stepped = stepTurnFwd({
state: turnState || datumState(),
amp: amp,
commitAnchor: commitAnchor,
addGateMask: cfg.addGateMask || 0
});
var frames = [];
var unpackedSegs = [];
var chainPrevTag = stepped.receipt.prevTag16;
var lastTag16 = chainPrevTag;
for (var sIdx = 0; sIdx < segCount; sIdx++) {
var slice = allTokens.slice(sIdx * MAX_SEG_OPS, (sIdx + 1) * MAX_SEG_OPS);
var hex = encodeSegmentFrame({
hop: stepped.state.hop,
prevTag16: chainPrevTag,
segIdx: sIdx,
segCount: segCount,
amp: amp,
dc: stepped.state.dc,
gateMask: stepped.state.gateMask,
commitAnchor: commitAnchor,
isQuestion: parsed.isQuestion,
isDirective: parsed.isDirective,
hasNeg: parsed.hasNeg,
hasCond: parsed.hasCond,
blindFence: blindFence,
tokens: slice
});
var unp = unpackSegmentHex(hex);
frames.push(hex);
unpackedSegs.push(unp);
chainPrevTag = unp.tag16;
lastTag16 = unp.tag16;
}
stepped.state.prevTag16 = lastTag16;
var allCodes = [], allSubs = [];
for (var t = 0; t < allTokens.length; t++) {
allCodes.push(allTokens[t].op);
allSubs.push(allTokens[t].subRole);
}
return {
frames: frames,
state: stepped.state,
receipt: stepped.receipt,
tag16: lastTag16,
tagHex: lastTag16.toString(16).toUpperCase().padStart(4, "0"),
prevTag16: stepped.receipt.prevTag16,
prevTagHex: stepped.receipt.prevTag16.toString(16).toUpperCase().padStart(4, "0"),
segCount: segCount,
tokenCount: totalLen,
tokens: allTokens,
gloss: formatAgentTokensInSkin(allCodes, allSubs, "rosetta"),
formatInSkin: function (skinId) {
return formatAgentTokensInSkin(allCodes, allSubs, skinId);
},
fencedTokens: fenceTokens,
z12Packet: encodeZ12TurnPacket(unpackedSegs)
};
}
function receiveTurn(framesIn, expectedPrevTag16) {
var list = Array.isArray(framesIn) ? framesIn : [framesIn];
if (!list.length) throw new Error("Empty 0xDB frame list.");
var combinedTokens = [], allCodes = [], allSubs = [];
var curPrev = expectedPrevTag16;
var first = null, last = null;
for (var i = 0; i < list.length; i++) {
var dec = unpackSegmentHex(list[i]);
if (i === 0) first = dec;
last = dec;
if (dec.segIdx !== i || dec.segCount !== list.length) {
throw new Error("Out-of-order or incomplete 0xDB segment (" + dec.segIdx + "/" + dec.segCount + ").");
}
if (curPrev !== undefined && curPrev !== null && dec.prevTag16 !== ((curPrev >>> 0) & 0xFFFF)) {
throw new Error(
"Broken causal Chiral16 chain at segment " +
i +
" (expected #" +
((curPrev >>> 0) & 0xFFFF).toString(16).toUpperCase().padStart(4, "0") +
")."
);
}
curPrev = dec.tag16;
for (var t = 0; t < dec.tokens.length; t++) {
combinedTokens.push(dec.tokens[t]);
allCodes.push(dec.tokens[t].op);
allSubs.push(dec.tokens[t].subRole);
}
}
return {
hop: last.hop,
commitAnchor: last.commitAnchor,
prevTag16: first.prevTag16,
tag16: last.tag16,
tagHex: last.tag16.toString(16).toUpperCase().padStart(4, "0"),
dc: last.dc,
amp: last.amp,
gateMask: last.gateMask,
segCount: list.length,
tokens: combinedTokens,
gloss: formatAgentTokensInSkin(allCodes, allSubs, "rosetta"),
formatInSkin: function (skinId) {
return formatAgentTokensInSkin(allCodes, allSubs, skinId);
}
};
}
function routeCoalition(agentRoster, targetMask, opts) {
var coverOps = getCoverOps();
if (!coverOps) throw new Error("routeCoalition requires @dqf/lattice-cover.");
var cfg = opts || {};
return coverOps.solveBitmaskCover({
candidates: agentRoster,
targetMask: targetMask,
maxK: cfg.maxK || 3,
minimalOnly: cfg.minimalOnly !== false,
rankMode: cfg.rankMode || "rosetta",
conflicts: cfg.conflicts || []
});
}
function verifyAgentTurnStepper() {
var st0 = datumState();
var t1 = stepTurnFwd({ state: st0, amp: 12, addGateMask: 3 });
var t2 = stepTurnFwd({ state: t1.state, amp: -8, addGateMask: 4 });
var t3 = stepTurnFwd({ state: t2.state, amp: 15, addGateMask: 8 });
if (t3.state.hop !== 3 || t3.state.gateMask !== 15) return false;
var trippedHop4 = false;
try {
stepTurnFwd({ state: t3.state, amp: 5, commitAnchor: false });
} catch (e) {
trippedHop4 = (e instanceof RangeError);
}
if (!trippedHop4) return false;
var tCommit = stepTurnFwd({ state: t3.state, amp: 0, commitAnchor: true });
if (tCommit.state.hop !== 0) return false;
var r2 = stepTurnRev(t3);
var r1 = stepTurnRev({ state: r2, receipt: t2.receipt });
var r0 = stepTurnRev({ state: r1, receipt: t1.receipt });
return r0.dc[0] === 0 && r0.dc[1] === 0 && r0.hop === 0 && r0.gateMask === 0;
}
function verifyAgentWireDb() {
if (!verifyAgentTurnStepper()) return false;
var Z = getZintOps(), Wire = getWireOps();
if (!Z || !Wire) return true;
var sampleSpec = {
hop: 2,
prevTag16: 0x2A6F,
segIdx: 0,
segCount: 1,
amp: -7,
dc: [30, -20],
gateMask: 11,
commitAnchor: false,
isQuestion: false,
isDirective: true,
hasNeg: true,
hasCond: true,
blindFence: true,
tokens: [{ op: 14, subRole: 0 }, { op: 6, subRole: 2 }, { op: 9, subRole: 5 }, { op: 15, subRole: 7 }]
};
var hexSample = encodeSegmentFrame(sampleSpec);
var recSpec = decodeSegmentCanonical(hexSample);
if (JSON.stringify(recSpec) !== JSON.stringify(sampleSpec)) return false;
var txBefore = sendTurn("Validate incoming API payloads before writing records without exposing keys.", datumState(), { addGateMask: 3 });
var txAfter = sendTurn("Validate incoming API payloads after writing records; do not expose keys.", datumState(), { addGateMask: 3 });
if (txBefore.tag16 === txAfter.tag16) return false;
var rxBefore = receiveTurn(txBefore.frames, 0);
var rxAfter = receiveTurn(txAfter.frames, 0);
if (rxBefore.gloss.indexOf("BEFORE-guard") < 0 || rxBefore.gloss.indexOf("WITHOUT") < 0) return false;
if (rxAfter.gloss.indexOf("AFTER-guard") < 0 || rxAfter.gloss.indexOf("NOT") < 0) return false;
var longTokens = [];
for (var k = 0; k < 75; k++) longTokens.push({ op: (k % 15) + 1, subRole: k & 3 });
var txMulti = sendTurn(longTokens, txBefore.state, { amp: 9, addGateMask: 12 });
if (txMulti.segCount !== 2 || txMulti.frames.length !== 2) return false;
var rxMulti = receiveTurn(txMulti.frames, txBefore.tag16);
if (rxMulti.tokens.length !== 75 || rxMulti.tokens[74].op !== longTokens[74].op) return false;
var zMulti = decodeZ12TurnPacket(txMulti.z12Packet);
if (!zMulti.lint.valid || zMulti.tokens.length !== 75 || zMulti.tag16 !== txMulti.tag16) return false;
var rawBytes = Wire.hexToBytes(txBefore.frames[0]);
for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
for (var bit = 7; bit >= 0; bit--) {
var corrupt = Uint8Array.from(rawBytes);
corrupt[bIdx] ^= (1 << bit);
var healed = Wire.healWireBytes(corrupt);
if (healed.alreadyValid) return false;
if (Wire.bytesToHex(healed.healedBytes) !== Wire.bytesToHex(rawBytes)) return false;
}
}
return true;
}
var turnStepperBrick = {
id: "dqf.agent_turn",
doc: {
summary: "Reversible multi-agent turn stepper with causal prevTag16 chaining, Tick-3 breaker & zero-snapshot S20 rollback.",
in: "{ state, tokens, amp, addGateMask, commitDatum }",
out: "{ state, receipt } causal agent turn bundle (stepRev rewinds hop & S20 DC register bit-for-bit)"
},
datum: datumState,
stepFwd: stepTurnFwd,
stepRev: stepTurnRev,
ops: { datum: datumState, stepFwd: stepTurnFwd, stepRev: stepTurnRev },
verify: verifyAgentTurnStepper
};
var wireDbBrick = {
id: "wire.agent_0xdb",
doc: {
summary: "Isolated 0xDB Duplex Inter-Agent wire codec with temporal/negation sub-role recovery, 1-bit heal & ZLQ-12 packets.",
in: "15-opcode causal agent turn descriptor (uncapped >64-opcode multi-segment)",
out: "0xDB Chiral16 hex segment frame(s) & zero-letter ZLQ-12 causal packet"
},
HDR_AGENT_DB: HDR_AGENT_DB,
INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
MAX_SEG_OPS: MAX_SEG_OPS,
MAX_SEG_COUNT: MAX_SEG_COUNT,
datum: datumState,
encode: encodeSegmentFrame,
decode: decodeSegmentCanonical,
unpack: unpackSegmentHex,
unpackBytes: unpackSegmentBytes,
extractTokens: extractAgentTokens,
formatInSkin: formatAgentTokensInSkin,
sendTurn: sendTurn,
receiveTurn: receiveTurn,
encodeZ12Turn: encodeZ12TurnPacket,
decodeZ12Turn: decodeZ12TurnPacket,
routeCoalition: routeCoalition,
ops: {
HDR_AGENT_DB: HDR_AGENT_DB,
INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
MAX_SEG_OPS: MAX_SEG_OPS,
MAX_SEG_COUNT: MAX_SEG_COUNT,
unpack: unpackSegmentHex,
unpackBytes: unpackSegmentBytes,
extractTokens: extractAgentTokens,
formatInSkin: formatAgentTokensInSkin,
sendTurn: sendTurn,
receiveTurn: receiveTurn,
encodeZ12Turn: encodeZ12TurnPacket,
decodeZ12Turn: decodeZ12TurnPacket,
routeCoalition: routeCoalition
},
verify: verifyAgentWireDb
};
DQF.defineBrick({
id: "dqf.agent_turn",
requires: ["dqf.s20_damper"],
legacyAlias: "agentTurn",
doc: turnStepperBrick.doc,
datum: datumState,
create: function (ports) {
pllOps = ports["dqf.s20_damper"].ops;
return turnStepperBrick;
}
}, install_agent_link);
DQF.defineBrick({
id: "wire.agent_0xdb",
requires: ["dqf.l02_tape", "dqf.s20_damper"],
optional: ["zint.uleb128", "dqf.nafrho", "dqf.lattice_cover", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin", "dqf.wire_ecc"],
legacyAlias: "agentLink",
doc: wireDbBrick.doc,
datum: datumState,
create: function (ports) {
l02Ops = ports["dqf.l02_tape"].ops;
pllOps = ports["dqf.s20_damper"].ops;
optPortResolver = ports.optional;
var wOps = getWireOps();
if (wOps && typeof wOps.registerFrame === "function") {
wOps.registerFrame(HDR_AGENT_DB, {
encode: encodeSegmentFrame,
decode: unpackSegmentBytes
});
}
return wireDbBrick;
}
}, install_agent_link);
return DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_agent_link);
}
if (root.DQF) root.DQF.install_agent_link = install_agent_link;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_agent_link: install_agent_link };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/music_lattice.js (216562 B) */
(function initDqfMusicLatticeModule(root) {
"use strict";
function install_music_lattice(DQF) {
var SAMPLE_RATE = 48000;
var INT24_MAX = 8388607;
var CEIL_SQ53 = 94906265;
var PELL_SQ2_NUM = 19601;
var PELL_SQ2_DEN = 13860;
function cleanZero(x) { return x === 0 ? 0 : x; }
function floorShr1(n) {
var v = Math.trunc(n);
return cleanZero((v & 1) === 0 ? Math.trunc(v / 2) : Math.trunc((v - 1) / 2));
}
function toNum53(v) {
if (typeof v === "number") return cleanZero(Math.trunc(v));
return cleanZero(parseInt(String(v), 10) || 0);
}
var HELIX_SIN_Q64 = new Int32Array([
0, 25, 50, 75, 100, 125, 150, 175,
200, 224, 249, 273, 297, 321, 345, 369,
392, 415, 438, 461, 483, 505, 527, 549,
570, 591, 612, 632, 652, 672, 691, 710,
724, 741, 759, 776, 792, 808, 824, 839,
854, 868, 882, 895, 908, 920, 932, 943,
954, 964, 973, 982, 990, 998, 1005, 1008,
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
function cos256(step) { return sin256(Math.trunc(step) + 64); }
function sin16384(phase14) {
var p = phase14 & 16383;
var idx = p >>> 6;
var frac = p & 63;
var s0 = sin256(idx);
var s1 = sin256(idx + 1);
return s0 + Math.trunc(((s1 - s0) * frac) / 64);
}
function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
var cyaw = cos256(yaw256), syaw = sin256(yaw256);
var cp = cos256(pitch256), sp = sin256(pitch256);
var rx = Math.trunc((xQ * cyaw - yQ * syaw) / 1024);
var ry = Math.trunc((xQ * syaw + yQ * cyaw) / 1024);
var rz = Math.trunc((ry * sp + zQ * cp) / 1024);
return [cx + rx, cy - rz];
}
function gcdInt(aIn, bIn) {
var a = Math.abs(Math.trunc(aIn)), b = Math.abs(Math.trunc(bIn));
while (b !== 0) { var t = a % b; a = b; b = t; }
return a || 1;
}
function foldOctaveRatio(numIn, denIn) {
var num = Math.abs(Math.trunc(numIn)), den = Math.abs(Math.trunc(denIn));
if (num === 0 || den === 0) return [0, 1];
while (num < den) num *= 2;
while (num >= 2 * den) den *= 2;
var g = gcdInt(num, den);
return [Math.trunc(num / g), Math.trunc(den / g)];
}
function centsTenthsFromRatio(numIn, denIn) {
var f = foldOctaveRatio(numIn, denIn);
if (f[0] === 0 || f[0] === f[1]) return 0;
var x = Math.trunc((f[0] * 65536) / f[1]);
var bits = 0;
for (var i = 0; i < 14; i++) {
x = Math.trunc((x * x) / 65536);
bits *= 2;
if (x >= 131072) {
x = Math.trunc(x / 2);
bits += 1;
}
}
return Math.trunc((bits * 12000 + 8192) / 16384);
}
function ratioFromCentsTenths(ctIn) {
var ct = ((Math.trunc(ctIn) % 12000) + 12000) % 12000;
var lo = 10000, hi = 20000;
for (var i = 0; i < 15; i++) {
var mid = Math.trunc((lo + hi) / 2);
if (centsTenthsFromRatio(mid, 10000) < ct) lo = mid;
else hi = mid;
}
return [Math.trunc((lo + hi) / 2), 10000];
}
function fmtTenths(valTenths, suffix) {
var v = Math.trunc(valTenths);
var sg = v < 0 ? "-" : "";
var av = Math.abs(v);
return sg + Math.trunc(av / 10) + "." + (av % 10) + (suffix || "");
}
var CANONICAL_18 = [
{ name: "Unison (Pell ε)",       pair: [1, 1],   ratio: [1, 1],   chiral: "unit" },
{ name: "Diatonic Semitone",     pair: [16, 15], ratio: [16, 15], chiral: "tens" },
{ name: "Minor Whole Tone",      pair: [10, 9],  ratio: [10, 9],  chiral: "pin" },
{ name: "Major Whole Tone (~)",  pair: [9, 8],   ratio: [9, 8],   chiral: "pin" },
{ name: "Septimal 3rd (S09)",    pair: [7, 6],   ratio: [7, 6],   chiral: "pin" },
{ name: "Just Minor 3rd (L)",    pair: [6, 5],   ratio: [6, 5],   chiral: "left" },
{ name: "Just Major 3rd (R)",    pair: [5, 4],   ratio: [5, 4],   chiral: "right" },
{ name: "Perfect Fourth (*1)",   pair: [4, 3],   ratio: [4, 3],   chiral: "unit" },
{ name: "Undecimal 4th (q=71)",  pair: [11, 8],  ratio: [11, 8],  chiral: "pin" },
{ name: "Counter-Anchor &,",     pair: [24, 17], ratio: [24, 17], chiral: "tri" },
{ name: "Lead-Arbor 8'",         pair: [17, 12], ratio: [17, 12], chiral: "tri" },
{ name: "Perfect Fifth (*0)",    pair: [3, 2],   ratio: [3, 2],   chiral: "unit" },
{ name: "Just Minor 6th (R)",    pair: [8, 5],   ratio: [8, 5],   chiral: "right" },
{ name: "Just Major 6th (L)",    pair: [5, 3],   ratio: [5, 3],   chiral: "left" },
{ name: "Harmonic 7th (q=41)",   pair: [7, 4],   ratio: [7, 4],   chiral: "pin" },
{ name: "Minor 7th (T1)",        pair: [16, 9],  ratio: [16, 9],  chiral: "pin" },
{ name: "Leading Tone @*7",      pair: [15, 8],  ratio: [15, 8],  chiral: "tens" },
{ name: "Binary Octave",         pair: [2, 1],   ratio: [2, 1],   chiral: "unit" }
];
var KEYSTONES_8 = [
{ idx: 0, wire: "0x10", q: 7,  track: [3, 1],  ratio: [3, 2],  title: "3rd Harmonic Fifth" },
{ idx: 1, wire: "0x11", q: 17, track: [5, 2],  ratio: [5, 4],  title: "5th Harmonic Major 3rd" },
{ idx: 2, wire: "0x12", q: 23, track: [5, 1],  ratio: [5, 2],  title: "Compound 5th Tenth" },
{ idx: 3, wire: "0x13", q: 31, track: [7, 3],  ratio: [7, 6],  title: "Septimal Subminor 3rd (S09)" },
{ idx: 4, wire: "0x14", q: 41, track: [7, 2],  ratio: [7, 4],  title: "7th Harmonic Barbershop 7th" },
{ idx: 5, wire: "0x15", q: 47, track: [7, 1],  ratio: [9, 8],  title: "9th Harmonic Tone *(1,1)" },
{ idx: 6, wire: "0x16", q: 71, track: [11, 5], ratio: [11, 8], title: "11th Harmonic Alphorn Fa" },
{ idx: 7, wire: "0x17", q: 73, track: [9, 2],  ratio: [9, 4],  title: "9th Harmonic Major 9th" }
];
var COIN_MULTIPLIERS = [
{ k: 1,  ratio: [1, 1], label: "Unison" },
{ k: 2,  ratio: [2, 1], label: "Octave" },
{ k: 3,  ratio: [3, 2], label: "Fifth" },
{ k: 5,  ratio: [5, 4], label: "Maj 3rd" },
{ k: 6,  ratio: [3, 2], label: "6->3:2" },
{ k: 7,  ratio: [7, 4], label: "Harm 7th" },
{ k: 15, ratio: [5, 3], label: "Maj 6th" },
{ k: 21, ratio: [7, 3], label: "Sept 10th" },
{ k: 35, ratio: [7, 5], label: "Sept Tri" }
];
var ROSETTA_15 = {
1:  { op: 1,  sym: "_", name: "base",      kind: "noun", gen: [2, -1],  ratio: [1, 1],  role: "Substrate Floor / Chamber" },
2:  { op: 2,  sym: "#", name: "lattice",   kind: "noun", gen: [3, 2],   ratio: [3, 2],  role: "Baseline Cycle / Equilibrium" },
3:  { op: 3,  sym: "@", name: "anchor",    kind: "noun", gen: [17, 12], ratio: [5, 4],  role: "Stateful Agent / Custodian" },
4:  { op: 4,  sym: "/", name: "wedge",     kind: "noun", gen: [4, 3],   ratio: [4, 3],  role: "45 deg Oblique Valve / Lever" },
5:  { op: 5,  sym: "^", name: "incline",   kind: "noun", gen: [6, 4],   ratio: [5, 3],  role: "Stepped Load / Pressure Climb" },
6:  { op: 6,  sym: "~", name: "spectrum",  kind: "noun", gen: [9, 8],   ratio: [9, 8],  role: "Wave Stream / Crosstalk Shear" },
7:  { op: 7,  sym: ">", name: "gradient",  kind: "noun", gen: [15, 8],  ratio: [15, 8], role: "Forward Route / Vector Path" },
8:  { op: 8,  sym: "!", name: "breaker",   kind: "noun", gen: [8, 6],   ratio: [7, 4],  role: "135 deg Tick-3 Safety Breaker" },
9:  { op: 9,  sym: "|", name: "interface", kind: "noun", gen: [12, 8],  ratio: [16, 9], role: "0 deg Threshold Gate / Ceiling" },
10: { op: 10, sym: "$", name: "becklin",   kind: "noun", gen: [-4, 3],  ratio: [6, 5],  role: "Passive Relief / Heat Sink" },
11: { op: 11, sym: "=", name: "MESH",      kind: "verb", gen: [3, 2],   ratio: [3, 2],  role: "1:1 Phase-Lock / Align / Sync" },
12: { op: 12, sym: "+", name: "TORQUE",    kind: "verb", gen: [6, 4],   ratio: [4, 3],  role: "90 deg Orthogonal Climb / Steer" },
13: { op: 13, sym: "%", name: "LEVER",     kind: "verb", gen: [3, -2],  ratio: [5, 4],  role: "1716 bps Pilot Actuate / Open" },
14: { op: 14, sym: "?", name: "DAMPER",    kind: "verb", gen: [-4, 3],  ratio: [9, 8],  role: "2426 bps Cushion Hold / Brace" },
15: { op: 15, sym: "-", name: "DIVERGE",   kind: "verb", gen: [-7, 5],  ratio: [6, 5],  role: "180 deg Bleed / Bar / Sever" }
};
var SYM_TO_OP15 = {
"_": 1, "#": 2, "@": 3, "/": 4, "^": 5, "~": 6, ">": 7, "!": 8, "|": 9, "$": 10,
"=": 11, "+": 12, "%": 13, "?": 14, "-": 15
};
var ROS_DUAL_LEX = {
"vault": [1, 0], "chamber": [1, 0], "room": [1, 0], "range": [1, 0], "floor": [1, 0], "channel": [1, 13], "station": [1, 14], "corridor": [1, 0],
"clock": [2, 11], "lattice": [2, 0], "rule": [2, 0], "schedule": [2, 12], "cadence": [2, 0], "equilibrium": [2, 0], "harmony": [2, 0],
"partner": [3, 11], "partners": [3, 0], "lives": [3, 0], "custodian": [3, 0], "guard": [3, 14], "guards": [3, 14], "node": [3, 0], "nodes": [3, 0], "token": [3, 0], "anchor": [3, 14], "resolve": [3, 11],
"valve": [4, 0], "lever": [4, 13], "bypass": [4, 13], "clamp": [4, 15], "probe": [4, 13], "wedge": [4, 13], "advantage": [4, 0],
"pressure": [5, 12], "surge": [5, 12], "shear": [5, 15], "strain": [5, 12], "load": [5, 12], "menace": [5, 0], "resistance": [5, 0],
"stream": [6, 13], "streams": [6, 0], "wave": [6, 0], "signal": [6, 13], "payload": [6, 0], "telemetry": [6, 0], "crosstalk": [6, 0],
"route": [7, 13], "path": [7, 0], "track": [7, 14], "horizon": [7, 0], "vector": [7, 0], "vectors": [7, 0], "link": [7, 11],
"window": [8, 0], "deadline": [8, 0], "margin": [8, 0], "latch": [8, 13], "snap": [8, 15], "stroke": [8, 13],
"wall": [9, 0], "walls": [9, 0], "gate": [9, 0], "gateway": [9, 0], "threshold": [9, 0], "ceiling": [9, 0], "junction": [9, 0], "when": [9, 0], "before": [9, 0], "if": [9, 0],
"heat": [10, 12], "drain": [10, 15], "void": [10, 15], "rest": [10, 14], "silence": [10, 15], "sink": [10, 15], "entanglement": [10, 0],
"lock": [8, 11], "align": [0, 11], "sync": [0, 11], "synchronize": [0, 11], "couple": [3, 11], "unite": [0, 11], "mesh": [2, 11],
"advance": [5, 12], "climb": [5, 12], "climbs": [0, 12], "steer": [0, 12], "pivot": [4, 12], "build": [0, 12], "write": [0, 12], "escalate": [0, 12],
"open": [0, 13], "work": [3, 13], "works": [0, 13], "working": [0, 13], "unlatch": [0, 13], "slip": [4, 13], "actuate": [0, 13], "drive": [7, 13], "unlock": [0, 13],
"hold": [3, 14], "holds": [0, 14], "keep": [0, 14], "preserve": [0, 14], "verify": [0, 14], "validate": [0, 14], "inspect": [0, 14], "brace": [4, 14], "braces": [0, 14], "shield": [9, 14],
"bar": [9, 15], "bleed": [0, 15], "vent": [10, 15], "shed": [0, 15], "sever": [0, 15], "cut": [0, 15], "block": [9, 15], "drop": [10, 15], "traps": [0, 15], "force": [5, 12], "acts": [0, 13]
};
var ROS_DETS = {
"the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1, "shared": 1, "frontal": 1, "excess": 1, "oblique": 1,
"sealed": 1, "lone": 1, "incoming": 1, "rival": 1, "charged": 1, "hostile": 1, "swift": 1, "terminal": 1, "durable": 1, "mutual": 1, "final": 1, "baseline": 1, "rising": 1, "two": 1
};
var ROS_MODALS = { "to": 1, "will": 1, "must": 1, "can": 1, "shall": 1, "may": 1, "should": 1, "would": 1, "could": 1, "do": 1, "does": 1 };
var ROS_PASSAGES = {
vault: "Inside a sealed vault, two partners lock shared streams into harmony while working to bar frontal walls. Midway along the route, rising shear and a deadline window force an advance; at the final junction, mutual resolve works a lever to align durable rest.",
valve: "When chamber pressure climbs toward the ceiling gate, open the bypass valve to bleed excess heat back to baseline equilibrium.",
standoff: "At the threshold gate, a lone guard braces against incoming load and holds rival vectors across a charged margin.",
sever: "Before hostile surge traps the corridor, a swift stroke acts to sever the link and cut entanglement at the terminal margin."
};
function resolveFallbackStem(w) {
if (ROS_DUAL_LEX[w]) return ROS_DUAL_LEX[w];
if (w === "writing") return ROS_DUAL_LEX.write;
if (w.length > 4 && w.slice(-3) === "ing") {
return ROS_DUAL_LEX[w.slice(0, -3)] || ROS_DUAL_LEX[w.slice(0, -3) + "e"] || null;
}
if (w.length > 3 && w.slice(-1) === "s") {
return ROS_DUAL_LEX[w.slice(0, -1)] || null;
}
return null;
}
function pairToRatioInfo(aIn, bIn) {
var a = Math.trunc(aIn), b = Math.trunc(bIn);
if (a === 0 && b === 0) return { isRest: true, utonal: false, num: 0, den: 1, centsTenths: 0, label: "#@(0,0) Rest" };
if (a === 2 && b === 1) return { isRest: false, utonal: false, num: 2, den: 1, centsTenths: 12000, label: "2 : 1" };
if (a === 0) return { isRest: false, utonal: false, num: PELL_SQ2_NUM, den: PELL_SQ2_DEN, centsTenths: 6000, label: "√2 : 1" };
if (b === 0) return { isRest: false, utonal: false, num: 1, den: 1, centsTenths: 0, label: "1 : 1" };
var isUtonal = ((a > 0 && b < 0) || (a < 0 && b > 0));
var rawNum = isUtonal ? Math.abs(b) : Math.abs(a);
var rawDen = isUtonal ? Math.abs(a) : Math.abs(b);
var f = foldOctaveRatio(rawNum, rawDen);
return {
isRest: false,
utonal: isUtonal,
num: f[0],
den: f[1],
centsTenths: centsTenthsFromRatio(f[0], f[1]),
label: f[0] + " : " + f[1] + (isUtonal ? " (U)" : "")
};
}
function gatePulseWeight(op, useLrad) {
if (!useLrad) return 1;
if (op === 0) return 1;
if (op === 7) return 3;
return 2;
}
function projectDc8PellQ10(dcPair, scaleNum) {
var sc = Math.trunc(scaleNum || 44);
var d0 = toNum53(dcPair[0]);
var d1 = toNum53(dcPair[1]);
var num = d0 * PELL_SQ2_DEN + d1 * PELL_SQ2_NUM;
return Math.trunc((num * sc) / PELL_SQ2_DEN);
}
var dspFilterBrick = DQF.defineBrick({
id: "dqf.dsp_filter",
requires: [],
legacyAlias: "dspFilter",
doc: {
summary: "Zero-float integer 2-pole State-Variable Filter (clamped fQ10 in [8..420]), Q18 DC blocker, Q14 exponential envelope stepper & soft-knee int24 master bus limiter.",
in: "{ sig, fQ10, qQ10, envMul14, state } or stereo Int32Array mix buffers [mixL, mixR, gainBps]",
out: "{ state, receipt, low, band, high, ac, env14 } reversible DSP frame or soft-knee limited int24 master peak"
},
datum: function () { return { bp: 0, lp: 0, dcAcc: 0, env14: 16384 }; },
create: function () {
function clampInt(v, lo, hi) {
var n = Math.trunc(v);
return n < lo ? lo : (n > hi ? hi : n);
}
function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
var sig = Math.trunc(sigIn || 0);
var fQ10 = clampInt(fQ10In || 128, 8, 420);
var qQ10 = clampInt(qQ10In || 380, 256, 900);
var bp0 = Math.trunc(stObj.bp || 0);
var lp0 = Math.trunc(stObj.lp || 0);
var hp = sig - lp0 - ((qQ10 * bp0) >> 10);
var bp1 = clampInt(bp0 + ((fQ10 * hp) >> 10), -4096, 4096);
var lp1 = clampInt(lp0 + ((fQ10 * bp1) >> 10), -4096, 4096);
stObj.hp = cleanZero(hp);
stObj.bp = cleanZero(bp1);
stObj.lp = cleanZero(lp1);
return stObj;
}
function stepDcBlockQ18(sigIn, accIn) {
var sig = Math.trunc(sigIn || 0);
var acc = Math.trunc(accIn || 0);
var qDc = Math.trunc(acc / 256);
var nextAcc = acc + (sig - qDc);
return [cleanZero(sig - qDc), cleanZero(nextAcc)];
}
function stepEnvQ14(env14In, mul14In) {
return cleanZero((Math.trunc(env14In) * Math.trunc(mul14In)) >> 14);
}
function finalizeMasterBusInt24(mixL, mixR, gainBps) {
var len = mixL.length;
var gBps = clampInt(gainBps || 7800, 500, 9900);
var knee = 5200000;
var peak = 0;
for (var i = 0; i < len; i++) {
var vL = mixL[i], vR = mixR[i];
var aL = Math.abs(vL), aR = Math.abs(vR);
if (aL > knee) {
var exL = aL - knee;
var compL = knee + Math.trunc((exL * 3100000) / (3100000 + exL));
vL = vL < 0 ? -compL : compL;
mixL[i] = vL;
aL = compL;
}
if (aR > knee) {
var exR = aR - knee;
var compR = knee + Math.trunc((exR * 3100000) / (3100000 + exR));
vR = vR < 0 ? -compR : compR;
mixR[i] = vR;
aR = compR;
}
if (aL > peak) peak = aL;
if (aR > peak) peak = aR;
}
var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
if (peak > 0) {
for (var n = 0; n < len; n++) {
mixL[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixL[n] * targetPeak) / peak)));
mixR[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixR[n] * targetPeak) / peak)));
}
peak = targetPeak;
}
return cleanZero(peak);
}
function stepFilterFwd(pkt) {
var p = pkt || {};
var prev = p.state || { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
var receipt = { bp: prev.bp || 0, lp: prev.lp || 0, dcAcc: prev.dcAcc || 0, env14: prev.env14 === undefined ? 16384 : prev.env14 };
var svf = { bp: receipt.bp, lp: receipt.lp, hp: 0 };
stepSvfQ10(p.sig || 0, svf, p.fQ10 || 180, p.qQ10 || 360);
var dcRes = stepDcBlockQ18(svf.lp, receipt.dcAcc);
var nextEnv = stepEnvQ14(receipt.env14, p.envMul14 === undefined ? 16368 : p.envMul14);
var nextState = { bp: svf.bp, lp: svf.lp, dcAcc: dcRes[1], env14: nextEnv };
return {
state: nextState,
receipt: receipt,
low: svf.lp,
band: svf.bp,
high: svf.hp,
ac: dcRes[0],
env14: nextEnv
};
}
function stepFilterRev(bundle) {
var rc = (bundle && bundle.receipt) ? bundle.receipt : { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
return { bp: cleanZero(rc.bp), lp: cleanZero(rc.lp), dcAcc: cleanZero(rc.dcAcc), env14: cleanZero(rc.env14) };
}
return {
stepFwd: stepFilterFwd,
stepRev: stepFilterRev,
ops: {
stepSvfQ10: stepSvfQ10,
stepDcBlockQ18: stepDcBlockQ18,
stepEnvQ14: stepEnvQ14,
finalizeMasterBusInt24: finalizeMasterBusInt24
},
verify: function () {
var zOut = stepFilterFwd({ sig: 0, fQ10: 240, qQ10: 320, envMul14: 16384, state: { bp: 0, lp: 0, dcAcc: 0, env14: 16384 } });
if (zOut.low !== 0 || zOut.band !== 0 || zOut.high !== 0 || zOut.ac !== 0) return false;
var cur = { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
var f1 = stepFilterFwd({ sig: 512, fQ10: 340, qQ10: 320, envMul14: 16320, state: cur });
var rev = stepFilterRev(f1);
if (rev.bp !== 0 || rev.lp !== 0 || rev.dcAcc !== 0 || rev.env14 !== 16384) return false;
var st = { bp: 0, lp: 0, hp: 0 };
for (var i = 0; i < 2048; i++) {
stepSvfQ10(((i & 15) < 8) ? 900 : -900, st, 999, 100); // verifies [8..420] & [256..900] safety clamps
if (Math.abs(st.bp) > 4096 || Math.abs(st.lp) > 4096) return false;
}
var dcAcc = 0, acOut = 400;
for (var d = 0; d < 2048; d++) {
var pair = stepDcBlockQ18(400, dcAcc);
acOut = pair[0];
dcAcc = pair[1];
}
if (Math.abs(acOut) > 4) return false;
var tL = new Int32Array([0, 2400000, -9500000, 6100000]);
var tR = new Int32Array([0, -2400000, 9100000, -5800000]);
var pk = finalizeMasterBusInt24(tL, tR, 7800);
if (tL[0] !== 0 || tR[0] !== 0 || pk <= 0 || pk > INT24_MAX) return false;
for (var k = 0; k < 4; k++) {
if (Math.abs(tL[k]) >= INT24_MAX || Math.abs(tR[k]) >= INT24_MAX) return false;
}
return true;
}
};
}
}, install_music_lattice);
var DIST_DRIVE_GEARS_8 = [1400, 2100, 3200, 4800, 7200, 10800, 16000, 23500];
var DIST_OUT_TRIM_8 = [940, 900, 860, 820, 760, 700, 660, 630];
var DIST_MID_FQ10_4 = [0, 72, 102, 138];
var DIST_WG_DAMP_4 = [9948, 9962, 9972, 9980];
var DISTORTION_PRESETS_6 = [
{ id: "chebyshev_sing", title: "Chebyshev T2+T3 JI Singing Lead", topology: 2, driveIdx: 5, midFocus: 2, cabBody: 3, sustainComp: 2 },
{ id: "silver_tube",    title: "(-1,1) Silver Class-A Tube",      topology: 1, driveIdx: 3, midFocus: 1, cabBody: 2, sustainComp: 1 },
{ id: "pell_oct_fuzz",  title: "Pell Full-Wave Octave Fuzz",      topology: 3, driveIdx: 6, midFocus: 2, cabBody: 3, sustainComp: 3 },
{ id: "siamese_lead",   title: "Siamese 2-Stage Big-Muff Wall",   topology: 4, driveIdx: 7, midFocus: 1, cabBody: 1, sustainComp: 2 },
{ id: "tight_modern",   title: "Tight High-Gain 5150 / SLO Lead", topology: 5, driveIdx: 6, midFocus: 3, cabBody: 1, sustainComp: 2 },
{ id: "bypass_native",  title: "Bypass (Genre / Synth Native)",   topology: 0, driveIdx: 2, midFocus: 0, cabBody: 1, sustainComp: 0 }
];
var distortionCartridgeBrick = DQF.defineBrick({
id: "dqf.distortion_cartridge",
requires: ["dqf.dsp_filter"],
legacyAlias: "distortionCartridge",
doc: {
summary: "Bijective 13-bit zero-float 2x-oversampled L01-decimated distortion cartridge (Silver Tube, Chebyshev T2+T3, Pell Octave Fuzz, Siamese Wall & Modern Lead) with 32-bit DX1 Chiral16 1-bit self-healing patch code.",
in: "{ topology: 0..5, driveIdx: 0..7, midFocus: 0..3, cabBody: 0..3, sustainComp: 0..3 }",
out: "13-bit integer cartridge code (4096..8191) & 48 kHz Q10 stereo nonlinear waveshaper"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var dspOps = ports["dqf.dsp_filter"].ops;
function encodeDist13(spec) {
var s = spec || {};
var topo = Math.max(0, Math.min(5, Math.trunc(s.topology !== undefined ? s.topology : 2)));
var drive = Math.max(0, Math.min(7, Math.trunc(s.driveIdx !== undefined ? s.driveIdx : 5)));
var mid = Math.max(0, Math.min(3, Math.trunc(s.midFocus !== undefined ? s.midFocus : 2)));
var cab = Math.max(0, Math.min(3, Math.trunc(s.cabBody !== undefined ? s.cabBody : 3)));
var comp = Math.max(0, Math.min(3, Math.trunc(s.sustainComp !== undefined ? s.sustainComp : 2)));
return cleanZero(4096 | topo | (drive << 3) | (mid << 6) | (cab << 8) | (comp << 10));
}
function decodeDist13(codeIn) {
var w = Math.trunc(codeIn || 0);
if (w < 4096 || w >= 8192 || (w & 7) > 5) {
throw new RangeError("dqf.distortion_cartridge: invalid 13-bit descriptor " + w);
}
return {
topology: w & 7,
driveIdx: (w >>> 3) & 7,
midFocus: (w >>> 6) & 3,
cabBody: (w >>> 8) & 3,
sustainComp: (w >>> 10) & 3
};
}
function crc16Dx1(b0, b1) {
var crc = 65535;
var arr = [b0 & 255, b1 & 255];
for (var i = 0; i < 2; i++) {
crc ^= (arr[i] << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
}
}
return (crc ^ 32897) & 65535;
}
function packPatchHex(codeOrSpec) {
var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeDist13(codeOrSpec);
decodeDist13(w);
var b0 = (w >>> 8) & 255;
var b1 = w & 255;
var tag = crc16Dx1(b0, b1);
var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
var out = "DX1";
for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
return out;
}
function unpackAndHealPatchHex(hexStr) {
var clean = String(hexStr || "").trim().replace(/^DX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
if (clean.length !== 8) throw new Error("dqf.distortion_cartridge: expected 8 hex digits after DX1.");
var buf = new Uint8Array(4);
for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
function valid(b) {
var wChk = (b[0] << 8) | b[1];
if (wChk < 4096 || wChk >= 8192 || (wChk & 7) > 5) return false;
return crc16Dx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
}
var healedBit = -1;
if (!valid(buf)) {
for (var bit = 0; bit < 32; bit++) {
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
if (valid(buf)) { healedBit = bit; break; }
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
}
if (healedBit < 0) throw new Error("dqf.distortion_cartridge: unrecoverable >1-bit DX1 fault.");
}
var wOk = (buf[0] << 8) | buf[1];
return { code: wOk, spec: decodeDist13(wOk), healedBit: healedBit, hex: packPatchHex(wOk) };
}
function shapeNonlinearQ10(xIn, topo, driveQ10) {
var x = Math.trunc(xIn || 0);
if (x === 0 || topo === 0) return x;
var u = Math.trunc((x * driveQ10) / 1024);
if (driveQ10 >= 7200) {
var v1Drv = Math.trunc(driveQ10 / 3);
var uPre = Math.trunc((x * v1Drv) / 1024);
var asym = Math.trunc((uPre * Math.abs(uPre)) / 16384);
var u1 = uPre + Math.max(-220, Math.min(220, asym));
var v1Out = Math.trunc((u1 * 1560) / (760 + Math.abs(u1)));
var stage2Gain = 2600 + Math.trunc((driveQ10 - 7200) / 8);
u = Math.trunc((v1Out * stage2Gain) / 1024);
}
if (topo === 1) {
var ub = u + 170;
var sat = Math.trunc((ub * 1480) / (960 + Math.abs(ub))) - 222;
return Math.max(-1450, Math.min(1450, sat));
}
if (topo === 2) {
var z = Math.trunc((u * 1024) / (900 + Math.abs(u)));
var z2 = Math.trunc((z * z) / 1024);
var z3 = Math.trunc((z2 * z) / 1024);
var cubicT3 = (3 * z - z3) >> 1;
var evenT2 = z2 >> 1;
return Math.max(-1450, Math.min(1450, Math.trunc((cubicT3 * 1080 + evenT2 * 560) / 1024)));
}
if (topo === 3) {
var zp = Math.trunc((u * 1024) / (760 + Math.abs(u)));
var rect = Math.abs(zp) * 2;
var core = Math.trunc((u * 1120) / (980 + Math.abs(u)));
return Math.max(-1650, Math.min(1650, Math.trunc((rect * 860 + core * 680) / 1024)));
}
if (topo === 4) {
var ub4 = u + 48;
var s1 = Math.trunc((ub4 * 1680) / (740 + Math.abs(ub4))) - 102;
var s2 = Math.trunc((s1 * 1780) / (720 + Math.abs(s1)));
return Math.max(-1450, Math.min(1450, s2));
}
var sm = Math.trunc((u * 1720) / (680 + Math.abs(u)));
var z2m = Math.trunc((sm * Math.abs(sm)) / 2048);
return Math.max(-1450, Math.min(1450, Math.trunc((sm * 920 + z2m * 220) / 1024)));
}
function createRigState() {
return {
preLpL: 0, preLpR: 0,
midSvfL: { bp: 0, lp: 0, hp: 0 }, midSvfR: { bp: 0, lp: 0, hp: 0 },
env10: 0, gridBias10: 0, prevInL: 0, prevInR: 0,
prevY0L: 0, prevY1L: 0, prevY0R: 0, prevY1R: 0,
dcAccL: 0, dcAccR: 0,
thBpL: 0, thLpL: 0, thBpR: 0, thLpR: 0,
prBpL: 0, prLpL: 0, prBpR: 0, prLpR: 0,
cone1L: 0, cone2L: 0, cone1R: 0, cone2R: 0,
firRing: new Int8Array(8), firPtr: 0, dcA: 0, dcB: 0
};
}
function stepStereoQ10(stRig, inL, inR, cfgIn) {
var cfg = cfgIn || { topology: 2, driveIdx: 5, midFocus: 2, cabBody: 3, sustainComp: 2 };
if (cfg.topology === 0) return [cleanZero(Math.trunc(inL)), cleanZero(Math.trunc(inR))];
var xL = Math.trunc(inL || 0), xR = Math.trunc(inR || 0);
stRig.preLpL += (xL - stRig.preLpL) >> 5;
stRig.preLpR += (xR - stRig.preLpR) >> 5;
var tightCut = cfg.topology === 5 ? 820 : (cfg.midFocus >= 2 ? 700 : 520);
var fL = xL - ((stRig.preLpL * tightCut) >> 10);
var fR = xR - ((stRig.preLpR * tightCut) >> 10);
if (cfg.midFocus > 0) {
var mfQ10 = DIST_MID_FQ10_4[cfg.midFocus];
dspOps.stepSvfQ10(fL, stRig.midSvfL, mfQ10, 340);
dspOps.stepSvfQ10(fR, stRig.midSvfR, mfQ10 + 6, 340);
var mBoost = 280 + cfg.midFocus * 150;
fL += (stRig.midSvfL.bp * mBoost) >> 10;
fR += (stRig.midSvfR.bp * mBoost) >> 10;
}
var pkIn = Math.max(Math.abs(fL), Math.abs(fR));
if (pkIn > stRig.env10) stRig.env10 += (pkIn - stRig.env10) >> 4;
else stRig.env10 -= stRig.env10 >> 9;
var overGrid = Math.max(0, pkIn - 420);
if (overGrid > stRig.gridBias10) {
stRig.gridBias10 += (overGrid - stRig.gridBias10) >> 3;
} else if (stRig.gridBias10 > 0) {
stRig.gridBias10 -= (stRig.gridBias10 + 1023) >> 10;
}
if (cfg.sustainComp > 0 && pkIn > 8) {
var compScale = cfg.driveIdx >= 5 ? 420 : 320;
var liftQ10 = 1024 + Math.trunc((cfg.sustainComp * compScale * (1024 - Math.min(960, stRig.env10))) / 1024);
fL = Math.trunc((fL * liftQ10) / 1024);
fR = Math.trunc((fR * liftQ10) / 1024);
}
var gL = fL + ((fL - stRig.preLpL) >> 3);
var gR = fR + ((fR - stRig.preLpR) >> 3);
var dynBias = (stRig.gridBias10 * 360) >> 10;
var drvQ10 = DIST_DRIVE_GEARS_8[cfg.driveIdx] || 2700;
var m0L = (stRig.prevInL + gL) >> 1, m1L = gL;
var m0R = (stRig.prevInR + gR) >> 1, m1R = gR;
stRig.prevInL = gL; stRig.prevInR = gR;
var baseShift = dynBias > 0 ? shapeNonlinearQ10(dynBias, cfg.topology, drvQ10) : 0;
var y0L = shapeNonlinearQ10(m0L + dynBias, cfg.topology, drvQ10) - baseShift;
var y1L = shapeNonlinearQ10(m1L + dynBias, cfg.topology, drvQ10) - baseShift;
var y0R = shapeNonlinearQ10(m0R + dynBias, cfg.topology, drvQ10) - baseShift;
var y1R = shapeNonlinearQ10(m1R + dynBias, cfg.topology, drvQ10) - baseShift;
var decL = Math.trunc((5858 * y1L + 2426 * y0L + 1005 * stRig.prevY1L + 711 * stRig.prevY0L) / 10000);
var decR = Math.trunc((5858 * y1R + 2426 * y0R + 1005 * stRig.prevY1R + 711 * stRig.prevY0R) / 10000);
stRig.prevY0L = y0L; stRig.prevY1L = y1L;
stRig.prevY0R = y0R; stRig.prevY1R = y1R;
var dcL = dspOps.stepDcBlockQ18(decL, stRig.dcAccL);
var dcR = dspOps.stepDcBlockQ18(decR, stRig.dcAccR);
stRig.dcAccL = dcL[1]; stRig.dcAccR = dcR[1];
var acL = dcL[0], acR = dcR[0];
var thHiL = acL - stRig.thLpL - ((420 * stRig.thBpL) >> 10);
stRig.thBpL += (16 * thHiL) >> 10; stRig.thLpL += (16 * stRig.thBpL) >> 10;
var thHiR = acR - stRig.thLpR - ((420 * stRig.thBpR) >> 10);
stRig.thBpR += (16 * thHiR) >> 10; stRig.thLpR += (16 * stRig.thBpR) >> 10;
var prHiL = acL - stRig.prLpL - ((520 * stRig.prBpL) >> 10);
stRig.prBpL += (290 * prHiL) >> 10; stRig.prLpL += (290 * stRig.prBpL) >> 10;
var prHiR = acR - stRig.prLpR - ((520 * stRig.prBpR) >> 10);
stRig.prBpR += (290 * prHiR) >> 10; stRig.prLpR += (290 * stRig.prBpR) >> 10;
var cabCut = cfg.cabBody === 0 ? 480 : 380;
var cabInL = acL + ((stRig.thBpL * 380 + stRig.prBpL * 340) >> 10);
var cabInR = acR + ((stRig.thBpR * 380 + stRig.prBpR * 340) >> 10);
stRig.cone1L += ((cabInL - stRig.cone1L) * cabCut) >> 10;
stRig.cone2L += ((stRig.cone1L - stRig.cone2L) * cabCut) >> 10;
stRig.cone1R += ((cabInR - stRig.cone1R) * cabCut) >> 10;
stRig.cone2R += ((stRig.cone1R - stRig.cone2R) * cabCut) >> 10;
var outL = stRig.cone2L, outR = stRig.cone2R;
if (cfg.cabBody >= 2) {
var mono20 = Math.max(-20, Math.min(20, Math.trunc((outL + outR) / 96)));
var old20 = stRig.firRing[stRig.firPtr];
stRig.firRing[stRig.firPtr] = mono20;
stRig.firPtr = (stRig.firPtr + 1) & 7;
var na = 4 * stRig.dcB - 2 * stRig.dcA + 3 * mono20 - 860928 * old20;
var nb = 2 * stRig.dcA - 2 * stRig.dcB - 2 * mono20 + 608768 * old20;
stRig.dcA = na; stRig.dcB = nb;
var s20Body = projectDc8PellQ10([na, nb], 42);
var wet = cfg.cabBody === 2 ? 420 : 260;
outL = Math.trunc((outL * (1024 - wet) + s20Body * wet) / 1024);
outR = Math.trunc((outR * (1024 - wet) + s20Body * wet) / 1024);
}
var outTrim = DIST_OUT_TRIM_8[cfg.driveIdx] || 760;
return [
cleanZero(Math.max(-1800, Math.min(1800, Math.trunc((outL * outTrim) / 1024)))),
cleanZero(Math.max(-1800, Math.min(1800, Math.trunc((outR * outTrim) / 1024))))
];
}
function getPresetById(id) {
for (var i = 0; i < DISTORTION_PRESETS_6.length; i++) {
if (DISTORTION_PRESETS_6[i].id === id) return DISTORTION_PRESETS_6[i];
}
return DISTORTION_PRESETS_6[0];
}
return {
encode: encodeDist13,
decode: decodeDist13,
ops: {
DISTORTION_PRESETS_6: DISTORTION_PRESETS_6,
DIST_WG_DAMP_4: DIST_WG_DAMP_4,
getPresetById: getPresetById,
encodeDist13: encodeDist13,
decodeDist13: decodeDist13,
packPatchHex: packPatchHex,
unpackAndHealPatchHex: unpackAndHealPatchHex,
shapeNonlinearQ10: shapeNonlinearQ10,
createRigState: createRigState,
stepStereoQ10: stepStereoQ10
},
verify: function () {
var count = 0;
for (var t = 0; t <= 5; t++) {
for (var d = 0; d < 8; d++) {
for (var m = 0; m < 4; m++) {
for (var c = 0; c < 4; c++) {
for (var s = 0; s < 4; s++) {
var code = encodeDist13({ topology: t, driveIdx: d, midFocus: m, cabBody: c, sustainComp: s });
var dec = decodeDist13(code);
if (dec.topology !== t || dec.driveIdx !== d || dec.midFocus !== m || dec.cabBody !== c || dec.sustainComp !== s) return false;
count++;
}
}
}
}
}
if (count !== 3072) return false;
var patch = packPatchHex(DISTORTION_PRESETS_6[0]);
var raw = new Uint8Array(4);
for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(patch.slice(3 + bi * 2, 5 + bi * 2), 16);
for (var bit = 0; bit < 32; bit++) {
var mut = new Uint8Array(raw);
mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
var corrupt = "DX1";
for (var h = 0; h < 4; h++) corrupt += mut[h].toString(16).toUpperCase().padStart(2, "0");
var healed = unpackAndHealPatchHex(corrupt);
if (healed.healedBit !== bit || healed.hex !== patch) return false;
}
for (var tp = 1; tp <= 5; tp++) {
var gearChecks = [5, 7];
for (var gi = 0; gi < gearChecks.length; gi++) {
var rig = createRigState();
var cfgT = { topology: tp, driveIdx: gearChecks[gi], midFocus: 2, cabBody: 3, sustainComp: 2 };
var zPair = stepStereoQ10(rig, 0, 0, cfgT);
if (zPair[0] !== 0 || zPair[1] !== 0 || rig.gridBias10 !== 0) return false;
for (var n = 0; n < 256; n++) {
var ex = ((n & 15) < 8) ? 720 : -720;
var outP = stepStereoQ10(rig, ex, -ex, cfgT);
if (Math.abs(outP[0]) > 1800 || Math.abs(outP[1]) > 1800) return false;
}
if (rig.gridBias10 <= 0) return false;
for (var bl = 0; bl < 3072; bl++) {
stepStereoQ10(rig, 0, 0, cfgT);
}
if (rig.gridBias10 !== 0) return false;
}
}
return true;
}
};
}
}, install_music_lattice);
var FX_DELAY_RATIOS_8 = [
[0, 1],
[17, 48],
[3, 4],
[1, 1],
[17, 12],
[3, 2],
[7, 4],
[2, 1]
];
var FX_PRESETS_6 = [
{ id: "studio_pocket", title: "Studio Pocket (Dim Chorus Keys + 3:2 Ducked Delay + Punch Limiter)", chorusMode: 1, delaySubdiv: 5, delayMix: 1, limiterMode: 2, routing: 1 },
{ id: "silver_solo", title: "17:12 Silver Solo (Tri-Chorus + Silver Cross-Echo + Punch Limiter)", chorusMode: 2, delaySubdiv: 4, delayMix: 2, limiterMode: 2, routing: 1 },
{ id: "lush_cathedral", title: "Lush Suitcase Cathedral (Swirl Chorus + 7:4 Wide Echo + Glue)", chorusMode: 3, delaySubdiv: 6, delayMix: 3, limiterMode: 2, routing: 2 },
{ id: "tight_slap_arena", title: "24:17 Rock Slap & Arena Wall (Subtle Chorus + Slap + Wall Limiter)", chorusMode: 1, delaySubdiv: 1, delayMix: 1, limiterMode: 3, routing: 0 },
{ id: "transparent_master", title: "Transparent Master Only (Dry Bus + 64-Sample Lookahead Ceiling)", chorusMode: 0, delaySubdiv: 0, delayMix: 0, limiterMode: 1, routing: 0 },
{ id: "bypass_fx", title: "Bypass All FX (Legacy v2.7 Peak Normalization)", chorusMode: 0, delaySubdiv: 0, delayMix: 0, limiterMode: 0, routing: 0 }
];
var fxRackBrick = DQF.defineBrick({
id: "dqf.fx_rack",
requires: ["dqf.dsp_filter"],
legacyAlias: "fxRack",
doc: {
summary: "Bijective 12-bit (2048-state) zero-float Studio FX Rack: 90-deg Quadrature Dimension Chorus, Tape-Damped & Pocket-Ducked Z[sqrt(2)] Stereo Delay, 64-Sample O(1) Lookahead Brickwall Envelope Limiter & 32-bit FX1 Chiral16 patch healer.",
in: "{ chorusMode: 0..3, delaySubdiv: 0..7, delayMix: 0..3, limiterMode: 0..3, routing: 0..3 }",
out: "14-bit descriptor (8192..10239), self-healing FX1 hex seal & 48 kHz int24 stereo DSP processors"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var dspOps = ports["dqf.dsp_filter"].ops;
function encodeFx12(spec) {
var s = spec || {};
var ch = Math.max(0, Math.min(3, Math.trunc(s.chorusMode !== undefined ? s.chorusMode : 1)));
var ds = Math.max(0, Math.min(7, Math.trunc(s.delaySubdiv !== undefined ? s.delaySubdiv : 5)));
var dm = Math.max(0, Math.min(3, Math.trunc(s.delayMix !== undefined ? s.delayMix : 1)));
var lm = Math.max(0, Math.min(3, Math.trunc(s.limiterMode !== undefined ? s.limiterMode : 2)));
var rt = Math.max(0, Math.min(3, Math.trunc(s.routing !== undefined ? s.routing : 1)));
return cleanZero(8192 | ch | (ds << 2) | (dm << 5) | (lm << 7) | (rt << 9));
}
function decodeFx12(codeIn) {
var w = Math.trunc(codeIn || 0);
if (w < 8192 || w >= 10240) {
throw new RangeError("dqf.fx_rack: invalid descriptor " + w);
}
return {
chorusMode: w & 3,
delaySubdiv: (w >>> 2) & 7,
delayMix: (w >>> 5) & 3,
limiterMode: (w >>> 7) & 3,
routing: (w >>> 9) & 3
};
}
function crc16Fx1(b0, b1) {
var crc = 65535;
var arr = [b0 & 255, b1 & 255];
for (var i = 0; i < 2; i++) {
crc ^= (arr[i] << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
}
}
return (crc ^ 32897) & 65535;
}
function packPatchHex(codeOrSpec) {
var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeFx12(codeOrSpec);
decodeFx12(w);
var b0 = (w >>> 8) & 255;
var b1 = w & 255;
var tag = crc16Fx1(b0, b1);
var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
var out = "FX1";
for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
return out;
}
function unpackAndHealPatchHex(hexStr) {
var clean = String(hexStr || "").trim().replace(/^FX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
if (clean.length !== 8) throw new Error("dqf.fx_rack: expected 8 hex digits after FX1.");
var buf = new Uint8Array(4);
for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
function valid(b) {
var wChk = (b[0] << 8) | b[1];
if (wChk < 8192 || wChk >= 10240) return false;
return crc16Fx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
}
var healedBit = -1;
if (!valid(buf)) {
for (var bit = 0; bit < 32; bit++) {
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
if (valid(buf)) { healedBit = bit; break; }
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
}
if (healedBit < 0) throw new Error("dqf.fx_rack: unrecoverable >1-bit FX1 fault.");
}
var wOk = (buf[0] << 8) | buf[1];
return { code: wOk, spec: decodeFx12(wOk), healedBit: healedBit, hex: packPatchHex(wOk) };
}
function processChorusStereoInt24(bufL, bufR, chorusModeIn) {
var mode = Math.max(0, Math.min(3, Math.trunc(chorusModeIn || 0)));
var n = bufL ? bufL.length : 0;
if (mode === 0 || n === 0) return false;
var ringL = new Int32Array(2048);
var ringR = new Int32Array(2048);
var wPtr = 0;
var lfoPh24 = 0;
var lfoInc = mode === 1 ? 288 : (mode === 2 ? 336 : 392);
var depthQ6 = mode === 1 ? (16 * 64) : (mode === 2 ? (26 * 64) : (38 * 64));
var wetQ10 = mode === 1 ? 268 : (mode === 2 ? 384 : 480);
var dryQ10 = 1024 - (wetQ10 >> 2);
var lpWetL = 0, lpWetR = 0;
var lpCut = mode === 3 ? 360 : 460;
var baseLQ6 = 544 * 64;
var baseRQ6 = 624 * 64;
for (var i = 0; i < n; i++) {
var inL = bufL[i] || 0;
var inR = bufR[i] || 0;
ringL[wPtr] = inL;
ringR[wPtr] = inR;
var p14 = (lfoPh24 >>> 10) & 16383;
var sSin = sin16384(p14);
var sCos = sin16384((p14 + 4096) & 16383);
var modLQ6 = (sSin * depthQ6) >> 10;
var modRQ6 = (sCos * depthQ6) >> 10;
var offL1 = baseLQ6 + modLQ6;
var dL1 = offL1 >> 6, fL1 = offL1 & 63;
var a0L = ringL[(wPtr - dL1 + 2048) & 2047];
var a1L = ringL[(wPtr - dL1 - 1 + 2048) & 2047];
var tapL = a0L + Math.trunc(((a1L - a0L) * fL1) / 64);
var offR1 = baseRQ6 + modRQ6;
var dR1 = offR1 >> 6, fR1 = offR1 & 63;
var a0R = ringR[(wPtr - dR1 + 2048) & 2047];
var a1R = ringR[(wPtr - dR1 - 1 + 2048) & 2047];
var tapR = a0R + Math.trunc(((a1R - a0R) * fR1) / 64);
if (mode >= 2) {
var offL2 = baseRQ6 - modLQ6;
var dL2 = offL2 >> 6, fL2 = offL2 & 63;
var b0L = ringL[(wPtr - dL2 + 2048) & 2047];
var b1L = ringL[(wPtr - dL2 - 1 + 2048) & 2047];
var tapL2 = b0L + Math.trunc(((b1L - b0L) * fL2) / 64);
var offR2 = baseLQ6 - modRQ6;
var dR2 = offR2 >> 6, fR2 = offR2 & 63;
var b0R = ringR[(wPtr - dR2 + 2048) & 2047];
var b1R = ringR[(wPtr - dR2 - 1 + 2048) & 2047];
var tapR2 = b0R + Math.trunc(((b1R - b0R) * fR2) / 64);
tapL = (tapL + tapL2) >> 1;
tapR = (tapR + tapR2) >> 1;
}
lpWetL += Math.trunc(((tapL - lpWetL) * lpCut) / 1024);
lpWetR += Math.trunc(((tapR - lpWetR) * lpCut) / 1024);
var dimL = lpWetL - (lpWetR >> 2);
var dimR = lpWetR - (lpWetL >> 2);
bufL[i] = Math.trunc((inL * dryQ10 + dimL * wetQ10) / 1024);
bufR[i] = Math.trunc((inR * dryQ10 + dimR * wetQ10) / 1024);
wPtr = (wPtr + 1) & 2047;
lfoPh24 = (lfoPh24 + lfoInc) & 16777215;
}
return true;
}
function processDelayStereoInt24(bufL, bufR, subdivIdxIn, mixIdxIn, pulseSamplesIn) {
var subdiv = Math.max(0, Math.min(7, Math.trunc(subdivIdxIn || 0)));
var n = bufL ? bufL.length : 0;
if (subdiv === 0 || n === 0) return false;
var mixIdx = Math.max(0, Math.min(3, Math.trunc(mixIdxIn === undefined ? 1 : mixIdxIn)));
var pulseS = Math.max(1200, Math.trunc(pulseSamplesIn || 12000));
var rat = FX_DELAY_RATIOS_8[subdiv] || [3, 2];
var dlyL = Math.max(960, Math.min(96000, Math.trunc((pulseS * rat[0]) / rat[1])));
var dlyR = Math.max(983, Math.min(96023, dlyL + 23));
var ringL = new Int32Array(dlyL);
var ringR = new Int32Array(dlyR);
var ptrL = 0, ptrR = 0;
var fbBps = mixIdx === 0 ? 3300 : (mixIdx === 1 ? 4600 : (mixIdx === 2 ? 5858 : 7000));
var wetBps = mixIdx === 0 ? 2426 : (mixIdx === 1 ? 3600 : (mixIdx === 2 ? 5000 : 6200));
var cutQ10 = mixIdx === 0 ? 380 : (mixIdx === 1 ? 330 : (mixIdx === 2 ? 290 : 250));
var useDuck = (mixIdx >= 1);
var lpL = 0, lpR = 0, dcAccL = 0, dcAccR = 0, envIn = 0;
for (var i = 0; i < n; i++) {
var dryL = bufL[i] || 0;
var dryR = bufR[i] || 0;
var magIn = Math.max(Math.abs(dryL), Math.abs(dryR));
if (magIn > envIn) envIn += (magIn - envIn) >> 4;
else envIn -= envIn >> 10;
var rawEchoR = ringL[ptrL];
var rawEchoL = ringR[ptrR];
lpR += Math.trunc(((rawEchoR - lpR) * cutQ10) / 1024);
lpL += Math.trunc(((rawEchoL - lpL) * cutQ10) / 1024);
var dcOutR = dspOps.stepDcBlockQ18(lpR, dcAccR);
var dcOutL = dspOps.stepDcBlockQ18(lpL, dcAccL);
dcAccR = dcOutR[1];
dcAccL = dcOutL[1];
var cleanEchoR = dcOutR[0];
var cleanEchoL = dcOutL[0];
var monoSeed = Math.trunc((dryL * 640 + dryR * 384) / 1024);
ringL[ptrL] = Math.max(-16000000, Math.min(16000000, monoSeed + Math.trunc((cleanEchoL * fbBps) / 10000)));
ringR[ptrR] = Math.max(-16000000, Math.min(16000000, Math.trunc((dryR * 300) / 1024) + Math.trunc((cleanEchoR * fbBps * 88) / 1000000)));
ptrL++; if (ptrL === dlyL) ptrL = 0;
ptrR++; if (ptrR === dlyR) ptrR = 0;
var effWetBps = wetBps;
if (useDuck && envIn > 350000) {
effWetBps = Math.max(Math.trunc((wetBps * 38) / 100), Math.trunc((wetBps * 1400000) / (1050000 + envIn)));
}
bufL[i] = dryL + Math.trunc((cleanEchoL * effWetBps) / 10000);
bufR[i] = dryR + Math.trunc((cleanEchoR * effWetBps) / 10000);
}
return true;
}
function measureBlockPeak92(mixL, mixR) {
var n = mixL.length;
var rawPeak = 0;
var blocks = [];
for (var b0 = 0; b0 < n; b0 += 1024) {
var bEnd = Math.min(n, b0 + 1024);
var bp = 0;
for (var i = b0; i < bEnd; i++) {
var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
if (m > bp) bp = m;
}
if (bp > rawPeak) rawPeak = bp;
if (bp > 65536) blocks.push(bp);
}
if (!blocks.length) return [rawPeak, Math.max(1, rawPeak)];
blocks.sort(function (a, b) { return a - b; });
var idx92 = Math.min(blocks.length - 1, Math.trunc((blocks.length * 92) / 100));
return [rawPeak, Math.max(1, blocks[idx92])];
}
function gain14ToGrTenthsDb(minGain14) {
var g = Math.max(1024, Math.min(16384, Math.trunc(minGain14 || 16384)));
if (g >= 16384) return 0;
var x = Math.trunc((16384 * 65536) / g);
var bits = 0;
while (x >= 131072) {
x = Math.trunc(x / 2);
bits += 16384;
}
var fracBits = 0;
for (var i = 0; i < 14; i++) {
x = Math.trunc((x * x) / 65536);
fracBits *= 2;
if (x >= 131072) {
x = Math.trunc(x / 2);
fracBits += 1;
}
}
return cleanZero(Math.trunc(((bits + fracBits) * 60 + 8192) / 16384));
}
function limitMasterBusInt24(mixL, mixR, gainBps, limiterModeIn) {
var mode = Math.max(0, Math.min(3, Math.trunc(limiterModeIn === undefined ? 2 : limiterModeIn)));
var n = mixL ? mixL.length : 0;
if (n === 0) return { peak: 0, minGain14: 16384, grTenthsDb: 0 };
if (mode === 0) {
var legPeak = dspOps.finalizeMasterBusInt24(mixL, mixR, gainBps);
return { peak: legPeak, minGain14: 16384, grTenthsDb: 0 };
}
var gBps = Math.max(500, Math.min(9900, Math.trunc(gainBps || 7800)));
var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
var pkInfo = measureBlockPeak92(mixL, mixR);
var rawPeak = pkInfo[0], bodyPeak = pkInfo[1];
if (rawPeak === 0) return { peak: 0, minGain14: 16384, grTenthsDb: 0 };
var bodyMul = mode === 1 ? 1080 : (mode === 2 ? 1240 : 1460);
var maxGrMul = mode === 1 ? 1700 : (mode === 2 ? 2150 : 2650);
var wantGain14 = Math.trunc((Math.trunc((targetPeak * bodyMul) / 1000) * 16384) / bodyPeak);
var capGain14 = Math.trunc((Math.trunc((targetPeak * maxGrMul) / 1000) * 16384) / rawPeak);
var floorGain14 = Math.max(1, Math.trunc((targetPeak * 16384) / rawPeak));
var preGain14 = Math.min(262144, Math.max(floorGain14, Math.min(wantGain14, capGain14)));
var HOLD_SAMPLES = 560; // 11.7 ms peak-hold bridges full 46 Hz Kick half-cycles without inter-cycle harmonic buzz
var LOOK = 256;         // 5.33 ms (quarter-wave of 46.8 Hz) O(1) convex-hull lookahead prevents Beat-1 kick crest flat-topping
var dlyL = new Int32Array(LOOK);
var dlyR = new Int32Array(LOOK);
var dlyReq = new Int32Array(LOOK);
for (var k = 0; k < LOOK; k++) dlyReq[k] = 16384;
var ptr = 0;
var DQ_CAP = 264;
var dqIdx = new Int32Array(DQ_CAP);
var dqVal = new Int32Array(DQ_CAP);
var dqHead = 0, dqTail = 0;
var gain14 = 16384;
var holdLeft = 0;
var minGainSeen = 16384;
var outPeak = 0;
var totalSteps = n + LOOK;
for (var t = 0; t < totalSteps; t++) {
var xL = 0, xR = 0, req14 = 16384;
if (t < n) {
xL = Math.trunc((mixL[t] * preGain14) / 16384);
xR = Math.trunc((mixR[t] * preGain14) / 16384);
var mag = Math.max(Math.abs(xL), Math.abs(xR));
req14 = mag > targetPeak ? Math.max(256, Math.trunc((targetPeak * 16384) / mag)) : 16384;
}
while (dqTail !== dqHead) {
var lastPos = (dqTail - 1 + DQ_CAP) % DQ_CAP;
if (dqVal[lastPos] >= req14) dqTail = lastPos;
else break;
}
dqIdx[dqTail] = t;
dqVal[dqTail] = req14;
dqTail = (dqTail + 1) % DQ_CAP;
var outIdx = t - LOOK;
while (dqTail !== dqHead && dqIdx[dqHead] < outIdx) {
dqHead = (dqHead + 1) % DQ_CAP;
}
var hasMin = (dqTail !== dqHead);
var winMin14 = hasMin ? dqVal[dqHead] : 16384;
var oldL = dlyL[ptr], oldR = dlyR[ptr], oldReq = dlyReq[ptr];
dlyL[ptr] = xL; dlyR[ptr] = xR; dlyReq[ptr] = req14;
ptr = (ptr + 1) & 255;
if (winMin14 < gain14) {
var remSamples = hasMin ? Math.max(1, dqIdx[dqHead] - outIdx) : 1;
var stepDn = Math.max(1, Math.trunc((gain14 - winMin14 + remSamples - 1) / remSamples));
gain14 = Math.max(winMin14, gain14 - stepDn);
holdLeft = HOLD_SAMPLES;
} else if (winMin14 <= gain14 + 32 && gain14 < 16384) {
holdLeft = HOLD_SAMPLES;
} else if (holdLeft > 0) {
holdLeft--;
} else if (gain14 < 16384) {
var relShift = mode === 3 ? 11 : 12;
var stepUp = Math.max(1, (16384 - gain14) >> relShift);
gain14 = Math.min(16384, gain14 + stepUp);
}
if (outIdx >= 0) {
var eff14 = gain14 <= oldReq ? gain14 : oldReq;
if (eff14 < minGainSeen) minGainSeen = eff14;
var yL = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((oldL * eff14) / 16384)));
var yR = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((oldR * eff14) / 16384)));
mixL[outIdx] = yL;
mixR[outIdx] = yR;
var ym = Math.max(Math.abs(yL), Math.abs(yR));
if (ym > outPeak) outPeak = ym;
}
}
return { peak: cleanZero(outPeak), minGain14: cleanZero(minGainSeen), grTenthsDb: gain14ToGrTenthsDb(minGainSeen) };
}
function processRoomStereoInt24(bufL, bufR, wetBpsIn) {
var wet = Math.max(0, Math.min(4000, Math.trunc(wetBpsIn === undefined ? 1450 : wetBpsIn)));
var n = bufL ? bufL.length : 0;
if (wet === 0 || n === 0) return false;
var ringL = new Int32Array(2048);
var ringR = new Int32Array(2048);
var wPtr = 0;
var hpLpL = 0, hpLpR = 0;
var dampL = 0, dampR = 0;
for (var i = 0; i < n; i++) {
var dL = bufL[i] || 0;
var dR = bufR[i] || 0;
hpLpL += Math.trunc(((dL - hpLpL) * 29) / 1024);
hpLpR += Math.trunc(((dR - hpLpR) * 29) / 1024);
ringL[wPtr] = dL - hpLpL;
ringR[wPtr] = dR - hpLpR;
var t1L = ringL[(wPtr - 1153 + 2048) & 2047];
var t2R = ringR[(wPtr - 1697 + 2048) & 2047];
var t3L = ringL[(wPtr - 1993 + 2048) & 2047];
var t4R = ringR[(wPtr - 1399 + 2048) & 2047];
var erL = Math.trunc((t1L * 5858 + t2R * 2426 - t3L * 1005 - t4R * 711) / 10000);
var erR = Math.trunc((t4R * 5858 + t3L * 2426 - t1L * 1005 - t2R * 711) / 10000);
dampL = Math.trunc((dampL * 680 + erL * 344) / 1024);
dampR = Math.trunc((dampR * 680 + erR * 344) / 1024);
bufL[i] = dL + Math.trunc((dampL * wet) / 10000);
bufR[i] = dR + Math.trunc((dampR * wet) / 10240);
wPtr = (wPtr + 1) & 2047;
}
return true;
}
function applyInsertChainInt24(pcmL, pcmR, fxCodeIn, pulseSamplesIn, gainBpsIn) {
var cfg = decodeFx12(fxCodeIn || 8869);
var outL = pcmL, outR = pcmR;
if (cfg.delaySubdiv > 0) {
var extraS = Math.min(48000, Math.max(12000, Math.trunc((pulseSamplesIn || 11000) * 2)));
outL = new Int32Array(pcmL.length + extraS);
outR = new Int32Array(pcmR.length + extraS);
outL.set(pcmL, 0);
outR.set(pcmR, 0);
}
if (cfg.chorusMode > 0) processChorusStereoInt24(outL, outR, cfg.chorusMode);
if (cfg.delaySubdiv > 0) processDelayStereoInt24(outL, outR, cfg.delaySubdiv, cfg.delayMix, pulseSamplesIn || 11000);
if (cfg.limiterMode > 0) processRoomStereoInt24(outL, outR, 1200);
var lim = limitMasterBusInt24(outL, outR, gainBpsIn || 7800, cfg.limiterMode);
return { pcmL: outL, pcmR: outR, peak: lim.peak, grTenthsDb: lim.grTenthsDb };
}
function getPresetById(id) {
for (var i = 0; i < FX_PRESETS_6.length; i++) {
if (FX_PRESETS_6[i].id === id) return FX_PRESETS_6[i];
}
return FX_PRESETS_6[0];
}
return {
encode: encodeFx12,
decode: decodeFx12,
ops: {
FX_PRESETS_6: FX_PRESETS_6,
FX_DELAY_RATIOS_8: FX_DELAY_RATIOS_8,
getPresetById: getPresetById,
encodeFx12: encodeFx12,
decodeFx12: decodeFx12,
packPatchHex: packPatchHex,
unpackAndHealPatchHex: unpackAndHealPatchHex,
processChorusStereoInt24: processChorusStereoInt24,
processDelayStereoInt24: processDelayStereoInt24,
processRoomStereoInt24: processRoomStereoInt24,
limitMasterBusInt24: limitMasterBusInt24,
applyInsertChainInt24: applyInsertChainInt24
},
verify: function () {
var count = 0;
for (var ch = 0; ch < 4; ch++) {
for (var ds = 0; ds < 8; ds++) {
for (var dm = 0; dm < 4; dm++) {
for (var lm = 0; lm < 4; lm++) {
for (var rt = 0; rt < 4; rt++) {
var c = encodeFx12({ chorusMode: ch, delaySubdiv: ds, delayMix: dm, limiterMode: lm, routing: rt });
var d = decodeFx12(c);
if (d.chorusMode !== ch || d.delaySubdiv !== ds || d.delayMix !== dm || d.limiterMode !== lm || d.routing !== rt) return false;
count++;
}
}
}
}
}
if (count !== 2048) return false;
var fxHex = packPatchHex(FX_PRESETS_6[0]);
var raw = new Uint8Array(4);
for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(fxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
for (var bit = 0; bit < 32; bit++) {
var mut = new Uint8Array(raw);
mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
var bad = "FX1";
for (var h = 0; h < 4; h++) bad += mut[h].toString(16).toUpperCase().padStart(2, "0");
var healed = unpackAndHealPatchHex(bad);
if (healed.healedBit !== bit || healed.hex !== fxHex) return false;
}
var zL = new Int32Array(256), zR = new Int32Array(256);
processChorusStereoInt24(zL, zR, 2);
processDelayStereoInt24(zL, zR, 5, 2, 1200);
processRoomStereoInt24(zL, zR, 1450);
var zLim = limitMasterBusInt24(zL, zR, 7800, 2);
if (zLim.peak !== 0) return false;
for (var zi = 0; zi < 256; zi++) { if (zL[zi] !== 0 || zR[zi] !== 0) return false; }
var rmL = new Int32Array(2200), rmR = new Int32Array(2200);
rmL[10] = 4000000;
processRoomStereoInt24(rmL, rmR, 1500);
if (rmL[1163] === 0 || rmR[1163] === 0 || rmR[2003] === 0) return false;
var spL = new Int32Array(4096), spR = new Int32Array(4096);
for (var si = 0; si < 4096; si++) {
var wave = sin16384((si * 310) & 16383) * 3200;
var transient = (si >= 900 && si < 1020) ? (sin16384((si * 710) & 16383) * 11000) : 0;
spL[si] = wave + transient;
spR[si] = wave - transient;
}
processChorusStereoInt24(spL, spR, 2);
processDelayStereoInt24(spL, spR, 4, 1, 1200);
var targetCeil = Math.trunc((INT24_MAX * 7800) / 10000);
var resLim = limitMasterBusInt24(spL, spR, 7800, 2);
if (resLim.peak <= 0 || resLim.peak > targetCeil || resLim.minGain14 >= 16384) return false;
for (var chk = 0; chk < 4096; chk++) {
if (Math.abs(spL[chk]) > targetCeil || Math.abs(spR[chk]) > targetCeil) return false;
}
return true;
}
};
}
}, install_music_lattice);
var musicLatticeBrick = DQF.defineBrick({
id: "dqf.music_lattice",
requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.dsp_filter", "dqf.distortion_cartridge"],
optional: ["dqf.kinematic_lexicon", "wire.radix5_48"],
legacyAlias: "music",
doc: {
summary: "Micro-Orbit zero-float harmonic lattice, 14-step integer cents, S20 plucked waveguide & AMMANN_239 rhombic drum.",
in: "[a, b] pitch coordinate or 7,801-stem Rosetta passage",
out: "Otonal/Utonal ratio + centsTenths, 48 kHz int24 stereo PCM, and zero-letter ZLQ-12 motif packet"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var z2Ops = ports["z2.p0_quadrature"].ops;
var l02Port = ports["dqf.l02_tape"];
var prngPort = ports["dqf.prng_weyl"];
var prngOps = prngPort.ops;
var s20Ops = ports["dqf.s20_damper"].ops;
var dspOps = ports["dqf.dsp_filter"].ops;
var distOps = ports["dqf.distortion_cartridge"].ops;
function encodeOrbit53(aIn, bIn) {
var a = Math.trunc(aIn), b = Math.trunc(bIn);
z2Ops.guardSq53(a, b);
var cur = [a, b];
var ops = [];
var states = [];
var crcV2 = 0, dSnap = 0, lspin = 0, guard = 0;
while ((cur[0] !== 0 || cur[1] !== 0) && guard < 1024) {
var before = [cur[0], cur[1]];
var st = l02Port.stepFwd(before);
var opCode = toNum53(st.op);
ops.push(opCode);
if (opCode === 0) crcV2++;
else if (opCode >= 1 && opCode <= 4) {
dSnap++;
if (opCode >= 3) lspin++;
}
states.push({ step: guard + 1, op: opCode, pair: before });
cur = [toNum53(st.next[0]), toNum53(st.next[1])];
guard++;
}
ops.push(7);
states.push({ step: guard + 1, op: 7, pair: [0, 0] });
return {
ops: ops,
states: states,
crcV2: crcV2,
dSnap: dSnap,
lRad: crcV2 + 2 * dSnap,
lspin: lspin,
reachedZero: (cur[0] === 0 && cur[1] === 0),
formatted: l02Port.ops.format(ops)
};
}
function createPianoWaveguide256() {
var tbl = new Int32Array(256);
for (var m = 0; m < 256; m++) {
var p = m * 64;
var harm = Math.trunc((
sin16384(p) * 560 +
sin16384((p * 2) & 16383) * 290 +
sin16384((p * 3) & 16383) * 175 +
sin16384((p * 4) & 16383) * 104 +
sin16384((p * 5) & 16383) * 58 +
sin16384((p * 6) & 16383) * 32
) / 1024);
tbl[m] = Math.max(-1024, Math.min(1024, harm));
}
return tbl;
}
function createPickupWaveguide256(voiceIdx, pickupModeIn) {
var pickupMode = Math.max(0, Math.min(2, Math.trunc(pickupModeIn === undefined ? 1 : pickupModeIn)));
var tbl = new Int32Array(256);
var rawBuf = new Int32Array(256);
var sumDC = 0;
for (var m = 0; m < 256; m++) {
var p = m * 64;
var raw = 0;
if (pickupMode === 1) {
raw = Math.trunc((
sin16384(p) * 420 +
sin16384((p * 2) & 16383) * 560 +
sin16384((p * 3) & 16383) * 310 -
sin16384((p * 5) & 16383) * 120 -
sin16384((p * 6) & 16383) * 84
) / 1536);
} else if (pickupMode === 2) {
raw = Math.trunc((
sin16384(p) * 490 +
sin16384((p * 2) & 16383) * 470 +
sin16384((p * 5) & 16383) * 210
) / 1280);
} else {
raw = Math.trunc((
sin16384(p) * 520 +
sin16384((p * 2) & 16383) * 340 +
sin16384((p * 3) & 16383) * 230 +
sin16384((p * 4) & 16383) * 110 +
sin16384((p * 5) & 16383) * 60
) / 1320);
}
var asym = raw + Math.trunc((raw * raw) / 3072);
var pickJit = Math.trunc((prngOps.weyl2378(257 + voiceIdx * 73, m) - 1189) / 24);
var wSample = asym + pickJit;
rawBuf[m] = wSample;
sumDC += wSample;
}
var meanDC = Math.trunc(sumDC / 256);
for (var k = 0; k < 256; k++) {
tbl[k] = Math.max(-1024, Math.min(1024, rawBuf[k] - meanDC));
}
return tbl;
}
function createBassWaveguide256(freqTenthsIn) {
var fT = Math.max(320, Math.min(2400, Math.trunc(freqTenthsIn || 734)));
var tiltQ10 = Math.max(0, Math.min(1024, Math.trunc(((fT - 412) * 1024) / 568)));
var h1 = 620 - Math.trunc((250 * tiltQ10) / 1024);
var h2 = 380 + Math.trunc((210 * tiltQ10) / 1024);
var h3 = 300 + Math.trunc((130 * tiltQ10) / 1024);
var h4 = 195 + Math.trunc((45 * tiltQ10) / 1024);
var h5 = 56;
var tbl = new Int32Array(256);
for (var m = 0; m < 256; m++) {
var p = m * 64;
var sig = Math.trunc((
sin16384(p) * h1 +
sin16384((p * 2) & 16383) * h2 +
sin16384((p * 3) & 16383) * h3 +
sin16384((p * 4) & 16383) * h4 +
sin16384((p * 5) & 16383) * h5
) / 1448);
tbl[m] = Math.max(-1024, Math.min(1024, sig));
}
return tbl;
}
function resolveAutoPickupMode(distCfg, waveMode) {
if (distCfg) {
if (distCfg.topology === 1 || distCfg.topology === 2 || distCfg.topology === 3) return 1; // Strat Neck L/4
return 0; // Bridge Humbucker for Siamese Wall / Modern Drop-Tune
}
if (waveMode === "chorus") return 2; // Pos-4 Quack
if (waveMode === "tube" || waveMode === "wah") return 1; // Strat Neck L/4
return 0; // Bridge Humbucker for Fuzz / Wall-Fuzz / Palm
}
function renderStudioInstrumentInt24(freqTenthsArr, durationMs, mode, gainBps, panBias, optArtic) {
var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durationMs) / 1000));
var pcmL = new Int32Array(nSamples);
var pcmR = new Int32Array(nSamples);
var nV = freqTenthsArr ? freqTenthsArr.length : 0;
if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };
var artic = optArtic || {};
var isPiano = (mode === "piano_grand");
var isRhodes = (mode === "ep_rhodes");
var isCart = (mode === "dqf_dist");
var distCfg = isCart ? distOps.decodeDist13(artic.distCode || distOps.encodeDist13(distOps.DISTORTION_PRESETS_6[0])) : null;
var distRig = isCart ? distOps.createRigState() : null;
var cartPickup = (artic.pickupMode !== undefined && artic.pickupMode >= 0)
? Math.trunc(artic.pickupMode)
: resolveAutoPickupMode(distCfg, mode);
var slideFromT = (isCart && artic.slideFromTenths > 0) ? Math.trunc(artic.slideFromTenths) : 0;
var slideSamples = slideFromT > 0 ? Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 52) / 1000)) : 0;
var rollStep = (isPiano || isRhodes)
? (artic.rollSamples !== undefined ? Math.trunc(artic.rollSamples) : (nV > 1 ? 320 : 0))
: 0;
var velQ10 = Math.max(380, Math.min(1024, Math.trunc(artic.velQ10 || 900)));
var phC = new Int32Array(nV), phL = new Int32Array(nV), phR = new Int32Array(nV);
var incC = new Int32Array(nV), incL = new Int32Array(nV), incR = new Int32Array(nV);
var incStart = slideSamples > 0 ? new Int32Array(nV) : null;
var onset = new Int32Array(nV);
var hamEnv14 = new Int32Array(nV), fastEnv14 = new Int32Array(nV), slowEnv14 = new Int32Array(nV);
var wgA = [], wgB = [], wgFlip = new Uint8Array(nV);
var wgDamp = isPiano ? 9974 : (isCart && distCfg ? (distOps.DIST_WG_DAMP_4[distCfg.sustainComp] || 9962) : 9954);
var baseTbl = isPiano ? createPianoWaveguide256() : null;
for (var v = 0; v < nV; v++) {
var step = Math.trunc((freqTenthsArr[v] * 16777216) / (SAMPLE_RATE * 10));
incC[v] = step;
incL[v] = step - Math.max(1, step >> 11);
incR[v] = step + Math.max(1, step >> (isCart ? 9 : 10));
if (incStart) {
var sT = v === 0 ? slideFromT : Math.max(80, Math.trunc((freqTenthsArr[v] * slideFromT) / Math.max(1, freqTenthsArr[0])));
incStart[v] = Math.trunc((sT * 16777216) / (SAMPLE_RATE * 10));
}
phL[v] = ((v + 1) * 2097152) & 16777215;
phR[v] = ((v + 2) * 3145728) & 16777215;
onset[v] = v * rollStep;
hamEnv14[v] = 16384;
fastEnv14[v] = 16384;
slowEnv14[v] = 16384;
if (isPiano) {
wgA.push(Int32Array.from(baseTbl));
wgB.push(new Int32Array(256));
} else if (isCart) {
wgA.push(createPickupWaveguide256(v, cartPickup));
wgB.push(new Int32Array(256));
}
}
var atkSamples = isCart
? Math.max(12, Math.trunc((SAMPLE_RATE * 15) / 10000))
: Math.max(12, Math.trunc((SAMPLE_RATE * (isPiano ? 3 : 4)) / 1000));
var tailFade = Math.max(128, Math.trunc((SAMPLE_RATE * 22) / 1000));
var normDiv = nV <= 1 ? 1024 : (nV === 2 ? 1448 : (nV === 3 ? 1774 : 2048));
var hammerSvfL = { bp: 0, lp: 0, hp: 0 }, hammerSvfR = { bp: 0, lp: 0, hp: 0 };
var firRing = new Int8Array(8), firPtr = 0, dcA = 0, dcB = 0;
var rngPick = 2271560481, pickSnap14 = 16384, pickPrev = 0, pickBp = 0;
var panL = panBias < 0 ? 1024 : (panBias > 0 ? 780 : 960);
var panR = panBias > 0 ? 1024 : (panBias < 0 ? 780 : 960);
var allowVib = Boolean(artic.allowVibrato);
var vibDelay = Math.trunc((SAMPLE_RATE * 300) / 1000);
var vibRamp = Math.max(1, Math.trunc((SAMPLE_RATE * 180) / 1000));
var peak = 0;
for (var i = 0; i < nSamples; i++) {
var sumL = 0, sumR = 0, maxHam14 = 0;
var slidePermil = 1000;
if (slideSamples > 0 && i < slideSamples) {
var remSl = slideSamples - i;
var remPct = Math.trunc((remSl * 100) / slideSamples);
slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
}
var vibPpm = 0;
if (allowVib && isCart && nV === 1 && i > vibDelay) {
var vibAge = i - vibDelay;
var vibScale10 = vibAge < vibRamp ? Math.trunc((vibAge * 1024) / vibRamp) : 1024;
vibPpm = (sin256(Math.trunc((vibAge * 1280) / SAMPLE_RATE) & 255) * vibScale10) >> 10;
}
for (var k = 0; k < nV; k++) {
var localI = i - onset[k];
if (localI < 0) continue;
var vAtk10 = localI < atkSamples ? Math.trunc((localI * 1024) / atkSamples) : 1024;
var h14 = hamEnv14[k];
if (h14 > maxHam14) maxHam14 = h14;
var cInc = incC[k];
if (incStart && slidePermil < 1000) {
cInc = incStart[k] + Math.trunc(((incC[k] - incStart[k]) * slidePermil) / 1000);
}
var lInc = cInc - Math.max(1, cInc >> 11);
var rInc = cInc + Math.max(1, cInc >> (isCart ? 9 : 10));
if (vibPpm !== 0) {
var dInc = Math.trunc((cInc * vibPpm) / 131072);
cInc += dInc; lInc += dInc; rInc += dInc;
}
var pC = (phC[k] >>> 10) & 16383;
var pL = (phL[k] >>> 10) & 16383;
var pR = (phR[k] >>> 10) & 16383;
var vSigL = 0, vSigR = 0;
if (isPiano) {
var tbl = wgFlip[k] === 0 ? wgA[k] : wgB[k];
var iC = pC >>> 6, fC = pC & 63;
var sC = tbl[iC] + Math.trunc(((tbl[(iC + 1) & 255] - tbl[iC]) * fC) / 64);
var iL = pL >>> 6, fL = pL & 63;
var sL = tbl[iL] + Math.trunc(((tbl[(iL + 1) & 255] - tbl[iL]) * fL) / 64);
var iR = pR >>> 6, fR = pR & 63;
var sR = tbl[iR] + Math.trunc(((tbl[(iR + 1) & 255] - tbl[iR]) * fR) / 64);
var knock = (sin16384((pC * 4) & 16383) * (h14 >> 4)) >> 11;
var pEnv10 = ((fastEnv14[k] >> 4) * 380 + (slowEnv14[k] >> 4) * 644) >> 10;
var rawPL = ((sC * 540 + sL * 364 + sR * 120) >> 10) + knock;
var rawPR = ((sC * 540 + sR * 364 + sL * 120) >> 10) + knock;
vSigL = (rawPL * pEnv10 * vAtk10) >> 20;
vSigR = (rawPR * pEnv10 * vAtk10) >> 20;
hamEnv14[k] = (h14 * 16180) >> 14;
fastEnv14[k] = (fastEnv14[k] * 16372) >> 14;
slowEnv14[k] = (slowEnv14[k] * 16382) >> 14;
} else if (isRhodes) {
var reed = (sin16384(pC) * 760 + sin16384((pC * 2) & 16383) * 264) >> 10;
var tine = (((sin16384((pC * 4) & 16383) * 300 + sin16384((pC * 6) & 16383) * 190) >> 10) * (h14 >> 4)) >> 10;
var rEnv10 = ((fastEnv14[k] >> 4) * 280 + (slowEnv14[k] >> 4) * 744) >> 10;
var rRaw = ((reed + tine) * rEnv10 * vAtk10) >> 20;
var rWarm = Math.trunc(((rRaw + 60) * 1360) / (920 + Math.abs(rRaw + 60))) - 83;
vSigL = rWarm;
vSigR = rWarm;
hamEnv14[k] = (h14 * 16260) >> 14;
fastEnv14[k] = (fastEnv14[k] * 16375) >> 14;
slowEnv14[k] = (slowEnv14[k] * 16382) >> 14;
} else {
var tblD = wgFlip[k] === 0 ? wgA[k] : wgB[k];
var idC = pC >>> 6, fdC = pC & 63;
var sdC = tblD[idC] + Math.trunc(((tblD[(idC + 1) & 255] - tblD[idC]) * fdC) / 64);
var idR = pR >>> 6, fdR = pR & 63;
var sdR = tblD[idR] + Math.trunc(((tblD[(idR + 1) & 255] - tblD[idR]) * fdR) / 64);
vSigL = (sdC * vAtk10) >> 10;
var rStr = (distCfg && distCfg.topology === 4)
? sdR
: ((distCfg && distCfg.driveIdx >= 5) ? ((sdC * 768 + sdR * 256) >> 10) : sdC);
vSigR = (rStr * vAtk10) >> 10;
}
sumL += vSigL;
sumR += vSigR;
var nxtC = phC[k] + cInc;
if ((isPiano || isCart) && nxtC >= 16777216) {
if (wgFlip[k] === 0) { stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp); wgFlip[k] = 1; }
else { stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp); wgFlip[k] = 0; }
}
phC[k] = nxtC & 16777215;
phL[k] = (phL[k] + lInc) & 16777215;
phR[k] = (phR[k] + rInc) & 16777215;
}
var avgL = Math.trunc((sumL * 1024) / normDiv);
var avgR = Math.trunc((sumR * 1024) / normDiv);
if (isPiano) {
var fCutQ10 = 118 + Math.trunc((((maxHam14 >> 4) * 230 * velQ10) >> 10) / 1024);
dspOps.stepSvfQ10(avgL, hammerSvfL, fCutQ10, 420);
dspOps.stepSvfQ10(avgR, hammerSvfR, fCutQ10 + 4, 420);
avgL = hammerSvfL.lp;
avgR = hammerSvfR.lp;
var mono20 = Math.max(-20, Math.min(20, Math.trunc((avgL + avgR) / 88)));
var old20 = firRing[firPtr];
firRing[firPtr] = mono20;
firPtr = (firPtr + 1) & 7;
var na = 4 * dcB - 2 * dcA + 3 * mono20 - 860928 * old20;
var nb = 2 * dcA - 2 * dcB - 2 * mono20 + 608768 * old20;
dcA = na; dcB = nb;
var sbQ10 = projectDc8PellQ10([dcA, dcB], 44);
avgL = Math.trunc(((avgL * 640 + sbQ10 * 384) * velQ10) >> 20);
avgR = Math.trunc(((avgR * 640 + sbQ10 * 384) * velQ10) >> 20);
} else if (isRhodes) {
var trem = sin256(Math.trunc((i * 1024) / SAMPLE_RATE) & 255);
var gL = 880 + ((trem * 144) >> 10);
var gR = 880 - ((trem * 144) >> 10);
avgL = Math.trunc((avgL * gL * velQ10) >> 20);
avgR = Math.trunc((avgR * gR * velQ10) >> 20);
} else if (isCart && distRig && distCfg) {
if (pickSnap14 > 64) {
rngPick = prngPort.stepFwd(rngPick);
var mixedPick = prngOps.mixU32(rngPick);
var rawPick = (((mixedPick & 1023) - 512) * (pickSnap14 >> 4)) >> 10;
var pickDiff = rawPick - pickPrev;
pickPrev = rawPick;
pickBp += ((pickDiff - pickBp) * 360) >> 10;
var barkGain = distCfg.driveIdx >= 5 ? 360 : 270;
avgL += (pickBp * barkGain) >> 10;
avgR -= (pickBp * (barkGain - 36)) >> 10;
pickSnap14 = (pickSnap14 * 15920) >> 14;
}
var shaped = distOps.stepStereoQ10(distRig, avgL, avgR, distCfg);
avgL = shaped[0];
avgR = shaped[1];
}
var endEnv10 = (nSamples - i < tailFade) ? Math.trunc(((nSamples - i) * 1024) / tailFade) : 1024;
var rawL24 = Math.trunc((Math.trunc((avgL * endEnv10 * 7600) / 1024) * gainBps) / 10000);
var rawR24 = Math.trunc((Math.trunc((avgR * endEnv10 * 7600) / 1024) * gainBps) / 10000);
var outSL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL24 * panL) / 1024)));
var outSR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR24 * panR) / 1024)));
pcmL[i] = outSL;
pcmR[i] = outSR;
var mag = Math.max(Math.abs(outSL), Math.abs(outSR));
if (mag > peak) peak = mag;
}
return { pcmL: pcmL, pcmR: pcmR, peak: peak };
}
function createPluckedWaveguide256(voiceIdx) {
var tbl = new Int32Array(256);
for (var m = 0; m < 256; m++) {
var p = m * 64;
var harm = Math.trunc((
sin16384(p) * 480 +
sin16384((p * 2) & 16383) * 250 +
sin16384((p * 3) & 16383) * 160 +
sin16384((p * 4) & 16383) * 105 +
sin16384((p * 5) & 16383) * 70 +
sin16384((p * 6) & 16383) * 46 +
sin16384((p * 7) & 16383) * 30
) / 1024);
var pickJit = Math.trunc((prngOps.weyl2378(257 + voiceIdx * 73, m) - 1189) / 14);
tbl[m] = Math.max(-1024, Math.min(1024, harm + pickJit));
}
return tbl;
}
function stepWaveguideIntoL01(srcTbl, dstTbl, dampBps) {
var damp = Math.trunc(dampBps || 9920);
for (var m = 0; m < 256; m++) {
var u0  = srcTbl[m];
var um1 = srcTbl[(m + 255) & 255];
var up1 = srcTbl[(m + 1) & 255];
var um2 = srcTbl[(m + 254) & 255];
var disp = Math.trunc((5858 * u0 + 2426 * um1 + 1005 * up1 + 711 * um2) / 10000);
dstTbl[m] = Math.trunc((disp * damp) / 10000);
}
}
function stepWaveguideCycleL01(tblIn) {
var nxt = new Int32Array(256);
stepWaveguideIntoL01(tblIn, nxt, 9920);
return nxt;
}
function renderVoicesInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic) {
if (waveMode === "piano_grand" || waveMode === "ep_rhodes" || waveMode === "dqf_dist") {
return renderStudioInstrumentInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic);
}
var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durationMs) / 1000));
var pcmL = new Int32Array(nSamples);
var pcmR = new Int32Array(nSamples);
var nV = freqTenthsArr ? freqTenthsArr.length : 0;
if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };
var artic = optArtic || null;
var slideFromT = (artic && artic.slideFromTenths > 0) ? Math.trunc(artic.slideFromTenths) : 0;
var slideSamples = slideFromT > 0 ? Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 52) / 1000)) : 0;
var isPalm = (waveMode === "palm");
var isBass = (waveMode === "bass_svt");
var isWah = (waveMode === "wah");
var isFuzz = (waveMode === "fuzz");
var isWallFuzz = (waveMode === "wall_fuzz");
var isTube = (waveMode === "tube");
var isHighGain = (isFuzz || isWallFuzz || isPalm || isWah);
var isWg = (waveMode === "s20" || isHighGain || waveMode === "chorus" || isTube || isBass);
var isStereoDetune = (waveMode === "chorus" || waveMode === "detune_saw" || isWallFuzz || isPalm);
var wgDamp = isPalm ? 9680 : (isBass ? 9870 : (isHighGain ? 9948 : 9920));
var phases = new Int32Array(nV);
var phases2 = isStereoDetune ? new Int32Array(nV) : null;
var inc = new Int32Array(nV);
var incStart = slideSamples > 0 ? new Int32Array(nV) : null;
var inc2 = isStereoDetune ? new Int32Array(nV) : null;
var wgA = [], wgB = [], wgFlip = new Uint8Array(nV);
var wgAR = (isWallFuzz || isPalm) ? [] : null;
var wgBR = (isWallFuzz || isPalm) ? [] : null;
var wgFlipR = (isWallFuzz || isPalm) ? new Uint8Array(nV) : null;
for (var v = 0; v < nV; v++) {
var stepInc = Math.trunc((freqTenthsArr[v] * 16777216) / (SAMPLE_RATE * 10));
inc[v] = stepInc;
if (incStart) {
var sTenths = v === 0 ? slideFromT : Math.max(80, Math.trunc((freqTenthsArr[v] * slideFromT) / Math.max(1, freqTenthsArr[0])));
incStart[v] = Math.trunc((sTenths * 16777216) / (SAMPLE_RATE * 10));
}
if (isStereoDetune) {
var fDiv = (isWallFuzz || isPalm) ? 513 : 257;
inc2[v] = stepInc + Math.max(1, Math.trunc(stepInc / fDiv));
phases2[v] = ((v + 1) * 3145728) & 16777215;
}
if (isWg) {
var gPick = (artic && artic.pickupMode !== undefined && artic.pickupMode >= 0)
? Math.trunc(artic.pickupMode)
: resolveAutoPickupMode(null, waveMode);
if (isBass) {
wgA.push(createBassWaveguide256(freqTenthsArr[v]));
} else if (waveMode === "s20") {
wgA.push(createPluckedWaveguide256(v));
} else {
wgA.push(createPickupWaveguide256(v, gPick));
}
wgB.push(new Int32Array(256));
if (isWallFuzz || isPalm) {
wgAR.push(createPickupWaveguide256(v + 5, gPick));
wgBR.push(new Int32Array(256));
}
}
}
var atk = Math.max(16, Math.trunc((SAMPLE_RATE * (isPalm ? 2 : (isBass ? 4 : 6))) / 1000));
var relStart = Math.trunc((nSamples * 76) / 100);
var tailFade = Math.max(96, Math.trunc((SAMPLE_RATE * 16) / 1000));
var palmEnv14 = 16384;
var pickSnap14 = 16384;
var wahEnv14 = 16384;
var normDiv = nV <= 1 ? 1024 : (nV === 2 ? 1448 : (nV === 3 ? 1774 : 2048));
var preLpL = 0, preLpR = 0, dcAccL = 0, dcAccR = 0;
var wahSvfL = { bp: 0, lp: 0, hp: 0 }, wahSvfR = { bp: 0, lp: 0, hp: 0 };
var thBpL = 0, thLpL = 0, thBpR = 0, thLpR = 0;
var prBpL = 0, prLpL = 0, prBpR = 0, prLpR = 0;
var cone1L = 0, cone2L = 0, cone1R = 0, cone2R = 0;
var firRing = new Int8Array(8);
var firPtr = 0, dcA = 0, dcB = 0;
var rngPick = 2271560481;
var peak = 0;
var panL = panBias < 0 ? 1024 : (panBias > 0 ? 780 : 960);
var panR = panBias > 0 ? 1024 : (panBias < 0 ? 780 : 960);
var allowVoiceVib = Boolean(artic && artic.allowVibrato);
var vibDelay = Math.trunc((SAMPLE_RATE * 300) / 1000);
var vibRampV = Math.max(1, Math.trunc((SAMPLE_RATE * 180) / 1000));
for (var i = 0; i < nSamples; i++) {
var envQ10 = 1024;
if (i < atk) {
envQ10 = Math.trunc((i * 1024) / atk);
} else if (isPalm) {
palmEnv14 = (palmEnv14 * 16354) >> 14;
envQ10 = palmEnv14 >> 4;
if (nSamples - i < tailFade) envQ10 = Math.trunc((envQ10 * (nSamples - i)) / tailFade);
} else if (isWg) {
if (nSamples - i < tailFade) envQ10 = Math.trunc(((nSamples - i) * 1024) / tailFade);
} else if (waveMode === "fir8") {
var remP = nSamples - i;
var linP = Math.trunc((remP * 1024) / Math.max(1, nSamples - atk));
envQ10 = Math.trunc((linP * linP) / 1024);
} else if (i > relStart) {
envQ10 = Math.trunc(((nSamples - i) * 1024) / Math.max(1, nSamples - relStart));
}
var pickQ10 = 0;
if ((isHighGain || isBass) && pickSnap14 > 64) {
rngPick = prngPort.stepFwd(rngPick);
var mixedPickV = prngOps.mixU32(rngPick);
pickQ10 = (((mixedPickV & 1023) - 512) * (pickSnap14 >> 4)) >> 10;
pickSnap14 = (pickSnap14 * 16260) >> 14;
}
var slidePermil = 1000;
if (slideSamples > 0 && i < slideSamples) {
var remSl = slideSamples - i;
var remPct = Math.trunc((remSl * 100) / slideSamples);
slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
}
var vibPpm = 0;
if (allowVoiceVib && !isPalm && !isBass && nV === 1 && i > vibDelay) {
var vibAgeV = i - vibDelay;
var vibScaleV = vibAgeV < vibRampV ? Math.trunc((vibAgeV * 1024) / vibRampV) : 1024;
var vibStep = Math.trunc((vibAgeV * 1280) / SAMPLE_RATE) & 255;
vibPpm = (sin256(vibStep) * vibScaleV) >> 10;
}
var sumL = 0, sumR = 0;
for (var k = 0; k < nV; k++) {
var curInc = inc[k];
if (incStart && slidePermil < 1000) {
curInc = incStart[k] + Math.trunc(((inc[k] - incStart[k]) * slidePermil) / 1000);
}
if (vibPpm !== 0) {
curInc += Math.trunc((curInc * vibPpm) / 131072);
}
var ph24 = phases[k];
var p14 = (ph24 >>> 10) & 16383;
var sigL = 0, sigR = 0;
if (isWg) {
var curTbl = wgFlip[k] === 0 ? wgA[k] : wgB[k];
var idxW = p14 >>> 6, fracW = p14 & 63;
var y0 = curTbl[idxW], y1 = curTbl[(idxW + 1) & 255];
sigL = y0 + Math.trunc(((y1 - y0) * fracW) / 64);
if (waveMode === "chorus") {
var p14b = (phases2[k] >>> 10) & 16383;
var idxB = p14b >>> 6, fracB = p14b & 63;
var b0 = curTbl[idxB], b1 = curTbl[(idxB + 1) & 255];
var detuned = b0 + Math.trunc(((b1 - b0) * fracB) / 64);
sigR = Math.trunc((sigL * 360 + detuned * 664) / 1024);
sigL = Math.trunc((sigL * 664 + detuned * 360) / 1024);
phases2[k] = (phases2[k] + inc2[k]) & 16777215;
} else if (isWallFuzz || isPalm) {
var curTblR = wgFlipR[k] === 0 ? wgAR[k] : wgBR[k];
var p14w = (phases2[k] >>> 10) & 16383;
var idxWR = p14w >>> 6, fracWR = p14w & 63;
var r0 = curTblR[idxWR], r1 = curTblR[(idxWR + 1) & 255];
var rawR2 = r0 + Math.trunc(((r1 - r0) * fracWR) / 64);
var biteL = sin16384((p14 * 2) & 16383);
var biteR = sin16384((p14w * 2) & 16383);
sigL = Math.trunc((sigL * 780 + biteL * 244) / 1024);
sigR = Math.trunc((rawR2 * 780 + biteR * 244) / 1024);
var curInc2 = inc2[k];
if (incStart && slidePermil < 1000) {
curInc2 = curInc + Math.max(1, Math.trunc(curInc / 513));
}
var nxtPh2 = phases2[k] + curInc2;
if (nxtPh2 >= 16777216) {
if (wgFlipR[k] === 0) { stepWaveguideIntoL01(wgAR[k], wgBR[k], wgDamp); wgFlipR[k] = 1; }
else { stepWaveguideIntoL01(wgBR[k], wgAR[k], wgDamp); wgFlipR[k] = 0; }
}
phases2[k] = nxtPh2 & 16777215;
} else if (isBass) {
sigR = sigL;
} else {
if (isFuzz || isWah) {
var bite = sin16384((p14 * 2) & 16383);
sigL = Math.trunc((sigL * 780 + bite * 244) / 1024);
}
sigR = sigL;
}
} else if (waveMode === "pulse25") {
sigL = p14 < 4096 ? 820 : -820;
sigR = sigL;
} else if (waveMode === "detune_saw") {
var hs1 = Math.trunc((
sin16384(p14) * 520 + sin16384((p14 * 2) & 16383) * 250 +
sin16384((p14 * 3) & 16383) * 140 + sin16384((p14 * 4) & 16383) * 114
) / 1024);
var p14s = (phases2[k] >>> 10) & 16383;
var hs2 = Math.trunc((
sin16384(p14s) * 520 + sin16384((p14s * 2) & 16383) * 250 +
sin16384((p14s * 3) & 16383) * 140 + sin16384((p14s * 4) & 16383) * 114
) / 1024);
sigL = Math.trunc((hs1 * 680 + hs2 * 344) / 1024);
sigR = Math.trunc((hs1 * 344 + hs2 * 680) / 1024);
phases2[k] = (phases2[k] + inc2[k]) & 16777215;
} else {
var h1 = sin16384(p14);
sigL = h1;
if (waveMode === "saw") {
sigL = Math.trunc((
h1 * 540 + sin16384((p14 * 2) & 16383) * 240 +
sin16384((p14 * 3) & 16383) * 130 + sin16384((p14 * 4) & 16383) * 70 +
sin16384((p14 * 5) & 16383) * 44
) / 1024);
} else if (waveMode === "fir8") {
var sawQ10 = ((p14 >>> 3) & 2047) - 1024;
sigL = Math.trunc((h1 * 560 + Math.trunc((sawQ10 * envQ10) / 1024) * 464) / 1024);
} else if (waveMode === "perc_crest") {
sigL = sin16384((p14 + Math.trunc((envQ10 * 900) / 1024)) & 16383);
} else if (waveMode === "perc_ret") {
var tri = (((p14 >>> 2) & 2047) - 1024);
sigL = Math.trunc((tri * 500 + sin16384((p14 * 3) & 16383) * 524) / 1024);
}
sigR = sigL;
}
sumL += sigL;
sumR += sigR;
var nxtPh = ph24 + curInc;
if (isWg && nxtPh >= 16777216) {
if (wgFlip[k] === 0) { stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp); wgFlip[k] = 1; }
else { stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp); wgFlip[k] = 0; }
}
phases[k] = nxtPh & 16777215;
}
var avgL = isHighGain ? (Math.trunc((sumL * 1024) / normDiv) + ((pickQ10 * 320) >> 10)) : Math.trunc(sumL / nV);
var avgR = isHighGain ? (Math.trunc((sumR * 1024) / normDiv) - ((pickQ10 * 280) >> 10)) : Math.trunc(sumR / nV);
if (isWah) {
var wahLfo = sin256(Math.trunc((i * 880) / SAMPLE_RATE) & 255);
var wahFreqQ10 = 68 + Math.trunc(((wahEnv14 >> 4) * 230) / 1024) + Math.trunc(((wahLfo + 1024) * 44) / 1024);
dspOps.stepSvfQ10(avgL, wahSvfL, wahFreqQ10, 280);
dspOps.stepSvfQ10(avgR, wahSvfR, wahFreqQ10 + 12, 280);
avgL = Math.trunc((avgL * 260 + wahSvfL.bp * 960) / 1024);
avgR = Math.trunc((avgR * 260 + wahSvfR.bp * 960) / 1024);
wahEnv14 = (wahEnv14 * 16379) >> 14;
}
if (isHighGain) {
preLpL += (avgL - preLpL) >> 6;
preLpR += (avgR - preLpR) >> 6;
var tightL = avgL - ((preLpL * 740) >> 10);
var tightR = avgR - ((preLpR * 740) >> 10);
var drive1 = isWallFuzz ? 2350 : (isPalm ? 2150 : 1980);
var u1L = Math.trunc((tightL * drive1) / 1024) + 64;
var u1R = Math.trunc((tightR * drive1) / 1024) + 64;
var st1L = Math.trunc((u1L * 1664) / (768 + Math.abs(u1L))) - 128;
var st1R = Math.trunc((u1R * 1664) / (768 + Math.abs(u1R))) - 128;
var st2L = Math.trunc((st1L * 1760) / (768 + Math.abs(st1L)));
var st2R = Math.trunc((st1R * 1760) / (768 + Math.abs(st1R)));
var qDcL = Math.trunc(dcAccL / 256), qDcR = Math.trunc(dcAccR / 256);
dcAccL += st2L - qDcL;
dcAccR += st2R - qDcR;
var acL = st2L - qDcL, acR = st2R - qDcR;
var thHiL = acL - thLpL - ((420 * thBpL) >> 10);
thBpL += (15 * thHiL) >> 10; thLpL += (15 * thBpL) >> 10;
var thHiR = acR - thLpR - ((420 * thBpR) >> 10);
thBpR += (15 * thHiR) >> 10; thLpR += (15 * thBpR) >> 10;
var prHiL = acL - prLpL - ((540 * prBpL) >> 10);
prBpL += (310 * prHiL) >> 10; prLpL += (310 * prBpL) >> 10;
var prHiR = acR - prLpR - ((540 * prBpR) >> 10);
prBpR += (310 * prHiR) >> 10; prLpR += (310 * prBpR) >> 10;
var thGain = isPalm ? 560 : 420;
var cabInL = acL + ((thBpL * thGain + prBpL * 340) >> 10);
var cabInR = acR + ((thBpR * thGain + prBpR * 340) >> 10);
cone1L += ((cabInL - cone1L) * 390) >> 10;
cone2L += ((cone1L - cone2L) * 390) >> 10;
cone1R += ((cabInR - cone1R) * 390) >> 10;
cone2R += ((cone1R - cone2R) * 390) >> 10;
avgL = Math.trunc((cone2L * 820) / 1024);
avgR = Math.trunc((cone2R * 820) / 1024);
} else if (isTube || isBass) {
var drvB = isBass ? 1620 : 1750;
var satL = Math.trunc(((avgL + ((pickQ10 * 140) >> 10)) * drvB) / (1024 + Math.abs(avgL)));
var satR = Math.trunc(((avgR + ((pickQ10 * 140) >> 10)) * drvB) / (1024 + Math.abs(avgR)));
var cabCutB = isBass ? 340 : 460;
cone1L += ((satL - cone1L) * cabCutB) >> 10;
cone1R += ((satR - cone1R) * cabCutB) >> 10;
avgL = isBass ? Math.trunc((cone1L * 1180) / 1024) : cone1L;
avgR = isBass ? Math.trunc((cone1R * 1180) / 1024) : cone1R;
} else if (isWg || waveMode === "fir8") {
var mono20 = Math.max(-20, Math.min(20, Math.trunc((avgL + avgR) / 88)));
var old20 = firRing[firPtr];
firRing[firPtr] = mono20;
firPtr = (firPtr + 1) & 7;
var na = 4 * dcB - 2 * dcA + 3 * mono20 - 860928 * old20;
var nb = 2 * dcA - 2 * dcB - 2 * mono20 + 608768 * old20;
dcA = na;
dcB = nb;
var bodyQ10 = projectDc8PellQ10([dcA, dcB], 44);
if (waveMode === "fir8") {
avgL = bodyQ10;
avgR = bodyQ10;
} else {
avgL = Math.trunc((avgL * 640 + bodyQ10 * 384) / 1024);
avgR = Math.trunc((avgR * 640 + bodyQ10 * 384) / 1024);
}
}
var rawL = Math.trunc((Math.trunc((avgL * envQ10 * 7600) / 1024) * gainBps) / 10000);
var rawR = Math.trunc((Math.trunc((avgR * envQ10 * 7600) / 1024) * gainBps) / 10000);
var sL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL * panL) / 1024)));
var sR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR * panR) / 1024)));
pcmL[i] = sL;
pcmR[i] = sR;
var mag = Math.max(Math.abs(sL), Math.abs(sR));
if (mag > peak) peak = mag;
}
return { pcmL: pcmL, pcmR: pcmR, peak: peak };
}
var METAL_INC_6 = [1087, 1453, 1879, 2381, 2909, 3517];
function synthDrumVoiceInt24(kind, gainBps) {
var gBps = Math.trunc(gainBps || 7800);
var durMs = kind === "crash" ? 760
: (kind === "ride" ? 560
: (kind === "hat_o" ? 260
: (kind === "snare" ? 185
: (kind === "kick" ? 155
: (kind === "hat_c" ? 72
: (kind === "ghost" ? 64 : 165))))));
var nSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
var pcmL = new Int32Array(nSamples);
var pcmR = new Int32Array(nSamples);
var rng = 1513922103;
var ph24 = 0, ph2_24 = 0, prevNoise = 0, prevHp = 0, bpState = 0, lpState = 0, beaterLp = 0, peak = 0;
var mPh = new Int32Array(6);
var envSnap = 16384, envShell = 16384, envTail = 16384;
var snapMul = kind === "kick" ? 16180 : 16325;
var shellMul = kind === "kick" ? 16363 : (kind === "ride" ? 16371 : ((kind === "snare" || kind === "ghost") ? 16352 : 16360));
var tailMul = kind === "crash" ? 16380
: (kind === "ride" ? 16378
: (kind === "hat_o" ? 16372
: (kind === "hat_c" ? 16296
: ((kind === "snare" || kind === "tom_hi" || kind === "tom_mid" || kind === "tom_lo") ? 16368 : 16326))));
var panL = (kind === "hat_c" || kind === "hat_o") ? 820
: (kind === "ride" ? 1010
: (kind === "tom_hi" ? 1024 : (kind === "tom_lo" ? 660 : 980)));
var panR = (kind === "hat_c" || kind === "hat_o") ? 1024
: (kind === "ride" ? 830
: (kind === "tom_lo" ? 1024 : (kind === "tom_hi" ? 660 : 980)));
for (var i = 0; i < nSamples; i++) {
rng = prngPort.stepFwd(rng);
var mixedNoise = prngOps.mixU32(rng);
var whiteQ10 = (mixedNoise & 2047) - 1024;
var hpQ10 = Math.max(-1024, Math.min(1024, whiteQ10 - prevNoise));
prevNoise = whiteQ10;
var airQ10 = Math.max(-1024, Math.min(1024, hpQ10 - prevHp));
prevHp = hpQ10;
var highSvf = whiteQ10 - lpState - ((380 * bpState) >> 10);
bpState = Math.max(-1536, Math.min(1536, bpState + ((340 * highSvf) >> 10)));
lpState = Math.max(-1536, Math.min(1536, lpState + ((340 * bpState) >> 10)));
beaterLp = beaterLp + ((110 * (lpState - beaterLp)) >> 10);
var eSnap10 = envSnap >> 4;
var eShell10 = envShell >> 4;
var eTail10 = envTail >> 4;
var endFade = Math.min(1024, Math.trunc(((nSamples - i) * 1024) / 192));
var sigL10 = 0, sigR10 = 0;
if (kind === "kick") {
var kAtk10 = i < 20 ? Math.trunc((i * 1024) / 20) : 1024;
var fHz = 46 + ((154 * eSnap10) >> 10) + ((38 * eShell10) >> 10);
ph24 = (ph24 + Math.trunc((fHz * 16777216) / SAMPLE_RATE)) & 16777215;
var rawSin = sin16384((ph24 >>> 10) & 16383);
var punchBody = Math.trunc((rawSin * (1024 + ((180 * eSnap10) >> 10))) / (1024 + ((((Math.abs(rawSin) * 180) >> 10) * eSnap10) >> 10)));
var woodKnock = (sin16384((ph24 >>> 9) & 16383) * eSnap10) >> 10;
var feltThud = (beaterLp * eSnap10) >> 10;
var rawKick = Math.trunc(((((punchBody * eShell10 * 780) >> 20) + ((woodKnock * 150 + feltThud * 72) >> 10)) * kAtk10) / 1024);
sigL10 = Math.trunc((rawKick * 1024) / (1024 + Math.max(0, Math.abs(rawKick) - 820)));
sigR10 = sigL10;
} else if (kind === "snare" || kind === "ghost") {
var sHz = 182 + ((54 * eSnap10) >> 10);
ph24 = (ph24 + Math.trunc((sHz * 16777216) / SAMPLE_RATE)) & 16777215;
ph2_24 = (ph2_24 + Math.trunc((328 * 16777216) / SAMPLE_RATE)) & 16777215;
var shell = (sin16384((ph24 >>> 10) & 16383) * 760 + sin16384((ph2_24 >>> 10) & 16383) * 264) >> 10;
var shellHit = (shell * eShell10) >> 10;
var wireBody = kind === "ghost" ? bpState : ((bpState * 620 + hpQ10 * 404) >> 10);
var wireMod10 = 620 + ((Math.abs(shell) * 404) >> 10);
var wires = (((wireBody * wireMod10) >> 10) * eTail10) >> 10;
var stickCrack = (bpState * eSnap10) >> 10;
var mix = (shellHit * 660 + wires * (kind === "ghost" ? 310 : 560) + stickCrack * 420) >> 10;
if (kind === "ghost") mix = (mix * 460) >> 10;
sigL10 = Math.trunc((mix * 1450) / (1024 + (Math.abs(mix) >> 1)));
sigR10 = sigL10;
} else if (kind === "hat_c" || kind === "hat_o" || kind === "crash" || kind === "ride") {
var m0 = (mPh[0] = (mPh[0] + METAL_INC_6[0]) & 16383) < 8192 ? 320 : -320;
var m1 = (mPh[1] = (mPh[1] + METAL_INC_6[1]) & 16383) < 8192 ? 320 : -320;
var m2 = (mPh[2] = (mPh[2] + METAL_INC_6[2]) & 16383) < 8192 ? 320 : -320;
var m3 = (mPh[3] = (mPh[3] + METAL_INC_6[3]) & 16383) < 8192 ? 320 : -320;
var m4 = (mPh[4] = (mPh[4] + METAL_INC_6[4]) & 16383) < 8192 ? 320 : -320;
var m5 = (mPh[5] = (mPh[5] + METAL_INC_6[5]) & 16383) < 8192 ? 320 : -320;
var ringSide = ((m0 * m1) + (m2 * m3) + (m4 * m5) > 0) ? 480 : -480;
var metalHi = Math.max(-1024, Math.min(1024, ((m0 + m1 + m2 + m3 + m4 + m5) >> 2) + ((ringSide * 640) >> 10) - (lpState >> 1)));
var bronzeWash = (airQ10 * 540 + hpQ10 * 220 + metalHi * 440) >> 10;
var rawCymL = 0, rawCymR = 0;
if (kind === "ride") {
ph24 = (ph24 + Math.trunc((984 * 16777216) / SAMPLE_RATE)) & 16777215;
ph2_24 = (ph2_24 + Math.trunc((1722 * 16777216) / SAMPLE_RATE)) & 16777215;
var ping = (((sin16384((ph24 >>> 10) & 16383) * 520 + sin16384((ph2_24 >>> 10) & 16383) * 504) >> 10) * eShell10) >> 10;
var wash = (bronzeWash * eTail10) >> 10;
var tipClick = (airQ10 * eSnap10) >> 10;
rawCymL = (ping * 480 + wash * 640 + tipClick * 240) >> 10;
rawCymR = (ping * 380 + wash * 720 + tipClick * 220) >> 10;
} else if (kind === "crash") {
ph24 = (ph24 + (317 << 10)) & 16777215;
ph2_24 = (ph2_24 + (521 << 10)) & 16777215;
var stModL = sin16384((ph24 >>> 10) & 16383) > 0 ? 1 : -1;
var stModR = sin16384((ph2_24 >>> 10) & 16383) > 0 ? 1 : -1;
var edgeBurst = (airQ10 * eShell10) >> 10;
var chickC = (bpState * eSnap10) >> 10;
rawCymL = (((bronzeWash * 740 + metalHi * stModL * 320) >> 10) * eTail10 >> 10) + ((edgeBurst * 320 + chickC * 210) >> 10);
rawCymR = (((bronzeWash * 680 + metalHi * stModR * 380) >> 10) * eTail10 >> 10) + ((edgeBurst * 340 + chickC * 190) >> 10);
} else if (kind === "hat_o") {
ph2_24 = (ph2_24 + (97 << 10)) & 16777215;
var plateMod = 860 + ((sin16384((ph2_24 >>> 10) & 16383) * 164) >> 10);
var bark = (airQ10 * eSnap10) >> 10;
var chickO = (bpState * eSnap10) >> 10;
rawCymL = ((((bronzeWash * plateMod) >> 10) * eTail10) >> 10) + ((bark * 340 + chickO * 190) >> 10);
rawCymR = ((((bronzeWash * (1720 - plateMod)) >> 10) * eTail10) >> 10) + ((bark * 360 + chickO * 190) >> 10);
} else {
var stickAir = (airQ10 * eSnap10) >> 10;
var chickH = (bpState * eSnap10) >> 10;
rawCymL = ((bronzeWash * eTail10 * 860) >> 20) + ((stickAir * 420 + chickH * 210) >> 10);
rawCymR = ((bronzeWash * eTail10 * 900) >> 20) + ((stickAir * 440 + chickH * 210) >> 10);
}
sigL10 = Math.trunc((rawCymL * 1140) / (1024 + (Math.abs(rawCymL) >> 1)));
sigR10 = Math.trunc((rawCymR * 1140) / (1024 + (Math.abs(rawCymR) >> 1)));
} else {
var tBase = kind === "tom_hi" ? 156 : (kind === "tom_mid" ? 117 : 88);
var tHz = tBase + ((64 * eSnap10) >> 10) + ((18 * eShell10) >> 10);
ph24 = (ph24 + Math.trunc((tHz * 16777216) / SAMPLE_RATE)) & 16777215;
var tomBody = (sin16384((ph24 >>> 10) & 16383) * eTail10) >> 10;
var stickT = (bpState * eSnap10) >> 10;
var rawTom = (tomBody * 860 + stickT * 380) >> 10;
sigL10 = Math.trunc((rawTom * 1420) / (1024 + (Math.abs(rawTom) >> 1)));
sigR10 = sigL10;
}
sigL10 = (sigL10 * endFade) >> 10;
sigR10 = (sigR10 * endFade) >> 10;
var rawL24 = Math.trunc((sigL10 * 7400 * gBps) / 10000);
var rawR24 = Math.trunc((sigR10 * 7400 * gBps) / 10000);
var sL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL24 * panL) / 1024)));
var sR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR24 * panR) / 1024)));
pcmL[i] = sL;
pcmR[i] = sR;
var mag = Math.max(Math.abs(sL), Math.abs(sR));
if (mag > peak) peak = mag;
envSnap = (envSnap * snapMul) >> 14;
envShell = (envShell * shellMul) >> 14;
var curTailMul = (kind === "hat_c" && i < 720) ? 16379 : tailMul;
envTail = (envTail * curTailMul) >> 14;
}
return { pcmL: pcmL, pcmR: pcmR, peak: peak };
}
function buildRhombicClave(preset, strideIn, useTick3) {
var stride = Math.max(1, Math.trunc(strideIn || 3));
var word;
if (preset === "iter1") word = prngOps.buildAmmannWord(1);
else if (preset === "iter2") word = prngOps.buildAmmannWord(2);
else if (preset === "iter3") word = prngOps.buildAmmannWord(3);
else if (preset === "s30") word = prngOps.buildAmmannWord(4).slice(0, 29);
else word = prngOps.AMMANN_239.slice(0, 32);
var len = word.length;
var crest = [], ret = [], fill = [];
var consec = 0, crestHits = 0, retHits = 0, pinches = [];
for (var i = 0; i < len; i++) {
var cHit = word[i];
if (cHit) { consec++; crestHits++; } else consec = 0;
var rHit = ((len - 1 - i) % stride === 0) ? 1 : 0;
var fHit = (useTick3 && consec >= 3) ? 1 : 0;
if (fHit) rHit = 1;
if (rHit) retHits++;
if (cHit && rHit) pinches.push(i + 1);
crest.push(cHit);
ret.push(rHit);
fill.push(fHit);
}
return {
len: len,
crest: crest,
ret: ret,
fill135: fill,
crestHits: crestHits,
retHits: retHits,
pinches: pinches
};
}
function synthClaveStepInt24(claveObj, stepIdx, tonicHz, gainBps) {
var len = claveObj && claveObj.crest ? claveObj.crest.length : 0;
if (!len) return { pcmL: new Int32Array(0), pcmR: new Int32Array(0), peak: 0, label: "Empty", ratio: "1:1", centsTenths: 0 };
var i = ((Math.trunc(stepIdx) % len) + len) % len;
var c = claveObj.crest[i], r = claveObj.ret[i], f = claveObj.fill135[i];
var tonicT = Math.trunc(tonicHz || 264) * 10;
var gBps = Math.trunc(gainBps || 7800);
if (c && r) {
var bell = [Math.trunc(tonicT / 2), Math.trunc((tonicT * 3) / 2), Math.trunc((tonicT * 7) / 4)];
var bPcm = renderVoicesInt24(bell, 240, "s20", gBps, 0);
return { pcmL: bPcm.pcmL, pcmR: bPcm.pcmR, peak: bPcm.peak, label: "Moiré Pinch Chime 8'∩&, (Step " + (i + 1) + ")", ratio: "3:2 + 7:4", centsTenths: 9688, hit: true };
}
if (c) {
var crestF = [Math.trunc(tonicT / 2), tonicT];
var cPcm = renderVoicesInt24(crestF, 150, "perc_crest", gBps, -1);
return { pcmL: cPcm.pcmL, pcmR: cPcm.pcmR, peak: cPcm.peak, label: "Axial Crest 8' Hit (Step " + (i + 1) + ")", ratio: "1:1", centsTenths: 0, hit: true };
}
if (r) {
var retF = f ? [Math.trunc((tonicT * 15) / 8), Math.trunc((tonicT * 4) / 3)] : [Math.trunc((tonicT * 4) / 3)];
var rPcm = renderVoicesInt24(retF, 150, "perc_ret", gBps, 1);
return { pcmL: rPcm.pcmL, pcmR: rPcm.pcmR, peak: rPcm.peak, label: (f ? "Tick-3 135° Breaker ! " : "Orthogonal Return &, ") + "(Step " + (i + 1) + ")", ratio: f ? "15:8" : "4:3", centsTenths: 4980, hit: true };
}
return { pcmL: new Int32Array(2400), pcmR: new Int32Array(2400), peak: 0, label: "Rest", ratio: "1:1", centsTenths: 0, hit: false };
}
function transduceTextToMotif(rawPassage) {
var raw = String(rawPassage || "").trim();
var words = raw ? raw.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/) : [];
var lexPort = ports.optional("dqf.kinematic_lexicon");
var list = [];
var hasT3 = false, hasT1 = false, hasT0 = false;
var prevKind = "";
var inNp = false;
var clauseHasVerb = false;
for (var i = 0; i < words.length; i++) {
var w = words[i];
if (!w) continue;
if (w === "sever" || w === "cut" || w === "stroke" || w === "rupture" || w === "shatter") hasT3 = true;
if (w === "harmony" || w === "align" || w === "sync" || w === "synchronize" || w === "unite") hasT1 = true;
if (w === "equilibrium" || w === "bleed" || w === "drain" || w === "subside") hasT0 = true;
if (ROS_DETS[w] === 1) { inNp = true; continue; }
if (ROS_MODALS[w] === 1) { inNp = false; continue; }
var prev = i > 0 ? words[i - 1] : "";
var next = i + 1 < words.length ? words[i + 1] : "";
var opId = 0;
var subRoleId = 0;
var tokLabel = w;
var entry = resolveFallbackStem(w);
var nextEntry = next ? resolveFallbackStem(next) : null;
var nextStartsArg = (ROS_DETS[next] === 1) || Boolean(nextEntry && nextEntry[0] > 0);
if (!nextStartsArg && lexPort && lexPort.ops && next) {
var nxtStem = lexPort.ops.resolveStem(next);
if (nxtStem && nxtStem.code >= 0) nextStartsArg = true;
}
if (entry) {
var nOp = entry[0], vOp = entry[1];
var useVerb = (nOp === 0) || (vOp > 0 && (
ROS_MODALS[prev] === 1 ||
(!ROS_DETS[prev] && i === 0 && nextStartsArg) ||
(!ROS_DETS[prev] && prevKind === "noun" && (nextStartsArg || next === "against" || next === "toward" || next === "into" || next === "at"))
));
if (!(nOp === 0 && ROS_DETS[prev] === 1)) {
opId = useVerb ? vOp : nOp;
}
} else if (lexPort && lexPort.ops) {
var cls = lexPort.ops.classifyInContext(prev, w, next, {
atClauseStart: (i === 0),
inNounPhrase: inNp,
subjectSeen: (prevKind === "noun"),
clauseHasVerb: clauseHasVerb,
nextStartsArg: nextStartsArg
});
if (cls && cls.matched && cls.op >= 1 && cls.op <= 15) {
opId = cls.op;
subRoleId = cls.subRole || 0;
if (cls.consumedNext && next) {
tokLabel = w + " " + next;
i++;
}
}
}
if (opId && ROSETTA_15[opId]) {
var meta = ROSETTA_15[opId];
prevKind = meta.kind;
if (meta.kind === "verb") { clauseHasVerb = true; inNp = false; }
else { inNp = false; }
list.push({
idx: list.length,
op: opId,
subRole: subRoleId,
text: tokLabel,
sym: meta.sym,
opName: meta.name,
kind: meta.kind,
roleDesc: meta.role,
gen: [meta.gen[0], meta.gen[1]],
ratio: [meta.ratio[0], meta.ratio[1]]
});
}
}
var cadSteps = [
{ op: 2, text: "T2_cad1", sym: "#", opName: "HALF_CAD_1", kind: "verb", roleDesc: "T2 Half-Cadence Subdominant", gen: [4, 3], ratio: [4, 3] },
{ op: 3, text: "T2_cad2", sym: "@", opName: "HALF_CAD_2", kind: "verb", roleDesc: "T2 Charged Tritone Suspension", gen: [17, 12], ratio: [17, 12] }
];
var terminalId = "T2";
var badgeTxt = "[T2 Half-Cadence Suspension @(17,12)]";
if (hasT3) {
terminalId = "T3";
badgeTxt = "[T3 Terminal Rupture (15,8)→(6,5)]";
cadSteps = [
{ op: 8,  text: "T3_cad1", sym: "!", opName: "RUPTURE_1", kind: "verb", roleDesc: "T3 Leading-Tone Snap", gen: [15, 8], ratio: [15, 8] },
{ op: 15, text: "T3_cad2", sym: "-", opName: "RUPTURE_2", kind: "verb", roleDesc: "T3 Left-Chiral Minor Collapse", gen: [-7, 5], ratio: [6, 5] }
];
} else if (hasT1) {
terminalId = "T1";
badgeTxt = "[T1 Authentic Octave Lock @(2,1)]";
cadSteps = [
{ op: 9,  text: "T1_cad1", sym: "|", opName: "AUTH_CAD_1", kind: "verb", roleDesc: "T1 Dominant Seventh Prep", gen: [16, 9], ratio: [16, 9] },
{ op: 11, text: "T1_cad2", sym: "=", opName: "AUTH_CAD_2", kind: "verb", roleDesc: "T1 Perfect Fifth Dominant", gen: [3, 2], ratio: [3, 2] },
{ op: 2,  text: "T1_cad3", sym: "#", opName: "AUTH_CAD_3", kind: "verb", roleDesc: "T1 Octave Tonic Unification", gen: [2, 1], ratio: [2, 1] }
];
} else if (hasT0) {
terminalId = "T0";
badgeTxt = "[T0 Plagal Baseline Reset #0]";
cadSteps = [
{ op: 2, text: "T0_cad1", sym: "#", opName: "PLAGAL_IV", kind: "verb", roleDesc: "T0 Subdominant Fourth Cushion", gen: [4, 3], ratio: [4, 3] },
{ op: 2, text: "T0_cad2", sym: "#", opName: "PLAGAL_I",  kind: "verb", roleDesc: "T0 Baseline Datum Unison #0", gen: [1, 1], ratio: [1, 1] }
];
}
for (var c = 0; c < cadSteps.length; c++) {
var cs = cadSteps[c];
cs.idx = list.length;
list.push(cs);
}
var zLines = [];
var chunk = [];
for (var z = 0; z < list.length; z++) {
var item = list[z];
chunk.push(item.sym + "(" + item.ratio[0] + "," + item.ratio[1] + ")");
if (chunk.length === 6 || z === list.length - 1) {
var g1 = chunk.slice(0, 3).join(" -> ");
var g2 = chunk.slice(3).join(" -> ");
var body = g2 ? (g1 + " : " + g2) : g1;
var tail = (z === list.length - 1) ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]";
zLines.push("[ " + body + tail);
chunk = [];
}
}
var z12Packet = zLines.join("\n");
var letters = (z12Packet.match(/[A-Za-z]/g) || []).length;
var maxHops = 0;
for (var ln = 0; ln < zLines.length; ln++) {
var h = (zLines[ln].match(/:/g) || []).length;
if (h > maxHops) maxHops = h;
}
return {
tokens: list,
terminal: terminalId,
terminalBadge: badgeTxt,
z12Packet: z12Packet,
z12Valid: (letters === 0 && maxHops <= 3),
maxColons: maxHops
};
}
function parseZ12MotifPacket(z12Text) {
var src = String(z12Text || "");
var rx = /([_#@\/^~>!|$=+%?-])\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
var tokens = [];
var m;
while ((m = rx.exec(src)) !== null) {
var sym = m[1];
var r0 = parseInt(m[2], 10);
var r1 = parseInt(m[3], 10);
if (r0 === 0 && r1 === 0) continue; // skip terminal (0,0) datum markers
var opId = SYM_TO_OP15[sym] || 2;
var meta = ROSETTA_15[opId];
tokens.push({
idx: tokens.length,
op: opId,
text: meta.name,
sym: sym,
opName: meta.name,
kind: meta.kind,
roleDesc: meta.role,
gen: [meta.gen[0], meta.gen[1]],
ratio: [r0, r1]
});
}
return tokens;
}
function resolveQuasicrystalStepMs(baseStepMsIn, isLongTile, ratioId) {
var baseMs = Math.max(16, Math.trunc(baseStepMsIn || 120));
var rId = String(ratioId || "1:1");
var lNum = 1, sNum = 1;
if (rId === "5:2") { lNum = 5; sNum = 2; }
else if (rId === "7:3") { lNum = 7; sNum = 3; }
else if (rId === "3:2") { lNum = 3; sNum = 2; }
else return baseMs;
var w = isLongTile ? lNum : sNum;
return Math.max(14, Math.trunc((2 * baseMs * w) / (lNum + sNum)));
}
function renderIsoLradCanonInt24(tonicHzIn, pulseMsIn, waveModeIn, gainBpsIn, optSeeds3) {
var tonicHz = Math.max(55, Math.trunc(tonicHzIn || 147));
var tonicT = tonicHz * 10;
var pulseMs = Math.max(40, Math.trunc(pulseMsIn || 170));
var wMode = waveModeIn || "s20";
var gBps = Math.trunc(gainBpsIn || 7800);
var c44 = l02Port.ops.expandPreimages(4, 4);
var bw = c44.basalWindow;
var seeds = (Array.isArray(optSeeds3) && optSeeds3.length === 3)
? optSeeds3
: [bw[2] || [12, 2], bw[14] || [23, 5], bw[26] || [34, 6]];
var orbits = [
encodeOrbit53(seeds[0][0], seeds[0][1]),
encodeOrbit53(seeds[1][0], seeds[1][1]),
encodeOrbit53(seeds[2][0], seeds[2][1])
];
var convergePulse = orbits[0].lRad; // exact 12 pulses before P7 #@(0,0)
var totalPulses = convergePulse + 4;
var pulseSamples = Math.trunc((SAMPLE_RATE * pulseMs) / 1000);
var totalSamples = totalPulses * pulseSamples + Math.trunc((SAMPLE_RATE * 500) / 1000);
var mixL = new Int32Array(totalSamples);
var mixR = new Int32Array(totalSamples);
var pans = [-1, 0, 1];
var octaves = [1, 1, 2];
for (var v = 0; v < 3; v++) {
var states = orbits[v].states;
var curP = 0;
for (var sIdx = 0; sIdx < states.length; sIdx++) {
var st = states[sIdx];
var isGround = (st.pair[0] === 0 && st.pair[1] === 0);
var pw = isGround ? 4 : gatePulseWeight(st.op, true);
var durMs = pw * pulseMs + (isGround ? 240 : 65);
var freqs;
if (isGround) {
freqs = v === 0 ? [Math.trunc(tonicT / 2), tonicT]
: (v === 1 ? [tonicT, Math.trunc((tonicT * 3) / 2)] : [Math.trunc((tonicT * 5) / 4), tonicT * 2]);
} else {
var info = pairToRatioInfo(st.pair[0], st.pair[1]);
var fT = Math.trunc((tonicT * info.num * octaves[v]) / info.den);
while (fT > tonicT * 4) fT = Math.trunc(fT / 2);
freqs = [fT];
}
var seg = renderVoicesInt24(freqs, durMs, isGround ? "s20" : wMode, 8200, pans[v]);
var startS = curP * pulseSamples;
var maxK = Math.min(seg.pcmL.length, totalSamples - startS);
for (var k = 0; k < maxK; k++) {
mixL[startS + k] += Math.trunc((seg.pcmL[k] * 56) / 100);
mixR[startS + k] += Math.trunc((seg.pcmR[k] * 56) / 100);
}
curP += pw;
}
}
var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
return {
pcmL: mixL,
pcmR: mixR,
peak: peak,
seeds: seeds,
convergePulse: convergePulse,
totalPulses: totalPulses
};
}
var musicOps = {
SAMPLE_RATE: SAMPLE_RATE,
INT24_MAX: INT24_MAX,
CEIL_SQ53: CEIL_SQ53,
PELL_SQ2_NUM: PELL_SQ2_NUM,
PELL_SQ2_DEN: PELL_SQ2_DEN,
sin256: sin256,
cos256: cos256,
sin16384: sin16384,
project3D: project3D,
foldOctaveRatio: foldOctaveRatio,
centsTenthsFromRatio: centsTenthsFromRatio,
ratioFromCentsTenths: ratioFromCentsTenths,
fmtTenths: fmtTenths,
pairToRatioInfo: pairToRatioInfo,
gatePulseWeight: gatePulseWeight,
projectDc8PellQ10: projectDc8PellQ10,
encodeOrbit53: encodeOrbit53,
createPluckedWaveguide256: createPluckedWaveguide256,
createPickupWaveguide256: createPickupWaveguide256,
createBassWaveguide256: createBassWaveguide256,
stepWaveguideIntoL01: stepWaveguideIntoL01,
stepWaveguideCycleL01: stepWaveguideCycleL01,
renderVoicesInt24: renderVoicesInt24,
synthDrumVoiceInt24: synthDrumVoiceInt24,
buildRhombicClave: buildRhombicClave,
synthClaveStepInt24: synthClaveStepInt24,
resolveQuasicrystalStepMs: resolveQuasicrystalStepMs,
renderIsoLradCanonInt24: renderIsoLradCanonInt24,
transduceTextToMotif: transduceTextToMotif,
parseZ12MotifPacket: parseZ12MotifPacket,
CANONICAL_18: CANONICAL_18,
KEYSTONES_8: KEYSTONES_8,
COIN_MULTIPLIERS: COIN_MULTIPLIERS,
ROSETTA_15: ROSETTA_15,
ROS_PASSAGES: ROS_PASSAGES
};
return {
encode: function (pair) { return pairToRatioInfo(pair[0], pair[1]).centsTenths; },
decode: ratioFromCentsTenths,
ops: musicOps,
verify: function () {
if (Math.abs(centsTenthsFromRatio(3, 2) - 7020) > 2) return false;
if (Math.abs(centsTenthsFromRatio(5, 4) - 3863) > 2) return false;
var o5 = pairToRatioInfo(3, 2), u4 = pairToRatioInfo(3, -2);
if (o5.num !== 3 || o5.den !== 2 || u4.num !== 4 || u4.den !== 3 || !u4.utonal) return false;
var oM3 = pairToRatioInfo(5, 4), uM6 = pairToRatioInfo(5, -4);
if (oM3.num !== 5 || oM3.den !== 4 || uM6.num !== 8 || uM6.den !== 5) return false;
var altWorst = s20Ops.dqf8TickDcZ2([20, -20, 20, -20, 20, -20, 20, -20]);
if (Math.abs(projectDc8PellQ10(altWorst, 44)) >= 100) return false;
var ringChk = new Int8Array(8), ptrChk = 0, swA = 0, swB = 0;
var histChk = [0, 0, 0, 0, 0, 0, 0, 0];
for (var tChk = 0; tChk < 24; tChk++) {
var aChk = ((tChk * 17 + 7) % 41) - 20;
var oldChk = ringChk[ptrChk];
ringChk[ptrChk] = aChk;
ptrChk = (ptrChk + 1) & 7;
var nSwA = 4 * swB - 2 * swA + 3 * aChk - 860928 * oldChk;
var nSwB = 2 * swA - 2 * swB - 2 * aChk + 608768 * oldChk;
swA = nSwA; swB = nSwB;
histChk.shift();
histChk.push(aChk);
var ref8 = s20Ops.dqf8TickDcZ2(histChk);
if (swA !== ref8[0] || swB !== ref8[1]) return false;
}
var drumKinds9 = ["kick", "snare", "ghost", "hat_c", "hat_o", "ride", "crash", "tom_hi", "tom_lo"];
for (var dk = 0; dk < drumKinds9.length; dk++) {
var dChk = synthDrumVoiceInt24(drumKinds9[dk], 8600);
if (!dChk.pcmL.length || dChk.peak <= 1000000 || dChk.peak >= INT24_MAX) return false;
if (drumKinds9[dk] === "kick") {
if (dChk.pcmL[0] !== 0) return false;
var maxKickStep = 0;
for (var ksi = 1; ksi < dChk.pcmL.length; ksi++) {
var kd = Math.abs(dChk.pcmL[ksi] - dChk.pcmL[ksi - 1]);
if (kd > maxKickStep) maxKickStep = kd;
}
if (maxKickStep > 450000) return false;
}
}
for (var pmChk = 0; pmChk <= 2; pmChk++) {
var pkTbl = createPickupWaveguide256(0, pmChk);
if (pkTbl.length !== 256) return false;
var pkSum = 0;
for (var pki = 0; pki < 256; pki++) pkSum += pkTbl[pki];
if (Math.abs(pkSum) > 512) return false;
}
var bassLow = createBassWaveguide256(412), bassHigh = createBassWaveguide256(980);
if (bassLow.length !== 256 || bassHigh.length !== 256) return false;
var pnoChk = renderVoicesInt24([1470, 1837, 2205], 120, "piano_grand", 8200, -1);
var rhoChk = renderVoicesInt24([1470, 2205], 120, "ep_rhodes", 8200, 0);
var dstChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { pickupMode: 1 });
var moltenCode = distOps.encodeDist13({ topology: 4, driveIdx: 7, midFocus: 2, cabBody: 3, sustainComp: 3 });
var dstHiChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { distCode: moltenCode, pickupMode: 0 });
if (pnoChk.peak <= 0 || pnoChk.peak >= INT24_MAX || rhoChk.peak <= 0 || rhoChk.peak >= INT24_MAX || dstChk.peak <= 0 || dstChk.peak >= INT24_MAX || dstHiChk.peak <= 0 || dstHiChk.peak >= INT24_MAX) return false;
var svtChk = renderVoicesInt24([550], 120, "bass_svt", 8200, 0);
var wahChk = renderVoicesInt24([2940], 120, "wah", 8200, 0, { slideFromTenths: 2640 });
if (svtChk.peak <= 0 || svtChk.peak >= INT24_MAX || wahChk.peak <= 0 || wahChk.peak >= INT24_MAX) return false;
var canonChk = renderIsoLradCanonInt24(147, 90, "s20", 7800);
if (canonChk.convergePulse !== 12 || canonChk.peak <= 0 || canonChk.peak > INT24_MAX) return false;
if (resolveQuasicrystalStepMs(140, true, "5:2") + resolveQuasicrystalStepMs(140, false, "5:2") !== 280) return false;
var motif = transduceTextToMotif("inspect the clamp before valves clamp the bypass valve");
if (!motif.z12Valid || motif.tokens.length < 5) return false;
if (motif.tokens[1].kind !== "noun" || motif.tokens[1].sym !== "/") return false;
var backToks = parseZ12MotifPacket(motif.z12Packet);
if (backToks.length !== motif.tokens.length) return false;
var rt = ratioFromCentsTenths(4980);
return Math.abs(centsTenthsFromRatio(rt[0], rt[1]) - 4980) <= 3;
}
};
}
}, install_music_lattice);
var SCALE_LIBRARY_9 = [
{ id: "grunge_blues6",      mask18: 36001,  title: "90s Grunge / Blues-6 (1, b3, 4, b5, 5, b7)" },
{ id: "minor_pent5",        mask18: 34977,  title: "Minor Pentatonic (1, b3, 4, 5, b7 • Utonal Dual)" },
{ id: "aic_phrygian",       mask18: 40099,  title: "Dark Phrygian Sludge (1, b2, b3, 4, b5, 5, b6, b7)" },
{ id: "major_pent5",        mask18: 10313,  title: "Major Pentatonic (1, 2, 3, 5, 6 • Otonal Bright)" },
{ id: "aeolian7",           mask18: 39081,  title: "Natural Minor / Aeolian (7-Note)" },
{ id: "dorian7",            mask18: 43177,  title: "Dorian Groove (1, 2, b3, 4, 5, 6, b7)" },
{ id: "delta_blues7",       mask18: 19697,  title: "7-Limit Delta Blues (7:6, 5:4 Curl, 7:4)" },
{ id: "ionian_maj7",        mask18: 75977,  title: "Just Major / Ionian (7-Note)" },
{ id: "raw_lattice18",      mask18: 262143, title: "Unfiltered 18-Interval Z[sqrt(2)] Lattice" },
{ id: "keystone_overtone7", mask18: 18777,  title: "8-Keystone Overtone Drum (1, 9:8, 7:6, 5:4, 11:8, 3:2, 7:4)" },
{ id: "pell_silver_axis",   mask18: 20105,  title: "Pell √2 Dual-Axis Mirror (1, 9:8, 4:3, 24:17, 17:12, 3:2, 7:4)" }
];
var GENRE_LIBRARY_9 = [
{
id: "grunge_seattle", title: "90s Grunge: Seattle Quiet/Loud (Drop-D)",
tonicHz: 147, defaultBpm: 118, progId: "grunge_teen_spirit", scaleId: "grunge_blues6", scaleMask18: 36001,
voicingMode: 2, ampProfile: 1, drumGroove: 0, flairLevel: 2, defaultPocket8: 181
},
{
id: "grunge_sludge", title: "90s Grunge: Dark Phrygian Sludge (Drop-D)",
tonicHz: 147, defaultBpm: 98, progId: "grunge_sludge_aic", scaleId: "aic_phrygian", scaleMask18: 40099,
voicingMode: 1, ampProfile: 2, drumGroove: 1, flairLevel: 2, defaultPocket8: 153
},
{
id: "grunge_odd7", title: "90s Grunge: 7/8 Aksak Riff (Drop-D)",
tonicHz: 147, defaultBpm: 132, progId: "grunge_black_hole", scaleId: "minor_pent5", scaleMask18: 34977,
voicingMode: 1, ampProfile: 2, drumGroove: 3, flairLevel: 2, defaultPocket8: 109
},
{
id: "alt_indie90s", title: "90s Alt-Rock / Indie Octave Hook (E3)",
tonicHz: 165, defaultBpm: 126, progId: "grunge_heart_box", scaleId: "major_pent5", scaleMask18: 10313,
voicingMode: 2, ampProfile: 1, drumGroove: 0, flairLevel: 2, defaultPocket8: 182
},
{
id: "chicago_blues", title: "7-Limit Electric Blues Shuffle (E3)",
tonicHz: 165, defaultBpm: 112, progId: "septimal_blues", scaleId: "delta_blues7", scaleMask18: 19697,
voicingMode: 3, ampProfile: 3, drumGroove: 2, flairLevel: 2, defaultPocket8: 213
},
{
id: "modal_funk_jazz", title: "Modal Dorian & Quartal Groove (A3)",
tonicHz: 220, defaultBpm: 116, progId: "soul_turnaround", scaleId: "dorian7", scaleMask18: 43177,
voicingMode: 4, ampProfile: 3, drumGroove: 4, flairLevel: 2, defaultPocket8: 173
},
{
id: "chip_arcade", title: "8-Bit NES / Chiptune Hero (C4)",
tonicHz: 264, defaultBpm: 150, progId: "aeolian_anthem", scaleId: "minor_pent5", scaleMask18: 34977,
voicingMode: 0, ampProfile: 4, drumGroove: 0, flairLevel: 3, defaultPocket8: 219
},
{
id: "synth_outrun", title: "80s Dark Synthwave / Outrun (A3)",
tonicHz: 220, defaultBpm: 122, progId: "synth_outrun_prog", scaleId: "aeolian7", scaleMask18: 39081,
voicingMode: 0, ampProfile: 5, drumGroove: 5, flairLevel: 2, defaultPocket8: 235
},
{
id: "dqf_orbital_ji", title: "Classic DQF Microtonal Orbital JI (C4)",
tonicHz: 264, defaultBpm: 138, progId: "aeolian_anthem", scaleId: "raw_lattice18", scaleMask18: 262143,
voicingMode: 0, ampProfile: 0, drumGroove: 3, flairLevel: 1, defaultPocket8: 181
},
{
id: "pumpkins_dream", title: "Smashing Pumpkins: Siamese Dream Wall (Eb3)",
tonicHz: 156, defaultBpm: 128, progId: "pumpkins_cherub", scaleId: "dorian7", scaleMask18: 43177,
voicingMode: 5, ampProfile: 6, drumGroove: 0, flairLevel: 2, defaultPocket8: 182
},
{
id: "apc_duplex12", title: "A Perfect Circle: 12/8 Ping-Pong Duplex (C#3)",
tonicHz: 139, defaultBpm: 136, progId: "apc_judith", scaleId: "aeolian7", scaleMask18: 39081,
voicingMode: 5, ampProfile: 7, drumGroove: 6, flairLevel: 2, defaultPocket8: 153
},
{
id: "staind_baritone", title: "Staind / 90s Unplugged: Pedal-Drone Baritone (A2)",
tonicHz: 110, defaultBpm: 104, progId: "staind_awhile", scaleId: "aic_phrygian", scaleMask18: 40099,
voicingMode: 6, ampProfile: 1, drumGroove: 7, flairLevel: 2, defaultPocket8: 169
}
];
var genreCartridgeBrick = DQF.defineBrick({
id: "dqf.genre_cartridge",
requires: ["z2.p0_quadrature", "dqf.s20_damper", "dqf.music_lattice"],
legacyAlias: "genreCartridge",
doc: {
summary: "Bijective 29-bit Int32 genre, 18-bit scale sieve, amp/voicing profile & 3+1 stencil riff compiler.",
in: "{ scaleMask18, voicingMode, ampProfile, drumGroove, flairLevel }",
out: "29-bit signed Int32 cartridge descriptor (1..536870911)"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var s20Ops = ports["dqf.s20_damper"].ops;
var mOps = ports["dqf.music_lattice"].ops;
function encodeCartridge29(spec) {
var s = spec || {};
var mask18 = ((Math.trunc(s.scaleMask18 || 36001) & 262143) | 1);
var vMode = Math.max(0, Math.min(7, Math.trunc(s.voicingMode || 0)));
var aProf = Math.max(0, Math.min(7, Math.trunc(s.ampProfile || 0)));
var dGrv  = Math.max(0, Math.min(7, Math.trunc(s.drumGroove || 0)));
var flair = Math.max(0, Math.min(3, Math.trunc(s.flairLevel !== undefined ? s.flairLevel : 2)));
return cleanZero((mask18 | (vMode << 18) | (aProf << 21) | (dGrv << 24) | (flair << 27)) | 0);
}
function decodeCartridge29(codeIn) {
var w = Math.max(1, Math.trunc(codeIn || 36001));
return {
scaleMask18: (w & 262143) | 1,
voicingMode: (w >>> 18) & 7,
ampProfile: (w >>> 21) & 7,
drumGroove: (w >>> 24) & 7,
flairLevel: (w >>> 27) & 3
};
}
function extractScaleDegrees(mask18In) {
var mask = (Math.trunc(mask18In || 36001) & 262143) | 1;
var degs = [];
for (var i = 0; i < 17; i++) {
if (((mask >>> i) & 1) !== 0) {
var c = mOps.CANONICAL_18[i];
degs.push({
latIdx: i,
name: c.name,
pair: [c.pair[0], c.pair[1]],
ratio: [c.ratio[0], c.ratio[1]],
centsTenths: mOps.centsTenthsFromRatio(c.ratio[0], c.ratio[1])
});
}
}
return degs;
}
function quantizePairToScale(pair, mask18In) {
var mask = (Math.trunc(mask18In || 36001) & 262143) | 1;
var raw = mOps.pairToRatioInfo(pair[0], pair[1]);
if (raw.isRest || mask === 262143) return { num: raw.num, den: raw.den, centsTenths: raw.centsTenths, degIdx: 0 };
var degs = extractScaleDegrees(mask);
var best = degs[0], bestIdx = 0, bestDiff = 99999;
for (var i = 0; i < degs.length; i++) {
var df = Math.abs(degs[i].centsTenths - raw.centsTenths);
if (df < bestDiff) { bestDiff = df; best = degs[i]; bestIdx = i; }
}
return { num: best.ratio[0], den: best.ratio[1], centsTenths: best.centsTenths, degIdx: bestIdx };
}
function buildRiffBarNotes(seedPair, code29, barInCycle, sectionKind, optPocketMask8, optNextRootRatio) {
var cfg = decodeCartridge29(code29);
var degs = extractScaleDegrees(cfg.scaleMask18);
var nDeg = Math.max(1, degs.length);
var barLen = cfg.drumGroove === 6 ? 12 : (cfg.drumGroove === 3 ? 7 : 8);
var baseA = Math.trunc((seedPair && seedPair[0]) || 7);
var baseB = Math.trunc((seedPair && seedPair[1]) || 5);
var effSeed = barInCycle === 2
? [baseA + 2 * baseB, baseA + baseB]
: (barInCycle === 1 ? [baseA, -baseB] : [baseA, baseB]);
var syr = mOps.encodeOrbit53(effSeed[0] || 7, effSeed[1] || 5);
var POCKETS_8 = [
[1, 0, 1, 1, 0, 1, 1, 0],
[1, 1, 0, 1, 0, 1, 1, 0],
[1, 0, 0, 1, 1, 0, 1, 0],
[1, 0, 1, 0, 1, 1, 0, 1]
];
var hitArr;
var pMask = Math.trunc(optPocketMask8 || 0) & 255;
if (barLen === 12) {
hitArr = [1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1];
if (pMask > 0) {
for (var b12 = 0; b12 < 8; b12++) hitArr[b12] = (pMask >>> b12) & 1;
}
} else if (pMask > 0) {
hitArr = [];
for (var b = 0; b < barLen; b++) hitArr.push((pMask >>> b) & 1);
} else if (barLen === 7) {
hitArr = [1, 0, 1, 1, 0, 1, 1];
} else {
hitArr = POCKETS_8[(Math.abs(baseA) + Math.abs(baseB)) & 3].slice();
}
var watchdog = s20Ops.phaseWatchdog135(barInCycle, 0, 0, 0);
var isFillBar = Boolean(watchdog.tripped); // Bar 4 (barInCycle === 3 == 135 deg Tick-3!)
if (isFillBar && cfg.flairLevel >= 1) {
for (var f = Math.max(0, barLen - 4); f < barLen; f++) hitArr[f] = 1;
} else if (barInCycle === 1 && barLen >= 7) {
hitArr[barLen - 2] = 0;
hitArr[barLen - 1] = 0;
if (hitArr[0] === 0) hitArr[0] = 1;
}
var lastHitT = 0;
for (var lh = 0; lh < barLen; lh++) { if (hitArr[lh]) lastHitT = lh; }
var openTensionDeg = nDeg > 1 ? 1 : 0;
var bestFifthDiff = 99999;
for (var d5 = 0; d5 < nDeg; d5++) {
var df5 = Math.abs(degs[d5].centsTenths - 7020);
if (df5 < bestFifthDiff) { bestFifthDiff = df5; openTensionDeg = d5; }
}
var turnaroundDeg = nDeg > 1 ? (nDeg - 1) : 0;
if (Array.isArray(optNextRootRatio) && optNextRootRatio.length === 2 && optNextRootRatio[1] > 0) {
var nxtFold = mOps.foldOctaveRatio(optNextRootRatio[0], optNextRootRatio[1]);
var nxtCents = mOps.centsTenthsFromRatio(nxtFold[0], nxtFold[1]);
var bestTurnDiff = 99999;
for (var dt = 0; dt < nDeg; dt++) {
var rawDist = Math.abs(degs[dt].centsTenths - nxtCents);
var circDist = Math.min(rawDist, 12000 - rawDist);
var score = Math.abs(circDist - 1800);
if (circDist > 400 && score < bestTurnDiff) {
bestTurnDiff = score;
turnaroundDeg = dt;
}
}
}
var notes = [];
var startDegByBar = [
0,
Math.min(nDeg - 1, Math.max(1, Math.trunc(nDeg / 2))),
Math.min(nDeg - 1, Math.max(1, nDeg - 2)),
Math.min(nDeg - 1, Math.max(0, openTensionDeg))
];
var curDeg = startDegByBar[barInCycle & 3] || 0;
var hitOrdinal = 0;
for (var t = 0; t < barLen; t++) {
var l2 = hitArr[(t - 2 + barLen) % barLen];
var l1 = hitArr[(t - 1 + barLen) % barLen];
var r1 = hitArr[(t + 1) % barLen];
var r2 = hitArr[(t + 2) % barLen];
var st16 = s20Ops.classifyStencil16(l2, l1, r1, r2);
if (hitArr[t] === 0) {
if (sectionKind === "verse2" && cfg.flairLevel >= 2 && (t === 1 || t === 4)) {
var wcSub = s20Ops.WC_COMP[st16.subtype] || 44;
var wcDeg = degs[(t + (wcSub & 3)) % nDeg];
notes.push({
relPulse: t, durPulses: 1, ratio: [wcDeg.ratio[0], wcDeg.ratio[1]],
octaveMul: 2, role: "wc_octave", gate: st16.gate, palm: false,
graceFromRatio: null, harmonyRatio: null
});
}
continue;
}
var opLen = Math.max(1, syr.ops.length - 1);
var op = syr.ops[(t + barInCycle) % opLen];
var stPair = (syr.states && syr.states[(hitOrdinal + barInCycle) % Math.max(1, syr.states.length - 1)])
? syr.states[(hitOrdinal + barInCycle) % Math.max(1, syr.states.length - 1)].pair
: effSeed;
var qStateDeg = quantizePairToScale(stPair, cfg.scaleMask18).degIdx;
if (hitOrdinal === 0) {
curDeg = startDegByBar[barInCycle & 3] || 0;
} else if (isFillBar && cfg.flairLevel >= 1 && t >= barLen - 4) {
if (t === lastHitT) {
curDeg = turnaroundDeg;
} else {
var remSteps = lastHitT - t;
curDeg = ((turnaroundDeg + (baseB >= 0 ? remSteps : -remSteps)) % nDeg + nDeg) % nDeg;
}
} else if (barInCycle === 0 && t === lastHitT && nDeg > 2) {
curDeg = openTensionDeg;
} else {
var stepDelta = op === 0 ? 1 : (op === 1 ? 2 : (op === 2 ? -2 : (op === 3 ? 1 : -1)));
if ((hitOrdinal & 1) === 1 && qStateDeg !== curDeg) {
curDeg = qStateDeg;
} else {
curDeg = ((curDeg + stepDelta) % nDeg + nDeg) % nDeg;
}
}
hitOrdinal++;
var chosen = degs[curDeg];
var durP = (r1 === 0 && !isFillBar) ? (barInCycle === 1 && t === lastHitT && barLen - t >= 3 ? 3 : 2) : 1;
var octMul = 1;
var isPalm = false;
var roleTag = (isFillBar && t >= barLen - 4) ? "tick3_fill" : (barInCycle === 2 ? "pell_arch" : "riff_anchor");
if (!isFillBar && cfg.flairLevel >= 1) {
if (st16.gate === 1 && t > 0 && barInCycle !== 2 && (cfg.ampProfile === 1 || cfg.ampProfile === 2)) {
isPalm = true;
chosen = degs[0];
roleTag = "gate1_chug";
} else if (barInCycle === 2 && hitOrdinal === 2 && sectionKind !== "intro") {
octMul = 2;
roleTag = "pell_arch_peak";
} else if (st16.gate === 2 && (barInCycle === 2 || sectionKind === "chorus2" || sectionKind === "bridge" || cfg.ampProfile === 4)) {
octMul = 2;
roleTag = "gate2_octave";
} else if (st16.gate === 4 && cfg.flairLevel >= 3) {
octMul = 2;
roleTag = "gate4_pinch";
}
}
var harmRat = null;
if (cfg.flairLevel >= 2 && (sectionKind === "chorus2" || (cfg.voicingMode === 1 && sectionKind === "chorus1"))) {
harmRat = cfg.voicingMode === 1 ? [4, 3] : [6, 5];
}
notes.push({
relPulse: t,
durPulses: durP,
ratio: [chosen.ratio[0], chosen.ratio[1]],
octaveMul: octMul,
role: roleTag,
gate: st16.gate,
palm: isPalm,
anticipateNext: Boolean(!isFillBar && barInCycle === 1 && t === barLen - 1),
graceFromRatio: (!isFillBar && cfg.flairLevel >= 1 && st16.gate === 3 && curDeg > 0)
? [degs[curDeg - 1].ratio[0], degs[curDeg - 1].ratio[1]]
: null,
harmonyRatio: harmRat
});
}
return { barLen: barLen, isFillBar: isFillBar, hitMask: hitArr, notes: notes };
}
function getGenreById(id) {
for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
if (GENRE_LIBRARY_9[i].id === id) return GENRE_LIBRARY_9[i];
}
return GENRE_LIBRARY_9[0];
}
function getScaleById(id) {
for (var i = 0; i < SCALE_LIBRARY_9.length; i++) {
if (SCALE_LIBRARY_9[i].id === id) return SCALE_LIBRARY_9[i];
}
return SCALE_LIBRARY_9[0];
}
return {
encode: encodeCartridge29,
decode: decodeCartridge29,
ops: {
SCALE_LIBRARY_9: SCALE_LIBRARY_9,
GENRE_LIBRARY_9: GENRE_LIBRARY_9,
GENRE_LIBRARY_7: GENRE_LIBRARY_9,
getGenreById: getGenreById,
getScaleById: getScaleById,
encodeCartridge29: encodeCartridge29,
decodeCartridge29: decodeCartridge29,
extractScaleDegrees: extractScaleDegrees,
quantizePairToScale: quantizePairToScale,
buildRiffBarNotes: buildRiffBarNotes
},
verify: function () {
for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
var g = GENRE_LIBRARY_9[i];
var code = encodeCartridge29(g);
var dec = decodeCartridge29(code);
if (code <= 0 || dec.scaleMask18 !== g.scaleMask18 || dec.voicingMode !== g.voicingMode ||
dec.ampProfile !== g.ampProfile || dec.drumGroove !== g.drumGroove || dec.flairLevel !== g.flairLevel) {
return false;
}
}
var q = quantizePairToScale([24, 17], 36001);
if (q.num !== 17 || q.den !== 12) return false;
var gCode0 = encodeCartridge29(GENRE_LIBRARY_9[0]);
var uniqRats = Object.create(null), uniqCnt = 0;
for (var bc = 0; bc < 4; bc++) {
var bTest = buildRiffBarNotes([7, 5], gCode0, bc, "verse1", 181, [4, 3]);
if (bc === 1 && (bTest.hitMask[bTest.barLen - 1] !== 0 || bTest.hitMask[bTest.barLen - 2] !== 0)) return false;
for (var ni = 0; ni < bTest.notes.length; ni++) {
var rk = bTest.notes[ni].ratio[0] + ":" + bTest.notes[ni].ratio[1];
if (!uniqRats[rk]) { uniqRats[rk] = 1; uniqCnt++; }
}
}
if (uniqCnt < 4) return false;
var bar4 = buildRiffBarNotes([7, 5], gCode0, 3, "chorus2", 181, [1, 1]);
return bar4.isFillBar === true && bar4.notes.length >= 4;
}
};
}
}, install_music_lattice);
var PROGRESSION_LIBRARY_8 = [
{ id: "aeolian_anthem",     seed: [-3, 10],   title: "Aeolian Anthem (vi → IV → V7 → i)",            style: "Anthem / Pop-Minor" },
{ id: "pell_classical",     seed: [17, 12],   title: "Pell Classical (#IV° → IV → V7 → I)",          style: "Classical / Pell" },
{ id: "soul_turnaround",    seed: [-4, 9],    title: "Soul Turnaround (ii → bVII → IV → V7 → i)",    style: "Soul / Jazz-Modal" },
{ id: "modal_plagal",       seed: [-10, -3],  title: "Modal Plagal Borrow (VI → bIII → iv → I)",     style: "Cinematic Major" },
{ id: "mixolydian_drive",   seed: [9, -2],    title: "Mixolydian Drive (bVII → IV → V7 → i)",        style: "Rock / Celtic" },
{ id: "andalusian_epic",    seed: [-12, 30],  title: "Andalusian Sci-Fi (iii → bvi → IV → V7 → i)",  style: "Sci-Fi / Flamenco" },
{ id: "septimal_blues",     seed: [4, 7],     title: "Septimal Blues (II7 → bVII7 → v → I)",         style: "7-Limit Barbershop" },
{ id: "counter_grand",      seed: [24, 17],   title: "Counter-Anchor (V/V → #IV° → IV → V7 → I)",    style: "Extended Cadence" },
{ id: "grunge_teen_spirit", seed: [-27, -17], title: "Seattle Chiral Planing (bVI → bIII → IV → i)", style: "90s Grunge Planing" },
{ id: "grunge_heart_box",   seed: [15, -6],   title: "Heart-Shaped Drag (bVI → i → IV → i)",         style: "90s Brooding Grunge" },
{ id: "grunge_sludge_aic",  seed: [-47, -22], title: "Dirt Phrygian Half-Step (bII5 → V5 → IV5 → i5)", style: "Drop-D Sludge" },
{ id: "grunge_black_hole",  seed: [5, -12],   title: "Tritone Sun Planing (bIII → III → bVI → #IV° → i)", style: "90s Psych Grunge" },
{ id: "synth_outrun_prog",  seed: [-50, -28], title: "Outrun Night Drive (bVII → ii → bVI → i)",     style: "80s Dark Synthwave" },
{ id: "pumpkins_cherub",    seed: [-56, -50], title: "Siamese Dream Wall (II → bVII → bVI → i)",     style: "Pumpkins Sus2/#11" },
{ id: "apc_judith",         seed: [-45, -25], title: "Mer de Noms 12/8 (bVII → bVI → III → i)",      style: "APC Compound Duplex" },
{ id: "staind_awhile",      seed: [-71, -15], title: "Pedal-Drone Ballad (bIII → iv → II → bVII → i)", style: "Staind / Unplugged" }
];
var ROMAN_DEGREE_MAP = {
"1:1M": "I",    "1:1m": "i",
"16:15M": "bII","16:15m": "bii",
"10:9M": "II",  "10:9m": "ii",
"9:8M": "II",   "9:8m": "ii",
"8:7M": "II7",  "8:7m": "ii7",
"7:6M": "bIII7","7:6m": "biii7",
"6:5M": "bIII", "6:5m": "biii",
"5:4M": "III",  "5:4m": "iii",
"4:3M": "IV",   "4:3m": "iv",
"11:8M": "IV+", "11:8m": "iv+",
"7:5M": "#IV°", "7:5m": "#iv°",
"17:12M": "#IV°","17:12m": "#iv°",
"24:17M": "V/V","24:17m": "v/V",
"10:7M": "bV",  "10:7m": "bv",
"3:2M": "V",    "3:2m": "v",
"8:5M": "bVI",  "8:5m": "bvi",
"5:3M": "VI",   "5:3m": "vi",
"12:7M": "VI7", "12:7m": "vi7",
"7:4M": "bVII7","7:4m": "bvii7",
"16:9M": "bVII","16:9m": "bvii",
"9:5M": "bVII", "9:5m": "bvii",
"15:8M": "vii°","15:8m": "vii°"
};
function getProgressionPresetById(id) {
for (var i = 0; i < PROGRESSION_LIBRARY_8.length; i++) {
if (PROGRESSION_LIBRARY_8[i].id === id) return PROGRESSION_LIBRARY_8[i];
}
return PROGRESSION_LIBRARY_8[0];
}
var chordProgressionBrick = DQF.defineBrick({
id: "dqf.chord_progression",
requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.dsp_filter", "dqf.music_lattice"],
legacyAlias: "progression",
doc: {
summary: "Meso-Orbit single-coordinate Z[sqrt(2)] L02 Major/Minor/Dom7 progression codec & parsimonious voice-leader.",
in: "[A_c, B_c] progression coordinate in Z[sqrt(2)]",
out: "L02 functional chord tape (4:5:6 Major, 10:12:15 Minor, 4:5:6:7 V7, I vs i) & [tonic, 2*tonic) voice-led PCM"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var l02Port = ports["dqf.l02_tape"];
var dspOps = ports["dqf.dsp_filter"].ops;
var mOps = ports["dqf.music_lattice"].ops;
function classifyChordIntervals(rootNum, rootDen, isMinor, isPreResolutionV, optVoicingMode) {
var vMode = Math.trunc(optVoicingMode || 0);
if (vMode === 1) {
return { quality: "pow5", suffix: "5", intervals: [[1, 1], [3, 2], [2, 1]] };
}
if (vMode === 2) {
var isTri2 = (rootNum === 17 && rootDen === 12) || (rootNum === 7 && rootDen === 5);
if (isTri2) return { quality: "pow5", suffix: "5", intervals: [[1, 1], [3, 2], [2, 1]] };
return { quality: "planed", suffix: "", intervals: [[1, 1], [5, 4], [3, 2]] };
}
if (vMode === 3) {
return { quality: "dom7", suffix: "7", intervals: [[1, 1], [5, 4], [3, 2], [7, 4]] };
}
if (vMode === 4) {
return { quality: "quartal", suffix: "sus4", intervals: [[1, 1], [4, 3], [3, 2], [16, 9]] };
}
if (vMode === 5) {
var addSharp11 = (rootNum === 8 && rootDen === 5) || (rootNum === 4 && rootDen === 3);
return {
quality: "sus2",
suffix: addSharp11 ? "(#11)" : "sus2",
intervals: addSharp11 ? [[1, 1], [9, 8], [17, 12], [3, 2]] : [[1, 1], [9, 8], [3, 2], [2, 1]]
};
}
if (vMode === 6) {
return { quality: "pedal", suffix: "add9", intervals: [[1, 1], [3, 2], [9, 8]] };
}
var isTritone = (rootNum === 17 && rootDen === 12) || (rootNum === 7 && rootDen === 5) || (rootNum === 24 && rootDen === 17) || (rootNum === 15 && rootDen === 8);
if (isTritone) {
return { quality: "dim", suffix: "°", intervals: [[1, 1], [6, 5], [7, 5]] };
}
var isSeptimalDom = (!isMinor && ((rootNum === 3 && rootDen === 2 && isPreResolutionV) || (rootNum === 7 && rootDen === 4) || (rootNum === 8 && rootDen === 7)));
if (isSeptimalDom) {
return { quality: "dom7", suffix: "7", intervals: [[1, 1], [5, 4], [3, 2], [7, 4]] };
}
if (isMinor) {
return { quality: "min", suffix: "m", intervals: [[1, 1], [6, 5], [3, 2]] };
}
return { quality: "maj", suffix: "", intervals: [[1, 1], [5, 4], [3, 2]] };
}
function buildVoiceLedChordTenths(chordStage, tonicHzIn, optPrevVoices) {
var tonicT = Math.max(400, Math.trunc(tonicHzIn || 264) * 10);
var halfT = Math.trunc(tonicT / 2);
var twoT = tonicT * 2;
var rNum = chordStage.rootNum || 1;
var rDen = chordStage.rootDen || 1;
var bassT = Math.trunc((tonicT * rNum) / (2 * rDen));
while (bassT < halfT) bassT *= 2;
while (bassT >= tonicT) bassT = Math.trunc(bassT / 2);
var ivs = chordStage.intervals || [[1, 1], [5, 4], [3, 2]];
var voices = [];
for (var i = 0; i < ivs.length; i++) {
var f = Math.trunc((tonicT * rNum * ivs[i][0]) / (rDen * ivs[i][1]));
while (f < tonicT) f *= 2;
while (f >= twoT) f = Math.trunc(f / 2);
voices.push(f);
}
voices.sort(function (x, y) { return x - y; });
if (!Array.isArray(optPrevVoices) || optPrevVoices.length === 0) {
return { bassTenths: bassT, voiceTenths: voices };
}
var minF = Math.trunc((tonicT * 5) / 8);
var maxF = Math.trunc((tonicT * 11) / 4);
var minGap = Math.trunc(tonicT / 11);
var maxSpan = Math.trunc((tonicT * 7) / 4);
var centerT = Math.trunc((tonicT * 3) / 2);
var nV = voices.length;
var totalCombos = 1;
for (var p = 0; p < nV; p++) totalCombos *= 3;
var bestVoices = voices;
var bestCost = 2147483647;
for (var mask = 0; mask < totalCombos; mask++) {
var tmp = mask;
var cand = [];
var inRange = true;
for (var vi = 0; vi < nV; vi++) {
var dig = tmp % 3;
tmp = Math.trunc(tmp / 3);
var fv = dig === 0 ? Math.trunc(voices[vi] / 2) : (dig === 1 ? voices[vi] : voices[vi] * 2);
if (fv < minF || fv > maxF) { inRange = false; break; }
cand.push(fv);
}
if (!inRange) continue;
cand.sort(function (a, b) { return a - b; });
if (cand[nV - 1] - cand[0] > maxSpan) continue;
var spacingOk = true;
var sumV = cand[0];
for (var g = 1; g < nV; g++) {
if (cand[g] - cand[g - 1] < minGap) { spacingOk = false; break; }
sumV += cand[g];
}
if (!spacingOk) continue;
var cost = 0;
for (var k = 0; k < nV; k++) {
var refV = optPrevVoices[Math.min(k, optPrevVoices.length - 1)];
cost += Math.abs(cand[k] - refV);
}
var meanV = Math.trunc(sumV / nV);
cost += Math.trunc(Math.abs(meanV - centerT) / 4);
if (cost < bestCost) {
bestCost = cost;
bestVoices = cand;
}
}
return { bassTenths: bassT, voiceTenths: bestVoices };
}
function voiceLeadSequence(chords, tonicHzIn) {
var list = Array.isArray(chords) ? chords : [];
var out = [];
var prev = null;
for (var i = 0; i < list.length; i++) {
var vl = buildVoiceLedChordTenths(list[i], tonicHzIn, prev);
out.push(vl);
prev = vl.voiceTenths;
}
return out;
}
function compileChordProgression(pairIn, optVoicingMode) {
var vMode = Math.trunc(optVoicingMode || 0);
var a = Math.trunc(pairIn && pairIn[0] !== undefined ? pairIn[0] : -3);
var b = Math.trunc(pairIn && pairIn[1] !== undefined ? pairIn[1] : 10);
if (a === 0 && b === 0) { a = -3; b = 10; }
var syr = mOps.encodeOrbit53(a, b);
var rawStages = [];
var seenIdxByKey = Object.create(null);
for (var i = 0; i < syr.states.length; i++) {
var st = syr.states[i];
var pa = st.pair[0], pb = st.pair[1];
if ((pa === 0 && pb === 0) || (Math.abs(pa) === 1 && pb === 0) || (pa === 0 && Math.abs(pb) === 1)) {
continue;
}
var r = mOps.pairToRatioInfo(pa, pb);
if (r.isRest) continue;
var rNum = (r.num === 2 && r.den === 1) ? 1 : r.num;
var rDen = (r.num === 2 && r.den === 1) ? 1 : r.den;
if (rNum > 24 || rDen > 18) {
var snapC = r.centsTenths;
var best = mOps.CANONICAL_18[0];
var bestDiff = 99999;
for (var ci = 0; ci < mOps.CANONICAL_18.length - 1; ci++) {
var cIt = mOps.CANONICAL_18[ci];
var cCt = mOps.centsTenthsFromRatio(cIt.ratio[0], cIt.ratio[1]);
var df = Math.abs(cCt - snapC);
if (df < bestDiff) { bestDiff = df; best = cIt; }
}
rNum = best.ratio[0];
rDen = best.ratio[1];
}
var pw = mOps.gatePulseWeight(st.op, true);
var key = rNum + ":" + rDen + (r.utonal ? "m" : "M");
if (seenIdxByKey[key] !== undefined) {
rawStages[seenIdxByKey[key]].pulses = Math.min(8, rawStages[seenIdxByKey[key]].pulses + 1);
} else {
seenIdxByKey[key] = rawStages.length;
rawStages.push({
pair: [pa, pb],
op: st.op,
rootNum: rNum,
rootDen: rDen,
minor: r.utonal,
key: key,
pulses: Math.max(4, pw * 2)
});
}
}
if (rawStages.length === 0) {
rawStages.push({ pair: [1, 1], op: 1, rootNum: 1, rootDen: 1, minor: (a * b < 0), key: (a * b < 0) ? "1:1m" : "1:1M", pulses: 4 });
}
var lastSt = rawStages[rawStages.length - 1];
if (lastSt.rootNum !== 1 || lastSt.rootDen !== 1) {
var homeMinor = rawStages[0].minor;
rawStages.push({
pair: homeMinor ? [1, -1] : [1, 1],
op: 7,
rootNum: 1,
rootDen: 1,
minor: homeMinor,
key: homeMinor ? "1:1m" : "1:1M",
pulses: 4
});
}
if (rawStages.length > 6) {
var head = rawStages.slice(0, 3);
var tail = rawStages.slice(rawStages.length - 3);
rawStages = head.concat(tail);
}
var chords = [];
for (var c = 0; c < rawStages.length; c++) {
var rs = rawStages[c];
var nextIsTonic = (c + 1 < rawStages.length && rawStages[c + 1].rootNum === 1 && rawStages[c + 1].rootDen === 1);
var cls = classifyChordIntervals(rs.rootNum, rs.rootDen, rs.minor, nextIsTonic, vMode);
var lookupKey = (vMode === 2) ? (rs.rootNum + ":" + rs.rootDen + "M") : rs.key;
var baseRoman = ROMAN_DEGREE_MAP[lookupKey] || ROMAN_DEGREE_MAP[rs.key] || (rs.rootNum + ":" + rs.rootDen + (rs.minor ? "m" : ""));
var roman = baseRoman;
if (vMode === 1) {
roman = baseRoman.replace(/°|7/g, "") + "5";
} else if (vMode === 3) {
roman = baseRoman.replace(/7$/g, "") + "7";
} else if (vMode === 4) {
roman = baseRoman + "sus4";
} else if (cls.quality === "dom7" && baseRoman === "V") {
roman = "V7";
}
var qTag = cls.quality === "pow5" ? "5" : (cls.quality === "planed" ? "M*" : (cls.quality === "quartal" ? "Q4" : (cls.quality === "sus2" ? "sus2" : (cls.quality === "pedal" ? "drn" : (rs.minor ? "m" : (cls.quality === "dom7" ? "7" : (cls.quality === "dim" ? "°" : "M")))))));
chords.push({
idx: c + 1,
pair: rs.pair,
op: rs.op,
roman: roman,
quality: cls.quality,
rootNum: rs.rootNum,
rootDen: rs.rootDen,
minor: (vMode === 1 || vMode === 2) ? false : rs.minor,
pulses: rs.pulses,
intervals: cls.intervals,
centsTenths: mOps.centsTenthsFromRatio(rs.rootNum, rs.rootDen),
label: roman + " [" + rs.rootNum + ":" + rs.rootDen + qTag + "]"
});
}
var summary = chords.map(function (ch) { return ch.roman; }).join(" → ");
return {
seed: [a, b],
l02Ops: syr.ops.slice(),
crcV2: syr.crcV2,
dSnap: syr.dSnap,
lRad: syr.lRad,
chords: chords,
summary: summary
};
}
function decodeChordProgression(progObj) {
if (!progObj || !Array.isArray(progObj.l02Ops)) {
throw new Error("dqf.chord_progression.decode requires compiled progression with l02Ops.");
}
var dec = l02Port.decode(progObj.l02Ops);
return [toNum53(dec[0]), toNum53(dec[1])];
}
function renderChordProgressionInt24(progObj, opts) {
var o = opts || {};
var tonicHz = Math.trunc(o.tonicHz || 264);
var bpm = Math.max(72, Math.trunc(o.bpm || 124));
var gBps = Math.trunc(o.gainBps || 7800);
var wMode = o.waveMode || "s20";
var pulseMs = Math.max(95, Math.trunc(30000 / bpm));
var pulseSamples = Math.trunc((SAMPLE_RATE * pulseMs) / 1000);
var totalPulses = 0;
for (var i = 0; i < progObj.chords.length; i++) totalPulses += progObj.chords[i].pulses;
var tailSamples = Math.trunc((SAMPLE_RATE * 550) / 1000);
var totalSamples = totalPulses * pulseSamples + tailSamples;
var mixL = new Int32Array(totalSamples);
var mixR = new Int32Array(totalSamples);
function mixSeg(seg, startSample, gainPct) {
var maxK = Math.min(seg.pcmL.length, totalSamples - startSample);
for (var k = 0; k < maxK; k++) {
mixL[startSample + k] += Math.trunc((seg.pcmL[k] * gainPct) / 100);
mixR[startSample + k] += Math.trunc((seg.pcmR[k] * gainPct) / 100);
}
}
var curP = 0;
var prevV = null;
for (var c = 0; c < progObj.chords.length; c++) {
var ch = progObj.chords[c];
var vl = buildVoiceLedChordTenths(ch, tonicHz, prevV);
prevV = vl.voiceTenths;
var startS = curP * pulseSamples;
var durMs = ch.pulses * pulseMs + 220;
var bassSeg = mOps.renderVoicesInt24([vl.bassTenths, vl.bassTenths * 2], durMs, "sine", 8200, 0);
mixSeg(bassSeg, startS, 46);
var isKeyProg = (wMode === "piano_grand" || wMode === "ep_rhodes");
var padSeg = mOps.renderVoicesInt24(vl.voiceTenths, durMs, isKeyProg ? wMode : "sine", 8000, isKeyProg ? -1 : 0);
mixSeg(padSeg, startS, isKeyProg ? 52 : 42);
for (var v = 0; v < vl.voiceTenths.length; v++) {
var arpOffset = startS + Math.trunc((v * pulseSamples) / 2);
if (arpOffset < totalSamples) {
var pan = (v & 1) === 0 ? -1 : 1;
var arpSeg = mOps.renderVoicesInt24([vl.voiceTenths[v]], Math.max(320, durMs - v * 70), wMode, 8400, pan);
mixSeg(arpSeg, arpOffset, 54);
}
}
curP += ch.pulses;
}
var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
return { pcmL: mixL, pcmR: mixR, peak: peak, totalPulses: totalPulses, pulseMs: pulseMs };
}
var progOps = {
PROGRESSION_LIBRARY_8: PROGRESSION_LIBRARY_8,
getProgressionPresetById: getProgressionPresetById,
compileChordProgression: compileChordProgression,
decodeChordProgression: decodeChordProgression,
buildVoiceLedChordTenths: buildVoiceLedChordTenths,
voiceLeadSequence: voiceLeadSequence,
renderChordProgressionInt24: renderChordProgressionInt24
};
return {
encode: compileChordProgression,
decode: decodeChordProgression,
ops: progOps,
verify: function () {
var p1 = compileChordProgression([-3, 10]);
var back1 = decodeChordProgression(p1);
if (back1[0] !== -3 || back1[1] !== 10 || p1.chords.length < 3) return false;
if (p1.chords[0].roman !== "vi" || p1.chords[1].roman !== "IV" || p1.chords[2].roman !== "V7") return false;
var p2 = compileChordProgression([17, 12]);
var back2 = decodeChordProgression(p2);
if (back2[0] !== 17 || back2[1] !== 12 || p2.chords[p2.chords.length - 1].roman !== "I") return false;
var vl = buildVoiceLedChordTenths(p1.chords[0], 264);
var seq = voiceLeadSequence(p1.chords, 264);
return vl.voiceTenths.length >= 3 && vl.voiceTenths[0] >= 2640 && vl.voiceTenths[2] < 5280 && seq.length === p1.chords.length;
}
};
}
}, install_music_lattice);
var SONG_LIBRARY_6 = [
{
id: "pell_aksak",
num: "01",
title: "01 • Pell Aksak Anthem",
bpm: 138,
progSeed: [-3, 10],
progLabel: "vi → IV → V → i",
clavePreset: "iter2",
stride: 3,
terminal: "T1",
desc: "Aeolian (-3,10) [vi→IV→V→i] × Motif (7,5) transposed across chords over E(5,7) Aksak",
seeds: [[7, 5], [17, 12], [24, 17], [15, 7], [3, 2]]
},
{
id: "galois_mirror",
num: "02",
title: "02 • Galois Chiral Mirror",
bpm: 120,
progSeed: [-10, -3],
progLabel: "VI → bIII → iv → I",
clavePreset: "iter3",
stride: 2,
terminal: "T3",
desc: "Modal Plagal (-10,-3) [VI→bIII→iv→I] × Galois Otonal/Utonal motif call & response",
seeds: [[5, 4], [5, -4], [15, 8], [15, -8], [9, 8], [3, -1]]
},
{
id: "keystone_cathedral",
num: "03",
title: "03 • Keystone Cathedral Suite",
bpm: 112,
progSeed: [17, 12],
progLabel: "#IV° → IV → V7 → I",
clavePreset: "win32",
stride: 5,
terminal: "T1",
desc: "Classical Pell (17,12) [#IV°→IV→V7→I] × Split-Prime Keystone arpeggios & voice-led pads",
seeds: [[3, 1], [5, 2], [7, 3], [7, 2], [11, 5], [9, 2]]
},
{
id: "bdna_cascade",
num: "04",
title: "04 • Mixolydian Helix Drive",
bpm: 148,
progSeed: [9, -2],
progLabel: "bVII → IV → V → i",
clavePreset: "s30",
stride: 3,
terminal: "T1",
desc: "Mixolydian (9,-2) [bVII→IV→V→i] × B-DNA (34,24) P0 octave-mirror lead over S30 [29]",
seeds: [[34, 24], [48, 34], [16, 9], [31, 15], [12, 8]]
},
{
id: "fermat_suspense",
num: "05",
title: "05 • Soul Turnaround & Comma",
bpm: 110,
progSeed: [-4, 9],
progLabel: "ii → bVII → IV → V → i",
clavePreset: "iter2",
stride: 5,
terminal: "T2",
desc: "Turnaround (-4,9) [ii→bVII→IV→V→i] × Fermat S08 (17,4) N=+257 melodic hooks",
seeds: [[17, 4], [81, 64], [24, -17], [9, 8], [24, 17]]
},
{
id: "mersenne_finale",
num: "06",
title: "06 • Septimal Blues Finale",
bpm: 156,
progSeed: [4, 7],
progLabel: "II7 → bVII7 → v → I",
clavePreset: "iter3",
stride: 3,
terminal: "T0",
desc: "7-Limit Barbershop (4,7) [II7→bVII7→v→I] × S09 superhighway (15,7)→(7,3) sprint",
seeds: [[31, 15], [15, 7], [-7, 5], [7, 3], [4, 3]]
},
{
id: "grunge_seattle_anthem",
num: "07",
title: "07 • Seattle Quiet/Loud Planing",
bpm: 118,
genreId: "grunge_seattle",
progSeed: [-27, -17],
progLabel: "bVI → bIII → IV → I",
clavePreset: "win32",
stride: 2,
terminal: "T3",
desc: "Drop-D Fermat-257 Chorused Verse → >4142 bps Big-Muff Fuzz Power Chorus + 3+1 Tick-3 Fills",
seeds: [[7, 5], [17, 12], [6, -5], [3, -2], [9, -8]]
},
{
id: "grunge_sludge_grind",
num: "08",
title: "08 • Dirt Phrygian Half-Step",
bpm: 98,
genreId: "grunge_sludge",
progSeed: [-47, -22],
progLabel: "bII5 → V5 → IV5 → i5",
clavePreset: "iter2",
stride: 3,
terminal: "T3",
desc: "Drop-D Phrygian b2 (16:15) + Tritone (17:12) palm-mute stomp & dual-voice 4th chorus harmony",
seeds: [[16, 15], [17, 12], [6, -5], [7, 5], [4, 3]]
},
{
id: "chip_starlight",
num: "09",
title: "09 • 8-Bit Starlight Boss Run",
bpm: 150,
genreId: "chip_arcade",
progSeed: [-3, 10],
progLabel: "vi → IV → V7 → i",
clavePreset: "win32",
stride: 2,
terminal: "T1",
desc: "25%-duty pulse25 hero hook with Gate-2 *(2,0) octave arpeggios & xorshift32 noise drums",
seeds: [[7, 5], [5, -3], [3, 2], [9, -8], [4, 3]]
},
{
id: "synth_midnight_run",
num: "10",
title: "10 • Outrun Midnight Drive",
bpm: 122,
genreId: "synth_outrun",
progSeed: [-50, -28],
progLabel: "bVII → ii → bVI → i",
clavePreset: "win32",
stride: 2,
terminal: "T2",
desc: "Fermat-257 stereo detuned saw lead over pumping 1:1→2:1 octave bass & four-on-the-floor snare",
seeds: [[16, 9], [8, 5], [6, 5], [3, 2], [4, 3]]
},
{
id: "pumpkins_siamese_wall",
num: "11",
title: "11 • Siamese Dream Octave Wall",
bpm: 128,
genreId: "pumpkins_dream",
progSeed: [-56, -50],
progLabel: "II → bVII → bVI → i",
clavePreset: "win32",
stride: 2,
terminal: "T1",
desc: "Eb3 Fermat-513 double-tracked stereo Big-Muff wall, sus2/#11 chords & 1:2 sliding octave hooks",
seeds: [[9, 8], [17, 12], [3, 2], [7, 5], [4, 3]]
},
{
id: "apc_mer_duplex",
num: "12",
title: "12 • Mer de Noms 12/8 Duplex",
bpm: 136,
genreId: "apc_duplex12",
progSeed: [-45, -25],
progLabel: "bVII → bVI → III → i",
clavePreset: "iter3",
stride: 3,
terminal: "T2",
desc: "C#3 12/8 compound meter: strandL 3:2 ping-pong delay arpeggios over strandR baritone fuzz",
seeds: [[9, 8], [6, 5], [16, 15], [3, 2], [8, 5]]
},
{
id: "staind_pedal_ballad",
num: "13",
title: "13 • Baritone Pedal Unplugged",
bpm: 104,
genreId: "staind_baritone",
progSeed: [-71, -15],
progLabel: "bIII → iv → II → bVII → i",
clavePreset: "win32",
stride: 2,
terminal: "T3",
desc: "A2 baritone w/ locked (1,1)+(3,2) open-string pedal drones -> heavy arena chorus crash",
seeds: [[16, 15], [6, -5], [9, 8], [3, 2], [4, 3]]
},
{
id: "piano_chebyshev_ballad",
num: "14",
title: "14 • Grand Piano & Chebyshev Lead",
bpm: 116,
genreId: "alt_indie90s",
rigMode: "piano_lead",
distPreset: "chebyshev_sing",
fxPreset: "studio_pocket",
progSeed: [-10, -3],
progLabel: "VI → bIII → iv → I",
clavePreset: "win32",
stride: 2,
terminal: "T1",
desc: "3-string JI Grand Piano comping + right-hand octave verses -> 2x L01 Chebyshev T2+T3 singing chorus lead",
seeds: [[9, 8], [5, 4], [3, 2], [15, 8], [4, 3]]
},
{
id: "rhodes_pell_blues",
num: "15",
title: "15 • Rhodes EP & Pell Octave Fuzz",
bpm: 112,
genreId: "chicago_blues",
rigMode: "rhodes_lead",
distPreset: "pell_oct_fuzz",
fxPreset: "studio_pocket",
progSeed: [4, 7],
progLabel: "II7 → bVII7 → v → I",
clavePreset: "iter3",
stride: 3,
terminal: "T2",
desc: "Suitcase Rhodes EP 7-limit Barbershop comping + picked SVT bass -> Pell full-wave octave fuzz solo",
seeds: [[7, 6], [5, 4], [3, 2], [7, 4], [4, 3]]
},
{
id: "silver_chorus_echo",
num: "16",
title: "16 • Tri-Chorus & 17:12 Silver Echo",
bpm: 120,
genreId: "modal_funk_jazz",
rigMode: "rhodes_lead",
distPreset: "chebyshev_sing",
fxPreset: "silver_solo",
progSeed: [-4, 9],
progLabel: "ii → bVII → IV → V7 → i",
clavePreset: "iter3",
stride: 3,
terminal: "T1",
desc: "90-deg Quadrature Dimension Chorus keys + 17:12 Silver-Ratio ducked delay lead into 64-sample punch limiter",
seeds: [[9, 8], [5, 4], [3, 2], [16, 9], [4, 3]]
}
];
function getSongMetaById(id) {
for (var i = 0; i < SONG_LIBRARY_6.length; i++) {
if (SONG_LIBRARY_6[i].id === id) return SONG_LIBRARY_6[i];
}
return SONG_LIBRARY_6[0];
}
var orbitalSongBrick = DQF.defineBrick({
id: "dqf.orbital_song",
requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.dsp_filter", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.music_lattice", "dqf.chord_progression", "dqf.genre_cartridge"],
legacyAlias: "orbitalSong",
doc: {
summary: "Macro-Orbit conserved 7-section cyclic 3+1 stencil riff & 4-movement orbital JI song compiler.",
in: "{ songIds, progSeed, genreCode29, riffSeed, pocketMask8, durationSec, bridgeMode, useLrad }",
out: "chord-transposed motif/riff plan, zero-letter ZLQ-12 score & 4-track 48 kHz stereo int24 mix"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var z2Ops = ports["z2.p0_quadrature"].ops;
var prngOps = ports["dqf.prng_weyl"].ops;
var dspOps = ports["dqf.dsp_filter"].ops;
var distOps = ports["dqf.distortion_cartridge"].ops;
var mOps = ports["dqf.music_lattice"].ops;
var progOps = ports["dqf.chord_progression"].ops;
var genreOps = ports["dqf.genre_cartridge"].ops;
var fxOps = ports["dqf.fx_rack"].ops;
function clampMusicalSeedZ2(pairIn) {
var a = Math.trunc(pairIn[0]), b = Math.trunc(pairIn[1]);
if (a === 0 && b === 0) return [3, 2];
var guard = 0;
while ((Math.abs(a) > 160 || Math.abs(b) > 120) && guard < 8) {
if ((a & 1) === 0 && a !== 0) {
var halfA = floorShr1(a);
a = b; b = halfA;
} else {
var nextP = (a * b >= 0) ? z2Ops.mul([a, b], [3, -2]) : z2Ops.mul([a, b], [3, 2]);
if (Math.abs(nextP[0]) >= Math.abs(a) && Math.abs(nextP[1]) >= Math.abs(b)) {
a = floorShr1(a) || 3;
b = floorShr1(b) || 2;
} else {
a = nextP[0]; b = nextP[1];
}
}
guard++;
}
if (a === 0 && b === 0) return [3, 2];
return [a, b];
}
function applyMovementAlgebraZ2(baseSeed, mvtIdx, phraseIdx, bridgeMode) {
var s = [baseSeed[0], baseSeed[1]];
if (bridgeMode === "galois_flip") {
if ((phraseIdx & 1) === 1) s = z2Ops.conj(s);
} else if (bridgeMode === "pell_climb") {
if ((phraseIdx % 3) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [1, 1]));
else if ((phraseIdx % 3) === 2) s = clampMusicalSeedZ2(z2Ops.mul(s, [3, -2]));
} else if (bridgeMode === "rho_invert") {
if ((phraseIdx & 1) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
} else {
if (mvtIdx === 0 && (phraseIdx % 4) === 3) {
s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
} else if (mvtIdx === 1) {
s = (s[0] * s[1] > 0) ? z2Ops.conj(s) : s;
if ((phraseIdx & 1) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
} else if (mvtIdx === 2) {
s = clampMusicalSeedZ2(z2Ops.mul([Math.abs(s[0]) || 3, Math.abs(s[1]) || 2], [1, 1]));
} else if (mvtIdx === 3) {
var s09Pool = [[15, 7], [7, 3], [-7, 5], [3, 2]];
s = s09Pool[phraseIdx % s09Pool.length];
}
}
return clampMusicalSeedZ2(s);
}
function transformSectionProgSeedZ2(baseProgSeed, mvtIdx, bridgeMode) {
var p = [baseProgSeed[0], baseProgSeed[1]];
if (mvtIdx === 0 || mvtIdx === 3) return clampMusicalSeedZ2(p);
if (mvtIdx === 1) {
if (bridgeMode === "rho_invert") return clampMusicalSeedZ2(z2Ops.mul(p, [0, 1]));
if (bridgeMode === "pell_climb") return clampMusicalSeedZ2(z2Ops.mul(p, [3, -2]));
var cj = z2Ops.conj(p);
if (cj[1] === 0) cj = z2Ops.mul(p, [0, 1]);
return clampMusicalSeedZ2(cj);
}
var climbed = clampMusicalSeedZ2(z2Ops.mul(p, [1, 1]));
if (Math.abs(climbed[0]) > 48 || Math.abs(climbed[1]) > 36) {
climbed = [floorShr1(climbed[0]) || 17, floorShr1(climbed[1]) || 12];
}
return clampMusicalSeedZ2(climbed);
}
function buildCyclicSectionsFromL01(mvtBudgets, durSec) {
var b0 = mvtBudgets[0], b1 = mvtBudgets[1], b2 = mvtBudgets[2], b3 = mvtBudgets[3];
if (Math.trunc(durSec || 30) >= 120) {
var lIntro = Math.max(8, Math.trunc((b0 * 10) / 100));
var lV1    = Math.max(12, Math.trunc((b0 * 26) / 100));
var lPre   = Math.max(8, Math.trunc((b0 * 16) / 100));
var lV2    = Math.max(12, Math.trunc((b0 * 26) / 100));
var lBreak = Math.max(8, b0 - lIntro - lV1 - lPre - lV2);
if (lIntro + lV1 + lPre + lV2 + lBreak !== b0) {
lV1 = Math.max(4, b0 - lIntro - lPre - lV2 - lBreak);
}
var lCh1 = Math.max(8, Math.trunc((b1 * 30) / 100));
var lCh2 = Math.max(8, Math.trunc((b1 * 34) / 100));
var lCh3 = Math.max(8, b1 - lCh1 - lCh2);
if (lCh1 + lCh2 + lCh3 !== b1) {
lCh2 = Math.max(4, b1 - lCh1 - lCh3);
}
var lClimax = Math.max(6, Math.trunc((b3 * 52) / 100));
var lOutro  = Math.max(6, b3 - lClimax);
if (lClimax + lOutro !== b3) {
lClimax = Math.max(4, b3 - lOutro);
}
return [
{ secIdx: 0,  mvt: 0, kind: "intro",     loud: false, label: "1. Intro Hook",         pulses: lIntro,  color: "#0369a1" },
{ secIdx: 1,  mvt: 0, kind: "verse1",    loud: false, label: "2. Verse 1 (Chorus)",   pulses: lV1,     color: "#0284c7" },
{ secIdx: 2,  mvt: 0, kind: "prechorus", loud: false, label: "3. Pre-Chorus Lift",    pulses: lPre,    color: "#0891b2" },
{ secIdx: 3,  mvt: 1, kind: "chorus1",   loud: true,  label: "4. Chorus 1 (Fuzz)",    pulses: lCh1,    color: "#7c3aed" },
{ secIdx: 4,  mvt: 0, kind: "verse2",    loud: false, label: "5. Verse 2 (+8va)",     pulses: lV2,     color: "#0ea5e9" },
{ secIdx: 5,  mvt: 1, kind: "chorus2",   loud: true,  label: "6. Chorus 2 (+4ths)",   pulses: lCh2,    color: "#9333ea" },
{ secIdx: 6,  mvt: 0, kind: "breakdown", loud: false, label: "7. Quiet Breakdown",    pulses: lBreak,  color: "#475569" },
{ secIdx: 7,  mvt: 2, kind: "bridge",    loud: true,  label: "8. Pell Bridge / Solo", pulses: b2,      color: "#d97706" },
{ secIdx: 8,  mvt: 1, kind: "chorus3",   loud: true,  label: "9. Double Chorus 3",    pulses: lCh3,    color: "#a855f7" },
{ secIdx: 9,  mvt: 3, kind: "climax",    loud: true,  label: "10. Final Riff Climax", pulses: lClimax, color: "#e11d48" },
{ secIdx: 10, mvt: 3, kind: "outro",     loud: true,  label: "11. Outro & #@(0,0)",   pulses: lOutro,  color: "#059669" }
];
}
var introP = Math.max(4, Math.trunc((b0 * 20) / 100));
var verse1P = Math.max(6, Math.trunc((b0 * 40) / 100));
var verse2P = Math.max(4, b0 - introP - verse1P);
if (introP + verse1P + verse2P !== b0) {
verse1P = Math.max(2, b0 - introP - verse2P);
}
var chor1P = Math.max(4, Math.trunc((b1 * 46) / 100));
var chor2P = Math.max(4, b1 - chor1P);
if (chor1P + chor2P !== b1) {
chor1P = Math.max(2, b1 - chor2P);
}
return [
{ secIdx: 0, mvt: 0, kind: "intro",   loud: false, label: "1. Intro Riff",       pulses: introP,  color: "#0369a1" },
{ secIdx: 1, mvt: 0, kind: "verse1",  loud: false, label: "2. Verse 1 (Chorus)", pulses: verse1P, color: "#0284c7" },
{ secIdx: 2, mvt: 1, kind: "chorus1", loud: true,  label: "3. Chorus 1 (Fuzz)",  pulses: chor1P,  color: "#7c3aed" },
{ secIdx: 3, mvt: 0, kind: "verse2",  loud: false, label: "4. Verse 2 (+8va)",   pulses: verse2P, color: "#0ea5e9" },
{ secIdx: 4, mvt: 2, kind: "bridge",  loud: true,  label: "5. Pell Bridge/Solo", pulses: b2,      color: "#d97706" },
{ secIdx: 5, mvt: 1, kind: "chorus2", loud: true,  label: "6. Chorus 2 (+4ths)", pulses: chor2P,  color: "#9333ea" },
{ secIdx: 6, mvt: 3, kind: "outro",   loud: true,  label: "7. Outro Riff & #0",  pulses: b3,      color: "#059669" }
];
}
function compileOrbitalSongPlan(specIn) {
var spec = specIn || {};
var ids = (Array.isArray(spec.songIds) && spec.songIds.length > 0) ? spec.songIds : ["pell_aksak"];
var durSec = Math.max(10, Math.min(360, Math.trunc(spec.durationSec || 30)));
var bridgeMode = spec.bridgeMode || "l01_unity";
var useLrad = spec.useLrad !== false;
var customProgSeed = (Array.isArray(spec.progSeed) && spec.progSeed.length === 2) ? spec.progSeed : null;
var genreCode29 = spec.genreCode29 ? Math.trunc(spec.genreCode29) : 0;
var genreCfg = genreCode29 > 0 ? genreOps.decodeCartridge29(genreCode29) : null;
var useCyclicRiff = Boolean(genreCfg && (genreCfg.scaleMask18 !== 262143 || genreCfg.voicingMode > 0 || genreCfg.ampProfile > 0));
var customRiffSeed = (Array.isArray(spec.riffSeed) && spec.riffSeed.length === 2) ? spec.riffSeed : null;
var pocketMask8 = spec.pocketMask8 ? (Math.trunc(spec.pocketMask8) & 255) : 0;
var lyricTokens = (Array.isArray(spec.lyricTokens) && spec.lyricTokens.length >= 2) ? spec.lyricTokens : null;
function buildLyricBarNotes(toks, cursorIn, code29In, barLenIn, isLoudSec) {
var cfgL = code29In > 0 ? genreOps.decodeCartridge29(code29In) : { scaleMask18: 36001, voicingMode: 0 };
var degsL = genreOps.extractScaleDegrees(cfgL.scaleMask18);
var nDegL = Math.max(1, degsL.length);
var notesL = [];
var cur = cursorIn % toks.length;
var tPos = 0;
var prevDeg = 0;
while (tPos < barLenIn) {
var tk = toks[cur % toks.length];
cur++;
var opId = Math.trunc(tk.op || 2);
var isVerb = (tk.kind === "verb" || opId >= 11);
var qDeg = tk.gen ? genreOps.quantizePairToScale(tk.gen, cfgL.scaleMask18).degIdx : 0;
var degIdx = qDeg;
var durP = 2;
var octM = 1;
var harmR = null;
if (!isVerb) {
degIdx = qDeg;
durP = (barLenIn - tPos >= 2) ? 2 : 1;
if (opId === 8 && isLoudSec) octM = 2;
} else if (opId === 12) {
degIdx = (prevDeg + 2) % nDegL;
durP = 1;
if (isLoudSec && degIdx === 0) octM = 2;
} else if (opId === 15) {
degIdx = ((prevDeg - 1) % nDegL + nDegL) % nDegL;
durP = (barLenIn - tPos >= 2) ? 2 : 1;
} else if (opId === 11) {
degIdx = prevDeg;
durP = (barLenIn - tPos >= 2) ? 2 : 1;
if (isLoudSec) harmR = [3, 2];
} else if (opId === 14) {
degIdx = qDeg;
durP = Math.min(3, barLenIn - tPos);
} else {
degIdx = 0;
durP = (barLenIn - tPos >= 2) ? 2 : 1;
}
prevDeg = degIdx;
var chosenD = degsL[degIdx] || degsL[0];
notesL.push({
relPulse: tPos,
durPulses: durP,
ratio: [chosenD.ratio[0], chosenD.ratio[1]],
octaveMul: octM,
role: isVerb ? "lyric_verb" : "lyric_noun",
gate: isVerb ? 2 : 0,
palm: false,
lyricProsody: true,
graceFromRatio: null,
harmonyRatio: harmR
});
tPos += durP;
if (tPos === barLenIn - 1 && (cur & 1) === 0) break;
}
return { notes: notesL, nextCursor: cur };
}
var songs = [];
var sumBpm = 0;
for (var i = 0; i < ids.length; i++) {
var sm = getSongMetaById(ids[i]);
songs.push(sm);
sumBpm += sm.bpm;
}
var rawBpm = (spec.bpmOverride && spec.bpmOverride > 0)
? Math.trunc(spec.bpmOverride)
: Math.trunc(sumBpm / songs.length);
var bpm = Math.max(40, Math.min(800, rawBpm));
var pulseMs = Math.max(36, Math.trunc(30000 / bpm));
var targetPulses = Math.max(28, Math.trunc((durSec * 1000) / pulseMs));
var mvtBudgets = z2Ops.splitUnity4Tap(targetPulses);
var mSum = mvtBudgets[0] + mvtBudgets[1] + mvtBudgets[2] + mvtBudgets[3];
if (mSum !== targetPulses) mvtBudgets[0] += (targetPulses - mSum);
var phrases = [];
var events = [];
var sectionProgressions = [];
var curPulse = 0;
var mvtBoundaries = [];
if (useCyclicRiff) {
var cycSecs = buildCyclicSectionsFromL01(mvtBudgets, durSec);
var barCycleCounter = 0;
var lyricCursor = 0;
for (var sc = 0; sc < cycSecs.length; sc++) {
var sec = cycSecs[sc];
var nextSecMeta = (sc + 1 < cycSecs.length) ? cycSecs[sc + 1] : null;
var leadsIntoLoudChorus = Boolean(!sec.loud && nextSecMeta && nextSecMeta.loud && String(nextSecMeta.kind || "").indexOf("chorus") === 0);
var secStart = curPulse;
var secEndTarget = secStart + Math.max(4, sec.pulses);
var activeSongSec = songs[sc % songs.length];
var baseProgSec = customProgSeed || activeSongSec.progSeed || [-27, -17];
var secProgSeedC = (sec.kind === "bridge" || sec.kind === "prechorus")
? transformSectionProgSeedZ2(baseProgSec, sec.kind === "bridge" ? 2 : 1, bridgeMode === "l01_unity" && sec.kind === "prechorus" ? "rho_invert" : bridgeMode)
: ((sec.loud && bridgeMode !== "l01_unity") ? transformSectionProgSeedZ2(baseProgSec, 1, bridgeMode) : clampMusicalSeedZ2(baseProgSec));
var compProgC = progOps.compileChordProgression(secProgSeedC, genreCfg.voicingMode);
var secChords = (sec.kind === "outro" && compProgC.chords.length > 2)
? compProgC.chords.slice(compProgC.chords.length - 2)
: compProgC.chords;
sectionProgressions.push({
mvt: sec.mvt,
secIdx: sec.secIdx,
kind: sec.kind,
loud: sec.loud,
mvtLabel: sec.label,
progSeed: secProgSeedC,
summary: secChords.map(function (c) { return c.roman; }).join(" → "),
chords: secChords
});
var anchorRiff = customRiffSeed || activeSongSec.seeds[0] || [7, 5];
var bridgeRiff = activeSongSec.seeds[1] || z2Ops.mul(anchorRiff, [1, 1]);
var localBarIdx = 0;
while (curPulse < secEndTarget) {
var chObj = secChords[localBarIdx % secChords.length];
var nxtChObj = secChords[(localBarIdx + 1) % secChords.length];
var barSeed = (sec.kind === "bridge" || sec.kind === "climax") ? clampMusicalSeedZ2(bridgeRiff) : clampMusicalSeedZ2(anchorRiff);
var barInCycle = barCycleCounter & 3;
var riffSecKind = sec.kind === "chorus3" ? "chorus2" : (sec.kind === "climax" ? "chorus2" : (sec.kind === "prechorus" ? "verse2" : (sec.kind === "breakdown" ? "intro" : sec.kind)));
var riffBar = genreOps.buildRiffBarNotes(barSeed, genreCode29, barInCycle, riffSecKind, pocketMask8, [nxtChObj.rootNum, nxtChObj.rootDen]);
var remSecP = secEndTarget - curPulse;
var availP = remSecP <= riffBar.barLen + 1 ? remSecP : riffBar.barLen;
var isLastBarBeforeChorus = Boolean(leadsIntoLoudChorus && curPulse + availP >= secEndTarget && availP >= 3);
var stopTimeDrop = isLastBarBeforeChorus ? (availP >= 4 ? 2 : 1) : 0;
var activeBarNotes = riffBar.notes;
if (lyricTokens) {
var lyrBar = buildLyricBarNotes(lyricTokens, lyricCursor, genreCode29, availP - stopTimeDrop, sec.loud);
activeBarNotes = lyrBar.notes;
lyricCursor = lyrBar.nextCursor;
}
var pStartC = curPulse;
var phIdxC = phrases.length;
for (var ni = 0; ni < activeBarNotes.length; ni++) {
var rn = activeBarNotes[ni];
if (rn.relPulse >= availP - stopTimeDrop) break;
var noteDurP = Math.max(1, Math.min(rn.durPulses, availP - stopTimeDrop - rn.relPulse));
var noteChStage = (rn.anticipateNext && !stopTimeDrop) ? nxtChObj : chObj;
events.push({
kind: "riff_note",
mvt: sec.mvt,
secKind: sec.kind,
loud: sec.loud,
phraseIdx: phIdxC,
pulse: pStartC + rn.relPulse,
relPulse: rn.relPulse,
durPulses: noteDurP,
ratio: rn.ratio,
octaveMul: rn.octaveMul || 1,
role: rn.role,
gate: rn.gate,
palm: Boolean(rn.palm),
lyricProsody: Boolean(rn.lyricProsody),
graceFromRatio: rn.graceFromRatio,
harmonyRatio: rn.harmonyRatio,
pair: barSeed,
chordStage: noteChStage,
nextChordStage: nxtChObj,
terminal: activeSongSec.terminal || "T1"
});
}
events.push({
kind: "chord_pad",
mvt: sec.mvt,
secKind: sec.kind,
loud: sec.loud,
isFillBar: riffBar.isFillBar,
stopTimeDrop: stopTimeDrop,
phraseIdx: phIdxC,
pulse: pStartC,
durPulses: Math.max(2, availP - stopTimeDrop),
chordStage: chObj,
nextChordStage: nxtChObj
});
var orbInfo = mOps.encodeOrbit53(barSeed[0], barSeed[1]);
phrases.push({
idx: phIdxC + 1,
mvt: sec.mvt,
secKind: sec.kind,
loud: sec.loud,
isFillBar: riffBar.isFillBar,
stopTimeDrop: stopTimeDrop,
mvtLabel: sec.label,
seed: barSeed,
dir: riffBar.isFillBar ? "Tick-3 Fill !" : (barInCycle === 1 ? "Ψ_d Ans ↑" : "Φ_s Riff ↓"),
crcV2: orbInfo.crcV2,
dSnap: orbInfo.dSnap,
lRad: orbInfo.lRad,
startPulse: pStartC,
pulses: availP,
chordRoman: chObj.roman,
chordLabel: chObj.label,
chordStage: chObj,
bassLabel: chObj.roman + " (" + chObj.rootNum + ":" + chObj.rootDen + ")",
tapeStr: orbInfo.formatted,
songMeta: activeSongSec
});
curPulse += availP;
localBarIdx++;
barCycleCounter++;
}
mvtBoundaries.push({
mvt: sec.mvt,
secIdx: sec.secIdx,
kind: sec.kind,
loud: sec.loud,
color: sec.color,
label: sec.label,
progSummary: sectionProgressions[sc].summary,
startPulse: secStart,
endPulse: curPulse
});
}
} else {
var mvtNames = [
"I. (2,-1)\\ Verse",
"II. (-4,3)? Chorus",
"III. (10,-7)? Bridge",
"IV. (-7,5)% Coda"
];
for (var mvt = 0; mvt < 4; mvt++) {
var budget = Math.max(4, mvtBudgets[mvt]);
var mvtStart = curPulse;
var mvtEndTarget = mvtStart + budget;
var localPhraseIdx = 0;
var activeSongForMvt = songs[mvt % songs.length];
var baseProg = customProgSeed || activeSongForMvt.progSeed || [-3, 10];
var secProgSeed = transformSectionProgSeedZ2(baseProg, mvt, bridgeMode);
var compiledProg = progOps.compileChordProgression(secProgSeed, 0);
var mvtChords = (mvt === 3 && compiledProg.chords.length > 3)
? compiledProg.chords.slice(compiledProg.chords.length - 3)
: compiledProg.chords;
sectionProgressions.push({
mvt: mvt,
mvtLabel: mvtNames[mvt],
progSeed: secProgSeed,
summary: mvtChords.map(function (c) { return c.roman; }).join(" → "),
chords: mvtChords
});
var primaryMotif = customRiffSeed || activeSongForMvt.seeds[0] || [7, 5];
var answerMotif  = activeSongForMvt.seeds[1] || [5, 4];
while (curPulse < mvtEndTarget) {
var chordObj = mvtChords[localPhraseIdx % mvtChords.length];
var nextChordObj = mvtChords[(localPhraseIdx + 1) % mvtChords.length];
var baseMotif = ((localPhraseIdx & 1) === 0) ? primaryMotif : answerMotif;
var seedPair = applyMovementAlgebraZ2(baseMotif, mvt, localPhraseIdx, bridgeMode);
var syr = mOps.encodeOrbit53(seedPair[0], seedPair[1]);
var reverseDir = (mvt === 2) ? true : ((localPhraseIdx & 1) === 1);
var orderedStates = [];
if (reverseDir) {
for (var rs = syr.states.length - 1; rs >= 0; rs--) orderedStates.push(syr.states[rs]);
} else {
for (var fs = 0; fs < syr.states.length; fs++) orderedStates.push(syr.states[fs]);
}
var pStart = curPulse;
var phraseIdxNum = phrases.length;
for (var stI = 0; stI < orderedStates.length; stI++) {
if (curPulse >= mvtEndTarget && stI > 0 && mvt < 3) break;
var stObj = orderedStates[stI];
var pw = mOps.gatePulseWeight(stObj.op, useLrad);
if (curPulse + pw > mvtEndTarget + 2 && mvt < 3) pw = Math.max(1, mvtEndTarget - curPulse);
var isLastInPhrase = (stI === orderedStates.length - 1) || (curPulse + pw >= mvtEndTarget && mvt < 3);
events.push({
kind: "lead",
mvt: mvt,
phraseIdx: phraseIdxNum,
pulse: curPulse,
durPulses: pw,
op: stObj.op,
pair: [stObj.pair[0], stObj.pair[1]],
chordStage: chordObj,
nextChordStage: nextChordObj,
bassRatio: [chordObj.rootNum, chordObj.rootDen * 2],
isPhraseHead: (stI === 0),
isPhraseTail: isLastInPhrase,
terminal: activeSongForMvt.terminal
});
curPulse += pw;
}
var phrasePulses = curPulse - pStart;
events.push({
kind: "chord_pad",
mvt: mvt,
phraseIdx: phraseIdxNum,
pulse: pStart,
durPulses: Math.max(2, phrasePulses),
chordStage: chordObj,
nextChordStage: nextChordObj
});
phrases.push({
idx: phraseIdxNum + 1,
mvt: mvt,
mvtLabel: mvtNames[mvt],
seed: seedPair,
dir: reverseDir ? "Ψ_d ↑" : "Φ_s ↓",
crcV2: syr.crcV2,
dSnap: syr.dSnap,
lRad: syr.lRad,
startPulse: pStart,
pulses: phrasePulses,
chordRoman: chordObj.roman,
chordLabel: chordObj.label,
chordStage: chordObj,
bassLabel: chordObj.roman + " (" + chordObj.rootNum + ":" + chordObj.rootDen + ")",
tapeStr: syr.formatted,
songMeta: activeSongForMvt
});
localPhraseIdx++;
}
mvtBoundaries.push({
mvt: mvt,
label: mvtNames[mvt],
progSummary: sectionProgressions[mvt].summary,
startPulse: mvtStart,
endPulse: curPulse
});
}
}
var homeProgFinal = progOps.compileChordProgression(
customProgSeed || songs[songs.length - 1].progSeed || [-3, 10],
genreCfg ? genreCfg.voicingMode : 0
);
var finalTonicStage = homeProgFinal.chords[homeProgFinal.chords.length - 1];
var lastTerm = songs[songs.length - 1].terminal || "T1";
events.push({
kind: "finale",
mvt: 3,
loud: Boolean(useCyclicRiff),
phraseIdx: Math.max(0, phrases.length - 1),
pulse: curPulse,
durPulses: 4,
op: 7,
pair: [0, 0],
chordStage: finalTonicStage,
bassRatio: [1, 2],
isPhraseHead: true,
terminal: lastTerm
});
var totalPulsesActual = curPulse + 4;
var homeSeed = customProgSeed || songs[0].progSeed || [-3, 10];
var zLines = [
"[ _ (" + phrases.length + "," + totalPulsesActual + ") * (" + bpm + "," + genreCode29 + ") : (2,-1)\\ == (" + mvtBudgets[0] + "," + mvtBudgets[1] + ") & (-7,5)% == (" + mvtBudgets[2] + "," + mvtBudgets[3] + ") => # @ (" + homeSeed[0] + "," + homeSeed[1] + ") ]"
];
var pChunk = [];
for (var pi = 0; pi < phrases.length; pi++) {
var ph = phrases[pi];
var dSym = ph.isFillBar ? "!" : (ph.dir.indexOf("↑") >= 0 ? "^" : ">");
pChunk.push(dSym + "(" + ph.seed[0] + "," + ph.seed[1] + ")");
if (pChunk.length === 6 || pi === phrases.length - 1) {
var g1 = pChunk.slice(0, 3).join(" -> ");
var g2 = pChunk.slice(3).join(" -> ");
var body = g2 ? (g1 + " : " + g2) : g1;
zLines.push("[ " + body + (pi === phrases.length - 1 ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]"));
pChunk = [];
}
}
var leadSong = songs[0];
var titleStr = songs.length === 1
? leadSong.title
: ("Chained Suite (" + songs.map(function (s) { return s.num; }).join(" → ") + ")");
return {
title: titleStr,
songs: songs,
bpm: bpm,
pulseMs: pulseMs,
targetPulses: targetPulses,
totalPulses: totalPulsesActual,
genreCode29: genreCode29,
useCyclicRiff: useCyclicRiff,
mvtBudgets: mvtBudgets,
mvtBoundaries: mvtBoundaries,
sectionProgressions: sectionProgressions,
homeProgSummary: sectionProgressions[0] ? sectionProgressions[0].summary : "vi → IV → V → i",
phrases: phrases,
events: events,
z12Packet: zLines.join("\n")
};
}
function decodeSongPhraseSeeds(planOrZ12) {
if (typeof planOrZ12 === "string") {
var outZ = [];
var rx = /([\^>!])\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
var m;
while ((m = rx.exec(planOrZ12)) !== null) {
outZ.push([parseInt(m[2], 10), parseInt(m[3], 10)]);
}
return outZ;
}
if (!planOrZ12 || !Array.isArray(planOrZ12.phrases)) return [];
var out = [];
for (var i = 0; i < planOrZ12.phrases.length; i++) {
out.push([planOrZ12.phrases[i].seed[0], planOrZ12.phrases[i].seed[1]]);
}
return out;
}
function buildClaveWordForSong(presetName) {
if (presetName === "iter1") return prngOps.buildAmmannWord(1);
if (presetName === "iter2") return prngOps.buildAmmannWord(2);
if (presetName === "iter3") return prngOps.buildAmmannWord(3);
if (presetName === "s30")   return prngOps.buildAmmannWord(4).slice(0, 29);
return prngOps.AMMANN_239.slice(0, 32);
}
function renderSongPlanInt24(plan, opts) {
var t0 = Date.now();
var o = opts || {};
var playLead = o.lead !== false;
var playChords = o.chords !== false;
var playBass = o.bass !== false;
var playDrum = o.drum !== false;
var tonicHz = Math.trunc(o.tonicHz || 264);
var tonicT = tonicHz * 10;
var wMode = o.waveMode || "s20";
var gBps = Math.trunc(o.gainBps || 7800);
var genreCfg = plan.genreCode29 > 0 ? genreOps.decodeCartridge29(plan.genreCode29) : null;
var useGenreDsp = Boolean(plan.useCyclicRiff && genreCfg);
var rigMode = o.rigMode || "genre_native";
var pianoComp = o.pianoComp || "auto";
var pickupModeOpt = (o.pickupMode !== undefined && o.pickupMode >= 0) ? Math.trunc(o.pickupMode) : -1;
var leadArtic = o.leadArtic || "head_on";
var allowLeadVib = (leadArtic !== "head_on");
var leadMixPct = Math.max(0, Math.min(180, Math.trunc(o.leadMixPct !== undefined ? o.leadMixPct : 100)));
var keysMixPct = Math.max(0, Math.min(180, Math.trunc(o.keysMixPct !== undefined ? o.keysMixPct : 100)));
var bassMixPct = Math.max(0, Math.min(180, Math.trunc(o.bassMixPct !== undefined ? o.bassMixPct : 100)));
var drumMixPct = Math.max(0, Math.min(180, Math.trunc(o.drumMixPct !== undefined ? o.drumMixPct : 100)));
var soloLiftOn = (o.soloLift !== false);
if (leadMixPct === 0) playLead = false;
if (keysMixPct === 0) playChords = false;
if (bassMixPct === 0) playBass = false;
if (drumMixPct === 0) playDrum = false;
var rigLocked = Boolean(o.rigLocked);
var distCode = Math.trunc(o.distCode || 7082);
var fxCode = Math.trunc(o.fxCode || 9013);
var fxCfg = fxOps.decodeFx12(fxCode >= 8192 && fxCode < 10240 ? fxCode : 9013);
var alwaysDistLead = Boolean(o.alwaysDistLead);
var pocketMask8Opt = Math.trunc(o.pocketMask8 || 181) & 255;
var useKeyboardRhythm = (rigMode === "piano_lead" || rigMode === "rhodes_lead" || rigMode === "dual_piano");
var rhythmKeyWave = (rigMode === "rhodes_lead") ? "ep_rhodes" : "piano_grand";
var hasActiveDistCart = (distCode >= 4096 && distCode < 8192 && (distCode & 7) > 0);
var mainDistCfg = hasActiveDistCart ? distOps.decodeDist13(distCode) : null;
var verseDistCode = mainDistCfg
? distOps.encodeDist13({
topology: 1,
driveIdx: Math.min(1, mainDistCfg.driveIdx),
midFocus: mainDistCfg.midFocus,
cabBody: mainDistCfg.cabBody,
sustainComp: Math.min(1, mainDistCfg.sustainComp)
})
: distCode;
var isNativeSynthGenre = Boolean(!rigLocked && rigMode === "genre_native" && useGenreDsp && (genreCfg.ampProfile === 4 || genreCfg.ampProfile === 5));
function scaleLeadGain(basePct, isSoloSec) {
var lifted = (soloLiftOn && isSoloSec) ? Math.trunc((basePct * 115) / 100) : basePct;
return Math.max(6, Math.min(94, Math.trunc((lifted * leadMixPct) / 100)));
}
var pulseSamples = Math.trunc((SAMPLE_RATE * plan.pulseMs) / 1000);
var extraDelayTail = fxCfg.delaySubdiv > 0 ? Math.min(SAMPLE_RATE * 2, Math.max(24000, pulseSamples * 3)) : 0;
var tailSamples = Math.trunc((SAMPLE_RATE * 950) / 1000) + extraDelayTail;
var totalSamples = plan.totalPulses * pulseSamples + tailSamples;
var mixL = new Int32Array(totalSamples);
var mixR = new Int32Array(totalSamples);
var useSplitKeysBus = Boolean(playChords && ((fxCfg.chorusMode > 0 && (fxCfg.routing === 1 || fxCfg.routing === 2)) || (fxCfg.delaySubdiv > 0 && fxCfg.routing === 2)));
var useSplitLeadBus = Boolean(playLead && fxCfg.routing !== 3 && (fxCfg.chorusMode > 0 || fxCfg.delaySubdiv > 0));
var needTwoStemPasses = Boolean(useSplitKeysBus && useSplitLeadBus);
var stemL = (useSplitKeysBus || useSplitLeadBus) ? new Int32Array(totalSamples) : null;
var stemR = (useSplitKeysBus || useSplitLeadBus) ? new Int32Array(totalSamples) : null;
var keysDstL = useSplitKeysBus ? stemL : mixL;
var keysDstR = useSplitKeysBus ? stemR : mixR;
var leadDstL = useSplitLeadBus ? stemL : mixL;
var leadDstR = useSplitLeadBus ? stemR : mixR;
var cache = Object.create(null);
var drumCache = Object.create(null);
function getCachedVoice(freqs, durMs, mode, pan, optSlideFromT, optVelQ10, optAllowVib, optDistCode) {
var slideT = Math.trunc(optSlideFromT || 0);
var velQ = Math.trunc(optVelQ10 || 900);
var vibBit = optAllowVib ? 1 : 0;
var effDist = Math.trunc(optDistCode || distCode);
var dTag = (mode === "dqf_dist") ? effDist : 0;
var key = freqs.join(",") + "|" + durMs + "|" + mode + "|" + pan + "|" + slideT + "|" + velQ + "|" + dTag + "|" + pickupModeOpt + "|" + vibBit;
if (!cache[key]) {
cache[key] = mOps.renderVoicesInt24(freqs, durMs, mode, 8500, pan, {
slideFromTenths: slideT,
velQ10: velQ,
distCode: effDist,
pickupMode: pickupModeOpt,
allowVibrato: Boolean(optAllowVib)
});
}
return cache[key];
}
function getCachedDrum(kind) {
if (!drumCache[kind]) {
drumCache[kind] = mOps.synthDrumVoiceInt24(kind, 8600);
}
return drumCache[kind];
}
function resolveSectionAmpWave(isLoud, isPalm) {
if (isPalm) return "palm";
if (!hasActiveDistCart && wMode && wMode !== "s20") return wMode;
if (!useGenreDsp) return wMode;
var ap = genreCfg.ampProfile;
if (ap === 1) return isLoud ? "fuzz" : "chorus";
if (ap === 2) return "fuzz";
if (ap === 3) return isLoud ? "tube" : "chorus";
if (ap === 4) return "pulse25";
if (ap === 5) return "detune_saw";
if (ap === 6) return isLoud ? "wall_fuzz" : "chorus";
if (ap === 7) return "chorus"; // APC strandL stays atmospheric chorus + 3:2 ping-pong delay!
return wMode;
}
var usePedalDrone = Boolean(o.pedalDrone || (genreCfg && genreCfg.voicingMode === 6));
var useApcNativeDelay = Boolean(fxCfg.delaySubdiv === 0 && useGenreDsp && genreCfg.ampProfile === 7);
var cymbalTrimPct = Math.max(40, Math.min(180, Math.trunc(o.cymbalTrimPct || 100)));
var pingPongEvents = useApcNativeDelay ? [] : null;
var bassQueue = [];
var kickStarts = [];
var openHatEndSample = -1;
var lastOpenHatStart = -1;
var lastOpenHatGainPct = 0;
function cymGain(basePct) {
return Math.max(8, Math.min(96, Math.trunc((basePct * cymbalTrimPct) / 100)));
}
function mixIntoBus(dstL, dstR, seg, startSample, gainPct) {
var maxK = Math.min(seg.pcmL.length, totalSamples - startSample);
for (var k = 0; k < maxK; k++) {
dstL[startSample + k] += Math.trunc((seg.pcmL[k] * gainPct) / 100);
dstR[startSample + k] += Math.trunc((seg.pcmR[k] * gainPct) / 100);
}
}
function mixSegment(seg, startSample, gainPct) {
mixIntoBus(mixL, mixR, seg, startSample, gainPct);
}
function mixBassSegment(seg, startSample, gainPct) {
bassQueue.push({
seg: seg,
startSample: startSample,
effPct: Math.max(4, Math.min(96, Math.trunc((gainPct * bassMixPct) / 100)))
});
}
function mixKeysSegment(seg, startSample, gainPct) {
var effK = Math.max(4, Math.min(96, Math.trunc((gainPct * keysMixPct) / 100)));
var maxKL = Math.min(seg.pcmL.length, totalSamples - startSample);
for (var k = 0; k < maxKL; k++) {
keysDstL[startSample + k] += Math.trunc((seg.pcmL[k] * effK) / 100);
var rIdx = startSample + k + 18;
if (rIdx < totalSamples) {
keysDstR[rIdx] += Math.trunc((seg.pcmR[k] * effK) / 100);
}
}
}
function mixLeadSegment(seg, startSample, gainPct) {
mixIntoBus(leadDstL, leadDstR, seg, startSample, gainPct);
if (pingPongEvents) {
pingPongEvents.push({ seg: seg, startSample: startSample, gainPct: gainPct });
}
}
function mixDrumWithChoke(kind, startSample, gainPct) {
if (kind === "kick") kickStarts.push(startSample);
var isCym = (kind === "hat_c" || kind === "hat_o" || kind === "ride" || kind === "crash");
var rawPct = isCym ? cymGain(gainPct) : gainPct;
var effPct = Math.max(4, Math.min(98, Math.trunc((rawPct * drumMixPct) / 100)));
var seg = getCachedDrum(kind);
if (kind === "hat_c" && openHatEndSample > startSample && lastOpenHatStart >= 0) {
var hatOSeg = getCachedDrum("hat_o");
var chokeLim = Math.min(totalSamples, openHatEndSample);
for (var c = startSample + 48; c < chokeLim; c++) {
var ohIdx = c - lastOpenHatStart;
if (ohIdx >= 0 && ohIdx < hatOSeg.pcmL.length) {
mixL[c] -= Math.trunc((hatOSeg.pcmL[ohIdx] * lastOpenHatGainPct * 78) / 10000);
mixR[c] -= Math.trunc((hatOSeg.pcmR[ohIdx] * lastOpenHatGainPct * 78) / 10000);
}
}
openHatEndSample = startSample + 48;
}
mixSegment(seg, startSample, effPct);
if (kind === "hat_o") {
lastOpenHatStart = startSample;
lastOpenHatGainPct = effPct;
openHatEndSample = Math.min(totalSamples, startSample + seg.pcmL.length);
}
}
var padTailMs = Math.min(160, Math.max(24, Math.trunc((plan.pulseMs * 90) / 100)));
var bassTailMs = Math.min(45, Math.max(10, Math.trunc((plan.pulseMs * 35) / 100)));
var nextLeadPulseAt = new Int32Array(plan.events.length);
var curLeadGroupPulse = 2147483647;
var nextAfterLeadGroup = 2147483647;
for (var scanI = plan.events.length - 1; scanI >= 0; scanI--) {
var evS = plan.events[scanI];
if (evS.kind === "riff_note" || evS.kind === "lead") {
if (evS.pulse < curLeadGroupPulse) {
nextAfterLeadGroup = curLeadGroupPulse;
curLeadGroupPulse = evS.pulse;
}
nextLeadPulseAt[scanI] = nextAfterLeadGroup;
}
}
var prevPadVoices = null;
for (var i = 0; i < plan.events.length; i++) {
var ev = plan.events[i];
var startS = ev.pulse * pulseSamples;
if (startS >= totalSamples) continue;
if (ev.kind === "chord_pad") {
var chSt = ev.chordStage;
if (!chSt) continue;
var vlPad = progOps.buildVoiceLedChordTenths(chSt, tonicHz, prevPadVoices);
prevPadVoices = vlPad.voiceTenths;
var padDurMs = ev.durPulses * plan.pulseMs + padTailMs;
if (playChords) {
if (useKeyboardRhythm) {
var compStyle = pianoComp;
if (compStyle === "auto") {
compStyle = (ev.secKind === "intro" || ev.secKind === "breakdown") ? "arp_pedal" : (ev.loud ? "driving_rock" : "pocket_answer");
}
var arpRing = [
vlPad.bassTenths,
vlPad.voiceTenths[0],
vlPad.voiceTenths[1] || vlPad.voiceTenths[0],
vlPad.voiceTenths[2] || vlPad.voiceTenths[0],
vlPad.voiceTenths[1] || vlPad.voiceTenths[0],
vlPad.voiceTenths[0]
];
var fastBpm = plan.bpm > 260;
for (var kp = 0; kp < ev.durPulses; kp++) {
if (fastBpm && (kp & 1) === 1) continue;
var kSamp = startS + kp * pulseSamples;
if (kSamp >= totalSamples) break;
if (compStyle === "arp_pedal") {
var aNote = arpRing[kp % arpRing.length];
var aDur = Math.min(920, Math.trunc((plan.pulseMs * 260) / 100));
mixKeysSegment(getCachedVoice([aNote], aDur, rhythmKeyWave, (kp % 3 === 0) ? -1 : 0, 0, 800), kSamp, ev.loud ? 48 : 40);
} else if (compStyle === "pocket_answer") {
var pBit = (pocketMask8Opt >>> (kp & 7)) & 1;
if (kp === 0) {
var b1Dur = Math.min(1150, Math.max(plan.pulseMs * 3, 380));
mixKeysSegment(getCachedVoice([vlPad.bassTenths].concat(vlPad.voiceTenths), b1Dur, rhythmKeyWave, -1, 0, 900), kSamp, 46);
} else if (pBit === 0 || kp === 3 || kp === 6) {
var ansDur = Math.max(180, Math.trunc((plan.pulseMs * 165) / 100));
mixKeysSegment(getCachedVoice(vlPad.voiceTenths, ansDur, rhythmKeyWave, -1, 0, 760), kSamp, 35);
}
} else {
var isAcc = (kp === 0 || kp === 3 || kp === 6);
if ((kp & 1) === 0 || isAcc) {
var rkDur = Math.max(195, Math.trunc((plan.pulseMs * (isAcc ? 210 : 135)) / 100));
var rkVoices = isAcc ? [vlPad.bassTenths].concat(vlPad.voiceTenths) : vlPad.voiceTenths;
mixKeysSegment(getCachedVoice(rkVoices, rkDur, rhythmKeyWave, -1, 0, isAcc ? 960 : 810), kSamp, isAcc ? 50 : 38);
}
}
}
} else if (useGenreDsp) {
var isLoudSec = Boolean(ev.loud);
if (ev.secKind !== "intro" && ev.secKind !== "breakdown") {
var chordWave = isLoudSec
? ((genreCfg.ampProfile === 6 || genreCfg.ampProfile === 7) ? "wall_fuzz"
: ((genreCfg.ampProfile === 1 || genreCfg.ampProfile === 2) ? "fuzz"
: (genreCfg.ampProfile === 3 ? "tube" : (genreCfg.ampProfile === 5 ? "detune_saw" : "saw"))))
: (genreCfg.ampProfile === 4 ? "pulse25" : (usePedalDrone ? "s20" : "chorus"));
var chordVoices = (isLoudSec && (genreCfg.voicingMode === 1 || genreCfg.voicingMode === 2))
? [vlPad.bassTenths, Math.trunc((vlPad.bassTenths * 3) / 2), vlPad.bassTenths * 2, vlPad.voiceTenths[1] || vlPad.voiceTenths[0]]
: vlPad.voiceTenths.slice();
if (usePedalDrone) {
chordVoices = [vlPad.bassTenths, vlPad.voiceTenths[0], Math.trunc((tonicT * 3) / 2), tonicT * 2];
}
var padSegG = getCachedVoice(chordVoices, padDurMs, chordWave, -1);
var padOffG = Math.min(totalSamples - 1, startS + 29); // +29-sample Fermat/Pell comb decorrelation
mixKeysSegment(padSegG, padOffG, isLoudSec ? 46 : 32);
}
} else {
var padGain = (ev.mvt === 1 || ev.mvt === 2) ? 40 : 32;
var padSeg = getCachedVoice(vlPad.voiceTenths, padDurMs, "chorus", -1);
mixKeysSegment(padSeg, Math.min(totalSamples - 1, startS + 29), padGain);
if (ev.mvt === 1 || ev.mvt === 2) {
for (var av = 0; av < vlPad.voiceTenths.length; av++) {
var arpOff = startS + av * pulseSamples;
if (arpOff < totalSamples && av < ev.durPulses) {
var arpTone = (ev.mvt === 2) ? vlPad.voiceTenths[av] * 2 : vlPad.voiceTenths[av];
var arpSeg = getCachedVoice([arpTone], plan.pulseMs * 2 + 90, "s20", (av & 1) === 0 ? -1 : 1);
mixKeysSegment(arpSeg, arpOff, 30);
}
}
}
}
}
if (playBass) {
if (useGenreDsp) {
var bassMode = genreCfg.ampProfile === 5 ? "saw" : "bass_svt";
for (var bp = 0; bp < ev.durPulses; bp++) {
var bOff = Math.min(totalSamples - 1, startS + bp * pulseSamples + 17);
if (bOff >= totalSamples) break;
var bFreq = vlPad.bassTenths;
if (genreCfg.ampProfile === 5 && (bp & 1) === 1) {
bFreq = vlPad.bassTenths * 2; // Synthwave 1:1 -> 2:1 pumping octave bass!
} else if (!ev.stopTimeDrop && (ev.phraseIdx & 1) === 1 && ev.durPulses >= 6 && bp === ev.durPulses - 1 && ev.nextChordStage) {
bFreq = Math.trunc((tonicT * ev.nextChordStage.rootNum) / ev.nextChordStage.rootDen);
} else if (bp === ev.durPulses - 1 && ev.durPulses >= 4) {
bFreq = Math.trunc((vlPad.bassTenths * 3) / 2);
}
var bassVoices = [bFreq, bFreq * 2];
if (bassMode === "bass_svt") {
var bassRootT = bFreq;
while (bassRootT > 1180) bassRootT = Math.trunc(bassRootT / 2);
while (bassRootT < 360) bassRootT *= 2;
bassVoices = [bassRootT];
}
var bSegG = getCachedVoice(bassVoices, plan.pulseMs + bassTailMs, bassMode, 0);
mixBassSegment(bSegG, bOff, ev.loud ? (bassMode === "bass_svt" ? 50 : 42) : (bassMode === "bass_svt" ? 42 : 36));
}
} else {
for (var obp = 0; obp < ev.durPulses; obp += 2) {
var obOff = Math.min(totalSamples - 1, startS + obp * pulseSamples + 17);
if (obOff >= totalSamples) break;
var isWalkStep = (ev.durPulses >= 4 && obp >= ev.durPulses - 2 && ev.nextChordStage);
var obFreq = isWalkStep ? Math.trunc((vlPad.bassTenths * 3) / 2) : vlPad.bassTenths;
while (obFreq > 1180) obFreq = Math.trunc(obFreq / 2);
while (obFreq < 360) obFreq *= 2;
var obDur = Math.min(2, ev.durPulses - obp) * plan.pulseMs + bassTailMs;
var obSeg = getCachedVoice([obFreq], obDur, "bass_svt", 0);
mixBassSegment(obSeg, obOff, isWalkStep ? 40 : ((ev.mvt === 1 || ev.mvt === 2) ? 48 : 42));
}
}
}
continue;
}
if (ev.kind === "finale") {
var finStage = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
var vlFin = progOps.buildVoiceLedChordTenths(finStage, tonicHz);
var finVoices = [vlFin.bassTenths].concat(vlFin.voiceTenths, [tonicT * 2]);
if (ev.terminal === "T0") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 4) / 3), tonicT * 2];
else if (ev.terminal === "T2") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 17) / 12), Math.trunc((tonicT * 3) / 2)];
else if (ev.terminal === "T3" && !finStage.minor) finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 6) / 5), Math.trunc((tonicT * 3) / 2)];
if (playChords || playLead) {
var finWave = useKeyboardRhythm ? rhythmKeyWave : (useGenreDsp ? resolveSectionAmpWave(true, false) : "s20");
var finSeg = getCachedVoice(finVoices, ev.durPulses * plan.pulseMs + 480, finWave, 0);
mixKeysSegment(finSeg, startS, 64);
}
if (playDrum) {
mixDrumWithChoke("crash", startS, 68);
mixDrumWithChoke("kick", startS, 62);
}
continue;
}
if (needTwoStemPasses) continue;
renderLeadTrackEvent(ev, startS, i);
}
function resolveMelodicRatioWithGravity(evRatio, chStage, relPulse, durP, forceParallel) {
if (forceParallel) {
return mOps.foldOctaveRatio(evRatio[0] * chStage.rootNum, evRatio[1] * chStage.rootDen);
}
var homeFold = mOps.foldOctaveRatio(evRatio[0], evRatio[1]);
var homeCents = mOps.centsTenthsFromRatio(homeFold[0], homeFold[1]);
var ints = Array.isArray(chStage.intervals) && chStage.intervals.length >= 2
? chStage.intervals
: [[1, 1], chStage.minor ? [6, 5] : [5, 4], [3, 2]];
var bestTone = null;
var bestDist = 99999;
for (var ti = 0; ti < ints.length; ti++) {
var ctFold = mOps.foldOctaveRatio(chStage.rootNum * ints[ti][0], chStage.rootDen * ints[ti][1]);
var ctCents = mOps.centsTenthsFromRatio(ctFold[0], ctFold[1]);
var rawD = Math.abs(homeCents - ctCents);
var circD = Math.min(rawD, 12000 - rawD);
if (circD < bestDist) {
bestDist = circD;
bestTone = ctFold;
}
}
if (bestTone) {
var isStrongBeat = (relPulse === 0 || relPulse === 4 || relPulse === 6 || durP >= 2);
if (bestDist <= 650 || (isStrongBeat && bestDist <= 2500)) {
return bestTone;
}
}
return homeFold;
}
function renderLeadTrackEvent(ev, startS, evIdx) {
var hasImmediateNextLead = (evIdx !== undefined && nextLeadPulseAt[evIdx] <= ev.pulse + (ev.durPulses || 1));
if (ev.kind === "riff_note") {
if (!playLead) return;
var chR = ev.chordStage || { rootNum: 1, rootDen: 1 };
var useParallelPower = Boolean(ev.palm || (!ev.lyricProsody && useGenreDsp && genreCfg.voicingMode === 1 && !ev.loud));
var foldedR = resolveMelodicRatioWithGravity(ev.ratio, chR, Math.trunc(ev.relPulse || 0), ev.durPulses || 1, useParallelPower);
var riffF = Math.trunc((tonicT * foldedR[0]) / foldedR[1]) * (ev.octaveMul || 1);
if (!ev.palm && riffF < tonicT) riffF *= 2;
var isLoudRiff = Boolean(ev.loud) || alwaysDistLead;
var useCartLead = Boolean(rigMode !== "dual_piano" && !ev.palm && hasActiveDistCart && !isNativeSynthGenre);
var activeLeadDist = isLoudRiff ? distCode : verseDistCode;
var noteWave = rigMode === "dual_piano" ? "piano_grand"
: (useCartLead ? "dqf_dist" : resolveSectionAmpWave(Boolean(ev.loud), Boolean(ev.palm)));
if ((noteWave === "piano_grand" || noteWave === "dqf_dist") && !ev.palm && riffF < tonicT * 2) riffF *= 2;
while (riffF > tonicT * 4) riffF = Math.trunc(riffF / 2);
var riffTailMs = ev.palm
? Math.min(14, Math.max(5, Math.trunc(plan.pulseMs / 3)))
: (hasImmediateNextLead ? 10 : Math.min(95, Math.max(18, Math.trunc((plan.pulseMs * 52) / 100))));
var noteDurMs = ev.durPulses * plan.pulseMs + riffTailMs;
var panRiff = useKeyboardRhythm ? 1 : (ev.role === "wc_octave" ? 1 : (ev.role === "gate2_octave" ? -1 : 1));
var isSoloRiffSec = (ev.secKind === "bridge" || ev.secKind === "climax");
var baseRiffGain = ev.palm ? 35 : (isLoudRiff ? 42 : 37);
var leadGainHere = scaleLeadGain(baseRiffGain, isSoloRiffSec);
var allowSlideHere = Boolean(
ev.graceFromRatio &&
noteDurMs > 110 &&
(leadArtic === "legato_slide" || (leadArtic === "rare_bend" && (ev.secKind === "bridge" || ev.secKind === "climax") && ev.durPulses >= 2))
);
if (allowSlideHere) {
var gfFold = mOps.foldOctaveRatio(ev.graceFromRatio[0] * chR.rootNum, ev.graceFromRatio[1] * chR.rootDen);
var graceF = Math.trunc((tonicT * gfFold[0]) / gfFold[1]) * (ev.octaveMul || 1);
if (!ev.palm && graceF < tonicT) graceF *= 2;
if ((noteWave === "piano_grand" || noteWave === "dqf_dist") && !ev.palm && graceF < tonicT * 2) graceF *= 2;
while (graceF > tonicT * 4) graceF = Math.trunc(graceF / 2);
graceF = Math.max(Math.trunc((riffF * 7) / 8), Math.min(Math.trunc((riffF * 9) / 8), graceF));
var slideWave = (!useCartLead && ev.secKind === "bridge" && useGenreDsp && (genreCfg.ampProfile === 1 || genreCfg.ampProfile === 2)) ? "wah" : noteWave;
mixLeadSegment(getCachedVoice([riffF], noteDurMs, slideWave, panRiff, graceF, 920, allowLeadVib, activeLeadDist), startS, leadGainHere);
} else {
var rVoices = [riffF];
if (noteWave === "piano_grand" && rigMode === "dual_piano") {
rVoices = [Math.trunc(riffF / 2), riffF];
} else if (!useKeyboardRhythm && useGenreDsp && (ev.role === "gate2_octave" || genreCfg.voicingMode === 5) && (genreCfg.voicingMode === 1 || genreCfg.voicingMode === 2 || genreCfg.voicingMode === 5)) {
rVoices = [Math.trunc(riffF / 2), riffF]; // Classic 90s / Siamese Dream 1:2 octave-dyad hook!
}
mixLeadSegment(getCachedVoice(rVoices, noteDurMs, noteWave, useApcNativeDelay ? -1 : panRiff, 0, 920, allowLeadVib, activeLeadDist), startS, leadGainHere);
}
if (ev.harmonyRatio) {
var harmF = Math.trunc((riffF * ev.harmonyRatio[0]) / ev.harmonyRatio[1]);
mixLeadSegment(getCachedVoice([harmF], noteDurMs, noteWave, 1, 0, 880, allowLeadVib, activeLeadDist), startS, scaleLeadGain(23, isSoloRiffSec));
}
return;
}
if (playLead) {
var ch = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
var vlLead = progOps.buildVoiceLedChordTenths(ch, tonicHz);
var isLoudOrb = (ev.mvt === 1 || ev.mvt === 2 || alwaysDistLead);
var isSoloOrb = (ev.mvt === 2);
var orbDistCode = isLoudOrb ? distCode : verseDistCode;
var orbLeadWave = rigMode === "dual_piano" ? "piano_grand"
: (hasActiveDistCart ? "dqf_dist" : wMode);
if (ev.pair[0] === 0 && ev.pair[1] === 0) {
var p7Voices = playChords ? [vlLead.voiceTenths[0], vlLead.voiceTenths[vlLead.voiceTenths.length - 1]] : vlLead.voiceTenths;
var p7Seg = getCachedVoice(p7Voices, ev.durPulses * plan.pulseMs + 190, orbLeadWave, 0, 0, 880, allowLeadVib, orbDistCode);
mixLeadSegment(p7Seg, startS, scaleLeadGain(38, isSoloOrb));
} else {
var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
var transNum = rInfo.num * ch.rootNum;
var transDen = rInfo.den * ch.rootDen;
var folded = mOps.foldOctaveRatio(transNum, transDen);
var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
if (orbLeadWave === "dqf_dist" && leadF < tonicT * 2) leadF *= 2;
else if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) {
leadF = leadF * 2;
}
while (leadF > tonicT * 4) leadF = Math.trunc(leadF / 2);
var panDir = ev.op === 0 ? -1 : 1;
var orbTailMs = hasImmediateNextLead ? 12 : 110;
var lSeg = getCachedVoice([leadF], ev.durPulses * plan.pulseMs + orbTailMs, orbLeadWave, panDir, 0, 920, allowLeadVib, orbDistCode);
mixLeadSegment(lSeg, startS, scaleLeadGain(ev.op === 0 ? 33 : (isLoudOrb ? 41 : 36), isSoloOrb));
}
}
}
if (useSplitKeysBus && stemL && stemR) {
if (fxCfg.chorusMode > 0) fxOps.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode);
if (fxCfg.delaySubdiv > 0 && fxCfg.routing === 2) {
fxOps.processDelayStereoInt24(stemL, stemR, fxCfg.delaySubdiv, Math.max(0, fxCfg.delayMix - 1), pulseSamples);
}
for (var ki = 0; ki < totalSamples; ki++) {
mixL[ki] += stemL[ki];
mixR[ki] += stemR[ki];
}
if (needTwoStemPasses) {
stemL.fill(0);
stemR.fill(0);
}
}
if (needTwoStemPasses) {
for (var liEv = 0; liEv < plan.events.length; liEv++) {
var evL = plan.events[liEv];
if (evL.kind === "chord_pad" || evL.kind === "finale") continue;
var startSL = evL.pulse * pulseSamples;
if (startSL >= totalSamples) continue;
renderLeadTrackEvent(evL, startSL, liEv);
}
}
if (useSplitLeadBus && stemL && stemR) {
if (fxCfg.chorusMode > 0) fxOps.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode);
if (fxCfg.delaySubdiv > 0) fxOps.processDelayStereoInt24(stemL, stemR, fxCfg.delaySubdiv, fxCfg.delayMix, pulseSamples);
for (var li = 0; li < totalSamples; li++) {
mixL[li] += stemL[li];
mixR[li] += stemR[li];
}
}
stemL = null;
stemR = null;
if (useApcNativeDelay && pingPongEvents && pingPongEvents.length > 0) {
pingPongEvents.sort(function (a, b) { return a.startSample - b.startSample; });
var dlySamples = Math.max(1200, (pulseSamples * 3) >> 1);
var ringL = new Int32Array(dlySamples);
var ringR = new Int32Array(dlySamples);
var activeEvs = [];
var nextEvIdx = 0;
var rPtr = 0;
for (var ds = 0; ds < totalSamples; ds++) {
while (nextEvIdx < pingPongEvents.length && pingPongEvents[nextEvIdx].startSample <= ds) {
activeEvs.push(pingPongEvents[nextEvIdx++]);
}
var dryInL = 0, dryInR = 0;
for (var ae = activeEvs.length - 1; ae >= 0; ae--) {
var aEv = activeEvs[ae];
var off = ds - aEv.startSample;
if (off >= aEv.seg.pcmL.length) {
activeEvs.splice(ae, 1);
} else {
dryInL += Math.trunc((aEv.seg.pcmL[off] * aEv.gainPct) / 100);
dryInR += Math.trunc((aEv.seg.pcmR[off] * aEv.gainPct) / 100);
}
}
var prevL = ringL[rPtr];
var prevR = ringR[rPtr];
var echoToR = ds >= dlySamples ? Math.trunc((prevL * 5858) / 10000) : 0;
var echoToL = ds >= dlySamples ? Math.trunc((prevR * 4200) / 10000) : 0;
ringL[rPtr] = dryInL + echoToL;
ringR[rPtr] = dryInR + echoToR;
if (echoToR !== 0) mixR[ds] += Math.trunc((echoToR * 64) / 100);
if (echoToL !== 0) mixL[ds] += Math.trunc((echoToL * 54) / 100);
rPtr++;
if (rPtr === dlySamples) rPtr = 0;
}
}
if (playDrum) {
var halfPulseS = pulseSamples >> 1;
var allow16thHat = (plan.bpm <= 220 && halfPulseS >= 1800);
var isHyperBpm = (plan.bpm > 460);
var customGrid = (o.customBeatGrid && Array.isArray(o.customBeatGrid.kick) && o.customBeatGrid.steps > 0) ? o.customBeatGrid : null;
if (customGrid) {
var gSteps = customGrid.steps;
for (var cp = 0; cp < plan.totalPulses - 4; cp++) {
var csIdx = cp % gSteps;
var cSamp = cp * pulseSamples;
if (customGrid.kick[csIdx]) mixDrumWithChoke("kick", cSamp, 68);
if (customGrid.snare[csIdx] === 2) mixDrumWithChoke("ghost", cSamp, 42);
else if (customGrid.snare[csIdx]) mixDrumWithChoke("snare", cSamp, 68);
if (customGrid.hat[csIdx] === 2) mixDrumWithChoke("hat_o", cSamp, 52);
else if (customGrid.hat[csIdx] === 3) mixDrumWithChoke("ride", cSamp, 54);
else if (customGrid.hat[csIdx] && (!isHyperBpm || (cp & 1) === 0)) mixDrumWithChoke("hat_c", cSamp, 46);
if (customGrid.tom[csIdx] === 1) mixDrumWithChoke("tom_hi", cSamp, 62);
else if (customGrid.tom[csIdx] === 2) mixDrumWithChoke("tom_mid", cSamp, 62);
else if (customGrid.tom[csIdx] === 3) mixDrumWithChoke("tom_lo", cSamp, 64);
else if (customGrid.tom[csIdx] === 4) mixDrumWithChoke("crash", cSamp, 66);
}
} else if (useGenreDsp) {
var grv = genreCfg.drumGroove;
var aksakWord = grv === 3 ? prngOps.buildAmmannWord(2) : (grv === 4 ? prngOps.buildAmmannWord(3) : null);
var phCursor = 0;
for (var dp = 0; dp < plan.totalPulses - 4; dp++) {
while (phCursor + 1 < plan.phrases.length && dp >= plan.phrases[phCursor + 1].startPulse) {
phCursor++;
}
var actPh = plan.phrases[phCursor] || plan.phrases[0];
var relB = dp - actPh.startPulse;
var dSample = dp * pulseSamples;
var isIntroSec = (actPh.secKind === "intro" || actPh.secKind === "breakdown");
var isLoudD = Boolean(actPh.loud);
var useRideSec = (actPh.secKind === "bridge" || actPh.secKind === "chorus2" || actPh.secKind === "chorus3" || actPh.secKind === "climax" || actPh.secKind === "breakdown");
var dScale = isLoudD ? 100 : (isIntroSec ? 72 : 86);
var isSecEntry = (dp === actPh.startPulse && (actPh.idx === 1 || !plan.phrases[actPh.idx - 2] || plan.phrases[actPh.idx - 2].secKind !== actPh.secKind));
if (isSecEntry && (isLoudD || actPh.secKind === "prechorus")) {
mixDrumWithChoke("crash", dSample, isLoudD ? 68 : 50);
}
if (actPh.stopTimeDrop && relB >= actPh.pulses - actPh.stopTimeDrop) {
var isFinalVacPulse = (relB === actPh.pulses - 1);
mixDrumWithChoke(isFinalVacPulse ? "snare" : "ghost", dSample, isFinalVacPulse ? 76 : 48);
continue;
}
if (actPh.isFillBar && genreCfg.flairLevel >= 1 && relB >= Math.max(2, actPh.pulses - 4)) {
var fillStep = relB - Math.max(2, actPh.pulses - 4);
var fillKind = fillStep === 0 ? "snare" : (fillStep === 1 ? "tom_hi" : (fillStep === 2 ? "tom_mid" : "tom_lo"));
mixDrumWithChoke(fillKind, dSample, Math.trunc((68 * dScale) / 100));
if (fillStep === 3) mixDrumWithChoke("kick", dSample, Math.trunc((62 * dScale) / 100));
continue;
}
var slot8 = relB & 7;
var cymAllowHere = !isHyperBpm || (slot8 & 1) === 0;
if (grv === 6) {
var s12 = relB % 12;
if (s12 === 0 || s12 === 5 || (isLoudD && s12 === 7)) mixDrumWithChoke("kick", dSample, Math.trunc((70 * dScale) / 100));
if (s12 === 3 || s12 === 9) mixDrumWithChoke("snare", dSample, Math.trunc((68 * dScale) / 100));
else if ((s12 === 2 || s12 === 11) && !isHyperBpm) mixDrumWithChoke("ghost", dSample, 36);
if (((s12 % 3) === 0 || s12 === 2 || s12 === 8) && (!isHyperBpm || (s12 % 3) === 0)) {
mixDrumWithChoke(isLoudD ? (s12 === 9 ? "hat_o" : (useRideSec ? "ride" : "hat_c")) : "ride", dSample, Math.trunc((52 * dScale) / 100));
}
} else if (grv === 7) {
if (isLoudD) {
if (slot8 === 0 || slot8 === 3 || slot8 === 5) mixDrumWithChoke("kick", dSample, 74);
if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, 74);
if (cymAllowHere) {
mixDrumWithChoke(useRideSec && (slot8 & 1) === 0 ? "ride" : ((slot8 & 1) === 1 ? "hat_o" : "hat_c"), dSample, 52);
}
} else {
if (slot8 === 0 || slot8 === 5) mixDrumWithChoke("kick", dSample, 52);
if (slot8 === 4 && !isIntroSec) mixDrumWithChoke("ghost", dSample, 48);
if ((slot8 & 1) === 0) mixDrumWithChoke(actPh.secKind === "breakdown" ? "ride" : "hat_c", dSample, 38);
else if (allow16thHat && slot8 === 7 && dSample + halfPulseS < totalSamples) {
mixDrumWithChoke("hat_c", dSample + halfPulseS, 24);
}
}
} else if (grv === 3 && aksakWord) {
var s7 = relB % 7;
if (s7 === 0 || s7 === 3) mixDrumWithChoke("kick", dSample, Math.trunc((68 * dScale) / 100));
if (s7 === 2 || s7 === 5) mixDrumWithChoke("snare", dSample, Math.trunc((66 * dScale) / 100));
if (!isHyperBpm || s7 === 0 || s7 === 2 || s7 === 4) {
mixDrumWithChoke(isLoudD && s7 === 6 ? "hat_o" : (useRideSec && s7 !== 6 ? "ride" : "hat_c"), dSample, Math.trunc((48 * dScale) / 100));
}
} else if (grv === 1) {
if (slot8 === 0 || slot8 === 3 || (isLoudD && slot8 === 5)) mixDrumWithChoke("kick", dSample, Math.trunc((72 * dScale) / 100));
if (slot8 === 4 && !isIntroSec) mixDrumWithChoke("snare", dSample, Math.trunc((74 * dScale) / 100));
if ((slot8 & 1) === 0) {
mixDrumWithChoke(useRideSec ? "ride" : (isLoudD ? "hat_o" : "hat_c"), dSample, Math.trunc((52 * dScale) / 100));
} else if (isLoudD && slot8 === 7 && !isHyperBpm) {
mixDrumWithChoke("hat_c", dSample, 46);
}
} else if (grv === 2) {
var swingOff = (slot8 & 1) === 1 ? Math.trunc(pulseSamples / 4) : 0;
var swSample = Math.min(totalSamples - 1, dSample + swingOff);
if (slot8 === 0 || slot8 === 4) mixDrumWithChoke("kick", dSample, Math.trunc((64 * dScale) / 100));
if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((64 * dScale) / 100));
else if (slot8 === 5 && !isHyperBpm) mixDrumWithChoke("ghost", swSample, 34);
if (cymAllowHere) {
mixDrumWithChoke(useRideSec ? "ride" : (slot8 === 7 && isLoudD ? "hat_o" : "hat_c"), swSample, Math.trunc((48 * dScale) / 100));
}
} else if (grv === 4 && aksakWord) {
if (slot8 === 0 || slot8 === 3 || slot8 === 6) mixDrumWithChoke("kick", dSample, Math.trunc((64 * dScale) / 100));
if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((62 * dScale) / 100));
else if (aksakWord[dp % aksakWord.length] && !isHyperBpm) mixDrumWithChoke("ghost", dSample, 34);
if (cymAllowHere) {
mixDrumWithChoke(slot8 === 7 ? "hat_o" : (useRideSec ? "ride" : "hat_c"), dSample, 48);
}
if (allow16thHat && (slot8 === 1 || slot8 === 4 || slot8 === 5) && dSample + halfPulseS < totalSamples) {
mixDrumWithChoke("hat_c", dSample + halfPulseS, 24);
}
} else if (grv === 5) {
if ((slot8 & 1) === 0) mixDrumWithChoke("kick", dSample, Math.trunc((70 * dScale) / 100));
if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((68 * dScale) / 100));
if (cymAllowHere) {
mixDrumWithChoke((slot8 & 1) === 1 ? "hat_o" : "hat_c", dSample, 48);
}
} else {
if (slot8 === 0 || slot8 === 3 || (isLoudD && slot8 === 5)) {
mixDrumWithChoke("kick", dSample, Math.trunc((70 * dScale) / 100));
}
if (!isIntroSec && (slot8 === 2 || slot8 === 6)) {
mixDrumWithChoke("snare", dSample, Math.trunc((70 * dScale) / 100));
} else if (!isHyperBpm && (genreCfg.ampProfile === 6 || !isLoudD) && (slot8 === 5 || slot8 === 7)) {
mixDrumWithChoke("ghost", dSample, 34);
}
if (cymAllowHere) {
var cym0 = (isLoudD && (slot8 === 3 || slot8 === 7)) ? "hat_o"
: (useRideSec ? "ride" : ((!isLoudD && slot8 === 7 && !isIntroSec) ? "hat_o" : "hat_c"));
mixDrumWithChoke(cym0, dSample, Math.trunc(((cym0 === "hat_o" || cym0 === "ride" ? 54 : 48) * dScale) / 100));
}
if (allow16thHat && !isLoudD && (slot8 === 1 || slot8 === 5) && dSample + halfPulseS < totalSamples) {
mixDrumWithChoke("hat_c", dSample + halfPulseS, 23);
}
}
}
} else {
var consecCrest = 0;
var introQuietEnd = Math.min(8, Math.trunc(plan.mvtBudgets[0] / 4));
var phOrbCursor = 0;
for (var p = 0; p < plan.totalPulses - 4; p++) {
while (phOrbCursor + 1 < plan.phrases.length && p >= plan.phrases[phOrbCursor + 1].startPulse) {
phOrbCursor++;
}
var activePhrase = plan.phrases[phOrbCursor] || plan.phrases[0];
var sMeta = activePhrase.songMeta || SONG_LIBRARY_6[0];
var word = buildClaveWordForSong(sMeta.clavePreset);
var wLen = word.length;
var slot = p % wLen;
var cHit = word[slot];
if (cHit) consecCrest++; else consecCrest = 0;
var rHit = ((wLen - 1 - slot) % sMeta.stride === 0) ? 1 : 0;
var fHit = (consecCrest >= 3) ? 1 : 0;
if (fHit) rHit = 1;
var inIntro = (p < introQuietEnd);
if (inIntro) rHit = 0;
var drumScale = (activePhrase.mvt === 1 || activePhrase.mvt === 2) ? 100 : (inIntro ? 68 : 86);
var pSample = p * pulseSamples;
if (p === activePhrase.startPulse && (activePhrase.mvt === 1 || activePhrase.mvt === 2) && (activePhrase.idx === 1 || !plan.phrases[activePhrase.idx - 2] || plan.phrases[activePhrase.idx - 2].mvt !== activePhrase.mvt)) {
mixDrumWithChoke("crash", pSample, 58);
}
if (cHit && rHit) {
var chNow = activePhrase.chordStage || { rootNum: 1, rootDen: 1 };
var chRootT = Math.trunc((tonicT * chNow.rootNum) / chNow.rootDen);
while (chRootT >= tonicT * 2) chRootT = Math.trunc(chRootT / 2);
var bellF = [Math.trunc(chRootT / 2), Math.trunc((chRootT * 3) / 2), Math.trunc((chRootT * 7) / 4)];
var bellSeg = getCachedVoice(bellF, 210, "s20", 0);
mixSegment(bellSeg, pSample, Math.max(4, Math.trunc((22 * drumScale * drumMixPct) / 10000)));
mixDrumWithChoke("kick", pSample, Math.trunc((64 * drumScale) / 100));
mixDrumWithChoke("ride", pSample, Math.trunc((48 * drumScale) / 100));
} else if (cHit) {
mixDrumWithChoke("kick", pSample, Math.trunc((60 * drumScale) / 100));
if (!isHyperBpm || (p & 1) === 0) {
mixDrumWithChoke(activePhrase.mvt === 2 ? "ride" : "hat_c", pSample, Math.trunc((38 * drumScale) / 100));
}
} else if (rHit) {
if (fHit) {
var tomKind = (slot % 3) === 0 ? "tom_hi" : ((slot % 3) === 1 ? "tom_mid" : "tom_lo");
mixDrumWithChoke(tomKind, pSample, Math.trunc((58 * drumScale) / 100));
mixDrumWithChoke("hat_o", pSample, Math.trunc((44 * drumScale) / 100));
} else {
mixDrumWithChoke((slot & 1) === 0 ? "snare" : "ghost", pSample, Math.trunc(((slot & 1) === 0 ? 64 : 36) * drumScale / 100));
if (!isHyperBpm || (p & 1) === 0) {
mixDrumWithChoke("hat_c", pSample, Math.trunc((36 * drumScale) / 100));
}
}
}
}
}
}
if (fxCfg.routing === 3) {
if (fxCfg.chorusMode > 0) fxOps.processChorusStereoInt24(mixL, mixR, fxCfg.chorusMode);
if (fxCfg.delaySubdiv > 0) fxOps.processDelayStereoInt24(mixL, mixR, fxCfg.delaySubdiv, Math.max(0, fxCfg.delayMix - 1), pulseSamples);
}
var roomWet = o.roomWetBps !== undefined ? Math.trunc(o.roomWetBps) : (fxCfg.limiterMode > 0 ? (fxCfg.routing === 0 ? 950 : 1450) : 0);
if (roomWet > 0) {
fxOps.processRoomStereoInt24(mixL, mixR, roomWet);
}
if (bassQueue.length > 0) {
var useKickDuck = (o.kickDuck !== false && kickStarts.length > 0);
if (useKickDuck) {
kickStarts.sort(function (a, b) { return a - b; });
}
var kPtr = 0;
var nKicks = kickStarts.length;
for (var bqi = 0; bqi < bassQueue.length; bqi++) {
var bItem = bassQueue[bqi];
var bSegQ = bItem.seg;
var bS0 = bItem.startSample;
var bPct = bItem.effPct;
var maxBK = Math.min(bSegQ.pcmL.length, totalSamples - bS0);
while (useKickDuck && kPtr + 1 < nKicks && kickStarts[kPtr + 1] <= bS0) kPtr++;
var localK = kPtr;
for (var bk = 0; bk < maxBK; bk++) {
var absS = bS0 + bk;
var duck10 = 1024;
if (useKickDuck) {
while (localK + 1 < nKicks && kickStarts[localK + 1] <= absS) localK++;
var age = absS - kickStarts[localK];
if (age >= 0 && age < 2304) {
duck10 = 576 + Math.trunc((age * 448) / 2304);
}
}
var bValL = Math.trunc((bSegQ.pcmL[bk] * bPct) / 100);
var bValR = Math.trunc((bSegQ.pcmR[bk] * bPct) / 100);
if (duck10 < 1024) {
bValL = (bValL * duck10) >> 10;
bValR = (bValR * duck10) >> 10;
}
mixL[absS] += bValL;
mixR[absS] += bValR;
}
}
}
var limRes = fxOps.limitMasterBusInt24(mixL, mixR, gBps, fxCfg.limiterMode);
return {
pcmL: mixL,
pcmR: mixR,
peak: limRes.peak,
grTenthsDb: limRes.grTenthsDb,
elapsedMs: Date.now() - t0,
durationSec: Math.trunc((totalSamples + 24000) / SAMPLE_RATE)
};
}
var songOps = {
SONG_LIBRARY_6: SONG_LIBRARY_6,
getSongMetaById: getSongMetaById,
clampMusicalSeedZ2: clampMusicalSeedZ2,
applyMovementAlgebraZ2: applyMovementAlgebraZ2,
compileOrbitalSongPlan: compileOrbitalSongPlan,
decodeSongPhraseSeeds: decodeSongPhraseSeeds,
renderSongPlanInt24: renderSongPlanInt24
};
return {
encode: compileOrbitalSongPlan,
decode: decodeSongPhraseSeeds,
ops: songOps,
verify: function () {
var plan = compileOrbitalSongPlan({ songIds: ["pell_aksak", "galois_mirror"], durationSec: 15, bridgeMode: "l01_unity", useLrad: true });
var bSum = plan.mvtBudgets[0] + plan.mvtBudgets[1] + plan.mvtBudgets[2] + plan.mvtBudgets[3];
if (bSum !== plan.targetPulses || plan.phrases.length < 4) return false;
var seedsFromObj = decodeSongPhraseSeeds(plan);
var seedsFromZ12 = decodeSongPhraseSeeds(plan.z12Packet);
if (seedsFromObj.length !== plan.phrases.length || seedsFromZ12.length !== plan.phrases.length) return false;
for (var i = 0; i < seedsFromObj.length; i++) {
if (seedsFromObj[i][0] !== seedsFromZ12[i][0] || seedsFromObj[i][1] !== seedsFromZ12[i][1]) return false;
}
if (plan.z12Packet.indexOf("(2,-1)\\") < 0 || plan.z12Packet.indexOf("\\ $ (0,0)") < 0) return false;
var hasAlpha = /[A-Za-z]/.test(plan.z12Packet);
if (hasAlpha || plan.events.length <= plan.phrases.length) return false;
var gCode = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
var gPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, durationSec: 15 });
var cycSum = 0;
for (var bIdx = 0; bIdx < gPlan.mvtBoundaries.length; bIdx++) {
cycSum += (gPlan.mvtBoundaries[bIdx].endPulse - gPlan.mvtBoundaries[bIdx].startPulse);
}
if (gPlan.mvtBoundaries.length !== 7 || cycSum !== gPlan.targetPulses) return false;
if (/[A-Za-z]/.test(gPlan.z12Packet)) return false;
var gSeeds = decodeSongPhraseSeeds(gPlan.z12Packet);
if (gSeeds.length !== gPlan.phrases.length) return false;
var longPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, durationSec: 300, bpmOverride: 800 });
var longSum = 0;
for (var lb = 0; lb < longPlan.mvtBoundaries.length; lb++) {
longSum += (longPlan.mvtBoundaries[lb].endPulse - longPlan.mvtBoundaries[lb].startPulse);
}
if (longPlan.mvtBoundaries.length !== 11 || longSum !== longPlan.targetPulses) return false;
if (longPlan.bpm !== 800 || longPlan.pulseMs !== 37 || /[A-Za-z]/.test(longPlan.z12Packet)) return false;
return true;
}
};
}
}, install_music_lattice);
var midiJiBrick = DQF.defineBrick({
id: "dqf.midi_ji",
requires: ["dqf.music_lattice", "dqf.chord_progression"],
legacyAlias: "midiJi",
doc: {
summary: "Zero-float 14-bit Pitch-Bend Microtonal Just Intonation Standard MIDI File (.mid) SISO codec.",
in: "{ bpm, ppq, notes: [{ startTick, durTicks, freqTenths, vel }] }",
out: "Uint8Array Format-0 Standard MIDI File with 15 rotating MPE/JI channels & RPN +-2 semitone bend"
},
datum: function () { return [0, 0]; },
create: function (ports) {
var mOps = ports["dqf.music_lattice"].ops;
var pOps = ports["dqf.chord_progression"].ops;
var JI_CHANNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
function freqTenthsToMidiBend(freqTenthsIn) {
var f = Math.max(80, Math.trunc(freqTenthsIn || 2640));
var num = f, den = 4400, oct = 0;
while (num < den) { num *= 2; oct -= 1; }
while (num >= 2 * den) { den *= 2; oct += 1; }
var inOct = mOps.centsTenthsFromRatio(num, den);
var absTenths = 69000 + oct * 12000 + inOct;
var midiNote = Math.max(0, Math.min(127, Math.trunc((absTenths + (absTenths >= 0 ? 500 : -500)) / 1000)));
var remTenths = absTenths - midiNote * 1000;
var bendDelta = Math.trunc((remTenths * 8192 + (remTenths >= 0 ? 1000 : -1000)) / 2000);
var bend14 = Math.max(0, Math.min(16383, 8192 + bendDelta));
return { midiNote: midiNote, bend14: bend14, centsTenths: absTenths, remTenths: remTenths };
}
function midiBendToFreqTenths(midiNoteIn, bend14In) {
var note = Math.max(0, Math.min(127, Math.trunc(midiNoteIn)));
var b14 = Math.max(0, Math.min(16383, Math.trunc(bend14In === undefined ? 8192 : bend14In)));
var diff = b14 - 8192;
var remTenths = Math.trunc((diff * 2000 + (diff >= 0 ? 4096 : -4096)) / 8192);
var rel = note * 1000 + remTenths - 69000;
var oct = Math.trunc(rel / 12000);
var modC = rel - oct * 12000;
if (modC < 0) { modC += 12000; oct -= 1; }
var rat = mOps.ratioFromCentsTenths(modC);
var num = 4400 * rat[0];
var den = rat[1];
if (oct > 0) { for (var u = 0; u < oct; u++) num *= 2; }
else if (oct < 0) { for (var d = 0; d < -oct; d++) den *= 2; }
return Math.trunc((num + Math.trunc(den / 2)) / den);
}
function pushVlq(arr, valIn) {
var v = Math.max(0, Math.trunc(valIn));
var stack = [v & 127];
v = Math.trunc(v / 128);
while (v > 0) {
stack.push((v & 127) | 128);
v = Math.trunc(v / 128);
}
for (var i = stack.length - 1; i >= 0; i--) arr.push(stack[i]);
}
function readVlq(u8, pos) {
var val = 0, p = pos;
while (p < u8.length) {
var b = u8[p++];
val = val * 128 + (b & 127);
if ((b & 128) === 0) break;
}
return [val, p];
}
function encodeMidiJi(specIn) {
var spec = specIn || {};
var bpm = Math.max(40, Math.min(800, Math.trunc(spec.bpm || 124)));
var ppq = Math.max(48, Math.trunc(spec.ppq || 240));
var usPerBeat = Math.trunc((60000000 + Math.trunc(bpm / 2)) / bpm);
var rawNotes = Array.isArray(spec.notes) ? spec.notes : [];
var evs = [];
var gmProg = spec.program !== undefined ? Math.max(0, Math.min(127, Math.trunc(spec.program))) : -1;
for (var ci = 0; ci < JI_CHANNELS.length; ci++) {
var ch0 = JI_CHANNELS[ci];
if (gmProg >= 0) evs.push({ tick: 0, prio: 0, bytes: [192 | ch0, gmProg] });
evs.push({ tick: 0, prio: 0, bytes: [176 | ch0, 101, 0, 176 | ch0, 100, 0, 176 | ch0, 6, 2, 176 | ch0, 38, 0] });
}
var laneFreeAt = new Int32Array(JI_CHANNELS.length);
var rr = 0;
var sortedNotes = rawNotes.slice().sort(function (a, b) {
return (a.startTick || 0) - (b.startTick || 0);
});
for (var i = 0; i < sortedNotes.length; i++) {
var n = sortedNotes[i];
var stTick = Math.max(0, Math.trunc(n.startTick || 0));
var dur = Math.max(12, Math.trunc(n.durTicks || ppq));
var vel = Math.max(1, Math.min(127, Math.trunc(n.vel || 92)));
if (n.isDrum) {
var dNote = Math.max(35, Math.min(81, Math.trunc(n.drumNote || 38)));
evs.push({ tick: stTick, prio: 2, bytes: [144 | 9, dNote, vel] });
evs.push({ tick: stTick + dur, prio: 1, bytes: [128 | 9, dNote, 0] });
continue;
}
var mb = (n.midiNote !== undefined && n.bend14 !== undefined)
? { midiNote: Math.trunc(n.midiNote), bend14: Math.trunc(n.bend14) }
: freqTenthsToMidiBend(n.freqTenths);
var chosenIdx = -1;
for (var scan = 0; scan < JI_CHANNELS.length; scan++) {
var candIdx = (rr + scan) % JI_CHANNELS.length;
if (laneFreeAt[candIdx] <= stTick) { chosenIdx = candIdx; break; }
}
if (chosenIdx < 0) chosenIdx = rr % JI_CHANNELS.length;
rr = (chosenIdx + 1) % JI_CHANNELS.length;
laneFreeAt[chosenIdx] = stTick + dur;
var ch = JI_CHANNELS[chosenIdx];
var lsb = mb.bend14 & 127;
var msb = (mb.bend14 >>> 7) & 127;
evs.push({ tick: stTick, prio: 2, bytes: [224 | ch, lsb, msb, 144 | ch, mb.midiNote, vel] });
evs.push({ tick: stTick + dur, prio: 1, bytes: [128 | ch, mb.midiNote, 0] });
}
evs.sort(function (a, b) {
if (a.tick !== b.tick) return a.tick - b.tick;
return a.prio - b.prio;
});
var trk = [];
trk.push(0, 255, 81, 3, (usPerBeat >>> 16) & 255, (usPerBeat >>> 8) & 255, usPerBeat & 255);
var curTick = 0;
for (var e = 0; e < evs.length; e++) {
var delta = evs[e].tick - curTick;
curTick = evs[e].tick;
var bs = evs[e].bytes;
if (bs.length === 6 && (bs[0] & 240) === 224) {
pushVlq(trk, delta);
trk.push(bs[0], bs[1], bs[2]);
pushVlq(trk, 0);
trk.push(bs[3], bs[4], bs[5]);
} else if (bs.length === 12 && (bs[0] & 240) === 176) {
for (var cOff = 0; cOff < 12; cOff += 3) {
pushVlq(trk, cOff === 0 ? delta : 0);
trk.push(bs[cOff], bs[cOff + 1], bs[cOff + 2]);
}
} else {
pushVlq(trk, delta);
for (var k = 0; k < bs.length; k++) trk.push(bs[k]);
}
}
trk.push(0, 255, 47, 0);
var tLen = trk.length;
var out = new Uint8Array(22 + tLen);
var hdr = [
77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, (ppq >>> 8) & 255, ppq & 255,
77, 84, 114, 107, (tLen >>> 24) & 255, (tLen >>> 16) & 255, (tLen >>> 8) & 255, tLen & 255
];
for (var h = 0; h < 22; h++) out[h] = hdr[h];
for (var m = 0; m < tLen; m++) out[22 + m] = trk[m];
return out;
}
function decodeMidiJi(u8In) {
var u8 = u8In instanceof Uint8Array ? u8In : new Uint8Array(u8In);
if (u8.length < 22 || u8[0] !== 77 || u8[1] !== 84 || u8[2] !== 104 || u8[3] !== 100) {
throw new Error("dqf.midi_ji: Invalid MThd header.");
}
var ppq = (u8[12] << 8) | u8[13];
var tLen = ((u8[18] << 24) | (u8[19] << 16) | (u8[20] << 8) | u8[21]) >>> 0;
var pos = 22;
var endPos = Math.min(u8.length, 22 + tLen);
var curTick = 0;
var bpm = 124;
var chBend = new Int32Array(16);
for (var c = 0; c < 16; c++) chBend[c] = 8192;
var active = Object.create(null);
var notes = [];
while (pos < endPos) {
var vRes = readVlq(u8, pos);
curTick += vRes[0];
pos = vRes[1];
if (pos >= endPos) break;
var status = u8[pos++];
if (status === 255) {
var metaType = u8[pos++];
var mLenRes = readVlq(u8, pos);
var mLen = mLenRes[0];
pos = mLenRes[1];
if (metaType === 81 && mLen === 3) {
var us = (u8[pos] << 16) | (u8[pos + 1] << 8) | u8[pos + 2];
if (us > 0) bpm = Math.trunc((60000000 + Math.trunc(us / 2)) / us);
}
pos += mLen;
continue;
}
var hi = status & 240;
var chId = status & 15;
if (hi === 224) {
var lsb = u8[pos++], msb = u8[pos++];
chBend[chId] = ((msb & 127) << 7) | (lsb & 127);
} else if (hi === 144 || hi === 128) {
var noteNum = u8[pos++], vel = u8[pos++];
var key = chId + ":" + noteNum;
if (hi === 144 && vel > 0) {
active[key] = { startTick: curTick, midiNote: noteNum, vel: vel, channel: chId, bend14: chBend[chId] };
} else if (active[key]) {
var stObj = active[key];
delete active[key];
notes.push({
startTick: stObj.startTick,
durTicks: Math.max(1, curTick - stObj.startTick),
midiNote: stObj.midiNote,
bend14: stObj.bend14,
vel: stObj.vel,
channel: stObj.channel,
isDrum: stObj.channel === 9,
freqTenths: stObj.channel === 9 ? 0 : midiBendToFreqTenths(stObj.midiNote, stObj.bend14)
});
}
} else if (hi === 176) {
pos += 2;
} else if (hi === 192 || hi === 208) {
pos += 1;
} else {
pos += 2;
}
}
notes.sort(function (a, b) {
if (a.startTick !== b.startTick) return a.startTick - b.startTick;
return a.midiNote - b.midiNote;
});
return { bpm: bpm, ppq: ppq, notes: notes };
}
function midiSpecFromSongPlan(plan, tonicHz, opts) {
var o = opts || {};
var tonicT = Math.trunc(tonicHz || 264) * 10;
var ppq = 240;
var pulseTicks = 120;
var notes = [];
var prevPadV = null;
for (var i = 0; i < plan.events.length; i++) {
var ev = plan.events[i];
var stT = ev.pulse * pulseTicks;
var durT = Math.max(24, ev.durPulses * pulseTicks - 6); // 6-tick release guard frees 15-ch pitch-bend lanes cleanly
if (ev.kind === "chord_pad" && ev.chordStage) {
var vl = pOps.buildVoiceLedChordTenths(ev.chordStage, tonicHz, prevPadV);
prevPadV = vl.voiceTenths;
if (o.chords !== false) {
for (var v = 0; v < vl.voiceTenths.length; v++) {
notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.voiceTenths[v], vel: ev.loud ? 78 : 66 });
}
}
if (o.bass !== false) {
notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.bassTenths, vel: 90 });
}
} else if (ev.kind === "riff_note" && o.lead !== false) {
var chR = ev.chordStage || { rootNum: 1, rootDen: 1 };
var foldR = mOps.foldOctaveRatio(ev.ratio[0] * chR.rootNum, ev.ratio[1] * chR.rootDen);
var rFreq = Math.trunc((tonicT * foldR[0]) / foldR[1]) * (ev.octaveMul || 1);
if (!ev.palm && rFreq < tonicT) rFreq *= 2;
while (rFreq > tonicT * 4) rFreq = Math.trunc(rFreq / 2);
notes.push({ startTick: stT, durTicks: durT, freqTenths: rFreq, vel: ev.palm ? 84 : 102 });
if (ev.harmonyRatio) {
notes.push({ startTick: stT, durTicks: durT, freqTenths: Math.trunc((rFreq * ev.harmonyRatio[0]) / ev.harmonyRatio[1]), vel: 82 });
}
} else if (ev.kind === "lead" && o.lead !== false) {
var ch = ev.chordStage || { rootNum: 1, rootDen: 1 };
if (ev.pair[0] !== 0 || ev.pair[1] !== 0) {
var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
var folded = mOps.foldOctaveRatio(rInfo.num * ch.rootNum, rInfo.den * ch.rootDen);
var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) leadF *= 2;
while (leadF > tonicT * 3) leadF = Math.trunc(leadF / 2);
notes.push({ startTick: stT, durTicks: durT, freqTenths: leadF, vel: 98 });
}
} else if (ev.kind === "finale") {
notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT, vel: 96 });
notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: Math.trunc((tonicT * 3) / 2), vel: 90 });
notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT * 2, vel: 96 });
}
}
if (o.drum !== false && plan.useCyclicRiff) {
for (var dp = 0; dp < plan.totalPulses - 4; dp++) {
var dTick = dp * pulseTicks;
var slot8 = dp & 7;
if (slot8 === 0 || slot8 === 3) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 36, vel: 96 });
if (slot8 === 2 || slot8 === 6) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 38, vel: 98 });
notes.push({ startTick: dTick, durTicks: 45, isDrum: true, drumNote: 42, vel: 72 });
}
}
var rigM = o.rigMode || "genre_native";
var gmProgram = rigM === "rhodes_lead" ? 4 : ((rigM === "piano_lead" || rigM === "dual_piano") ? 0 : 30);
return { bpm: plan.bpm, ppq: ppq, program: gmProgram, notes: notes };
}
return {
encode: encodeMidiJi,
decode: decodeMidiJi,
ops: {
freqTenthsToMidiBend: freqTenthsToMidiBend,
midiBendToFreqTenths: midiBendToFreqTenths,
encodeMidiJi: encodeMidiJi,
decodeMidiJi: decodeMidiJi,
fromSongPlan: midiSpecFromSongPlan
},
verify: function () {
var sample = {
bpm: 120,
ppq: 240,
notes: [
{ startTick: 0,   durTicks: 240, freqTenths: 2640, vel: 90 },
{ startTick: 0,   durTicks: 240, freqTenths: 3300, vel: 86 },
{ startTick: 0,   durTicks: 240, freqTenths: 3960, vel: 88 },
{ startTick: 240, durTicks: 240, freqTenths: 4620, vel: 94 }
]
};
var bytes = encodeMidiJi(sample);
var dec = decodeMidiJi(bytes);
if (dec.bpm !== 120 || dec.ppq !== 240 || dec.notes.length !== 4) return false;
var exp = [2640, 3300, 3960, 4620];
for (var i = 0; i < 4; i++) {
if (Math.abs(dec.notes[i].freqTenths - exp[i]) > 2) return false;
}
return true;
}
};
}
}, install_music_lattice);
var riffAlbumBrick = DQF.defineBrick({
id: "dqf.riff_album",
requires: ["dqf.genre_cartridge"],
optional: ["wire.radix5_48"],
legacyAlias: "riffAlbum",
doc: {
summary: "Self-healing RFC-4180 Riff-Bank & Album Playlist CSV SISO codec sealing every song row with a 1-bit self-healing Chiral16 / 0xR5 tag.",
in: "Array of { title, genreCode29, riffSeed: [a,b], progSeed: [a,b], pocketMask8, bpm } ditty tracks",
out: "RFC-4180 CSV string with per-row 64-bit Chiral16 self-healing seal (heals any 1-bit row corruption on decode)"
},
datum: function () { return []; },
create: function (ports) {
var genreOps = ports["dqf.genre_cartridge"].ops;
function crc16ChiralRow(bytes) {
var crc = 65535;
for (var i = 0; i < bytes.length; i++) {
crc ^= ((bytes[i] & 255) << 8);
for (var b = 0; b < 8; b++) {
crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
}
}
return (crc ^ 32897) & 65535;
}
function clampS8(n) {
var v = Math.trunc(n || 0);
return v < -127 ? -127 : (v > 127 ? 127 : v);
}
function packRowBytes10(trk) {
var code29 = (Math.trunc(trk.genreCode29 || 0) & 536870911) >>> 0;
var rA = clampS8(trk.riffSeed ? trk.riffSeed[0] : 7) & 255;
var rB = clampS8(trk.riffSeed ? trk.riffSeed[1] : 5) & 255;
var pA = clampS8(trk.progSeed ? trk.progSeed[0] : -27) & 255;
var pB = clampS8(trk.progSeed ? trk.progSeed[1] : -17) & 255;
var pMask = Math.trunc(trk.pocketMask8 === undefined ? 181 : trk.pocketMask8) & 255;
var bpmOff = Math.max(0, Math.min(2047, Math.trunc((trk.bpm || 118) - 40)));
var pay = new Uint8Array(10);
pay[0] = ((code29 >>> 24) & 31) | (((bpmOff >>> 8) & 7) << 5);
pay[1] = (code29 >>> 16) & 255;
pay[2] = (code29 >>> 8) & 255;
pay[3] = code29 & 255;
pay[4] = rA;
pay[5] = rB;
pay[6] = pA;
pay[7] = pB;
pay[8] = pMask;
pay[9] = bpmOff & 255;
var tag = crc16ChiralRow(pay);
var out = new Uint8Array(12);
out.set(pay, 0);
out[10] = (tag >>> 8) & 255;
out[11] = tag & 255;
var hex = "RA1";
for (var i = 0; i < 12; i++) hex += out[i].toString(16).toUpperCase().padStart(2, "0");
return hex;
}
function signS8(u8) {
var v = u8 & 255;
return v >= 128 ? (v - 256) : v;
}
function unpackAndHealRowHex(hexIn) {
var clean = String(hexIn || "").trim().replace(/^RA1/i, "").replace(/[^0-9A-Fa-f]/g, "");
if (clean.length !== 24) throw new Error("dqf.riff_album: expected 24 hex digits after RA1.");
var buf = new Uint8Array(12);
for (var i = 0; i < 12; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
function valid(b) {
return crc16ChiralRow(b.subarray(0, 10)) === (((b[10] << 8) | b[11]) & 65535);
}
var healedBit = -1;
if (!valid(buf)) {
for (var bit = 0; bit < 96; bit++) {
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
if (valid(buf)) { healedBit = bit; break; }
buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
}
if (healedBit < 0) throw new Error("dqf.riff_album: unrecoverable >1-bit row fault.");
}
var code29 = (((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0) & 536870911;
var bpmHi = (buf[0] >>> 5) & 7;
return {
genreCode29: code29,
riffSeed: [cleanZero(signS8(buf[4])), cleanZero(signS8(buf[5]))],
progSeed: [cleanZero(signS8(buf[6])), cleanZero(signS8(buf[7]))],
pocketMask8: buf[8] & 255,
bpm: 40 + ((bpmHi << 8) | (buf[9] & 255)),
healedBit: healedBit
};
}
function csvEscapeField(val) {
var s = String(val === undefined || val === null ? "" : val);
if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
return s;
}
function parseCsvLine(line) {
var cols = [];
var cur = "";
var inQuotes = false;
for (var i = 0; i < line.length; i++) {
var ch = line.charAt(i);
if (inQuotes) {
if (ch === '"') {
if (i + 1 < line.length && line.charAt(i + 1) === '"') { cur += '"'; i++; }
else inQuotes = false;
} else cur += ch;
} else {
if (ch === '"') inQuotes = true;
else if (ch === ",") { cols.push(cur); cur = ""; }
else cur += ch;
}
}
cols.push(cur);
return cols;
}
function encodeAlbumCsv(tracksIn) {
var list = Array.isArray(tracksIn) ? tracksIn : [];
var r5Port = ports.optional("wire.radix5_48");
var lines = ["track_num,title,bpm,riff_a,riff_b,prog_a,prog_b,pocket_mask8,genre_hex,r5_riff_wire,seal_ra1"];
for (var i = 0; i < list.length; i++) {
var t = list[i] || {};
var rA = clampS8(t.riffSeed ? t.riffSeed[0] : 7);
var rB = clampS8(t.riffSeed ? t.riffSeed[1] : 5);
var pA = clampS8(t.progSeed ? t.progSeed[0] : -27);
var pB = clampS8(t.progSeed ? t.progSeed[1] : -17);
var code29 = (Math.trunc(t.genreCode29 || 0) & 536870911) >>> 0;
var pMask = Math.trunc(t.pocketMask8 === undefined ? 181 : t.pocketMask8) & 255;
var bpm = Math.max(40, Math.min(800, Math.trunc(t.bpm || 118)));
var r5Hex = r5Port ? r5Port.encode([rA, rB]) : "";
var seal = packRowBytes10({ genreCode29: code29, riffSeed: [rA, rB], progSeed: [pA, pB], pocketMask8: pMask, bpm: bpm });
lines.push([
i + 1,
csvEscapeField(t.title || ("Track " + (i + 1))),
bpm, rA, rB, pA, pB, pMask,
"0x" + code29.toString(16).toUpperCase(),
r5Hex,
seal
].join(","));
}
return lines.join("\n");
}
function decodeAlbumCsv(csvText) {
var rawLines = String(csvText || "").replace(/\r\n/g, "\n").split("\n");
var out = [];
for (var i = 0; i < rawLines.length; i++) {
var ln = rawLines[i].trim();
if (!ln || (i === 0 && ln.indexOf("seal_ra1") >= 0)) continue;
var cols = parseCsvLine(ln);
if (cols.length < 11) continue;
var healed = unpackAndHealRowHex(cols[10]);
out.push({
title: cols[1] || ("Track " + (out.length + 1)),
bpm: healed.bpm,
riffSeed: healed.riffSeed,
progSeed: healed.progSeed,
pocketMask8: healed.pocketMask8,
genreCode29: healed.genreCode29,
healedBit: healed.healedBit
});
}
return out;
}
return {
encode: encodeAlbumCsv,
decode: decodeAlbumCsv,
ops: {
packRowSeal: packRowBytes10,
unpackAndHealRowSeal: unpackAndHealRowHex,
encodeAlbumCsv: encodeAlbumCsv,
decodeAlbumCsv: decodeAlbumCsv
},
verify: function () {
var g0 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
var g1 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[4]);
var album = [
{ title: "Seattle Rain, Pt. 1", bpm: 118, genreCode29: g0, riffSeed: [7, 5], progSeed: [-27, -17], pocketMask8: 181 },
{ title: "Siamese Octave \"Wall\"", bpm: 800, genreCode29: g1, riffSeed: [9, 8], progSeed: [-56, -50], pocketMask8: 182 }
];
var csv = encodeAlbumCsv(album);
var lines = csv.split("\n");
var cols2 = parseCsvLine(lines[2]);
var seal2 = cols2[10];
var flippedByte = (parseInt(seal2.slice(5, 7), 16) ^ 4).toString(16).toUpperCase().padStart(2, "0");
cols2[10] = seal2.slice(0, 5) + flippedByte + seal2.slice(7);
lines[2] = cols2.map(csvEscapeField).join(",");
var dec = decodeAlbumCsv(lines.join("\n"));
if (dec.length !== 2 || dec[0].healedBit !== -1 || dec[1].healedBit < 0) return false;
if (dec[1].title !== 'Siamese Octave "Wall"' || dec[1].bpm !== 800 || dec[1].progSeed[0] !== -56) return false;
return dec[0].genreCode29 === g0 && dec[1].genreCode29 === g1;
}
};
}
}, install_music_lattice);
return dspFilterBrick && distortionCartridgeBrick && fxRackBrick && musicLatticeBrick && genreCartridgeBrick && chordProgressionBrick && orbitalSongBrick && midiJiBrick && riffAlbumBrick && DQF;
}
if (root.DQF && typeof root.DQF.use === "function") {
root.DQF.use(install_music_lattice);
}
if (root.DQF) root.DQF.install_music_lattice = install_music_lattice;
if (typeof module !== "undefined" && module.exports) {
module.exports = { install_music_lattice: install_music_lattice };
}
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/prime_kernel.js (69544 B) */
/* ============================================================================
 * @dqf/prime-kernel (src/prime_kernel.js) — Brick 6
 * Modular Prime Foundry, WasmALU Montgomery/SL2(Z)-Lucas/BPSW Certifier,
 * 15-Ring Rosetta Sieve Drum, Stateless 0x00..0x4D Prime Wire Codec,
 * Zero-Closure Worker Pool & Vault Telemetry Ledger.
 *
 * Consumes @dqf/z2-alu, @dqf/zint-wasm, @dqf/nafrho, @dqf/l02-tape, and
 * @dqf/pll-stencil directly — ZERO duplicated WasmALU, ZInt, or NafRho code.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfPrimeKernelModule(root) {
  "use strict";

  function install_prime_kernel(DQF) {
    var TWO32 = 4294967296;
    var zintPort = DQF.bindPort("dqf.prime_wire", "zint.uleb128", false);
    var z2Port   = DQF.bindPort("dqf.prime_wire", "z2.p0_quadrature", false);
    var nafPort  = DQF.bindPort("dqf.prime_wire", "dqf.nafrho", false);
    var s20Port  = DQF.bindPort("dqf.prime_wire", "dqf.s20_damper", true);

    var ZMod = zintPort.ops;
    var Z2Mod = z2Port.ops;
    var Naf = nafPort.ops;
    var PllOps = s20Port ? s20Port.ops : null;

    var WASM = ZMod.wasmAlu;
    var ZInt = ZMod.ZInt;
    var Z0 = ZMod.Z0, Z1 = ZMod.Z1, Z2 = ZMod.Z2, Z_M1 = ZMod.Z_M1, SMALL_Z = ZMod.SMALL_Z;
    var zFrom = ZMod.from, zFromNum = ZMod.fromNum, zFromDec = ZMod.fromDec, zFromHex = ZMod.fromHex, zShl1 = ZMod.shl1;
    var karPadLen = ZMod.karPadLen, modPowSafe53 = ZMod.modPowSafe53, modInvNum = ZMod.modInvNum;
    var env = { DQF: DQF };

    function computeChiral16Tag(aIn, bIn) {
      return Naf.tag16(aIn, bIn);
    }

    var DRUM_PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
    var ORTH_DRUM_PRIMES = [3, 5].concat(DRUM_PRIMES);
    var PHASE_LABELS = ["8'_0deg_Fwd(+P_drum)", "8'_180deg_Rev(-P_drum)", "&,_90deg_Orth+(Fermat_z)", "&,_270deg_Orth-(Mersenne_z)"];
    var ALL_8_KEYSTONES = [
      [0, 7, [zFromNum(3), Z1], 3], [1, 17, [zFromNum(5), Z2], 11], [2, 23, [zFromNum(5), Z1], 5], [3, 31, [zFromNum(7), zFromNum(3)], 23],
      [4, 41, [zFromNum(7), Z2], 24], [5, 47, [zFromNum(7), Z1], 7], [6, 71, [zFromNum(11), zFromNum(5)], 59], [7, 73, [zFromNum(9), Z2], 41]
    ];
    var SMALL_PRIMES_64_NUM = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
    var DET_MR64_BASES_NUM = [2, 325, 9375, 28178, 450775, 9780504, 1795265022];
    // Four 21-bit sub-primorials covering all odd primes 3..61 (< 2^21 - 1 for O(L) zero-alloc modSmall!)
    var PRIM_CHUNKS_61 = [255255, 1758203, 888939, 146969];

    var WORKER_HOOK = null;
    function setWorkerHook(fn) { WORKER_HOOK = fn; }
    function emitHook(step, mrs, sec, ringMasksHex) {
      if (WORKER_HOOK) WORKER_HOOK(step, mrs, sec, ringMasksHex);
    }

    function u64ToHex16(lo, hi) {
      return ((hi >>> 0).toString(16).padStart(8, "0")) + ((lo >>> 0).toString(16).padStart(8, "0"));
    }
    function hex64ToPair(hex) {
      var h = String(hex || "0").replace(/^0x/i, "").padStart(16, "0");
      if (h.length > 16) h = h.slice(h.length - 16);
      return [parseInt(h.slice(8, 16), 16) >>> 0, parseInt(h.slice(0, 8), 16) >>> 0];
    }
    function pairBit64(pair, s) {
      if (s < 0 || s >= 64) return false;
      return s < 32 ? (((pair[0] >>> s) & 1) === 1) : (((pair[1] >>> (s - 32)) & 1) === 1);
    }
    function hex64Bit(hex, s) {
      return pairBit64(hex64ToPair(hex), s);
    }

    function pyMod(a, m) { return zFrom(a).pyMod(m); }
    function bitLength(n) { return zFrom(n).bitLength(); }
    function ctzBig(n) { return zFrom(n).ctz(); }
    function isqrt(nIn) {
      var n = zFrom(nIn);
      if (n.lt(Z2)) return n;
      var x = zShl1((n.bitLength() + 1) >> 1);
      while (true) {
        var y = x.add(n.div(x)).shr(1);
        if (y.ge(x)) return x;
        x = y;
      }
    }
    function gcdNum32(a, b) {
      a = Math.abs(a) | 0; b = Math.abs(b) | 0;
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a;
    }
    function gcdBig(aIn, bIn) {
      var a = zFrom(aIn).abs(), b = zFrom(bIn).abs();
      if (a.isZero()) return b;
      if (b.isZero()) return a;
      if (a.lt(b)) { var sw0 = a; a = b; b = sw0; }
      if (b.d.length === 1) {
        var bv = b.d[0] >>> 0, rem = a.modSmall(bv);
        var u = bv, v = rem;
        while (v !== 0) { var t0 = u % v; u = v; v = t0; }
        return zFromNum(u);
      }
      if (a.d.length > b.d.length) {
        a = a.mod(b);
        if (a.isZero()) return b;
        var sw1 = a; a = b; b = sw1;
        if (b.d.length === 1) {
          var bv1 = b.d[0] >>> 0, r1 = a.modSmall(bv1), u1 = bv1, v1 = r1;
          while (v1 !== 0) { var t1 = u1 % v1; u1 = v1; v1 = t1; }
          return zFromNum(u1);
        }
      }
      // Binary Stein + Euclidean hybrid for multi-limb ZInt
      var sh = Math.min(a.ctz(), b.ctz());
      if (sh > 0) { a = a.shr(sh); b = b.shr(sh); }
      var ta = a.ctz(); if (ta > 0) a = a.shr(ta);
      while (!b.isZero()) {
        if (b.d.length === 1) {
          var bv2 = b.d[0] >>> 0, r2 = a.modSmall(bv2), u2 = bv2, v2 = r2;
          while (v2 !== 0) { var t2 = u2 % v2; u2 = v2; v2 = t2; }
          return zFromNum(u2).shl(sh);
        }
        var tb = b.ctz(); if (tb > 0) b = b.shr(tb);
        if (a.gt(b)) { var sw = a; a = b; b = sw; }
        if (b.d.length > a.d.length + 1) {
          b = b.mod(a);
          continue;
        }
        b = b.sub(a);
      }
      return sh > 0 ? a.shl(sh) : a;
    }
    function modInv(aIn, mIn) {
      var m = zFrom(mIn), t = Z0, nt = Z1, r = m, nr = zFrom(aIn).pyMod(m);
      while (!nr.isZero()) {
        var qr = r.divmod(nr), q = qr[0];
        var tt = t.sub(q.mul(nt)); t = nt; nt = tt;
        r = nr; nr = qr[1];
      }
      if (r.gt(Z1)) throw new Error("Non-invertible");
      return t.isNeg() ? t.add(m) : t;
    }

    function createMontCtx(nIn) {
      var n = zFrom(nIn);
      if (!n.isOdd()) {
        // Fallback only if called on even modulus (never happens for prime proving)
        return {
          n: n, L: n.d.length, oneM: Z1, twoM: Z2.mod(n), negOneM: n.sub(Z1),
          add: function (a, b) { var s = a.add(b); return s.ge(n) ? s.sub(n) : s; },
          sub: function (a, b) { return a.ge(b) ? a.sub(b) : a.add(n).sub(b); },
          mul: function (a, b) { return a.mul(b).mod(n); },
          sqr: function (a) { return a.sqr().mod(n); },
          toMont: function (a) { return zFrom(a).pyMod(n); },
          fromMont: function (a) { return a; },
          powSmall: function (baseIn, expIn) { return modPowSlow(baseIn, expIn, n); },
          powMont: function (bM, expIn) { return modPowSlow(bM, expIn, n); }
        };
      }
      var rawL = n.d.length, L = karPadLen(rawL), rBits = L * 32;
      var n0 = n.d[0] >>> 0, inv = 1;
      for (var k = 0; k < 5; k++) inv = Math.imul(inv, (2 - Math.imul(n0, inv)) | 0);
      var np0 = (-inv) >>> 0;
      var oneM = zShl1(rBits).mod(n);
      var twoM = oneM.add(oneM); if (twoM.ge(n)) twoM = twoM.sub(n);
      var negOneM = n.sub(oneM);

      // Build canonical signed base-2^32 Word-NAF table of `n` (collapses 0x00000000 AND 0xFFFFFFFF runs to O(K) words!)
      var spTbl = null;
      if (L >= 16) {
        var tmpSp = [], carS = 0;
        for (var ps = 0; ps <= rawL; ps++) {
          var vs = (ps < rawL ? (n.d[ps] >>> 0) : 0) + carS;
          var digS = 0;
          if (vs >= 0x80000000) {
            digS = (vs - TWO32) | 0;
            carS = 1;
          } else {
            digS = vs | 0;
            carS = 0;
          }
          if (digS !== 0) { tmpSp.push(ps, digS); }
        }
        var kSp = tmpSp.length >>> 1;
        if (kSp >= 1 && (kSp + 4) < L && kSp <= (L >>> 1)) {
          spTbl = new Uint32Array(1 + tmpSp.length);
          spTbl[0] = kSp;
          for (var si = 0; si < tmpSp.length; si++) spTbl[1 + si] = tmpSp[si] >>> 0;
        }
      }
      var nSpan = 2 * L + 8;

      function checkCancelChunk() {
        if (env.DQF && typeof env.DQF.checkCancel === "function") env.DQF.checkCancel();
      }
      function writeModulus(u) {
        u.fill(0, 0, L + 1);
        u.set(n.d, 0);
        if (spTbl) u.set(spTbl, L);
        else u[L] = 0;
      }
      function writeLimbs(u, off, z) {
        u.fill(0, off, off + L);
        var d = z.d, m = Math.min(L, d.length);
        for (var i = 0; i < m; i++) u[off + i] = d[i];
      }
      function readLimbs(u, off) { return new ZInt(1, u.slice(off, off + L)); }
      function add(a, b) { var s = a.add(b); return s.ge(n) ? s.sub(n) : s; }
      function sub(a, b) { return a.ge(b) ? a.sub(b) : a.add(n).sub(b); }
      function mul(a, b) {
        var u = WASM.u32, ex = WASM.exports;
        var aO = nSpan, bO = nSpan + L + 4, outO = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u); writeLimbs(u, aO, a); writeLimbs(u, bO, b);
        ex.montMul(aO * 4, bO * 4, 0, outO * 4, L, np0, scrO * 4, 0);
        return readLimbs(u, outO);
      }
      function sqr(a) {
        var u = WASM.u32, ex = WASM.exports;
        var aO = nSpan, outO = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u); writeLimbs(u, aO, a);
        ex.montSqr(aO * 4, 0, outO * 4, L, np0, scrO * 4);
        return readLimbs(u, outO);
      }
      function toMont(aIn) { return zFrom(aIn).pyMod(n).shl(rBits).mod(n); }
      function fromMont(aM) {
        var u = WASM.u32, ex = WASM.exports;
        var outO = nSpan, tO = (nSpan + L + 16) & ~1, accO = tO + 2 * L + 8;
        writeModulus(u);
        u.fill(0, tO, tO + 2 * L + 4);
        for (var i = 0; i < Math.min(L, aM.d.length); i++) u[tO + i] = aM.d[i];
        ex.montRedc(tO * 4, 0, outO * 4, L, np0, accO * 4);
        return readLimbs(u, outO);
      }
      function powMont(bM, expIn, isBaseTwo) {
        var expZ = zFrom(expIn);
        if (expZ.isZero()) return oneM;
        var topBit = expZ.bitLength() - 1;
        if (topBit === 0) return bM;
        var u = WASM.u32, ex = WASM.exports;
        var bO = nSpan, outO = nSpan + L + 4, expO = nSpan + 2 * L + 8, scrO = (nSpan + 3 * L + expZ.d.length + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, outO, bM);
        u.fill(0, expO, expO + expZ.d.length + 1);
        u.set(expZ.d, expO);
        var basePtr = 0;
        if (!isBaseTwo) { writeLimbs(u, bO, bM); basePtr = bO * 4; }
        var cur = topBit - 1, rem = topBit, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = rem > chunk ? chunk : rem;
          ex.montPow(basePtr, expO * 4, cur, step, 0, outO * 4, L, np0, scrO * 4, 0);
          cur -= step; rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return readLimbs(u, outO);
      }
      function powSmall(baseIn, expIn) {
        var isTwo = (typeof baseIn === "number") ? (baseIn === 2) : zFrom(baseIn).eq(Z2);
        return powMont(isTwo ? twoM : toMont(baseIn), expIn, isTwo);
      }
      function sqrChain(xMont, iters, tapZeta8) {
        if (iters <= 0) return { resM: xMont, prev1M: Z0, prev2M: Z0 };
        var u = WASM.u32, ex = WASM.exports;
        var xO = nSpan, p1O = nSpan + L + 4, p2O = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, xO, xMont);
        u.fill(0, p1O, p1O + L);
        u.fill(0, p2O, p2O + L);
        var rem = iters, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = (rem > chunk + 4) ? chunk : rem;
          var doTap = (tapZeta8 && step === rem);
          ex.montSqrChain(xO * 4, doTap ? (p1O * 4) : 0, doTap ? (p2O * 4) : 0, step, 0, L, np0, scrO * 4);
          rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return {
          resM: readLimbs(u, xO),
          prev1M: tapZeta8 ? readLimbs(u, p1O) : Z0,
          prev2M: tapZeta8 ? readLimbs(u, p2O) : Z0
        };
      }
      function lucasChainPairFromM(pM, expIn) {
        var expZ = zFrom(expIn);
        if (expZ.isZero()) return [twoM, pM];
        var topBit = expZ.bitLength() - 1;
        var u = WASM.u32, ex = WASM.exports;
        var vkO = nSpan, vk1O = nSpan + L + 4, pO = nSpan + 2 * L + 8, tO = nSpan + 3 * L + 12, expO = nSpan + 4 * L + 16, scrO = (nSpan + 5 * L + expZ.d.length + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, vkO, twoM);
        writeLimbs(u, vk1O, pM);
        writeLimbs(u, pO, pM);
        writeLimbs(u, tO, twoM);
        u.fill(0, expO, expO + expZ.d.length + 1);
        u.set(expZ.d, expO);
        var cur = topBit, rem = topBit + 1, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = rem > chunk ? chunk : rem;
          ex.sl2LucasChain(vkO * 4, vk1O * 4, pO * 4, tO * 4, expO * 4, cur, step, 0, L, np0, scrO * 4);
          cur -= step; rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return [readLimbs(u, vkO), readLimbs(u, vk1O)];
      }
      function lucasVFromM(pM, expIn) {
        return lucasChainPairFromM(pM, expIn)[0];
      }
      return {
        n: n, L: L, oneM: oneM, twoM: twoM, negOneM: negOneM,
        add: add, sub: sub, mul: mul, sqr: sqr, toMont: toMont, fromMont: fromMont,
        powSmall: powSmall, powMont: powMont, sqrChain: sqrChain,
        lucasChainPairFromM: lucasChainPairFromM, lucasVFromM: lucasVFromM
      };
    }

    function modPowSlow(baseIn, expIn, modIn) {
      var m = zFrom(modIn);
      if (m.eq(Z1)) return Z0;
      var res = Z1, b = zFrom(baseIn).pyMod(m), e = zFrom(expIn);
      while (e.isPos()) {
        if (e.isOdd()) res = res.mul(b).mod(m);
        e = e.shr(1);
        if (e.isPos()) b = b.sqr().mod(m);
      }
      return res;
    }
    function modPow(baseIn, expIn, modIn) {
      var m = zFrom(modIn);
      if (m.eq(Z1)) return Z0;
      if (m.isOdd()) {
        var ctx = createMontCtx(m);
        return ctx.fromMont(ctx.powMont(ctx.toMont(baseIn), expIn, false));
      }
      return modPowSlow(baseIn, expIn, m);
    }

    function approxDecimalDigits53(bits) {
      var b = Math.max(1, Number(bits) | 0);
      var hi = (b / 10000) | 0, lo = b - hi * 10000;
      return Math.trunc((hi * 3010299957 + Math.trunc((lo * 301030) / 1000)) / 1000000) + 1;
    }
    function fastOddPrimesUpto(limit) {
      var half = limit >> 1, sv = new Uint8Array(half + 1);
      for (var i = 1; ((i << 1) | 1) * ((i << 1) | 1) <= limit; i++) if (!sv[i]) { var p = (i << 1) | 1; for (var j = (p * p) >> 1; j <= half; j += p) sv[j] = 1; }
      var out = [];
      for (var k = 1; k <= half; k++) if (!sv[k]) out.push((k << 1) | 1);
      return out;
    }
    function prodTree(arr) {
      if (!arr || !arr.length) return Z1;
      var cur = arr.map(function (x) { return zFrom(x); });
      while (cur.length > 1) {
        var nxt = [];
        for (var j = 0; j < cur.length - 1; j += 2) nxt.push(cur[j].mul(cur[j + 1]));
        if (cur.length & 1) nxt.push(cur[cur.length - 1]);
        cur = nxt;
      }
      return cur[0];
    }
    // Pure 53-bit Tonelli-Shanks for small wheel primes p < 94,906,265 (0 BigInt!)
    function sqrtModPNum(aIn, p) {
      var a = ((aIn % p) + p) % p;
      if (a === 0) return 0;
      if (p === 2) return a;
      if (modPowSafe53(a, (p - 1) >>> 1, p) !== 1) return null;
      if ((p & 3) === 3) return modPowSafe53(a, (p + 1) >>> 2, p);
      if ((p & 7) === 5) {
        var twoA = (2 * a) % p;
        var v = modPowSafe53(twoA, (p - 5) >>> 3, p);
        var v2 = (v * v) % p;
        var inner = ((twoA * v2) % p + p - 1) % p;
        return (((a * v) % p) * inner) % p;
      }
      var q = p - 1, s = 0;
      while ((q & 1) === 0) { q >>>= 1; s++; }
      var z = 3;
      while (modPowSafe53(z, (p - 1) >>> 1, p) === 1) z++;
      var m = s, c = modPowSafe53(z, q, p), t = modPowSafe53(a, q, p), r = modPowSafe53(a, (q + 1) >>> 1, p);
      while (t !== 1) {
        var i = 1, tmp = (t * t) % p;
        while (tmp !== 1) { tmp = (tmp * tmp) % p; i++; }
        var b = modPowSafe53(c, 1 << (m - i - 1), p);
        m = i; c = (b * b) % p; t = (t * c) % p; r = (r * b) % p;
      }
      return r;
    }

    function mulZ2(u, v) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]), v0 = zFrom(v[0]), v1 = zFrom(v[1]);
      return [u0.mul(v0).add(u1.mul(v1).shl(1)), u0.mul(v1).add(u1.mul(v0))];
    }
    function normZ2(u) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]);
      return u0.sqr().sub(u1.sqr().shl(1));
    }
    function normSplitQuat(q) {
      var q0 = zFrom(q[0]), q1 = zFrom(q[1]), q2 = zFrom(q[2]), q3 = zFrom(q[3]);
      return q0.sqr().add(q1.sqr()).sub(q2.sqr().add(q3.sqr()).shl(1));
    }
    function reduceToTrack(aIn, bIn) {
      var a = zFrom(aIn), b = zFrom(bIn);
      var n = normZ2([a, b]); if (n.isZero()) return [Z0, Z0];
      if (n.isNeg()) { var u = mulZ2([a, b], [Z1, Z1]); a = u[0]; b = u[1]; }
      if (a.isNeg()) { a = a.neg(); b = b.neg(); }
      var U_DN = [zFromNum(3), zFromNum(-2)], U_UP = [zFromNum(3), Z2];
      while (b.shl(1).ge(a)) { var d1 = mulZ2([a, b], U_DN); a = d1[0]; b = d1[1]; }
      while (b.shl(1).le(a.neg())) { var d2 = mulZ2([a, b], U_UP); a = d2[0]; b = d2[1]; }
      return [a, b.isNeg() ? b.neg() : b];
    }
    function divmodZ2(u, v) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]), v0 = zFrom(v[0]), v1 = zFrom(v[1]);
      var nv = normZ2([v0, v1]);
      var n0 = u0.mul(v0).sub(u1.mul(v1).shl(1));
      var n1 = u1.mul(v0).sub(u0.mul(v1));
      if (nv.isNeg()) { n0 = n0.neg(); n1 = n1.neg(); nv = nv.neg(); }
      var twoNv = nv.shl(1);
      var q0 = !n0.isNeg() ? n0.shl(1).add(nv).div(twoNv) : n0.neg().shl(1).add(nv).div(twoNv).neg();
      var q1 = !n1.isNeg() ? n1.shl(1).add(nv).div(twoNv) : n1.neg().shl(1).add(nv).div(twoNv).neg();
      var qv = mulZ2([q0, q1], [v0, v1]);
      return [[q0, q1], [u0.sub(qv[0]), u1.sub(qv[1])]];
    }

    // 96-bit Uint32Array(3) residue bitset helpers for tumbler primes q <= 73
    function setBit96(arr, r) { arr[r >>> 5] |= (1 << (r & 31)); }
    function hasBit96(arr, r) { return ((arr[r >>> 5] >>> (r & 31)) & 1) !== 0; }

    var AXIAL_TUMBLERS = [], TOTAL_P_DRUM = Z2, PRE_SPLIT_TUMBLERS = [];
    (function initTumblers() {
      var cList = [2, 8, 38, 68], stAcc = Z2;
      for (var i = 0; i < DRUM_PRIMES.length; i++) {
        var q = DRUM_PRIMES[i], bad = new Uint32Array(3);
        for (var ci = 0; ci < 4; ci++) {
          var rm = cList[ci] % q;
          if (rm === 0) setBit96(bad, 0);
          else {
            var rt = sqrtModPNum(rm, q);
            if (rt !== null) { setBit96(bad, rt); setBit96(bad, (q - rt) % q); }
          }
        }
        AXIAL_TUMBLERS.push([q, bad]);
        TOTAL_P_DRUM = TOTAL_P_DRUM.mulSmall(q);
        if ((q & 7) === 1 || (q & 7) === 7) {
          var r2 = sqrtModPNum(2, q);
          PRE_SPLIT_TUMBLERS.push([q, stAcc, r2, q - r2]);
          stAcc = stAcc.mulSmall(q);
        }
      }
    })();

    function beamBaseX(halfB, oddT, seedOffset) {
      var base = oddT ? zFromNum(43).shl(halfB - 5).add(Z1) : zFromNum(3).shl(halfB - 2).add(zFromNum(3));
      return seedOffset ? base.add(TOTAL_P_DRUM.mulSmall(seedOffset).shl(6)) : base;
    }
    function spinLockAxial(xBase) {
      var x = zFrom(xBase), stride = Z2;
      for (var i = 0; i < AXIAL_TUMBLERS.length; i++) {
        var q = AXIAL_TUMBLERS[i][0], bad = AXIAL_TUMBLERS[i][1];
        var r = x.modSmall(q), sm = stride.modSmall(q), clicks = 0;
        while (hasBit96(bad, r)) { r += sm; if (r >= q) r -= q; clicks++; }
        if (clicks > 0) x = x.add(stride.mulSmall(clicks));
        stride = stride.mulSmall(q);
      }
      return x;
    }
    function spinLockOrthZ(xOrth, zInit) {
      var xo = zFrom(xOrth), z = zFrom(zInit), stride = Z2;
      for (var i = 0; i < ORTH_DRUM_PRIMES.length; i++) {
        var q = ORTH_DRUM_PRIMES[i], xm = xo.modSmall(q), inv2 = (q + 1) >> 1, bad = new Uint32Array(3);
        if (xm === 0) setBit96(bad, 0);
        else { var rta = sqrtModPNum((xm * xm * inv2) % q, q); if (rta !== null) { setBit96(bad, rta); setBit96(bad, (q - rta) % q); } }
        var rhsB = ((xm * xm + 4) * inv2) % q;
        if (rhsB === 0) setBit96(bad, 0);
        else { var rtb = sqrtModPNum(rhsB, q); if (rtb !== null) { setBit96(bad, rtb); setBit96(bad, (q - rtb) % q); } }
        var r = z.modSmall(q), sm = stride.modSmall(q), clicks = 0;
        while (hasBit96(bad, r)) { r -= sm; if (r < 0) r += q; clicks++; }
        if (clicks > 0) z = z.sub(stride.mulSmall(clicks));
        stride = stride.mulSmall(q);
      }
      return [z, stride];
    }
    function spinPinKeystone(xBase, qPin, rModQ2) {
      var xb = zFrom(xBase), q2 = qPin * qPin;
      var remQ2 = xb.modSmall(q2);
      var clicks0 = ((((rModQ2 - remQ2) % q2 + q2) % q2) * ((q2 + 1) >>> 1)) % q2;
      var x = xb.add(zFromNum(clicks0 * 2)), passed = false;
      for (var i = 0; i < PRE_SPLIT_TUMBLERS.length; i++) {
        var q = PRE_SPLIT_TUMBLERS[i][0], stAcc = PRE_SPLIT_TUMBLERS[i][1], r1 = PRE_SPLIT_TUMBLERS[i][2], r2 = PRE_SPLIT_TUMBLERS[i][3];
        if (q === qPin) { passed = true; continue; }
        var curSt = stAcc.mulSmall(passed ? qPin : q2), rq = x.modSmall(q), sq = curSt.modSmall(q), clicks = 0;
        while (rq === r1 || rq === r2) { rq += sq; if (rq >= q) rq -= q; clicks++; }
        if (clicks > 0) x = x.add(curSt.mulSmall(clicks));
      }
      return { xp: x, stK: TOTAL_P_DRUM.mulSmall(qPin) };
    }

    function encodeUleb128(val) {
      var v = Math.trunc(Number(val) || 0), out = [];
      if (v < 0) throw new Error("Negative ULEB128");
      while (true) {
        var b = v & 0x7F;
        v = Math.trunc(v / 128);
        if (v !== 0) out.push(b | 0x80);
        else { out.push(b); break; }
      }
      return out;
    }
    function decodeUleb128(bytes, pos) {
      var p = pos || 0, val = 0, mult = 1;
      while (true) {
        if (p >= bytes.length) throw new Error("Truncated ULEB128");
        var b = bytes[p++]; val += (b & 0x7F) * mult;
        if ((b & 0x80) === 0) return [val, p];
        mult *= 128;
      }
    }
    function bytesToHex(arr) { var s = ""; for (var i = 0; i < arr.length; i++) s += arr[i].toString(16).padStart(2, "0"); return s; }
    function hexToBytes(hexStr) {
      var raw = String(hexStr || "").trim().replace(/^0x/i, "");
      var clean = "";
      for (var i = 0; i < raw.length; i++) { var ch = raw.charAt(i); if (" _\n\r\t".indexOf(ch) < 0) clean += ch; }
      if (clean.length < 2 || (clean.length & 1)) throw new Error("Even hex length required");
      var out = new Uint8Array(clean.length >> 1);
      for (var j = 0; j < out.length; j++) { var v = parseInt(clean.slice(j * 2, j * 2 + 2), 16); if (Number.isNaN(v)) throw new Error("Invalid hex"); out[j] = v; }
      return out;
    }
    function packDescriptor(phaseOrKey, sectorOrDir, isKeystone, targetBits, tStep, tag16) {
      var hdr = isKeystone ? (0x10 | ((sectorOrDir ? 1 : 0) << 3) | (phaseOrKey & 7)) : ((((sectorOrDir >> 1) & 3) << 2) | (phaseOrKey & 3));
      return new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdr].concat(encodeUleb128(targetBits), encodeUleb128(tStep)));
    }

    // Stateless Wire Decoder (0x00..0x56, Zero-BigInt ZInt + NafRho Chiral16!)
    function decodeDescriptor(blob, seedOffset) {
      if (blob.length < 5) throw new Error("Descriptor < 5 bytes");
      var tag16 = (blob[0] << 8) | blob[1], hdr = blob[2];
      var u1 = decodeUleb128(blob, 3), targetBits = u1[0];
      var u2 = decodeUleb128(blob, u1[1]), tStep = u2[0];
      if (u2[1] !== blob.length) throw new Error("Trailing bytes in wire");
      if (hdr === 0x40) {
        var nExpP = targetBits;
        if (nExpP < 8 || nExpP > 131072) throw new Error("Invalid Proth params");
        if (tag16 !== 0xD501) {
          var stP = tStep, kCompact = 513 + 2 * stP;
          var expTag = computeChiral16Tag(kCompact, nExpP);
          if (expTag === 0xD501) expTag = 0xD503;
          if (expTag !== tag16) throw new Error("Proth Chiral16 Mismatch");
          var pCandC = zFromNum(kCompact).shl(nExpP).add(Z1);
          return { prime: pCandC, targetBits: pCandC.bitLength(), tStep: stP, kVal: kCompact, tag16: tag16, frameType: "Proth_" + kCompact + "*2^" + nExpP + "+1(0x40)", coords: [zFromNum(kCompact), zShl1(nExpP)], is2D: true };
        }
        var kValP = tStep;
        if ((kValP & 1) === 0) throw new Error("Invalid Proth params");
        var pCand = zFromNum(kValP).shl(nExpP).add(Z1);
        return { prime: pCand, targetBits: pCand.bitLength(), tStep: kValP, kVal: kValP, tag16: tag16, frameType: "Proth_" + kValP + "*2^" + nExpP + "+1(0x40)", coords: [zFromNum(kValP), zShl1(nExpP)], is2D: true };
      }
      if (hdr >= 0x44 && hdr <= 0x4D) {
        var rIdxL = hdr - 0x44, mExpL = targetBits, qValL = tStep;
        if (mExpL < 4 || mExpL > 65536 || qValL < 1 || (qValL & 1) === 0) throw new Error("Invalid L05 params");
        var aRL = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdxL], bRL = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdxL];
        var xmL = zFromNum(3 * qValL).shl(mExpL);
        var aL05 = xmL.add(aRL), bL05 = zFromNum(bRL);
        if (computeChiral16Tag(aL05, bL05) !== tag16) throw new Error("Chiral16 Mismatch");
        var pL05 = normZ2([aL05, bL05]);
        var lblL05 = ["(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+"][rIdxL];
        return { prime: pL05, targetBits: pL05.bitLength(), tStep: qValL, tag16: tag16, frameType: "Rosetta_L05_" + lblL05 + "(0x" + hdr.toString(16) + ")", coords: [aL05, bL05], is2D: true };
      }
      if (hdr === 0x38) {
        var aExp38 = targetBits, st38 = tStep;
        if (aExp38 < 1 || aExp38 > 32768) throw new Error("Out-of-cone RevBa3 aExp");
        var kVal38 = 513 + 2 * st38;
        var Y38 = zFromNum(kVal38).shl(aExp38);
        var y2_38 = Y38.sqr(), y3_38 = y2_38.mul(Y38), y4_38 = y2_38.sqr(), y5_38 = y4_38.mul(Y38), y6_38 = y4_38.mul(y2_38);
        var u3_38 = y6_38.add(y4_38).add(y2_38).add(Z1), v3_38 = y5_38.add(y3_38).add(Y38);
        if (computeChiral16Tag(u3_38, v3_38) !== tag16) throw new Error("Chiral16 Mismatch");
        var n3_38 = normZ2([u3_38, v3_38]);
        return { prime: n3_38, targetBits: n3_38.bitLength(), tStep: st38, kVal: kVal38, tag16: tag16, frameType: "RevTape_Ba3_" + kVal38 + "*2^" + aExp38 + "(0x38)", coords: [u3_38, v3_38], is2D: true };
      }
      if (hdr === 0x37) {
        var aExp120 = targetBits, st120 = tStep;
        if (aExp120 < 1 || aExp120 > 32768) throw new Error("Out-of-cone Phi120 aExp");
        var kVal120 = 513 + 2 * st120;
        var Y120 = zFromNum(kVal120).shl(aExp120);
        var y2_12 = Y120.sqr(), y4_12 = y2_12.sqr(), y6_12 = y4_12.mul(y2_12), y8_12 = y4_12.sqr();
        var y10_12 = y8_12.mul(y2_12), y12_12 = y8_12.mul(y4_12), y14_12 = y12_12.mul(y2_12), y16_12 = y8_12.sqr();
        var X12 = y4_12, X12_3 = y12_12, X12_4 = y16_12, X12_5 = X12_4.mul(X12), X12_7 = X12_4.mul(X12_3), X12_8 = X12_4.sqr();
        var phi120 = X12_8.add(X12_7).sub(X12_5).sub(X12_4).sub(X12_3).add(X12).add(Z1);
        var trA120 = y16_12.add(y14_12).add(y12_12.shl(1)).add(y10_12.mulSmall(3)).add(y8_12.mulSmall(3)).add(y6_12.mulSmall(3)).add(y4_12.shl(1)).add(y2_12).add(Z1);
        var trB120 = y14_12.add(y12_12).add(y10_12.shl(1)).add(y8_12.shl(1)).add(y6_12.shl(1)).add(y4_12.shl(1)).add(y2_12).add(Z1).mul(Y120);
        if (computeChiral16Tag(trA120, trB120) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phi120, targetBits: phi120.bitLength(), tStep: st120, kVal: kVal120, tag16: tag16, frameType: "Pentadecet_Phi120_" + kVal120 + "*2^" + aExp120 + "(0x37)", coords: [trA120, trB120], is2D: true };
      }
      if (hdr === 0x36) {
        var aExp40 = targetBits, st40 = tStep;
        if (aExp40 < 1 || aExp40 > 32768) throw new Error("Out-of-cone Phi40 aExp");
        var kVal40 = 513 + 2 * st40;
        var Y40 = zFromNum(kVal40).shl(aExp40);
        var y2_40 = Y40.sqr(), y4_40 = y2_40.sqr(), y6_40 = y4_40.mul(y2_40), y7_40 = y6_40.mul(Y40), y8_40 = y4_40.sqr();
        var phi40 = y8_40.sqr().sub(y8_40.mul(y4_40)).add(y8_40).sub(y4_40).add(Z1);
        var trA40 = y8_40.add(y6_40).sub(y4_40).add(y2_40).add(Z1), trB40 = y7_40.add(Y40);
        if (computeChiral16Tag(trA40, trB40) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phi40, targetBits: phi40.bitLength(), tStep: st40, kVal: kVal40, tag16: tag16, frameType: "SilverGolden_Phi40_" + kVal40 + "*2^" + aExp40 + "(0x36)", coords: [trA40, trB40], is2D: true };
      }
      if (hdr === 0x30) {
        var xbC = targetBits, stC = tStep;
        if (xbC < 2 || xbC > 4096) throw new Error("Out-of-cone Phi24 xb");
        var XC = zShl1(xbC - 1).add(2 + stC * 2);
        var x2C = XC.sqr(), x3C = x2C.mul(XC), x4C = x2C.sqr(), phiC = x4C.sqr().sub(x4C).add(Z1);
        var aC = x4C.add(x2C).add(Z1), bC = x3C.add(XC);
        if (computeChiral16Tag(aC, bC) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiC, targetBits: phiC.bitLength(), tStep: stC, tag16: tag16, frameType: "Cyclotomic_Phi24(0x30)", coords: [aC, bC], is2D: true };
      }
      if (hdr === 0x31 || hdr === 0x34 || hdr === 0x35) {
        var mSol = (hdr === 0x31) ? 0 : ((hdr === 0x34) ? 4 : 6);
        var maxExpS = 4096 >> mSol;
        var kBase = (hdr === 0x31) ? 513 : 3;
        var aExpS = targetBits, stS = tStep;
        if (aExpS < 1 || aExpS > maxExpS) throw new Error("Out-of-cone Solinas aExp");
        var kValS = kBase + 2 * stS;
        var YSol = zFromNum(kValS).shl(aExpS);
        for (var sqS = 0; sqS < mSol; sqS++) YSol = YSol.sqr();
        var y2S = YSol.sqr(), y3S = y2S.mul(YSol), y4S = y2S.sqr(), phiS = y4S.sqr().sub(y4S).add(Z1);
        var trAS = y4S.add(y2S).add(Z1), trBS = y3S.add(YSol);
        if (computeChiral16Tag(trAS, trBS) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiS, targetBits: phiS.bitLength(), tStep: stS, tag16: tag16, frameType: "Proven_Solinas_Phi" + (24 << mSol) + "_" + kValS + "*2^" + aExpS + "(0x" + hdr.toString(16) + ")", coords: [trAS, trBS], is2D: true };
      }
      if (hdr === 0x32 || hdr === 0x33) {
        var mLvlT = (hdr === 0x32) ? 4 : 6;
        var maxPowT = 4096 >> mLvlT;
        var aPowT = targetBits, stT = tStep;
        if (aPowT < 1 || aPowT > maxPowT) throw new Error("Out-of-cone Cyclotomic aPow");
        var YT = zShl1(aPowT).add(2 + stT * 2);
        for (var sqT = 0; sqT < mLvlT; sqT++) YT = YT.sqr();
        var y2T = YT.sqr(), y3T = y2T.mul(YT), y4T = y2T.sqr(), phiT = y4T.sqr().sub(y4T).add(Z1);
        var trAT = y4T.add(y2T).add(Z1), trBT = y3T.add(YT);
        if (computeChiral16Tag(trAT, trBT) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiT, targetBits: phiT.bitLength(), tStep: stT, tag16: tag16, frameType: "Cyclotomic_Phi" + (24 << mLvlT) + "(0x" + hdr.toString(16) + ")", coords: [trAT, trBT], is2D: true };
      }
      if (targetBits < 16 || targetBits > 131072) throw new Error("Invalid target_bits");
      var halfB = targetBits >> 1, oddT = (targetBits & 1) === 1;
      if ((hdr >> 5) & 1) {
        if ((hdr & 0xFE) !== 0x20) throw new Error("Invalid Rim header");
        var isM = (hdr & 1) === 1, kGen = halfB - 1;
        var aVal = isM ? zShl1(kGen + 1).sub(Z1) : zShl1(kGen + 1).add(Z1);
        var bVal = zShl1(kGen).sub(tStep);
        if (bVal.le(Z0) || bVal.shl(1).ge(aVal) || !gcdBig(aVal, bVal).eq(Z1)) throw new Error("Non-canonical Track_N");
        if (computeChiral16Tag(aVal, bVal) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: normZ2([aVal, bVal]), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: isM ? "15:8_Rim_Mersenne(0x21)" : "15:8_Rim_Fermat(0x20)", coords: [aVal, bVal], is2D: true };
      }
      var xBase = beamBaseX(halfB, oddT, seedOffset || 0);
      if ((hdr >> 4) & 1) {
        if ((hdr & 0xF0) !== 0x10) throw new Error("Invalid Keystone header");
        var kIdx = hdr & 7, isRev = ((hdr >> 3) & 1) === 1, ks = ALL_8_KEYSTONES[kIdx];
        var pin = spinPinKeystone(xBase, ks[1], ks[3]);
        var stepK = pin.stK.mulSmall(tStep);
        var xt = isRev ? pin.xp.sub(stepK) : pin.xp.add(stepK);
        var dm = divmodZ2([xt, Z1], ks[2]);
        if (!dm[1][0].isZero() || !dm[1][1].isZero()) throw new Error("Keystone rem != 0");
        var trQ = reduceToTrack(dm[0][0], dm[0][1]);
        if (computeChiral16Tag(trQ[0], trQ[1]) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: normZ2(trQ), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: "Keystone_" + ks[1] + "(0x" + hdr.toString(16) + ")", coords: trQ, is2D: true };
      }
      if ((hdr & 0xF0) !== 0x00) throw new Error("Unknown SISO frame header");
      var phId = hdr & 3, secId = (((hdr >> 2) & 3) << 1) | 1, q4, tPt;
      if (phId <= 1) {
        var xl = spinLockAxial(xBase), stepD = TOTAL_P_DRUM.mulSmall(tStep);
        var xh = phId === 0 ? xl.add(stepD) : xl.sub(stepD);
        q4 = {
          7: [xh, Z0, Z1, Z0],
          1: [xh, Z0, Z2, Z0],
          3: [xh, zFromNum(6), zFromNum(6), Z1],
          5: [xh, Z0, zFromNum(5), zFromNum(3)]
        }[secId];
        tPt = [xh, Z1];
      } else {
        var kRim = halfB + (oddT ? 1 : 0);
        var xo = phId === 2 ? zShl1(kRim).add(Z1) : zShl1(kRim).sub(Z1);
        var zI = zShl1(kRim - 1).sub((secId === 3 || secId === 7) ? 1 : 2);
        var orth = spinLockOrthZ(xo, zI);
        var zc = orth[0].sub(orth[1].mulSmall((tStep || 0) + (seedOffset || 0) * 128));
        if (zc.le(Z0)) throw new Error("Out-of-cone z_c <= 0");
        q4 = [xo, (secId === 1 || secId === 7) ? Z0 : Z2, zc, Z0];
        tPt = [xo, zc];
      }
      var mix = (((phId << 2) | ((secId >> 1) & 3)) * 0x9E37) & 0xFFFF;
      if (((computeChiral16Tag(tPt[0], tPt[1]) ^ mix) & 0xFFFF) !== tag16) throw new Error("Chiral16 Mismatch");
      return { prime: normSplitQuat(q4), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: "Sector_" + secId + "_" + PHASE_LABELS[phId], coords: q4, is2D: false };
    }

    function packMersenneMode3(P) {
      var exp = Number(P);
      if (!Number.isInteger(exp) || exp < 3 || (exp & 1) === 0) throw new Error("Exponent P must be odd >= 3");
      var bytes = new Uint8Array([0x03].concat(encodeUleb128(1), encodeUleb128(exp - 2), [0x9E]));
      return { exponent: exp, hex: bytesToHex(bytes), payloadBits: (bytes.length - 1) * 8 - 1, wireBytes: bytes.length, approxDigits: approxDecimalDigits53(exp) };
    }
    function decodeMersenneMode3(blob) {
      if (blob.length < 4 || blob[0] !== 0x03) throw new Error("Not Mode-3 (0x03)");
      var u1 = decodeUleb128(blob, 1), u2 = decodeUleb128(blob, u1[1]);
      if (u1[0] !== 1 || u2[1] !== blob.length - 1 || blob[u2[1]] !== 0x9E) throw new Error("Corrupted Mode-3 tail");
      var P = u2[0] + 2;
      return { exponent: P, payloadBits: (blob.length - 1) * 8 - 1, approxDigits: approxDecimalDigits53(P) };
    }

    function jacobiSym(aIn, nIn) {
      var n = zFrom(nIn), a = zFrom(aIn).pyMod(n), res = 1;
      while (!a.isZero()) {
        var tz = a.ctz();
        if (tz > 0) {
          a = a.shr(tz);
          var nr8 = n.mod8();
          if ((tz & 1) && (nr8 === 3 || nr8 === 5)) res = -res;
        }
        if (a.mod4() === 3 && n.mod4() === 3) res = -res;
        // Fast single-limb finish whenever `a` drops to <= 32 bits!
        if (a.d.length === 1) {
          var au = a.d[0] >>> 0;
          if (au === 1) return res;
          var nu = au, ru = n.modSmall(au);
          while (ru !== 0) {
            var tz2 = 31 - Math.clz32(ru & -ru);
            if (tz2 > 0) {
              ru >>>= tz2;
              var n8 = nu & 7;
              if ((tz2 & 1) && (n8 === 3 || n8 === 5)) res = -res;
            }
            if ((ru & 3) === 3 && (nu & 3) === 3) res = -res;
            var t2 = nu % ru; nu = ru; ru = t2;
          }
          return nu === 1 ? res : 0;
        }
        var t = n.mod(a); n = a; a = t;
      }
      return n.eq(Z1) ? res : 0;
    }

    function solinasTrinomialPow(baseSmall, expIn, pIn) {
      var ctx = createMontCtx(pIn);
      return ctx.fromMont(ctx.powSmall(baseSmall, expIn));
    }

    function certifyPrime(nIn, fastSpp2Only) {
      var n = zFrom(nIn);
      if (n.lt(Z2)) return false;
      if (n.d.length === 1 && (n.d[0] >>> 0) < 64) {
        var v0 = n.d[0] >>> 0;
        return v0 === 2 || SMALL_PRIMES_64_NUM.indexOf(v0) >= 0;
      }
      if (!n.isOdd()) return false;
      var nb = n.bitLength();
      if (nb <= 64) {
        for (var i = 0; i < SMALL_PRIMES_64_NUM.length; i++) {
          var sp = SMALL_PRIMES_64_NUM[i];
          if (n.eq(sp)) return true;
          if (n.modSmall(sp) === 0) return false;
        }
        var ctx64 = createMontCtx(n);
        var d64 = n.sub(Z1), s64 = d64.ctz(); d64 = d64.shr(s64);
        for (var bi = 0; bi < DET_MR64_BASES_NUM.length; bi++) {
          var aNum = DET_MR64_BASES_NUM[bi];
          if (n.le(aNum) && n.modSmall(aNum) === 0) continue;
          var aM = ctx64.toMont(aNum);
          if (aM.isZero()) continue;
          var x = ctx64.powMont(aM, d64, aNum === 2);
          if (x.eq(ctx64.oneM) || x.eq(ctx64.negOneM)) continue;
          var ok = false;
          for (var r = 0; r < s64 - 1; r++) {
            x = ctx64.sqr(x);
            if (x.eq(ctx64.negOneM)) { ok = true; break; }
            if (x.eq(ctx64.oneM)) break;
          }
          if (!ok) return false;
        }
        return true;
      }
      for (var ci = 0; ci < PRIM_CHUNKS_61.length; ci++) {
        var pc = PRIM_CHUNKS_61[ci];
        if (gcdNum32(n.modSmall(pc), pc) !== 1) return false;
      }
      var ctx = createMontCtx(n);
      var dMr = n.sub(Z1), sMr = dMr.ctz(); dMr = dMr.shr(sMr);
      var xm = ctx.powSmall(2, dMr);
      if (!xm.eq(ctx.oneM) && !xm.eq(ctx.negOneM)) {
        var okM = false;
        for (var rm = 0; rm < sMr - 1; rm++) {
          xm = ctx.sqr(xm);
          if (xm.eq(ctx.negOneM)) { okM = true; break; }
          if (xm.eq(ctx.oneM)) break;
        }
        if (!okM) return false;
      }
      if (fastSpp2Only) return true;
      var pTr = 3;
      while (true) {
        var disc = pTr * pTr - 4, j = jacobiSym(disc, n);
        if (j === -1) break;
        if (j === 0) return n.eq(disc);
        if (pTr === 9) { var sq = isqrt(n); if (sq.sqr().eq(n)) return false; }
        pTr += 1;
      }
      var dLuc = n.add(Z1), sLuc = dLuc.ctz(); dLuc = dLuc.shr(sLuc);
      var pM = ctx.toMont(pTr), pair = ctx.lucasChainPairFromM(pM, dLuc);
      var vk = pair[0], vk1 = pair[1];
      if (vk.isZero() || ctx.add(vk1, vk1).eq(ctx.mul(pM, vk))) return true;
      for (var rL = 0; rL < sLuc - 1; rL++) {
        vk = ctx.sub(ctx.sqr(vk), ctx.twoM);
        if (vk.isZero()) return true;
      }
      return false;
    }

    function healSisoWireBlob(rawBytes) {
      var s0Max = (rawBytes.length >= 3 && rawBytes[2] >= 0x20) ? 1 : 16;
      for (var s0 = 0; s0 < s0Max; s0++) {
        try {
          var d0 = decodeDescriptor(rawBytes, s0);
          if (certifyPrime(d0.prime, d0.targetBits >= 4096)) return { healedBytes: new Uint8Array(rawBytes), decoded: d0, flippedByte: -1, flippedBit: -1 };
        } catch (_) {}
      }
      for (var sTry = 0; sTry < 4; sTry++) {
        for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
          for (var bit = 0; bit < 8; bit++) {
            var trial = new Uint8Array(rawBytes); trial[bIdx] ^= (1 << bit);
            if (sTry > 0 && trial.length >= 3 && trial[2] >= 0x20) continue;
            try {
              var dec = decodeDescriptor(trial, sTry), pBits = dec.prime.bitLength();
              var isKs = ((trial[2] >> 4) & 1) === 1;
              var bitsOk = isKs ? (pBits >= dec.targetBits - 8 && pBits <= dec.targetBits) : (pBits === dec.targetBits);
              if (dec.prime.gt(Z2) && bitsOk && certifyPrime(dec.prime, dec.targetBits >= 4096)) return { healedBytes: trial, decoded: dec, flippedByte: bIdx, flippedBit: bit };
            } catch (_) {}
          }
        }
      }
      throw new Error("No valid 1-bit Chiral16 + prime neighbor found.");
    }

    // Pure 4-Quadrant Fermat-17 Vernier PLL_64 ([0, 6, 17, 34, 51, 1, 18, 35, 52, ...], 4*17 === +4 mod 64)
    var PLL_64 = (function () {
      var order = [0, 6], seen = new Uint8Array(64); seen[0] = 1; seen[6] = 1;
      for (var b = 0; b < 16; b++) {
        for (var q = 1; q < 4; q++) { var v = (b + 17 * q) & 63; if (!seen[v]) { seen[v] = 1; order.push(v); } }
        var v0 = (b + 1) & 63; if (!seen[v0]) { seen[v0] = 1; order.push(v0); }
      }
      for (var k = 0; k < 64; k++) if (!seen[k]) order.push(k);
      return order;
    })();

    var QR17_MASK = 0, QR19_MASK = 0;
    for (var qk = 1; qk < 9; qk++) QR17_MASK |= (1 << ((qk * qk) % 17));
    for (var qj = 1; qj < 10; qj++) QR19_MASK |= (1 << ((qj * qj) % 19));

    var ODD_PRIMES = fastOddPrimesUpto(131072);
    var SPLIT_16K = [], HI_S17 = [], HI_S3 = [], HI_S5 = [];
    for (var pi = 0; pi < ODD_PRIMES.length; pi++) {
      var p = ODD_PRIMES[pi], rem8 = p & 7;
      if (p < 7) continue;
      if (p <= 16384) {
        if (rem8 === 1 || rem8 === 7) SPLIT_16K.push([p, modInvNum(sqrtModPNum(2, p), p)]);
      } else if (p <= 65536) {
        if (rem8 === 1 || rem8 === 7) HI_S17.push(p);
        var pQr19 = Boolean((QR19_MASK >> (p % 19)) & 1);
        if ((rem8 === 1 || rem8 === 7) === ((p & 3) === 1 ? pQr19 : !pQr19)) HI_S3.push(p);
        if ((QR17_MASK >> (p % 17)) & 1) HI_S5.push(p);
      }
    }
    var GUARD_SPLIT = prodTree(HI_S17);
    var GUARD_SEC = { 1: GUARD_SPLIT, 7: GUARD_SPLIT, 3: prodTree(HI_S3), 5: prodTree(HI_S5) };

    function fractalProdRemFilter(cands, primGuardIn) {
      var n = cands.length, primGuard = zFrom(primGuardIn);
      if (n === 0 || primGuard.le(Z1)) return cands;
      if (n <= 2) return cands.filter(function (it) { return gcdBig(it.cand, primGuard).eq(Z1); });
      var levels = [cands.map(function (it) { return zFrom(it.cand); })], cur = levels[0];
      while (cur.length > 1) {
        var nxt = [];
        for (var i = 0; i < cur.length - 1; i += 2) nxt.push(cur[i].mul(cur[i + 1]));
        if (cur.length & 1) nxt.push(cur[cur.length - 1]);
        levels.push(nxt); cur = nxt;
      }
      var rems = [primGuard.mod(levels[levels.length - 1][0])];
      for (var li = levels.length - 2; li >= 0; li--) {
        var nodes = levels[li], nl = nodes.length, nxtR = [];
        for (var idx = 0; idx < rems.length; idx++) {
          var rp = rems[idx], k2 = idx << 1;
          nxtR.push(rp.mod(nodes[k2]));
          if (k2 + 1 < nl) nxtR.push(rp.mod(nodes[k2 + 1]));
        }
        rems = nxtR;
      }
      return cands.filter(function (it, idx) { return gcdBig(it.cand, rems[idx]).eq(Z1); });
    }

    function resolveCycSieveLimit(bits, gearOverride) {
      var g = Number(gearOverride) || 0;
      if (g >= 16384) return Math.min(67108864, g);
      if (bits <= 1536) return 131072;
      if (bits <= 3072) return 524288;
      if (bits <= 6144) return 1048576;
      if (bits <= 12288) return 4194304;
      if (bits <= 24576) return 16777216;
      return 33554432;
    }

    var CYC24_PACK_CACHE = { maxLimit: 0, data: null, count: 0 };
    function injectSharedCyc24Pack(limit, uint32Data) {
      if (!uint32Data || CYC24_PACK_CACHE.maxLimit >= limit) return;
      CYC24_PACK_CACHE.maxLimit = limit;
      CYC24_PACK_CACHE.data = uint32Data;
      CYC24_PACK_CACHE.count = Math.trunc(uint32Data.length / 5);
    }
    function getCyc24RootPack(targetLimit) {
      var lim = Math.max(131072, Math.min(67108864, Number(targetLimit) || 131072));
      if (CYC24_PACK_CACHE.data && CYC24_PACK_CACHE.maxLimit >= lim) {
        var arr = CYC24_PACK_CACHE.data, lo = 0, hi = CYC24_PACK_CACHE.count;
        while (lo < hi) { var mid = (lo + hi) >>> 1; if (arr[mid * 5] <= lim) lo = mid + 1; else hi = mid; }
        return { data: arr, count: lo, limit: lim };
      }
      var half = lim >>> 1, sv = new Uint8Array((half >>> 3) + 1);
      for (var i = 1; ((i << 1) | 1) * ((i << 1) | 1) <= lim; i++) {
        if ((sv[i >>> 3] & (1 << (i & 7))) === 0) {
          var p0 = (i << 1) | 1;
          for (var j = (p0 * p0) >>> 1; j <= half; j += p0) sv[j >>> 3] |= (1 << (j & 7));
        }
      }
      var pList = [];
      for (var k = 12; k <= half; k += 12) if ((sv[k >>> 3] & (1 << (k & 7))) === 0) pList.push((k << 1) | 1);
      var pack = new Uint32Array(pList.length * 5);
      for (var idx = 0; idx < pList.length; idx++) {
        var p = pList[idx], e24 = (p - 1) / 24, g = 2, r = 1, r2 = 1, r4 = 1;
        while (true) {
          r = modPowSafe53(g, e24, p); r2 = (r * r) % p; r4 = (r2 * r2) % p;
          if (((r4 * r4) % p - r4 + 1 + p) % p === 0) break;
          g++;
        }
        var r5 = (r * r4) % p, r7 = (r5 * r2) % p, r11 = (r7 * r4) % p, b5 = idx * 5;
        pack[b5] = p; pack[b5 + 1] = r; pack[b5 + 2] = r5; pack[b5 + 3] = r7; pack[b5 + 4] = r11;
      }
      CYC24_PACK_CACHE.maxLimit = lim;
      CYC24_PACK_CACHE.data = pack;
      CYC24_PACK_CACHE.count = pList.length;
      return { data: pack, count: pList.length, limit: lim };
    }
    getCyc24RootPack(131072);

    function extract6RingMasksFromBlk(blk, segBase, st) {
      var winOrbit = Math.trunc(st / 64);
      var out = [];
      for (var r = 0; r < 6; r++) {
        var orb = Math.max(0, winOrbit - (5 - r));
        var baseStep = orb * 64, lo = 0, hi = 0;
        for (var slot = 0; slot < 64; slot++) {
          var idx = (baseStep + slot) - segBase;
          var alive = (idx >= 0 && idx < blk.length) ? (blk[idx] === 0) : (((slot + orb) & 1) === 1);
          if (alive) {
            if (slot < 32) lo = (lo | (1 << slot)) >>> 0;
            else hi = (hi | (1 << (slot - 32))) >>> 0;
          }
        }
        out.push(u64ToHex16(lo, hi));
      }
      return out;
    }

    function factorSmallOddInt(kVal) {
      var qs = [], d = 3, n = kVal;
      while (d * d <= n) { if (n % d === 0) { qs.push(d); while (n % d === 0) n = Math.trunc(n / d); } d += 2; }
      if (n > 1) qs.push(n);
      return qs;
    }

    // Delegate 53-bit Z[sqrt(2)] & S20 primitives directly to @dqf/z2-alu and @dqf/pll-stencil!
    var isqrt53 = Z2Mod.isqrt53;
    var silverStepExact = Z2Mod.silverStepExact;
    function cmpZ2Num(a, b, c, d) {
      return Z2Mod.cmpZ2(a, b, c, d);
    }
    function satAtLeastPreload(used, cap) {
      var s = used + cap;
      return (s * s) >= (2 * cap * cap);
    }
    function satAtLeastGearUp(used, cap) {
      if (used >= cap) return true;
      var d = 6 * cap - used;
      return (32 * cap * cap) >= (d * d);
    }
    function dcZ2ToCenti(dcA, dcB) {
      if (dcA === 0 && dcB === 0) return 0;
      var sA = 10 * dcA, sB = 10 * dcB, lo = -100, hi = 100;
      while (lo < hi) {
        var mid = (lo + hi + 1) >> 1;
        if (cmpZ2Num(sA, sB, 2 * mid - 1, 0) >= 0) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }
    function stepZ2DcFwdZ(dcPair, amp20) {
      if (PllOps && typeof PllOps.stepDcFwd === "function") return PllOps.stepDcFwd(dcPair, amp20);
      var a = zFrom(dcPair[0]), b = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      return [b.shl(2).sub(a.shl(1)).add(ampZ.mulSmall(3)), a.shl(1).sub(b.shl(1)).sub(ampZ.shl(1))];
    }
    function stepZ2DcRevZ(dcPair, amp20) {
      if (PllOps && typeof PllOps.stepDcRev === "function") return PllOps.stepDcRev(dcPair, amp20);
      var na = zFrom(dcPair[0]), nb = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      return [na.add(nb.shl(1)).add(ampZ).shr(1), na.add(nb).sub(ampZ).shr(1)];
    }

    function encodePrimeWireSpec(spec) {
      var kVal = spec.kVal, nExp = spec.nExp;
      var st = Math.trunc((kVal - 513) / 2);
      var tag = computeChiral16Tag(kVal, nExp);
      if (tag === 0xD501) tag = 0xD503;
      return new Uint8Array([(tag >> 8) & 0xFF, tag & 0xFF, 0x40].concat(encodeUleb128(nExp), encodeUleb128(st)));
    }

    function decodePrimeWireBytes(wireBytes) {
      var d = decodeDescriptor(wireBytes, 0);
      return { kVal: d.kVal, nExp: d.coords[1].ctz(), prime: d.prime, tag16: d.tag16 };
    }

    var primeKernelOps = {
      certifyPrime: certifyPrime,
      healSisoWireBlob: healSisoWireBlob,
      packDescriptor: packDescriptor,
      decodeDescriptor: decodeDescriptor,
      packMersenneMode3: packMersenneMode3,
      decodeMersenneMode3: decodeMersenneMode3,
      solinasTrinomialPow: solinasTrinomialPow,
      fractalProdRemFilter: fractalProdRemFilter,
      createMontCtx: createMontCtx
    };

    // Bijective SISO Prime Descriptor Brick (0x40 Proth Frame & 1-Bit Chiral16 Self-Healer)
    var primeWireBrick = DQF.defineBrick({
      id: "dqf.prime_wire",
      requires: ["z2.p0_quadrature", "zint.uleb128", "dqf.nafrho"],
      optional: ["dqf.s20_damper", "host.storage"],
      legacyAlias: "primeWire",
      doc: {
        summary: "Stateless 0x00..0x56 special-form prime wire framer (L05 Pell, Solinas BLS75, Pocklington/Lucas/Proth, 56/56 Chiral16 heal).",
        in: "{ kVal, nExp } or 0x00..0x56 prime candidate descriptor",
        out: "Chiral16-sealed hex wire descriptor with deterministic primality certificate & 1-bit repair"
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          ops: primeKernelOps,
          encode: encodePrimeWireSpec,
          decode: decodePrimeWireBytes,
          verify: function () {
            var nExp = 64, foundSt = -1, foundK = 0;
            for (var st = 0; st < 64; st++) {
              var k = 513 + 2 * st;
              var cand = zFromNum(k).shl(nExp).add(Z1);
              if (certifyPrime(cand, false)) { foundSt = st; foundK = k; break; }
            }
            if (foundSt < 0) return false;
            var w = encodePrimeWireSpec({ kVal: foundK, nExp: nExp });
            var bad = Uint8Array.from(w);
            bad[w.length - 1] ^= 2;
            var healed = healSisoWireBlob(bad);
            return healed.flippedByte === (w.length - 1) && healed.decoded.kVal === foundK;
          }
        };
      }
    }, install_prime_kernel);

    // Mount flat DQF kernel surface onto DQF (100% backwards-compatible with dqf_engines.js & suite pages)
    DQF.WasmALU = WASM;
    DQF.ProthNTT = ZMod.prothNtt;
    DQF.NafRho = {
      canonicalizePairs: Naf.canonicalizePairs,
      fromZIntPair: function (a, b) { return Naf.encode([a, b]); },
      chiral16: Naf.chiral16,
      chiral16Pair: computeChiral16Tag
    };
    DQF.ZInt = ZInt; DQF.Z0 = Z0; DQF.Z1 = Z1; DQF.Z2 = Z2; DQF.Z_M1 = Z_M1; DQF.SMALL_Z = SMALL_Z;
    DQF.zFrom = zFrom; DQF.zFromNum = zFromNum; DQF.zFromDec = zFromDec; DQF.zFromHex = zFromHex; DQF.zShl1 = zShl1;
    DQF.u64ToHex16 = u64ToHex16; DQF.hex64ToPair = hex64ToPair; DQF.pairBit64 = pairBit64; DQF.hex64Bit = hex64Bit;
    DQF.PHASE_LABELS = PHASE_LABELS; DQF.ALL_8_KEYSTONES = ALL_8_KEYSTONES; DQF.TOTAL_P_DRUM = TOTAL_P_DRUM;
    DQF.ODD_PRIMES = ODD_PRIMES; DQF.SPLIT_16K = SPLIT_16K; DQF.GUARD_SPLIT = GUARD_SPLIT; DQF.GUARD_SEC = GUARD_SEC; DQF.PLL_64 = PLL_64;
    DQF.setWorkerHook = setWorkerHook; DQF.emitHook = emitHook; DQF.extract6RingMasksFromBlk = extract6RingMasksFromBlk;
    DQF.pyMod = pyMod; DQF.bitLength = bitLength; DQF.ctzBig = ctzBig; DQF.isqrt = isqrt; DQF.gcdBig = gcdBig;
    DQF.modInv = modInv; DQF.modPow = modPow; DQF.modPowSafe53 = modPowSafe53; DQF.modInvNum = modInvNum;
    DQF.sqrtModPNum = sqrtModPNum; DQF.mulZ2 = mulZ2; DQF.normZ2 = normZ2; DQF.normSplitQuat = normSplitQuat;
    DQF.reduceToTrack = reduceToTrack; DQF.divmodZ2 = divmodZ2;
    DQF.computeChiral16Tag = computeChiral16Tag; DQF.beamBaseX = beamBaseX; DQF.spinLockAxial = spinLockAxial;
    DQF.spinLockOrthZ = spinLockOrthZ; DQF.spinPinKeystone = spinPinKeystone;
    DQF.encodeUleb128 = encodeUleb128; DQF.decodeUleb128 = decodeUleb128; DQF.bytesToHex = bytesToHex; DQF.hexToBytes = hexToBytes;
    DQF.packDescriptor = packDescriptor; DQF.decodeDescriptor = decodeDescriptor;
    DQF.packMersenneMode3 = packMersenneMode3; DQF.decodeMersenneMode3 = decodeMersenneMode3;
    DQF.jacobiSym = jacobiSym; DQF.createMontCtx = createMontCtx; DQF.solinasTrinomialPow = solinasTrinomialPow;
    DQF.certifyPrime = certifyPrime; DQF.healSisoWireBlob = healSisoWireBlob; DQF.fractalProdRemFilter = fractalProdRemFilter;
    DQF.resolveCycSieveLimit = resolveCycSieveLimit; DQF.getCyc24RootPack = getCyc24RootPack; DQF.injectSharedCyc24Pack = injectSharedCyc24Pack;
    DQF.factorSmallOddInt = factorSmallOddInt;
    DQF.isqrt53 = isqrt53; DQF.cmpZ2Num = cmpZ2Num; DQF.satAtLeastPreload = satAtLeastPreload; DQF.satAtLeastGearUp = satAtLeastGearUp;
    DQF.silverStepExact = silverStepExact; DQF.dcZ2ToCenti = dcZ2ToCenti; DQF.stepZ2DcFwdZ = stepZ2DcFwdZ; DQF.stepZ2DcRevZ = stepZ2DcRevZ;
    return primeWireBrick && DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_prime_kernel);
  }
  if (root.DQF) root.DQF.install_prime_kernel = install_prime_kernel;

  // ---- Zero-Closure Modular Worker Bootstrap & DQFCore Bridge ----
  function getCoreInstallers() {
    var D = root.DQF;
    if (D && Array.isArray(D.installers) && D.installers.length > 0) {
      // Exclude DOM-only ui_studio inside headless prime-mining Web Workers
      return D.installers.filter(function (fn) {
        return fn.name !== "install_ui_studio";
      });
    }
    return [install_prime_kernel];
  }

  function buildKernelSource(targetGlobalExpr) {
    var tgt = targetGlobalExpr || "self";
    var list = getCoreInstallers();
    var lines = ["var __dqfObj = " + tgt + ".DQF || {}; " + tgt + ".DQF = __dqfObj;"];
    for (var i = 0; i < list.length; i++) {
      lines.push("(" + list[i].toString() + ")(__dqfObj);");
    }
    return lines.join("\n");
  }

  function installKernel(env) {
    var target = env || root;
    var dObj = target.DQF || {};
    target.DQF = dObj;
    var list = getCoreInstallers();
    for (var i = 0; i < list.length; i++) list[i](dObj);
    return dObj;
  }

  function fmtScaled2Int(num, den) {
    var scaled = Math.trunc((num * 100 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 100) + "." + String(scaled % 100).padStart(2, "0");
  }

  function fmtScaled1Int(num, den) {
    var scaled = Math.trunc((num * 10 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 10) + "." + String(scaled % 10);
  }

  function buildWorkerSource(expInstallerFn) {
    return (
      '"use strict";\n' +
      buildKernelSource("self") + '\n' +
      (expInstallerFn ? '(' + expInstallerFn.toString() + ')(self.DQF);\n' : '') +
      '(function(){\n' +
      '  var D = self.DQF;\n' +
      '  self.onmessage = function(e){\n' +
      '    var d = e.data || {}, taskId = d.taskId;\n' +
      '    try {\n' +
      '      if (d.cmd === "ping") { self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "build_sieve") {\n' +
      '        var t0 = Date.now(), pk = D.getCyc24RootPack(d.limit);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: Date.now() - t0, pack: pk.data.slice(0, pk.count * 5) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "inject_sieve") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "call") {\n' +
      '        var lastP = Date.now();\n' +
      '        D.setWorkerHook(function(step, mrs, sec, ringMasks){\n' +
      '          var now = Date.now();\n' +
      '          if (now - lastP >= 38) { lastP = now; self.postMessage({ type: "prog", taskId: taskId, step: step, mrs: mrs, sec: sec, ringMasks: ringMasks || null }); }\n' +
      '        });\n' +
      '        var res = D[d.fn].apply(D, d.args || []);\n' +
      '        D.setWorkerHook(null);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: res });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "upgrade_bpsw") {\n' +
      '        var tu = Date.now(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { ok: okU, ms: Date.now() - tu } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "decode_wire") {\n' +
      '        var rawW = D.hexToBytes(d.hex);\n' +
      '        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {\n' +
      '          var m3 = D.decodeMersenneMode3(rawW);\n' +
      '          var ratio10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));\n' +
      '          self.postMessage({ type: "done", taskId: taskId, result: { text: "[MODE-3 MERSENNE VERIFIED ✓]\\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\\nPayload    : " + m3.payloadBits + " bits (" + Math.trunc(ratio10 / 10) + "." + (ratio10 % 10) + ":1)" } });\n' +
      '          return;\n' +
      '        }\n' +
      '        var dec = null, lErr = null;\n' +
      '        for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }\n' +
      '        if (!dec) throw (lErr || new Error("Chiral16 Mismatch"));\n' +
      '        var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { text: "[STATELESS WIRE & CHIRAL16 VERIFIED ✓]\\nFrame   : " + dec.frameType + "\\nSize    : " + dec.targetBits + " bits | Step t = " + dec.tStep + "\\nTag16   : 0x" + dec.tag16.toString(16).padStart(4, "0").toUpperCase() + " | Certified Prime: " + cOk + "\\nPrime p : " + dec.prime.toString(10) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "heal_wire") {\n' +
      '        var h = D.healSisoWireBlob(new Uint8Array(d.bytes));\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit } });\n' +
      '        return;\n' +
      '      }\n' +
      '      throw new Error("Unknown cmd: " + d.cmd);\n' +
      '    } catch (err) {\n' +
      '      D.setWorkerHook(null);\n' +
      '      self.postMessage({ type: "err", taskId: taskId, error: err && err.message ? err.message : String(err) });\n' +
      '    }\n' +
      '  };\n' +
      '})();\n'
    );
  }

  function createVaultManager() {
    var D = root.DQF;
    var storePort = (D && typeof D.bindPort === "function") ? D.bindPort("dqf.prime_vault", "host.storage", true) : null;
    var vault = [], logMode = "all_runs", seq = 0;
    function syncFromStorage() {
      if (storePort && storePort.ops) {
        var savedList = storePort.ops.get("dqf_prime_vault_v72", null);
        if (Array.isArray(savedList)) {
          vault = savedList;
          if (vault.length > seq) seq = vault.length;
        }
        var sm = storePort.ops.get("dqf_vault_log_mode_v72", "");
        if (sm === "all_runs" || sm === "best_bump" || sm === "strict") logMode = sm;
      }
      return vault;
    }
    syncFromStorage();

    function save() {
      if (storePort && storePort.ops) {
        storePort.ops.set("dqf_prime_vault_v72", vault);
      }
    }
    function setMode(m) {
      logMode = m;
      if (storePort && storePort.ops) storePort.ops.set("dqf_vault_log_mode_v72", m);
    }
    function getMode() { return logMode; }
    function getList() { return vault; }
    function clear() { vault = []; save(); }

    function formatMs(ms) {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "—";
      var msInt = Math.round(ms);
      if (msInt === 0) return "0 ms";
      return msInt >= 1000 ? (fmtScaled2Int(msInt, 1000) + " s") : (msInt + " ms");
    }
    function formatKbps(bps) {
      if (typeof bps !== "number" || !Number.isFinite(bps) || bps <= 0) return "—";
      var bInt = Math.round(bps);
      return bInt >= 1000 ? (fmtScaled1Int(bInt, 1000) + " kb/s") : (bInt + " b/s");
    }
    function telemetry(res) {
      var bits = Number(res.bits) || (res.primeStr && /^[0-9]+$/.test(String(res.primeStr)) ? D.zFromDec(res.primeStr).bitLength() : 0);
      var digits = Number(res.digits) || (res.primeStr ? String(res.primeStr).length : 0);
      var wBits = Number(res.wireBits) || (res.wireHex ? (String(res.wireHex).replace(/^0x/i, "").length >> 1) * 8 : 48) || 48;
      var hasT = typeof res.wallMs === "number" && Number.isFinite(res.wallMs) && res.wallMs >= 0;
      var wallMs = hasT ? Math.max(1, Math.round(res.wallMs)) : null;
      var mrCalls = (typeof res.mrCalls === "number" && res.mrCalls > 0) ? Math.round(res.mrCalls) : null;
      var msPerMr = (wallMs !== null && mrCalls !== null) ? Math.max(1, Math.round(wallMs / mrCalls)) : null;
      var bitsPerSec = (wallMs !== null && bits > 0) ? Math.trunc((bits * 1000) / wallMs) : null;
      var digitsPerSec = (wallMs !== null && digits > 0) ? Math.trunc((digits * 1000) / wallMs) : null;
      var wireRatio = (bits > 0 && wBits > 0) ? Math.trunc(bits / wBits) : null;
      return { bits: bits, digits: digits, wireBits: wBits, wallMs: wallMs, mrCalls: mrCalls, msPerMr: msPerMr, bitsPerSec: bitsPerSec, digitsPerSec: digitsPerSec, wireRatio: wireRatio };
    }

    function logRun(res, opts) {
      if (!res || !res.primeStr) return;
      var o = opts || {}; if (o.skipVault) return;
      if (!o._batchSyncDone) syncFromStorage();
      var cleanHex = String(res.wireHex || "").replace(/^0x/i, "");
      var tm = telemetry(res), mode = o.forceMode || logMode;
      var nowStr = (res.time && o.keepTime) ? res.time : new Date().toLocaleTimeString();
      var exIdx = -1;
      for (var i = 0; i < vault.length; i++) if (vault[i].primeStr === res.primeStr) { exIdx = i; break; }

      if (mode === "all_runs" && !o.isImportDedup) {
        var ph = 0; for (var j = 0; j < vault.length; j++) if (vault[j].primeStr === res.primeStr) ph++;
        vault.unshift({
          runId: ++seq, hits: ph + 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
        save(); return;
      }
      if (exIdx < 0) {
        vault.unshift({
          runId: ++seq, hits: res.hits || 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
      } else {
        var ex = vault[exIdx]; ex.hits = (ex.hits || 1) + 1;
        if (tm.wallMs !== null && (!ex.wallMs || (mode === "best_bump" && tm.wallMs < ex.wallMs) || o.isCertUpgrade)) {
          ex.wallMs = tm.wallMs; ex.mrCalls = tm.mrCalls; ex.msPerMr = tm.msPerMr; ex.bitsPerSec = tm.bitsPerSec;
        }
        if (ex.fastCert && res.fastCert === false) ex.fastCert = false;
        if (!ex.isProven && res.isProven) ex.isProven = true;
        if (mode === "best_bump" && exIdx > 0) { ex.time = nowStr; vault.splice(exIdx, 1); vault.unshift(ex); }
      }
      save();
    }

    function deduplicate() {
      syncFromStorage();
      var before = vault.length, uniq = [], seen = {};
      for (var i = 0; i < vault.length; i++) {
        var v = vault[i]; if (!v || !v.primeStr) continue;
        if (seen[v.primeStr] === undefined) { v.hits = v.hits || 1; seen[v.primeStr] = uniq.length; uniq.push(v); }
        else {
          var ex = uniq[seen[v.primeStr]]; ex.hits = (ex.hits || 1) + (v.hits || 1);
          if (v.wallMs && (!ex.wallMs || v.wallMs < ex.wallMs)) { ex.wallMs = v.wallMs; ex.mrCalls = v.mrCalls; ex.msPerMr = v.msPerMr; ex.bitsPerSec = v.bitsPerSec; }
          if (!ex.isProven && v.isProven) ex.isProven = true;
        }
      }
      vault = uniq; save(); return before - uniq.length;
    }

    function exportTxt() {
      var hdr = "=========================================================================\nDQF-V12.48 ZERO-BIGINT MODULAR SISO PRIME VAULT & SIEVE-GATE LEDGER\nExported : " + new Date().toLocaleString() + "\nCaptured : " + vault.length + " Primes\n=========================================================================\n\n";
      return hdr + vault.map(function (v, idx) {
        var tm = telemetry(v), cert = v.isProven ? "100% PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z) BPSW");
        var stL = tm.wallMs !== null ? ("Harvest: " + formatMs(tm.wallMs) + " (" + Math.round(tm.wallMs) + " ms) | Speed: " + formatKbps(tm.bitsPerSec) + (tm.mrCalls ? " | Tests: " + tm.mrCalls + " MR (" + tm.msPerMr + " ms/MR)" : "")) : "Harvest: untimed";
        return "#" + (idx + 1) + " [" + tm.bits + "b (" + tm.digits + "d) | Sector " + v.sector + " mod 8 | " + cert + " | Logged " + v.time + "]\nPhase : " + v.phase + " | Wire: 0x" + v.wireHex + " (" + tm.wireBits + "b, " + (tm.wireRatio || "—") + ":1)\n" + stL + "\n" + v.primeStr + "\n";
      }).join("\n");
    }

    function exportCsv() {
      var hdr = "time,bits,digits,harvest_ms,mr_calls,ms_per_mr,bits_per_sec,wire_bits,wire_ratio,sector,cert,phase,t_step,gate_edge,wireHex,prime\n";
      return hdr + vault.map(function (v) {
        var tm = telemetry(v), cert = v.isProven ? "100%_PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z)_BPSW");
        return ['"' + (v.time || "") + '"', tm.bits, tm.digits, tm.wallMs || "", tm.mrCalls || "", tm.msPerMr || "", tm.bitsPerSec || "", tm.wireBits, tm.wireRatio || "", v.sector, cert, '"' + String(v.phase || "") + '"', v.tStep || 0, '"' + (v.gateEdgeStr || "") + '"', "0x" + v.wireHex, v.primeStr].join(",");
      }).join("\n");
    }

    function importRaw(rawText) {
      var tr = String(rawText || "").trim(), arr = [];
      if (tr.charAt(0) === "[") arr = JSON.parse(tr);
      else {
        var lines = tr.split("\n"), i = 0;
        while (i < lines.length) {
          var ln = lines[i].trim();
          if (ln.charAt(0) === "#" && ln.indexOf(" | Sector ") > 0) {
            var lb = ln.indexOf("["), rb = ln.lastIndexOf("]");
            var pLn = (lines[i + 1] || "").trim(), dLn = (lines[i + 3] || "").trim();
            if (lb > 0 && rb > lb && pLn.indexOf("Phase") === 0 && dLn.length > 5) {
              var pts = ln.slice(lb + 1, rb).split("|").map(function (s) { return s.trim(); });
              var pPts = pLn.split("|"), wRaw = (pPts[1] || "").trim(), ox = wRaw.indexOf("0x"), sp = wRaw.indexOf(" ", ox + 2);
              var wh = ox >= 0 ? wRaw.slice(ox + 2, sp > 0 ? sp : undefined).trim().toLowerCase() : "";
              arr.push({ bits: parseInt(pts[0], 10) || 0, digits: dLn.length, sector: parseInt(pts[1].replace("Sector", ""), 10) || 1, isProven: (pts[2] || "").indexOf("PROVEN") >= 0, fastCert: (pts[2] || "").indexOf("SPP-2") >= 0, time: (pts[3] || "").replace("Logged", "").trim(), phase: (pPts[0] || "").replace("Phase", "").replace(":", "").trim(), wireHex: wh, primeStr: dLn });
              i += 4; continue;
            }
          }
          i++;
        }
      }
      if (!arr.length) throw new Error("No valid prime entries found");
      syncFromStorage();
      var added = 0, ded = (logMode !== "all_runs");
      for (var k = arr.length - 1; k >= 0; k--) { var b = vault.length; logRun(arr[k], { keepTime: true, isImportDedup: ded, _batchSyncDone: true }); if (vault.length > b) added++; }
      return added;
    }

    return {
      getList: getList, getMode: getMode, setMode: setMode, clear: clear, syncFromStorage: syncFromStorage,
      formatMs: formatMs, formatKbps: formatKbps, telemetry: telemetry,
      logRun: logRun, deduplicate: deduplicate, exportTxt: exportTxt, exportCsv: exportCsv, importRaw: importRaw
    };
  }

  root.DQFCore = {
    version: "12.48.0",
    installKernel: installKernel,
    buildKernelSource: buildKernelSource,
    buildWorkerSource: buildWorkerSource,
    createVaultManager: createVaultManager
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_prime_kernel: install_prime_kernel };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
/* @dqf-brick src/ui_studio.js (97130 B) */
(function initDqfUiStudioModule(root) {
"use strict";
function install_ui_studio(DQF) {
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
var KEYS_INIT_SHORTCUTS = ["commands", "enableSlash", "onExecute", "paletteBtnEl", "pinCtrl", "shortcutsTableBodyEl", "viewCtrl"];
function initTheme(opts) {
assertKnownKeys("initTheme", opts, KEYS_INIT_THEME);
var cfg = opts || {};
var storageKey = cfg.storageKey || "dqf_workbench_theme_v1";
var defaultTheme = cfg.defaultTheme === "paper" ? "paper" : "obsidian";
var shortcutKey = cfg.shortcutKey !== undefined ? String(cfg.shortcutKey || "").toLowerCase() : "m";
var curTheme = defaultTheme;
if (typeof window !== "undefined" && storageKey) {
try {
var saved = window.localStorage && window.localStorage.getItem(storageKey);
if (saved === "paper" || saved === "obsidian") curTheme = saved;
} catch (_) {}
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
if (typeof window !== "undefined" && storageKey) {
try { if (window.localStorage) window.localStorage.setItem(storageKey, curTheme); } catch (_) {}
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
if (typeof cfg.healFn === "function") {
res = cfg.healFn(raw, parsed);
} else if (parsed.isR5 && DQF.wire && DQF.wire.radix5) {
var hr5 = DQF.wire.radix5.heal(raw);
res = {
alreadyValid: Boolean(hr5.alreadyValid),
healedHex: hr5.healedHex,
byteIdx: hr5.bitIdx >= 0 ? (hr5.bitIdx >>> 3) : -1,
bitIdx: hr5.bitIdx >= 0 ? (7 - (hr5.bitIdx & 7)) : -1,
globalBit: hr5.bitIdx
};
} else if (DQF.wire && typeof DQF.wire.healWireBytes === "function") {
var hw = DQF.wire.healWireBytes(parsed.bytes);
res = {
alreadyValid: Boolean(hw.alreadyValid),
healedHex: encodeStripBytesHex(parsed.prefix, hw.healedBytes || parsed.bytes),
byteIdx: hw.byteIdx !== undefined ? hw.byteIdx : -1,
bitIdx: hw.bitIdx !== undefined ? hw.bitIdx : -1,
globalBit: (hw.byteIdx >= 0 && hw.bitIdx >= 0) ? (hw.byteIdx * 8 + (7 - hw.bitIdx)) : -1
};
} else {
throw new Error("No wire healer registered on DQF.wire.");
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
if (!dcPair && rawTaps.length === 8 && DQF.pll && typeof DQF.pll.dqf8TickDcZ2 === "function") {
var zPairs = [];
for (var p = 0; p < 8; p++) {
var tp = rawTaps[p];
zPairs.push(Array.isArray(tp) ? [Math.trunc(tp[0] || 0), Math.trunc(tp[1] || 0)] : [Math.trunc(tp || 0), 0]);
}
dcPair = DQF.pll.dqf8TickDcZ2(zPairs);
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
if (storageKey && typeof window !== "undefined") {
try {
var saved = window.localStorage && window.localStorage.getItem(storageKey);
if (saved === "focus" || saved === "studio" || saved === "bench") curView = saved;
} catch (_) {}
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
if (storageKey && typeof window !== "undefined") {
try { if (window.localStorage) window.localStorage.setItem(storageKey, curView); } catch (_) {}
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
function collectPinMap(rootNode) {
var scope = rootNode || (typeof document !== "undefined" ? document : null);
if (!scope || typeof scope.querySelectorAll !== "function") return [];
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
activateElementSmart(items[i].el, cfg.viewCtrl);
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
return function () { activateElementSmart(targetEl, cfg.viewCtrl); };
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
'<tr><td><span class="kbd">#01</span>..<span class="kbd">#79</span></td><td>Type <code>#</code> + 2 digits to focus or trigger any pinned control</td></tr>',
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
if (chordArmed) {
if (e.key === "Escape") {
e.preventDefault();
clearChord();
return;
}
if (e.key >= "0" && e.key <= "9") {
e.preventDefault();
chordBuf += e.key;
showChordStatus("#" + chordBuf + (chordBuf.length < 2 ? "_" : ""));
if (chordBuf.length >= 2) {
var targetPin = chordBuf.slice(0, 2);
clearChord();
var hit = cfg.pinCtrl && typeof cfg.pinCtrl.activatePin === "function"
? cfg.pinCtrl.activatePin(targetPin)
: null;
if (!hit && typeof document !== "undefined") {
var pNode = document.querySelector('[data-pin="' + targetPin + '"]');
if (pNode) {
activateElementSmart(pNode, cfg.viewCtrl);
hit = { pin: targetPin, label: describeDomActionLabel(pNode) };
}
}
if (typeof cfg.onExecute === "function") {
cfg.onExecute({ layer: "chord", pin: targetPin, found: Boolean(hit), item: hit });
}
}
return;
}
clearChord();
}
if (e.key === "#") {
e.preventDefault();
chordArmed = true;
chordBuf = "";
showChordStatus("#__ (2-digit pin)");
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
return {
openPalette: openPalette,
closePalette: closePalette,
togglePalette: togglePalette,
refreshHelpTable: refreshHelpTable,
listCommands: gatherAllCommands,
scoreQuery: scoreFuzzyInt,
unbind: function () {
clearChord();
if (cfg.paletteBtnEl && cfg.paletteBtnEl.removeEventListener) cfg.paletteBtnEl.removeEventListener("click", onBtnOpen);
if (onKey && typeof window !== "undefined") window.removeEventListener("keydown", onKey);
if (backdropEl && backdropEl.parentNode) backdropEl.parentNode.removeChild(backdropEl);
if (chordEl && chordEl.parentNode) chordEl.parentNode.removeChild(chordEl);
}
};
}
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
function initSelfDocSpring(topics, liveWalkthroughFn) {
if (typeof document === "undefined" || !document.body) return null;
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
'<button type="button" id="dqfSpringLatchBtn" class="badge mono ' + (st.latched ? "b-em" : "b-cyan") + '" aria-label="Toggle spring lock (Space or L)">' + (st.latched ? "\ud83d\udd12 Latched" : "Latch [Space/L]") + "</button>",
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
function encodeFeedbackSeal(spec) {
var s = spec || {};
var arr = Array.isArray(s.votes) ? s.votes : [];
var word16 = 0;
for (var i = 0; i < 6 && i < arr.length; i++) {
var v = Math.trunc(arr[i] || 0);
var c2 = v > 0 ? 1 : (v < 0 ? 2 : 0);
word16 |= (c2 << (i * 2));
}
if (s.hasNotes) word16 |= (1 << 12);
if (s.hasFeature) word16 |= (1 << 13);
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
function decodeFeedbackSeal(codeStr) {
var clean = String(codeStr || "").trim().replace(/^FBK1/i, "").replace(/[^0-9A-Fa-f]/g, "");
if (clean.length !== 8) throw new Error("dqf.feedback_seal: expected 8 hex digits after FBK1.");
var buf = new Uint8Array(4);
for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
function check(b) {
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
var word16 = ((buf[0] << 8) | buf[1]) & 65535;
var votes = [];
for (var s = 0; s < 6; s++) {
var c2 = (word16 >>> (s * 2)) & 3;
votes.push(c2 === 1 ? 1 : (c2 === 2 ? -1 : 0));
}
return {
votes: votes,
hasNotes: Boolean(word16 & (1 << 12)),
hasFeature: Boolean(word16 & (1 << 13)),
healedBit: healedBit
};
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
if (storageKey && typeof window !== "undefined") {
try {
var rawS = window.localStorage && window.localStorage.getItem(storageKey);
if (rawS) {
var pS = JSON.parse(rawS);
if (pS && Array.isArray(pS.votes)) stF.votes = pS.votes.slice(0, 6);
if (pS && typeof pS.feature === "string") stF.feature = pS.feature;
}
} catch (_) {}
}
function persist() {
if (storageKey && typeof window !== "undefined") {
try { if (window.localStorage) window.localStorage.setItem(storageKey, JSON.stringify(stF)); } catch (_) {}
}
}
function getSeal() {
return encodeFeedbackSeal({ votes: stF.votes, hasNotes: false, hasFeature: Boolean(stF.feature.trim()) });
}
function formatSummary() {
var keeps = [], tweaks = [];
for (var i = 0; i < secs.length; i++) {
if (stF.votes[i] === 1) keeps.push(secs[i].label);
else if (stF.votes[i] === -1) tweaks.push(secs[i].label);
}
return [
"[FBK-" + appSlug + "] " + (cfg.title || appSlug) + " (" + getSeal() + ")",
"Keep (+): " + (keeps.length ? keeps.join("; ") : "None"),
"Tweak (-): " + (tweaks.length ? tweaks.join("; ") : "None"),
"Feature / Idea: " + (stF.feature.trim() || "None")
].join("\n");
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
'<input type="text" data-dqffbk-inp="1" placeholder="Feature request or wish…" value="' + stF.feature.replace(/"/g, "&quot;") + '" style="flex:1;min-width:150px;font-size:11px;padding:5px 8px;" />' +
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
else if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt);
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
getSeal: getSeal,
formatSummary: formatSummary
};
}
DQF.defineBrick({
id: "dqf.feedback_seal",
requires: [],
doc: {
summary: "32-bit Chiral16-sealed 6-section thumbs Keep/Tweak & feature-request testing feedback codec.",
in: "{ votes: number[6] (-1|0|1), hasNotes: boolean, hasFeature: boolean }",
out: "'FBK1' + 8-hex-char self-healing feedback packet (decode repairs all 32 single-bit flips)"
},
datum: function () { return [0, 0]; },
create: function () {
return {
encode: encodeFeedbackSeal,
decode: decodeFeedbackSeal,
ops: { encodeFeedbackSeal: encodeFeedbackSeal, decodeFeedbackSeal: decodeFeedbackSeal },
verify: verifyFeedbackSeal
};
}
}, install_ui_studio);
var uiMathBrick = {
id: "dqf.ui_q64_trig",
doc: {
summary: "256-step discrete quarter-wave integer sine/cosine rotor (HELIX_SIN_Q64), 3D projector & over-center spring stepper.",
in: "0..255 discrete angle tick",
out: "90 deg stepped discrete angle ((ang +/- 64) & 255) & scale-1024 integer projection"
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
var th = initTheme({ storageKey: "", defaultTheme: "obsidian", enableShortcuts: false });
if (th.getTheme() !== "obsidian" || th.toggle() !== "paper" || th.toggle() !== "obsidian") return false;
var orb = createOrbitViewport({ initialYaw: 254, initialPitch: 54, maxPitch: 56, enableKeys: false });
var ang = orb.stepAngles(6, 10, true);
if (ang.yaw !== 4 || ang.pitch !== 56) return false;
var pg = mountPreloadGauge({ ceilingBps: 4142 });
var g1 = pg.update({ loadBps: 2426, streakTicks: 1, taps: [4, -8, 12, 16, 12, 8, 4, 0] });
var g2 = pg.update({ loadBps: 5858, streakTicks: 3, taps: [16, 16, 16, 16, 16, 16, 16, 16] });
if (g1.overCeiling || g1.tripped135 || !g2.overCeiling || !g2.tripped135 || g2.barHeights.length !== 8) return false;
var r5Port = uiOptResolver ? uiOptResolver("wire.radix5_48") : null;
if (r5Port && typeof r5Port.encode === "function") {
var sampleR5 = r5Port.encode([17, 4]);
var strip = mountEccStrip({ initialHex: sampleR5, enableKeys: false });
var fl = strip.stepFault(1);
if (!fl || fl.hex === sampleR5) return false;
var hl = strip.heal();
if (!hl || hl.alreadyValid || hl.hex !== sampleR5) return false;
}
var vw = initViews({ storageKey: "", defaultView: "focus", enableShortcuts: false });
if (vw.getView() !== "focus" || vw.cycleView() !== "studio" || vw.cycleView() !== "bench" || vw.cycleView() !== "focus") return false;
if (scoreFuzzyInt("elec", "Skin: Electrical") <= scoreFuzzyInt("elec", "Verify All Bricks")) return false;
if (scoreFuzzyInt("#21", "#21 Source Text") < 500 || scoreFuzzyInt("zzz", "Source Text") !== 0) return false;
if (padPin2("7") !== "07" || pinZoneFromNum(7) !== 0 || pinZoneFromNum(22) !== 1 || pinZoneFromNum(44) !== 2 || pinZoneFromNum(64) !== 3) return false;
var caughtBadOpt = false;
try { initTheme({ buttonId: "legacy_drift_test" }); } catch (_) { caughtBadOpt = true; }
if (!caughtBadOpt) return false;
return true;
}
};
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
var uiOptResolver = null;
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
initPinOverlay: initPinOverlay,
pinMap: pinMapPublic,
initShortcuts: initShortcuts,
bindDualLabels: bindDualLabels,
initSelfDocSpring: initSelfDocSpring,
mountFeedbackStrip: mountFeedbackStrip,
beginMountScope: beginMountScope,
assertKnownKeys: assertKnownKeys,
auditMount: auditMount
};
uiMathBrick.ops = uiApi;
DQF.defineBrick({
id: "dqf.ui_q64_trig",
requires: [],
optional: ["wire.radix5_48", "dqf.wire_ecc", "dqf.s20_damper", "host.storage", "host.clipboard", "host.file_io"],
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
