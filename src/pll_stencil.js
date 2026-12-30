/* @dqf-generated-from src/dqf/pll_stencil.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/pll_stencil.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/pll_stencil.cart.dqf
 * Bricks (1): dqf.s20_damper
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_pll_stencil(DQF) {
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
        id: "dqf.s20_damper",
        kind: "stepper",
        requires: ["z2.p0_quadrature"],
        optional: ["zint.uleb128"],
        pins: { in: "s20_frame", out: "s20_frame" },
        doc: {
          summary: "Bennett-reversible S20 24-bit bounded 8-tap Z[sqrt(2)] FIR damper, 135 deg watchdog & 16-state stencil.",
          in: "{ dc: [a, b], ring: int[8], cursor: 0..7, nextBit: -1|0|1 }",
          out: "updated S20 sliding-window damper state (<= 8,388,607 int24 peak, 0-bit stepRev drift)",
          rosettaRef: ["KERNEL", "L10", "L12_EXT_4BAND", "S15", "S18", "S20", "S38", "S48", "S49", "S52", "S64"],
          guards: ["Preserve S38 Bennett identity ((-2,2)*(1,1) == (2,0)) for 0-bit stepRev rewind and expect scalar integer window in dqf8TickDcZ2."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.pll_s20_chamber` (alias: `s20_bus`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_S20_BUS_R = 54794158;
          var CHAMBER_S20_BUS_MAX = 109588316;
          var CHAMBER_S20_BUS_FUSE = 4294967295;
          function orbFwd_s20_bus_0_damper(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WdcA = bus[inOff + 0];
            var WdcB = bus[inOff + 1];
            var Wamp = bus[inOff + 2];
            if (WdcA === 4294967295 || WdcA > 109588316 || WdcB === 4294967295 || WdcB > 109588316 || Wamp === 4294967295 || Wamp > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var candNextA = ((((WdcB * 4) + (Wamp * 2)) + Wamp) - ((WdcA * 2) + (R * 4)));
            var candNextB = ((((WdcA * 2) + (R * 2)) + R) - ((WdcB * 2) + (Wamp * 2)));
            if (!((((candNextA >= 0) && (candNextA <= 109588316)) && ((candNextB >= 0) && (candNextB <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var _o0 = ((((WdcB * 4) + (Wamp * 2)) + Wamp) - ((WdcA * 2) + (R * 4)));
            var _o1 = ((((WdcA * 2) + (R * 2)) + R) - ((WdcB * 2) + (Wamp * 2)));
            var _o2 = Wamp;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            return true;
          }
          function orbRev_s20_bus_0_damper(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WnextA = bus[outOff + 0];
            var WnextB = bus[outOff + 1];
            var WampOut = bus[outOff + 2];
            if (WnextA === 4294967295 || WnextA > 109588316 || WnextB === 4294967295 || WnextB > 109588316 || WampOut === 4294967295 || WampOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var numA = (((WnextA + (WnextB * 2)) + WampOut) - (R * 2));
            var numB = (((WnextA + WnextB) + R) - WampOut);
            if (!(((((((((WnextA & 1) ^ (R & 1)) === ((WampOut & 1) ^ (R & 1))) && (((WnextB & 1) ^ (R & 1)) === 0)) && (numA >= 0)) && (numB >= 0)) && ((cleanZero((numA) >> 1) >= 0) && (cleanZero((numA) >> 1) <= 109588316))) && ((cleanZero((numB) >> 1) >= 0) && (cleanZero((numB) >> 1) <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var _i0 = cleanZero(((((WnextA + (WnextB * 2)) + WampOut) - (R * 2))) >> 1);
            var _i1 = cleanZero(((((WnextA + WnextB) + R) - WampOut)) >> 1);
            var _i2 = WampOut;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            return true;
          }
          function latchTailFuseFwd_s20_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_s20_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_s20_bus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.s20_damper.s20_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.s20_damper.s20_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s20_bus_0_damper(bus, 0, 3)) {
              latchTailFuseFwd_s20_bus(ch, 1);
              throw new RangeError("dqf.s20_damper.s20_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage damper (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_s20_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.s20_damper.s20_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.s20_damper.s20_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s20_bus_0_damper(bus, 3, 0)) {
              latchHeadFuseRev_s20_bus(ch, 0);
              throw new RangeError("dqf.s20_damper.s20_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage damper (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_s20_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.s20_damper.s20_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.s20_damper.s20_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_s20_bus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_s20_bus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.s20_damper.s20_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.s20_damper.s20_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_s20_bus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_s20_bus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.s20_damper.s20_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.s20_damper.s20_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.s20_damper.s20_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s20_bus_0_damper(bus, 0, 3)) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.s20_damper.s20_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage damper (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s20_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.s20_damper.s20_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.s20_damper.s20_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.s20_damper.s20_bus.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.s20_damper.s20_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s20_bus_0_damper(bus, 3, 0)) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.s20_damper.s20_bus.stepBlockRev: [!] BREAKER fuse tripped at stage damper (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s20_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.pll_s20_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158))] },
            { stage: "damper", raw: [bus[3], bus[4], bus[5]], delta: [(bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158))] }
              ]
            };
          }
      
          function createChamber_s20_bus() {
            var bus = new Uint32Array(6);
            for (var bi = 0; bi < 6; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_s20_bus,
              stepBusRev: pubStepBusRev_s20_bus,
              stepSignedFwd: pubStepSignedFwd_s20_bus,
              stepSignedRev: pubStepSignedRev_s20_bus,
              stepBlockFwd: pubStepBlockFwd_s20_bus,
              stepBlockRev: pubStepBlockRev_s20_bus,
              inspectBus: pubInspectBus_s20_bus
            };
          }
          function pubStepBusFwd_s20_bus(uIn) { return stepBusFwd_s20_bus(chamber_s20_bus, uIn); }
          function pubStepBusRev_s20_bus(uOut) { return stepBusRev_s20_bus(chamber_s20_bus, uOut); }
          function pubStepSignedFwd_s20_bus(sIn) { return stepSignedFwd_s20_bus(chamber_s20_bus, sIn); }
          function pubStepSignedRev_s20_bus(sOut) { return stepSignedRev_s20_bus(chamber_s20_bus, sOut); }
          function pubStepBlockFwd_s20_bus(inB, outB, nf) { return stepBlockFwd_s20_bus(chamber_s20_bus, inB, outB, nf); }
          function pubStepBlockRev_s20_bus(outB, inB, nf) { return stepBlockRev_s20_bus(chamber_s20_bus, outB, inB, nf); }
          function pubInspectBus_s20_bus() { return inspectBus_s20_bus(chamber_s20_bus); }
          var chamber_s20_bus = createChamber_s20_bus();
          var z2Port = ports["z2.p0_quadrature"];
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
          var ROSETTA_L12_BAND0_BPS = 2426;
          var ROSETTA_L12_BAND1_BPS = 3431;
          var ROSETTA_L12_BAND2_BPS = 4142;
          function classifyPreloadBand4(loadBps) {
            if (loadBps < 2426) return 0;
            if (loadBps < 3431) return 1;
            if (loadBps < 4142) return 2;
            return 3;
          }
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          /* Rosetta clause bound: S64.TwoImpulseDeconv */
          var CHAMBER_STEP_ENV = 9000000;
          var CHAMBER_REV_ENV = 18000000;
          var LINEAR_CEIL50 = 1125899906842623;
          var CENTI_CEIL53 = 900719925474099;
          var S64_MAX_LAG53 = 20;
          var S64_SWEEP_CEIL53 = 3002399751580330;
          var WC_COMP = {"11": 41, "12": 13, "13": 12, "14": 44, "21": 31, "22": 32, "23": 33, "24": 34, "31": 21, "32": 22, "33": 23, "34": 24, "41": 11, "42": 43, "43": 42, "44": 14};
          var GATE_SUBTYPE_NAMES = {"11": "1A:[\u25cb\u2588\u25cf\u2588\u25cb] Pinpoint", "12": "1B:[\u2588\u2588\u25cf\u2588\u25cb] Pinpoint", "13": "1C:[\u25cb\u2588\u25cf\u2588\u2588] Pinpoint", "14": "1D:[\u2588\u2588\u25cf\u2588\u2588] Pinpoint", "21": "2A:[\u2588\u2588\u25cf\u25cb\u2588] Entry", "22": "2B:[\u25cb\u2588\u25cf\u25cb\u2588] Entry", "23": "2C:[\u25cb\u2588\u25cf\u25cb\u25cb] Entry", "24": "2D:[\u2588\u2588\u25cf\u25cb\u25cb] Entry", "31": "3A:[\u2588\u25cb\u25cf\u2588\u2588] Exit", "32": "3B:[\u2588\u25cb\u25cf\u2588\u25cb] Exit", "33": "3C:[\u25cb\u25cb\u25cf\u2588\u25cb] Exit", "34": "3D:[\u25cb\u25cb\u25cf\u2588\u2588] Exit", "41": "4A:[\u2588\u25cb\u25cf\u25cb\u2588] Interior", "42": "4B:[\u25cb\u25cb\u25cf\u25cb\u2588] Interior", "43": "4C:[\u2588\u25cb\u25cf\u25cb\u25cb] Interior", "44": "4D:[\u25cb\u25cb\u25cf\u25cb\u25cb] Interior"};
          function isZIntObj(x) {
            /* @dqf:L57 [= MESH] */
            return Boolean(((x && ((typeof (x)) === "object")) && (x.d instanceof Uint32Array)));
          }
          function stepDcFwd(stateAndAmp) {
            /* @dqf:L63 [? DAMPER] */
            var dcPair = stateAndAmp.dc;
            var amp20 = cleanZero(Math.trunc(stateAndAmp.amp));
            var a = dcPair[0];
            var b = dcPair[1];
            if (((((!isZIntObj(a)) && (!isZIntObj(b))) && ((typeof (a)) === "number")) && ((typeof (b)) === "number"))) {
              if (((((isSafeIntV3(a) && isSafeIntV3(b)) && (Math.abs(a) <= CHAMBER_STEP_ENV)) && (Math.abs(b) <= CHAMBER_STEP_ENV)) && (Math.abs(amp20) <= CHAMBER_STEP_ENV))) {
                var chOut = stepSignedFwd_s20_bus(chamber_s20_bus, [a, b, amp20]);
                return { "dc": [chOut[0], chOut[1]], "amp": amp20 };
              }
              if (((Math.abs(a) <= LINEAR_CEIL50) && (Math.abs(b) <= LINEAR_CEIL50))) {
                var na53 = cleanZero((((4 * b) - (2 * a)) + (3 * amp20)));
                var nb53 = cleanZero((((2 * a) - (2 * b)) - (2 * amp20)));
                return { "dc": [na53, nb53], "amp": amp20 };
              }
            }
            var Z = zintPort.ops;
            if ((!Z)) {
              throw new RangeError("S20 damper register exceeded 50-bit linear ceiling \u2014 attach zint_wasm brick.");
            }
            var az = Z.from(a);
            var bz = Z.from(b);
            var ampZ = Z.fromNum(amp20);
            var na = bz.shl(2).sub(az.shl(1)).add(ampZ.mulSmall(3));
            var nb = az.shl(1).sub(bz.shl(1)).sub(ampZ.shl(1));
            return { "dc": [na, nb], "amp": amp20 };
          }
          function stepDcRev(stateAndAmp) {
            /* @dqf:L93 [? DAMPER] */
            var dcPair = stateAndAmp.dc;
            var amp20 = cleanZero(Math.trunc(stateAndAmp.amp));
            var na = dcPair[0];
            var nb = dcPair[1];
            if (((((!isZIntObj(na)) && (!isZIntObj(nb))) && ((typeof (na)) === "number")) && ((typeof (nb)) === "number"))) {
              if (((((((isSafeIntV3(na) && isSafeIntV3(nb)) && (Math.abs(na) <= CHAMBER_REV_ENV)) && (Math.abs(nb) <= CHAMBER_REV_ENV)) && (Math.abs(amp20) <= CHAMBER_REV_ENV)) && ((na & 1) === (amp20 & 1))) && ((nb & 1) === 0))) {
                var chPrev = stepSignedRev_s20_bus(chamber_s20_bus, [na, nb, amp20]);
                return { "dc": [chPrev[0], chPrev[1]], "amp": amp20 };
              }
              if (((Math.abs(na) <= LINEAR_CEIL50) && (Math.abs(nb) <= LINEAR_CEIL50))) {
                var prevA53 = floorShr1(((na + (2 * nb)) + amp20));
                var prevB53 = floorShr1(((na + nb) - amp20));
                return { "dc": [prevA53, prevB53], "amp": amp20 };
              }
            }
            var Z = zintPort.ops;
            if ((!Z)) {
              throw new RangeError("S20 damper reverse register exceeded 50-bit linear ceiling \u2014 attach zint_wasm brick.");
            }
            var naz = Z.from(na);
            var nbz = Z.from(nb);
            var ampZ = Z.fromNum(amp20);
            var prevA = naz.add(nbz.shl(1)).add(ampZ).shr(1);
            var prevB = naz.add(nbz).sub(ampZ).shr(1);
            return { "dc": [prevA, prevB], "amp": amp20 };
          }
          function dqf8TickDcZ2(ampsWindow) {
            /* @dqf:L123 [? DAMPER] */
            var start = Math.max(0, (ampsWindow.length - 8));
            var dc = [0, 0];
            for (var i = start; i < ampsWindow.length; i++) {
              var a = dc[0];
              var b = dc[1];
              var amp = cleanZero(Math.trunc(ampsWindow[i]));
              if ((((Math.abs(a) <= CHAMBER_STEP_ENV) && (Math.abs(b) <= CHAMBER_STEP_ENV)) && (Math.abs(amp) <= CHAMBER_STEP_ENV))) {
                var chStep = stepSignedFwd_s20_bus(chamber_s20_bus, [a, b, amp]);
                dc = [chStep[0], chStep[1]];
              } else {
                dc = [cleanZero((((4 * b) - (2 * a)) + (3 * amp))), cleanZero((((2 * a) - (2 * b)) - (2 * amp)))];
              }
            }
            return dc;
          }
          function dcZ2ToCenti(dcA, dcB) {
            /* @dqf:L142 [= MESH] */
            if (((dcA === 0) && (dcB === 0))) {
              return 0;
            }
            var z2Ops = z2Port.ops;
            var cmp = (z2Ops ? z2Ops.cmpZ2 : null);
            if ((!cmp)) {
              throw new Error("dcZ2ToCenti requires @dqf/z2-alu.");
            }
            var sA = 0;
            var sB = 0;
            if ((isZIntObj(dcA) || isZIntObj(dcB))) {
              var Z0 = zintPort.ops;
              sA = Z0.from(dcA).mulSmall(10);
              sB = Z0.from(dcB).mulSmall(10);
            } else if (((Math.abs(dcA) <= CENTI_CEIL53) && (Math.abs(dcB) <= CENTI_CEIL53))) {
              sA = (10 * dcA);
              sB = (10 * dcB);
            } else {
              var ZHi = zintPort.ops;
              if ((!ZHi)) {
                throw new RangeError("dcZ2ToCenti coordinate exceeded 53-bit *10 ceiling \u2014 attach zint_wasm brick.");
              }
              sA = ZHi.from(dcA).mulSmall(10);
              sB = ZHi.from(dcB).mulSmall(10);
            }
            var lo = (-100);
            var hi = 100;
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while ((lo < hi)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.s20_damper: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var mid = floorShr1(((lo + hi) + 1));
              if ((cmp(sA, sB, ((2 * mid) - 1), 0) >= 0)) {
                lo = mid;
              } else {
                hi = (mid - 1);
              }
            }
            return lo;
          }
          function satAtLeastPreload(used, cap) {
            /* @dqf:L183 [= MESH] */
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if ((c <= 0)) {
              return (u >= 0);
            }
            if ((u <= 0)) {
              return false;
            }
            var z2Ops = z2Port.ops;
            if ((((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) && (u <= 4503599627370495)) && (c <= 4503599627370495))) {
              return (z2Ops.cmpZ2(u, 0, (-c), c) >= 0);
            }
            var Z = zintPort.ops;
            if (Z) {
              var sZ = Z.fromNum(u).add(Z.fromNum(c));
              var cZ = Z.fromNum(c);
              return sZ.sqr().ge(cZ.sqr().shl(1));
            }
            if ((((u + c) > 94906265) || (c > 67108863))) {
              throw new RangeError("53-bit satAtLeastPreload ceiling exceeded \u2014 attach zint.uleb128 brick.");
            }
            var s = (u + c);
            return ((s * s) >= ((2 * c) * c));
          }
          function satAtLeastGearUp(used, cap) {
            /* @dqf:L211 [= MESH] */
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if (((c <= 0) || (u >= c))) {
              return true;
            }
            if ((u <= 0)) {
              return false;
            }
            var z2Ops = z2Port.ops;
            if ((((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) && (u <= 1125899906842623)) && (c <= 1125899906842623))) {
              return (z2Ops.cmpZ2(u, 0, (6 * c), ((-4) * c)) >= 0);
            }
            var Z = zintPort.ops;
            if (Z) {
              var dZ = Z.fromNum(c).mulSmall(6).sub(Z.fromNum(u));
              var cZ2 = Z.fromNum(c);
              return cZ2.sqr().shl(5).ge(dZ.sqr());
            }
            var d = ((6 * c) - u);
            if (((d > 94906265) || (c > 16777215))) {
              throw new RangeError("53-bit satAtLeastGearUp ceiling exceeded \u2014 attach zint.uleb128 brick.");
            }
            return (((32 * c) * c) >= (d * d));
          }
          function satAtLeastHalfNull(used, cap) {
            /* @dqf:L239 [= MESH] */
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if ((c <= 0)) {
              return (u >= 0);
            }
            if ((u <= 0)) {
              return false;
            }
            var z2Ops = z2Port.ops;
            if ((((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) && (u <= 4503599627370495)) && (c <= 9007199254740991))) {
              return (z2Ops.cmpZ2((2 * u), 0, 0, c) >= 0);
            }
            var Z = zintPort.ops;
            if (Z) {
              var uZ = Z.fromNum(u);
              var cZ = Z.fromNum(c);
              return uZ.sqr().shl(1).ge(cZ.sqr());
            }
            if (((u > 47453132) || (c > 94906265))) {
              throw new RangeError("53-bit satAtLeastHalfNull ceiling exceeded \u2014 attach zint.uleb128 brick.");
            }
            return (((2 * u) * u) >= (c * c));
          }
          function evaluateL12Preload(used, cap) {
            /* @dqf:L266 [= MESH] */
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if ((u <= 0)) {
              return { "band": 0, "sym": "\\-$->#0", "label": "#@(0,0) [0 bps] \u21d2 \\-$->#0 (Datum Equilibrium)" };
            }
            if ((((c > 0) && (u <= 2251799813685247)) && ((4 * u) < c))) {
              return { "band": 0, "sym": "\\-$->#0", "label": "< (1,0)/4 [2500 bps] \u21d2 \\-$->#0 (Nominal Zero-Diff Drain)" };
            }
            if (((c > 0) && (u > 2251799813685247))) {
              var Z = zintPort.ops;
              if ((Z && Z.fromNum(u).shl(2).lt(Z.fromNum(c)))) {
                return { "band": 0, "sym": "\\-$->#0", "label": "< (1,0)/4 [2500 bps] \u21d2 \\-$->#0 (Nominal Zero-Diff Drain)" };
              }
            }
            if ((!satAtLeastGearUp(u, c))) {
              return { "band": 1, "sym": "+*2(6,4)=>@(16,9).", "label": "< (6,-4) [3431 bps] \u21d2 +*2(6,4)=>@(16,9). (Octave Latch)" };
            }
            if ((!satAtLeastPreload(u, c))) {
              return { "band": 2, "sym": "@,(4,3)!>$.(0,0)", "label": "< (-1,1) [4142 bps] \u21d2 @,(4,3)!>$.(0,0) (Cushion Clamp)" };
            }
            return { "band": 3, "sym": "!>/(*1)=>!*4(12,8)->$0", "label": "\u2265 (-1,1) [4142 bps] \u21d2 !>/(*1)=>!*4(12,8)->$0 (Fresh Band / Breaker)" };
          }
          function phaseWatchdog135(consecHops, dcA, dcB, cap) {
            /* @dqf:L292 [| interface] */
            if ((consecHops >= 3)) {
              return { "tripped": true, "reason": "Tick-3 (135\u00b0) 3-hop clamp" };
            }
            var z2Ops = z2Port.ops;
            if ((z2Ops && (cap > 0))) {
              var sgn = z2Ops.cmpZ2(dcA, dcB, 0, 0);
              var absA = ((sgn >= 0) ? dcA : (isZIntObj(dcA) ? dcA.neg() : ((dcA === 0) ? 0 : (-dcA))));
              var absB = ((sgn >= 0) ? dcB : (isZIntObj(dcB) ? dcB.neg() : ((dcB === 0) ? 0 : (-dcB))));
              if ((z2Ops.cmpZ2(absA, absB, (-cap), cap) >= 0)) {
                return { "tripped": true, "reason": "Preload >= (-1,1) ceiling" };
              }
            }
            return { "tripped": false, "reason": "Nominal" };
          }
          function evaluateL12Band(aIn, bIn) {
            /* @dqf:L310 [= MESH] */
            var band = 3;
            var z2Ops = z2Port.ops;
            var Z = zintPort.ops;
            if (Z) {
              var aAbs = Z.from(aIn).abs();
              var bAbs = Z.from(bIn).abs();
              if ((aAbs.isZero() && bAbs.isZero())) {
                return { "band": 0, "sym": "\\-$->#0", "label": "#@(0,0) [0 bps] \u21d2 \\-$->#0 (Datum Equilibrium)" };
              }
              if ((!aAbs.isZero())) {
                var D = aAbs;
                var a2 = aAbs.sqr();
                var b2_32 = bAbs.sqr().shl(5);
                if ((b2_32.gt(D.mulSmall(3).sqr()) && b2_32.lt(D.mulSmall(5).sqr()))) {
                  band = 0;
                } else {
                  var fourA = D.shl(2);
                  var lowOk1 = (bAbs.ge(fourA) || a2.mulSmall(25).gt(fourA.sub(bAbs).sqr().shl(1)));
                  var highOk1 = bAbs.add(fourA).sqr().shl(1).lt(a2.mulSmall(49));
                  if ((lowOk1 && highOk1)) {
                    band = 1;
                  } else if ((bAbs.add(D).sqr().gt(a2.shl(1)) && bAbs.lt(D))) {
                    band = 2;
                  }
                }
              }
            } else {
              var a53 = Math.abs(cleanZero(Math.trunc(aIn)));
              var b53 = Math.abs(cleanZero(Math.trunc(bIn)));
              if (((a53 === 0) && (b53 === 0))) {
                return { "band": 0, "sym": "\\-$->#0", "label": "#@(0,0) [0 bps] \u21d2 \\-$->#0 (Datum Equilibrium)" };
              }
              if ((((a53 > 1286742750677284) || (b53 > 2251799813685247)) || ((b53 + (4 * a53)) > 9007199254740991))) {
                throw new RangeError("53-bit evaluateL12Band ceiling exceeded \u2014 attach zint.uleb128 brick.");
              }
              if ((((a53 > 0) && z2Ops) && ((typeof (z2Ops.cmpZ2)) === "function"))) {
                if (((z2Ops.cmpZ2(0, (4 * b53), (3 * a53), 0) > 0) && (z2Ops.cmpZ2(0, (4 * b53), (5 * a53), 0) < 0))) {
                  band = 0;
                } else {
                  var lowOk53 = ((b53 >= (4 * a53)) || (z2Ops.cmpZ2((5 * a53), 0, 0, ((4 * a53) - b53)) > 0));
                  if ((lowOk53 && (z2Ops.cmpZ2(0, (b53 + (4 * a53)), (7 * a53), 0) < 0))) {
                    band = 1;
                  } else if (((b53 < a53) && (z2Ops.cmpZ2((b53 + a53), 0, 0, a53) > 0))) {
                    band = 2;
                  }
                }
              } else if (((a53 > 0) && (a53 <= 13421772))) {
                var b2_32n = ((32 * b53) * b53);
                if (((b2_32n > ((9 * a53) * a53)) && (b2_32n < ((25 * a53) * a53)))) {
                  band = 0;
                } else if ((((b53 >= (4 * a53)) || (((25 * a53) * a53) > ((2 * ((4 * a53) - b53)) * ((4 * a53) - b53)))) && (((2 * (b53 + (4 * a53))) * (b53 + (4 * a53))) < ((49 * a53) * a53)))) {
                  band = 1;
                } else if (((((b53 + a53) * (b53 + a53)) > ((2 * a53) * a53)) && (b53 < a53))) {
                  band = 2;
                }
              }
            }
            if ((band === 0)) {
              return { "band": 0, "sym": "\\-$->#0", "label": "< (1,0)/4 [2500 bps] \u21d2 \\-$->#0 (Nominal Zero-Diff Drain)" };
            }
            if ((band === 1)) {
              return { "band": 1, "sym": "+*2(6,4)=>@(16,9).", "label": "< (6,-4) [3431 bps] \u21d2 +*2(6,4)=>@(16,9). (Octave Latch)" };
            }
            if ((band === 2)) {
              return { "band": 2, "sym": "@,(4,3)!>$.(0,0)", "label": "< (-1,1) [4142 bps] \u21d2 @,(4,3)!>$.(0,0) (Cushion Clamp)" };
            }
            return { "band": 3, "sym": "!>/(*1)=>!*4(12,8)->$0", "label": "\u2265 (-1,1) [4142 bps] \u21d2 !>/(*1)=>!*4(12,8)->$0 (Fresh Band / Breaker)" };
          }
          function classifyStencil16(l2, l1, r1, r2) {
            /* @dqf:L382 [= MESH] */
            var bL2 = (l2 ? 1 : 0);
            var bL1 = (l1 ? 1 : 0);
            var bR1 = (r1 ? 1 : 0);
            var bR2 = (r2 ? 1 : 0);
            var gate = 4;
            var sub = 44;
            if (((bL1 === 1) && (bR1 === 1))) {
              gate = 1;
              sub = (((bL2 === 0) && (bR2 === 0)) ? 11 : (((bL2 === 1) && (bR2 === 0)) ? 12 : (((bL2 === 0) && (bR2 === 1)) ? 13 : 14)));
            } else if (((bL1 === 1) && (bR1 === 0))) {
              gate = 2;
              sub = (((bL2 === 1) && (bR2 === 1)) ? 21 : (((bL2 === 0) && (bR2 === 1)) ? 22 : (((bL2 === 0) && (bR2 === 0)) ? 23 : 24)));
            } else if (((bL1 === 0) && (bR1 === 1))) {
              gate = 3;
              sub = (((bL2 === 1) && (bR2 === 1)) ? 31 : (((bL2 === 1) && (bR2 === 0)) ? 32 : (((bL2 === 0) && (bR2 === 0)) ? 33 : 34)));
            } else {
              gate = 4;
              sub = (((bL2 === 1) && (bR2 === 1)) ? 41 : (((bL2 === 0) && (bR2 === 1)) ? 42 : (((bL2 === 1) && (bR2 === 0)) ? 43 : 44)));
            }
            return { "gate": gate, "subtype": sub, "wcComp": WC_COMP[sub], "label": GATE_SUBTYPE_NAMES[sub] };
          }
          function cissLock(jumpDir, edgeSpin) {
            /* @dqf:L407 [= MESH] */
            return ((cleanZero(Math.trunc(jumpDir)) * cleanZero(Math.trunc(edgeSpin))) === 1);
          }
          function ctzSafe53(nIn) {
            /* @dqf:L413 [= MESH] */
            var x = Math.abs(cleanZero(Math.trunc(nIn)));
            if ((x === 0)) {
              return 64;
            }
            var c = 0;
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while (((x % 2) === 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.s20_damper: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              x = cleanZero(Math.trunc((x) / 2));
              c += 1;
            }
            return c;
          }
          function pow2Safe53(kIn) {
            /* @dqf:L428 [= MESH] */
            var r = 1;
            for (var i = 0; i < kIn; i++) {
              r = (r * 2);
            }
            return r;
          }
          function evalS20KernelTap(lagDIn) {
            /* @dqf:L438 [= MESH] */
            if (((((typeof (lagDIn)) !== "number") || (!isSafeIntV3(lagDIn))) || (lagDIn < 0))) {
              throw new RangeError("dqf.s20_damper.evalS20KernelTap: lagD must be a non-negative safe integer.");
            }
            if ((lagDIn <= S64_MAX_LAG53)) {
              var hPrev = 1;
              var pPrev = 0;
              var hCur = 1;
              var pCur = 1;
              for (var n = 2; n <= (lagDIn + 2); n++) {
                var hNext = (hCur + (2 * pCur));
                var pNext = (hCur + pCur);
                hPrev = hCur;
                pPrev = pCur;
                hCur = hNext;
                pCur = pNext;
              }
              var scale = (pow2Safe53(lagDIn) * (((lagDIn & 1) === 1) ? (-1) : 1));
              return [cleanZero((scale * hCur)), cleanZero(((-scale) * pCur))];
            }
            var Z = zintPort.ops;
            if ((!Z)) {
              throw new RangeError("dqf.s20_damper.evalS20KernelTap: lagD > 20 requires zint.uleb128.");
            }
            if ((lagDIn > 2048)) {
              throw new RangeError("dqf.s20_damper.evalS20KernelTap: lagD exceeds 2048.");
            }
            var hZ = Z.Z1;
            var pZ = Z.Z1;
            for (var nZ = 2; nZ <= (lagDIn + 2); nZ++) {
              var hNextZ = hZ.add(pZ.shl(1));
              var pNextZ = hZ.add(pZ);
              hZ = hNextZ;
              pZ = pNextZ;
            }
            var wA = hZ.shl(lagDIn);
            var wB = pZ.shl(lagDIn).neg();
            if (((lagDIn & 1) === 1)) {
              wA = wA.neg();
              wB = wB.neg();
            }
            return [wA, wB];
          }
          function deconvolve2ImpulseS20(deltaPair, optCfg) {
            /* @dqf:L484 [= MESH] */
            if (((!Array.isArray(deltaPair)) || (deltaPair.length < 2))) {
              throw new TypeError("dqf.s20_damper.deconvolve2ImpulseS20: expected [deltaA, deltaB] pair.");
            }
            var cfg = (optCfg || {});
            var maxAmp = ((cfg.maxAmp !== undefined) ? assertSafeNonNegZeroInt(cfg.maxAmp, "deconvolve2ImpulseS20.maxAmp") : 20);
            if (((maxAmp < 1) || (maxAmp > 20))) {
              throw new RangeError("dqf.s20_damper.deconvolve2ImpulseS20: maxAmp must be in [1..20].");
            }
            var daRaw = deltaPair[0];
            var dbRaw = deltaPair[1];
            var useZ = (isZIntObj(daRaw) || isZIntObj(dbRaw));
            if ((!useZ)) {
              if ((((((typeof (daRaw)) !== "number") || ((typeof (dbRaw)) !== "number")) || (!isSafeIntV3(daRaw))) || (!isSafeIntV3(dbRaw)))) {
                throw new RangeError("dqf.s20_damper.deconvolve2ImpulseS20: expected canonical 53-bit integers or ZInt.");
              }
            }
            var maxLag = ((cfg.maxLag !== undefined) ? assertSafeNonNegZeroInt(cfg.maxLag, "deconvolve2ImpulseS20.maxLag") : S64_MAX_LAG53);
            if (((maxLag < 1) || (maxLag > 256))) {
              throw new RangeError("dqf.s20_damper.deconvolve2ImpulseS20: maxLag must be in [1..256].");
            }
            if (((maxLag > S64_MAX_LAG53) || useZ)) {
              useZ = true;
            }
            if (((!useZ) && ((Math.abs(daRaw) > S64_SWEEP_CEIL53) || (Math.abs(dbRaw) > S64_SWEEP_CEIL53)))) {
              if (zintPort.ops) {
                useZ = true;
              }
            }
            if ((!useZ)) {
              if (((daRaw === 0) && (dbRaw === 0))) {
                return { "candidates": [], "unique": false, "v0": 0, "kTurn": 0 };
              }
              var v0 = Math.min(ctzSafe53(daRaw), ctzSafe53(dbRaw));
              var scaleV0 = pow2Safe53(v0);
              var x0 = cleanZero(truncDivV3(daRaw, scaleV0));
              var y0 = cleanZero(truncDivV3(dbRaw, scaleV0));
              if (((Math.abs(x0) > S64_SWEEP_CEIL53) || (Math.abs(y0) > S64_SWEEP_CEIL53))) {
                throw new RangeError("dqf.s20_damper.deconvolve2ImpulseS20: 53-bit P6_inv sweep wire exceeded \u2014 attach zint.uleb128.");
              }
              var hTbl = new Int32Array((maxLag + 5));
              var pTbl = new Int32Array((maxLag + 5));
              hTbl[0] = 1;
              pTbl[0] = 0;
              hTbl[1] = 1;
              pTbl[1] = 1;
              for (var hpI = 2; hpI < (maxLag + 5); hpI++) {
                hTbl[hpI] = (hTbl[(hpI - 1)] + (2 * pTbl[(hpI - 1)]));
                pTbl[hpI] = (hTbl[(hpI - 1)] + pTbl[(hpI - 1)]);
              }
              var xs = [x0];
              var ys = [y0];
              var xk = x0;
              var yk = y0;
              var kTurn = (-1);
              for (var k = 1; k <= (maxLag + 2); k++) {
                if (((Math.abs(xk) > S64_SWEEP_CEIL53) || (Math.abs(yk) > S64_SWEEP_CEIL53))) {
                  if (zintPort.ops) {
                    return deconvolve2ImpulseS20([zintPort.ops.from(daRaw), zintPort.ops.from(dbRaw)], cfg);
                  }
                  break;
                }
                var nx = cleanZero((xk + (2 * yk)));
                var ny = cleanZero((xk + yk));
                xs.push(nx);
                ys.push(ny);
                if (((kTurn < 0) && (((nx >= 0) && (ny >= 0)) || ((nx <= 0) && (ny <= 0))))) {
                  kTurn = k;
                }
                xk = nx;
                yk = ny;
              }
              if ((kTurn < 0)) {
                kTurn = (xs.length - 1);
              }
              var k2Lo = 3;
              var k2Hi = (xs.length - 1);
              var d1Seen = Object.create(null);
              var d1List = [];
              for (var k1 = 2; k1 < k2Hi; k1++) {
                if (((ys[k1] !== 0) && ((ys[k1] % 2) === 0))) {
                  var d1Cand = (k1 - 2);
                  var d1Key = String(d1Cand);
                  if ((!d1Seen[d1Key])) {
                    d1Seen[d1Key] = 1;
                    d1List.push(d1Cand);
                  }
                }
              }
              var sgHi = Math.min((maxLag - 1), v0);
              for (var d1Sg = 0; d1Sg <= sgHi; d1Sg++) {
                var sgKey = String(d1Sg);
                if ((!d1Seen[sgKey])) {
                  d1Seen[sgKey] = 1;
                  d1List.push(d1Sg);
                }
              }
              (d1List).sort(function (u, v) { return (u - v); });
              var hits = [];
              var hitSeen = Object.create(null);
              for (var k2 = k2Lo; k2 <= k2Hi; k2++) {
                var d2 = (k2 - 2);
                var xk2 = xs[k2];
                var yk2 = ys[k2];
                for (var di = 0; di < d1List.length; di++) {
                  var d1 = d1List[di];
                  if ((d1 >= d2)) {
                    continue;
                  }
                  var gap = (d2 - d1);
                  var pGap = pTbl[gap];
                  var hGap = hTbl[gap];
                  var mBase = Math.min(v0, d1);
                  var shV = pow2Safe53((v0 - mBase));
                  var shD1 = pow2Safe53((d1 - mBase));
                  var shD2 = pow2Safe53((d2 - mBase));
                  var denom1 = (shD1 * pGap);
                  var num1 = (yk2 * shV);
                  if (((denom1 === 0) || ((num1 % denom1) !== 0))) {
                    continue;
                  }
                  var a1 = cleanZero(truncDivV3(num1, denom1));
                  if (((a1 === 0) || (Math.abs(a1) > maxAmp))) {
                    continue;
                  }
                  var num2 = ((xk2 * shV) - ((a1 * shD1) * hGap));
                  if (((num2 % shD2) !== 0)) {
                    continue;
                  }
                  var a2 = cleanZero(truncDivV3(num2, shD2));
                  if (((a2 === 0) || (Math.abs(a2) > maxAmp))) {
                    continue;
                  }
                  var w1 = evalS20KernelTap(d1);
                  var w2 = evalS20KernelTap(d2);
                  if (((((a1 * w1[0]) + (a2 * w2[0])) === daRaw) && (((a1 * w1[1]) + (a2 * w2[1])) === dbRaw))) {
                    var hk = ((((((d1 + ":") + a1) + ":") + d2) + ":") + a2);
                    if ((!hitSeen[hk])) {
                      hitSeen[hk] = 1;
                      hits.push({ "d1": d1, "a1": a1, "d2": d2, "a2": a2 });
                    }
                  }
                }
              }
              (hits).sort(function (p, q) { return ((p.d1 !== q.d1) ? (p.d1 - q.d1) : ((p.d2 !== q.d2) ? (p.d2 - q.d2) : (p.a1 - q.a1))); });
              return { "candidates": hits, "unique": (hits.length === 1), "v0": v0, "kTurn": kTurn };
            }
            var Z = zintPort.ops;
            if ((!Z)) {
              throw new RangeError("dqf.s20_damper.deconvolve2ImpulseS20: lag > 20 or >53-bit input requires zint.uleb128.");
            }
            var daZ = Z.from(daRaw);
            var dbZ = Z.from(dbRaw);
            if ((daZ.isZero() && dbZ.isZero())) {
              return { "candidates": [], "unique": false, "v0": 0, "kTurn": 0 };
            }
            var v0Z = (daZ.isZero() ? dbZ.ctz() : (dbZ.isZero() ? daZ.ctz() : Math.min(daZ.ctz(), dbZ.ctz())));
            var x0Z = daZ.shr(v0Z);
            var y0Z = dbZ.shr(v0Z);
            var hZTbl = [Z.Z1, Z.Z1];
            var pZTbl = [Z.Z0, Z.Z1];
            for (var hpZ = 2; hpZ < (maxLag + 5); hpZ++) {
              var hnZ = hZTbl[(hpZ - 1)].add(pZTbl[(hpZ - 1)].shl(1));
              var pnZ = hZTbl[(hpZ - 1)].add(pZTbl[(hpZ - 1)]);
              hZTbl.push(hnZ);
              pZTbl.push(pnZ);
            }
            var xsZ = [x0Z];
            var ysZ = [y0Z];
            var xkZ = x0Z;
            var ykZ = y0Z;
            var kTurnZ = (-1);
            for (var kZ = 1; kZ <= (maxLag + 2); kZ++) {
              var nxZ = xkZ.add(ykZ.shl(1));
              var nyZ = xkZ.add(ykZ);
              xsZ.push(nxZ);
              ysZ.push(nyZ);
              if (((kTurnZ < 0) && (((!nxZ.isNeg()) && (!nyZ.isNeg())) || ((!nxZ.isPos()) && (!nyZ.isPos()))))) {
                kTurnZ = kZ;
              }
              xkZ = nxZ;
              ykZ = nyZ;
            }
            if ((kTurnZ < 0)) {
              kTurnZ = (xsZ.length - 1);
            }
            var k2LoZ = 3;
            var k2HiZ = (xsZ.length - 1);
            var d1SeenZ = Object.create(null);
            var d1ListZ = [];
            for (var k1Z = 2; k1Z < k2HiZ; k1Z++) {
              if (((!ysZ[k1Z].isZero()) && (!ysZ[k1Z].isOdd()))) {
                var d1CZ = (k1Z - 2);
                var kStrZ = String(d1CZ);
                if ((!d1SeenZ[kStrZ])) {
                  d1SeenZ[kStrZ] = 1;
                  d1ListZ.push(d1CZ);
                }
              }
            }
            for (var d1SgZ = 0; d1SgZ <= Math.min((maxLag - 1), v0Z); d1SgZ++) {
              var sgStrZ = String(d1SgZ);
              if ((!d1SeenZ[sgStrZ])) {
                d1SeenZ[sgStrZ] = 1;
                d1ListZ.push(d1SgZ);
              }
            }
            (d1ListZ).sort(function (u, v) { return (u - v); });
            var hitsZ = [];
            var hitSeenZ = Object.create(null);
            for (var k2Z = k2LoZ; k2Z <= k2HiZ; k2Z++) {
              var d2Z = (k2Z - 2);
              var xk2Z = xsZ[k2Z];
              var yk2Z = ysZ[k2Z];
              for (var diZ = 0; diZ < d1ListZ.length; diZ++) {
                var d1Z = d1ListZ[diZ];
                if ((d1Z >= d2Z)) {
                  continue;
                }
                var gapZ = (d2Z - d1Z);
                var pGapZ = pZTbl[gapZ];
                var hGapZ = hZTbl[gapZ];
                var mBaseZ = Math.min(v0Z, d1Z);
                var denom1Z = pGapZ.shl((d1Z - mBaseZ));
                var num1Z = yk2Z.shl((v0Z - mBaseZ));
                if ((denom1Z.isZero() || (!num1Z.mod(denom1Z).isZero()))) {
                  continue;
                }
                var a1Z = num1Z.div(denom1Z);
                if ((a1Z.isZero() || a1Z.abs().gt(maxAmp))) {
                  continue;
                }
                var a1Num = cleanZero(a1Z.toNumber());
                var num2Z = xk2Z.shl((v0Z - mBaseZ)).sub(hGapZ.mulSmall(a1Num).shl((d1Z - mBaseZ)));
                var sh2Z = (d2Z - mBaseZ);
                if ((num2Z.isZero() || (num2Z.ctz() < sh2Z))) {
                  continue;
                }
                var a2Z = num2Z.shr(sh2Z);
                if ((a2Z.isZero() || a2Z.abs().gt(maxAmp))) {
                  continue;
                }
                var a2Num = cleanZero(a2Z.toNumber());
                var w1Z = evalS20KernelTap(d1Z);
                var w2Z = evalS20KernelTap(d2Z);
                var sumAZ = Z.from(w1Z[0]).mulSmall(a1Num).add(Z.from(w2Z[0]).mulSmall(a2Num));
                var sumBZ = Z.from(w1Z[1]).mulSmall(a1Num).add(Z.from(w2Z[1]).mulSmall(a2Num));
                if ((sumAZ.eq(daZ) && sumBZ.eq(dbZ))) {
                  var hkZ = ((((((d1Z + ":") + a1Num) + ":") + d2Z) + ":") + a2Num);
                  if ((!hitSeenZ[hkZ])) {
                    hitSeenZ[hkZ] = 1;
                    hitsZ.push({ "d1": d1Z, "a1": a1Num, "d2": d2Z, "a2": a2Num });
                  }
                }
              }
            }
            (hitsZ).sort(function (p, q) { return ((p.d1 !== q.d1) ? (p.d1 - q.d1) : ((p.d2 !== q.d2) ? (p.d2 - q.d2) : (p.a1 - q.a1))); });
            return { "candidates": hitsZ, "unique": (hitsZ.length === 1), "v0": v0Z, "kTurn": kTurnZ };
          }
          function verifyCompiledBrick() {
            var dChamber_s20_bus = chamber_s20_bus.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_s20_bus = chamber_s20_bus.stepBusRev(dChamber_s20_bus);
            if (!DQF.deepEq(bChamber_s20_bus, [54794158, 54794158, 54794158])) return false;
            var threwFuse_s20_bus = false;
            try { chamber_s20_bus.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_s20_bus = ef instanceof RangeError; }
            if (!threwFuse_s20_bus || chamber_s20_bus.inspectBus().tripped !== 1) return false;
            var amps = [20, (-15), 7, 0, 19, (-20), 12, (-8), 5, 14, (-11), 3, (-18), 9, 0, (-4)];
            var cur = [0, 0];
            var busCur = [0, 0];
            var ring8 = [0, 0, 0, 0, 0, 0, 0, 0];
            var evictedHist = [];
            for (var i = 0; i < amps.length; i++) {
              cur = stepDcFwd({ "dc": cur, "amp": amps[i] }).dc;
              var oldAmp = ring8[(i & 7)];
              ring8[(i & 7)] = amps[i];
              evictedHist.push(oldAmp);
              var bOut = stepSignedFwd_s20_bus(chamber_s20_bus, [busCur[0], busCur[1], amps[i]]);
              busCur = [cleanZero((bOut[0] - (ROSETTA_S20_CANCEL8_A * oldAmp))), cleanZero((bOut[1] - (ROSETTA_S20_CANCEL8_B * oldAmp)))];
              if (!(((Math.abs(busCur[0]) <= 8388607) && (Math.abs(busCur[1]) <= 8388607)))) return false;
            }
            for (var j = (amps.length - 1); j >= 0; j--) {
              cur = stepDcRev({ "dc": cur, "amp": amps[j] }).dc;
              var revOld = evictedHist[j];
              var uncancelled = [cleanZero((busCur[0] + (ROSETTA_S20_CANCEL8_A * revOld))), cleanZero((busCur[1] + (ROSETTA_S20_CANCEL8_B * revOld))), amps[j]];
              var bPrev = stepSignedRev_s20_bus(chamber_s20_bus, uncancelled);
              busCur = [bPrev[0], bPrev[1]];
            }
            var zeroOk = (isZIntObj(cur[0]) ? (cur[0].isZero() && cur[1].isZero()) : ((cur[0] === 0) && (cur[1] === 0)));
            if (!(((zeroOk && (busCur[0] === 0)) && (busCur[1] === 0)))) return false;
            for (var mask = 0; mask < 16; mask++) {
              var st = classifyStencil16(((((mask) >>> 0) >>> (3)) & 1), ((((mask) >>> 0) >>> (2)) & 1), ((((mask) >>> 0) >>> (1)) & 1), (mask & 1));
              if (!((WC_COMP[st.wcComp] === st.subtype))) return false;
            }
            var fir8 = dqf8TickDcZ2([20, 20, 20, 20, 20, 20, 20, 20]);
            if (!(((Math.abs(fir8[0]) < 8388607) && (Math.abs(fir8[1]) < 8388607)))) return false;
            var hiB0 = evaluateL12Band(20000000, 14000000);
            var hiB1 = evaluateL12Band(20000000, 10000000);
            var hiB2 = evaluateL12Band(20000000, 8800000);
            if (!((((((hiB0 && (hiB0.band === 0)) && hiB1) && (hiB1.band === 1)) && hiB2) && (hiB2.band === 2)))) return false;
            if (!(((!phaseWatchdog135(0, 3, (-2), 10).tripped) && (!phaseWatchdog135(0, (-3), 2, 10).tripped)))) return false;
            if (!((!phaseWatchdog135(0, 4497540, (-3180240), 20).tripped))) return false;
            if (!((phaseWatchdog135(0, 5, 0, 10).tripped && phaseWatchdog135(0, (-5), 0, 10).tripped))) return false;
            if (!((satAtLeastPreload(41421357, 100000000) && (!satAtLeastPreload(41421356, 100000000))))) return false;
            if (!((satAtLeastGearUp(34314576, 100000000) && (!satAtLeastGearUp(34314575, 100000000))))) return false;
            if (!((satAtLeastHalfNull(70710679, 100000000) && (!satAtLeastHalfNull(70710678, 100000000))))) return false;
            if (!((evaluateL12Band(0, 0).band === 0))) return false;
            if (!(((evaluateL12Preload(0, 100).band === 0) && (evaluateL12Preload(20, 100).band === 0)))) return false;
            if (!((((evaluateL12Preload(30, 100).band === 1) && (evaluateL12Preload(38, 100).band === 2)) && (evaluateL12Preload(45, 100).band === 3)))) return false;
            if (!((((!satAtLeastPreload((-300), 100)) && (!satAtLeastGearUp((-300), 100))) && (!satAtLeastHalfNull((-300), 100))))) return false;
            if (!((satAtLeastPreload(415, 1000) && (!satAtLeastPreload(414, 1000))))) return false;
            var w8Tap = evalS20KernelTap(8);
            if (!(((w8Tap[0] === 860928) && (w8Tap[1] === (-608768))))) return false;
            var s64Wit = deconvolve2ImpulseS20([(-112661942338656), 79664023409312]);
            if (!((((((s64Wit.unique && (s64Wit.v0 === 5)) && (s64Wit.candidates[0].d1 === 5)) && (s64Wit.candidates[0].a1 === 13)) && (s64Wit.candidates[0].d2 === 18)) && (s64Wit.candidates[0].a2 === (-19))))) return false;
            var w2Odd = evalS20KernelTap(2);
            var w9Odd = evalS20KernelTap(9);
            var zOdd = [(((-3) * w2Odd[0]) + (11 * w9Odd[0])), (((-3) * w2Odd[1]) + (11 * w9Odd[1]))];
            var s64Odd = deconvolve2ImpulseS20(zOdd);
            if (!(((((s64Odd.unique && (s64Odd.candidates[0].d1 === 2)) && (s64Odd.candidates[0].a1 === (-3))) && (s64Odd.candidates[0].d2 === 9)) && (s64Odd.candidates[0].a2 === 11)))) return false;
            var s64Short = deconvolve2ImpulseS20([(-936), 664]);
            if (!((((((s64Short.candidates.length >= 1) && (s64Short.candidates[0].d1 === 0)) && (s64Short.candidates[0].a1 === 16)) && (s64Short.candidates[0].d2 === 3)) && (s64Short.candidates[0].a2 === 3)))) return false;
            var s64Col5 = deconvolve2ImpulseS20([(-7872), 5568]);
            if (!(((((!s64Col5.unique) && (s64Col5.candidates.length === 2)) && (s64Col5.candidates[0].d1 === 0)) && (s64Col5.candidates[1].d2 === 5)))) return false;
            var s64Col6 = deconvolve2ImpulseS20([36880, (-26080)]);
            if (!((((!s64Col6.unique) && (s64Col6.candidates.length === 2)) && (s64Col6.candidates[0].d2 === 6)))) return false;
            var w1Span7 = evalS20KernelTap(1);
            var w8Span7 = evalS20KernelTap(8);
            var s64Span7 = deconvolve2ImpulseS20([((16 * w1Span7[0]) - (19 * w8Span7[0])), ((16 * w1Span7[1]) - (19 * w8Span7[1]))]);
            if (!(((((s64Span7.unique && (s64Span7.candidates[0].d1 === 1)) && (s64Span7.candidates[0].a1 === 16)) && (s64Span7.candidates[0].d2 === 8)) && (s64Span7.candidates[0].a2 === (-19))))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s20_bus,
            stepBusRev: pubStepBusRev_s20_bus,
            stepBlockFwd: pubStepBlockFwd_s20_bus,
            stepBlockRev: pubStepBlockRev_s20_bus,
            inspectBus: pubInspectBus_s20_bus,
            WC_COMP: WC_COMP,
            GATE_SUBTYPE_NAMES: GATE_SUBTYPE_NAMES,
            stepDcFwd: stepDcFwd,
            stepDcRev: stepDcRev,
            dqf8TickDcZ2: dqf8TickDcZ2,
            dcZ2ToCenti: dcZ2ToCenti,
            satAtLeastPreload: satAtLeastPreload,
            satAtLeastGearUp: satAtLeastGearUp,
            satAtLeastHalfNull: satAtLeastHalfNull,
            evaluateL12Preload: evaluateL12Preload,
            phaseWatchdog135: phaseWatchdog135,
            evaluateL12Band: evaluateL12Band,
            classifyStencil16: classifyStencil16,
            cissLock: cissLock,
            evalS20KernelTap: evalS20KernelTap,
            deconvolve2ImpulseS20: deconvolve2ImpulseS20
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepDcFwd,
            stepRev: stepDcRev,
            toCenti: dcZ2ToCenti,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_pll_stencil);
      if (_compiledOpsRef) _compiledOpsRef["damper"] = _registeredBrick;
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("pll", _compiledOpsRef);
    })();

    return DQF;
  }

  install_pll_stencil._dqfInstallId = "install_pll_stencil";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_pll_stencil);
  }
  if (root && root.DQF) {
    root.DQF.install_pll_stencil = install_pll_stencil;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_pll_stencil: install_pll_stencil };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
