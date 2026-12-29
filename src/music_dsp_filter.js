/* @dqf-generated-from src/dqf/music_dsp_filter.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_dsp_filter.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_dsp_filter.cart.dqf
 * Bricks (1): dqf.dsp_filter
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_dsp_filter(DQF) {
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
        id: "dqf.dsp_filter",
        kind: "stepper",
        requires: [],
        legacyAlias: "dspFilter",
        pins: { in: "filter_cmd", out: "filter_frame" },
        doc: {
          summary: "Zero-float integer 2-pole State-Variable Filter (clamped fQ10 in [8..420]), Q18 DC blocker, Q14 exponential envelope stepper & soft-knee int24 master bus limiter.",
          in: "{ sig, fQ10, qQ10, envMul14, state } or stereo Int32Array mix buffers [mixL, mixR, gainBps]",
          out: "{ state, receipt, low, band, high, ac, env14 } reversible DSP frame or soft-knee limited int24 master peak",
          rosettaRef: ["KERNEL", "L01", "S20"],
          guards: ["Clamp Chamberlin SVF fQ10 in [8..420] and qQ10 in [256..900] for unconditional 48 kHz stability.", "Keep stepDcBlockQ18 #@(0,0)-grounded (0 -> [0, 0]) and stage Q10 shifts pairwise (CLASS-01)."]
        },
        datum: function () { return {"bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384}; },
        create: function (ports) {
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var INT24_MAX = 8388607;
          var DSP_PKT_ALLOWED = {"sig": 1, "fQ10": 1, "qQ10": 1, "envMul14": 1, "state": 1, "bp": 1, "lp": 1, "dcAcc": 1, "env14": 1};
          var DSP_STATE_ALLOWED = {"bp": 1, "lp": 1, "dcAcc": 1, "env14": 1};
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L57 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampIntV3(cleanZero(Math.trunc((fQ10In || 128))), 8, 420);
            var qQ10 = clampIntV3(cleanZero(Math.trunc((qQ10In || 380))), 256, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var hp = ((sig - lp0) - floorDivPow2V3((qQ10 * bp0), 1024));
            var bp1 = clampIntV3((bp0 + floorDivPow2V3((fQ10 * hp), 1024)), (-4096), 4096);
            var lp1 = clampIntV3((lp0 + floorDivPow2V3((fQ10 * bp1), 1024)), (-4096), 4096);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function stepDcBlockQ18(sigIn, accIn) {
            /* @dqf:L74 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var acc = cleanZero(Math.trunc((accIn || 0)));
            var qDc = cleanZero(Math.trunc((acc) / 256));
            var nextAcc = (acc + (sig - qDc));
            return [cleanZero((sig - qDc)), cleanZero(nextAcc)];
          }
          function stepEnvQ14(env14In, mul14In) {
            /* @dqf:L84 [= MESH] */
            return cleanZero(floorDivPow2V3((cleanZero(Math.trunc(env14In)) * cleanZero(Math.trunc(mul14In))), 16384));
          }
          function finalizeMasterBusInt24(mixL, mixR, gainBps) {
            /* @dqf:L90 [= MESH] */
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
            /* @dqf:L130 [= MESH] */
            if ((((!pkt) || ((typeof (pkt)) !== "object")) || Array.isArray(pkt))) {
              throw new TypeError("dqf.dsp_filter.stepFwd: expected packet object");
            }
            var ks = Object.keys(pkt);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(DSP_PKT_ALLOWED, ks[ki]))) {
                throw new TypeError((("dqf.dsp_filter.stepFwd: unknown key '" + ks[ki]) + "'"));
              }
            }
            var isBareState = ((!Object.prototype.hasOwnProperty.call(pkt, "state")) && (((Object.prototype.hasOwnProperty.call(pkt, "bp") || Object.prototype.hasOwnProperty.call(pkt, "lp")) || Object.prototype.hasOwnProperty.call(pkt, "dcAcc")) || Object.prototype.hasOwnProperty.call(pkt, "env14")));
            var prev = (isBareState ? pkt : ((pkt.state === undefined) ? { "bp": 0, "lp": 0, "dcAcc": 0, "env14": 16384 } : pkt.state));
            if ((((!prev) || ((typeof (prev)) !== "object")) || Array.isArray(prev))) {
              throw new TypeError("dqf.dsp_filter.stepFwd: state must be an object");
            }
            var sks = Object.keys(prev);
            for (var ski = 0; ski < sks.length; ski++) {
              if ((!Object.prototype.hasOwnProperty.call(DSP_STATE_ALLOWED, sks[ski]))) {
                throw new TypeError((("dqf.dsp_filter.stepFwd: unknown state key '" + sks[ski]) + "'"));
              }
            }
            var prevBp = ((prev.bp === undefined) ? 0 : assertSafeNonNegZeroInt(prev.bp, "dsp_filter.bp"));
            var prevLp = ((prev.lp === undefined) ? 0 : assertSafeNonNegZeroInt(prev.lp, "dsp_filter.lp"));
            var prevDc = ((prev.dcAcc === undefined) ? 0 : assertSafeNonNegZeroInt(prev.dcAcc, "dsp_filter.dcAcc"));
            var prevEnv = ((prev.env14 === undefined) ? 16384 : assertSafeNonNegZeroInt(prev.env14, "dsp_filter.env14"));
            if (((((((prevBp < (-4096)) || (prevBp > 4096)) || (prevLp < (-4096))) || (prevLp > 4096)) || (prevEnv < 0)) || (prevEnv > 16384))) {
              throw new RangeError("dqf.dsp_filter.stepFwd: state field out of bounds");
            }
            var sig = ((pkt.sig === undefined) ? 0 : assertSafeNonNegZeroInt(pkt.sig, "dsp_filter.sig"));
            var fQ10 = ((pkt.fQ10 === undefined) ? 180 : assertSafeNonNegZeroInt(pkt.fQ10, "dsp_filter.fQ10"));
            var qQ10 = ((pkt.qQ10 === undefined) ? 360 : assertSafeNonNegZeroInt(pkt.qQ10, "dsp_filter.qQ10"));
            var envMul14 = ((pkt.envMul14 === undefined) ? 16368 : assertSafeNonNegZeroInt(pkt.envMul14, "dsp_filter.envMul14"));
            if (((((((fQ10 < 8) || (fQ10 > 420)) || (qQ10 < 256)) || (qQ10 > 900)) || (envMul14 < 0)) || (envMul14 > 16384))) {
              throw new RangeError("dqf.dsp_filter.stepFwd: filter parameter out of domain bounds");
            }
            var svf = { "bp": cleanZero(prevBp), "lp": cleanZero(prevLp), "hp": 0 };
            stepSvfQ10(sig, svf, fQ10, qQ10);
            var dcRes = stepDcBlockQ18(svf.lp, prevDc);
            var nextEnv = stepEnvQ14(prevEnv, envMul14);
            var nextState = { "bp": svf.bp, "lp": svf.lp, "dcAcc": dcRes[1], "env14": nextEnv };
            var receipt = { "dBp": cleanZero((nextState.bp - prevBp)), "dLp": cleanZero((nextState.lp - prevLp)), "dDc": cleanZero((nextState.dcAcc - prevDc)), "dEnv": cleanZero((nextState.env14 - prevEnv)) };
            return { "state": nextState, "receipt": receipt, "low": svf.lp, "band": svf.bp, "high": svf.hp, "ac": dcRes[0], "env14": nextEnv };
          }
          function stepFilterRev(bundle) {
            /* @dqf:L189 [= MESH] */
            if ((((!bundle) || ((typeof (bundle)) !== "object")) || Array.isArray(bundle))) {
              throw new TypeError("dqf.dsp_filter.stepRev: expected bundle object");
            }
            var rc = bundle.receipt;
            var st = bundle.state;
            if ((((((!st) || (!rc)) || ((typeof (st)) !== "object")) || ((typeof (rc)) !== "object")) || (rc.dBp === undefined))) {
              throw new TypeError("dqf.dsp_filter.stepRev: expected { state, receipt } with delta fields");
            }
            var stBp = assertSafeNonNegZeroInt(st.bp, "dsp_filter.rev.bp");
            var stLp = assertSafeNonNegZeroInt(st.lp, "dsp_filter.rev.lp");
            var stDc = assertSafeNonNegZeroInt(st.dcAcc, "dsp_filter.rev.dcAcc");
            var stEnv = ((st.env14 === undefined) ? 16384 : assertSafeNonNegZeroInt(st.env14, "dsp_filter.rev.env14"));
            var dBp = assertSafeNonNegZeroInt(rc.dBp, "dsp_filter.rev.dBp");
            var dLp = assertSafeNonNegZeroInt(rc.dLp, "dsp_filter.rev.dLp");
            var dDc = assertSafeNonNegZeroInt(rc.dDc, "dsp_filter.rev.dDc");
            var dEnv = assertSafeNonNegZeroInt(rc.dEnv, "dsp_filter.rev.dEnv");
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
              stepSvfQ10((((i & 15) < 8) ? 900 : (-900)), st, 999, 100);
              if (!(((Math.abs(st.bp) <= 4096) && (Math.abs(st.lp) <= 4096)))) return false;
            }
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
      }, install_music_dsp_filter);
    })();

    return DQF;
  }

  install_music_dsp_filter._dqfInstallId = "install_music_dsp_filter";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_dsp_filter);
  }
  if (root && root.DQF) {
    root.DQF.install_music_dsp_filter = install_music_dsp_filter;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_dsp_filter: install_music_dsp_filter };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
