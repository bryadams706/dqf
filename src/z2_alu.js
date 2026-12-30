/* @dqf-generated-from src/dqf/z2_alu.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/z2_alu.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/z2_alu.cart.dqf
 * Bricks (2): z2.p0_quadrature, z2.p6_pell_unit
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_z2_alu(DQF) {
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
        id: "z2.p0_quadrature",
        kind: "codec",
        requires: [],
        optional: ["zint.uleb128"],
        pins: { in: "z2_pair", out: "z2_pair" },
        doc: {
          summary: "Exact Z[sqrt(2)] quadratic-integer ALU, P0 wire-swap codec, cmpZ2 & L01 4-tap unity splitter.",
          in: "[2*k, b] even-a integer pair in Z[sqrt(2)]",
          out: "[b, k] P0 /(0,1) reduced pair (decode -> *(0,1) [2*b, a])",
          rosettaRef: ["KERNEL", "L01", "L02", "S27", "S52"],
          guards: ["Enforce all three 53-bit sub-ceilings: |a| <= 94,906,265 (a^2), |b| <= 67,108,863 (2*b^2 in norm53), and |b*d| <= 2^52-1 (2*b*d in mul, uniform <= 54,794,158) before auto-promoting via zint.uleb128 (CLASS-10).", "Sanitize -0 via cleanZero and use floorDiv253 (never 32-bit >> 1 on >31-bit coordinates).", "Preserve L01 4-tap unity conservation: [5858, 2426, 1005, 711] sums to 10,000 bps with 0 residue."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.z2_p0_chamber` (alias: `p0_bus`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_P0_BUS_R = 54794158;
          var CHAMBER_P0_BUS_MAX = 109588316;
          var CHAMBER_P0_BUS_FUSE = 4294967295;
          function orbFwd_p0_bus_0_p0(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            if (!((((Wa & 1) ^ (R & 1)) === 0))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var _o0 = Wb;
            var _o1 = (((Wa) + (R)) >>> 1);
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            return true;
          }
          function orbRev_p0_bus_0_p0(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wc = bus[outOff + 0];
            var Wd = bus[outOff + 1];
            if (Wc === 4294967295 || Wc > 109588316 || Wd === 4294967295 || Wd > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            if (!(((Wd >= 27397079) && (Wd <= 82191237)))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var _i0 = ((Wd * 2) - R);
            var _i1 = Wc;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            return true;
          }
          function latchTailFuseFwd_p0_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_p0_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_p0_bus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "z2.p0_quadrature.p0_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("z2.p0_quadrature.p0_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_p0_bus_0_p0(bus, 0, 2)) {
              latchTailFuseFwd_p0_bus(ch, 1);
              throw new RangeError("z2.p0_quadrature.p0_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p0 (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_p0_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "z2.p0_quadrature.p0_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("z2.p0_quadrature.p0_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_p0_bus_0_p0(bus, 2, 0)) {
              latchHeadFuseRev_p0_bus(ch, 0);
              throw new RangeError("z2.p0_quadrature.p0_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p0 (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_p0_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "z2.p0_quadrature.p0_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("z2.p0_quadrature.p0_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_p0_bus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_p0_bus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "z2.p0_quadrature.p0_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("z2.p0_quadrature.p0_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_p0_bus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_p0_bus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "z2.p0_quadrature.p0_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("z2.p0_quadrature.p0_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_p0_bus_0_p0(bus, 0, 2)) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage p0 (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_p0_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "z2.p0_quadrature.p0_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("z2.p0_quadrature.p0_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_p0_bus_0_p0(bus, 2, 0)) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("z2.p0_quadrature.p0_bus.stepBlockRev: [!] BREAKER fuse tripped at stage p0 (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_p0_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.z2_p0_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158))] },
            { stage: "p0", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] }
              ]
            };
          }
      
          function createChamber_p0_bus() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_p0_bus,
              stepBusRev: pubStepBusRev_p0_bus,
              stepSignedFwd: pubStepSignedFwd_p0_bus,
              stepSignedRev: pubStepSignedRev_p0_bus,
              stepBlockFwd: pubStepBlockFwd_p0_bus,
              stepBlockRev: pubStepBlockRev_p0_bus,
              inspectBus: pubInspectBus_p0_bus
            };
          }
          function pubStepBusFwd_p0_bus(uIn) { return stepBusFwd_p0_bus(chamber_p0_bus, uIn); }
          function pubStepBusRev_p0_bus(uOut) { return stepBusRev_p0_bus(chamber_p0_bus, uOut); }
          function pubStepSignedFwd_p0_bus(sIn) { return stepSignedFwd_p0_bus(chamber_p0_bus, sIn); }
          function pubStepSignedRev_p0_bus(sOut) { return stepSignedRev_p0_bus(chamber_p0_bus, sOut); }
          function pubStepBlockFwd_p0_bus(inB, outB, nf) { return stepBlockFwd_p0_bus(chamber_p0_bus, inB, outB, nf); }
          function pubStepBlockRev_p0_bus(outB, inB, nf) { return stepBlockRev_p0_bus(chamber_p0_bus, outB, inB, nf); }
          function pubInspectBus_p0_bus() { return inspectBus_p0_bus(chamber_p0_bus); }
          var chamber_p0_bus = createChamber_p0_bus();
          var _optRef_zintPort = null;
          function _getOpt_zintPort() {
            if (_optRef_zintPort !== null) return _optRef_zintPort;
            _optRef_zintPort = ports.optional("zint.uleb128");
            return _optRef_zintPort;
          }
          var zintPort = {
            get: _getOpt_zintPort,
            get ops() { var p = _getOpt_zintPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_zintPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_zintPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_zintPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_zintPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          /* Rosetta clause bound: S52.HyperbolicDeshear */
          var CEIL_SQ53 = 94906265;
          var CEIL_B_NORM53 = 67108863;
          var CEIL_MUL53 = 54794158;
          var CEIL_DESHEAR53 = 1801439850948198;
          var HALF_CH_P0 = 27397079;
          var HALF_SAFE_INT53 = 4503599627370495;
          var MAX_SAFE_INT = 9007199254740991;
          var CHUNK15 = 32768;
          var UNITY_4TAPS = [{"id": "tap0", "label": "Primary (2,-1)", "z2": [2, -1], "bps": 5858}, {"id": "tap1", "label": "Buffer (-4,3)", "z2": [-4, 3], "bps": 2426}, {"id": "tap2", "label": "Modulator (10,-7)", "z2": [10, -7], "bps": 1005}, {"id": "tap3", "label": "Kernel (-7,5)", "z2": [-7, 5], "bps": 711}];
          function isZIntObj(x) {
            /* @dqf:L53 [= MESH] */
            return Boolean(((x && ((typeof (x)) === "object")) && (x.d instanceof Uint32Array)));
          }
          function fitsSq53(a, b) {
            /* @dqf:L59 [= MESH] */
            return (((((((((typeof (a)) === "number") && ((typeof (b)) === "number")) && Number.isInteger(a)) && Number.isInteger(b)) && (a >= (-CEIL_SQ53))) && (a <= CEIL_SQ53)) && (b >= (-CEIL_SQ53))) && (b <= CEIL_SQ53));
          }
          function guardSq53(a, b) {
            /* @dqf:L70 [| interface] */
            if ((!fitsSq53(a, b))) {
              throw new RangeError((((("53-bit square ceiling 94,906,265 exceeded (" + a) + ", ") + b) + ") \u2014 attach zint_wasm brick."));
            }
          }
          function fitsNorm53(a, b) {
            /* @dqf:L78 [= MESH] */
            return (((((((((typeof (a)) === "number") && ((typeof (b)) === "number")) && Number.isInteger(a)) && Number.isInteger(b)) && (a >= (-CEIL_SQ53))) && (a <= CEIL_SQ53)) && (b >= (-CEIL_B_NORM53))) && (b <= CEIL_B_NORM53));
          }
          function guardNorm53(a, b) {
            /* @dqf:L89 [| interface] */
            if ((!fitsNorm53(a, b))) {
              throw new RangeError((((("53-bit norm ceiling exceeded (" + a) + ", ") + b) + "): require |a| <= 94,906,265 and |b| <= 67,108,863 so 2*b^2 <= 2^53 - 1 \u2014 attach zint_wasm brick."));
            }
          }
          function fitsMul53(a, b, c, d) {
            /* @dqf:L97 [= MESH] */
            if (((!fitsSq53(a, b)) || (!fitsSq53(c, d)))) {
              return false;
            }
            var bd = (b * d);
            if ((Math.abs(bd) > HALF_SAFE_INT53)) {
              return false;
            }
            var ac = (a * c);
            var twoBd = (2 * bd);
            if ((((ac > 0) && (twoBd > 0)) || ((ac < 0) && (twoBd < 0)))) {
              if ((Math.abs(ac) > (MAX_SAFE_INT - Math.abs(twoBd)))) {
                return false;
              }
            }
            var ad = (a * d);
            var bc = (b * c);
            if ((((ad > 0) && (bc > 0)) || ((ad < 0) && (bc < 0)))) {
              if ((Math.abs(ad) > (MAX_SAFE_INT - Math.abs(bc)))) {
                return false;
              }
            }
            return true;
          }
          function guardMul53(a, b, c, d) {
            /* @dqf:L124 [| interface] */
            if ((!fitsMul53(a, b, c, d))) {
              throw new RangeError((((((((("53-bit Z[sqrt(2)] product ceiling exceeded ((" + a) + ", ") + b) + ") * (") + c) + ", ") + d) + ")) \u2014 attach zint_wasm brick."));
            }
          }
          function mulA(a, b, c, d) {
            /* @dqf:L132 [+ TORQUE] */
            guardMul53(a, b, c, d);
            return cleanZero(((a * c) + ((2 * b) * d)));
          }
          function mulB(a, b, c, d) {
            /* @dqf:L139 [+ TORQUE] */
            guardMul53(a, b, c, d);
            return cleanZero(((a * d) + (b * c)));
          }
          function norm53(a, b) {
            /* @dqf:L146 [= MESH] */
            guardNorm53(a, b);
            return cleanZero(((a * a) - (2 * (b * b))));
          }
          function addInto(buf, off, a, b, c, d) {
            /* @dqf:L153 [+ TORQUE] */
            buf[off] = (((a + c)) | 0);
            buf[(off + 1)] = (((b + d)) | 0);
          }
          function subInto(buf, off, a, b, c, d) {
            /* @dqf:L160 [+ TORQUE] */
            buf[off] = (((a - c)) | 0);
            buf[(off + 1)] = (((b - d)) | 0);
          }
          function mulInto(buf, off, a, b, c, d) {
            /* @dqf:L167 [+ TORQUE] */
            buf[off] = (((Math.imul(a, c) + (((Math.imul(b, d)) | 0) << (1)))) | 0);
            buf[(off + 1)] = (((Math.imul(a, d) + Math.imul(b, c))) | 0);
          }
          function p0Into(buf, off, aEven, b) {
            /* @dqf:L174 [% LEVER] */
            buf[off] = ((b) | 0);
            buf[(off + 1)] = (((aEven) | 0) >> (1));
          }
          function p0InvInto(buf, off, a, b) {
            /* @dqf:L181 [% LEVER] */
            buf[off] = (((b) | 0) << (1));
            buf[(off + 1)] = ((a) | 0);
          }
          function add(p, q) {
            /* @dqf:L188 [+ TORQUE] */
            var a = p[0];
            var b = p[1];
            var c = q[0];
            var d = q[1];
            if (((((!isZIntObj(a)) && (!isZIntObj(b))) && (!isZIntObj(c))) && (!isZIntObj(d)))) {
              var sa = (a + c);
              var sb = (b + d);
              if (((Math.abs(sa) <= MAX_SAFE_INT) && (Math.abs(sb) <= MAX_SAFE_INT))) {
                return [cleanZero(sa), cleanZero(sb)];
              }
            }
            var Z = zintPort.ops;
            if (Z) {
              return [Z.from(a).add(Z.from(c)), Z.from(b).add(Z.from(d))];
            }
            throw new RangeError("53-bit addition overflow \u2014 attach zint_wasm brick.");
          }
          function sub(p, q) {
            /* @dqf:L209 [+ TORQUE] */
            var a = p[0];
            var b = p[1];
            var c = q[0];
            var d = q[1];
            if (((((!isZIntObj(a)) && (!isZIntObj(b))) && (!isZIntObj(c))) && (!isZIntObj(d)))) {
              var da = (a - c);
              var db = (b - d);
              if (((Math.abs(da) <= MAX_SAFE_INT) && (Math.abs(db) <= MAX_SAFE_INT))) {
                return [cleanZero(da), cleanZero(db)];
              }
            }
            var Z = zintPort.ops;
            if (Z) {
              return [Z.from(a).sub(Z.from(c)), Z.from(b).sub(Z.from(d))];
            }
            throw new RangeError("53-bit subtraction overflow \u2014 attach zint_wasm brick.");
          }
          function conj(p) {
            /* @dqf:L230 [= MESH] */
            var a = p[0];
            var b = p[1];
            if (isZIntObj(b)) {
              return [a, b.neg()];
            }
            return [a, ((b === 0) ? 0 : (-b))];
          }
          function mul(p, q) {
            /* @dqf:L241 [+ TORQUE] */
            var a = p[0];
            var b = p[1];
            var c = q[0];
            var d = q[1];
            if (fitsMul53(a, b, c, d)) {
              return [cleanZero(((a * c) + ((2 * b) * d))), cleanZero(((a * d) + (b * c)))];
            }
            var Z = zintPort.ops;
            if (Z) {
              return Z.mulZ2(p, q);
            }
            guardMul53(a, b, c, d);
            return [0, 0];
          }
          function norm(p) {
            /* @dqf:L259 [= MESH] */
            var a = p[0];
            var b = p[1];
            if (fitsNorm53(a, b)) {
              return cleanZero(((a * a) - (2 * (b * b))));
            }
            var Z = zintPort.ops;
            if (Z) {
              return Z.normZ2(p);
            }
            guardNorm53(a, b);
            return 0;
          }
          function p0Step(p) {
            /* @dqf:L275 [% LEVER] */
            var a = p[0];
            var b = p[1];
            if ((isZIntObj(a) || isZIntObj(b))) {
              var Z = zintPort.ops;
              var az = Z.from(a);
              var bz = Z.from(b);
              if (az.isOdd()) {
                throw new Error("p0Step requires even a.");
              }
              return [bz, az.shr(1)];
            }
            if (((a & 1) !== 0)) {
              throw new Error("p0Step requires even a.");
            }
            if ((((isSafeIntV3(a) && isSafeIntV3(b)) && (Math.abs(a) <= CEIL_MUL53)) && (Math.abs(b) <= CEIL_MUL53))) {
              return stepSignedFwd_p0_bus(chamber_p0_bus, [a, b]);
            }
            return [cleanZero(b), floorShr1(a)];
          }
          function p0InvStep(p) {
            /* @dqf:L298 [% LEVER] */
            var a = p[0];
            var b = p[1];
            if ((isZIntObj(a) || isZIntObj(b))) {
              var Z = zintPort.ops;
              return [Z.from(b).shl(1), Z.from(a)];
            }
            if ((((isSafeIntV3(a) && isSafeIntV3(b)) && (Math.abs(a) <= CEIL_MUL53)) && (Math.abs(b) <= HALF_CH_P0))) {
              return stepSignedRev_p0_bus(chamber_p0_bus, [a, b]);
            }
            var twoB = (2 * b);
            if ((Math.abs(twoB) > MAX_SAFE_INT)) {
              var Z2 = zintPort.ops;
              if (Z2) {
                return [Z2.from(b).shl(1), Z2.from(a)];
              }
              throw new RangeError("53-bit p0InvStep overflow \u2014 attach zint_wasm brick.");
            }
            return [cleanZero(twoB), cleanZero(a)];
          }
          function sqr53To15Limbs(magIn, shlOne, out) {
            /* @dqf:L321 [= MESH] */
            var m = magIn;
            var x0 = (m % CHUNK15);
            m = truncDivV3(m, CHUNK15);
            var x1 = (m % CHUNK15);
            m = truncDivV3(m, CHUNK15);
            var x2 = (m % CHUNK15);
            var x3 = truncDivV3(m, CHUNK15);
            var mulK = (shlOne ? 2 : 1);
            var c0 = ((mulK * x0) * x0);
            var c1 = (mulK * ((2 * x0) * x1));
            var c2 = (mulK * (((2 * x0) * x2) + (x1 * x1)));
            var c3 = (mulK * (((2 * x0) * x3) + ((2 * x1) * x2)));
            var c4 = (mulK * (((2 * x1) * x3) + (x2 * x2)));
            var c5 = (mulK * ((2 * x2) * x3));
            var c6 = (mulK * (x3 * x3));
            var raw = [c0, c1, c2, c3, c4, c5, c6, 0];
            var carry = 0;
            for (var i = 0; i < 8; i++) {
              var v = (raw[i] + carry);
              out[i] = (v % CHUNK15);
              carry = truncDivV3(v, CHUNK15);
            }
          }
          function cmpZ2(a, b, c, d) {
            /* @dqf:L348 [= MESH] */
            if ((((isZIntObj(a) || isZIntObj(b)) || isZIntObj(c)) || isZIntObj(d))) {
              var Z = zintPort.ops;
              var daZ = Z.from(a).sub(Z.from(c));
              var dbZ = Z.from(b).sub(Z.from(d));
              if ((daZ.isZero() && dbZ.isZero())) {
                return 0;
              }
              if (((!daZ.isNeg()) && (!dbZ.isNeg()))) {
                return 1;
              }
              if (((!daZ.isPos()) && (!dbZ.isPos()))) {
                return (-1);
              }
              var nZ = daZ.sqr().sub(dbZ.sqr().shl(1));
              if (nZ.isZero()) {
                return 0;
              }
              return (daZ.isPos() ? (nZ.isPos() ? 1 : (-1)) : (nZ.isNeg() ? 1 : (-1)));
            }
            var da = (a - c);
            var db = (b - d);
            if (((da === 0) && (db === 0))) {
              return 0;
            }
            if (((da >= 0) && (db >= 0))) {
              return 1;
            }
            if (((da <= 0) && (db <= 0))) {
              return (-1);
            }
            if (((Math.abs(da) <= CEIL_B_NORM53) && (Math.abs(db) <= CEIL_B_NORM53))) {
              var nFast = ((da * da) - ((2 * db) * db));
              if ((nFast === 0)) {
                return 0;
              }
              return ((da > 0) ? ((nFast > 0) ? 1 : (-1)) : ((nFast < 0) ? 1 : (-1)));
            }
            if (((Math.abs(da) <= MAX_SAFE_INT) && (Math.abs(db) <= MAX_SAFE_INT))) {
              var sqA = new Int32Array(8);
              var sqB = new Int32Array(8);
              sqr53To15Limbs(Math.abs(da), false, sqA);
              sqr53To15Limbs(Math.abs(db), true, sqB);
              var sgnNorm = 0;
              for (var k = 7; k >= 0; k--) {
                if ((sqA[k] !== sqB[k])) {
                  sgnNorm = ((sqA[k] > sqB[k]) ? 1 : (-1));
                  break;
                }
              }
              if ((sgnNorm === 0)) {
                return 0;
              }
              return ((da > 0) ? sgnNorm : (-sgnNorm));
            }
            var ZHi = zintPort.ops;
            if (ZHi) {
              return cmpZ2(ZHi.from(a), ZHi.from(b), ZHi.from(c), ZHi.from(d));
            }
            throw new RangeError("cmpZ2 difference exceeds 53-bit integer range \u2014 attach zint_wasm brick.");
          }
          function isqrt53(n) {
            /* @dqf:L412 [= MESH] */
            if ((n <= 0)) {
              return 0;
            }
            var rem = cleanZero(Math.trunc(n));
            var res = 0;
            var bit = 4503599627370496;
            var _wbCap_1 = 32, _wbCnt_1 = 0;
            while ((bit > rem)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("z2.p0_quadrature: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              bit = cleanZero(Math.trunc((bit) / 4));
            }
            var _wbCap_2 = 32, _wbCnt_2 = 0;
            while ((bit !== 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("z2.p0_quadrature: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              if ((rem >= (res + bit))) {
                rem -= (res + bit);
                res = (cleanZero(Math.trunc((res) / 2)) + bit);
              } else {
                res = cleanZero(Math.trunc((res) / 2));
              }
              bit = cleanZero(Math.trunc((bit) / 4));
            }
            return res;
          }
          function silverStepExact(span) {
            /* @dqf:L436 [= MESH] */
            var sp = Math.max(0, cleanZero(Math.trunc(span)));
            if ((sp === 0)) {
              return 0;
            }
            if ((sp > 33554431)) {
              throw new RangeError("silverStepExact span > 33,554,431 exceeds 53-bit 8*span^2 bound.");
            }
            var x = isqrt53(((8 * sp) * sp));
            return (floorShr1((x + 1)) - sp);
          }
          function ratioBps(num, den) {
            /* @dqf:L450 [= MESH] */
            var dRaw = cleanZero(Math.trunc(den));
            if ((dRaw === 0)) {
              return 0;
            }
            var nRaw = cleanZero(Math.trunc(num));
            if ((nRaw === 0)) {
              return 0;
            }
            var sgn = (((nRaw < 0) !== (dRaw < 0)) ? (-1) : 1);
            var aN = Math.abs(nRaw);
            var aD = Math.abs(dRaw);
            if (((aN <= 900719925474) && (aD <= MAX_SAFE_INT))) {
              var halfD = cleanZero(Math.trunc((aD) / 2));
              var prod = (aN * 10000);
              if ((prod <= (MAX_SAFE_INT - halfD))) {
                return cleanZero((sgn * truncDivV3((prod + halfD), aD)));
              }
            }
            var Z = zintPort.ops;
            if (Z) {
              var zQ = Z.from(aN).mulSmall(10000).add(Z.from(aD).shr(1)).div(Z.from(aD));
              return cleanZero((sgn * zQ.toNumber()));
            }
            throw new RangeError("ratioBps exceeded 53-bit integer product ceiling \u2014 attach zint_wasm brick.");
          }
          function splitUnity4Tap(totalUnits) {
            /* @dqf:L479 [= MESH] */
            var tot = cleanZero(Math.trunc(totalUnits));
            var t0 = cleanZero(Math.trunc(((tot * 5858)) / 10000));
            var t1 = cleanZero(Math.trunc(((tot * 2426)) / 10000));
            var t2 = cleanZero(Math.trunc(((tot * 1005)) / 10000));
            var t3 = (tot - ((t0 + t1) + t2));
            return [t0, t1, t2, t3];
          }
          function allocateUnity4Tap(totalUnits, optRoles) {
            /* @dqf:L490 [= MESH] */
            var tot = cleanZero(Math.trunc(totalUnits));
            var half = ((tot >= 0) ? 5000 : (-5000));
            var roles = (Array.isArray(optRoles) ? optRoles : null);
            var used = 0;
            var taps = [];
            for (var i = 0; i < 4; i++) {
              var meta = UNITY_4TAPS[i];
              var units = ((i < 3) ? cleanZero(Math.trunc((((tot * meta.bps) + half)) / 10000)) : (tot - used));
              if ((i < 3)) {
                used += units;
              }
              taps.push({ "id": meta.id, "label": meta.label, "role": ((roles && (roles[i] !== undefined)) ? String(roles[i]) : meta.label), "z2": [meta.z2[0], meta.z2[1]], "bps": meta.bps, "units": units });
            }
            return { "totalUnits": tot, "residue": (tot - (((taps[0].units + taps[1].units) + taps[2].units) + taps[3].units)), "taps": taps };
          }
          function coneReduceZ2(pairIn) {
            /* @dqf:L520 [% LEVER] */
            if (((!Array.isArray(pairIn)) || (pairIn.length < 2))) {
              throw new TypeError("z2.coneReduceZ2: expected [a, b] pair.");
            }
            var aRaw = pairIn[0];
            var bRaw = pairIn[1];
            if ((isZIntObj(aRaw) || isZIntObj(bRaw))) {
              var Z = zintPort.ops;
              if ((!Z)) {
                throw new RangeError("z2.coneReduceZ2: ZInt input requires zint.uleb128.");
              }
              var curAZ = Z.from(aRaw);
              var curBZ = Z.from(bRaw);
              var dirsZ = [];
              var _wbCap_3 = 4096, _wbCnt_3 = 0;
              while ((!curBZ.isZero())) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("z2.p0_quadrature: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                var absAZ = curAZ.abs();
                var absBZ = curBZ.abs();
                var diffZ = absAZ.sub(absBZ.shl(1)).abs();
                if ((cmpZ2(diffZ, Z.Z0, Z.Z0, absBZ) >= 0)) {
                  break;
                }
                var oppZ = ((curAZ.isNeg() !== curBZ.isNeg()) && (!curAZ.isZero()));
                if (oppZ) {
                  var naZ = curAZ.add(curBZ.shl(1));
                  var nbZ = curAZ.add(curBZ);
                  curAZ = naZ;
                  curBZ = nbZ;
                  dirsZ.push(1);
                } else {
                  var naZ2 = curBZ.shl(1).sub(curAZ);
                  var nbZ2 = curAZ.sub(curBZ);
                  curAZ = naZ2;
                  curBZ = nbZ2;
                  dirsZ.push((-1));
                }
              }
              var nSignZ = (((dirsZ.length & 1) === 1) ? (-1) : 1);
              var baseNormZ = Z.normZ2([curAZ, curBZ]);
              var origNormZ = ((nSignZ < 0) ? baseNormZ.neg() : baseNormZ);
              return { "pair": [curAZ, curBZ], "dirs": dirsZ, "steps": dirsZ.length, "normSign": nSignZ, "norm53": null, "norm": origNormZ };
            }
            if ((((((typeof (aRaw)) !== "number") || ((typeof (bRaw)) !== "number")) || (!isSafeIntV3(aRaw))) || (!isSafeIntV3(bRaw)))) {
              throw new RangeError("z2.coneReduceZ2: expected canonical 53-bit integers.");
            }
            if (((Math.abs(aRaw) > CEIL_DESHEAR53) || (Math.abs(bRaw) > CEIL_DESHEAR53))) {
              var ZHi = zintPort.ops;
              if (ZHi) {
                return coneReduceZ2([ZHi.from(aRaw), ZHi.from(bRaw)]);
              }
              throw new RangeError("53-bit coneReduceZ2 ceiling 1,801,439,850,948,198 exceeded \u2014 attach zint_wasm brick.");
            }
            var curA = cleanZero(aRaw);
            var curB = cleanZero(bRaw);
            var dirs = [];
            var _wbCap_4 = 256, _wbCnt_4 = 0;
            while ((curB !== 0)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("z2.p0_quadrature: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var absA = Math.abs(curA);
              var absB = Math.abs(curB);
              var diff = Math.abs((absA - (2 * absB)));
              if ((cmpZ2(diff, 0, 0, absB) >= 0)) {
                break;
              }
              if ((((curA >= 0) && (curB < 0)) || ((curA < 0) && (curB >= 0)))) {
                var na = cleanZero((curA + (2 * curB)));
                var nb = cleanZero((curA + curB));
                curA = na;
                curB = nb;
                dirs.push(1);
              } else {
                var na2 = cleanZero(((2 * curB) - curA));
                var nb2 = cleanZero((curA - curB));
                curA = na2;
                curB = nb2;
                dirs.push((-1));
              }
            }
            var nSign = (((dirs.length & 1) === 1) ? (-1) : 1);
            var n53 = null;
            var nOut = null;
            if (fitsNorm53(curA, curB)) {
              var rawN = cleanZero(((curA * curA) - (2 * (curB * curB))));
              n53 = cleanZero((nSign * rawN));
              nOut = n53;
            } else if (zintPort.ops) {
              var ZN = zintPort.ops;
              var zn0 = ZN.normZ2([curA, curB]);
              nOut = ((nSign < 0) ? zn0.neg() : zn0);
            }
            return { "pair": [curA, curB], "dirs": dirs, "steps": dirs.length, "normSign": nSign, "norm53": n53, "norm": nOut };
          }
          function coneRestoreZ2(reducedIn) {
            /* @dqf:L626 [% LEVER] */
            if (((((!reducedIn) || ((typeof (reducedIn)) !== "object")) || (!Array.isArray(reducedIn.pair))) || (!Array.isArray(reducedIn.dirs)))) {
              throw new TypeError("z2.coneRestoreZ2: expected { pair, dirs } bundle.");
            }
            var p0 = reducedIn.pair[0];
            var p1 = reducedIn.pair[1];
            var dirs = reducedIn.dirs;
            if ((isZIntObj(p0) || isZIntObj(p1))) {
              var Z = zintPort.ops;
              if ((!Z)) {
                throw new RangeError("z2.coneRestoreZ2: ZInt restore requires zint.uleb128.");
              }
              var az = Z.from(p0);
              var bz = Z.from(p1);
              for (var kZ = (dirs.length - 1); kZ >= 0; kZ--) {
                if ((dirs[kZ] === 1)) {
                  var paZ = bz.shl(1).sub(az);
                  var pbZ = az.sub(bz);
                  az = paZ;
                  bz = pbZ;
                } else {
                  var paZ2 = az.add(bz.shl(1));
                  var pbZ2 = az.add(bz);
                  az = paZ2;
                  bz = pbZ2;
                }
              }
              return [az, bz];
            }
            var a = cleanZero(cleanZero(Math.trunc(p0)));
            var b = cleanZero(cleanZero(Math.trunc(p1)));
            for (var k = (dirs.length - 1); k >= 0; k--) {
              if (((Math.abs(a) > CEIL_DESHEAR53) || (Math.abs(b) > CEIL_DESHEAR53))) {
                var ZUp = zintPort.ops;
                if (ZUp) {
                  return coneRestoreZ2({ "pair": [ZUp.from(a), ZUp.from(b)], "dirs": dirs.slice(0, (k + 1)) });
                }
                throw new RangeError("53-bit coneRestoreZ2 ceiling exceeded \u2014 attach zint_wasm brick.");
              }
              if ((dirs[k] === 1)) {
                var pa = cleanZero(((2 * b) - a));
                var pb = cleanZero((a - b));
                a = pa;
                b = pb;
              } else {
                var pa2 = cleanZero((a + (2 * b)));
                var pb2 = cleanZero((a + b));
                a = pa2;
                b = pb2;
              }
            }
            return [a, b];
          }
          function normCone53(aIn, bIn) {
            /* @dqf:L682 [= MESH] */
            if (fitsNorm53(aIn, bIn)) {
              return cleanZero(((aIn * aIn) - (2 * (bIn * bIn))));
            }
            var red = coneReduceZ2([aIn, bIn]);
            if ((red.norm53 !== null)) {
              return red.norm53;
            }
            if ((red.norm !== null)) {
              return red.norm;
            }
            throw new RangeError("53-bit extended cone norm ceiling exceeded \u2014 attach zint_wasm brick.");
          }
          function verifyCompiledBrick() {
            var dChamber_p0_bus = chamber_p0_bus.stepBusFwd([54794158, 54794158]);
            var bChamber_p0_bus = chamber_p0_bus.stepBusRev(dChamber_p0_bus);
            if (!DQF.deepEq(bChamber_p0_bus, [54794158, 54794158])) return false;
            var threwFuse_p0_bus = false;
            try { chamber_p0_bus.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_p0_bus = ef instanceof RangeError; }
            if (!threwFuse_p0_bus || chamber_p0_bus.inspectBus().tripped !== 1) return false;
            var r = p0InvStep(p0Step([38, (-25)]));
            if (!(((r[0] === 38) && (r[1] === (-25))))) return false;
            var snap = inspectBus_p0_bus(chamber_p0_bus);
            if (!(((snap.tripped === 0) && (snap.railR === 54794158)))) return false;
            var s = add(add([2, (-1)], [(-4), 3]), add([10, (-7)], [(-7), 5]));
            if (!(((s[0] === 1) && (s[1] === 0)))) return false;
            var bps = splitUnity4Tap(10000);
            if (!(((((bps[0] + bps[1]) + bps[2]) + bps[3]) === 10000))) return false;
            var alloc = allocateUnity4Tap(1000);
            if (!((((((alloc.residue === 0) && (alloc.taps[0].units === 586)) && (alloc.taps[1].units === 243)) && (alloc.taps[2].units === 101)) && (alloc.taps[3].units === 70)))) return false;
            if (!((cmpZ2(94906265, 0, 0, 67108864) === (-1)))) return false;
            if (!((cmpZ2(94906265, 0, 0, 67108863) === 1))) return false;
            if (!((fitsNorm53(94906265, 67108863) && (!fitsNorm53(1, 67108864))))) return false;
            if (!(fitsMul53(54794158, 54794158, 54794158, 54794158))) return false;
            if (!((!fitsMul53(80000000, 80000000, 80000000, (-60000000))))) return false;
            var threwNormB = false;
            try {
              norm53(1, 67108865);
            } catch (e) {
              threwNormB = (e instanceof RangeError);
            }
            if (!(threwNormB)) return false;
            if (!((silverStepExact(10000) === 4142))) return false;
            if (!(((ratioBps(1500000000, 3000000000) === 5000) && (ratioBps((-1), 3) === (-3333))))) return false;
            var g3 = coneReduceZ2([(-106893188), 75584900]);
            var r3 = coneRestoreZ2(g3);
            if (!(((((g3.steps === 10) && (g3.pair[0] === (-6844))) && (g3.pair[1] === 17636)) && (g3.norm53 === (-575216656))))) return false;
            if (!((((r3[0] === (-106893188)) && (r3[1] === 75584900)) && (normCone53((-106893188), 75584900) === (-575216656))))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_p0_bus,
            stepBusRev: pubStepBusRev_p0_bus,
            stepBlockFwd: pubStepBlockFwd_p0_bus,
            stepBlockRev: pubStepBlockRev_p0_bus,
            inspectBus: pubInspectBus_p0_bus,
            CEIL_SQ53: CEIL_SQ53,
            CEIL_B_NORM53: CEIL_B_NORM53,
            CEIL_MUL53: CEIL_MUL53,
            CEIL_DESHEAR53: CEIL_DESHEAR53,
            MAX_SAFE_INT: MAX_SAFE_INT,
            UNITY_4TAPS: UNITY_4TAPS,
            fitsSq53: fitsSq53,
            guardSq53: guardSq53,
            fitsNorm53: fitsNorm53,
            guardNorm53: guardNorm53,
            fitsMul53: fitsMul53,
            guardMul53: guardMul53,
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
            conj: conj,
            mul: mul,
            norm: norm,
            p0Step: p0Step,
            p0InvStep: p0InvStep,
            cmpZ2: cmpZ2,
            isqrt53: isqrt53,
            silverStepExact: silverStepExact,
            ratioBps: ratioBps,
            splitUnity4Tap: splitUnity4Tap,
            allocateUnity4Tap: allocateUnity4Tap,
            coneReduceZ2: coneReduceZ2,
            coneRestoreZ2: coneRestoreZ2,
            normCone53: normCone53
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: p0Step,
            decode: p0InvStep,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_z2_alu);
      if (_compiledOpsRef) _compiledOpsRef["p0Brick"] = _registeredBrick;
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("z2", _compiledOpsRef);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "z2.p6_pell_unit",
        kind: "codec",
        requires: ["z2.p0_quadrature"],
        pins: { in: "z2_pair", out: "z2_pair" },
        doc: {
          summary: "Bijective fundamental Pell / silver-unit Z[sqrt(2)] multiplier (*(-1,1) <-> *(1,1)).",
          in: "[a, b] integer pair in Z[sqrt(2)]",
          out: "[2*b - a, a - b] inverse unit product (decode -> [a + 2*b, a + b])",
          rosettaRef: ["KERNEL", "L02", "S27", "S52"],
          guards: ["Exact norm-inverting Pell unit N(-1,1) === -1: decode(encode([a,b])) === [a,b] with 0 drift."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var p0Port = ports["z2.p0_quadrature"];
          function encodePellUnit(p) {
            /* @dqf:L753 [+ TORQUE] */
            return p0Port.ops.mul(p, [(-1), 1]);
          }
          function decodePellUnit(p) {
            /* @dqf:L759 [+ TORQUE] */
            return p0Port.ops.mul(p, [1, 1]);
          }
          function verifyCompiledBrick() {
            var fwd = encodePellUnit([17, 12]);
            var rev = decodePellUnit(fwd);
            if (!(((((fwd[0] === 7) && (fwd[1] === 5)) && (rev[0] === 17)) && (rev[1] === 12)))) return false;
            return true;
          }
          var _opsObj = {

          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePellUnit,
            decode: decodePellUnit,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_z2_alu);
      if (!Object.prototype.hasOwnProperty.call(DQF, "z2") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("z2", {});
      if (DQF["z2"]) DQF["z2"]["pellBrick"] = _registeredBrick;
    })();

    return DQF;
  }

  install_z2_alu._dqfInstallId = "install_z2_alu";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_z2_alu);
  }
  if (root && root.DQF) {
    root.DQF.install_z2_alu = install_z2_alu;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_z2_alu: install_z2_alu };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
