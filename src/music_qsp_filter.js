/* @dqf-generated-from src/dqf/music_qsp_filter.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_qsp_filter.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_qsp_filter.cart.dqf
 * Bricks (1): dqf.qsp_filter
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_qsp_filter(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0014656:301A:176:24094";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.qsp_filter",
        kind: "stepper",
        requires: [],
        legacyAlias: "qspFilter",
        pins: { in: "filter_cmd", out: "filter_frame" },
        doc: {
          summary: "Zero-float Quadrature Signal Processing (QSP) [S78]+[S20] symplectic-implicit split resonator (fQ10 in [8..420], 0-LSB DC unity & #@(0,0) return), Q18 DC blocker, Q14 envelope stepper & [L12_EXT_4BAND] soft-knee int24 master limiter.",
          in: "{ sig, fQ10, qQ10, envMul14, state } or stereo Int32Array mix buffers [mixL, mixR, gainBps]",
          out: "{ state, receipt, low, band, high, ac, env14 } reversible QSP frame or soft-knee limited int24 master peak",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S20", "S38", "S78"],
          guards: ["Derive quadrature band splitting from [S78] symplectic leapfrog + implicit [S20] velocity damper (den20 = 1048576 + f*q, 0 Euler blowup, 0-LSB #@(0,0) settling).", "Keep stepDcBlockQ18 #@(0,0)-grounded (0 -> [0, 0]) and stage integer products within 53-bit exact bounds (CLASS-01)."]
        },
        datum: function () { return {"bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384}; },
        create: function (ports) {
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          /* Rosetta clause bound: S78.ZeroFloor_L01Rotor24 */
          var INT24_MAX = 8388607;
          var QSP_PKT_ALLOWED = {"sig": 1, "fQ10": 1, "qQ10": 1, "envMul14": 1, "state": 1, "bp": 1, "lp": 1, "dcAcc": 1, "env14": 1};
          var QSP_STATE_ALLOWED = {"bp": 1, "lp": 1, "dcAcc": 1, "env14": 1};
          function stepQspSplitQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L59 [? DAMPER] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var g = clampIntV3(cleanZero(Math.trunc((fQ10In || 128))), 8, 420);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10In || 380))), 256, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var err = (sig - lp0);
            var den20 = (1048576 + (g * k));
            var bpRaw = truncDivV3(((bp0 * 1048576) + ((g * 1024) * err)), den20);
            if ((((bpRaw === bp0) && (bp0 !== 0)) && (err === 0))) {
              bpRaw = ((bp0 > 0) ? (bp0 - 1) : (bp0 + 1));
            }
            var dLp = cleanZero(Math.trunc(((g * bpRaw)) / 1024));
            if ((((dLp === 0) && (err !== 0)) && (bpRaw === 0))) {
              dLp = ((err > 0) ? 1 : (-1));
            }
            var bp1 = clampIntV3(bpRaw, (-4096), 4096);
            var lp1 = clampIntV3((lp0 + dLp), (-4096), 4096);
            var hp1 = ((sig - lp1) - cleanZero(Math.trunc(((k * bp1)) / 1024)));
            stObj.hp = cleanZero(hp1);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L86 [= MESH] */
            return stepQspSplitQ10(sigIn, stObj, fQ10In, qQ10In);
          }
          function stepDcBlockQ18(sigIn, accIn) {
            /* @dqf:L92 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var acc = cleanZero(Math.trunc((accIn || 0)));
            var qDc = cleanZero(Math.trunc((acc) / 256));
            var nextAcc = (acc + (sig - qDc));
            return [cleanZero((sig - qDc)), cleanZero(nextAcc)];
          }
          function stepEnvQ14(env14In, mul14In) {
            /* @dqf:L102 [= MESH] */
            return cleanZero(floorDivPow2V3((cleanZero(Math.trunc(env14In)) * cleanZero(Math.trunc(mul14In))), 16384));
          }
          function finalizeMasterBusInt24(mixL, mixR, gainBps) {
            /* @dqf:L108 [= MESH] */
            var len = mixL.length;
            var gBps = clampIntV3(cleanZero(Math.trunc((gainBps || 7800))), 500, 9900);
            var knee = 5200000;
            var peak = 0;
            for (var i = 0; i < len; i++) {
              var vL = mixL[i];
              var vR = mixR[i];
              var aL = Math.abs(vL);
              var aR = Math.abs(vR);
              if ((aL > knee)) {
                var exL = (aL - knee);
                var compL = (knee + truncDivV3((exL * 3100000), (3100000 + exL)));
                vL = ((vL < 0) ? (-compL) : compL);
                mixL[i] = vL;
                aL = compL;
              }
              if ((aR > knee)) {
                var exR = (aR - knee);
                var compR = (knee + truncDivV3((exR * 3100000), (3100000 + exR)));
                vR = ((vR < 0) ? (-compR) : compR);
                mixR[i] = vR;
                aR = compR;
              }
              if ((aL > peak)) {
                peak = aL;
              }
              if ((aR > peak)) {
                peak = aR;
              }
            }
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            if ((peak > 0)) {
              for (var n = 0; n < len; n++) {
                mixL[n] = clampIntV3(truncDivV3((mixL[n] * targetPeak), peak), (-INT24_MAX), INT24_MAX);
                mixR[n] = clampIntV3(truncDivV3((mixR[n] * targetPeak), peak), (-INT24_MAX), INT24_MAX);
              }
              peak = targetPeak;
            }
            return cleanZero(peak);
          }
          function stepFilterFwd(pkt) {
            /* @dqf:L148 [= MESH] */
            if ((((!pkt) || ((typeof (pkt)) !== "object")) || Array.isArray(pkt))) {
              throw new TypeError("dqf.qsp_filter.stepFwd: expected packet object");
            }
            var ks = Object.keys(pkt);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(QSP_PKT_ALLOWED, ks[ki]))) {
                throw new TypeError((("dqf.qsp_filter.stepFwd: unknown key '" + ks[ki]) + "'"));
              }
            }
            var isBareState = ((!Object.prototype.hasOwnProperty.call(pkt, "state")) && (((Object.prototype.hasOwnProperty.call(pkt, "bp") || Object.prototype.hasOwnProperty.call(pkt, "lp")) || Object.prototype.hasOwnProperty.call(pkt, "dcAcc")) || Object.prototype.hasOwnProperty.call(pkt, "env14")));
            var prev = (isBareState ? pkt : ((pkt.state === undefined) ? { "bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384 } : pkt.state));
            if ((((!prev) || ((typeof (prev)) !== "object")) || Array.isArray(prev))) {
              throw new TypeError("dqf.qsp_filter.stepFwd: state must be an object");
            }
            var sks = Object.keys(prev);
            for (var ski = 0; ski < sks.length; ski++) {
              if ((!Object.prototype.hasOwnProperty.call(QSP_STATE_ALLOWED, sks[ski]))) {
                throw new TypeError((("dqf.qsp_filter.stepFwd: unknown state key '" + sks[ski]) + "'"));
              }
            }
            var prevBp = ((prev.bp === undefined) ? 0 : assertSafeNonNegZeroInt(prev.bp, "qsp_filter.bp"));
            var prevLp = ((prev.lp === undefined) ? 0 : assertSafeNonNegZeroInt(prev.lp, "qsp_filter.lp"));
            var prevDc = ((prev.dcAcc === undefined) ? 0 : assertSafeNonNegZeroInt(prev.dcAcc, "qsp_filter.dcAcc"));
            var prevEnv = ((prev.env14 === undefined) ? 16384 : assertSafeNonNegZeroInt(prev.env14, "qsp_filter.env14"));
            if (((((((prevBp < (-4096)) || (prevBp > 4096)) || (prevLp < (-4096))) || (prevLp > 4096)) || (prevEnv < 0)) || (prevEnv > 16384))) {
              throw new RangeError("dqf.qsp_filter.stepFwd: state field out of bounds");
            }
            var sig = ((pkt.sig === undefined) ? 0 : assertSafeNonNegZeroInt(pkt.sig, "qsp_filter.sig"));
            var fQ10 = ((pkt.fQ10 === undefined) ? 180 : assertSafeNonNegZeroInt(pkt.fQ10, "qsp_filter.fQ10"));
            var qQ10 = ((pkt.qQ10 === undefined) ? 360 : assertSafeNonNegZeroInt(pkt.qQ10, "qsp_filter.qQ10"));
            var envMul14 = ((pkt.envMul14 === undefined) ? 16368 : assertSafeNonNegZeroInt(pkt.envMul14, "qsp_filter.envMul14"));
            if (((((((fQ10 < 8) || (fQ10 > 420)) || (qQ10 < 256)) || (qQ10 > 900)) || (envMul14 < 0)) || (envMul14 > 16384))) {
              throw new RangeError("dqf.qsp_filter.stepFwd: filter parameter out of domain bounds");
            }
            var qsp = { "bp": cleanZero(prevBp), "lp": cleanZero(prevLp), "hp": 0 };
            stepQspSplitQ10(sig, qsp, fQ10, qQ10);
            var dcRes = stepDcBlockQ18(qsp.lp, prevDc);
            var nextEnv = stepEnvQ14(prevEnv, envMul14);
            var nextState = { "bp": qsp.bp, "lp": qsp.lp, "dcAcc": dcRes[1], "env14": nextEnv };
            var receipt = { "dBp": cleanZero((nextState.bp - prevBp)), "dLp": cleanZero((nextState.lp - prevLp)), "dDc": cleanZero((nextState.dcAcc - prevDc)), "dEnv": cleanZero((nextState.env14 - prevEnv)) };
            return { "state": nextState, "receipt": receipt, "low": qsp.lp, "band": qsp.bp, "high": qsp.hp, "ac": dcRes[0], "env14": nextEnv };
          }
          function stepFilterRev(bundle) {
            /* @dqf:L207 [= MESH] */
            if ((((!bundle) || ((typeof (bundle)) !== "object")) || Array.isArray(bundle))) {
              throw new TypeError("dqf.qsp_filter.stepRev: expected bundle object");
            }
            var rc = bundle.receipt;
            var st = bundle.state;
            if ((((((!st) || (!rc)) || ((typeof (st)) !== "object")) || ((typeof (rc)) !== "object")) || (rc.dBp === undefined))) {
              throw new TypeError("dqf.qsp_filter.stepRev: expected { state, receipt } with delta fields");
            }
            var stBp = assertSafeNonNegZeroInt(st.bp, "qsp_filter.rev.bp");
            var stLp = assertSafeNonNegZeroInt(st.lp, "qsp_filter.rev.lp");
            var stDc = assertSafeNonNegZeroInt(st.dcAcc, "qsp_filter.rev.dcAcc");
            var stEnv = ((st.env14 === undefined) ? 16384 : assertSafeNonNegZeroInt(st.env14, "qsp_filter.rev.env14"));
            var dBp = assertSafeNonNegZeroInt(rc.dBp, "qsp_filter.rev.dBp");
            var dLp = assertSafeNonNegZeroInt(rc.dLp, "qsp_filter.rev.dLp");
            var dDc = assertSafeNonNegZeroInt(rc.dDc, "qsp_filter.rev.dDc");
            var dEnv = assertSafeNonNegZeroInt(rc.dEnv, "qsp_filter.rev.dEnv");
            return { "bp": cleanZero((stBp - dBp)), "lp": cleanZero((stLp - dLp)), "dcAcc": cleanZero((stDc - dDc)), "env14": cleanZero((stEnv - dEnv)) };
          }
          function verifyCompiledBrick() {
            var zOut = stepFilterFwd({ "sig": 0, "fQ10": 240, "qQ10": 320, "envMul14": 16384, "state": { "bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384 } });
            if (!(((((zOut.low === 0) && (zOut.band === 0)) && (zOut.high === 0)) && (zOut.ac === 0)))) return false;
            if (!((((((zOut.receipt.dBp === 0) && (zOut.receipt.dLp === 0)) && (zOut.receipt.dDc === 0)) && (zOut.receipt.dEnv === 0)) && (zOut.receipt.bp === undefined)))) return false;
            var cur = { "bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384 };
            var filterFrames = [];
            for (var fi = 0; fi < 8; fi++) {
              var fr = stepFilterFwd({ "sig": (((fi & 1) !== 0) ? (-680) : 512), "fQ10": 340, "qQ10": 320, "envMul14": 16320, "state": cur });
              filterFrames.push(fr);
              cur = fr.state;
            }
            for (var stepBack = 0; stepBack < filterFrames.length; stepBack++) {
              var ri = ((filterFrames.length - 1) - stepBack);
              cur = stepFilterRev({ "state": cur, "receipt": filterFrames[ri].receipt });
            }
            if (!(((((cur.bp === 0) && (cur.lp === 0)) && (cur.dcAcc === 0)) && (cur.env14 === 16384)))) return false;
            var st = { "bp": 0, "lp": 0, "hp": 0 };
            for (var i = 0; i < 2048; i++) {
              stepQspSplitQ10((((i & 15) < 8) ? 900 : (-900)), st, 999, 100);
              if (!(((Math.abs(st.bp) <= 4096) && (Math.abs(st.lp) <= 4096)))) return false;
            }
            var stDc = { "bp": 0, "lp": 0, "hp": 0 };
            for (var sdi = 0; sdi < 512; sdi++) {
              stepQspSplitQ10(1000, stDc, 180, 360);
            }
            if (!((((stDc.lp === 1000) && (stDc.bp === 0)) && (stDc.hp === 0)))) return false;
            for (var zti = 0; zti < 512; zti++) {
              stepQspSplitQ10(0, stDc, 180, 360);
            }
            if (!((((stDc.lp === 0) && (stDc.bp === 0)) && (stDc.hp === 0)))) return false;
            var dcAcc = 0;
            var acOut = 400;
            for (var d = 0; d < 2048; d++) {
              var pair = stepDcBlockQ18(400, dcAcc);
              acOut = pair[0];
              dcAcc = pair[1];
            }
            if (!((Math.abs(acOut) <= 4))) return false;
            var tL = new Int32Array(4);
            var tR = new Int32Array(4);
            tL[0] = 0;
            tL[1] = 2400000;
            tL[2] = (-9500000);
            tL[3] = 6100000;
            tR[0] = 0;
            tR[1] = (-2400000);
            tR[2] = 9100000;
            tR[3] = (-5800000);
            var pk = finalizeMasterBusInt24(tL, tR, 7800);
            if (!(((((tL[0] === 0) && (tR[0] === 0)) && (pk > 0)) && (pk <= INT24_MAX)))) return false;
            for (var k = 0; k < 4; k++) {
              if (!(((Math.abs(tL[k]) < INT24_MAX) && (Math.abs(tR[k]) < INT24_MAX)))) return false;
            }
            var badF = false;
            try {
              stepFilterFwd({ "sig": 100, "fQ10": 999, "qQ10": 360 });
            } catch (e1) {
              badF = (e1 instanceof RangeError);
            }
            if (!(badF)) return false;
            return true;
          }
          var _opsObj = {
            stepQspSplitQ10: stepQspSplitQ10,
            stepSvfQ10: stepSvfQ10,
            stepDcBlockQ18: stepDcBlockQ18,
            stepEnvQ14: stepEnvQ14,
            finalizeMasterBusInt24: finalizeMasterBusInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepFilterFwd,
            stepRev: stepFilterRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_qsp_filter);
    })();

    return DQF;
  }

  install_music_qsp_filter._dqfInstallId = "install_music_qsp_filter";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_qsp_filter);
  }
  if (root && root.DQF) {
    root.DQF.install_music_qsp_filter = install_music_qsp_filter;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_qsp_filter: install_music_qsp_filter };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
