/* @dqf-generated-from src/dqf/synchro_transmission.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/synchro_transmission.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/synchro_transmission.cart.dqf
 * Bricks (2): dqf.synchro_gear_frame, dqf.synchro_transmission
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_synchro_transmission(DQF) {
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
        id: "dqf.synchro_gear_frame",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.osc_rotor"],
        pins: { in: "synchro_gear_frame", out: "synchro_gear_frame" },
        doc: {
          summary: "Layer-0 domain-blind 8-slot parity self-clocked SISO transmission & asymmetric zero-cross dog-clutch: encodes coast slots as 2*u (even P0 rail) and actuated tooth slots as 2*u + 1 (odd snap rail) for signed int24 inputs u, deducing {Neutral, 8:1, 4:1, 2:1, 1:1} with 0 dGear/dClutch/toothMask bits while keeping op-clocked S20 preload inside u27_mul_rail.",
          in: "SYNCHRO_GEAR_FRAME { frameTag: 'SYNCHRO_GEAR_FRAME', dcCur, dcMin, loadBps, accA, accB, ring8, ringHead, driveOut, inputs8 }",
          out: "{ state: SYNCHRO_GEAR_FRAME, receipt: { evictedQ, dDrive } } where odd-slot count opCount in {0,1,2,4,8} self-clocks gear with 0 dGear/dClutch/toothMask bits and stepRev(stepFwd(x)) === x to 0 LSB",
          rosettaRef: ["KERNEL", "L02", "L12_EXT_4BAND", "S20", "S27", "S38", "S41", "S50", "S51"],
          guards: ["Encode coast slots as 2*u (even P0) and actuated tooth slots as 2*u + 1 (odd snap) for signed int24 u (|2*u + 1| <= 16,777,215 <= 54,794,158); on stepRev assert canonical tooth phase t % (8 / opCount) == 0 via RangeError and recover u = FLOOR_SHR1(slot) (CLASS-21/39).", "Advance the 8-op S20.Window8_Cancel ring strictly on actuated work strokes using bounded preload quanta q in [-4..4] (|q * gear| <= 32 -> pre-cancel 34,745,760 < 54,794,158, post-cancel 7,196,064 < 8,388,607) while scaling linear driveOut separately up to CEIL_MUL53 (CLASS-10).", "Trigger rotor clutch/gear transitions strictly on asymmetric half-open sign-crossing ((bPrev < 0 && bCur >= 0) || (bPrev > 0 && bCur <= 0)) so exact 0 hits and parked 0->0 rotors never double-fire, and reject all domain nouns at Layer 0 (CLASS-40)."]
        },
        datum: function () { return {"frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 6000, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 0, "driveOut": 0, "inputs8": [1200000, -900000, 1600000, -600000, 1400000, -1000000, 1800000, -1200000]}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.tx1_gear_chamber` (alias: `gear_bus`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_GEAR_BUS_R = 54794158;
          var CHAMBER_GEAR_BUS_MAX = 109588316;
          var CHAMBER_GEAR_BUS_FUSE = 4294967295;
          function orbFwd_gear_bus_0_cell_damper(bus, inOff, outOff) {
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
          function orbRev_gear_bus_0_cell_damper(bus, outOff, inOff) {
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
          function latchTailFuseFwd_gear_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_gear_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_gear_bus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.synchro_gear_frame.gear_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_gear_bus(ch, 1);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_gear_bus_0_cell_damper(bus, 0, 3)) {
              latchTailFuseFwd_gear_bus(ch, 1);
              throw new RangeError("dqf.synchro_gear_frame.gear_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_gear_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.synchro_gear_frame.gear_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_gear_bus(ch, 0);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_gear_bus_0_cell_damper(bus, 3, 0)) {
              latchHeadFuseRev_gear_bus(ch, 0);
              throw new RangeError("dqf.synchro_gear_frame.gear_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_gear_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.synchro_gear_frame.gear_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_gear_bus(ch, 1);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_gear_bus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_gear_bus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.synchro_gear_frame.gear_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_gear_bus(ch, 0);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_gear_bus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_gear_bus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.synchro_gear_frame.gear_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.synchro_gear_frame.gear_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_gear_bus(ch, 1);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_gear_bus_0_cell_damper(bus, 0, 3)) {
                latchTailFuseFwd_gear_bus(ch, 1);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_gear_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.synchro_gear_frame.gear_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.synchro_gear_frame.gear_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_gear_bus(ch, 0);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_gear_bus_0_cell_damper(bus, 3, 0)) {
                latchHeadFuseRev_gear_bus(ch, 0);
                throw new RangeError("dqf.synchro_gear_frame.gear_bus.stepBlockRev: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_gear_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.tx1_gear_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158))] },
            { stage: "cell_damper", raw: [bus[3], bus[4], bus[5]], delta: [(bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158))] }
              ]
            };
          }
      
          function createChamber_gear_bus() {
            var bus = new Uint32Array(6);
            for (var bi = 0; bi < 6; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_gear_bus,
              stepBusRev: pubStepBusRev_gear_bus,
              stepSignedFwd: pubStepSignedFwd_gear_bus,
              stepSignedRev: pubStepSignedRev_gear_bus,
              stepBlockFwd: pubStepBlockFwd_gear_bus,
              stepBlockRev: pubStepBlockRev_gear_bus,
              inspectBus: pubInspectBus_gear_bus
            };
          }
          function pubStepBusFwd_gear_bus(uIn) { return stepBusFwd_gear_bus(chamber_gear_bus, uIn); }
          function pubStepBusRev_gear_bus(uOut) { return stepBusRev_gear_bus(chamber_gear_bus, uOut); }
          function pubStepSignedFwd_gear_bus(sIn) { return stepSignedFwd_gear_bus(chamber_gear_bus, sIn); }
          function pubStepSignedRev_gear_bus(sOut) { return stepSignedRev_gear_bus(chamber_gear_bus, sOut); }
          function pubStepBlockFwd_gear_bus(inB, outB, nf) { return stepBlockFwd_gear_bus(chamber_gear_bus, inB, outB, nf); }
          function pubStepBlockRev_gear_bus(outB, inB, nf) { return stepBlockRev_gear_bus(chamber_gear_bus, outB, inB, nf); }
          function pubInspectBus_gear_bus() { return inspectBus_gear_bus(chamber_gear_bus); }
          var chamber_gear_bus = createChamber_gear_bus();
          var oscPort = ports["dqf.osc_rotor"];
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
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
          var ROSETTA_S50_MAX_TEETH53 = 12817;
          var ROSETTA_S50_PELL5_P = 29;
          var ROSETTA_S50_PELL5_Q = 41;
          function rosettaGcdInt(aIn, bIn) {
            var a = Math.abs(Math.trunc(aIn || 0)), b = Math.abs(Math.trunc(bIn || 0));
            while (b !== 0) { var t = a % b; a = b; b = t; }
            return cleanZero(a);
          }
          function rosettaCoprimeGearFwdInto(r, p, q, out2) {
            var rSum = r + p;
            var fire = rSum >= q ? 1 : 0;
            out2[0] = cleanZero(fire === 1 ? (rSum - q) : rSum);
            out2[1] = fire;
            return out2;
          }
          function rosettaCoprimeGearRevInto(rNext, p, q, out2) {
            var fire = rNext < p ? 1 : 0;
            out2[0] = cleanZero(fire === 1 ? (rNext + q - p) : (rNext - p));
            out2[1] = fire;
            return out2;
          }
          var ROSETTA_S51_MIN_WQ24 = 65536;
          var ROSETTA_S51_Q24 = 16777216;
          function rosettaFloorDivQ24(n) {
            var r = ((n % 16777216) + 16777216) % 16777216;
            return cleanZero((n - r) / 16777216);
          }
          function rosettaStepShellQ24FwdInto(wQ24, x, y, out2) {
            var nx = cleanZero(x - rosettaFloorDivQ24(wQ24 * y));
            var ny = cleanZero(y + rosettaFloorDivQ24(wQ24 * nx));
            out2[0] = nx; out2[1] = ny;
            return out2;
          }
          function rosettaStepShellQ24RevInto(wQ24, nx, ny, out2) {
            var py = cleanZero(ny - rosettaFloorDivQ24(wQ24 * nx));
            var px = cleanZero(nx + rosettaFloorDivQ24(wQ24 * py));
            out2[0] = px; out2[1] = py;
            return out2;
          }
          var TELESCOPE_SCRATCH2 = new Int32Array([0, 0]);
          var FRAME_TICKS = 8;
          var INV_CEIL_BPS = 4142;
          var PILOT_PASS_BPS = 1716;
          var FULL_SCALE_INT24 = 8388607;
          var SLOT_PARITY_MIN = -16777214;
          var SLOT_PARITY_MAX = 16777215;
          var MAX_ACC_PRE_CANCEL = 34745760;
          var MAX_ACC_POST_CANCEL = 7196064;
          var GEAR_CHAMBER_SCRATCH3 = new Int32Array([0, 0, 0]);
          var SCHEMA_GEAR_FRAME = {"dcCur": {"kind": "int", "min": 0, "max": 54794158, "required": true}, "dcMin": {"kind": "int", "min": 1, "max": 54794158, "required": true}, "loadBps": {"kind": "int", "min": 0, "max": 54794158, "required": true}, "accA": {"kind": "int", "min": -7196064, "max": 7196064, "required": true}, "accB": {"kind": "int", "min": -7196064, "max": 7196064, "required": true}, "ring8": {"kind": "intVec", "minLen": 8, "maxLen": 8, "elemMin": -32, "elemMax": 32, "required": true}, "ringHead": {"kind": "int", "min": 0, "max": 7, "required": true}, "driveOut": {"kind": "int", "min": -54794158, "max": 54794158, "required": true}, "inputs8": {"kind": "intVec", "minLen": 8, "maxLen": 8, "elemMin": -16777214, "elemMax": 16777215, "required": true}};
          var SCHEMA_GEAR_RECEIPT = {"evictedQ": {"kind": "intVec", "minLen": 0, "maxLen": 8, "elemMin": -32, "elemMax": 32, "required": true}, "dDrive": {"kind": "int", "min": -109588316, "max": 109588316, "required": true}};
          var SCHEMA_GEAR_BUNDLE = {"state": {"kind": "frame", "required": true}, "receipt": {"kind": "frame", "required": true}};
          var SCHEMA_ROTOR_TICK_STATE = {"wQ24": {"kind": "int", "min": 4, "max": 33554176, "required": true}, "x0Q24": {"kind": "int", "min": 1048576, "max": 16777216, "required": true}, "x": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}, "y": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}, "dcCur": {"kind": "int", "min": 0, "max": 54794158, "required": true}, "dcMin": {"kind": "int", "min": 1, "max": 54794158, "required": true}, "loadBps": {"kind": "int", "min": 0, "max": 54794158, "required": true}, "clutch": {"kind": "int", "min": 0, "max": 1, "required": true}, "gear": {"kind": "int", "min": 1, "max": 8, "values": [1, 2, 4, 8], "required": true}, "subPhase": {"kind": "int", "min": 0, "max": 7, "required": true}, "subOutQ24": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}};
          var SCHEMA_ROTOR_TICK_RECEIPT = {"dClutch": {"kind": "int", "min": -1, "max": 1, "required": true}, "dGear": {"kind": "int", "min": -7, "max": 7, "required": true}, "dPhase": {"kind": "int", "min": -7, "max": 7, "required": true}, "dSubOut": {"kind": "int", "min": -134217728, "max": 134217728, "required": true}};
          var SCHEMA_PENNING_TELESCOPE_STATE = {"pTeeth": {"kind": "int", "min": 1, "max": 12816, "required": true}, "qTeeth": {"kind": "int", "min": 2, "max": 12817, "required": true}, "gearRem": {"kind": "int", "min": 0, "max": 12816, "required": true}, "w0Q24": {"kind": "int", "min": 65536, "max": 16777216, "required": true}, "x0": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "y0": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "w1Q24": {"kind": "int", "min": 65536, "max": 16777216, "required": true}, "x1": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "y1": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "w2Q24": {"kind": "int", "min": 65536, "max": 16777216, "required": true}, "x2": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "y2": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}};
          function isTurnaroundSeam(bPrev, bCur) {
            /* @dqf:L125 [| interface] */
            var p = assertSafeNonNegZeroInt(bPrev, "dqf.synchro_gear_frame.bPrev");
            var c = assertSafeNonNegZeroInt(bCur, "dqf.synchro_gear_frame.bCur");
            return (((p < 0) && (c >= 0)) || ((p > 0) && (c <= 0)));
          }
          function quantizePreloadQ4(uIn) {
            /* @dqf:L133 [% LEVER] */
            var u = assertSafeNonNegZeroInt(uIn, "dqf.synchro_gear_frame.u");
            if (((u < (-FULL_SCALE_INT24)) || (u > FULL_SCALE_INT24))) {
              throw new RangeError("dqf.synchro_gear_frame.quantizePreloadQ4: signed int24 input outside [-8388607..8388607].");
            }
            if ((u === 0)) {
              return 0;
            }
            if ((u > 0)) {
              return clampIntV3((1 + truncDivV3((u * 3), FULL_SCALE_INT24)), 1, 4);
            }
            return (-clampIntV3((1 + truncDivV3(((-u) * 3), FULL_SCALE_INT24)), 1, 4));
          }
          function recoverInputs8(slotsIn) {
            /* @dqf:L149 [= MESH] */
            if (((!Array.isArray(slotsIn)) || (slotsIn.length !== FRAME_TICKS))) {
              throw new RangeError("dqf.synchro_gear_frame.recoverInputs8: expects 8 parity-tagged slots.");
            }
            var out = [0, 0, 0, 0, 0, 0, 0, 0];
            for (var t = 0; t < FRAME_TICKS; t++) {
              var sv = assertSafeNonNegZeroInt(slotsIn[t], "recoverInputs8.slot");
              if (((sv < SLOT_PARITY_MIN) || (sv > SLOT_PARITY_MAX))) {
                throw new RangeError("dqf.synchro_gear_frame.recoverInputs8: slot outside [-16777214..16777215].");
              }
              out[t] = floorShr1(sv);
            }
            return out;
          }
          function pickFrameGear(dcCurIn, dcMinIn, loadBpsIn) {
            /* @dqf:L166 [% LEVER] */
            var dcCur = assertSafeNonNegZeroInt(dcCurIn, "pickFrameGear.dcCur");
            var dcMin = assertSafeNonNegZeroInt(dcMinIn, "pickFrameGear.dcMin");
            var loadBps = assertSafeNonNegZeroInt(loadBpsIn, "pickFrameGear.loadBps");
            if (((((((dcCur < 0) || (dcMin < 1)) || (loadBps < 0)) || (dcCur > ROSETTA_CEIL_MUL53)) || (dcMin > ROSETTA_CEIL_MUL53)) || (loadBps > ROSETTA_CEIL_MUL53))) {
              throw new RangeError("dqf.synchro_gear_frame.pickFrameGear: inputs outside [0..54794158].");
            }
            if ((dcCur < dcMin)) {
              return 0;
            }
            var g = 1;
            var _wbCap_1 = 4, _wbCnt_1 = 0;
            while (((g < FRAME_TICKS) && (truncDivV3(loadBps, (g * g)) >= INV_CEIL_BPS))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.synchro_gear_frame: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              g = (g * 2);
            }
            return g;
          }
          function targetGearHysteresis(loadBpsIn, curGearIn) {
            /* @dqf:L185 [% LEVER] */
            var loadBps = assertSafeNonNegZeroInt(loadBpsIn, "targetGearHysteresis.loadBps");
            var curGear = assertSafeNonNegZeroInt(curGearIn, "targetGearHysteresis.curGear");
            if (((loadBps < 0) || (loadBps > ROSETTA_CEIL_MUL53))) {
              throw new RangeError("dqf.synchro_gear_frame.targetGearHysteresis: loadBps outside [0..54794158].");
            }
            if (((((curGear !== 1) && (curGear !== 2)) && (curGear !== 4)) && (curGear !== 8))) {
              throw new RangeError("dqf.synchro_gear_frame.targetGearHysteresis: curGear must be in {1, 2, 4, 8}.");
            }
            var g = curGear;
            var _wbCap_2 = 4, _wbCnt_2 = 0;
            while (((g < 8) && (truncDivV3(loadBps, (g * g)) >= INV_CEIL_BPS))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.synchro_gear_frame: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              g = (g * 2);
            }
            if ((g > 1)) {
              var halfG = floorShr1(g);
              if ((truncDivV3(loadBps, (halfG * halfG)) <= PILOT_PASS_BPS)) {
                g = halfG;
              }
            }
            return g;
          }
          function inferGearFromOpCount(opCountIn) {
            /* @dqf:L209 [= MESH] */
            var cnt = assertSafeNonNegZeroInt(opCountIn, "inferGearFromOpCount.opCount");
            if ((cnt === 0)) {
              return 0;
            }
            if (((((cnt !== 1) && (cnt !== 2)) && (cnt !== 4)) && (cnt !== 8))) {
              throw new RangeError((("dqf.synchro_gear_frame: invalid half-orbit opCount " + String(cnt)) + " (must be 0, 1, 2, 4, or 8)."));
            }
            return truncDivV3(FRAME_TICKS, cnt);
          }
          function reflectedLoadBps(loadBpsIn, gearIn) {
            /* @dqf:L220 [% LEVER] */
            var loadBps = assertSafeNonNegZeroInt(loadBpsIn, "reflectedLoadBps.loadBps");
            var g = assertSafeNonNegZeroInt(gearIn, "reflectedLoadBps.gear");
            if ((g === 0)) {
              return 0;
            }
            if (((((g !== 1) && (g !== 2)) && (g !== 4)) && (g !== 8))) {
              throw new RangeError("dqf.synchro_gear_frame.reflectedLoadBps: gear must be in {0, 1, 2, 4, 8}.");
            }
            return cleanZero(truncDivV3(loadBps, (g * g)));
          }
          function isRisingSeam(yPrevIn, yCurIn) {
            /* @dqf:L232 [| interface] */
            var yp = assertSafeNonNegZeroInt(yPrevIn, "dqf.synchro_gear_frame.yPrev");
            var yc = assertSafeNonNegZeroInt(yCurIn, "dqf.synchro_gear_frame.yCur");
            return ((yp < 0) && (yc >= 0));
          }
          function assertCoprimePair53(pIn, qIn, optRemIn) {
            /* @dqf:L240 [| interface] */
            var p = assertSafeNonNegZeroInt(pIn, "dqf.synchro_gear_frame.pTeeth");
            var q = assertSafeNonNegZeroInt(qIn, "dqf.synchro_gear_frame.qTeeth");
            if ((((p < 1) || (q > ROSETTA_S50_MAX_TEETH53)) || (p >= q))) {
              throw new RangeError("dqf.synchro_gear_frame: require 1 <= pTeeth < qTeeth <= 12817.");
            }
            if ((rosettaGcdInt(p, q) !== 1)) {
              throw new RangeError("dqf.synchro_gear_frame: pTeeth and qTeeth must be coprime (gcd == 1).");
            }
            if ((optRemIn !== undefined)) {
              var rem = assertSafeNonNegZeroInt(optRemIn, "dqf.synchro_gear_frame.gearRem");
              if (((rem < 0) || (rem >= q))) {
                throw new RangeError("dqf.synchro_gear_frame: gearRem must be in [0..qTeeth-1].");
              }
            }
            return true;
          }
          function reflectedLoadCoprimeBps(loadBpsIn, pTeethIn, qTeethIn) {
            /* @dqf:L260 [% LEVER] */
            var loadBps = assertSafeNonNegZeroInt(loadBpsIn, "reflectedLoadCoprimeBps.loadBps");
            if (((loadBps < 0) || (loadBps > ROSETTA_CEIL_MUL53))) {
              throw new RangeError("dqf.synchro_gear_frame.reflectedLoadCoprimeBps: loadBps outside [0..54794158].");
            }
            assertCoprimePair53(pTeethIn, qTeethIn, undefined);
            return cleanZero(truncDivV3(((loadBps * pTeethIn) * pTeethIn), (qTeethIn * qTeethIn)));
          }
          function stepCoprimeGearFwd(remIn, pTeethIn, qTeethIn) {
            /* @dqf:L271 [+ TORQUE] */
            assertCoprimePair53(pTeethIn, qTeethIn, remIn);
            rosettaCoprimeGearFwdInto(remIn, pTeethIn, qTeethIn, TELESCOPE_SCRATCH2);
            return [TELESCOPE_SCRATCH2[0], TELESCOPE_SCRATCH2[1]];
          }
          function stepCoprimeGearRev(remNextIn, pTeethIn, qTeethIn) {
            /* @dqf:L279 [+ TORQUE] */
            assertCoprimePair53(pTeethIn, qTeethIn, remNextIn);
            rosettaCoprimeGearRevInto(remNextIn, pTeethIn, qTeethIn, TELESCOPE_SCRATCH2);
            return [TELESCOPE_SCRATCH2[0], TELESCOPE_SCRATCH2[1]];
          }
          function stepTelescopeFwd(stateIn) {
            /* @dqf:L287 [+ TORQUE] */
            assertOrbitalPort("dqf.synchro_gear_frame", stateIn, "PENNING_TELESCOPE_STATE", SCHEMA_PENNING_TELESCOPE_STATE);
            assertCoprimePair53(stateIn.pTeeth, stateIn.qTeeth, stateIn.gearRem);
            rosettaStepShellQ24FwdInto(stateIn.w0Q24, stateIn.x0, stateIn.y0, TELESCOPE_SCRATCH2);
            var nx0 = TELESCOPE_SCRATCH2[0];
            var ny0 = TELESCOPE_SCRATCH2[1];
            var nextRem = stateIn.gearRem;
            var nx1 = stateIn.x1;
            var ny1 = stateIn.y1;
            var nx2 = stateIn.x2;
            var ny2 = stateIn.y2;
            if (((stateIn.y0 < 0) && (ny0 >= 0))) {
              rosettaCoprimeGearFwdInto(stateIn.gearRem, stateIn.pTeeth, stateIn.qTeeth, TELESCOPE_SCRATCH2);
              nextRem = TELESCOPE_SCRATCH2[0];
              if ((TELESCOPE_SCRATCH2[1] === 1)) {
                rosettaStepShellQ24FwdInto(stateIn.w1Q24, stateIn.x1, stateIn.y1, TELESCOPE_SCRATCH2);
                nx1 = TELESCOPE_SCRATCH2[0];
                ny1 = TELESCOPE_SCRATCH2[1];
                if (((stateIn.y1 < 0) && (ny1 >= 0))) {
                  rosettaStepShellQ24FwdInto(stateIn.w2Q24, stateIn.x2, stateIn.y2, TELESCOPE_SCRATCH2);
                  nx2 = TELESCOPE_SCRATCH2[0];
                  ny2 = TELESCOPE_SCRATCH2[1];
                }
              }
            }
            return { "frameTag": "PENNING_TELESCOPE_STATE", "pTeeth": stateIn.pTeeth, "qTeeth": stateIn.qTeeth, "gearRem": nextRem, "w0Q24": stateIn.w0Q24, "x0": nx0, "y0": ny0, "w1Q24": stateIn.w1Q24, "x1": nx1, "y1": ny1, "w2Q24": stateIn.w2Q24, "x2": nx2, "y2": ny2 };
          }
          function stepTelescopeRev(stateNext) {
            /* @dqf:L331 [+ TORQUE] */
            assertOrbitalPort("dqf.synchro_gear_frame", stateNext, "PENNING_TELESCOPE_STATE", SCHEMA_PENNING_TELESCOPE_STATE);
            assertCoprimePair53(stateNext.pTeeth, stateNext.qTeeth, stateNext.gearRem);
            rosettaStepShellQ24RevInto(stateNext.w0Q24, stateNext.x0, stateNext.y0, TELESCOPE_SCRATCH2);
            var px0 = TELESCOPE_SCRATCH2[0];
            var py0 = TELESCOPE_SCRATCH2[1];
            var prevRem = stateNext.gearRem;
            var px1 = stateNext.x1;
            var py1 = stateNext.y1;
            var px2 = stateNext.x2;
            var py2 = stateNext.y2;
            if (((py0 < 0) && (stateNext.y0 >= 0))) {
              rosettaCoprimeGearRevInto(stateNext.gearRem, stateNext.pTeeth, stateNext.qTeeth, TELESCOPE_SCRATCH2);
              prevRem = TELESCOPE_SCRATCH2[0];
              if ((TELESCOPE_SCRATCH2[1] === 1)) {
                rosettaStepShellQ24RevInto(stateNext.w1Q24, stateNext.x1, stateNext.y1, TELESCOPE_SCRATCH2);
                px1 = TELESCOPE_SCRATCH2[0];
                py1 = TELESCOPE_SCRATCH2[1];
                if (((py1 < 0) && (stateNext.y1 >= 0))) {
                  rosettaStepShellQ24RevInto(stateNext.w2Q24, stateNext.x2, stateNext.y2, TELESCOPE_SCRATCH2);
                  px2 = TELESCOPE_SCRATCH2[0];
                  py2 = TELESCOPE_SCRATCH2[1];
                }
              }
            }
            return { "frameTag": "PENNING_TELESCOPE_STATE", "pTeeth": stateNext.pTeeth, "qTeeth": stateNext.qTeeth, "gearRem": prevRem, "w0Q24": stateNext.w0Q24, "x0": px0, "y0": py0, "w1Q24": stateNext.w1Q24, "x1": px1, "y1": py1, "w2Q24": stateNext.w2Q24, "x2": px2, "y2": py2 };
          }
          function stepGearFrameFwd(frameIn) {
            /* @dqf:L375 [$ becklin] */
            assertOrbitalPort("dqf.synchro_gear_frame", frameIn, "SYNCHRO_GEAR_FRAME", SCHEMA_GEAR_FRAME);
            for (var chkIdx = 0; chkIdx < FRAME_TICKS; chkIdx++) {
              var uChk = frameIn.inputs8[chkIdx];
              if (((uChk < (-FULL_SCALE_INT24)) || (uChk > FULL_SCALE_INT24))) {
                throw new RangeError((("dqf.synchro_gear_frame.stepFwd: inputs8[" + String(chkIdx)) + "] outside signed int24 [-8388607..8388607]."));
              }
            }
            var gear = pickFrameGear(frameIn.dcCur, frameIn.dcMin, frameIn.loadBps);
            var curA = cleanZero(frameIn.accA);
            var curB = cleanZero(frameIn.accB);
            var nextRing = copyIntArray(frameIn.ring8);
            var head = frameIn.ringHead;
            var outSlots = [0, 0, 0, 0, 0, 0, 0, 0];
            var evicted = [];
            var driveSum = 0;
            var opCount = 0;
            for (var t = 0; t < FRAME_TICKS; t++) {
              var u = frameIn.inputs8[t];
              var isTooth = (((gear > 0) && ((t % gear) === 0)) ? 1 : 0);
              outSlots[t] = cleanZero(((2 * u) + isTooth));
              if ((isTooth === 1)) {
                var q = quantizePreloadQ4(u);
                var scaledQ = cleanZero((q * gear));
                var oldQ = nextRing[head];
                nextRing[head] = scaledQ;
                head = ((head + 1) & 7);
                GEAR_CHAMBER_SCRATCH3[0] = curA;
                GEAR_CHAMBER_SCRATCH3[1] = curB;
                GEAR_CHAMBER_SCRATCH3[2] = scaledQ;
                stepBlockFwd_gear_bus(chamber_gear_bus, GEAR_CHAMBER_SCRATCH3, GEAR_CHAMBER_SCRATCH3, 1);
                var preCancelA = GEAR_CHAMBER_SCRATCH3[0];
                var preCancelB = GEAR_CHAMBER_SCRATCH3[1];
                if (((Math.abs(preCancelA) > MAX_ACC_PRE_CANCEL) || (Math.abs(preCancelB) > MAX_ACC_PRE_CANCEL))) {
                  throw new RangeError("dqf.synchro_gear_frame.stepFwd: pre-cancel S20 bus exceeded 34,745,760.");
                }
                curA = cleanZero((preCancelA - (ROSETTA_S20_CANCEL8_A * oldQ)));
                curB = cleanZero((preCancelB - (ROSETTA_S20_CANCEL8_B * oldQ)));
                evicted.push(oldQ);
                driveSum += u;
                opCount += 1;
              }
            }
            var nextDrive = ((opCount === 0) ? 0 : clampIntV3(truncDivV3((driveSum * gear), opCount), (-ROSETTA_CEIL_MUL53), ROSETTA_CEIL_MUL53));
            return { "state": { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": frameIn.dcCur, "dcMin": frameIn.dcMin, "loadBps": frameIn.loadBps, "accA": curA, "accB": curB, "ring8": nextRing, "ringHead": head, "driveOut": cleanZero(nextDrive), "inputs8": outSlots }, "receipt": { "frameTag": "SYNCHRO_GEAR_RECEIPT", "evictedQ": evicted, "dDrive": cleanZero((nextDrive - frameIn.driveOut)) } };
          }
          function stepGearFrameRev(bundleIn) {
            /* @dqf:L444 [$ becklin] */
            assertOrbitalPort("dqf.synchro_gear_frame", bundleIn, "SYNCHRO_GEAR_BUNDLE", SCHEMA_GEAR_BUNDLE);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            assertOrbitalPort("dqf.synchro_gear_frame", st, "SYNCHRO_GEAR_FRAME", SCHEMA_GEAR_FRAME);
            assertOrbitalPort("dqf.synchro_gear_frame", rc, "SYNCHRO_GEAR_RECEIPT", SCHEMA_GEAR_RECEIPT);
            var opCount = 0;
            for (var tCnt = 0; tCnt < FRAME_TICKS; tCnt++) {
              if ((((st.inputs8[tCnt]) & 1) === 1)) {
                opCount += 1;
              }
            }
            var inferredGear = inferGearFromOpCount(opCount);
            if ((rc.evictedQ.length !== opCount)) {
              throw new RangeError("dqf.synchro_gear_frame.stepRev: evictedQ length mismatch against odd tooth count.");
            }
            var prevInputs = [0, 0, 0, 0, 0, 0, 0, 0];
            for (var t = 0; t < FRAME_TICKS; t++) {
              var slotVal = st.inputs8[t];
              var isOdd = ((slotVal) & 1);
              var expectOdd = (((inferredGear > 0) && ((t % inferredGear) === 0)) ? 1 : 0);
              if ((isOdd !== expectOdd)) {
                throw new RangeError((((("dqf.synchro_gear_frame.stepRev: non-canonical tooth phase at slot " + String(t)) + " for gear ") + String(inferredGear)) + "."));
              }
              prevInputs[t] = floorShr1(slotVal);
            }
            var curA = cleanZero(st.accA);
            var curB = cleanZero(st.accB);
            var prevRing = copyIntArray(st.ring8);
            var head = st.ringHead;
            if ((inferredGear > 0)) {
              for (var idx = (opCount - 1); idx >= 0; idx--) {
                var toothSlot = (idx * inferredGear);
                var qTooth = quantizePreloadQ4(prevInputs[toothSlot]);
                var scaledQ = cleanZero((qTooth * inferredGear));
                var oldQ = rc.evictedQ[idx];
                var preRevA = cleanZero((curA + (ROSETTA_S20_CANCEL8_A * oldQ)));
                var preRevB = cleanZero((curB + (ROSETTA_S20_CANCEL8_B * oldQ)));
                GEAR_CHAMBER_SCRATCH3[0] = preRevA;
                GEAR_CHAMBER_SCRATCH3[1] = preRevB;
                GEAR_CHAMBER_SCRATCH3[2] = scaledQ;
                stepBlockRev_gear_bus(chamber_gear_bus, GEAR_CHAMBER_SCRATCH3, GEAR_CHAMBER_SCRATCH3, 1);
                curA = GEAR_CHAMBER_SCRATCH3[0];
                curB = GEAR_CHAMBER_SCRATCH3[1];
                head = ((head + 7) & 7);
                prevRing[head] = oldQ;
              }
            }
            var prevDrive = cleanZero((st.driveOut - rc.dDrive));
            if (((prevDrive < (-ROSETTA_CEIL_MUL53)) || (prevDrive > ROSETTA_CEIL_MUL53))) {
              throw new RangeError("dqf.synchro_gear_frame.stepRev: reconstructed driveOut outside [-54794158..54794158].");
            }
            return { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": st.dcCur, "dcMin": st.dcMin, "loadBps": st.loadBps, "accA": curA, "accB": curB, "ring8": prevRing, "ringHead": head, "driveOut": prevDrive, "inputs8": prevInputs };
          }
          function stepSynchroRotorTickFwd(tickIn) {
            /* @dqf:L513 [+ TORQUE] */
            assertOrbitalPort("dqf.synchro_gear_frame", tickIn, "SYNCHRO_ROTOR_TICK", SCHEMA_ROTOR_TICK_STATE);
            var rNext = oscPort.stepFwd({ "frameTag": "ROTOR_STATE", "wQ24": tickIn.wQ24, "x0Q24": tickIn.x0Q24, "x": tickIn.x, "y": tickIn.y });
            var seam = isTurnaroundSeam(tickIn.y, rNext.y);
            var nextClutch = tickIn.clutch;
            var nextGear = tickIn.gear;
            var nextPhase = tickIn.subPhase;
            if (seam) {
              nextClutch = ((tickIn.dcCur >= tickIn.dcMin) ? 1 : 0);
              if ((nextClutch === 1)) {
                nextGear = targetGearHysteresis(tickIn.loadBps, tickIn.gear);
              }
            }
            var nextSubOut = tickIn.subOutQ24;
            if ((nextClutch === 0)) {
              nextPhase = 0;
              nextSubOut = 0;
            } else {
              if (((nextPhase === 0) || seam)) {
                nextSubOut = rNext.y;
              }
              nextPhase = ((nextPhase + 1) % nextGear);
            }
            return { "state": { "frameTag": "SYNCHRO_ROTOR_TICK", "wQ24": tickIn.wQ24, "x0Q24": tickIn.x0Q24, "x": rNext.x, "y": rNext.y, "dcCur": tickIn.dcCur, "dcMin": tickIn.dcMin, "loadBps": tickIn.loadBps, "clutch": nextClutch, "gear": nextGear, "subPhase": nextPhase, "subOutQ24": nextSubOut }, "receipt": { "frameTag": "SYNCHRO_ROTOR_RECEIPT", "dClutch": cleanZero((nextClutch - tickIn.clutch)), "dGear": cleanZero((nextGear - tickIn.gear)), "dPhase": cleanZero((nextPhase - tickIn.subPhase)), "dSubOut": cleanZero((nextSubOut - tickIn.subOutQ24)) } };
          }
          function stepSynchroRotorTickRev(bundleIn) {
            /* @dqf:L569 [+ TORQUE] */
            if (((!bundleIn) || ((typeof (bundleIn)) !== "object"))) {
              throw new TypeError("dqf.synchro_gear_frame.stepSynchroRotorTickRev expects { state, receipt }.");
            }
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            assertOrbitalPort("dqf.synchro_gear_frame", st, "SYNCHRO_ROTOR_TICK", SCHEMA_ROTOR_TICK_STATE);
            assertOrbitalPort("dqf.synchro_gear_frame", rc, "SYNCHRO_ROTOR_RECEIPT", SCHEMA_ROTOR_TICK_RECEIPT);
            var rPrev = oscPort.stepRev({ "frameTag": "ROTOR_STATE", "wQ24": st.wQ24, "x0Q24": st.x0Q24, "x": st.x, "y": st.y });
            return { "frameTag": "SYNCHRO_ROTOR_TICK", "wQ24": st.wQ24, "x0Q24": st.x0Q24, "x": rPrev.x, "y": rPrev.y, "dcCur": st.dcCur, "dcMin": st.dcMin, "loadBps": st.loadBps, "clutch": cleanZero((st.clutch - rc.dClutch)), "gear": cleanZero((st.gear - rc.dGear)), "subPhase": cleanZero((st.subPhase - rc.dPhase)), "subOutQ24": cleanZero((st.subOutQ24 - rc.dSubOut)) };
          }
          function verifyCompiledBrick() {
            var dChamber_gear_bus = chamber_gear_bus.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_gear_bus = chamber_gear_bus.stepBusRev(dChamber_gear_bus);
            if (!DQF.deepEq(bChamber_gear_bus, [54794158, 54794158, 54794158])) return false;
            var threwFuse_gear_bus = false;
            try { chamber_gear_bus.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_gear_bus = ef instanceof RangeError; }
            if (!threwFuse_gear_bus || chamber_gear_bus.inspectBus().tripped !== 1) return false;
            if (!(((isTurnaroundSeam((-900), 0) === true) && (isTurnaroundSeam(0, 900) === false)))) return false;
            if (!(((isTurnaroundSeam(900, 0) === true) && (isTurnaroundSeam(0, (-900)) === false)))) return false;
            if (!((isTurnaroundSeam(0, 0) === false))) return false;
            var loads = [2000, 1200, 6000, 19000, 72000, 9000, 1500, 25000];
            var dcs = [2048, 8192, 8192, 8192, 8192, 8192, 8192, 4096];
            var baseWave8 = [8388607, (-8388607), 4194304, (-4194304), 2097152, (-2097152), 1, (-1)];
            var s0 = { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 1200, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 0, "driveOut": 0, "inputs8": copyIntArray(baseWave8) };
            var cur = s0;
            var rcTape = [];
            var dcHist = [];
            var loadHist = [];
            var slotHist = [];
            var seenMask = 0;
            for (var f = 0; f < 256; f++) {
              var idx = (f & 7);
              dcHist.push(cur.dcCur);
              loadHist.push(cur.loadBps);
              slotHist.push(copyIntArray(cur.inputs8));
              var rawVec = ((f === 0) ? copyIntArray(cur.inputs8) : recoverInputs8(cur.inputs8));
              cur = { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": dcs[idx], "dcMin": 8192, "loadBps": loads[idx], "accA": cur.accA, "accB": cur.accB, "ring8": cur.ring8, "ringHead": cur.ringHead, "driveOut": cur.driveOut, "inputs8": rawVec };
              var stp = stepGearFrameFwd(cur);
              if (!(((((stp.receipt.dGear === undefined) && (stp.receipt.dClutch === undefined)) && (stp.receipt.toothMask === undefined)) && (stp.receipt.emittedOps === undefined)))) return false;
              var oddCnt = 0;
              for (var tc = 0; tc < 8; tc++) {
                if ((((stp.state.inputs8[tc]) & 1) === 1)) {
                  oddCnt += 1;
                }
                if (!((floorShr1(stp.state.inputs8[tc]) === baseWave8[tc]))) return false;
              }
              var infG = inferGearFromOpCount(oddCnt);
              if ((infG === 0)) {
                seenMask = (seenMask | 1);
              }
              if ((infG === 1)) {
                seenMask = (seenMask | 2);
              }
              if ((infG === 2)) {
                seenMask = (seenMask | 4);
              }
              if ((infG === 4)) {
                seenMask = (seenMask | 8);
              }
              if ((infG === 8)) {
                seenMask = (seenMask | 16);
              }
              if ((infG > 0)) {
                if (!(((reflectedLoadBps(loads[idx], infG) < INV_CEIL_BPS) || (infG === 8)))) return false;
              }
              if (!(((Math.abs(stp.state.accA) <= MAX_ACC_POST_CANCEL) && (Math.abs(stp.state.accB) <= MAX_ACC_POST_CANCEL)))) return false;
              rcTape.push(stp.receipt);
              cur = stp.state;
            }
            if (!((seenMask === 31))) return false;
            for (var r = 255; r >= 0; r--) {
              var scrubbed = { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 0, "dcMin": 8192, "loadBps": 0, "accA": cur.accA, "accB": cur.accB, "ring8": cur.ring8, "ringHead": cur.ringHead, "driveOut": cur.driveOut, "inputs8": cur.inputs8 };
              var prev = stepGearFrameRev({ "state": scrubbed, "receipt": rcTape[r] });
              if (!(DQF.deepEq(prev.inputs8, baseWave8))) return false;
              cur = { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": dcHist[r], "dcMin": 8192, "loadBps": loadHist[r], "accA": prev.accA, "accB": prev.accB, "ring8": prev.ring8, "ringHead": prev.ringHead, "driveOut": prev.driveOut, "inputs8": slotHist[r] };
            }
            if (!(DQF.deepEq(cur, s0))) return false;
            var rot0 = oscPort.ops.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": 1, "ratioDen": 32 });
            var tk0 = { "frameTag": "SYNCHRO_ROTOR_TICK", "wQ24": rot0.wQ24, "x0Q24": rot0.x0Q24, "x": rot0.x, "y": rot0.y, "dcCur": 8192, "dcMin": 8192, "loadBps": 6000, "clutch": 0, "gear": 1, "subPhase": 0, "subOutQ24": 0 };
            var tkCur = tk0;
            var tkRecs = [];
            for (var ti = 0; ti < 512; ti++) {
              var tOut = stepSynchroRotorTickFwd(tkCur);
              tkRecs.push(tOut.receipt);
              tkCur = tOut.state;
            }
            if (!(((tkCur.clutch === 1) && (tkCur.gear === 2)))) return false;
            for (var tr = 511; tr >= 0; tr--) {
              tkCur = stepSynchroRotorTickRev({ "state": tkCur, "receipt": tkRecs[tr] });
            }
            if (!(DQF.deepEq(tkCur, tk0))) return false;
            var blocked = 0;
            try {
              inferGearFromOpCount(3);
            } catch (e1) {
              if ((e1 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              pickFrameGear((-1 * 0), 8192, 1000);
            } catch (e2) {
              if ((e2 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              stepGearFrameFwd({ "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 1000, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 0, "driveOut": 0, "inputs8": [0, 0, 0, 0, 0, 0, 0, 8388608] });
            } catch (e3) {
              if ((e3 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              stepGearFrameRev({ "state": { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 19000, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 2, "driveOut": 0, "inputs8": [21, 10, 12, 15, 14, 16, 18, 20] }, "receipt": { "frameTag": "SYNCHRO_GEAR_RECEIPT", "evictedQ": [0, 0], "dDrive": 0 } });
            } catch (e4) {
              if ((e4 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              stepGearFrameRev({ "state": { "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 6000, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 3, "driveOut": 0, "inputs8": [21, 11, 13, 10, 12, 14, 16, 18] }, "receipt": { "frameTag": "SYNCHRO_GEAR_RECEIPT", "evictedQ": [0, 0, 0], "dDrive": 0 } });
            } catch (e5) {
              if ((e5 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              stepGearFrameFwd({ "frameTag": "SYNCHRO_GEAR_FRAME", "dcCur": 8192, "dcMin": 8192, "loadBps": 1000, "accA": 0, "accB": 0, "ring8": [0, 0, 0, 0, 0, 0, 0, 0], "ringHead": 0, "driveOut": 0, "inputs8": [0, 0, 0, 0, 0, 0, 0, 0], "foreignKey": 1 });
            } catch (e6) {
              if ((e6 instanceof TypeError)) {
                blocked += 1;
              }
            }
            if (!((blocked === 6))) return false;
            if (!((reflectedLoadCoprimeBps(6000, ROSETTA_S50_PELL5_P, ROSETTA_S50_PELL5_Q) === 3001))) return false;
            var tel0 = { "frameTag": "PENNING_TELESCOPE_STATE", "pTeeth": ROSETTA_S50_PELL5_P, "qTeeth": ROSETTA_S50_PELL5_Q, "gearRem": 0, "w0Q24": 2097152, "x0": ROSETTA_S51_Q24, "y0": 0, "w1Q24": 3145728, "x1": ROSETTA_S51_Q24, "y1": 0, "w2Q24": 1048576, "x2": ROSETTA_S51_Q24, "y2": 0 };
            var telCur = tel0;
            var vernierHits = 0;
            for (var tfi = 0; tfi < 4096; tfi++) {
              var prevGearRem = telCur.gearRem;
              telCur = stepTelescopeFwd(telCur);
              if (((prevGearRem !== 0) && (telCur.gearRem === 0))) {
                vernierHits += 1;
              }
            }
            if (!(((telCur.y2 !== 0) && (vernierHits >= 1)))) return false;
            for (var tri = 0; tri < 4096; tri++) {
              telCur = stepTelescopeRev(telCur);
            }
            if (!(DQF.deepEq(telCur, tel0))) return false;
            var telBlocked = 0;
            try {
              reflectedLoadCoprimeBps(6000, 6, 8);
            } catch (eT1) {
              if ((eT1 instanceof RangeError)) {
                telBlocked += 1;
              }
            }
            try {
              reflectedLoadCoprimeBps((-1 * 0), 29, 41);
            } catch (eT2) {
              if ((eT2 instanceof RangeError)) {
                telBlocked += 1;
              }
            }
            try {
              reflectedLoadCoprimeBps(6000, 12817, 12818);
            } catch (eT3) {
              if ((eT3 instanceof RangeError)) {
                telBlocked += 1;
              }
            }
            if (!((telBlocked === 3))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_gear_bus,
            stepBusRev: pubStepBusRev_gear_bus,
            stepBlockFwd: pubStepBlockFwd_gear_bus,
            stepBlockRev: pubStepBlockRev_gear_bus,
            inspectBus: pubInspectBus_gear_bus,
            FRAME_TICKS: FRAME_TICKS,
            INV_CEIL_BPS: INV_CEIL_BPS,
            PILOT_PASS_BPS: PILOT_PASS_BPS,
            FULL_SCALE_INT24: FULL_SCALE_INT24,
            isTurnaroundSeam: isTurnaroundSeam,
            quantizePreloadQ4: quantizePreloadQ4,
            recoverInputs8: recoverInputs8,
            pickFrameGear: pickFrameGear,
            targetGearHysteresis: targetGearHysteresis,
            inferGearFromOpCount: inferGearFromOpCount,
            reflectedLoadBps: reflectedLoadBps,
            isRisingSeam: isRisingSeam,
            reflectedLoadCoprimeBps: reflectedLoadCoprimeBps,
            stepCoprimeGearFwd: stepCoprimeGearFwd,
            stepCoprimeGearRev: stepCoprimeGearRev,
            stepTelescopeFwd: stepTelescopeFwd,
            stepTelescopeRev: stepTelescopeRev,
            stepSynchroRotorTickFwd: stepSynchroRotorTickFwd,
            stepSynchroRotorTickRev: stepSynchroRotorTickRev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepGearFrameFwd,
            stepRev: stepGearFrameRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_synchro_transmission);
    })();

    (function registerCartridgeScope_1() {
      var TX1_PRESETS = [
      {
            "id": "tx_auto_synchro_2x",
            "title": "Auto 4142/1716 Clock-Divided 2:1 Sub-Rotor (6000 -> 1500 bps)",
            "label": "Auto 4142/1716 Clock-Divided 2:1 Sub-Rotor (6000 -> 1500 bps)",
            "spec": {
                  "clutchMode": 1,
                  "baseGearIdx": 0,
                  "prechargeIdx": 1,
                  "loadProfile": 1,
                  "subHarmBlend": 1,
                  "seamStrict": 1
            }
      },
      {
            "id": "tx_heavy_wall_4x",
            "title": "Heavy Slam 4:1 Clock-Divided Sub-Rotor (19000 -> 1187 bps)",
            "label": "Heavy Slam 4:1 Clock-Divided Sub-Rotor (19000 -> 1187 bps)",
            "spec": {
                  "clutchMode": 1,
                  "baseGearIdx": 0,
                  "prechargeIdx": 1,
                  "loadProfile": 2,
                  "subHarmBlend": 2,
                  "seamStrict": 1
            }
      },
      {
            "id": "tx_cold_precharge_soft",
            "title": "Operational Neutral Pre-Charge -> Zero-Click Latch",
            "label": "Operational Neutral Pre-Charge -> Zero-Click Latch",
            "spec": {
                  "clutchMode": 2,
                  "baseGearIdx": 1,
                  "prechargeIdx": 3,
                  "loadProfile": 0,
                  "subHarmBlend": 0,
                  "seamStrict": 0
            }
      },
      {
            "id": "tx_p0_octave_cascade",
            "title": "Zero-Cross Chebyshev H1 <-> H2 <-> H4 Upward Octave Cascade",
            "label": "Zero-Cross Chebyshev H1 <-> H2 <-> H4 Upward Octave Cascade",
            "spec": {
                  "clutchMode": 3,
                  "baseGearIdx": 0,
                  "prechargeIdx": 1,
                  "loadProfile": 2,
                  "subHarmBlend": 3,
                  "seamStrict": 1
            }
      }
];
      var TX1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 110592, "max": 114687}, "clutchMode": {"kind": "int", "min": 0, "max": 3}, "baseGearIdx": {"kind": "int", "min": 0, "max": 3}, "prechargeIdx": {"kind": "int", "min": 0, "max": 3}, "loadProfile": {"kind": "int", "min": 0, "max": 3}, "subHarmBlend": {"kind": "int", "min": 0, "max": 3}, "seamStrict": {"kind": "int", "min": 0, "max": 3}};
      var TX1_UI_SPEC = {
      "socketKind": "synchro_transmission",
      "patchPrefix": "TX1",
      "controls": [
            {
                  "key": "clutchMode",
                  "label": "Clutch & Shift Mode",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Manual Clock-Divided Sub"
                        ],
                        [
                              1,
                              "1: Auto 4142/1716 Sub-Rate"
                        ],
                        [
                              2,
                              "2: Cold Pre-Charge Soft Latch"
                        ],
                        [
                              3,
                              "3: Chebyshev H1/H2/H4/H8 Octave"
                        ]
                  ]
            },
            {
                  "key": "baseGearIdx",
                  "label": "Base Ratio / Octave Tap",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 1:1 Direct / H1"
                        ],
                        [
                              1,
                              "1: 2:1 Sub / 2x H2"
                        ],
                        [
                              2,
                              "2: 4:1 Sub / 4x H4"
                        ],
                        [
                              3,
                              "3: 8:1 Sub / 8x H8"
                        ]
                  ]
            },
            {
                  "key": "prechargeIdx",
                  "label": "Neutral DC Pre-Charge",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Warm Instant Latch"
                        ],
                        [
                              1,
                              "1: 1-Half-Orbit Pre-Charge"
                        ],
                        [
                              2,
                              "2: 4-Half-Orbit Soft Ramp"
                        ],
                        [
                              3,
                              "3: 8-Half-Orbit Heavy Coil"
                        ]
                  ]
            },
            {
                  "key": "loadProfile",
                  "label": "Impedance Load Envelope",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Nominal 1200 bps (1:1)"
                        ],
                        [
                              1,
                              "1: Mid Surge 6000 bps (->2x)"
                        ],
                        [
                              2,
                              "2: Heavy Slam 19000 bps (->4x)"
                        ],
                        [
                              3,
                              "3: Stall Wall 72000 bps (->8x)"
                        ]
                  ]
            },
            {
                  "key": "subHarmBlend",
                  "label": "Prime + Geared Shaft Mix",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Pure Geared / Octave Shaft"
                        ],
                        [
                              1,
                              "1: L01 5858/4142 Prime+Geared"
                        ],
                        [
                              2,
                              "2: P0 Sub/Octave Wall"
                        ],
                        [
                              3,
                              "3: Galois Conjugate Split"
                        ]
                  ]
            },
            {
                  "key": "seamStrict",
                  "label": "Turnaround Seam Window",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Rising Half-Open Only"
                        ],
                        [
                              1,
                              "1: Both Half-Open Zero-Crosses"
                        ],
                        [
                              2,
                              "2: 8-Tick Half-Orbit Frame"
                        ],
                        [
                              3,
                              "3: 4-Quadrant Half-Open Seams"
                        ]
                  ]
            }
      ],
      "title": "TX1 Zero-Cross P0 Synchro-Gearbox"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.synchro_transmission",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.osc_rotor", "dqf.synchro_gear_frame", "dqf.galois_dac"],
        optional: ["dqf.music_core"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "TX1 (110592..114687) 12-bit Chiral16-sealed Zero-Cross P0 Synchro-Gearbox & Chebyshev Octave Cartridge: drives 2:1/4:1/8:1 sub-rates via clock division on a constant-(wQ24, x0Q24) symplectic rotor and 2x/4x/8x upward octaves via Chebyshev H2/H4/H8 tap switching strictly at asymmetric half-open y-rail crossings.",
          in: "12-bit TX1 spec { clutchMode, baseGearIdx, prechargeIdx, loadProfile, subHarmBlend, seamStrict } or TX1 hex wire",
          out: "Chiral16 1-bit self-healing TX1 patch code and zero-click 24-bit stereo synchro-geared wave frame { pcmL, pcmR, shiftCount, minGear, maxGear, maxOnsetJump, peakReflectedBps }",
          rosettaRef: ["KERNEL", "L01", "L02", "L12_EXT_4BAND", "S20", "S21", "S27", "S36", "S38", "S50", "S51"],
          patch: {"prefix": "TX1", "base": 110592, "span": 4096, "fields": [["clutchMode", 2], ["baseGearIdx", 2], ["prechargeIdx", 2], ["loadProfile", 2], ["subHarmBlend", 2], ["seamStrict", 2]]},
          guards: ["Drive 2:1/4:1/8:1 downward sub-rates via clock division on a constant-(wQ24, x0Q24) rotor and 2x/4x/8x upward octaves via Chebyshev H2/H4/H8 taps switched strictly at asymmetric y-rail crossings so the invariant ellipse never deforms mid-note.", "Keep reflected load floor(loadBps / N^2) < 4142 bps across engaged gears (or 8:1 maximum torque clamp) and regulate stereo projection through dqf.galois_dac.", "Enforce disjoint TX1 110592..114687 XX1 keyway with 32/32 MSB-first 1-bit Chiral16 healing (CLASS-34/35/39)."]
        },
        uiSpec: TX1_UI_SPEC,
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var oscPort = ports["dqf.osc_rotor"];
          var gearPort = ports["dqf.synchro_gear_frame"];
          var dacPort = ports["dqf.galois_dac"];
          var _optRef_corePort = null;
          function _getOpt_corePort() {
            if (_optRef_corePort !== null) return _optRef_corePort;
            _optRef_corePort = ports.optional("dqf.music_core");
            return _optRef_corePort;
          }
          var corePort = {
            get: _getOpt_corePort,
            get ops() { var p = _getOpt_corePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_corePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_corePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_corePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_corePort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var SAMPLE_RATE_DEFAULT = 48000;
          var ONE_Q20_TX = 1048576;
          var GEAR_TABLE_4 = [1, 2, 4, 8];
          var LOAD_PEAK_TABLE_4 = [1200, 6000, 19000, 72000];
          var PRECHARGE_SEAMS_4 = [0, 1, 4, 8];
          var rawTX1Codec = DQF.createXx1Codec({
            prefix: "TX1",
            base: 110592,
            span: 4096,
            xorMask16: 59741,
            fields: [["clutchMode", 2], ["baseGearIdx", 2], ["prechargeIdx", 2], ["loadProfile", 2], ["subHarmBlend", 2], ["seamStrict", 2]],
            defaults: {"clutchMode": 1, "baseGearIdx": 0, "prechargeIdx": 1, "loadProfile": 1, "subHarmBlend": 1, "seamStrict": 1},
            presets: TX1_PRESETS
          });
          function encodeTX1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "TX1.encode");
              if (n < 110592 || n > 114687) {
                throw new RangeError("TX1.encode: code " + n + " outside [110592..114687] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawTX1Codec.encode(TX1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("TX1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.synchro_transmission", input, "TX1_SPEC", TX1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawTX1Codec.encode(input);
          }
          function unpackAndHealTX1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("TX1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "TX1" || trimmed.length !== 11) {
              throw new RangeError("TX1.unpackAndHealPatchHex: invalid TX1 prefix or frame length (CLASS-35/39).");
            }
            return rawTX1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeTX1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealTX1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "TX1.decode");
            if (c < 110592 || c > 114687) {
              throw new RangeError("TX1.decode: code " + c + " outside [110592..114687] (CLASS-35).");
            }
            return rawTX1Codec.decode(c);
          }
          function packTX1HexStrict(specOrCode) {
            return rawTX1Codec.packPatchHex(encodeTX1Strict(specOrCode));
          }
          function encodeTx12(specOrCode) {
            /* @dqf:L912 [= MESH] */
            return encodeTX1Strict(specOrCode);
          }
          function decodeTx12(codeOrHex) {
            /* @dqf:L916 [= MESH] */
            return decodeTX1Strict(codeOrHex);
          }
          function reflectedLoadCoprimeBps(loadBpsIn, pTeethIn, qTeethIn) {
            /* @dqf:L920 [% LEVER] */
            return gearPort.ops.reflectedLoadCoprimeBps(loadBpsIn, pTeethIn, qTeethIn);
          }
          function stepCoprimeGearFwd(remIn, pTeethIn, qTeethIn) {
            /* @dqf:L924 [+ TORQUE] */
            return gearPort.ops.stepCoprimeGearFwd(remIn, pTeethIn, qTeethIn);
          }
          function stepCoprimeGearRev(remNextIn, pTeethIn, qTeethIn) {
            /* @dqf:L928 [+ TORQUE] */
            return gearPort.ops.stepCoprimeGearRev(remNextIn, pTeethIn, qTeethIn);
          }
          function stepTelescopeFwd(stateIn) {
            /* @dqf:L932 [+ TORQUE] */
            return gearPort.ops.stepTelescopeFwd(stateIn);
          }
          function stepTelescopeRev(stateNext) {
            /* @dqf:L936 [+ TORQUE] */
            return gearPort.ops.stepTelescopeRev(stateNext);
          }
          function loadEnvelopeAtSample(spec, idx, total) {
            /* @dqf:L940 [= MESH] */
            var peakLoad = LOAD_PEAK_TABLE_4[spec.loadProfile];
            if ((spec.clutchMode === 3)) {
              var qtr = Math.max(1, cleanZero(Math.trunc((total) / 4)));
              var sec = truncDivV3(idx, qtr);
              if ((sec === 0)) {
                return 1200;
              }
              if ((sec === 1)) {
                return 6000;
              }
              if ((sec === 2)) {
                return 19000;
              }
              return peakLoad;
            }
            var third = Math.max(1, cleanZero(Math.trunc((total) / 3)));
            if ((idx < third)) {
              return 1200;
            }
            if ((idx < (2 * third))) {
              return peakLoad;
            }
            return 1200;
          }
          function evalChebyshevOctaveSin(yCur, cQ20, octMult) {
            /* @dqf:L958 [= MESH] */
            if ((octMult <= 1)) {
              return yCur;
            }
            var u0 = ONE_Q20_TX;
            var u1 = (2 * cQ20);
            if ((octMult === 2)) {
              return truncDivV3((yCur * u1), ONE_Q20_TX);
            }
            var uPrev = u0;
            var uCur = u1;
            var targetIdx = ((octMult === 4) ? 3 : 7);
            for (var k = 2; k <= targetIdx; k++) {
              var uNext = (truncDivV3(((2 * cQ20) * uCur), ONE_Q20_TX) - uPrev);
              uPrev = uCur;
              uCur = uNext;
            }
            return truncDivV3((yCur * uCur), ONE_Q20_TX);
          }
          function renderSynchroWaveInt24(specOrCode, freqTenthsIn, nSamplesIn) {
            /* @dqf:L980 [+ TORQUE] */
            var spec = ((((typeof (specOrCode)) === "number") || ((typeof (specOrCode)) === "string")) ? decodeTX1Strict(specOrCode) : decodeTX1Strict(encodeTX1Strict(specOrCode)));
            var fT = clampIntV3(assertSafeNonNegZeroInt(freqTenthsIn, "TX1.freqTenths"), 200, 48000);
            var n = clampIntV3(assertSafeNonNegZeroInt(nSamplesIn, "TX1.nSamples"), 64, 96000);
            var ratioNum = fT;
            var ratioDen = (SAMPLE_RATE_DEFAULT * 10);
            if (((corePort && corePort.ops) && ((typeof (corePort.ops.hzTenthsToTickRatio)) === "function"))) {
              var rCmd = corePort.ops.hzTenthsToTickRatio(fT, SAMPLE_RATE_DEFAULT);
              ratioNum = rCmd.ratioNum;
              ratioDen = rCmd.ratioDen;
            }
            var reg = oscPort.ops.createRotorReg({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": ratioNum, "ratioDen": ratioDen });
            var subReg = oscPort.ops.createRotorReg({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": ratioNum, "ratioDen": ratioDen });
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            var needSeams = PRECHARGE_SEAMS_4[spec.prechargeIdx];
            if (((spec.clutchMode === 0) && (spec.prechargeIdx === 0))) {
              needSeams = 0;
            }
            var seenSeams = 0;
            var clutch = ((needSeams === 0) ? 1 : 0);
            var curGear = GEAR_TABLE_4[spec.baseGearIdx];
            var minGear = curGear;
            var maxGear = curGear;
            var shiftCount = 0;
            var subTickPhase = 0;
            var prevSubY = subReg[3];
            var curSubY = subReg[3];
            var curSubX = subReg[2];
            var prevY = reg[3];
            var prevX = reg[2];
            var prevOutA = 0;
            var maxOnsetJump = 0;
            var peakReflected = 0;
            for (var i = 0; i < n; i++) {
              var xBefore = reg[2];
              var yBefore = reg[3];
              oscPort.ops.stepRotorFwdInto(reg);
              var curX = reg[2];
              var curY = reg[3];
              var isRise = ((prevY < 0) && (curY >= 0));
              var isBoth = gearPort.ops.isTurnaroundSeam(prevY, curY);
              var isQuad = (isBoth || gearPort.ops.isTurnaroundSeam(prevX, curX));
              var primeSeam = ((spec.seamStrict === 0) ? isRise : ((spec.seamStrict === 3) ? isQuad : isBoth));
              if (primeSeam) {
                seenSeams += 1;
                if ((seenSeams >= needSeams)) {
                  clutch = 1;
                }
                if (((clutch === 1) && (spec.clutchMode === 3))) {
                  var loadOct = loadEnvelopeAtSample(spec, i, n);
                  var nextOct = gearPort.ops.targetGearHysteresis(loadOct, curGear);
                  if ((nextOct !== curGear)) {
                    shiftCount += 1;
                    curGear = nextOct;
                    if ((curGear < minGear)) {
                      minGear = curGear;
                    }
                    if ((curGear > maxGear)) {
                      maxGear = curGear;
                    }
                  }
                  var zRefOct = gearPort.ops.reflectedLoadBps(loadOct, curGear);
                  if ((zRefOct > peakReflected)) {
                    peakReflected = zRefOct;
                  }
                }
              }
              prevY = curY;
              prevX = curX;
              var cQ20 = clampIntV3(truncDivV3(((xBefore + curX) * ONE_Q20_TX), (2 * reg[1])), (-ONE_Q20_TX), ONE_Q20_TX);
              var primeA = cleanZero(Math.trunc((yBefore) / 5));
              var primeB = cleanZero(Math.trunc((curX) / 8));
              var gearedA = 0;
              var gearedB = 0;
              if ((clutch === 1)) {
                if ((spec.clutchMode === 3)) {
                  var chebY = evalChebyshevOctaveSin(yBefore, cQ20, curGear);
                  gearedA = cleanZero(Math.trunc((chebY) / 5));
                  gearedB = cleanZero(Math.trunc((curX) / 8));
                } else {
                  subTickPhase += 1;
                  if ((subTickPhase >= curGear)) {
                    subTickPhase = 0;
                    var subYBefore = subReg[3];
                    oscPort.ops.stepRotorFwdInto(subReg);
                    prevSubY = subYBefore;
                    curSubY = subReg[3];
                    curSubX = subReg[2];
                    var subSeam = ((spec.seamStrict === 0) ? ((prevSubY < 0) && (curSubY >= 0)) : gearPort.ops.isTurnaroundSeam(prevSubY, curSubY));
                    if (subSeam) {
                      var loadSub = loadEnvelopeAtSample(spec, i, n);
                      var nextSubG = (((spec.clutchMode === 0) || (spec.clutchMode === 2)) ? GEAR_TABLE_4[spec.baseGearIdx] : gearPort.ops.targetGearHysteresis(loadSub, curGear));
                      if ((nextSubG !== curGear)) {
                        shiftCount += 1;
                        curGear = nextSubG;
                        if ((curGear < minGear)) {
                          minGear = curGear;
                        }
                        if ((curGear > maxGear)) {
                          maxGear = curGear;
                        }
                      }
                      var zRefSub = gearPort.ops.reflectedLoadBps(loadSub, curGear);
                      if ((zRefSub > peakReflected)) {
                        peakReflected = zRefSub;
                      }
                    }
                  }
                  var interpSubY = ((curGear <= 1) ? curSubY : (prevSubY + truncDivV3(((curSubY - prevSubY) * (subTickPhase + 1)), curGear)));
                  gearedA = cleanZero(Math.trunc((interpSubY) / 5));
                  gearedB = truncDivV3(curSubX, (8 * curGear));
                }
              }
              var outA = 0;
              var outB = 0;
              if ((clutch === 1)) {
                if ((spec.subHarmBlend === 0)) {
                  outA = (((spec.clutchMode !== 3) && (curGear === 1)) ? primeA : gearedA);
                  outB = gearedB;
                } else if ((spec.subHarmBlend === 1)) {
                  outA = cleanZero(Math.trunc((((primeA * ROSETTA_L01_UNITY_BPS4[0]) + (gearedA * (10000 - ROSETTA_L01_UNITY_BPS4[0])))) / 10000));
                  outB = gearedB;
                } else if ((spec.subHarmBlend === 2)) {
                  outA = cleanZero(Math.trunc((((primeA * 4142) + (gearedA * 5858))) / 10000));
                  outB = cleanZero(Math.trunc(((primeB + gearedB)) / 2));
                } else {
                  outA = primeA;
                  outB = cleanZero(Math.trunc((gearedA) / 2));
                }
              }
              if ((i < 64)) {
                var jmp = Math.abs((outA - prevOutA));
                if ((jmp > maxOnsetJump)) {
                  maxOnsetJump = jmp;
                }
              }
              prevOutA = outA;
              railA[i] = cleanZero(outA);
              railB[i] = cleanZero(outB);
            }
            var widthQ10 = ((spec.subHarmBlend === 3) ? 768 : 480);
            var dacOut = dacPort.encode({ "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": widthQ10, "fadeInSamples": 0, "fadeOutSamples": 128, "quadOrbit": 0 });
            return { "code": spec.code, "patchHex": packTX1HexStrict(spec), "pcmL": dacOut.pcmL, "pcmR": dacOut.pcmR, "railA": railA, "railB": railB, "shiftCount": shiftCount, "minGear": minGear, "maxGear": maxGear, "maxOnsetJump": maxOnsetJump, "peakReflectedBps": peakReflected, "galoisExact": dacOut.galoisExact, "peakInt24": dacOut.peakInt24 };
          }
          function verifyCompiledBrick() {
            if (!rawTX1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeTX1Strict(114688); },
              function () { decodeTX1Strict((110592 * 2 + 1) / 2); },
              function () { decodeTX1Strict(-1 * 0); },
              function () { unpackAndHealTX1Strict("ZZ900000000"); },
              function () { encodeTX1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var c0 = encodeTx12(TX1_PRESETS[0].spec);
            if (!(((c0 >= 110592) && (c0 <= 114687)))) return false;
            var d0 = decodeTx12(c0);
            if (!((((d0.code === c0) && (d0.clutchMode === 1)) && (d0.loadProfile === 1)))) return false;
            var hx = packTX1HexStrict(d0);
            var hl = unpackAndHealTX1Strict(hx);
            if (!(((hl.code === c0) && (!hl.healed)))) return false;
            var wAuto = renderSynchroWaveInt24(c0, 2200, 12000);
            if (!(((((wAuto.shiftCount >= 2) && (wAuto.maxGear === 2)) && (wAuto.peakReflectedBps < 4142)) && (wAuto.galoisExact === 1)))) return false;
            var cCheb = encodeTx12({ "clutchMode": 3, "baseGearIdx": 0, "prechargeIdx": 1, "loadProfile": 3, "subHarmBlend": 0, "seamStrict": 1 });
            var wCheb = renderSynchroWaveInt24(cCheb, 2200, 12000);
            if (!(((((wCheb.shiftCount >= 3) && (wCheb.maxGear === 8)) && (wCheb.galoisExact === 1)) && (wCheb.peakInt24 > 100000)))) return false;
            var cCold = encodeTx12({ "clutchMode": 2, "baseGearIdx": 1, "prechargeIdx": 2, "loadProfile": 0, "subHarmBlend": 0, "seamStrict": 0 });
            var wCold = renderSynchroWaveInt24(cCold, 2200, 6000);
            if (!((((wCold.railA[0] === 0) && (wCold.maxOnsetJump === 0)) && (wCold.peakInt24 > 100000)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            TX1_BASE: 110592,
            TX1_SPAN: 4096,
            DATUM_CODE: encodeTX1Strict(TX1_PRESETS[0].spec),
            PRESETS: TX1_PRESETS,
            packPatchHex: packTX1HexStrict,
            unpackAndHealPatchHex: unpackAndHealTX1Strict,
            getPresetById: rawTX1Codec.getPresetById,
            TX_PRESETS_4: TX1_PRESETS,
            encodeTx12: encodeTx12,
            decodeTx12: decodeTx12,
            reflectedLoadCoprimeBps: reflectedLoadCoprimeBps,
            stepCoprimeGearFwd: stepCoprimeGearFwd,
            stepCoprimeGearRev: stepCoprimeGearRev,
            stepTelescopeFwd: stepTelescopeFwd,
            stepTelescopeRev: stepTelescopeRev,
            evalChebyshevOctaveSin: evalChebyshevOctaveSin,
            renderSynchroWaveInt24: renderSynchroWaveInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeTX1Strict(TX1_PRESETS[0].spec); },
            encode: encodeTX1Strict,
            decode: decodeTX1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_synchro_transmission);
    })();

    return DQF;
  }

  install_synchro_transmission._dqfInstallId = "install_synchro_transmission";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_synchro_transmission);
  }
  if (root && root.DQF) {
    root.DQF.install_synchro_transmission = install_synchro_transmission;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_synchro_transmission: install_synchro_transmission };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
