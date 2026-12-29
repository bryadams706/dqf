/* @dqf-generated-from src/dqf/rosetta_atoms.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/rosetta_atoms.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/rosetta_atoms.cart.dqf
 * Bricks (5): dqf.osc_rotor, dqf.env_s20, dqf.air_s17, dqf.orbit_couple, dqf.galois_dac
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_rosetta_atoms(DQF) {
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
        id: "dqf.osc_rotor",
        kind: "stepper",
        requires: ["z2.p0_quadrature"],
        pins: { in: "rotor_state_frame", out: "rotor_state_frame" },
        doc: {
          summary: "Layer-0A domain-blind [S27] + [S36] + [S38] Q24 0-LUT reversible symplectic quadrature rotor (det == 1, tuned strictly by dimensionless integer periodicity ratioNum : ratioDen, Chebyshev standing-wave harmonics).",
          in: "ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y } on stepFwd/stepRev; ROTOR_RATIO_CMD { frameTag: 'ROTOR_RATIO_CMD', ratioNum, ratioDen } on ops.tuneRotor",
          out: "Bijective ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y, sinQ24, cosQ24 } with stepRev(stepFwd(s)) === s",
          rosettaRef: ["KERNEL", "S27", "S36", "S38"],
          guards: ["Bootstrap all 13 dyadic half-angles (pi/2 down to pi/8192) strictly via [S36] Tsirelson_L02 + isqrt53 with 0 KB LUT and 0 Math.sin/Math.cos.", "Accept ONLY dimensionless integer tick ratios { ratioNum, ratioDen } (0 < 2*ratioNum < ratioDen); reject all domain-skin nouns (Hz, rate, pitch, tempo) via DQF.assertOrbitalPort (CLASS-39/40).", "Maintain Q24 (16,777,216) internal rotor precision (wQ24 * y <= 2^49 << 2^53 - 1) so long-period orbits keep phase drift below 2/100 cent."]
        },
        datum: function () { return {"frameTag": "ROTOR_STATE", "wQ24": 967123, "x0Q24": 16770244, "x": 16770244, "y": 0, "sinQ24": 0, "cosQ24": 16777216}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.rotor_s27_chamber` (alias: `s27_bus`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_S27_BUS_R = 54794158;
          var CHAMBER_S27_BUS_MAX = 109588316;
          var CHAMBER_S27_BUS_FUSE = 4294967295;
          function orbFwd_s27_bus_0_shear(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wx = bus[inOff + 0];
            var Wy = bus[inOff + 1];
            var WkQ24 = bus[inOff + 2];
            if (Wx === 4294967295 || Wx > 109588316 || Wy === 4294967295 || Wy > 109588316 || WkQ24 === 4294967295 || WkQ24 > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            if (!((((WkQ24 >= (R - 33554176)) && (WkQ24 <= (R + 33554176))) && (((Wx - floorDivPow2V3(((Wy - R) * (WkQ24 - R)), 16777216)) >= 0) && ((Wx - floorDivPow2V3(((Wy - R) * (WkQ24 - R)), 16777216)) <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var _o0 = (Wx - floorDivPow2V3(((Wy - R) * (WkQ24 - R)), 16777216));
            var _o1 = Wy;
            var _o2 = WkQ24;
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
          function orbRev_s27_bus_0_shear(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WxOut = bus[outOff + 0];
            var WyOut = bus[outOff + 1];
            var WkOut = bus[outOff + 2];
            if (WxOut === 4294967295 || WxOut > 109588316 || WyOut === 4294967295 || WyOut > 109588316 || WkOut === 4294967295 || WkOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            if (!((((WkOut >= (R - 33554176)) && (WkOut <= (R + 33554176))) && (((WxOut + floorDivPow2V3(((WyOut - R) * (WkOut - R)), 16777216)) >= 0) && ((WxOut + floorDivPow2V3(((WyOut - R) * (WkOut - R)), 16777216)) <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var _i0 = (WxOut + floorDivPow2V3(((WyOut - R) * (WkOut - R)), 16777216));
            var _i1 = WyOut;
            var _i2 = WkOut;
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
          function latchTailFuseFwd_s27_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_s27_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_s27_bus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.osc_rotor.s27_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s27_bus(ch, 1);
                throw new RangeError("dqf.osc_rotor.s27_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s27_bus_0_shear(bus, 0, 3)) {
              latchTailFuseFwd_s27_bus(ch, 1);
              throw new RangeError("dqf.osc_rotor.s27_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage shear (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_s27_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.osc_rotor.s27_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s27_bus(ch, 0);
                throw new RangeError("dqf.osc_rotor.s27_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s27_bus_0_shear(bus, 3, 0)) {
              latchHeadFuseRev_s27_bus(ch, 0);
              throw new RangeError("dqf.osc_rotor.s27_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage shear (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_s27_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.osc_rotor.s27_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s27_bus(ch, 1);
                throw new RangeError("dqf.osc_rotor.s27_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_s27_bus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_s27_bus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.osc_rotor.s27_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s27_bus(ch, 0);
                throw new RangeError("dqf.osc_rotor.s27_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_s27_bus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_s27_bus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.osc_rotor.s27_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.osc_rotor.s27_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s27_bus(ch, 1);
                throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s27_bus_0_shear(bus, 0, 3)) {
                latchTailFuseFwd_s27_bus(ch, 1);
                throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage shear (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s27_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.osc_rotor.s27_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.osc_rotor.s27_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s27_bus(ch, 0);
                throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s27_bus_0_shear(bus, 3, 0)) {
                latchHeadFuseRev_s27_bus(ch, 0);
                throw new RangeError("dqf.osc_rotor.s27_bus.stepBlockRev: [!] BREAKER fuse tripped at stage shear (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s27_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.rotor_s27_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158))] },
            { stage: "shear", raw: [bus[3], bus[4], bus[5]], delta: [(bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158))] }
              ]
            };
          }
      
          function createChamber_s27_bus() {
            var bus = new Uint32Array(6);
            for (var bi = 0; bi < 6; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_s27_bus,
              stepBusRev: pubStepBusRev_s27_bus,
              stepSignedFwd: pubStepSignedFwd_s27_bus,
              stepSignedRev: pubStepSignedRev_s27_bus,
              stepBlockFwd: pubStepBlockFwd_s27_bus,
              stepBlockRev: pubStepBlockRev_s27_bus,
              inspectBus: pubInspectBus_s27_bus
            };
          }
          function pubStepBusFwd_s27_bus(uIn) { return stepBusFwd_s27_bus(chamber_s27_bus, uIn); }
          function pubStepBusRev_s27_bus(uOut) { return stepBusRev_s27_bus(chamber_s27_bus, uOut); }
          function pubStepSignedFwd_s27_bus(sIn) { return stepSignedFwd_s27_bus(chamber_s27_bus, sIn); }
          function pubStepSignedRev_s27_bus(sOut) { return stepSignedRev_s27_bus(chamber_s27_bus, sOut); }
          function pubStepBlockFwd_s27_bus(inB, outB, nf) { return stepBlockFwd_s27_bus(chamber_s27_bus, inB, outB, nf); }
          function pubStepBlockRev_s27_bus(outB, inB, nf) { return stepBlockRev_s27_bus(chamber_s27_bus, outB, inB, nf); }
          function pubInspectBus_s27_bus() { return inspectBus_s27_bus(chamber_s27_bus); }
          var chamber_s27_bus = createChamber_s27_bus();
          var z2Port = ports["z2.p0_quadrature"];
          var ONE_Q24 = 16777216;
          var ONE_Q20 = 1048576;
          var ONE_Q10 = 1024;
          var Q26_BOOT = 67108864;
          var HALF_Q26 = 33554432;
          var ROTOR_CHAMBER_SAFE = 18000000;
          var ROTOR_SCRATCH3 = new Int32Array([0, 0, 0]);
          var DYAD_STATE = {"ready": 0, "cos26": [], "sin26": []};
          var SCHEMA_ROTOR_RATIO_CMD = {"ratioNum": {"kind": "int", "min": 1, "max": 67108863, "required": true}, "ratioDen": {"kind": "int", "min": 3, "max": 134217726, "required": true}};
          var SCHEMA_ROTOR_STATE = {"wQ24": {"kind": "int", "min": 4, "max": 33554176, "required": true}, "x0Q24": {"kind": "int", "min": 1048576, "max": 16777216, "required": true}, "x": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}, "y": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}, "sinQ24": {"kind": "int", "min": -67108864, "max": 67108864}, "cosQ24": {"kind": "int", "min": -16777216, "max": 16777216}};
          function floorDivPow2(num, scalePow2) {
            /* @dqf:L66 [% LEVER] */
            return floorDivPow2V3(num, scalePow2);
          }
          function gcdPosInt(aIn, bIn) {
            /* @dqf:L72 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc((aIn || 0))));
            var b = Math.abs(cleanZero(Math.trunc((bIn || 0))));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.osc_rotor: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return ((a > 0) ? a : 1);
          }
          function ensureS36HalfAngles(dummy) {
            /* @dqf:L85 [= MESH] */
            if ((DYAD_STATE.ready === 1)) {
              return DYAD_STATE;
            }
            var z2Ops = z2Port.ops;
            var cosArr = new Int32Array(15);
            var sinArr = new Int32Array(15);
            var c26 = 0;
            var s26 = Q26_BOOT;
            cosArr[2] = 0;
            sinArr[2] = Q26_BOOT;
            for (var m = 3; m <= 14; m++) {
              var xIn = (HALF_Q26 * (Q26_BOOT + c26));
              var r = ((xIn <= 0) ? 0 : z2Ops.isqrt53(xIn));
              if (((xIn > 0) && ((xIn - (r * r)) > r))) {
                r += 1;
              }
              var nc = r;
              var ns = truncDivV3(((s26 * Q26_BOOT) + nc), (2 * nc));
              c26 = nc;
              s26 = ns;
              cosArr[m] = nc;
              sinArr[m] = ns;
            }
            DYAD_STATE.cos26 = cosArr;
            DYAD_STATE.sin26 = sinArr;
            DYAD_STATE.ready = 1;
            return DYAD_STATE;
          }
          function projectCosQ24(wQ24, x0Q24, xCur, yCur) {
            /* @dqf:L117 [= MESH] */
            var xNext = (xCur - floorDivPow2V3((wQ24 * yCur), ONE_Q24));
            var denom = (2 * Math.max(1024, x0Q24));
            return clampIntV3(truncDivV3(((xCur + xNext) * ONE_Q24), denom), (-ONE_Q24), ONE_Q24);
          }
          function tuneRotor(cmdOrRatioNum, optRatioDen) {
            /* @dqf:L125 [| interface] */
            var dyad = ensureS36HalfAngles(0);
            var cmdFrame = null;
            if ((cmdOrRatioNum && ((typeof (cmdOrRatioNum)) === "object"))) {
              cmdFrame = cmdOrRatioNum;
            } else {
              cmdFrame = { "frameTag": "ROTOR_RATIO_CMD", "ratioNum": cmdOrRatioNum, "ratioDen": optRatioDen };
            }
            assertOrbitalPort("dqf.osc_rotor", cmdFrame, "ROTOR_RATIO_CMD", SCHEMA_ROTOR_RATIO_CMD);
            var rNum = cmdFrame.ratioNum;
            var rDen = cmdFrame.ratioDen;
            if (((2 * rNum) >= rDen)) {
              throw new RangeError((((("SISO Orbital Port Gate at 'dqf.osc_rotor': 2*ratioNum (" + (2 * rNum)) + ") >= ratioDen (") + rDen) + ") violates half-turn periodicity bound (CLASS-39/40)."));
            }
            var g = gcdPosInt(rNum, rDen);
            var p = truncDivV3(rNum, g);
            var q = truncDivV3(rDen, g);
            var units22 = truncDivV3(((p * 8388608) + cleanZero(Math.trunc((q) / 2))), q);
            if (((units22 < 2) || (units22 > 4192256))) {
              throw new RangeError((((((("SISO Orbital Port Gate at 'dqf.osc_rotor': dyadic angle units22=" + units22) + " out of [2..4192256] for ratio ") + p) + ":") + q) + " (CLASS-39/40)."));
            }
            var coarse12 = (((units22) >>> 0) >>> (10));
            var frac10 = (units22 & 1023);
            var c26 = Q26_BOOT;
            var s26 = 0;
            for (var b = 0; b < 12; b++) {
              if ((((((coarse12) >>> 0) >>> (b)) & 1) !== 0)) {
                var idx = (14 - b);
                var cm = dyad.cos26[idx];
                var sm = dyad.sin26[idx];
                var c24Tmp = cleanZero(Math.trunc(((c26 + 2)) / 4));
                var s24Tmp = cleanZero(Math.trunc(((s26 + 2)) / 4));
                var nc26 = truncDivV3((((c24Tmp * cm) - (s24Tmp * sm)) + 8388608), ONE_Q24);
                var ns26 = truncDivV3((((c24Tmp * sm) + (s24Tmp * cm)) + 8388608), ONE_Q24);
                c26 = nc26;
                s26 = ns26;
              }
            }
            if ((frac10 > 0)) {
              var dSin26 = cleanZero(Math.trunc((((dyad.sin26[14] * frac10) + 512)) / 1024));
              var c24F = cleanZero(Math.trunc(((c26 + 2)) / 4));
              var s24F = cleanZero(Math.trunc(((s26 + 2)) / 4));
              c26 = (c26 - truncDivV3((s24F * dSin26), ONE_Q24));
              s26 = (s26 + truncDivV3((c24F * dSin26), ONE_Q24));
            }
            var x0Q24 = clampIntV3(cleanZero(Math.trunc(((c26 + 2)) / 4)), 1048576, ONE_Q24);
            var wQ24 = clampIntV3(cleanZero(Math.trunc(((s26 + 1)) / 2)), 4, ((ONE_Q24 * 2) - 256));
            return { "frameTag": "ROTOR_STATE", "wQ24": wQ24, "x0Q24": x0Q24, "x": x0Q24, "y": 0, "sinQ24": 0, "cosQ24": ONE_Q24 };
          }
          function createRotorReg(cmdOrRatioNum, optRatioDen) {
            /* @dqf:L193 [= MESH] */
            var st = tuneRotor(cmdOrRatioNum, optRatioDen);
            var reg = new Int32Array(6);
            reg[0] = st.wQ24;
            reg[1] = st.x0Q24;
            reg[2] = st.x;
            reg[3] = st.y;
            reg[4] = st.sinQ24;
            reg[5] = st.cosQ24;
            return reg;
          }
          function stepRotorShearPairFwd(xp, yc, w) {
            /* @dqf:L207 [+ TORQUE] */
            var xn = 0;
            var yn = 0;
            if (((((w >= 4) && (w <= 33554176)) && (Math.abs(xp) <= ROTOR_CHAMBER_SAFE)) && (Math.abs(yc) <= ROTOR_CHAMBER_SAFE))) {
              ROTOR_SCRATCH3[0] = xp;
              ROTOR_SCRATCH3[1] = yc;
              ROTOR_SCRATCH3[2] = w;
              stepBlockFwd_s27_bus(chamber_s27_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);
              xn = ROTOR_SCRATCH3[0];
              if ((Math.abs(xn) <= ROTOR_CHAMBER_SAFE)) {
                ROTOR_SCRATCH3[0] = yc;
                ROTOR_SCRATCH3[1] = xn;
                ROTOR_SCRATCH3[2] = w;
                stepBlockRev_s27_bus(chamber_s27_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);
                yn = ROTOR_SCRATCH3[0];
              } else {
                yn = cleanZero((yc + floorDivPow2V3((w * xn), ONE_Q24)));
              }
            } else {
              xn = cleanZero((xp - floorDivPow2V3((w * yc), ONE_Q24)));
              yn = cleanZero((yc + floorDivPow2V3((w * xn), ONE_Q24)));
            }
            return [xn, yn];
          }
          function stepRotorShearPairRev(xc, yc, w) {
            /* @dqf:L234 [+ TORQUE] */
            var yp = 0;
            var xp = 0;
            if (((((w >= 4) && (w <= 33554176)) && (Math.abs(xc) <= ROTOR_CHAMBER_SAFE)) && (Math.abs(yc) <= ROTOR_CHAMBER_SAFE))) {
              ROTOR_SCRATCH3[0] = yc;
              ROTOR_SCRATCH3[1] = xc;
              ROTOR_SCRATCH3[2] = w;
              stepBlockFwd_s27_bus(chamber_s27_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);
              yp = ROTOR_SCRATCH3[0];
              if ((Math.abs(yp) <= ROTOR_CHAMBER_SAFE)) {
                ROTOR_SCRATCH3[0] = xc;
                ROTOR_SCRATCH3[1] = yp;
                ROTOR_SCRATCH3[2] = w;
                stepBlockRev_s27_bus(chamber_s27_bus, ROTOR_SCRATCH3, ROTOR_SCRATCH3, 1);
                xp = ROTOR_SCRATCH3[0];
              } else {
                xp = cleanZero((xc + floorDivPow2V3((w * yp), ONE_Q24)));
              }
            } else {
              yp = cleanZero((yc - floorDivPow2V3((w * xc), ONE_Q24)));
              xp = cleanZero((xc + floorDivPow2V3((w * yp), ONE_Q24)));
            }
            return [xp, yp];
          }
          function stepRotorBlockFwd(buf3xN, nFrames) {
            /* @dqf:L261 [+ TORQUE] */
            return stepBlockFwd_s27_bus(chamber_s27_bus, buf3xN, buf3xN, nFrames);
          }
          function stepRotorBlockRev(buf3xN, nFrames) {
            /* @dqf:L265 [+ TORQUE] */
            return stepBlockRev_s27_bus(chamber_s27_bus, buf3xN, buf3xN, nFrames);
          }
          function stepRotorFwdInto(reg6) {
            /* @dqf:L269 [+ TORQUE] */
            var w = reg6[0];
            var x0 = reg6[1];
            var pair = stepRotorShearPairFwd(reg6[2], reg6[3], w);
            var xn = pair[0];
            var yn = pair[1];
            reg6[2] = xn;
            reg6[3] = yn;
            reg6[4] = yn;
            reg6[5] = projectCosQ24(w, x0, xn, yn);
            return reg6;
          }
          function stepRotorRevInto(reg6) {
            /* @dqf:L284 [+ TORQUE] */
            var w = reg6[0];
            var x0 = reg6[1];
            var pair = stepRotorShearPairRev(reg6[2], reg6[3], w);
            var xp = pair[0];
            var yp = pair[1];
            reg6[2] = xp;
            reg6[3] = yp;
            reg6[4] = yp;
            reg6[5] = projectCosQ24(w, x0, xp, yp);
            return reg6;
          }
          function evalChebyshevHarmonicsQ20Into(reg6, weightsQ10, maxHarmIn, outPair2) {
            /* @dqf:L299 [= MESH] */
            var sinQ20 = floorDivPow2V3(reg6[4], 16);
            var cosQ20 = floorDivPow2V3(reg6[5], 16);
            var limH = clampIntV3(maxHarmIn, 1, (weightsQ10 ? weightsQ10.length : 1));
            var w0 = ((weightsQ10 && (weightsQ10.length > 0)) ? weightsQ10[0] : ONE_Q10);
            var sumA = truncDivV3((sinQ20 * w0), ONE_Q10);
            var sumB = truncDivV3((cosQ20 * w0), ONE_Q10);
            if ((limH >= 2)) {
              var uPrev = ONE_Q20;
              var uCur = (2 * cosQ20);
              for (var h = 2; h <= limH; h++) {
                var sinH = truncDivV3((sinQ20 * uCur), ONE_Q20);
                var wh = weightsQ10[(h - 1)];
                if ((wh !== 0)) {
                  var term = truncDivV3((sinH * wh), ONE_Q10);
                  sumA += term;
                  if (((h & 1) === 0)) {
                    sumB += term;
                  } else {
                    sumB -= term;
                  }
                }
                if ((h < limH)) {
                  var uNext = (truncDivV3(((2 * cosQ20) * uCur), ONE_Q20) - uPrev);
                  uPrev = uCur;
                  uCur = uNext;
                }
              }
            }
            outPair2[0] = cleanZero(sumA);
            outPair2[1] = cleanZero(sumB);
            return outPair2;
          }
          function stepRotorFrameFwd(stateIn) {
            assertOrbitalPort("dqf.osc_rotor", stateIn, "ROTOR_STATE", SCHEMA_ROTOR_STATE);
            /* @dqf:L335 [+ TORQUE] */
            var sx = cleanZero(stateIn.x);
            var sy = cleanZero(stateIn.y);
            var pair = stepRotorShearPairFwd(sx, sy, stateIn.wQ24);
            var xn = pair[0];
            var yn = pair[1];
            return { "frameTag": "ROTOR_STATE", "wQ24": stateIn.wQ24, "x0Q24": stateIn.x0Q24, "x": xn, "y": yn, "sinQ24": yn, "cosQ24": projectCosQ24(stateIn.wQ24, stateIn.x0Q24, xn, yn) };
          }
          function stepRotorFrameRev(stateIn) {
            assertOrbitalPort("dqf.osc_rotor", stateIn, "ROTOR_STATE", SCHEMA_ROTOR_STATE);
            /* @dqf:L354 [+ TORQUE] */
            var sx = cleanZero(stateIn.x);
            var sy = cleanZero(stateIn.y);
            var pair = stepRotorShearPairRev(sx, sy, stateIn.wQ24);
            var xp = pair[0];
            var yp = pair[1];
            return { "frameTag": "ROTOR_STATE", "wQ24": stateIn.wQ24, "x0Q24": stateIn.x0Q24, "x": xp, "y": yp, "sinQ24": yp, "cosQ24": projectCosQ24(stateIn.wQ24, stateIn.x0Q24, xp, yp) };
          }
          function verifyCompiledBrick() {
            var dChamber_s27_bus = chamber_s27_bus.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_s27_bus = chamber_s27_bus.stepBusRev(dChamber_s27_bus);
            if (!DQF.deepEq(bChamber_s27_bus, [54794158, 54794158, 54794158])) return false;
            var threwFuse_s27_bus = false;
            try { chamber_s27_bus.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_s27_bus = ef instanceof RangeError; }
            if (!threwFuse_s27_bus || chamber_s27_bus.inspectBus().tripped !== 1) return false;
            var shearFwd = stepSignedFwd_s27_bus(chamber_s27_bus, [16770244, 200000, 967123]);
            var shearRev = stepSignedRev_s27_bus(chamber_s27_bus, shearFwd);
            if (!((((shearRev[0] === 16770244) && (shearRev[1] === 200000)) && (shearRev[2] === 967123)))) return false;
            var ratios = [[103, 120000, 12000], [11, 1200, 48000], [1, 96, 960], [1, 239, 2390]];
            for (var rIdx = 0; rIdx < ratios.length; rIdx++) {
              var spec = ratios[rIdx];
              var reg = createRotorReg(spec[0], spec[1]);
              var xStart = reg[2];
              var peakSin = 0;
              var steps = spec[2];
              for (var i = 0; i < steps; i++) {
                stepRotorFwdInto(reg);
                var ay = Math.abs(reg[4]);
                if ((ay > peakSin)) {
                  peakSin = ay;
                }
              }
              if (!((!((reg[2] === xStart) && (reg[3] === 0))))) return false;
              for (var r = 0; r < steps; r++) {
                stepRotorRevInto(reg);
              }
              if (!(((((reg[2] === xStart) && (reg[3] === 0)) && (reg[4] === 0)) && (reg[5] === ONE_Q24)))) return false;
              if (!(((peakSin >= (ONE_Q24 - 512)) && (peakSin <= (ONE_Q24 + 256))))) return false;
            }
            var s0 = tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": 11, "ratioDen": 4800 });
            var s1 = stepRotorFrameFwd(s0);
            var sBack = stepRotorFrameRev(s1);
            if (!(((((sBack.x === s0.x) && (sBack.y === s0.y)) && (sBack.sinQ24 === s0.sinQ24)) && (sBack.cosQ24 === s0.cosQ24)))) return false;
            var blockedForeign = false;
            try {
              tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": 11, "ratioDen": 1200, "foreignSkinKey": 512 });
            } catch (errF) {
              blockedForeign = true;
            }
            if (!(blockedForeign)) return false;
            var blockedTag = false;
            try {
              stepRotorFrameFwd({ "frameTag": "FOREIGN_BUS", "wQ24": 967123, "x0Q24": 16770244, "x": 16770244, "y": 0 });
            } catch (errT) {
              blockedTag = true;
            }
            if (!(blockedTag)) return false;
            var blockedRange = 0;
            try {
              tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": (-5), "ratioDen": 1200 });
            } catch (e1) {
              if ((e1 instanceof RangeError)) {
                blockedRange += 1;
              }
            }
            try {
              tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": 600, "ratioDen": 1200 });
            } catch (e2) {
              if ((e2 instanceof RangeError)) {
                blockedRange += 1;
              }
            }
            try {
              tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": NaN, "ratioDen": 1200 });
            } catch (e3) {
              if ((e3 instanceof RangeError)) {
                blockedRange += 1;
              }
            }
            try {
              stepRotorFrameFwd({ "frameTag": "ROTOR_STATE", "wQ24": 967123, "x0Q24": 16770244, "x": 16770244, "y": (-1 * 0) });
            } catch (e4) {
              if ((e4 instanceof RangeError)) {
                blockedRange += 1;
              }
            }
            if (!((blockedRange === 4))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s27_bus,
            stepBusRev: pubStepBusRev_s27_bus,
            stepBlockFwd: pubStepBlockFwd_s27_bus,
            stepBlockRev: pubStepBlockRev_s27_bus,
            inspectBus: pubInspectBus_s27_bus,
            ONE_Q24: ONE_Q24,
            ONE_Q20: ONE_Q20,
            floorDivPow2: floorDivPow2,
            projectCosQ24: projectCosQ24,
            tuneRotor: tuneRotor,
            createRotorReg: createRotorReg,
            stepRotorBlockFwd: stepRotorBlockFwd,
            stepRotorBlockRev: stepRotorBlockRev,
            stepRotorFwdInto: stepRotorFwdInto,
            stepRotorRevInto: stepRotorRevInto,
            evalChebyshevHarmonicsQ20Into: evalChebyshevHarmonicsQ20Into
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepRotorFrameFwd,
            stepRev: stepRotorFrameRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_atoms);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.env_s20",
        kind: "stepper",
        requires: [],
        pins: { in: "env_s20_frame", out: "env_s20_frame" },
        doc: {
          summary: "Layer-0B domain-blind [S20] + [S38] Bennett-reversible squeeze-film pressure damper, [L12_EXT_4BAND] 4-band cushion classifier, [S19] 7/12 tension relaxation, and dual-rate Q20 decay rails (0 domain dependencies).",
          in: "ENV_S20_FRAME { frameTag: 'ENV_S20_FRAME', dcA, dcB, amp, relaxI, errIn, attackQ20, sustainQ20, attackTau, sustainTau }",
          out: "{ state: ENV_S20_FRAME, receipt: { dRelax, dAttack, dSustain } } with exact state-coupled stepRev(stepFwd(x)) === x",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38"],
          guards: ["Rewind [S20] DC_t == (-2,2)*DC_{t-1} + (3,-2)*amp with 0 receipt bits via [S38] ((na + 2*nb + amp) >> 1, (na + nb - amp) >> 1) (algebraically even numerators).", "Emit only compact transition deltas { dRelax, dAttack, dSustain } (never full state snapshots, CLASS-21) and carry zero domain-module dependencies (CLASS-40).", "Reject foreign domain keys at ingress via DQF.assertOrbitalPort (CLASS-35/39)."]
        },
        datum: function () { return {"frameTag": "ENV_S20_FRAME", "dcA": 0, "dcB": 0, "amp": 0, "relaxI": 0, "errIn": 0, "attackQ20": 1048576, "sustainQ20": 1048576, "attackTau": 1440, "sustainTau": 48000}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.env_s20_chamber` (alias: `s20_bus`, rail: `u27_mul_rail`, R=54794158) ---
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
              throw new RangeError("dqf.env_s20.s20_bus.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.env_s20.s20_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.env_s20.s20_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s20_bus_0_damper(bus, 0, 3)) {
              latchTailFuseFwd_s20_bus(ch, 1);
              throw new RangeError("dqf.env_s20.s20_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage damper (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_s20_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.env_s20.s20_bus.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.env_s20.s20_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.env_s20.s20_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s20_bus_0_damper(bus, 3, 0)) {
              latchHeadFuseRev_s20_bus(ch, 0);
              throw new RangeError("dqf.env_s20.s20_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage damper (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_s20_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.env_s20.s20_bus.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.env_s20.s20_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.env_s20.s20_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.env_s20.s20_bus.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.env_s20.s20_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.env_s20.s20_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.env_s20.s20_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.env_s20.s20_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.env_s20.s20_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.env_s20.s20_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.env_s20.s20_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s20_bus_0_damper(bus, 0, 3)) {
                latchTailFuseFwd_s20_bus(ch, 1);
                throw new RangeError("dqf.env_s20.s20_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage damper (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s20_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.env_s20.s20_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.env_s20.s20_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.env_s20.s20_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.env_s20.s20_bus.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.env_s20.s20_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s20_bus_0_damper(bus, 3, 0)) {
                latchHeadFuseRev_s20_bus(ch, 0);
                throw new RangeError("dqf.env_s20.s20_bus.stepBlockRev: [!] BREAKER fuse tripped at stage damper (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s20_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.env_s20_chamber",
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
          var ONE_Q20 = 1048576;
          var LINEAR_CEIL48 = 281474976710655;
          var CHAMBER_FWD_SAFE = 6000000;
          var CHAMBER_REV_SAFE = 13000000;
          var ENV_S20_SCRATCH3 = new Int32Array([0, 0, 0]);
          var SCHEMA_ENV_FRAME = {"dcA": {"kind": "int", "min": -281474976710655, "max": 281474976710655}, "dcB": {"kind": "int", "min": -281474976710655, "max": 281474976710655}, "amp": {"kind": "int", "min": -281474976710655, "max": 281474976710655}, "relaxI": {"kind": "int", "min": -1073741824, "max": 1073741824}, "errIn": {"kind": "int", "min": -1073741824, "max": 1073741824}, "attackQ20": {"kind": "int", "min": 0, "max": 2097152}, "sustainQ20": {"kind": "int", "min": 0, "max": 2097152}, "attackTau": {"kind": "int", "min": 1, "max": 960000}, "sustainTau": {"kind": "int", "min": 1, "max": 960000}};
          var SCHEMA_ENV_RECEIPT = {"dRelax": {"kind": "int", "min": -1073741824, "max": 1073741824}, "dAttack": {"kind": "int", "min": -2097152, "max": 2097152}, "dSustain": {"kind": "int", "min": -2097152, "max": 2097152}};
          var SCHEMA_ENV_BUNDLE = {"state": {"kind": "frame", "required": true}, "receipt": {"kind": "frame", "required": true}};
          function stepDecayQ20(valQ20In, tauTicksIn) {
            /* @dqf:L516 [? DAMPER] */
            var e = Math.max(0, cleanZero(Math.trunc((valQ20In || 0))));
            if ((e === 0)) {
              return 0;
            }
            var tau = Math.max(1, cleanZero(Math.trunc((tauTicksIn || 1024))));
            var d = Math.max(1, truncDivV3(e, tau));
            return ((e > d) ? cleanZero((e - d)) : 0);
          }
          function evalCushionBand(loadBpsIn) {
            /* @dqf:L528 [= MESH] */
            var bps = Math.max(0, cleanZero(Math.trunc((loadBpsIn || 0))));
            return classifyPreloadBand4(bps);
          }
          function stepS20FwdInto(dcPair2, ampIn) {
            /* @dqf:L535 [? DAMPER] */
            var a = cleanZero(Math.trunc((dcPair2[0] || 0)));
            var b = cleanZero(Math.trunc((dcPair2[1] || 0)));
            var u = cleanZero(Math.trunc((ampIn || 0)));
            if ((((Math.abs(a) <= CHAMBER_FWD_SAFE) && (Math.abs(b) <= CHAMBER_FWD_SAFE)) && (Math.abs(u) <= CHAMBER_FWD_SAFE))) {
              ENV_S20_SCRATCH3[0] = a;
              ENV_S20_SCRATCH3[1] = b;
              ENV_S20_SCRATCH3[2] = u;
              stepBlockFwd_s20_bus(chamber_s20_bus, ENV_S20_SCRATCH3, ENV_S20_SCRATCH3, 1);
              dcPair2[0] = ENV_S20_SCRATCH3[0];
              dcPair2[1] = ENV_S20_SCRATCH3[1];
              return dcPair2;
            }
            if ((((Math.abs(a) > LINEAR_CEIL48) || (Math.abs(b) > LINEAR_CEIL48)) || (Math.abs(u) > LINEAR_CEIL48))) {
              throw new RangeError("dqf.env_s20: 48-bit linear sub-ceiling exceeded (Caveat 1 / CLASS-22).");
            }
            var na = cleanZero((((4 * b) - (2 * a)) + (3 * u)));
            var nb = cleanZero((((2 * a) - (2 * b)) - (2 * u)));
            dcPair2[0] = na;
            dcPair2[1] = nb;
            return dcPair2;
          }
          function stepS20RevInto(dcPair2, ampIn) {
            /* @dqf:L560 [? DAMPER] */
            var na = cleanZero(Math.trunc((dcPair2[0] || 0)));
            var nb = cleanZero(Math.trunc((dcPair2[1] || 0)));
            var u = cleanZero(Math.trunc((ampIn || 0)));
            if ((((((Math.abs(na) <= CHAMBER_REV_SAFE) && (Math.abs(nb) <= CHAMBER_REV_SAFE)) && (Math.abs(u) <= CHAMBER_REV_SAFE)) && ((na & 1) === (u & 1))) && ((nb & 1) === 0))) {
              ENV_S20_SCRATCH3[0] = na;
              ENV_S20_SCRATCH3[1] = nb;
              ENV_S20_SCRATCH3[2] = u;
              stepBlockRev_s20_bus(chamber_s20_bus, ENV_S20_SCRATCH3, ENV_S20_SCRATCH3, 1);
              dcPair2[0] = ENV_S20_SCRATCH3[0];
              dcPair2[1] = ENV_S20_SCRATCH3[1];
              return dcPair2;
            }
            if ((((Math.abs(na) > LINEAR_CEIL48) || (Math.abs(nb) > LINEAR_CEIL48)) || (Math.abs(u) > LINEAR_CEIL48))) {
              throw new RangeError("dqf.env_s20: 48-bit linear sub-ceiling exceeded on reverse (CLASS-22).");
            }
            var prevA = cleanZero(floorShr1(((na + (2 * nb)) + u)));
            var prevB = cleanZero(floorShr1(((na + nb) - u)));
            dcPair2[0] = prevA;
            dcPair2[1] = prevB;
            return dcPair2;
          }
          function stepS20BlockFwd(buf3xN, nFrames) {
            /* @dqf:L585 [? DAMPER] */
            return stepBlockFwd_s20_bus(chamber_s20_bus, buf3xN, buf3xN, nFrames);
          }
          function stepS20BlockRev(buf3xN, nFrames) {
            /* @dqf:L589 [? DAMPER] */
            return stepBlockRev_s20_bus(chamber_s20_bus, buf3xN, buf3xN, nFrames);
          }
          function stepS19Relax(relaxIIn, errIn) {
            /* @dqf:L593 [? DAMPER] */
            var cur = cleanZero(Math.trunc((relaxIIn || 0)));
            var err = cleanZero(Math.trunc((errIn || 0)));
            return cleanZero((cleanZero(Math.trunc(((7 * cur)) / 12)) + err));
          }
          function stepDualDecayQ20Into(envPair2, attackTauIn, sustainTauIn) {
            /* @dqf:L601 [? DAMPER] */
            envPair2[0] = stepDecayQ20(envPair2[0], attackTauIn);
            envPair2[1] = stepDecayQ20(envPair2[1], sustainTauIn);
            return envPair2;
          }
          function normalizeEnvFrame(raw) {
            /* @dqf:L609 [| interface] */
            assertOrbitalPort("dqf.env_s20", raw, "ENV_S20_FRAME", SCHEMA_ENV_FRAME);
            return { "dcA": ((raw.dcA === undefined) ? 0 : cleanZero(raw.dcA)), "dcB": ((raw.dcB === undefined) ? 0 : cleanZero(raw.dcB)), "amp": ((raw.amp === undefined) ? 0 : cleanZero(raw.amp)), "relaxI": ((raw.relaxI === undefined) ? 0 : cleanZero(raw.relaxI)), "errIn": ((raw.errIn === undefined) ? 0 : cleanZero(raw.errIn)), "attackQ20": ((raw.attackQ20 === undefined) ? ONE_Q20 : raw.attackQ20), "sustainQ20": ((raw.sustainQ20 === undefined) ? ONE_Q20 : raw.sustainQ20), "attackTau": ((raw.attackTau === undefined) ? 1440 : raw.attackTau), "sustainTau": ((raw.sustainTau === undefined) ? 48000 : raw.sustainTau) };
          }
          function stepEnvFwd(frameIn) {
            /* @dqf:L626 [$ becklin] */
            var s = normalizeEnvFrame(frameIn);
            var dc2 = [s.dcA, s.dcB];
            stepS20FwdInto(dc2, s.amp);
            var nextRelax = stepS19Relax(s.relaxI, s.errIn);
            var nextAtk = stepDecayQ20(s.attackQ20, s.attackTau);
            var nextSus = stepDecayQ20(s.sustainQ20, s.sustainTau);
            return { "state": { "frameTag": "ENV_S20_FRAME", "dcA": dc2[0], "dcB": dc2[1], "amp": s.amp, "relaxI": nextRelax, "errIn": s.errIn, "attackQ20": nextAtk, "sustainQ20": nextSus, "attackTau": s.attackTau, "sustainTau": s.sustainTau }, "receipt": { "dRelax": cleanZero((nextRelax - s.relaxI)), "dAttack": cleanZero((nextAtk - s.attackQ20)), "dSustain": cleanZero((nextSus - s.sustainQ20)) } };
          }
          function stepEnvRev(bundleIn) {
            /* @dqf:L656 [$ becklin] */
            assertOrbitalPort("dqf.env_s20", bundleIn, "ENV_S20_BUNDLE", SCHEMA_ENV_BUNDLE);
            var s = normalizeEnvFrame(bundleIn.state);
            var rec = bundleIn.receipt;
            assertOrbitalPort("dqf.env_s20", rec, "ENV_S20_RECEIPT", SCHEMA_ENV_RECEIPT);
            var dc2 = [s.dcA, s.dcB];
            stepS20RevInto(dc2, s.amp);
            return { "frameTag": "ENV_S20_FRAME", "dcA": dc2[0], "dcB": dc2[1], "amp": s.amp, "relaxI": cleanZero((s.relaxI - (rec.dRelax || 0))), "errIn": s.errIn, "attackQ20": cleanZero((s.attackQ20 - (rec.dAttack || 0))), "sustainQ20": cleanZero((s.sustainQ20 - (rec.dSustain || 0))), "attackTau": s.attackTau, "sustainTau": s.sustainTau };
          }
          function verifyCompiledBrick() {
            var dChamber_s20_bus = chamber_s20_bus.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_s20_bus = chamber_s20_bus.stepBusRev(dChamber_s20_bus);
            if (!DQF.deepEq(bChamber_s20_bus, [54794158, 54794158, 54794158])) return false;
            var threwFuse_s20_bus = false;
            try { chamber_s20_bus.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_s20_bus = ef instanceof RangeError; }
            if (!threwFuse_s20_bus || chamber_s20_bus.inspectBus().tripped !== 1) return false;
            var dc = [0, 0];
            var amps = [14, (-9), 22, (-17), 31, (-25), 8, (-12), 19, (-21), 5, (-3), 11, (-15), 7, (-6), 4, (-2)];
            for (var t = 0; t < amps.length; t++) {
              stepS20FwdInto(dc, amps[t]);
            }
            if (!((!((dc[0] === 0) && (dc[1] === 0))))) return false;
            for (var r = (amps.length - 1); r >= 0; r--) {
              stepS20RevInto(dc, amps[r]);
            }
            if (!(((dc[0] === 0) && (dc[1] === 0)))) return false;
            if (!(((((evalCushionBand(0) === 0) && (evalCushionBand(2600) === 1)) && (evalCushionBand(3500) === 2)) && (evalCushionBand(4142) === 3)))) return false;
            var inp = { "frameTag": "ENV_S20_FRAME", "dcA": 17, "dcB": (-12), "amp": 25, "relaxI": 480, "errIn": (-12), "attackQ20": 524288, "sustainQ20": 1048576, "attackTau": 960, "sustainTau": 36000 };
            var fwd = stepEnvFwd(inp);
            if (!(((fwd.receipt.dcA === undefined) && (fwd.receipt.attackQ20 === undefined)))) return false;
            var rev = stepEnvRev(fwd);
            if (!((((((rev.dcA === inp.dcA) && (rev.dcB === inp.dcB)) && (rev.relaxI === inp.relaxI)) && (rev.attackQ20 === inp.attackQ20)) && (rev.sustainQ20 === inp.sustainQ20)))) return false;
            if (!((fwd.state.attackQ20 < fwd.state.sustainQ20))) return false;
            var blocked = false;
            try {
              stepEnvFwd({ "frameTag": "ENV_S20_FRAME", "dcA": 0, "dcB": 0, "amp": 1, "foreignDomainKey": 4400 });
            } catch (errD) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedTau = false;
            try {
              stepEnvFwd({ "frameTag": "ENV_S20_FRAME", "dcA": 0, "dcB": 0, "amp": 1, "attackTau": 0 });
            } catch (eTau) {
              blockedTau = (eTau instanceof RangeError);
            }
            if (!(blockedTau)) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s20_bus,
            stepBusRev: pubStepBusRev_s20_bus,
            stepBlockFwd: pubStepBlockFwd_s20_bus,
            stepBlockRev: pubStepBlockRev_s20_bus,
            inspectBus: pubInspectBus_s20_bus,
            ONE_Q20: ONE_Q20,
            stepDecayQ20: stepDecayQ20,
            evalCushionBand: evalCushionBand,
            stepS20FwdInto: stepS20FwdInto,
            stepS20RevInto: stepS20RevInto,
            stepS20BlockFwd: stepS20BlockFwd,
            stepS20BlockRev: stepS20BlockRev,
            stepS19Relax: stepS19Relax,
            stepDualDecayQ20Into: stepDualDecayQ20Into
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepEnvFwd,
            stepRev: stepEnvRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_atoms);
    })();

    (function registerCartridgeScope_2() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.air_s17",
        kind: "stepper",
        requires: ["dqf.prng_weyl"],
        pins: { in: "air_s17_frame", out: "air_s17_frame" },
        doc: {
          summary: "Layer-0C domain-blind receipt-free reversible [S17] quasicrystal flux & transient exciter: Pell-involutive Weyl(-1,1) mod 2378, Word_239 ((1,1)^7 == (239,169)), and GF(2)-invertible 32-bit entropy (0 domain dependencies).",
          in: "AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK: 0..2377, wordIdx: 0..238, rngU32 }",
          out: "Bijective AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK, wordIdx, rngU32, airQ10, wordBit } (0 receipt bytes, stepRev(stepFwd(s)) === s)",
          rosettaRef: ["KERNEL", "S17"],
          guards: ["Exploit Pell identity 985^2 == 1 (mod 2378) and 985*408 == -2 (mod 2378) so Weyl(-1,1) reverses in O(1) via (985*kNext + 2) % 2378.", "Generate deterministic signed Q10 (-1024..1023) flux strictly from reversible integer state with 0 Math.random and 0 domain dependencies (CLASS-40).", "Reject foreign domain keys at ingress via DQF.assertOrbitalPort (CLASS-35/39)."]
        },
        datum: function () { return {"frameTag": "AIR_S17_FRAME", "weylK": 17, "wordIdx": 0, "rngU32": 2654435769, "airQ10": -102, "wordBit": 1}; },
        create: function (ports) {
          var prngPort = ports["dqf.prng_weyl"];
          var ROSETTA_WORD_239 = new Uint8Array([1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1]);
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var SCHEMA_AIR_FRAME = {"weylK": {"kind": "int", "min": 0, "max": 2377}, "wordIdx": {"kind": "int", "min": 0, "max": 238}, "rngU32": {"kind": "int", "min": 1, "max": 4294967295}, "airQ10": {"kind": "int", "min": -1024, "max": 1023}, "wordBit": {"kind": "int", "min": 0, "max": 1}};
          function stepWeyl2378(stepK) {
            /* @dqf:L771 [+ TORQUE] */
            var k = Math.max(0, cleanZero(Math.trunc((stepK || 0))));
            return cleanZero((((ROSETTA_S17_STEP_FWD * (k % ROSETTA_S17_MOD)) + 408) % ROSETTA_S17_MOD));
          }
          function stepWeyl2378Rev(stepKNext) {
            /* @dqf:L778 [+ TORQUE] */
            var kn = euclidModV3(cleanZero(Math.trunc((stepKNext || 0))), ROSETTA_S17_MOD);
            return cleanZero((((ROSETTA_S17_STEP_FWD * kn) + 2) % ROSETTA_S17_MOD));
          }
          function projectAirQ10(weylK, wordIdx, rngU32) {
            /* @dqf:L785 [= MESH] */
            var mixed = prngPort.ops.mixU32(((((((rngU32) >>> 0) ^ (weylK * 4099)) ^ (wordIdx * 131))) >>> 0));
            return cleanZero(((mixed & 2047) - 1024));
          }
          function normalizeAirFrame(raw) {
            /* @dqf:L792 [| interface] */
            assertOrbitalPort("dqf.air_s17", raw, "AIR_S17_FRAME", SCHEMA_AIR_FRAME);
            var wk = ((raw.weylK === undefined) ? 17 : raw.weylK);
            var wi = ((raw.wordIdx === undefined) ? 0 : raw.wordIdx);
            var ru = ((raw.rngU32 === undefined) ? 2654435769 : ((raw.rngU32) >>> 0));
            return { "weylK": wk, "wordIdx": wi, "rngU32": ru };
          }
          function stepAirFrameFwd(frameIn) {
            /* @dqf:L802 [+ TORQUE] */
            var s = normalizeAirFrame(frameIn);
            var nextK = stepWeyl2378(s.weylK);
            var nextW = ((s.wordIdx + 1) % ROSETTA_S17_WORD_LEN);
            var nextR = ((prngPort.stepFwd(s.rngU32)) >>> 0);
            return { "frameTag": "AIR_S17_FRAME", "weylK": nextK, "wordIdx": nextW, "rngU32": nextR, "airQ10": projectAirQ10(nextK, nextW, nextR), "wordBit": ROSETTA_WORD_239[nextW] };
          }
          function stepAirFrameRev(frameIn) {
            /* @dqf:L819 [+ TORQUE] */
            var s = normalizeAirFrame(frameIn);
            var prevK = stepWeyl2378Rev(s.weylK);
            var prevW = ((s.wordIdx + 238) % ROSETTA_S17_WORD_LEN);
            var prevR = ((prngPort.stepRev(s.rngU32)) >>> 0);
            return { "frameTag": "AIR_S17_FRAME", "weylK": prevK, "wordIdx": prevW, "rngU32": prevR, "airQ10": projectAirQ10(prevK, prevW, prevR), "wordBit": ROSETTA_WORD_239[prevW] };
          }
          function createAirReg(optSaltU32) {
            /* @dqf:L836 [= MESH] */
            var salt = (((cleanZero(Math.trunc(((optSaltU32 === undefined) ? 2654435769 : optSaltU32)))) >>> 0) || 2654435769);
            var reg = new Int32Array(3);
            reg[0] = (salt % ROSETTA_S17_MOD);
            reg[1] = (salt % ROSETTA_S17_WORD_LEN);
            reg[2] = ((salt) | 0);
            return reg;
          }
          function stepAirFwdInto(reg3) {
            /* @dqf:L847 [+ TORQUE] */
            var nk = stepWeyl2378(reg3[0]);
            var nw = ((reg3[1] + 1) % ROSETTA_S17_WORD_LEN);
            var nr = ((prngPort.stepFwd(((reg3[2]) >>> 0))) >>> 0);
            reg3[0] = nk;
            reg3[1] = nw;
            reg3[2] = ((nr) | 0);
            return projectAirQ10(nk, nw, nr);
          }
          function stepAirRevInto(reg3) {
            /* @dqf:L859 [+ TORQUE] */
            var pk = stepWeyl2378Rev(reg3[0]);
            var pw = ((reg3[1] + 238) % ROSETTA_S17_WORD_LEN);
            var pr = ((prngPort.stepRev(((reg3[2]) >>> 0))) >>> 0);
            reg3[0] = pk;
            reg3[1] = pw;
            reg3[2] = ((pr) | 0);
            return projectAirQ10(pk, pw, pr);
          }
          function verifyCompiledBrick() {
            if (!((ROSETTA_WORD_239.length === 239))) return false;
            var ones = 0;
            for (var wi = 0; wi < 239; wi++) {
              ones += ROSETTA_WORD_239[wi];
            }
            if (!((ones === 169))) return false;
            for (var k = 0; k < 2378; k++) {
              if (!((stepWeyl2378Rev(stepWeyl2378(k)) === k))) return false;
            }
            var reg = createAirReg(314159265);
            var k0 = reg[0];
            var w0 = reg[1];
            var r0 = reg[2];
            var energy = 0;
            for (var i = 0; i < 4800; i++) {
              energy += Math.abs(stepAirFwdInto(reg));
            }
            if (!(((energy >= 1200000) && (!((reg[0] === k0) && (reg[1] === w0)))))) return false;
            for (var j = 0; j < 4800; j++) {
              stepAirRevInto(reg);
            }
            if (!((((reg[0] === k0) && (reg[1] === w0)) && (reg[2] === r0)))) return false;
            var d0 = { "frameTag": "AIR_S17_FRAME", "weylK": 17, "wordIdx": 0, "rngU32": 2654435769, "airQ10": projectAirQ10(17, 0, 2654435769), "wordBit": ROSETTA_WORD_239[0] };
            var dBack = stepAirFrameRev(stepAirFrameFwd(d0));
            if (!((((((dBack.weylK === d0.weylK) && (dBack.wordIdx === d0.wordIdx)) && (dBack.rngU32 === d0.rngU32)) && (dBack.airQ10 === d0.airQ10)) && (dBack.wordBit === d0.wordBit)))) return false;
            var blocked = false;
            try {
              stepAirFrameFwd({ "frameTag": "AIR_S17_FRAME", "weylK": 1, "foreignDriveBand": 3 });
            } catch (errF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedBounds = false;
            try {
              stepAirFrameFwd({ "frameTag": "AIR_S17_FRAME", "weylK": 9999 });
            } catch (eAir) {
              blockedBounds = (eAir instanceof RangeError);
            }
            if (!(blockedBounds)) return false;
            return true;
          }
          var _opsObj = {
            stepWeyl2378: stepWeyl2378,
            stepWeyl2378Rev: stepWeyl2378Rev,
            projectAirQ10: projectAirQ10,
            createAirReg: createAirReg,
            stepAirFwdInto: stepAirFwdInto,
            stepAirRevInto: stepAirRevInto,
            AMMANN_239: ROSETTA_WORD_239
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepAirFrameFwd,
            stepRev: stepAirFrameRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_atoms);
    })();

    (function registerCartridgeScope_3() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.orbit_couple",
        kind: "stepper",
        requires: ["dqf.osc_rotor"],
        pins: { in: "orbit_couple_state", out: "orbit_couple_state" },
        doc: {
          summary: "Layer-0D domain-blind receipt-free reversible multi-mode orbital pressure coupler (= Mesh: [S21]+[S33] Chebyshev standing harmonics, [S34] elliptic ratio triads, [S26]+[S17] Word_239 90-deg quadrature scatter, and [KERNEL] 2426 bps closed-valve fold gate).",
          in: "ORBIT_COUPLE_STATE { frameTag: 'ORBIT_COUPLE_STATE', coupleTopology: 0..3, modes, weightsQ10, chiralSign, weylK, wordIdx, pressureA, pressureB } on stepFwd/stepRev; ORBIT_COUPLE_CMD on ops.createCoupledOrbit",
          out: "Bijective ORBIT_COUPLE_STATE with 0 receipt bits and stepRev(stepFwd(s)) === s across all 4 coupling topologies",
          rosettaRef: ["KERNEL", "L01", "S17", "S21", "S26", "S27", "S33", "S34", "S36", "S38"],
          guards: ["Advance all coupled mode rotors via det == 1 symplectic shear and [S17] Word_239 + Weyl(-1,1) quadrature swaps so stepRev(stepFwd(s)) === s with 0 receipt bits.", "Project coupled Z[sqrt(2)] pressure (pressureA, pressureB) strictly from dimensionless mode ratios and weightsQ10 with 0 domain nouns (CLASS-40).", "Reject out-of-range ratios, malformed mode register tuples, floats, NaN, -0, and foreign keys via DQF.assertOrbitalPort (CLASS-39)."]
        },
        datum: function () { return {"frameTag": "ORBIT_COUPLE_STATE", "coupleTopology": 1, "modes": [967123, 16770244, 16770244, 0, 1367419, 16763291, 16763291, 0, 1269253, 16765240, 16765240, 0], "weightsQ10": [600, 248, 176], "chiralSign": 1, "weylK": 17, "wordIdx": 0, "pressureA": 0, "pressureB": 540672}; },
        create: function (ports) {
          var oscPort = ports["dqf.osc_rotor"];
          var ROSETTA_WORD_239 = new Uint8Array([1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1]);
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var ROSETTA_S34_E3 = [239, 169];
          var ROSETTA_S34_2P = [21, 16];
          var ROSETTA_S34_E7 = [1775, 702];
          var ROSETTA_S26_COMB40 = [3374, 1394];
          var ROSETTA_S26_COMB120 = [2892, 1201];
          var ONE_Q24 = 16777216;
          var ONE_Q20 = 1048576;
          var ONE_Q10 = 1024;
          var SCHEMA_COUPLE_CMD = {"coupleTopology": {"kind": "int", "min": 0, "max": 3}, "baseRatioNum": {"kind": "int", "min": 1, "max": 67108863, "required": true}, "baseRatioDen": {"kind": "int", "min": 3, "max": 134217726, "required": true}, "modeRatios": {"kind": "intVec", "minLen": 2, "maxLen": 16, "elemMin": 1, "elemMax": 16777216}, "weightsQ10": {"kind": "intVec", "minLen": 1, "maxLen": 16, "elemMin": -2048, "elemMax": 2048}, "chiralSign": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "weylSeed": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_COUPLE_STATE = {"coupleTopology": {"kind": "int", "min": 0, "max": 3, "required": true}, "modes": {"kind": "intVec", "minLen": 4, "maxLen": 32, "elemMin": -67108864, "elemMax": 67108864, "required": true}, "weightsQ10": {"kind": "intVec", "minLen": 1, "maxLen": 16, "elemMin": -2048, "elemMax": 2048, "required": true}, "chiralSign": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1], "required": true}, "weylK": {"kind": "int", "min": 0, "max": 2377, "required": true}, "wordIdx": {"kind": "int", "min": 0, "max": 238, "required": true}, "pressureA": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}, "pressureB": {"kind": "int", "min": -67108864, "max": 67108864, "required": true}};
          function gcdPosIntCouple(aIn, bIn) {
            /* @dqf:L988 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc((aIn || 0))));
            var b = Math.abs(cleanZero(Math.trunc((bIn || 0))));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.orbit_couple: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return ((a > 0) ? a : 1);
          }
          function assertValidModesVec(modesVec) {
            /* @dqf:L1001 [| interface] */
            if ((((!modesVec) || ((modesVec.length & 3) !== 0)) || (modesVec.length < 4))) {
              throw new RangeError("SISO Orbital Port Gate at 'dqf.orbit_couple': modes length must be a positive multiple of 4 (CLASS-39).");
            }
            for (var off = 0; off < modesVec.length; off += 4) {
              var w = modesVec[off];
              var x0 = modesVec[(off + 1)];
              if (((((w < 4) || (w > 33554176)) || (x0 < 1048576)) || (x0 > ONE_Q24))) {
                throw new RangeError((((((("SISO Orbital Port Gate at 'dqf.orbit_couple': invalid rotor tuple (wQ24=" + w) + ", x0Q24=") + x0) + ") at offset ") + off) + " (CLASS-39)."));
              }
            }
          }
          function projectCoupledPressureInto(topo, modesVec, weightsVec, chiralSign, outPair2) {
            /* @dqf:L1020 [= MESH] */
            var oscOps = oscPort.ops;
            var cSign = ((chiralSign < 0) ? (-1) : 1);
            if ((topo === 0)) {
              var reg6 = [modesVec[0], modesVec[1], modesVec[2], modesVec[3], modesVec[3], oscOps.projectCosQ24(modesVec[0], modesVec[1], modesVec[2], modesVec[3])];
              oscOps.evalChebyshevHarmonicsQ20Into(reg6, weightsVec, weightsVec.length, outPair2);
              outPair2[1] = cleanZero((outPair2[1] * cSign));
              return outPair2;
            }
            if ((topo === 3)) {
              var sinQ20 = floorDivPow2V3(modesVec[3], 16);
              var cosQ24 = oscOps.projectCosQ24(modesVec[0], modesVec[1], modesVec[2], modesVec[3]);
              var cosQ10 = clampIntV3(cleanZero(Math.trunc((cosQ24) / 16384)), (-ONE_Q10), ONE_Q10);
              if ((cosQ10 <= (-741))) {
                outPair2[0] = 0;
                outPair2[1] = 0;
                return outPair2;
              }
              var gateQ10 = clampIntV3(cleanZero(Math.trunc((((cosQ10 + 741) * ONE_Q10)) / 1765)), 0, ONE_Q10);
              var w0 = weightsVec[0];
              var flowA = truncDivV3((truncDivV3((gateQ10 * (ONE_Q20 + cleanZero(Math.trunc((sinQ20) / 2)))), ONE_Q10) * w0), ONE_Q10);
              var flowB = truncDivV3(((truncDivV3((sinQ20 * gateQ10), ONE_Q10) * w0) * cSign), ONE_Q10);
              outPair2[0] = cleanZero(flowA);
              outPair2[1] = cleanZero(flowB);
              return outPair2;
            }
            var mCount = (((modesVec.length) >>> 0) >>> (2));
            var sumA = 0;
            var sumB = 0;
            for (var m = 0; m < mCount; m++) {
              var off = (((m) | 0) << (2));
              var s20 = floorDivPow2V3(modesVec[(off + 3)], 16);
              var c20 = floorDivPow2V3(oscOps.projectCosQ24(modesVec[off], modesVec[(off + 1)], modesVec[(off + 2)], modesVec[(off + 3)]), 16);
              var wm = weightsVec[((m < weightsVec.length) ? m : (weightsVec.length - 1))];
              var tA = truncDivV3((s20 * wm), ONE_Q10);
              var tB = truncDivV3((c20 * wm), ONE_Q10);
              sumA += tA;
              sumB += ((((m & 1) === 0) ? tB : (-tB)) * cSign);
            }
            outPair2[0] = cleanZero(sumA);
            outPair2[1] = cleanZero(sumB);
            return outPair2;
          }
          function createCoupledOrbit(cmdIn) {
            /* @dqf:L1076 [| interface] */
            var oscOps = oscPort.ops;
            assertOrbitalPort("dqf.orbit_couple", cmdIn, "ORBIT_COUPLE_CMD", SCHEMA_COUPLE_CMD);
            var topo = ((cmdIn.coupleTopology === undefined) ? 0 : cmdIn.coupleTopology);
            var baseNum = cmdIn.baseRatioNum;
            var baseDen = cmdIn.baseRatioDen;
            var cSign = ((cmdIn.chiralSign === undefined) ? 1 : cmdIn.chiralSign);
            var seed = ((cmdIn.weylSeed === undefined) ? 17 : ((cmdIn.weylSeed) >>> 0));
            var defaultRatios = (((topo === 0) || (topo === 3)) ? [1, 1] : ((topo === 1) ? [1, 1, ROSETTA_S34_E3[0], ROSETTA_S34_E3[1], ROSETTA_S34_2P[0], ROSETTA_S34_2P[1]] : [1, 1, 1202, 1201, ROSETTA_S34_E3[0], ROSETTA_S34_E3[1]]));
            var rawRatios = (cmdIn.modeRatios || defaultRatios);
            if (((rawRatios.length & 1) !== 0)) {
              throw new RangeError("SISO Orbital Port Gate at 'dqf.orbit_couple': modeRatios length must be even [num0, den0, ...] (CLASS-39).");
            }
            var defaultWeights = ((topo === 0) ? [600, 320, 180, 96] : ((topo === 3) ? [1024] : [600, 248, 176]));
            var srcWeights = (cmdIn.weightsQ10 || defaultWeights);
            var weights = [];
            for (var wi = 0; wi < srcWeights.length; wi++) {
              weights.push(cleanZero(srcWeights[wi]));
            }
            var modes = [];
            for (var ri = 0; ri < rawRatios.length; ri += 2) {
              var mNum = (baseNum * rawRatios[ri]);
              var mDen = (baseDen * rawRatios[(ri + 1)]);
              var g = gcdPosIntCouple(mNum, mDen);
              var rNum = truncDivV3(mNum, g);
              var rDen = truncDivV3(mDen, g);
              var st = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": rNum, "ratioDen": rDen });
              if (((topo === 3) && (ri === 0))) {
                modes.push(st.wQ24, st.x0Q24, (-st.x0Q24), 0);
              } else {
                modes.push(st.wQ24, st.x0Q24, st.x, st.y);
              }
            }
            var wk = (seed % ROSETTA_S17_MOD);
            var wIdx = (seed % ROSETTA_S17_WORD_LEN);
            var proj2 = [0, 0];
            projectCoupledPressureInto(topo, modes, weights, cSign, proj2);
            return { "frameTag": "ORBIT_COUPLE_STATE", "coupleTopology": topo, "modes": modes, "weightsQ10": weights, "chiralSign": cSign, "weylK": wk, "wordIdx": wIdx, "pressureA": proj2[0], "pressureB": proj2[1] };
          }
          function normalizeCoupleState(raw) {
            /* @dqf:L1135 [| interface] */
            assertOrbitalPort("dqf.orbit_couple", raw, "ORBIT_COUPLE_STATE", SCHEMA_COUPLE_STATE);
            assertValidModesVec(raw.modes);
            var modes = [];
            for (var i = 0; i < raw.modes.length; i++) {
              modes.push(cleanZero(raw.modes[i]));
            }
            var weights = [];
            for (var k = 0; k < raw.weightsQ10.length; k++) {
              weights.push(cleanZero(raw.weightsQ10[k]));
            }
            return { "coupleTopology": raw.coupleTopology, "modes": modes, "weightsQ10": weights, "chiralSign": raw.chiralSign, "weylK": raw.weylK, "wordIdx": raw.wordIdx };
          }
          function stepCoupleFwd(stateIn) {
            /* @dqf:L1158 [= MESH] */
            var s = normalizeCoupleState(stateIn);
            var nextModes = s.modes.slice();
            for (var off = 0; off < nextModes.length; off += 4) {
              var w = nextModes[off];
              var xp = nextModes[(off + 2)];
              var yc = nextModes[(off + 3)];
              var xn = cleanZero((xp - floorDivPow2V3((w * yc), ONE_Q24)));
              var yn = cleanZero((yc + floorDivPow2V3((w * xn), ONE_Q24)));
              nextModes[(off + 2)] = xn;
              nextModes[(off + 3)] = yn;
            }
            var nextK = ((s.weylK + ROSETTA_S17_STEP_FWD) % ROSETTA_S17_MOD);
            var nextW = ((s.wordIdx + 1) % ROSETTA_S17_WORD_LEN);
            if ((((s.coupleTopology === 2) && ((nextW % 17) === 0)) && (ROSETTA_WORD_239[nextW] === 1))) {
              for (var pOff = 4; pOff < nextModes.length; pOff += 4) {
                var tx = nextModes[(pOff + 2)];
                nextModes[(pOff + 2)] = cleanZero((-nextModes[(pOff + 3)]));
                nextModes[(pOff + 3)] = cleanZero(tx);
              }
            }
            var proj2 = [0, 0];
            projectCoupledPressureInto(s.coupleTopology, nextModes, s.weightsQ10, s.chiralSign, proj2);
            return { "frameTag": "ORBIT_COUPLE_STATE", "coupleTopology": s.coupleTopology, "modes": nextModes, "weightsQ10": s.weightsQ10, "chiralSign": s.chiralSign, "weylK": nextK, "wordIdx": nextW, "pressureA": proj2[0], "pressureB": proj2[1] };
          }
          function stepCoupleRev(stateIn) {
            /* @dqf:L1196 [= MESH] */
            var s = normalizeCoupleState(stateIn);
            var prevModes = s.modes.slice();
            if ((((s.coupleTopology === 2) && ((s.wordIdx % 17) === 0)) && (ROSETTA_WORD_239[s.wordIdx] === 1))) {
              for (var pOff = 4; pOff < prevModes.length; pOff += 4) {
                var curX = prevModes[(pOff + 2)];
                var curY = prevModes[(pOff + 3)];
                prevModes[(pOff + 2)] = cleanZero(curY);
                prevModes[(pOff + 3)] = cleanZero((-curX));
              }
            }
            var prevK = ((s.weylK + ROSETTA_S17_STEP_REV) % ROSETTA_S17_MOD);
            var prevW = ((s.wordIdx + 238) % ROSETTA_S17_WORD_LEN);
            for (var off = 0; off < prevModes.length; off += 4) {
              var w = prevModes[off];
              var xc = prevModes[(off + 2)];
              var yc = prevModes[(off + 3)];
              var yp = cleanZero((yc - floorDivPow2V3((w * xc), ONE_Q24)));
              var xp = cleanZero((xc + floorDivPow2V3((w * yp), ONE_Q24)));
              prevModes[(off + 2)] = xp;
              prevModes[(off + 3)] = yp;
            }
            var proj2 = [0, 0];
            projectCoupledPressureInto(s.coupleTopology, prevModes, s.weightsQ10, s.chiralSign, proj2);
            return { "frameTag": "ORBIT_COUPLE_STATE", "coupleTopology": s.coupleTopology, "modes": prevModes, "weightsQ10": s.weightsQ10, "chiralSign": s.chiralSign, "weylK": prevK, "wordIdx": prevW, "pressureA": proj2[0], "pressureB": proj2[1] };
          }
          function verifyCompiledBrick() {
            for (var topo = 0; topo < 4; topo++) {
              var init = createCoupledOrbit({ "frameTag": "ORBIT_COUPLE_CMD", "coupleTopology": topo, "baseRatioNum": ((topo === 1) ? 1 : 11), "baseRatioDen": ((topo === 1) ? 96 : 1200), "chiralSign": (((topo & 1) === 0) ? 1 : (-1)), "weylSeed": (1009 + (topo * 37)) });
              if ((topo === 3)) {
                if (!(((init.pressureA === 0) && (init.pressureB === 0)))) return false;
              }
              var cur = init;
              var peakP = 0;
              for (var i = 0; i < 1024; i++) {
                cur = stepCoupleFwd(cur);
                var ap = Math.abs(cur.pressureA);
                if ((ap > peakP)) {
                  peakP = ap;
                }
              }
              if (!((peakP > 0))) return false;
              for (var r = 0; r < 1024; r++) {
                cur = stepCoupleRev(cur);
              }
              if (!(((((cur.weylK === init.weylK) && (cur.wordIdx === init.wordIdx)) && (cur.pressureA === init.pressureA)) && (cur.pressureB === init.pressureB)))) return false;
              for (var m = 0; m < init.modes.length; m++) {
                if (!((cur.modes[m] === init.modes[m]))) return false;
              }
            }
            var blocked = 0;
            try {
              createCoupledOrbit({ "frameTag": "ORBIT_COUPLE_CMD", "baseRatioNum": 1, "baseRatioDen": 96, "foreignSkinKey": 4 });
            } catch (e1) {
              if ((e1 instanceof TypeError)) {
                blocked += 1;
              }
            }
            try {
              createCoupledOrbit({ "frameTag": "ORBIT_COUPLE_CMD", "coupleTopology": 9, "baseRatioNum": 1, "baseRatioDen": 96 });
            } catch (e2) {
              if ((e2 instanceof RangeError)) {
                blocked += 1;
              }
            }
            try {
              createCoupledOrbit({ "frameTag": "ORBIT_COUPLE_CMD", "baseRatioNum": 60, "baseRatioDen": 96 });
            } catch (e3) {
              if ((e3 instanceof RangeError)) {
                blocked += 1;
              }
            }
            if (!((blocked === 3))) return false;
            return true;
          }
          var _opsObj = {
            projectCoupledPressureInto: projectCoupledPressureInto,
            createCoupledOrbit: createCoupledOrbit
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepCoupleFwd,
            stepRev: stepCoupleRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_atoms);
    })();

    (function registerCartridgeScope_4() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.galois_dac",
        kind: "codec",
        requires: [],
        pins: { in: "z2_rail_bus", out: "pcm_int24_48k" },
        doc: {
          summary: "Layer-0 domain-blind Orbit <-> Dual-Wave Tap: Line 12 Galois conjugate projection ((a + b*sqrt(2), a - b*sqrt(2)), shearMode 0) and division-free Pell unit shear ((a + b, a + 2*b), det == +1, shearMode 1), both recovering regRailA and regRailB to 0 LSB.",
          in: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit, shearMode }",
          out: "PCM24_STEREO { frameTag: 'PCM24_STEREO', pcmL, pcmR, regRailA, regRailB, regBSqrt2, peakInt24, headroomScaleQ14, widthQ10, galoisExact: 1 }",
          rosettaRef: ["KERNEL", "L01", "L10_EXT_QUAD4", "L12"],
          guards: ["Regulate joint headroom BEFORE projection so both shearMode 0 (invertBSqrt2Exact) and shearMode 1 (Pell det == +1) recover regRailA and regRailB to 0 LSB across 100% of ticks.", "Enforce strict RangeError bounds on widthQ10 (0..1024), fades, quadOrbit, and shearMode via DQF.assertOrbitalPort (0 silent clampInt coercion, CLASS-39).", "Reject any domain-specific parameters at the Wave Tap boundary via DQF.assertOrbitalPort (CLASS-35/40)."]
        },
        datum: function () { return {"frameTag": "Z2_RAIL_BUS", "railA": [0, 1200000, -1200000, 0], "railB": [0, 400000, -400000, 0], "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0}; },
        create: function (ports) {
          var FULL_SCALE_24 = 8388607;
          var SQRT2_Q16 = 92682;
          var ONE_Q16 = 65536;
          var ONE_Q10 = 1024;
          var SCHEMA_GALOIS_IN = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}, "fadeInSamples": {"kind": "int", "min": 0, "max": 960000}, "fadeOutSamples": {"kind": "int", "min": 0, "max": 960000}, "quadOrbit": {"kind": "int", "min": 0, "max": 1}, "shearMode": {"kind": "int", "min": 0, "max": 1}, "cmdMeta": {"kind": "frame"}};
          var SCHEMA_GALOIS_OUT = {"pcmL": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "required": true}, "pcmR": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "regRailA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "regRailB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "regBSqrt2": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "widthRemB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "elemMin": -1024, "elemMax": 1024}, "scaleRemA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "elemMin": -16384, "elemMax": 16384}, "scaleRemB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "elemMin": -16384, "elemMax": 16384}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "headroomScaleQ14": {"kind": "int", "min": 1, "max": 16384}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}, "shearMode": {"kind": "int", "min": 0, "max": 1}, "galoisExact": {"kind": "int", "min": 0, "max": 1}};
          function invertBSqrt2Exact(bSqrt2In) {
            /* @dqf:L1357 [% LEVER] */
            return floorDivPosV3(((bSqrt2In * ONE_Q16) + (SQRT2_Q16 - 1)), SQRT2_Q16);
          }
          function tapWavePairInto(aIn, bIn, shearModeIn, outWave2) {
            /* @dqf:L1363 [= MESH] */
            var a = cleanZero(cleanZero(Math.trunc((aIn || 0))));
            var b = cleanZero(cleanZero(Math.trunc((bIn || 0))));
            if ((shearModeIn === 1)) {
              outWave2[0] = cleanZero((a + b));
              outWave2[1] = cleanZero((a + (2 * b)));
            } else {
              var bs = cleanZero(floorDivPow2V3((b * SQRT2_Q16), ONE_Q16));
              outWave2[0] = cleanZero((a + bs));
              outWave2[1] = cleanZero((a - bs));
            }
            return outWave2;
          }
          function untapWavePairInto(wPosIn, wNegIn, shearModeIn, outOrbit2) {
            /* @dqf:L1379 [= MESH] */
            var wPos = cleanZero(cleanZero(Math.trunc((wPosIn || 0))));
            var wNeg = cleanZero(cleanZero(Math.trunc((wNegIn || 0))));
            if ((shearModeIn === 1)) {
              var bPell = cleanZero((wNeg - wPos));
              outOrbit2[0] = cleanZero((wPos - bPell));
              outOrbit2[1] = bPell;
            } else {
              var aRec = cleanZero(floorShr1((wPos + wNeg)));
              var bsRec = floorShr1((wPos - wNeg));
              outOrbit2[0] = aRec;
              outOrbit2[1] = cleanZero(invertBSqrt2Exact(bsRec));
            }
            return outOrbit2;
          }
          function projectGaloisStereo(busIn) {
            assertOrbitalPort("dqf.galois_dac", busIn, "Z2_RAIL_BUS", SCHEMA_GALOIS_IN);
            /* @dqf:L1397 [$ becklin] */
            var railA = busIn.railA;
            var railB = busIn.railB;
            var n = railA.length;
            var widthQ10 = ((busIn.widthQ10 === undefined) ? 512 : busIn.widthQ10);
            var fadeIn = ((busIn.fadeInSamples === undefined) ? 0 : Math.min(n, busIn.fadeInSamples));
            var fadeOut = ((busIn.fadeOutSamples === undefined) ? 0 : Math.min(n, busIn.fadeOutSamples));
            var quadOrbit = ((busIn.quadOrbit === undefined) ? 0 : busIn.quadOrbit);
            var shearMode = ((busIn.shearMode === undefined) ? 0 : busIn.shearMode);
            var regA = new Int32Array(n);
            var regRailB = new Int32Array(n);
            var regBSqrt2 = new Int32Array(n);
            var pcmL = new Int32Array(n);
            var pcmR = new Int32Array(n);
            if ((n === 0)) {
              var emptyOut = { "frameTag": "PCM24_STEREO", "pcmL": pcmL, "pcmR": pcmR, "regRailA": regA, "regRailB": regRailB, "regBSqrt2": regBSqrt2, "peakInt24": 0, "headroomScaleQ14": 16384, "widthQ10": widthQ10, "galoisExact": 1 };
              if ((shearMode !== 0)) {
                emptyOut.shearMode = shearMode;
              }
              return emptyOut;
            }
            var maxJoint = 0;
            var quadPhase = 0;
            var emitLosslessRem = (((fadeIn === 0) && (fadeOut === 0)) && (quadOrbit === 0));
            var widthRemB = (((emitLosslessRem && (widthQ10 > 0)) && (widthQ10 < ONE_Q10)) ? new Int16Array(n) : null);
            for (var i = 0; i < n; i++) {
              var a = cleanZero(Math.trunc((railA[i] || 0)));
              var b = ((railB && (i < railB.length)) ? cleanZero(Math.trunc((railB[i] || 0))) : 0);
              if (((fadeIn > 1) && (i < fadeIn))) {
                a = truncDivV3((a * i), (fadeIn - 1));
                b = truncDivV3((b * i), (fadeIn - 1));
              }
              if (((fadeOut > 1) && (i >= (n - fadeOut)))) {
                var rem = ((n - 1) - i);
                a = truncDivV3((a * rem), (fadeOut - 1));
                b = truncDivV3((b * rem), (fadeOut - 1));
              }
              var bScaled = b;
              if ((widthQ10 !== ONE_Q10)) {
                var prodW = (b * widthQ10);
                bScaled = truncDivV3(prodW, ONE_Q10);
                if (widthRemB) {
                  widthRemB[i] = cleanZero((prodW - (bScaled * ONE_Q10)));
                }
              }
              if ((quadOrbit === 1)) {
                quadPhase = ((quadPhase + 1) % 26666);
                var qTri = ((quadPhase < 13333) ? (quadPhase - 6666) : (20000 - quadPhase));
                bScaled = cleanZero(Math.trunc(((bScaled * qTri)) / 6666));
              }
              regA[i] = cleanZero(a);
              regRailB[i] = cleanZero(bScaled);
              var absBProjBound = ((shearMode === 1) ? (2 * Math.abs(bScaled)) : truncDivV3(((Math.abs(bScaled) * SQRT2_Q16) + (ONE_Q16 - 1)), ONE_Q16));
              var joint = (Math.abs(a) + absBProjBound);
              if ((joint > maxJoint)) {
                maxJoint = joint;
              }
            }
            var scaleQ14 = 16384;
            if ((maxJoint > FULL_SCALE_24)) {
              scaleQ14 = Math.max(1, truncDivV3(((FULL_SCALE_24 - 2) * 16384), maxJoint));
            }
            var scaleRemA = ((emitLosslessRem && (scaleQ14 < 16384)) ? new Int16Array(n) : null);
            var scaleRemB = ((emitLosslessRem && (scaleQ14 < 16384)) ? new Int16Array(n) : null);
            var peakInt24 = 0;
            var wave2 = [0, 0];
            for (var k = 0; k < n; k++) {
              var aPre = regA[k];
              var bPre = regRailB[k];
              var aUse = aPre;
              var bReg = bPre;
              if ((scaleQ14 < 16384)) {
                var prodA = (aPre * scaleQ14);
                var prodB = (bPre * scaleQ14);
                aUse = cleanZero(cleanZero(Math.trunc((prodA) / 16384)));
                bReg = cleanZero(cleanZero(Math.trunc((prodB) / 16384)));
                if (scaleRemA) {
                  scaleRemA[k] = cleanZero((prodA - (aUse * 16384)));
                }
                if (scaleRemB) {
                  scaleRemB[k] = cleanZero((prodB - (bReg * 16384)));
                }
              }
              tapWavePairInto(aUse, bReg, shearMode, wave2);
              var vL = wave2[0];
              var vR = wave2[1];
              regA[k] = aUse;
              regRailB[k] = bReg;
              regBSqrt2[k] = ((shearMode === 1) ? bReg : cleanZero(floorDivPow2V3((bReg * SQRT2_Q16), ONE_Q16)));
              pcmL[k] = vL;
              pcmR[k] = vR;
              var mL = Math.abs(vL);
              var mR = Math.abs(vR);
              if ((mL > peakInt24)) {
                peakInt24 = mL;
              }
              if ((mR > peakInt24)) {
                peakInt24 = mR;
              }
            }
            var outFrame = { "frameTag": "PCM24_STEREO", "pcmL": pcmL, "pcmR": pcmR, "regRailA": regA, "regRailB": regRailB, "regBSqrt2": regBSqrt2, "peakInt24": peakInt24, "headroomScaleQ14": scaleQ14, "widthQ10": widthQ10, "galoisExact": 1 };
            if (widthRemB) {
              outFrame.widthRemB = widthRemB;
            }
            if (scaleRemA) {
              outFrame.scaleRemA = scaleRemA;
            }
            if (scaleRemB) {
              outFrame.scaleRemB = scaleRemB;
            }
            if ((shearMode !== 0)) {
              outFrame.shearMode = shearMode;
            }
            return outFrame;
          }
          function decodeGaloisStereo(stereoIn) {
            assertOrbitalPort("dqf.galois_dac", stereoIn, "PCM24_STEREO", SCHEMA_GALOIS_OUT);
            /* @dqf:L1544 [$ becklin] */
            var pcmL = stereoIn.pcmL;
            var pcmR = stereoIn.pcmR;
            var n = pcmL.length;
            var widthQ10 = ((stereoIn.widthQ10 === undefined) ? 512 : stereoIn.widthQ10);
            var shearMode = ((stereoIn.shearMode === undefined) ? 0 : stereoIn.shearMode);
            var scaleQ14 = ((stereoIn.headroomScaleQ14 === undefined) ? 16384 : stereoIn.headroomScaleQ14);
            var sRemA = ((((scaleQ14 < 16384) && stereoIn.scaleRemA) && (stereoIn.scaleRemA.length >= n)) ? stereoIn.scaleRemA : null);
            var sRemB = ((((scaleQ14 < 16384) && stereoIn.scaleRemB) && (stereoIn.scaleRemB.length >= n)) ? stereoIn.scaleRemB : null);
            var wRemB = (((((widthQ10 > 0) && (widthQ10 < ONE_Q10)) && stereoIn.widthRemB) && (stereoIn.widthRemB.length >= n)) ? stereoIn.widthRemB : null);
            var outA = new Int32Array(n);
            var outB = new Int32Array(n);
            var orb2 = [0, 0];
            for (var i = 0; i < n; i++) {
              var vL = cleanZero(Math.trunc((pcmL[i] || 0)));
              var vR = ((pcmR && (i < pcmR.length)) ? cleanZero(Math.trunc((pcmR[i] || 0))) : vL);
              untapWavePairInto(vL, vR, shearMode, orb2);
              var aRec = orb2[0];
              var bRegRec = orb2[1];
              if (sRemA) {
                aRec = truncDivV3(((aRec * 16384) + cleanZero(Math.trunc((sRemA[i] || 0)))), scaleQ14);
              }
              if (sRemB) {
                bRegRec = truncDivV3(((bRegRec * 16384) + cleanZero(Math.trunc((sRemB[i] || 0)))), scaleQ14);
              }
              outA[i] = cleanZero(aRec);
              if ((widthQ10 === ONE_Q10)) {
                outB[i] = cleanZero(bRegRec);
              } else if (wRemB) {
                outB[i] = cleanZero(truncDivV3(((bRegRec * ONE_Q10) + cleanZero(Math.trunc((wRemB[i] || 0)))), widthQ10));
              } else if ((widthQ10 > 0)) {
                var halfW = cleanZero(Math.trunc((widthQ10) / 2));
                outB[i] = cleanZero(truncDivV3(((bRegRec * ONE_Q10) + ((bRegRec >= 0) ? halfW : (-halfW))), widthQ10));
              } else {
                outB[i] = 0;
              }
            }
            var outBus = { "frameTag": "Z2_RAIL_BUS", "railA": outA, "railB": outB, "widthQ10": widthQ10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
            if ((shearMode !== 0)) {
              outBus.shearMode = shearMode;
            }
            return outBus;
          }
          function verifyCompiledBrick() {
            var n = 512;
            var hotA = new Int32Array(n);
            var hotB = new Int32Array(n);
            for (var i = 0; i < n; i++) {
              hotA[i] = (((i * 37199) % 14000000) - 7000000);
              hotB[i] = (((i * 25117) % 8000000) - 4000000);
            }
            var proj = projectGaloisStereo({ "frameTag": "Z2_RAIL_BUS", "railA": hotA, "railB": hotB, "widthQ10": 640, "fadeInSamples": 32, "fadeOutSamples": 48, "quadOrbit": 0 });
            if (!(((proj.peakInt24 > 0) && (proj.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((((proj.pcmL[0] === 0) && (proj.pcmR[0] === 0)) && (proj.pcmL[(n - 1)] === 0)) && (proj.pcmR[(n - 1)] === 0)))) return false;
            for (var k = 0; k < n; k++) {
              if (!(((proj.pcmL[k] + proj.pcmR[k]) === (2 * proj.regRailA[k])))) return false;
              if (!(((proj.pcmL[k] - proj.pcmR[k]) === (2 * proj.regBSqrt2[k])))) return false;
              if (!((invertBSqrt2Exact(floorShr1((proj.pcmL[k] - proj.pcmR[k]))) === proj.regRailB[k]))) return false;
            }
            var dec = decodeGaloisStereo(proj);
            for (var m = 0; m < n; m++) {
              if (!((dec.railA[m] === proj.regRailA[m]))) return false;
            }
            var uA = new Int32Array([(-2200000), (-1), 0, 1, 17, (-3719), 3719, 2100000]);
            var uB = new Int32Array([1800000, (-1), 0, 1, (-12), (-2999), 2999, (-1500000)]);
            for (var sm = 0; sm <= 1; sm++) {
              var uProj = projectGaloisStereo({ "frameTag": "Z2_RAIL_BUS", "railA": uA, "railB": uB, "widthQ10": 1024, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "shearMode": sm });
              var uDec = decodeGaloisStereo(uProj);
              for (var u = 0; u < uA.length; u++) {
                if (!(((uDec.railA[u] === uA[u]) && (uDec.railB[u] === uB[u])))) return false;
              }
            }
            var blocked = false;
            try {
              projectGaloisStereo({ "frameTag": "Z2_RAIL_BUS", "railA": hotA, "railB": hotB, "foreignDomainMode": 2 });
            } catch (errF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              projectGaloisStereo({ "frameTag": "Z2_RAIL_BUS", "railA": uA, "railB": uB, "widthQ10": 5000 });
            } catch (eW) {
              blockedRange = (eW instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            FULL_SCALE_24: FULL_SCALE_24,
            SQRT2_Q16: SQRT2_Q16,
            invertBSqrt2Exact: invertBSqrt2Exact,
            tapWavePairInto: tapWavePairInto,
            untapWavePairInto: untapWavePairInto,
            projectGaloisStereo: projectGaloisStereo,
            decodeGaloisStereo: decodeGaloisStereo
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: projectGaloisStereo,
            decode: decodeGaloisStereo,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_atoms);
    })();

    return DQF;
  }

  install_rosetta_atoms._dqfInstallId = "install_rosetta_atoms";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_atoms);
  }
  if (root && root.DQF) {
    root.DQF.install_rosetta_atoms = install_rosetta_atoms;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_atoms: install_rosetta_atoms };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
