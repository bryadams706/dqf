/* @dqf-generated-from src/dqf/l02_tape.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/l02_tape.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/l02_tape.cart.dqf
 * Bricks (1): dqf.l02_tape
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_l02_tape(DQF) {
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
        id: "dqf.l02_tape",
        kind: "duplex",
        requires: [],
        optional: ["z2.p0_quadrature", "zint.uleb128"],
        legacyAlias: "l02",
        pins: { in: "z2_pair", out: "l02_ops" },
        doc: {
          summary: "Bidirectional L02 (P0..P7) Syracuse contraction codec & S38 division-free preimage stepper.",
          in: "[a, b] coordinate in Z[sqrt(2)]",
          out: "number[] P0..P7 opcode tape to #@(0,0) (decode replays exact [a, b] from origin)",
          rosettaRef: ["KERNEL", "L02", "L03", "S08", "S09", "S10", "S28", "S37", "S38", "S52", "S76"],
          guards: ["Use floor-by-2 arithmetic across all 4 quadrants (never Math.trunc(x/2) on negative odd values) and preserve S38 Zone-II' bijection."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.l02_p0_chamber` (alias: `p0_bus`, rail: `u27_mul_rail`, R=54794158) ---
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
              throw new RangeError("dqf.l02_tape.p0_bus.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.l02_tape.p0_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.p0_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_p0_bus_0_p0(bus, 0, 2)) {
              latchTailFuseFwd_p0_bus(ch, 1);
              throw new RangeError("dqf.l02_tape.p0_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p0 (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_p0_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.l02_tape.p0_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.p0_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_p0_bus_0_p0(bus, 2, 0)) {
              latchHeadFuseRev_p0_bus(ch, 0);
              throw new RangeError("dqf.l02_tape.p0_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p0 (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_p0_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.l02_tape.p0_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.p0_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.l02_tape.p0_bus.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.l02_tape.p0_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.p0_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.l02_tape.p0_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.l02_tape.p0_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.p0_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_p0_bus_0_p0(bus, 0, 2)) {
                latchTailFuseFwd_p0_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.p0_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage p0 (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_p0_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.l02_tape.p0_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.l02_tape.p0_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.l02_tape.p0_bus.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.p0_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_p0_bus_0_p0(bus, 2, 0)) {
                latchHeadFuseRev_p0_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.p0_bus.stepBlockRev: [!] BREAKER fuse tripped at stage p0 (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_p0_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.l02_p0_chamber",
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
          // --- Enclosed `BASE` Chamber `dqf.base.l02_odd_chamber` (alias: `odd_bus`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_ODD_BUS_R = 54794158;
          var CHAMBER_ODD_BUS_MAX = 109588316;
          var CHAMBER_ODD_BUS_FUSE = 4294967295;
          function orbFwd_odd_bus_0_snap(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            if (!((((Wa & 1) ^ (R & 1)) !== 0))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var s = (((((Wa < R) ? 1 : 0) ^ ((Wb <= R) ? 1 : 0)) !== 0) ? -1 : 1);
            var d0 = (1 - ((Wb & 1) ^ (R & 1)));
            var _o0 = (((R + 1) + (1 - s)) + d0);
            var _o1 = (((R * 2) + ((s === 1) ? (Wb - R) : -((Wb - R)))) - cleanZero((((Wa + R) - 1)) >> 1));
            var _o2 = cleanZero(((((((R * 2) + R) + ((s === 1) ? (Wa - R) : -((Wa - R)))) + d0) - Wb)) >> 1);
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
          function orbRev_odd_bus_0_snap(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wop = bus[outOff + 0];
            var Wc = bus[outOff + 1];
            var Wd = bus[outOff + 2];
            if (Wop === 4294967295 || Wop > 109588316 || Wc === 4294967295 || Wc > 109588316 || Wd === 4294967295 || Wd > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var s = (((Wop - R) <= 2) ? 1 : -1);
            var d0 = (((Wop - R) - 1) & 1);
            var u = (((Wc - R) * 2) - 1);
            var v = (((Wd - R) * 2) - d0);
            var candA = ((R + u) + ((s === 1) ? (v * 2) : -((v * 2))));
            var candB = ((R + ((s === 1) ? u : -(u))) + v);
            if (!((((((Wop >= (R + 1)) && (Wop <= (R + 4))) && ((candA >= 0) && (candA <= 109588316))) && ((candB >= 0) && (candB <= 109588316))) && ((((((candA < R) ? 1 : 0) ^ ((candB <= R) ? 1 : 0)) !== 0) ? -1 : 1) === s)))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var s = (((Wop - R) <= 2) ? 1 : -1);
            var d0 = (((Wop - R) - 1) & 1);
            var u = (((Wc - R) * 2) - 1);
            var v = (((Wd - R) * 2) - d0);
            var _i0 = ((R + u) + ((s === 1) ? (v * 2) : -((v * 2))));
            var _i1 = ((R + ((s === 1) ? u : -(u))) + v);
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            return true;
          }
          function latchTailFuseFwd_odd_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_odd_bus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_odd_bus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.l02_tape.odd_bus.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_odd_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.odd_bus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_odd_bus_0_snap(bus, 0, 2)) {
              latchTailFuseFwd_odd_bus(ch, 1);
              throw new RangeError("dqf.l02_tape.odd_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage snap (OP_FWD).");
            }
            return [bus[2], bus[3], bus[4]];
          }
      
          function stepBusRev_odd_bus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.l02_tape.odd_bus.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_odd_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.odd_bus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_odd_bus_0_snap(bus, 2, 0)) {
              latchHeadFuseRev_odd_bus(ch, 0);
              throw new RangeError("dqf.l02_tape.odd_bus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage snap (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_odd_bus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.l02_tape.odd_bus.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_odd_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.odd_bus: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_odd_bus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_odd_bus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.l02_tape.odd_bus.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_odd_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.odd_bus: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_odd_bus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_odd_bus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.l02_tape.odd_bus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.l02_tape.odd_bus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 3 && nf > 1) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 3).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_odd_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.odd_bus.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_odd_bus_0_snap(bus, 0, 2)) {
                latchTailFuseFwd_odd_bus(ch, 1);
                throw new RangeError("dqf.l02_tape.odd_bus.stepBlockFwd: [!] BREAKER fuse tripped at stage snap (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_odd_bus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.l02_tape.odd_bus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.l02_tape.odd_bus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 3 && nf > 1) {
              throw new RangeError("dqf.l02_tape.odd_bus.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 2).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_odd_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.odd_bus.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_odd_bus_0_snap(bus, 2, 0)) {
                latchHeadFuseRev_odd_bus(ch, 0);
                throw new RangeError("dqf.l02_tape.odd_bus.stepBlockRev: [!] BREAKER fuse tripped at stage snap (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_odd_bus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.l02_odd_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158))] },
            { stage: "snap", raw: [bus[2], bus[3], bus[4]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158))] }
              ]
            };
          }
      
          function createChamber_odd_bus() {
            var bus = new Uint32Array(5);
            for (var bi = 0; bi < 5; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_odd_bus,
              stepBusRev: pubStepBusRev_odd_bus,
              stepSignedFwd: pubStepSignedFwd_odd_bus,
              stepSignedRev: pubStepSignedRev_odd_bus,
              stepBlockFwd: pubStepBlockFwd_odd_bus,
              stepBlockRev: pubStepBlockRev_odd_bus,
              inspectBus: pubInspectBus_odd_bus
            };
          }
          function pubStepBusFwd_odd_bus(uIn) { return stepBusFwd_odd_bus(chamber_odd_bus, uIn); }
          function pubStepBusRev_odd_bus(uOut) { return stepBusRev_odd_bus(chamber_odd_bus, uOut); }
          function pubStepSignedFwd_odd_bus(sIn) { return stepSignedFwd_odd_bus(chamber_odd_bus, sIn); }
          function pubStepSignedRev_odd_bus(sOut) { return stepSignedRev_odd_bus(chamber_odd_bus, sOut); }
          function pubStepBlockFwd_odd_bus(inB, outB, nf) { return stepBlockFwd_odd_bus(chamber_odd_bus, inB, outB, nf); }
          function pubStepBlockRev_odd_bus(outB, inB, nf) { return stepBlockRev_odd_bus(chamber_odd_bus, outB, inB, nf); }
          function pubInspectBus_odd_bus() { return inspectBus_odd_bus(chamber_odd_bus); }
          var chamber_odd_bus = createChamber_odd_bus();
          var _optRef_z2Port = null;
          function _getOpt_z2Port() {
            if (_optRef_z2Port !== null) return _optRef_z2Port;
            _optRef_z2Port = ports.optional("z2.p0_quadrature");
            return _optRef_z2Port;
          }
          var z2Port = {
            get: _getOpt_z2Port,
            get ops() { var p = _getOpt_z2Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_z2Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_z2Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_z2Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_z2Port(); return p ? p.stepRev : null; }
          };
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
          /* Rosetta clause bound: S52.HyperbolicDeshear */
          /* Rosetta clause bound: S76.BackwardsL02_AffineLoop */
          var CEIL_SQ53 = 94906265;
          var CEIL_B_NORM53 = 67108863;
          var CEIL_MUL53 = 54794158;
          var CEIL_LIN53 = 1286742750677284;
          var HALF_CH_P0 = 27397079;
          var PREIMAGE_CACHE = {};
          function stepFwd53Raw(aIn, bIn) {
            /* @dqf:L45 [% LEVER] */
            if (((((!isSafeIntV3(aIn)) || (!isSafeIntV3(bIn))) || (Math.abs(aIn) > CEIL_LIN53)) || (Math.abs(bIn) > CEIL_LIN53))) {
              throw new RangeError("53-bit linear ceiling 1,286,742,750,677,284 exceeded in L02 stepFwd53Raw.");
            }
            if (((aIn === 0) && (bIn === 0))) {
              return [7, 0, 0];
            }
            if (((aIn & 1) === 0)) {
              if (((Math.abs(aIn) <= CEIL_MUL53) && (Math.abs(bIn) <= CEIL_MUL53))) {
                var p0Ch = stepSignedFwd_p0_bus(chamber_p0_bus, [aIn, bIn]);
                return [0, p0Ch[0], p0Ch[1]];
              }
              return [0, cleanZero(bIn), floorShr1(aIn)];
            }
            if (((Math.abs(aIn) <= CEIL_MUL53) && (Math.abs(bIn) <= CEIL_MUL53))) {
              return stepSignedFwd_odd_bus(chamber_odd_bus, [aIn, bIn]);
            }
            var aNeg = ((aIn < 0) ? 1 : 0);
            var bLe0 = ((bIn <= 0) ? 1 : 0);
            var s = (1 - (2 * (aNeg ^ bLe0)));
            var d0 = (1 ^ (bIn & 1));
            var op = ((1 + (1 - s)) + d0);
            var c = cleanZero(((s * bIn) - floorShr1(aIn)));
            var d = floorShr1((((s * aIn) - bIn) + 1));
            return [op, c, d];
          }
          function stepRev53Raw(op, c53, d53) {
            /* @dqf:L74 [% LEVER] */
            if (((((!isSafeIntV3(c53)) || (!isSafeIntV3(d53))) || (Math.abs(c53) > CEIL_LIN53)) || (Math.abs(d53) > CEIL_LIN53))) {
              throw new RangeError("53-bit linear ceiling 1,286,742,750,677,284 exceeded in L02 stepRev53Raw.");
            }
            if ((op === 0)) {
              if (((Math.abs(c53) <= CEIL_MUL53) && (Math.abs(d53) <= HALF_CH_P0))) {
                return stepSignedRev_p0_bus(chamber_p0_bus, [c53, d53]);
              }
              return [cleanZero((2 * d53)), cleanZero(c53)];
            }
            if (((op >= 1) && (op <= 4))) {
              var idx = (op - 1);
              var s = ((idx < 2) ? 1 : (-1));
              var d0 = (idx & 1);
              var u = ((2 * c53) - 1);
              var v = ((2 * d53) - d0);
              var candA = cleanZero((u + ((2 * v) * s)));
              var candB = cleanZero(((u * s) + v));
              var candSign = (1 - (2 * (((candA < 0) ? 1 : 0) ^ ((candB <= 0) ? 1 : 0))));
              if ((((((Math.abs(c53) <= CEIL_MUL53) && (Math.abs(d53) <= CEIL_MUL53)) && (Math.abs(candA) <= CEIL_MUL53)) && (Math.abs(candB) <= CEIL_MUL53)) && (candSign === s))) {
                return stepSignedRev_odd_bus(chamber_odd_bus, [op, c53, d53]);
              }
              return [candA, candB];
            }
            if ((op === 5)) {
              return [cleanZero(((3 * c53) + (4 * d53))), cleanZero(((2 * c53) + (3 * d53)))];
            }
            if ((op === 6)) {
              return [cleanZero((c53 + (2 * d53))), cleanZero((c53 + d53))];
            }
            if ((op === 7)) {
              return [0, 0];
            }
            throw new Error(("Illegal L02 opcode P" + op));
          }
          function s38ForcedSign53(c, d, d0) {
            /* @dqf:L112 [= MESH] */
            var u = ((2 * c) - 1);
            var v = ((2 * d) - d0);
            if ((v === 0)) {
              return 0;
            }
            var uPos = (u > 0);
            var vPos = (v > 0);
            var au = Math.abs(u);
            var av = Math.abs(v);
            var av2 = (2 * av);
            if ((uPos === vPos)) {
              if (((uPos && (au >= av)) && (au < av2))) {
                return 1;
              }
              if ((((!uPos) && (au > av)) && (au < av2))) {
                return 1;
              }
            } else {
              if ((((!uPos) && (au >= av)) && (au < av2))) {
                return (-1);
              }
              if (((uPos && (au > av)) && (au < av2))) {
                return (-1);
              }
            }
            return 0;
          }
          function s38ForcedSignZ(cIn, dIn, d0) {
            /* @dqf:L143 [= MESH] */
            var Z = zintPort.ops;
            var c = Z.from(cIn);
            var d = Z.from(dIn);
            var u = c.shl(1).sub(Z.Z1);
            var v = d.shl(1).sub(((d0 === 1) ? Z.Z1 : Z.Z0));
            if (v.isZero()) {
              return 0;
            }
            var uPos = u.isPos();
            var vPos = v.isPos();
            var au = u.abs();
            var av = v.abs();
            var av2 = av.shl(1);
            if ((uPos === vPos)) {
              if (((uPos && au.ge(av)) && au.lt(av2))) {
                return 1;
              }
              if ((((!uPos) && au.gt(av)) && au.lt(av2))) {
                return 1;
              }
            } else {
              if ((((!uPos) && au.ge(av)) && au.lt(av2))) {
                return (-1);
              }
              if (((uPos && au.gt(av)) && au.lt(av2))) {
                return (-1);
              }
            }
            return 0;
          }
          function stepFwd(pair) {
            /* @dqf:L177 [% LEVER] */
            var aIn = pair[0];
            var bIn = pair[1];
            var Z = zintPort.ops;
            if ((((!Z) && ((typeof (aIn)) === "number")) && ((typeof (bIn)) === "number"))) {
              var st53 = stepFwd53Raw(aIn, bIn);
              var op53 = st53[0];
              if ((op53 === 7)) {
                return { "op": 7, "next": [0, 0], "note": "P7: #@(0,0) Datum Ground" };
              }
              if ((op53 === 0)) {
                return { "op": 0, "next": [st53[1], st53[2]], "note": "P0: /(0,1) -> (b, a>>1)" };
              }
              var sLbl = ((op53 <= 2) ? "+1" : "-1");
              var d0_53 = ((op53 - 1) & 1);
              return { "op": op53, "next": [st53[1], st53[2]], "note": (((((("P" + op53) + ": \u03a6_{") + sLbl) + "} (d0=") + d0_53) + ")") };
            }
            if ((!Z)) {
              throw new RangeError("Non-number input in L02 stepFwd requires zint_wasm brick.");
            }
            var a = Z.from(aIn);
            var b = Z.from(bIn);
            if ((a.isZero() && b.isZero())) {
              return { "op": 7, "next": [Z.Z0, Z.Z0], "note": "P7: #@(0,0) Datum Ground" };
            }
            if ((!a.isOdd())) {
              return { "op": 0, "next": [b, a.shr(1)], "note": "P0: /(0,1) -> (b, a>>1)" };
            }
            var aNeg = (a.isNeg() ? 1 : 0);
            var bLe0 = ((b.isNeg() || b.isZero()) ? 1 : 0);
            var sNum = (1 - (2 * (aNeg ^ bLe0)));
            var d0 = (1 ^ (b.isOdd() ? 1 : 0));
            var opCode = ((1 + (1 - sNum)) + d0);
            var sb = ((sNum < 0) ? b.neg() : b);
            var sa = ((sNum < 0) ? a.neg() : a);
            var c = sb.sub(a.shr(1));
            var d = sa.sub(b).add(Z.Z1).shr(1);
            return { "op": opCode, "next": [c, d], "note": (((((("P" + opCode) + ": \u03a6_{") + ((sNum > 0) ? "+1" : "-1")) + "} (d0=") + d0) + ")") };
          }
          function stepRev(op, pair) {
            /* @dqf:L219 [% LEVER] */
            var opUse = op;
            var pairUse = pair;
            if (((opUse && ((typeof (opUse)) === "object")) && (pairUse === undefined))) {
              pairUse = (opUse.next || opUse.pair);
              opUse = opUse.op;
            }
            var Z = zintPort.ops;
            if ((((!Z) && ((typeof (pairUse[0])) === "number")) && ((typeof (pairUse[1])) === "number"))) {
              var c53 = pairUse[0];
              var d53 = pairUse[1];
              if (((((!isSafeIntV3(c53)) || (!isSafeIntV3(d53))) || (Math.abs(c53) > CEIL_LIN53)) || (Math.abs(d53) > CEIL_LIN53))) {
                throw new RangeError("53-bit linear ceiling 1,286,742,750,677,284 exceeded in L02 stepRev \u2014 attach zint_wasm brick.");
              }
              if ((opUse === 0)) {
                return { "prev": stepRev53Raw(0, c53, d53), "s38Ok": true };
              }
              if (((opUse >= 1) && (opUse <= 4))) {
                var idx53 = (opUse - 1);
                var s53 = ((idx53 < 2) ? 1 : (-1));
                var d0_53 = (idx53 & 1);
                var f53 = s38ForcedSign53(c53, d53, d0_53);
                var candPrev = stepRev53Raw(opUse, c53, d53);
                return { "prev": candPrev, "s38Ok": ((f53 === 0) || (f53 === s53)) };
              }
              if (((opUse >= 5) && (opUse <= 7))) {
                return { "prev": stepRev53Raw(opUse, c53, d53), "s38Ok": true };
              }
              throw new Error(("Illegal L02 opcode P" + opUse));
            }
            if ((!Z)) {
              throw new RangeError("Non-number input in L02 stepRev requires zint_wasm brick.");
            }
            var c = Z.from(pairUse[0]);
            var d = Z.from(pairUse[1]);
            if ((opUse === 0)) {
              return { "prev": [d.shl(1), c], "s38Ok": true };
            }
            if (((opUse >= 1) && (opUse <= 4))) {
              var idx = (opUse - 1);
              var sNum = ((idx < 2) ? 1 : (-1));
              var d0 = (idx & 1);
              var forced = s38ForcedSignZ(c, d, d0);
              var u = c.shl(1).sub(Z.Z1);
              var v = d.shl(1).sub(((d0 === 1) ? Z.Z1 : Z.Z0));
              var prod = Z.mulZ2([u, v], [Z.Z1, Z.fromNum(sNum)]);
              return { "prev": prod, "s38Ok": ((forced === 0) || (forced === sNum)) };
            }
            if ((opUse === 5)) {
              return { "prev": Z.mulZ2([c, d], [Z.fromNum(3), Z.Z2]), "s38Ok": true };
            }
            if ((opUse === 6)) {
              return { "prev": Z.mulZ2([c, d], [Z.Z1, Z.Z1]), "s38Ok": true };
            }
            if ((opUse === 7)) {
              return { "prev": [Z.Z0, Z.Z0], "s38Ok": true };
            }
            throw new Error(("Illegal L02 opcode P" + opUse));
          }
          function encodeFull(aIn, bIn, recordTrace) {
            /* @dqf:L281 [$ becklin] */
            var Z = zintPort.ops;
            var use53 = (((!Z) && ((typeof (aIn)) === "number")) && ((typeof (bIn)) === "number"));
            if ((use53 && ((((!isSafeIntV3(aIn)) || (!isSafeIntV3(bIn))) || (Math.abs(aIn) > CEIL_LIN53)) || (Math.abs(bIn) > CEIL_LIN53)))) {
              throw new RangeError("53-bit linear ceiling 1,286,742,750,677,284 exceeded in L02 encode \u2014 attach zint_wasm brick.");
            }
            var cur = (use53 ? [cleanZero(aIn), cleanZero(bIn)] : [Z.from(aIn), Z.from(bIn)]);
            var ops = [];
            var trace = (recordTrace ? [] : null);
            var crcV2 = 0;
            var dSnap = 0;
            var lspin = 0;
            var zeroTouches = [];
            var oddCore = null;
            var guard = 0;
            var _wbCap_1 = 16385, _wbCnt_1 = 0;
            while (((!(use53 ? ((cur[0] === 0) && (cur[1] === 0)) : (cur[0].isZero() && cur[1].isZero()))) && (guard < 16384))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if (((!oddCore) && (use53 ? ((cur[0] & 1) !== 0) : cur[0].isOdd()))) {
                oddCore = [cur[0], cur[1]];
              }
              guard += 1;
              var before = cur;
              var st = stepFwd(cur);
              cur = st.next;
              ops.push(st.op);
              if ((st.op === 0)) {
                crcV2 += 1;
              } else if (((st.op >= 1) && (st.op <= 4))) {
                dSnap += 1;
                if ((st.op >= 3)) {
                  lspin += 1;
                }
              }
              if ((trace && (trace.length < 256))) {
                trace.push({ "step": guard, "op": ("P" + st.op), "before": before, "after": cur, "note": st.note });
              }
              var oneZero = (use53 ? (((cur[0] === 0) || (cur[1] === 0)) && (!((cur[0] === 0) && (cur[1] === 0)))) : ((cur[0].isZero() || cur[1].isZero()) && (!(cur[0].isZero() && cur[1].isZero()))));
              if ((oneZero && (zeroTouches.length < 4))) {
                zeroTouches.push((((("@(" + cur[0].toString(10)) + ",") + cur[1].toString(10)) + ")"));
              }
            }
            ops.push(7);
            var reached = (use53 ? ((cur[0] === 0) && (cur[1] === 0)) : (cur[0].isZero() && cur[1].isZero()));
            if (trace) {
              var zZero = (use53 ? [0, 0] : [Z.Z0, Z.Z0]);
              trace.push({ "step": (guard + 1), "op": "P7", "before": zZero, "after": zZero, "note": "P7: #@(0,0) Datum Ground" });
            }
            if ((!oddCore)) {
              oddCore = (use53 ? [0, 0] : [Z.Z0, Z.Z0]);
            }
            return { "ops": ops, "crcV2": crcV2, "dSnap": dSnap, "lRad": (crcV2 + (2 * dSnap)), "lspin": lspin, "oddCore": oddCore, "zeroTouches": zeroTouches, "reachedZero": reached, "trace": trace };
          }
          function decodeFull(opsIn) {
            /* @dqf:L348 [$ becklin] */
            var list = (Array.isArray(opsIn) ? opsIn.slice() : opsIn.ops.slice());
            if (((list.length > 0) && (list[(list.length - 1)] === 7))) {
              list.pop();
            }
            var Z = zintPort.ops;
            var use53 = (!Z);
            var cur = (use53 ? [0, 0] : [Z.Z0, Z.Z0]);
            var s38Violations = 0;
            var unitOps = 0;
            for (var i = (list.length - 1); i >= 0; i--) {
              var opCode = list[i];
              if ((opCode >= 5)) {
                unitOps += 1;
              }
              var r = stepRev(opCode, cur);
              if ((!r.s38Ok)) {
                s38Violations += 1;
              }
              cur = r.prev;
            }
            return { "a": cur[0], "b": cur[1], "pair": cur, "s38ZoneOk": (s38Violations === 0), "s38Canonical": ((s38Violations === 0) && (unitOps === 0)), "s38Violations": s38Violations, "unitOps": unitOps };
          }
          function encodePairToOps(pair) {
            /* @dqf:L382 [= MESH] */
            return encodeFull(pair[0], pair[1], false).ops;
          }
          function decodeOpsToPair(ops) {
            /* @dqf:L388 [= MESH] */
            return decodeFull(ops).pair;
          }
          function formatCompact(ops) {
            /* @dqf:L394 [= MESH] */
            if (((!ops) || (!ops.length))) {
              return "[P7]";
            }
            var parts = [];
            var i = 0;
            var _wbCap_2 = 32768, _wbCnt_2 = 0;
            while ((i < ops.length)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var op = ops[i];
              var run = 1;
              var _wbCap_3 = 32768, _wbCnt_3 = 0;
              while ((((i + run) < ops.length) && (ops[(i + run)] === op))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                run += 1;
              }
              if ((run >= 4)) {
                parts.push(((("P" + op) + "^") + run));
              } else {
                for (var k = 0; k < run; k++) {
                  parts.push(("P" + op));
                }
              }
              i += run;
            }
            return (("[" + parts.join(", ")) + "]");
          }
          function parseText(raw) {
            /* @dqf:L420 [= MESH] */
            var s = String((raw || "")).trim();
            if ((s.length === 0)) {
              throw new Error("Empty L02 tape input.");
            }
            var ops = [];
            var n = s.length;
            var idx = 0;
            var _wbCap_4 = 131072, _wbCnt_4 = 0;
            while ((idx < n)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var ch = s.charCodeAt(idx);
              if ((((((ch <= 32) || (ch === 44)) || (ch === 59)) || (ch === 91)) || (ch === 93))) {
                idx += 1;
                continue;
              }
              if ((ch === 35)) {
                var _wbCap_5 = 131072, _wbCnt_5 = 0;
                while (((idx < n) && (s.charCodeAt(idx) !== 10))) {
                  if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                  idx += 1;
                }
                continue;
              }
              var tokStart = idx;
              var _wbCap_6 = 131072, _wbCnt_6 = 0;
              while ((idx < n)) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                var tc = s.charCodeAt(idx);
                if (((((((tc <= 32) || (tc === 44)) || (tc === 59)) || (tc === 91)) || (tc === 93)) || (tc === 35))) {
                  break;
                }
                idx += 1;
              }
              var tok = s.slice(tokStart, idx);
              var pPos = 0;
              var firstCh = tok.charCodeAt(0);
              if (((firstCh === 80) || (firstCh === 112))) {
                pPos = 1;
              }
              if ((pPos >= tok.length)) {
                throw new Error(("Unrecognized L02 opcode token: " + tok));
              }
              var opCh = tok.charCodeAt(pPos);
              if (((opCh < 48) || (opCh > 55))) {
                throw new Error(("Unrecognized L02 opcode token: " + tok));
              }
              var code = (opCh - 48);
              pPos += 1;
              var count = 1;
              if ((pPos < tok.length)) {
                if (((tok.charCodeAt(pPos) !== 94) || ((pPos + 1) >= tok.length))) {
                  throw new Error(("Unrecognized L02 opcode token: " + tok));
                }
                pPos += 1;
                count = 0;
                var _wbCap_7 = 64, _wbCnt_7 = 0;
                while ((pPos < tok.length)) {
                  if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                  var dc = tok.charCodeAt(pPos);
                  if (((dc < 48) || (dc > 57))) {
                    throw new Error(("Unrecognized L02 opcode token: " + tok));
                  }
                  count = ((count * 10) + (dc - 48));
                  pPos += 1;
                }
              }
              if (((count < 1) || (count > 16384))) {
                throw new Error(("Opcode repeat count out of bounds: " + count));
              }
              for (var c = 0; c < count; c++) {
                ops.push(code);
              }
            }
            if ((ops.length === 0)) {
              throw new Error("No P0..P7 opcodes found.");
            }
            if ((ops[(ops.length - 1)] !== 7)) {
              ops.push(7);
            }
            return ops;
          }
          function expandPreimages(targetCrcIn, targetDsnapIn) {
            /* @dqf:L497 [= MESH] */
            var targetCrc = cleanZero(Math.trunc(targetCrcIn));
            var targetDsnap = cleanZero(Math.trunc(targetDsnapIn));
            if ((((targetCrc < 0) || (targetDsnap < 0)) || ((targetCrc + targetDsnap) > 14))) {
              throw new RangeError("L02 preimage tree depth must satisfy 0 <= CRC_v2 + D_snap <= 14.");
            }
            var cacheKey = ((targetCrc + ":") + targetDsnap);
            if (Object.prototype.hasOwnProperty.call(PREIMAGE_CACHE, cacheKey)) {
              return PREIMAGE_CACHE[cacheKey];
            }
            var states = [[0, 0, 0, 0]];
            var totalSteps = (targetCrc + targetDsnap);
            for (var depth = 0; depth < totalSteps; depth++) {
              var nextMap = Object.create(null);
              var nextList = [];
              for (var i = 0; i < states.length; i++) {
                var s = states[i];
                var ca = s[0];
                var cb = s[1];
                var g = s[2];
                var d = s[3];
                if ((g < targetCrc)) {
                  var p0 = stepRev53Raw(0, ca, cb);
                  if (((p0[0] !== 0) || (p0[1] !== 0))) {
                    var fw0 = stepFwd53Raw(p0[0], p0[1]);
                    if ((((fw0[0] === 0) && (fw0[1] === ca)) && (fw0[2] === cb))) {
                      var k0 = ((((((p0[0] + ",") + p0[1]) + ",") + (g + 1)) + ",") + d);
                      if ((!nextMap[k0])) {
                        nextMap[k0] = 1;
                        nextList.push([p0[0], p0[1], (g + 1), d]);
                      }
                    }
                  }
                }
                if ((d < targetDsnap)) {
                  for (var op = 1; op <= 4; op++) {
                    var px = stepRev53Raw(op, ca, cb);
                    var fwx = stepFwd53Raw(px[0], px[1]);
                    if ((((fwx[0] === op) && (fwx[1] === ca)) && (fwx[2] === cb))) {
                      var kx = ((((((px[0] + ",") + px[1]) + ",") + g) + ",") + (d + 1));
                      if ((!nextMap[kx])) {
                        nextMap[kx] = 1;
                        nextList.push([px[0], px[1], g, (d + 1)]);
                      }
                    }
                  }
                }
              }
              states = nextList;
            }
            var unique = Object.create(null);
            var all = [];
            for (var j = 0; j < states.length; j++) {
              if (((states[j][2] === targetCrc) && (states[j][3] === targetDsnap))) {
                var uk = ((states[j][0] + ",") + states[j][1]);
                if ((!unique[uk])) {
                  unique[uk] = 1;
                  all.push([states[j][0], states[j][1]]);
                }
              }
            }
            var orderedCone = [];
            for (var m = 0; m < all.length; m++) {
              if (((all[m][0] >= all[m][1]) && (all[m][1] >= 1))) {
                orderedCone.push([all[m][0], all[m][1]]);
              }
            }
            (orderedCone).sort(function (x, y) { return ((x[0] !== y[0]) ? (x[0] - y[0]) : (x[1] - y[1])); });
            var evenEven = [];
            var basalWindow = [];
            var basalSet = Object.create(null);
            for (var c = 0; c < orderedCone.length; c++) {
              var pa = orderedCone[c][0];
              var pb = orderedCone[c][1];
              if ((((pa & 1) === 0) && ((pb & 1) === 0))) {
                evenEven.push([pa, pb]);
              }
              if (((((pa >= 5) && (pa <= 39)) && (pb >= 1)) && (pb <= 7))) {
                basalWindow.push([pa, pb]);
                basalSet[((pa + ",") + pb)] = 1;
              }
            }
            var census = { "targetCrc": targetCrc, "targetDsnap": targetDsnap, "lRad": (targetCrc + (2 * targetDsnap)), "all": all, "orderedCone": orderedCone, "evenEven": evenEven, "basalWindow": basalWindow, "basalSet": basalSet };
            PREIMAGE_CACHE[cacheKey] = census;
            return census;
          }
          function rankNearestSubset(a0, b0, pairs, limit) {
            /* @dqf:L600 [= MESH] */
            var cap = Math.max(1, cleanZero(Math.trunc((limit || 5))));
            var scored = [];
            for (var i = 0; i < pairs.length; i++) {
              var pa = pairs[i][0];
              var pb = pairs[i][1];
              if (((Math.abs(pa) > CEIL_SQ53) || (Math.abs(pb) > CEIL_B_NORM53))) {
                throw new RangeError("53-bit asymmetric Z[sqrt(2)] ceiling (|a|<=94,906,265, |b|<=67,108,863) exceeded in solveNearestGate.");
              }
              var da = (pa - a0);
              var db = (pb - b0);
              var u = Math.abs(da);
              var uH = cleanZero(Math.trunc((u) / 10000000));
              var uL = (u - (uH * 10000000));
              var uMid = ((2 * uH) * uL);
              var uMidH = cleanZero(Math.trunc((uMid) / 10000000));
              var uMidL = (uMid - (uMidH * 10000000));
              var v = Math.abs(db);
              var vH = cleanZero(Math.trunc((v) / 10000000));
              var vL = (v - (vH * 10000000));
              var vMid = ((2 * vH) * vL);
              var vMidH = cleanZero(Math.trunc((vMid) / 10000000));
              var vMidL = (vMid - (vMidH * 10000000));
              var rawLo = (((uMidL * 10000000) + (uL * uL)) + ((vMidL * 10000000) + (vL * vL)));
              var carryHi = cleanZero(Math.trunc((rawLo) / 100000000000000));
              var distLo = (rawLo - (carryHi * 100000000000000));
              var distHi = (((((uH * uH) + uMidH) + (vH * vH)) + vMidH) + carryHi);
              var dist2 = (((distHi < 90) || ((distHi === 90) && (distLo <= 7199254740991))) ? ((distHi * 100000000000000) + distLo) : 9007199254740991);
              var norm = ((pa * pa) - ((2 * pb) * pb));
              scored.push({ "a": pa, "b": pb, "da": da, "db": db, "dist2": dist2, "distHi": distHi, "distLo": distLo, "norm": norm });
            }
            (scored).sort(function (x, y) { return ((x.distHi !== y.distHi) ? (x.distHi - y.distHi) : ((x.distLo !== y.distLo) ? (x.distLo - y.distLo) : ((Math.abs(x.norm) !== Math.abs(y.norm)) ? (Math.abs(x.norm) - Math.abs(y.norm)) : ((x.a !== y.a) ? (x.a - y.a) : (x.b - y.b))))); });
            return scored.slice(0, cap);
          }
          function mulZ2Plain53(p, q) {
            /* @dqf:L648 [= MESH] */
            return [cleanZero(((p[0] * q[0]) + ((2 * p[1]) * q[1]))), cleanZero(((p[0] * q[1]) + (p[1] * q[0])))];
          }
          function decodePlain53Ops(opsIn) {
            /* @dqf:L654 [= MESH] */
            var list = (Array.isArray(opsIn) ? opsIn.slice() : opsIn.ops.slice());
            if (((list.length > 0) && (list[(list.length - 1)] === 7))) {
              list.pop();
            }
            var cur = [0, 0];
            for (var i = (list.length - 1); i >= 0; i--) {
              cur = stepRev53Raw(list[i], cur[0], cur[1]);
            }
            return cur;
          }
          function composeAffineRev(opsIn) {
            /* @dqf:L668 [= MESH] */
            var list = (Array.isArray(opsIn) ? opsIn.slice() : opsIn.ops.slice());
            if (((list.length > 0) && (list[(list.length - 1)] === 7))) {
              list.pop();
            }
            var crc = 0;
            var dPos = 0;
            var dNeg = 0;
            var u5 = 0;
            var u6 = 0;
            for (var i = 0; i < list.length; i++) {
              var op = list[i];
              if ((op === 0)) {
                crc = (crc + 1);
              } else if (((op === 1) || (op === 2))) {
                dPos = (dPos + 1);
              } else if (((op === 3) || (op === 4))) {
                dNeg = (dNeg + 1);
              } else if ((op === 5)) {
                u5 = (u5 + 1);
              } else if ((op === 6)) {
                u6 = (u6 + 1);
              } else if ((op !== 7)) {
                throw new RangeError((("Illegal L02 opcode P" + op) + " in composeAffineRev."));
              }
            }
            var lRad = (crc + (2 * (dPos + dNeg)));
            if ((lRad > 48)) {
              throw new RangeError((("composeAffineRev 53-bit lRad ceiling 48 exceeded (" + lRad) + ")."));
            }
            var mW = (((dNeg & 1) !== 0) ? [(-1), 0] : [1, 0]);
            for (var r = 0; r < lRad; r++) {
              mW = mulZ2Plain53(mW, [0, 1]);
            }
            var eExp = (((dPos - dNeg) + (2 * u5)) + u6);
            if ((Math.abs(eExp) > 36)) {
              throw new RangeError((("composeAffineRev 53-bit Pell exponent ceiling 36 exceeded (" + eExp) + ")."));
            }
            var eUnit = ((eExp >= 0) ? [1, 1] : [(-1), 1]);
            for (var e = 0; e < Math.abs(eExp); e++) {
              mW = mulZ2Plain53(mW, eUnit);
            }
            var kW = decodePlain53Ops(list);
            var isResLoop = false;
            if (((((((lRad === 1) || (lRad === 2)) || (lRad === 3)) || (lRad === 5)) && (Math.abs((1 - mW[0])) <= CEIL_SQ53)) && (Math.abs(mW[1]) <= CEIL_B_NORM53))) {
              var dmA = (1 - mW[0]);
              var dmNorm = ((dmA * dmA) - ((2 * mW[1]) * mW[1]));
              isResLoop = (Math.abs(dmNorm) === 1);
            }
            return { "mW": mW, "kW": kW, "crcV2": crc, "dPos": dPos, "dNeg": dNeg, "u5": u5, "u6": u6, "lRad": lRad, "isResonantLoop": isResLoop };
          }
          function spliceBackwardsTapes(prefixOps, suffixOps) {
            /* @dqf:L732 [= MESH] */
            var aff1 = composeAffineRev(prefixOps);
            var dec2 = decodePlain53Ops(suffixOps);
            if (((((Math.abs(aff1.mW[0]) > CEIL_MUL53) || (Math.abs(aff1.mW[1]) > CEIL_MUL53)) || (Math.abs(dec2[0]) > CEIL_MUL53)) || (Math.abs(dec2[1]) > CEIL_MUL53))) {
              throw new RangeError("53-bit product ceiling 54,794,158 exceeded in spliceBackwardsTapes.");
            }
            var prod = mulZ2Plain53(aff1.mW, dec2);
            return [cleanZero((prod[0] + aff1.kW[0])), cleanZero((prod[1] + aff1.kW[1]))];
          }
          function solveNearestGate(aIn, bIn, opts) {
            /* @dqf:L744 [= MESH] */
            var cfg = (opts || {});
            var a0 = cleanZero(Math.trunc((((typeof (aIn)) === "number") ? aIn : Number(aIn))));
            var b0 = cleanZero(Math.trunc((((typeof (bIn)) === "number") ? bIn : Number(bIn))));
            if (((Math.abs(a0) > CEIL_SQ53) || (Math.abs(b0) > CEIL_B_NORM53))) {
              throw new RangeError("53-bit asymmetric Z[sqrt(2)] ceiling (|a|<=94,906,265, |b|<=67,108,863) exceeded in solveNearestGate.");
            }
            var tCrc = cleanZero(Math.trunc(((cfg.targetCrc !== undefined) ? cfg.targetCrc : 4)));
            var tDsnap = cleanZero(Math.trunc(((cfg.targetDsnap !== undefined) ? cfg.targetDsnap : 4)));
            if ((((tCrc < 0) || (tDsnap < 0)) || ((tCrc + tDsnap) > 36))) {
              throw new RangeError("L02 solveNearestGate depth must satisfy 0 <= CRC_v2 + D_snap <= 36.");
            }
            var lim = (cfg.limit || 5);
            if (((tCrc + tDsnap) <= 14)) {
              var census = expandPreimages(tCrc, tDsnap);
              return { "origin": [a0, b0], "targetGate": [census.targetCrc, census.targetDsnap], "splicedPrefixOps": [], "censusCounts": { "all": census.all.length, "orderedCone": census.orderedCone.length, "evenEven": census.evenEven.length, "basalWindow": census.basalWindow.length }, "nearestAll": rankNearestSubset(a0, b0, census.all, lim), "nearestOrdered": rankNearestSubset(a0, b0, census.orderedCone, lim), "nearestEvenEven": rankNearestSubset(a0, b0, census.evenEven, lim), "nearestBasal": rankNearestSubset(a0, b0, census.basalWindow, lim) };
            }
            var curA = a0;
            var curB = b0;
            var remCrc = tCrc;
            var remDsnap = tDsnap;
            var prefixOps = [];
            var _wbCap_8 = 64, _wbCnt_8 = 0;
            while ((((remCrc + remDsnap) > 8) && (!((curA === 0) && (curB === 0))))) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var st = stepFwd53Raw(curA, curB);
              if (((st[0] === 0) && (remCrc > 0))) {
                prefixOps.push(0);
                remCrc = (remCrc - 1);
                curA = st[1];
                curB = st[2];
              } else if ((((st[0] >= 1) && (st[0] <= 4)) && (remDsnap > 0))) {
                prefixOps.push(st[0]);
                remDsnap = (remDsnap - 1);
                curA = st[1];
                curB = st[2];
              } else {
                break;
              }
            }
            var _wbCap_9 = 64, _wbCnt_9 = 0;
            while (((remCrc + remDsnap) > 8)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              if ((remCrc > 0)) {
                prefixOps.push(0);
                remCrc = (remCrc - 1);
              } else if ((remDsnap > 0)) {
                prefixOps.push(1);
                remDsnap = (remDsnap - 1);
              }
            }
            var affPre = composeAffineRev(prefixOps);
            var subCensus = expandPreimages(remCrc, remDsnap);
            var liftedAll = [];
            var liftedOrd = [];
            var liftedEven = [];
            var liftedBasal = [];
            for (var li = 0; li < subCensus.all.length; li++) {
              var sp = subCensus.all[li];
              if (((((Math.abs(affPre.mW[0]) <= CEIL_MUL53) && (Math.abs(affPre.mW[1]) <= CEIL_MUL53)) && (Math.abs(sp[0]) <= CEIL_MUL53)) && (Math.abs(sp[1]) <= CEIL_MUL53))) {
                var mp = mulZ2Plain53(affPre.mW, sp);
                var la = cleanZero((mp[0] + affPre.kW[0]));
                var lb = cleanZero((mp[1] + affPre.kW[1]));
                if (((Math.abs(la) <= CEIL_SQ53) && (Math.abs(lb) <= CEIL_B_NORM53))) {
                  var tcA = la;
                  var tcB = lb;
                  var cG = 0;
                  var cD = 0;
                  var cSteps = 0;
                  var _wbCap_10 = 128, _wbCnt_10 = 0;
                  while (((!((tcA === 0) && (tcB === 0))) && (cSteps <= ((tCrc + tDsnap) + 1)))) {
                    if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.l02_tape: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                    cSteps = (cSteps + 1);
                    var fw = stepFwd53Raw(tcA, tcB);
                    if ((fw[0] === 0)) {
                      cG = (cG + 1);
                    } else if (((fw[0] >= 1) && (fw[0] <= 4))) {
                      cD = (cD + 1);
                    }
                    if (((cG > tCrc) || (cD > tDsnap))) {
                      break;
                    }
                    tcA = fw[1];
                    tcB = fw[2];
                  }
                  if (((((tcA === 0) && (tcB === 0)) && (cG === tCrc)) && (cD === tDsnap))) {
                    liftedAll.push([la, lb]);
                    if (((la >= lb) && (lb >= 1))) {
                      liftedOrd.push([la, lb]);
                      if ((((la & 1) === 0) && ((lb & 1) === 0))) {
                        liftedEven.push([la, lb]);
                      }
                      if (((((la >= 5) && (la <= 39)) && (lb >= 1)) && (lb <= 7))) {
                        liftedBasal.push([la, lb]);
                      }
                    }
                  }
                }
              }
            }
            return { "origin": [a0, b0], "targetGate": [tCrc, tDsnap], "splicedPrefixOps": prefixOps, "censusCounts": { "all": liftedAll.length, "orderedCone": liftedOrd.length, "evenEven": liftedEven.length, "basalWindow": liftedBasal.length }, "nearestAll": rankNearestSubset(a0, b0, liftedAll, lim), "nearestOrdered": rankNearestSubset(a0, b0, liftedOrd, lim), "nearestEvenEven": rankNearestSubset(a0, b0, liftedEven, lim), "nearestBasal": rankNearestSubset(a0, b0, liftedBasal, lim) };
          }
          function toSafe53OrNull(val) {
            /* @dqf:L873 [= MESH] */
            if (((typeof (val)) === "number")) {
              if (((!Number.isInteger(val)) || (Math.abs(val) > CEIL_SQ53))) {
                return null;
              }
              return val;
            }
            if ((val && ((typeof (val.toString)) === "function"))) {
              var s = val.toString(10);
              if ((s.length <= 8)) {
                var parsed = parseInt(s, 10);
                if ((Math.abs(parsed) <= CEIL_SQ53)) {
                  return parsed;
                }
              }
            }
            return null;
          }
          function pairKeyStr(p) {
            /* @dqf:L894 [= MESH] */
            return ((p[0].toString(10) + ",") + p[1].toString(10));
          }
          function computeNormKey(aIn, bIn, a53, b53) {
            /* @dqf:L900 [= MESH] */
            if (((((a53 !== null) && (b53 !== null)) && (Math.abs(a53) <= 94906265)) && (Math.abs(b53) <= 67108863))) {
              var n53 = ((a53 * a53) - ((2 * b53) * b53));
              return { "val": n53, "str": String(n53), "negStr": ((n53 === 0) ? "0" : String((-n53))), "isZero": (n53 === 0) };
            }
            var z2Ops = z2Port.ops;
            if ((((((!zintPort.ops) && z2Ops) && ((typeof (z2Ops.coneReduceZ2)) === "function")) && ((typeof (aIn)) === "number")) && ((typeof (bIn)) === "number"))) {
              var red52 = z2Ops.coneReduceZ2([aIn, bIn]);
              if ((red52.norm53 !== null)) {
                var nc53 = red52.norm53;
                return { "val": nc53, "str": String(nc53), "negStr": ((nc53 === 0) ? "0" : String((-nc53))), "isZero": (nc53 === 0) };
              }
            }
            var Z = zintPort.ops;
            if (Z) {
              var nz = Z.normZ2([aIn, bIn]);
              return { "val": nz, "str": nz.toString(10), "negStr": nz.neg().toString(10), "isZero": nz.isZero() };
            }
            throw new RangeError("53-bit ceiling 94,906,265 exceeded in scanCollisions \u2014 attach zint_wasm brick.");
          }
          function formatRhoScaleTag(diffCrc) {
            /* @dqf:L923 [= MESH] */
            if ((diffCrc === 2)) {
              return "(2,0)x Binary Octave";
            }
            if ((diffCrc === (-2))) {
              return "1/2x Binary Half-Octave";
            }
            if ((diffCrc === 1)) {
              return "(0,1)x Rho Partner";
            }
            if ((diffCrc === (-1))) {
              return "1/(0,1) Rho Partner";
            }
            return (("Rho^" + diffCrc) + " Core Partner");
          }
          function scanCollisions(pairIn, refBank, opts) {
            /* @dqf:L941 [= MESH] */
            var cfg = (opts || {});
            var aIn = pairIn[0];
            var bIn = pairIn[1];
            var a53 = toSafe53OrNull(aIn);
            var b53 = toSafe53OrNull(bIn);
            var enc = encodeFull(aIn, bIn, false);
            var originKey = ((((a53 !== null) ? String(a53) : aIn.toString(10)) + ",") + ((b53 !== null) ? String(b53) : bIn.toString(10)));
            var coreKey = pairKeyStr(enc.oddCore);
            var coreNonZero = (coreKey !== "0,0");
            var normInfo = computeNormKey(aIn, bIn, a53, b53);
            var basalSet = ((cfg.checkBasal44 === false) ? null : expandPreimages(4, 4).basalSet);
            var inBasal = Boolean((((basalSet && (a53 !== null)) && (b53 !== null)) && basalSet[((a53 + ",") + b53)]));
            var excludeId = (((cfg.excludeId !== undefined) && (cfg.excludeId !== null)) ? String(cfg.excludeId) : null);
            var list = (Array.isArray(refBank) ? refBank : []);
            var hits = [];
            var counts = { "iso_twin": 0, "rho_octave": 0, "norm_conjugate": 0, "shared_basal44": 0 };
            for (var i = 0; i < list.length; i++) {
              var ref = list[i];
              if ((!ref)) {
                continue;
              }
              var refId = String(((ref.id !== undefined) ? ref.id : ("R" + i)));
              if (((excludeId !== null) && (refId === excludeId))) {
                continue;
              }
              var ra = ((ref.a !== undefined) ? ref.a : (ref.pair ? ref.pair[0] : 0));
              var rb = ((ref.b !== undefined) ? ref.b : (ref.pair ? ref.pair[1] : 0));
              var ra53 = toSafe53OrNull(ra);
              var rb53 = toSafe53OrNull(rb);
              var refKey = ((((ra53 !== null) ? String(ra53) : ra.toString(10)) + ",") + ((rb53 !== null) ? String(rb53) : rb.toString(10)));
              var rEnc = encodeFull(ra, rb, false);
              var rNorm = computeNormKey(ra, rb, ra53, rb53);
              if ((originKey === refKey)) {
                counts.iso_twin += 1;
                hits.push({ "kind": "iso_twin", "id": refId, "label": (ref.label || refId), "pair": [ra, rb], "crcV2": rEnc.crcV2, "dSnap": rEnc.dSnap, "diffCrc": 0, "norm": rNorm.val, "tag": "Exact Register Twin" });
                continue;
              }
              if ((coreNonZero && (pairKeyStr(rEnc.oddCore) === coreKey))) {
                var diff = (enc.crcV2 - rEnc.crcV2);
                counts.rho_octave += 1;
                hits.push({ "kind": "rho_octave", "id": refId, "label": (ref.label || refId), "pair": [ra, rb], "crcV2": rEnc.crcV2, "dSnap": rEnc.dSnap, "diffCrc": diff, "norm": rNorm.val, "tag": formatRhoScaleTag(diff) });
              }
              if (((!normInfo.isZero) && (rNorm.str === normInfo.negStr))) {
                counts.norm_conjugate += 1;
                hits.push({ "kind": "norm_conjugate", "id": refId, "label": (ref.label || refId), "pair": [ra, rb], "crcV2": rEnc.crcV2, "dSnap": rEnc.dSnap, "diffCrc": (enc.crcV2 - rEnc.crcV2), "norm": rNorm.val, "tag": "Opposite-Sign Norm Conjugate" });
              }
              if ((((inBasal && (ra53 !== null)) && (rb53 !== null)) && basalSet[((ra53 + ",") + rb53)])) {
                counts.shared_basal44 += 1;
                hits.push({ "kind": "shared_basal44", "id": refId, "label": (ref.label || refId), "pair": [ra, rb], "crcV2": rEnc.crcV2, "dSnap": rEnc.dSnap, "diffCrc": (enc.crcV2 - rEnc.crcV2), "norm": rNorm.val, "tag": "Shared Basal (4,4) Stencil" });
              }
            }
            return { "origin": [aIn, bIn], "crcV2": enc.crcV2, "dSnap": enc.dSnap, "oddCore": enc.oddCore, "norm": normInfo.val, "isBasal44": inBasal, "counts": counts, "hits": hits };
          }
          function isBasal44(a, b) {
            /* @dqf:L1054 [= MESH] */
            return Boolean(expandPreimages(4, 4).basalSet[((cleanZero(Math.trunc(a)) + ",") + cleanZero(Math.trunc(b)))]);
          }
          function s38ForcedSign(c, d, d0) {
            /* @dqf:L1060 [= MESH] */
            return (zintPort.ops ? s38ForcedSignZ(c, d, d0) : s38ForcedSign53(c, d, d0));
          }
          function deshearCone(pairIn) {
            /* @dqf:L1066 [% LEVER] */
            var z2Ops = z2Port.ops;
            if (((!z2Ops) || ((typeof (z2Ops.coneReduceZ2)) !== "function"))) {
              throw new Error("dqf.l02_tape.deshearCone requires z2.p0_quadrature.");
            }
            var red = z2Ops.coneReduceZ2(pairIn);
            var coneEnc = encodeFull(red.pair[0], red.pair[1], false);
            var Z = zintPort.ops;
            var coneOut = (((Z && ((typeof (red.pair[0])) === "number")) && ((typeof (red.pair[1])) === "number")) ? [Z.from(red.pair[0]), Z.from(red.pair[1])] : red.pair);
            return { "conePair": coneOut, "dirs": red.dirs, "steps": red.steps, "normSign": red.normSign, "norm53": red.norm53, "norm": red.norm, "ops": coneEnc.ops, "crcV2": coneEnc.crcV2, "dSnap": coneEnc.dSnap, "lRad": coneEnc.lRad };
          }
          function restoreCone(bundleIn) {
            /* @dqf:L1093 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!Array.isArray(bundleIn.ops))) || (!Array.isArray(bundleIn.dirs)))) {
              throw new TypeError("dqf.l02_tape.restoreCone: expected { ops, dirs } bundle.");
            }
            var z2Ops = z2Port.ops;
            if (((!z2Ops) || ((typeof (z2Ops.coneRestoreZ2)) !== "function"))) {
              throw new Error("dqf.l02_tape.restoreCone requires z2.p0_quadrature.");
            }
            var decCone = decodeFull(bundleIn.ops);
            return z2Ops.coneRestoreZ2({ "pair": decCone.pair, "dirs": bundleIn.dirs });
          }
          function verifyCompiledBrick() {
            var dChamber_p0_bus = chamber_p0_bus.stepBusFwd([54794158, 54794158]);
            var bChamber_p0_bus = chamber_p0_bus.stepBusRev(dChamber_p0_bus);
            if (!DQF.deepEq(bChamber_p0_bus, [54794158, 54794158])) return false;
            var threwFuse_p0_bus = false;
            try { chamber_p0_bus.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_p0_bus = ef instanceof RangeError; }
            if (!threwFuse_p0_bus || chamber_p0_bus.inspectBus().tripped !== 1) return false;
            var dChamber_odd_bus = chamber_odd_bus.stepBusFwd([54794151, 54794146]);
            var bChamber_odd_bus = chamber_odd_bus.stepBusRev(dChamber_odd_bus);
            if (!DQF.deepEq(bChamber_odd_bus, [54794151, 54794146])) return false;
            var threwFuse_odd_bus = false;
            try { chamber_odd_bus.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_odd_bus = ef instanceof RangeError; }
            if (!threwFuse_odd_bus || chamber_odd_bus.inspectBus().tripped !== 1) return false;
            var s08 = encodeFull(17, 4, false);
            if (!((((s08.ops.join(",") === "2,0,4,2,3,7") && (s08.crcV2 === 1)) && (s08.dSnap === 4)))) return false;
            var parsedS08 = parseText((formatCompact([0, 0, 0, 0, 2, 4]) + " # trailing comment"));
            if (!((parsedS08.join(",") === "0,0,0,0,2,4,7"))) return false;
            var oddBus = stepSignedFwd_odd_bus(chamber_odd_bus, [17, 4]);
            var oddRev = stepSignedRev_odd_bus(chamber_odd_bus, oddBus);
            if (!((((((oddBus[0] === 2) && (oddBus[1] === (-4))) && (oddBus[2] === 7)) && (oddRev[0] === 17)) && (oddRev[1] === 4)))) return false;
            var threwZone2 = false;
            try {
              stepSignedRev_odd_bus(chamber_odd_bus, [3, 2, 1]);
            } catch (ez) {
              threwZone2 = (ez instanceof RangeError);
            }
            if (!(threwZone2)) return false;
            var s09 = encodeFull(255, 127, false);
            if (!(((s09.crcV2 === 13) && (s09.dSnap === 2)))) return false;
            var s10 = encodeFull(4161, 520, false);
            if (!(((s10.crcV2 === 8) && (s10.dSnap === 9)))) return false;
            var c44 = expandPreimages(4, 4);
            if (!(((((c44.all.length === 2762) && (c44.orderedCone.length === 351)) && (c44.evenEven.length === 94)) && (c44.basalWindow.length === 31)))) return false;
            var b0 = c44.basalWindow[0];
            var b1 = c44.basalWindow[1];
            var radar = scanCollisions([14, 10], [{ "id": "R_ISO", "a": 14, "b": 10 }, { "id": "R_CORE", "a": 7, "b": 5 }, { "id": "R_RHO", "a": 10, "b": 7 }, { "id": "R_CONJ", "a": 2, "b": 0 }]);
            if (!((((radar.counts.iso_twin === 1) && (radar.counts.rho_octave === 2)) && (radar.counts.norm_conjugate === 1)))) return false;
            var bRadar = scanCollisions(b0, [{ "id": "R_BASAL", "a": b1[0], "b": b1[1] }]);
            if (!((bRadar.counts.shared_basal44 === 1))) return false;
            var quads = [[(-14), 12], [38, (-25)], [(-38), 25], [(-17), (-4)], [0, (-9)], [(-15), 0], [(-99), 70], [(-1), 1], [(-7), 5]];
            var Z = zintPort.ops;
            for (var i = 0; i < quads.length; i++) {
              var qa = quads[i][0];
              var qb = quads[i][1];
              var enc = encodeFull(qa, qb, false);
              var dec = decodeFull(enc.ops);
              var okEq = (Z ? (dec.a.eq(qa) && dec.b.eq(qb)) : ((dec.a === qa) && (dec.b === qb)));
              if (!(((enc.reachedZero && okEq) && dec.s38Canonical))) return false;
            }
            var l03Enc = encodeFull((-106893188), 75584900, false);
            var l03Dec = decodeFull(l03Enc.ops);
            var l03Eq = (Z ? (l03Dec.a.eq((-106893188)) && l03Dec.b.eq(75584900)) : ((l03Dec.a === (-106893188)) && (l03Dec.b === 75584900)));
            if (!(((l03Enc.reachedZero && l03Eq) && l03Dec.s38Canonical))) return false;
            if (z2Port.ops) {
              var dsh = deshearCone([(-106893188), 75584900]);
              var rst = restoreCone(dsh);
              var coneEq = (Z ? (dsh.conePair[0].eq((-6844)) && dsh.conePair[1].eq(17636)) : ((dsh.conePair[0] === (-6844)) && (dsh.conePair[1] === 17636)));
              var rstEq = (Z ? (rst[0].eq((-106893188)) && rst[1].eq(75584900)) : ((rst[0] === (-106893188)) && (rst[1] === 75584900)));
              if (!((((dsh.steps === 10) && coneEq) && rstEq))) return false;
            }
            var threw67M = false;
            try {
              solveNearestGate(70000000, 70000000);
            } catch (e67) {
              threw67M = (e67 instanceof RangeError);
            }
            if (!(threw67M)) return false;
            var threw95M = false;
            try {
              solveNearestGate(95000000, 1);
            } catch (e95) {
              threw95M = (e95 instanceof RangeError);
            }
            if (!(threw95M)) return false;
            var near70M = solveNearestGate(70000000, 40000000, { "targetCrc": 4, "targetDsnap": 4, "limit": 2 });
            if (!((near70M.nearestBasal.length === 2))) return false;
            var sp17 = spliceBackwardsTapes([2, 0, 4], [2, 3]);
            if (!(((sp17[0] === 17) && (sp17[1] === 4)))) return false;
            if (!(((composeAffineRev([1, 0]).isResonantLoop && composeAffineRev([4, 4, 0]).isResonantLoop) && composeAffineRev([3, 3, 0]).isResonantLoop))) return false;
            if (!(((!composeAffineRev([0, 0, 0]).isResonantLoop) && (!composeAffineRev([1, 1]).isResonantLoop)))) return false;
            var deepNear = solveNearestGate(4161, 520, { "targetCrc": 8, "targetDsnap": 9, "limit": 3 });
            if (!((((deepNear.nearestAll.length >= 1) && (deepNear.nearestAll[0].a === 4161)) && (deepNear.nearestAll[0].b === 520)))) return false;
            return true;
          }
          var _opsObj = {
            chamber_p0_bus: chamber_p0_bus,
            chamber_odd_bus: chamber_odd_bus,
            CEIL_B_NORM53: CEIL_B_NORM53,
            CEIL_LIN53: CEIL_LIN53,
            encodeFull: encodeFull,
            decodeFull: decodeFull,
            format: formatCompact,
            parse: parseText,
            expandPreimages: expandPreimages,
            composeAffineRev: composeAffineRev,
            spliceBackwardsTapes: spliceBackwardsTapes,
            solveNearestGate: solveNearestGate,
            scanCollisions: scanCollisions,
            isBasal44: isBasal44,
            s38ForcedSign: s38ForcedSign,
            deshearCone: deshearCone,
            restoreCone: restoreCone
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePairToOps,
            decode: decodeOpsToPair,
            stepFwd: stepFwd,
            stepRev: stepRev,
            chamber_p0_bus: chamber_p0_bus,
            chamber_odd_bus: chamber_odd_bus,
            CEIL_B_NORM53: CEIL_B_NORM53,
            CEIL_LIN53: CEIL_LIN53,
            encodeFull: encodeFull,
            decodeFull: decodeFull,
            format: formatCompact,
            parse: parseText,
            expandPreimages: expandPreimages,
            composeAffineRev: composeAffineRev,
            spliceBackwardsTapes: spliceBackwardsTapes,
            solveNearestGate: solveNearestGate,
            scanCollisions: scanCollisions,
            isBasal44: isBasal44,
            s38ForcedSign: s38ForcedSign,
            deshearCone: deshearCone,
            restoreCone: restoreCone,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_l02_tape);
    })();

    return DQF;
  }

  install_l02_tape._dqfInstallId = "install_l02_tape";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_l02_tape);
  }
  if (root && root.DQF) {
    root.DQF.install_l02_tape = install_l02_tape;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_l02_tape: install_l02_tape };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
