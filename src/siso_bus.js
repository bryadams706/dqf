/* ============================================================================
 * @dqf/siso-bus (src/siso_bus.js)
 * Fractal Conjugate SISO (Single-Input Single-Output) Cartridge Registry,
 * Bijective Pipeline Composer (DQF.pipe), Seam Tracer & Zero-Closure Worker Bus.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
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

    // Validates that a cartridge satisfies either the Bijective Codec SISO contract
    // ({ id, encode, decode, verify }) or Stateful Reversible Tick contract ({ id, stepFwd, stepRev, verify })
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
      return brick;
    }

    function registerBrick(brick, optInstallerFn) {
      assertSisoBrick(brick);
      if (!bricks[brick.id]) brickOrder.push(brick.id);
      bricks[brick.id] = brick;
      if (typeof optInstallerFn === "function" && installers.indexOf(optInstallerFn) < 0) {
        installers.push(optInstallerFn);
      }
      return brick;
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

      // Seam-by-seam forward & reverse inspection to isolate any broken gear immediately (Rule 8)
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

      return assertSisoBrick({
        id: pipeId,
        stages: stages.slice(),
        encode: encode,
        decode: decode,
        trace: trace,
        verify: verify
      });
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
        var unpacker = (DQF.bundle && typeof DQF.bundle.unpack === "function")
          ? DQF.bundle.unpack
          : (DQF.wire && DQF.wire.bundle && typeof DQF.wire.bundle.unpack === "function" ? DQF.wire.bundle.unpack : null);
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

    // _ / # / @ Datum-Grounded Application Shell Registry (Zero ad-hoc window.* globals)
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
        state: spec.datum(),
        actions: spec.actions || Object.create(null),
        datum: spec.datum,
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
      DQF.activeApp = app;

      if (DQF.ui && typeof DQF.ui.registerHeadlessVerify === "function") {
        DQF.ui.registerHeadlessVerify(app.verify);
      }
      if (spec.autoInit !== false && typeof spec.init === "function") {
        spec.init(app);
      }
      return app;
    }

    DQF.bricks = bricks;
    DQF.brickOrder = brickOrder;
    DQF.data = dataPacks;
    DQF.dataOrder = dataOrder;
    DQF.apps = apps;
    DQF.appOrder = appOrder;
    DQF.activeApp = null;
    DQF.installers = installers;
    DQF.deepEq = deepEq;
    DQF.assertSisoBrick = assertSisoBrick;
    DQF.registerBrick = registerBrick;
    DQF.registerData = registerData;
    DQF.getData = getData;
    DQF.registerApp = registerApp;
    DQF.use = useInstaller;
    DQF.pipe = pipe;
    DQF.verifyAll = verifyAll;
    DQF.buildWorkerSource = buildWorkerSource;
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
