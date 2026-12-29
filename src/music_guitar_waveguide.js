/* @dqf-generated-from src/dqf/music_guitar_waveguide.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_guitar_waveguide.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_guitar_waveguide.cart.dqf
 * Bricks (1): dqf.guitar_waveguide
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_guitar_waveguide(DQF) {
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
        id: "dqf.guitar_waveguide",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        optional: ["dqf.music_core"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Pitch-locked 12-bit (77824..81919) dispersive modal steel-string electric guitar waveguide (3-tap symmetric linear-phase wooden bridge + 1st-order Thiran fractional delay, <= 25 cent-tenths pitch accuracy across 82..880 Hz, GW1 Chiral16 1-bit self-healing).",
          in: "12-bit GW1 guitar physics spec { stringGauge, pickMaterial, bridgeWoodDamp, pickupCoilVoicing, doubleTrackMode, sympatheticCoupling } or GW1 hex + [freqTenths] note array",
          out: "GW1 Chiral16 self-healing patch hex + 48 kHz Q10 dual-jack electric guitar string signal { jackL, jackR, tailEnv10, postPickQ10 }",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S23", "S38"],
          patch: {"prefix": "GW1", "base": 77824, "span": 4096, "fields": [["stringGauge", 2], ["pickMaterial", 2], ["bridgeWoodDamp", 2], ["pickupCoilVoicing", 2], ["doubleTrackMode", 2], ["sympatheticCoupling", 2]]},
          guards: ["Exact linear-phase 3-tap symmetric wooden bridge FIR (b, 1024-2b, b) + 1st-order Thiran fractional delay preserves <= 25 cent-tenths fundamental pitch lock across 82..880 Hz across all bridgeWoodDamp 0..3 settings (CLASS-33).", "Bijective 4,096-state GW1 (77824..81919) codec returning .code on decode (CLASS-17), 32/32 1-bit Chiral16 self-healing, zero-echo Exclusion Fence (CLASS-18), and zero amplitude-to-pitch sag wobble."]
        },
        uiSpec: {"socketKind": "pcm_source_int24", "title": "GW1 Dispersive Steel-String Waveguide", "patchPrefix": "GW1", "controls": [{"key": "stringGauge", "label": "String Gauge", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Light 9-42 Slinky"], [1, "1: Studio 10-46 Nickel"], [2, "2: Medium 11-49 Wound"], [3, "3: Heavy 12-54 Drop"]]}, {"key": "pickMaterial", "label": "Pick Material", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Thumb & Felt"], [1, "1: Warm 60-mil Nylon"], [2, "2: Crisp 73-mil Tortex"], [3, "3: Heavy 114-mil Attack"]]}, {"key": "bridgeWoodDamp", "label": "Bridge Wood Damp", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Bright Brass Saddle"], [1, "1: Balanced Alder Bridge"], [2, "2: Warm Mahogany Sustain"], [3, "3: Muted Hollowbody"]]}, {"key": "pickupCoilVoicing", "label": "Pickup Voicing", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 0, "options": [[0, "0: Bridge PAF Humbucker"], [1, "1: Neck Alnico Single"], [2, "2: Pos-4 Dual-Coil Quack"], [3, "3: Hot Ceramic Rock Wall"]]}, {"key": "doubleTrackMode", "label": "Double-Track Lock", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Mono Direct Jack"], [1, "1: Tight Studio Double"], [2, "2: Wide Stereo Comb"], [3, "3: Quad Track Wall"]]}, {"key": "sympatheticCoupling", "label": "Bridge Resonance", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Isolated Dry String"], [1, "1: Subtle Wood Coupling"], [2, "2: Open Sympathetic Halo"], [3, "3: Full Tailpiece Ring"]]}]},
        datum: function () { return {"stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.gw1_jack_chamber` (alias: `jackChamber`, rail: `u24_pcm_rail`, R=8388607) ---
          var CHAMBER_JACKCHAMBER_R = 8388607;
          var CHAMBER_JACKCHAMBER_MAX = 16777214;
          var CHAMBER_JACKCHAMBER_FUSE = 4294967295;
          function orbFwd_jackChamber_0_bfly(bus, inOff, outOff) {
            var R = 8388607, RAIL_MAX = 16777214, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 16777214 || Wb === 4294967295 || Wb > 16777214) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            if (!((((((Wa + Wb) - R) >= 0) && (((Wa + Wb) - R) <= 16777214)) && ((((Wa + R) - Wb) >= 0) && (((Wa + R) - Wb) <= 16777214))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var _o0 = ((Wa + Wb) - R);
            var _o1 = ((Wa + R) - Wb);
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            return true;
          }
          function orbRev_jackChamber_0_bfly(bus, outOff, inOff) {
            var R = 8388607, RAIL_MAX = 16777214, FUSE = 4294967295;
            var Wc = bus[outOff + 0];
            var Wd = bus[outOff + 1];
            if (Wc === 4294967295 || Wc > 16777214 || Wd === 4294967295 || Wd > 16777214) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            if (!(((((Wc & 1) ^ (R & 1)) === ((Wd & 1) ^ (R & 1))) && ((Wc + (R * 2)) >= Wd)))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var _i0 = cleanZero(((Wc + Wd)) >> 1);
            var _i1 = cleanZero((((Wc + (R * 2)) - Wd)) >> 1);
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            return true;
          }
          function latchTailFuseFwd_jackChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_jackChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_jackChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBusFwd: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.guitar_waveguide.jackChamber.in[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_jackChamber_0_bfly(bus, 0, 2)) {
              latchTailFuseFwd_jackChamber(ch, 1);
              throw new RangeError("dqf.guitar_waveguide.jackChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_jackChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBusRev: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.guitar_waveguide.jackChamber.out[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_jackChamber_0_bfly(bus, 2, 0)) {
              latchHeadFuseRev_jackChamber(ch, 0);
              throw new RangeError("dqf.guitar_waveguide.jackChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_jackChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.guitar_waveguide.jackChamber.signedIn[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: signed input " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uIn.push(s + 8388607);
            }
            var uOut = stepBusFwd_jackChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 8388607));
            return sOut;
          }
      
          function stepSignedRev_jackChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.guitar_waveguide.jackChamber.signedOut[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: signed output " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uOut.push(s + 8388607);
            }
            var uIn = stepBusRev_jackChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 8388607));
            return sIn;
          }
      
          function stepBlockFwd_jackChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.jackChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 8388607;
              if (!orbFwd_jackChamber_0_bfly(bus, 0, 2)) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 8388607);
            }
            return nf;
          }
      
          function stepBlockRev_jackChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.jackChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 8388607;
              if (!orbRev_jackChamber_0_bfly(bus, 2, 0)) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 8388607);
            }
            return nf;
          }
      
          function inspectBus_jackChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.gw1_jack_chamber",
              rail: "u24_pcm_rail",
              railR: 8388607,
              railMax: 16777214,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 8388607)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 8388607))] },
            { stage: "bfly", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 8388607)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 8388607))] }
              ]
            };
          }
      
          function createChamber_jackChamber() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 8388607;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_jackChamber,
              stepBusRev: pubStepBusRev_jackChamber,
              stepSignedFwd: pubStepSignedFwd_jackChamber,
              stepSignedRev: pubStepSignedRev_jackChamber,
              stepBlockFwd: pubStepBlockFwd_jackChamber,
              stepBlockRev: pubStepBlockRev_jackChamber,
              inspectBus: pubInspectBus_jackChamber
            };
          }
          function pubStepBusFwd_jackChamber(uIn) { return stepBusFwd_jackChamber(chamber_jackChamber, uIn); }
          function pubStepBusRev_jackChamber(uOut) { return stepBusRev_jackChamber(chamber_jackChamber, uOut); }
          function pubStepSignedFwd_jackChamber(sIn) { return stepSignedFwd_jackChamber(chamber_jackChamber, sIn); }
          function pubStepSignedRev_jackChamber(sOut) { return stepSignedRev_jackChamber(chamber_jackChamber, sOut); }
          function pubStepBlockFwd_jackChamber(inB, outB, nf) { return stepBlockFwd_jackChamber(chamber_jackChamber, inB, outB, nf); }
          function pubStepBlockRev_jackChamber(outB, inB, nf) { return stepBlockRev_jackChamber(chamber_jackChamber, outB, inB, nf); }
          function pubInspectBus_jackChamber() { return inspectBus_jackChamber(chamber_jackChamber); }
          var chamber_jackChamber = createChamber_jackChamber();
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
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
          var SAMPLE_RATE = 48000;
          var GW1_BASE = 77824;
          var GW1_SPAN = 4096;
          var GW1_WIRE_TAG = 45056;
          var HELIX_SIN_QUAD65 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var GW_PRESETS_6 = [{"id": "studio_nickel_balanced", "title": "Studio .010 Nickel + Alder/PAF Pitch-Locked Standard", "spec": {"stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}}, {"id": "lavier_alnico_clean_bell", "title": "Alnico-V Clean Bell (.009 Slinky + Finger/Felt Chime)", "spec": {"stringGauge": 0, "pickMaterial": 0, "bridgeWoodDamp": 0, "pickupCoilVoicing": 1, "doubleTrackMode": 0, "sympatheticCoupling": 0}}, {"id": "les_paul_mahogany_sing", "title": "Mahogany .011 Woman-Tone Singing Lead (Neck/PAF)", "spec": {"stringGauge": 2, "pickMaterial": 3, "bridgeWoodDamp": 2, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}}, {"id": "pos4_strat_quack_sparkle", "title": "Pos-4 Dual-Coil Strat/JM Clean & Edge-Breakup Quack", "spec": {"stringGauge": 0, "pickMaterial": 1, "bridgeWoodDamp": 1, "pickupCoilVoicing": 2, "doubleTrackMode": 2, "sympatheticCoupling": 0}}, {"id": "seattle_drop_heavy_wall", "title": "Heavy .012 Wound Riff + Wide Double-Track Rock Wall", "spec": {"stringGauge": 3, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 3, "doubleTrackMode": 3, "sympatheticCoupling": 2}}, {"id": "warm_jazz_hollow_velvet", "title": "Hollowbody Velvet Thumb (.011 Flatwound + Muted Bridge)", "spec": {"stringGauge": 2, "pickMaterial": 0, "bridgeWoodDamp": 3, "pickupCoilVoicing": 1, "doubleTrackMode": 0, "sympatheticCoupling": 0}}];
          var GW1_ALLOWED_KEYS = {"code": 1, "stringGauge": 1, "pickMaterial": 1, "bridgeWoodDamp": 1, "pickupCoilVoicing": 1, "doubleTrackMode": 1, "sympatheticCoupling": 1};
          var STEEL_MODAL_V256 = new Int32Array([0]);
          var STEEL_MODAL_H256 = new Int32Array([0]);
          function sin16384Q10Gw(ph14In) {
            /* @dqf:L136 [= MESH] */
            var p = (ph14In & 16383);
            var quad = (((p) >>> 0) >>> (12));
            var rem = (p & 4095);
            var idx = (((quad === 1) || (quad === 3)) ? (4096 - rem) : rem);
            var i0 = (((idx) >>> 0) >>> (6));
            var frac = (idx & 63);
            var v0 = HELIX_SIN_QUAD65[i0];
            var v1 = HELIX_SIN_QUAD65[((i0 < 64) ? (i0 + 1) : 64)];
            var mag = (v0 + floorDivPow2V3(((v1 - v0) * frac), 64));
            return ((mag === 0) ? 0 : ((quad >= 2) ? (-mag) : mag));
          }
          function buildSteelModalTable256(isTakeR) {
            /* @dqf:L151 [= MESH] */
            var tbl = new Int32Array(256);
            var ph12 = (isTakeR ? [0, 4096, 9871, 2315, 13421, 5912, 14890, 1123, 8432, 12109, 3765, 15102, 6821] : [0, 0, 6151, 12937, 3419, 10783, 1987, 14561, 7613, 4911, 11827, 2671, 9319]);
            var tapR = (isTakeR ? 184 : 150);
            var sum = 0;
            for (var i = 0; i < 256; i++) {
              var baseAng = (i * 64);
              var acc = 0;
              for (var h = 1; h <= 12; h++) {
                var nodeAng = (cleanZero(Math.trunc((((h * 8192) * tapR)) / 1024)) & 16383);
                var nodeSin = Math.max(170, Math.abs(sin16384Q10Gw(nodeAng)));
                var amp = truncDivV3((nodeSin * 760), (820 + ((h - 1) * 485)));
                acc = (acc + floorDivPow2V3((sin16384Q10Gw((((baseAng * h) + ph12[h]) & 16383)) * amp), 1024));
              }
              tbl[i] = acc;
              sum = (sum + acc);
            }
            var mean = cleanZero(Math.trunc((sum) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = (tbl[k] - mean);
            }
            return tbl;
          }
          function checkGwField2b(s, key, defVal) {
            /* @dqf:L179 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("GW1." + key));
            if (((n < 0) || (n > 3))) {
              throw new RangeError((((("dqf.guitar_waveguide: " + key) + "=") + n) + " outside [0..3]"));
            }
            return n;
          }
          function normalizeSpec(specIn) {
            /* @dqf:L192 [= MESH] */
            var s = (specIn || {});
            return { "stringGauge": clampIntV3(((s.stringGauge !== undefined) ? cleanZero(Math.trunc(s.stringGauge)) : 1), 0, 3), "pickMaterial": clampIntV3(((s.pickMaterial !== undefined) ? cleanZero(Math.trunc(s.pickMaterial)) : 2), 0, 3), "bridgeWoodDamp": clampIntV3(((s.bridgeWoodDamp !== undefined) ? cleanZero(Math.trunc(s.bridgeWoodDamp)) : 1), 0, 3), "pickupCoilVoicing": clampIntV3(((s.pickupCoilVoicing !== undefined) ? cleanZero(Math.trunc(s.pickupCoilVoicing)) : 0), 0, 3), "doubleTrackMode": clampIntV3(((s.doubleTrackMode !== undefined) ? cleanZero(Math.trunc(s.doubleTrackMode)) : 1), 0, 3), "sympatheticCoupling": clampIntV3(((s.sympatheticCoupling !== undefined) ? cleanZero(Math.trunc(s.sympatheticCoupling)) : 1), 0, 3) };
          }
          function encodeGw12(specOrCode) {
            /* @dqf:L206 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              var c = assertSafeNonNegZeroInt(specOrCode, "GW1.encode");
              if (((c < GW1_BASE) || (c >= (GW1_BASE + GW1_SPAN)))) {
                throw new RangeError((("dqf.guitar_waveguide.encode: code " + c) + " outside [77824..81919]"));
              }
              return cleanZero(c);
            }
            if (((specOrCode === undefined) || (specOrCode === null))) {
              return (GW1_BASE + 1317);
            }
            if ((((typeof (specOrCode)) !== "object") || Array.isArray(specOrCode))) {
              throw new TypeError("dqf.guitar_waveguide.encode: expected GW1 spec object or integer code");
            }
            var ks = Object.keys(specOrCode);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(GW1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.guitar_waveguide.encode: unknown GW1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specOrCode, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specOrCode.code, "GW1.encode.code");
              if (((cOnly < GW1_BASE) || (cOnly >= (GW1_BASE + GW1_SPAN)))) {
                throw new RangeError((("dqf.guitar_waveguide.encode: code " + cOnly) + " outside [77824..81919]"));
              }
              return cleanZero(cOnly);
            }
            var g0 = checkGwField2b(specOrCode, "stringGauge", 1);
            var g1 = checkGwField2b(specOrCode, "pickMaterial", 2);
            var g2 = checkGwField2b(specOrCode, "bridgeWoodDamp", 1);
            var g3 = checkGwField2b(specOrCode, "pickupCoilVoicing", 0);
            var g4 = checkGwField2b(specOrCode, "doubleTrackMode", 1);
            var g5 = checkGwField2b(specOrCode, "sympatheticCoupling", 1);
            var idx12 = (((((g0 | (((g1) | 0) << (2))) | (((g2) | 0) << (4))) | (((g3) | 0) << (6))) | (((g4) | 0) << (8))) | (((g5) | 0) << (10)));
            return cleanZero((GW1_BASE + idx12));
          }
          function decodeGw12(codeIn) {
            /* @dqf:L245 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "GW1.decode");
            if (((w < GW1_BASE) || (w >= (GW1_BASE + GW1_SPAN)))) {
              throw new RangeError(("dqf.guitar_waveguide: expected 77824..81919, got " + w));
            }
            var idx = ((w - GW1_BASE) & 4095);
            return { "code": w, "stringGauge": (idx & 3), "pickMaterial": ((((idx) >>> 0) >>> (2)) & 3), "bridgeWoodDamp": ((((idx) >>> 0) >>> (4)) & 3), "pickupCoilVoicing": ((((idx) >>> 0) >>> (6)) & 3), "doubleTrackMode": ((((idx) >>> 0) >>> (8)) & 3), "sympatheticCoupling": ((((idx) >>> 0) >>> (10)) & 3) };
          }
          function crc16Gw1(word16) {
            /* @dqf:L264 [= MESH] */
            var crc = 65535;
            var bytes = [((((word16) >>> 0) >>> (8)) & 255), (word16 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((bytes[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 23155) & 65535);
          }
          function byteToHex2Gw(v) {
            /* @dqf:L282 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Gw(s) {
            /* @dqf:L289 [= MESH] */
            if ((s.length !== 8)) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L301 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeGw12(specOrCode) : encodeGw12((specOrCode || {})));
            var idx12 = ((code - GW1_BASE) & 4095);
            var word16 = (GW1_WIRE_TAG | idx12);
            var tag16 = crc16Gw1(word16);
            return (((("GW1" + byteToHex2Gw(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2Gw((word16 & 255))) + byteToHex2Gw(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2Gw((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L315 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "GW1")) || (!isHex8Gw(s.slice(3))))) {
              var fb = encodeGw12({});
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": fb, "spec": decodeGw12(fb) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === GW1_WIRE_TAG) && (crc16Gw1(w0) === c0))) {
              var exactCode = (GW1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeGw12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === GW1_WIRE_TAG) && (crc16Gw1(candW) === candC))) {
                var healedCode = (GW1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeGw12(healedCode) };
              }
            }
            var defC = encodeGw12({});
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": defC, "spec": decodeGw12(defC) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L349 [= MESH] */
            if (((typeof (rawStr)) !== "string")) {
              throw new TypeError("GW1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var r = unpackPatchHex(rawStr);
            if (((!r) || (!r.valid))) {
              throw new RangeError("GW1.unpackAndHealPatchHex: invalid or unrecoverable GW1 wire");
            }
            return { "ok": true, "valid": 1, "code": r.code, "spec": r.spec, "decoded": r.spec, "healed": Boolean(r.healed), "healedBit": (r.healed ? r.flippedBit : (-1)), "flippedBit": (r.healed ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function decodeGwPrimary(codeOrHex) {
            /* @dqf:L372 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeGw12(codeOrHex);
          }
          function getPresetById(presetId) {
            /* @dqf:L381 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < GW_PRESETS_6.length; i++) {
              if ((GW_PRESETS_6[i].id === want)) {
                return GW_PRESETS_6[i];
              }
            }
            return GW_PRESETS_6[0];
          }
          function harvestToneDescriptor(rawSummary, optSeedU32) {
            /* @dqf:L393 [= MESH] */
            var txt = String((rawSummary || "")).toLowerCase();
            var seed = ((cleanZero(Math.trunc((optSeedU32 || 2654435769)))) >>> 0);
            var stepped = prngPort.stepFwd(seed);
            var h = prngPort.ops.mixU32(stepped);
            var gauge = (((txt.indexOf("baritone") >= 0) || (txt.indexOf("drop") >= 0)) ? 3 : (((txt.indexOf("les paul") >= 0) || (txt.indexOf("mahogany") >= 0)) ? 2 : (((txt.indexOf("clean") >= 0) || (txt.indexOf("strat") >= 0)) ? 0 : 1)));
            var pick = (((txt.indexOf("finger") >= 0) || (txt.indexOf("dry") >= 0)) ? 0 : ((txt.indexOf("lead") >= 0) ? 3 : (((h & 1) === 0) ? 2 : 1)));
            var wood = ((txt.indexOf("hollow") >= 0) ? 3 : (((txt.indexOf("warm") >= 0) || (txt.indexOf("mahogany") >= 0)) ? 2 : (((txt.indexOf("tele") >= 0) || (txt.indexOf("bell") >= 0)) ? 0 : 1)));
            var coil = ((txt.indexOf("quack") >= 0) ? 2 : (((txt.indexOf("neck") >= 0) || (txt.indexOf("clean") >= 0)) ? 1 : ((txt.indexOf("wall") >= 0) ? 3 : ((((h) >>> 0) >>> (2)) & 3))));
            var dbl = (((txt.indexOf("mono") >= 0) || (txt.indexOf("dry") >= 0)) ? 0 : (1 + ((((h) >>> 0) >>> (4)) % 2)));
            var symp = ((txt.indexOf("clean") >= 0) ? 0 : 1);
            var code = encodeGw12({ "stringGauge": gauge, "pickMaterial": pick, "bridgeWoodDamp": wood, "pickupCoilVoicing": coil, "doubleTrackMode": dbl, "sympatheticCoupling": symp });
            return { "code": code, "patchHex": packPatchHex(code), "nextSeedU32": stepped, "l01UnityBps": [5858, 2426, 1005, 711] };
          }
          function stepSvfLocalQ10Gw(xIn, st, fQ10, qQ10) {
            /* @dqf:L429 [? DAMPER] */
            var hp = ((xIn - st.lp) - floorDivPow2V3((qQ10 * st.bp), 1024));
            var bp = (st.bp + floorDivPow2V3((fQ10 * hp), 1024));
            var lp = (st.lp + floorDivPow2V3((fQ10 * bp), 1024));
            st.bp = bp;
            st.lp = lp;
            st.hp = hp;
            return st;
          }
          function renderGuitarJackQ10(freqTenthsArr, nSamplesIn, gwCodeOrSpec, optArtic) {
            /* @dqf:L441 [? DAMPER] */
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var jackL = new Int32Array(nSamples);
            var jackR = new Int32Array(nSamples);
            var tailEnv10 = new Int32Array(nSamples);
            var postPickQ10 = new Int32Array(nSamples);
            var nV = (freqTenthsArr ? freqTenthsArr.length : 0);
            if ((nV === 0)) {
              return { "jackL": jackL, "jackR": jackR, "tailEnv10": tailEnv10, "postPickQ10": postPickQ10, "useDualTake": 0, "peakQ10": 0 };
            }
            var gwCfg = (((((typeof (gwCodeOrSpec)) === "number") && (gwCodeOrSpec >= GW1_BASE)) && (gwCodeOrSpec < (GW1_BASE + GW1_SPAN))) ? decodeGw12(gwCodeOrSpec) : decodeGw12(encodeGw12(normalizeSpec(gwCodeOrSpec))));
            var artic = (optArtic || {});
            var isPalm = Boolean(artic.palmMute);
            var isLegato = Boolean(((!isPalm) && artic.legatoSlur));
            var isPinch = Boolean(((!isPalm) && artic.pinchHarmonic));
            var isCleanTopology = Boolean(artic.isCleanTopology);
            var isDrivenCart = Boolean(artic.isDrivenCart);
            var sustainComp = clampIntV3(((artic.sustainComp !== undefined) ? cleanZero(Math.trunc(artic.sustainComp)) : 2), 0, 3);
            var velQ10 = clampIntV3(((artic.velQ10 !== undefined) ? cleanZero(Math.trunc(artic.velQ10)) : 900), 380, 1024);
            var pickAngle = cleanZero(Math.trunc((artic.pickAngle || 0)));
            var pickCombShift = clampIntV3((artic.pickCombShift || 0), (-3), 3);
            var residualCarry10 = (isLegato ? 184 : (artic.residualCarry ? 123 : 0));
            var effCoil = (((artic.pickupMode !== undefined) && (artic.pickupMode >= 0)) ? clampIntV3(artic.pickupMode, 0, 2) : ((gwCfg.pickupCoilVoicing === 1) ? 1 : ((gwCfg.pickupCoilVoicing === 2) ? 2 : ((gwCfg.pickupCoilVoicing === 3) ? 0 : (isCleanTopology ? 1 : 0)))));
            var slideFromT = ((artic.slideFromTenths > 0) ? cleanZero(Math.trunc(artic.slideFromTenths)) : 0);
            var isObliqueBend = Boolean(((artic.obliqueBend && (nV >= 2)) && (slideFromT > 0)));
            var slideSamples = ((slideFromT > 0) ? Math.min(truncDivV3((nSamples * (isObliqueBend ? 3 : 1)), (isObliqueBend ? 5 : 3)), cleanZero(Math.trunc(((SAMPLE_RATE * (isObliqueBend ? 105 : 44))) / 1000))) : 0);
            var rollStep = Math.max(0, cleanZero(Math.trunc((artic.rollSamples || 0))));
            var onset = new Int32Array(nV);
            var useDualTake = ((((gwCfg.doubleTrackMode > 0) && (nV <= 2)) && (nSamples >= 3600)) ? 1 : 0);
            var doubleTrackDelaySmp = ((gwCfg.doubleTrackMode === 3) ? 288 : (((nV === 1) && (!isPalm)) ? 204 : 96));
            var takeRDelayRing = (useDualTake ? new Int32Array(512) : null);
            var takeRDelayPtr = 0;
            var ksRingV = [];
            var ksRingH = [];
            var ksMaskArr = new Int32Array(nV);
            var ksPtrV = new Int32Array(nV);
            var ksPtrH = new Int32Array(nV);
            var ksPeriodQ10 = new Int32Array(nV);
            var ksStartPeriodQ10 = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var ksPrevBrV = new Int32Array(nV);
            var ksFracApV = new Int32Array(nV);
            var ksPrevBrH = new Int32Array(nV);
            var ksFracApH = new Int32Array(nV);
            var ksBridgeBeta10 = new Int32Array(nV);
            var ksGain14V = new Int32Array(nV);
            var ksGain14H = new Int32Array(nV);
            var ksPickTapRatio10 = new Int32Array(nV);
            var ksPluckDrive14 = new Int32Array(nV);
            var ksNoiseLp = new Int32Array(nV);
            var ksAttackCrest14 = new Int32Array(nV);
            var chirpEnv14 = new Int32Array(nV);
            var strEnv20 = new Int32Array(nV);
            var strEnvH20 = new Int32Array(nV);
            var ksSympPh24 = new Int32Array(nV);
            var ksSympInc24 = new Int32Array(nV);
            var ksSympEnv14 = new Int32Array(nV);
            var gaugeTauBonus = (gwCfg.stringGauge * 8000);
            var pickHardness = (cleanZero(Math.trunc((((velQ10 - 380) * 12)) / 644)) + ((gwCfg.pickMaterial - 1) * 6));
            var woodBetaBase = ((gwCfg.bridgeWoodDamp === 0) ? 52 : ((gwCfg.bridgeWoodDamp === 1) ? 82 : ((gwCfg.bridgeWoodDamp === 2) ? 114 : 156)));
            var prngOps = prngPort.ops;
            for (var v = 0; v < nV; v++) {
              var fTenthsV = Math.max(300, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              onset[v] = (((pickAngle < 0) ? ((nV - 1) - v) : v) * rollStep);
              var perQ10 = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(fTenthsV)), fTenthsV), 12288, (2000 * 1024));
              ksPeriodQ10[v] = perQ10;
              if (ksStartPeriodQ10) {
                var sT = ((v === 0) ? slideFromT : (isObliqueBend ? fTenthsV : Math.max(80, truncDivV3((fTenthsV * slideFromT), Math.max(1, freqTenthsArr[0])))));
                ksStartPeriodQ10[v] = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(sT)), Math.max(250, sT)), 12288, (2000 * 1024));
              }
              var dLen = clampIntV3(floorDivPow2V3((perQ10 + 512), 1024), 12, 1980);
              var maxStartD = (ksStartPeriodQ10 ? floorDivPow2V3((ksStartPeriodQ10[v] + 512), 1024) : dLen);
              var needRing = (Math.max(dLen, maxStartD) + 16);
              var ringPow2 = 64;
              var _wbCap_1 = 16, _wbCnt_1 = 0;
              while (((ringPow2 < needRing) && (ringPow2 < 2048))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.guitar_waveguide: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                ringPow2 = (ringPow2 * 2);
              }
              var rMask = (ringPow2 - 1);
              ksMaskArr[v] = rMask;
              var tauStrSamples = (isPalm ? (9400 + (sustainComp * 2200)) : (isCleanTopology ? ((132000 + (sustainComp * 32000)) + gaugeTauBonus) : ((44000 + (sustainComp * 13000)) + gaugeTauBonus)));
              ksGain14V[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), tauStrSamples)));
              ksGain14H[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), cleanZero(Math.trunc(((tauStrSamples * 132)) / 100)))));
              var isHighPlainLead = Boolean(((((nV === 1) && (!isPalm)) && (!isPinch)) && (fTenthsV >= 2450)));
              var rawBeta = (isPalm ? 228 : (isPinch ? 26 : (isLegato ? (woodBetaBase + 46) : (isCleanTopology ? Math.max(24, (woodBetaBase - 24)) : (isHighPlainLead ? (woodBetaBase + 48) : woodBetaBase)))));
              ksBridgeBeta10[v] = clampIntV3((rawBeta - pickHardness), 18, 244);
              var baseTap10 = (isPinch ? 512 : (isPalm ? 128 : (isHighPlainLead ? 256 : ((effCoil === 1) ? 256 : ((effCoil === 2) ? 204 : 148)))));
              ksPickTapRatio10[v] = clampIntV3(((baseTap10 + (pickCombShift * 18)) + ((pickAngle === 1) ? 14 : 0)), 92, 512);
              ksPluckDrive14[v] = (isLegato ? 4800 : ((gwCfg.pickMaterial === 0) ? 5200 : 16384));
              ksAttackCrest14[v] = (isLegato ? 6800 : 16384);
              chirpEnv14[v] = ((isLegato || (gwCfg.pickMaterial === 0)) ? 0 : 16384);
              strEnv20[v] = 1048576;
              strEnvH20[v] = 819200;
              var allowSymp = Boolean((((((gwCfg.sympatheticCoupling > 0) && (nV === 1)) && (!isCleanTopology)) && (!isLegato)) && (fTenthsV < 2450)));
              var sympTenths = ((cleanZero(Math.trunc((fTenthsV) / 2)) >= 650) ? cleanZero(Math.trunc((fTenthsV) / 2)) : cleanZero(Math.trunc(((fTenthsV * 2)) / 3)));
              ksSympInc24[v] = truncDivV3((Math.max(410, sympTenths) * 16777216), (SAMPLE_RATE * 10));
              ksSympPh24[v] = (((v + 1) * 4194304) & 16777215);
              ksSympEnv14[v] = (allowSymp ? (6200 + (gwCfg.sympatheticCoupling * 3200)) : 0);
              var ringV = new Int32Array(ringPow2);
              var ringH = (useDualTake ? new Int32Array(ringPow2) : null);
              var seedState = ((((2166136261 ^ Math.imul((fTenthsV + (v * 977)), 16777619)) ^ Math.imul(((effCoil + 1) * 131), 2246822519))) >>> 0);
              var lpN1 = 0;
              var lpN2 = 0;
              var sumInitV = 0;
              var sumInitH = 0;
              var wireTexGain = ((gwCfg.pickMaterial === 0) ? 75 : (isPalm ? 215 : (isLegato ? 75 : (125 + (gwCfg.pickMaterial * 22)))));
              var phaseShift256 = ((((fTenthsV * 7) + (v * 53)) + ((effCoil + 1) * 29)) & 255);
              for (var sIdx = 0; sIdx < dLen; sIdx++) {
                var qPos = truncDivV3((sIdx * 16384), dLen);
                var idx0 = (((((qPos) >>> 0) >>> (6)) + phaseShift256) & 255);
                var frac6 = (qPos & 63);
                var accModV = 0;
                var accModH = 0;
                if (isPinch) {
                  accModV = cleanZero(Math.trunc((((sin16384Q10Gw(((qPos * 3) & 16383)) * 560) + (sin16384Q10Gw(((qPos * 4) & 16383)) * 390))) / 1024));
                  accModH = accModV;
                } else {
                  var m0V = STEEL_MODAL_V256[idx0];
                  var m1V = STEEL_MODAL_V256[((idx0 + 1) & 255)];
                  accModV = (m0V + floorDivPow2V3(((m1V - m0V) * frac6), 64));
                  if (useDualTake) {
                    var m0H = STEEL_MODAL_H256[idx0];
                    var m1H = STEEL_MODAL_H256[((idx0 + 1) & 255)];
                    accModH = (m0H + floorDivPow2V3(((m1H - m0H) * frac6), 64));
                  }
                }
                seedState = prngPort.stepFwd(seedState);
                var nRaw = ((prngOps.mixU32(seedState) & 2047) - 1024);
                lpN1 = (lpN1 + floorDivPow2V3(((nRaw - lpN1) * 340), 1024));
                lpN2 = (lpN2 + floorDivPow2V3(((lpN1 - lpN2) * 340), 1024));
                var excV = (accModV + cleanZero(Math.trunc(((lpN2 * wireTexGain)) / 1024)));
                ringV[sIdx] = excV;
                sumInitV = (sumInitV + excV);
                if (useDualTake) {
                  var excH = (accModH + cleanZero(Math.trunc(((lpN1 * wireTexGain)) / 1024)));
                  ringH[sIdx] = excH;
                  sumInitH = (sumInitH + excH);
                }
              }
              if ((isLegato || (gwCfg.pickMaterial === 0))) {
                var firstSlV = ringV[0];
                var prevSlV = ringV[(dLen - 1)];
                for (var slI = 0; slI < dLen; slI++) {
                  var nxtSlV = (((slI + 1) < dLen) ? ringV[(slI + 1)] : firstSlV);
                  var curSlV = ringV[slI];
                  ringV[slI] = cleanZero(Math.trunc((((prevSlV + (curSlV * 2)) + nxtSlV)) / 4));
                  prevSlV = curSlV;
                }
              }
              var meanInitV = truncDivV3(sumInitV, dLen);
              var meanInitH = (useDualTake ? truncDivV3(sumInitH, dLen) : 0);
              for (var zIdx = 0; zIdx < dLen; zIdx++) {
                ringV[zIdx] = (ringV[zIdx] - meanInitV);
                if (useDualTake) {
                  ringH[zIdx] = (ringH[zIdx] - meanInitH);
                }
              }
              var initWPtr = (dLen & rMask);
              var dIntInit = Math.max(2, floorDivPow2V3((perQ10 - 512), 1024));
              var initPrevV = ringV[(((initWPtr - dIntInit) - 1) & rMask)];
              ksPrevBrV[v] = initPrevV;
              ksFracApV[v] = initPrevV;
              if ((useDualTake && ringH)) {
                var initPrevH = ringH[(((initWPtr - dIntInit) - 1) & rMask)];
                ksPrevBrH[v] = initPrevH;
                ksFracApH[v] = initPrevH;
              }
              ksRingV.push(ringV);
              ksRingH.push(ringH);
              ksPtrV[v] = initWPtr;
              ksPtrH[v] = initWPtr;
            }
            var atkSamples = (isLegato ? Math.max(24, cleanZero(Math.trunc(((SAMPLE_RATE * 46)) / 10000))) : Math.max(12, cleanZero(Math.trunc(((SAMPLE_RATE * 15)) / 10000))));
            var normDiv = ((nV <= 1) ? 1024 : ((nV === 2) ? 1448 : ((nV === 3) ? 1774 : 2048)));
            var isCleanClassAChord = Boolean((isCleanTopology && (nV >= 3)));
            var f0LeadTenths = cleanZero(Math.trunc((freqTenthsArr[0] || 2200)));
            var isCreamyNeckLead = Boolean(((((isDrivenCart && (nV === 1)) && (!isPalm)) && (!isPinch)) && (f0LeadTenths >= 2450)));
            var bodyWoodSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var pickupLcSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var pickupLcSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var cableLpL = 0;
            var cableLpR = 0;
            var cableCutQ10 = (isPalm ? 460 : (isCreamyNeckLead ? 360 : 660));
            var bodyWoodGain = (isPalm ? 225 : (isCreamyNeckLead ? 145 : (isDrivenCart ? 90 : 165)));
            var lcFreqQ10 = (isCreamyNeckLead ? 292 : ((effCoil === 0) ? 392 : ((effCoil === 2) ? 418 : 404)));
            var lcDampQ10 = (isCreamyNeckLead ? 780 : ((effCoil === 0) ? (isDrivenCart ? 690 : 580) : (isDrivenCart ? 640 : 530)));
            var lcPeakGain = (isCreamyNeckLead ? 48 : (isDrivenCart ? ((effCoil === 0) ? 92 : 108) : ((effCoil === 0) ? 175 : 198)));
            var allowVib = Boolean(artic.allowVibrato);
            var autoSustainedFingerVib = Boolean((((((!allowVib) && (!isPinch)) && (!artic.fretMute)) && (nV === 1)) && (nSamples >= cleanZero(Math.trunc(((SAMPLE_RATE * 430)) / 1000)))));
            var vibDelay = cleanZero(Math.trunc(((SAMPLE_RATE * (allowVib ? 255 : 320))) / 1000));
            var vibRamp = Math.max(1, cleanZero(Math.trunc(((SAMPLE_RATE * 210)) / 1000)));
            var rngPick = 2271560481;
            var pickSnap14 = ((isLegato || (gwCfg.pickMaterial === 0)) ? 3200 : 16384);
            var woodSnap14 = (isLegato ? 5400 : 14800);
            var woodPh = 0;
            var pickPrev = 0;
            var pickBp = 0;
            var peakQ10 = 0;
            var wgCore = corePort.ops;
            var hasBridgeFn = Boolean((wgCore && ((typeof (wgCore.stepBridgeFir3SymQ10)) === "function")));
            var hasThCoeffFn = Boolean((wgCore && ((typeof (wgCore.thiranCoeffQ10)) === "function")));
            var hasThStepFn = Boolean((wgCore && ((typeof (wgCore.stepThiranAllpassQ10)) === "function")));
            for (var i = 0; i < nSamples; i++) {
              var sumL = 0;
              var sumR = 0;
              var maxStrTail10 = 0;
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if ((((allowVib || isPinch) || autoSustainedFingerVib) && ((nV === 1) || isPinch))) {
                var vStart = (isPinch ? cleanZero(Math.trunc(((SAMPLE_RATE * 75)) / 1000)) : vibDelay);
                if ((i > vStart)) {
                  var vibAge = (i - vStart);
                  var vibScale10 = ((vibAge < vibRamp) ? truncDivV3((vibAge * 1024), vibRamp) : 1024);
                  var vibRate = (isPinch ? 280 : (autoSustainedFingerVib ? 225 : 245));
                  var rawVib = floorDivPow2V3((sin16384Q10Gw((truncDivV3(((vibAge * vibRate) * 64), SAMPLE_RATE) & 16383)) * vibScale10), 1024);
                  var vibDepth = (isPinch ? 920 : (allowVib ? 480 : 190));
                  vibPpm = cleanZero(Math.trunc(((rawVib * vibDepth)) / 1024));
                }
              }
              for (var k = 0; k < nV; k++) {
                var localI = (i - onset[k]);
                if ((localI < 0)) {
                  continue;
                }
                if ((((localI === 0) && (k > 0)) && (rollStep > 0))) {
                  pickSnap14 = Math.max(pickSnap14, (isCleanClassAChord ? 3800 : 8200));
                }
                var vAtk10 = ((localI < atkSamples) ? truncDivV3((localI * 1024), atkSamples) : 1024);
                var ringVk = ksRingV[k];
                var ringHk = ksRingH[k];
                var rMaskK = ksMaskArr[k];
                var wPtrV = (ksPtrV[k] & rMaskK);
                var curPerQ10 = ksPeriodQ10[k];
                if ((ksStartPeriodQ10 && (slidePermil < 1000))) {
                  curPerQ10 = (ksStartPeriodQ10[k] + cleanZero(Math.trunc((((ksPeriodQ10[k] - ksStartPeriodQ10[k]) * slidePermil)) / 1000)));
                }
                if (((chirpEnv14[k] > 128) && (slideSamples === 0))) {
                  var chScale = floorDivPow2V3((floorDivPow2V3(chirpEnv14[k], 16) * velQ10), 1024);
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * chScale)) / 620000)));
                  chirpEnv14[k] = floorDivPow2V3((chirpEnv14[k] * 14650), 16384);
                }
                if ((vibPpm !== 0)) {
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * vibPpm)) / 122880)));
                }
                curPerQ10 = clampIntV3(curPerQ10, 8192, (2000 * 1024));
                var dIntV = Math.max(2, floorDivPow2V3((curPerQ10 - 512), 1024));
                var deltaVQ10 = (curPerQ10 - (dIntV * 1024));
                var thCoeffV10 = (hasThCoeffFn ? wgCore.thiranCoeffQ10(deltaVQ10) : truncDivV3(((1024 - deltaVQ10) * 1024), (1024 + deltaVQ10)));
                var beta10 = ksBridgeBeta10[k];
                var rVm1 = ringVk[(((wPtrV - dIntV) + 1) & rMaskK)];
                var rV0 = ringVk[((wPtrV - dIntV) & rMaskK)];
                var rVp1 = ringVk[(((wPtrV - dIntV) - 1) & rMaskK)];
                var brV = (hasBridgeFn ? wgCore.stepBridgeFir3SymQ10(rVm1, rV0, rVp1, beta10) : cleanZero(Math.trunc((((beta10 * (rVm1 + rVp1)) + ((1024 - (beta10 * 2)) * rV0))) / 1024)));
                var delV = (hasThStepFn ? wgCore.stepThiranAllpassQ10(brV, ksPrevBrV[k], ksFracApV[k], thCoeffV10) : (ksPrevBrV[k] + cleanZero(Math.trunc(((thCoeffV10 * (brV - ksFracApV[k]))) / 1024))));
                ksPrevBrV[k] = brV;
                ksFracApV[k] = delV;
                var pluckInject = 0;
                if ((ksPluckDrive14[k] > 64)) {
                  rngPick = prngPort.stepFwd(rngPick);
                  var pNoise = ((prngOps.mixU32(rngPick) & 2047) - 1024);
                  ksNoiseLp[k] = (ksNoiseLp[k] + floorDivPow2V3(((pNoise - ksNoiseLp[k]) * (isPalm ? 280 : 410)), 1024));
                  pluckInject = cleanZero(Math.trunc((((ksNoiseLp[k] * floorDivPow2V3(ksPluckDrive14[k], 16)) * (isPalm ? 200 : (isLegato ? 95 : 240)))) / 1048576));
                  ksPluckDrive14[k] = floorDivPow2V3((ksPluckDrive14[k] * (isPalm ? 15050 : 15480)), 16384);
                }
                var bodySigV = delV;
                if (((bodySigV < (-420)) && (!isCleanTopology))) {
                  bodySigV = ((-420) + truncDivV3(((bodySigV + 420) * 680), (680 - (bodySigV + 420))));
                }
                var nextV = clampIntV3((cleanZero(Math.trunc(((bodySigV * ksGain14V[k])) / 16384)) + pluckInject), (-2400), 2400);
                ringVk[wPtrV] = nextV;
                ksPtrV[k] = ((wPtrV + 1) & rMaskK);
                var tapLag = Math.max(2, cleanZero(Math.trunc(((dIntV * ksPickTapRatio10[k])) / 1024)));
                var coilFluxV = cleanZero(Math.trunc((((ringVk[wPtrV] + (ringVk[((wPtrV - 1) & rMaskK)] * 2)) + ringVk[((wPtrV - 2) & rMaskK)])) / 4));
                var tapV1 = cleanZero(Math.trunc(((ringVk[((wPtrV - tapLag) & rMaskK)] + ringVk[(((wPtrV - tapLag) - 1) & rMaskK)])) / 2));
                var pickupSigV = 0;
                if ((effCoil === 0)) {
                  var bobSpan = Math.max(1, (((tapLag - (tapLag & 3)) / 4) || 0));
                  var tapV2 = ringVk[(((wPtrV - tapLag) - bobSpan) & rMaskK)];
                  var combHumbuck = (coilFluxV - cleanZero(Math.trunc((((tapV1 * 320) + (tapV2 * 240))) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 720) + (combHumbuck * 360))) / 1024));
                } else if ((effCoil === 2)) {
                  var tapMid = ringVk[((wPtrV - Math.max(2, floorDivPow2V3((tapLag * 3), 4))) & rMaskK)];
                  var combQuack = (coilFluxV - cleanZero(Math.trunc((((tapV1 + tapMid) * 290)) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 685) + (combQuack * 395))) / 1024));
                } else {
                  var combNeck = (coilFluxV - cleanZero(Math.trunc(((tapV1 * 510)) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 755) + (combNeck * 325))) / 1024));
                }
                var pickupSigH = pickupSigV;
                if ((useDualTake && ringHk)) {
                  var wPtrH = (ksPtrH[k] & rMaskK);
                  var splitDiv = ((gwCfg.doubleTrackMode === 3) ? 2048 : 4096);
                  var microSplitQ10 = ((gwCfg.doubleTrackMode >= 2) ? Math.max(1, floorDivPow2V3(curPerQ10, splitDiv)) : 0);
                  var perHQ10 = Math.max(8192, (curPerQ10 - microSplitQ10));
                  var dIntH = Math.max(2, floorDivPow2V3((perHQ10 - 512), 1024));
                  var deltaHQ10 = (perHQ10 - (dIntH * 1024));
                  var thCoeffH10 = truncDivV3(((1024 - deltaHQ10) * 1024), (1024 + deltaHQ10));
                  var betaH10 = clampIntV3((beta10 - 8), 14, 240);
                  var centerWH10 = (1024 - (betaH10 * 2));
                  var rHm1 = ringHk[(((wPtrH - dIntH) + 1) & rMaskK)];
                  var rH0 = ringHk[((wPtrH - dIntH) & rMaskK)];
                  var rHp1 = ringHk[(((wPtrH - dIntH) - 1) & rMaskK)];
                  var brH = cleanZero(Math.trunc((((betaH10 * (rHm1 + rHp1)) + (centerWH10 * rH0))) / 1024));
                  var delH = (ksPrevBrH[k] + cleanZero(Math.trunc(((thCoeffH10 * (brH - ksFracApH[k]))) / 1024)));
                  ksPrevBrH[k] = brH;
                  ksFracApH[k] = delH;
                  var nextH = clampIntV3((cleanZero(Math.trunc(((delH * ksGain14H[k])) / 16384)) + cleanZero(Math.trunc((pluckInject) / 2))), (-2400), 2400);
                  ringHk[wPtrH] = nextH;
                  ksPtrH[k] = ((wPtrH + 1) & rMaskK);
                  var tapLagH = Math.max(2, cleanZero(Math.trunc(((dIntH * Math.min(512, (ksPickTapRatio10[k] + 32)))) / 1024)));
                  var tapH1 = ringHk[((wPtrH - tapLagH) & rMaskK)];
                  pickupSigH = cleanZero(Math.trunc((((delH * 725) + ((nextH - cleanZero(Math.trunc(((tapH1 * 480)) / 1024))) * 355))) / 1024));
                }
                var sympChunk = 0;
                if ((ksSympEnv14[k] > 64)) {
                  ksSympPh24[k] = ((ksSympPh24[k] + ksSympInc24[k]) & 16777215);
                  var pSymp14 = ((((ksSympPh24[k]) >>> 0) >>> (10)) & 16383);
                  var sympWave = floorDivPow2V3(((sin16384Q10Gw(pSymp14) * 740) + (sin16384Q10Gw(((pSymp14 * 2) & 16383)) * 284)), 1024);
                  sympChunk = cleanZero(Math.trunc((((sympWave * floorDivPow2V3(ksSympEnv14[k], 16)) * (isPalm ? 220 : 105))) / 1048576));
                  ksSympEnv14[k] = floorDivPow2V3((ksSympEnv14[k] * 16290), 16384);
                }
                var strTauSamples = (isCleanTopology ? (78000 + (sustainComp * 18000)) : (23500 + (sustainComp * 8500)));
                var strTauHSamples = cleanZero(Math.trunc(((strTauSamples * 138)) / 100));
                strEnv20[k] = Math.max(0, (strEnv20[k] - Math.max(1, truncDivV3(strEnv20[k], strTauSamples))));
                strEnvH20[k] = Math.max(0, (strEnvH20[k] - Math.max(1, truncDivV3(strEnvH20[k], strTauHSamples))));
                if ((ksAttackCrest14[k] > 32)) {
                  ksAttackCrest14[k] = floorDivPow2V3((ksAttackCrest14[k] * (isPalm ? 16180 : 16316)), 16384);
                }
                var envV10 = floorDivPow2V3(strEnv20[k], 1024);
                var envH10 = floorDivPow2V3(strEnvH20[k], 1024);
                var sustainTail10 = floorDivPow2V3(((envV10 * 640) + (envH10 * 384)), 1024);
                if ((sustainTail10 > maxStrTail10)) {
                  maxStrTail10 = sustainTail10;
                }
                var preJackEnv10 = (isCleanTopology ? (825 + floorDivPow2V3((sustainTail10 * 235), 1024)) : ((265 + floorDivPow2V3((sustainTail10 * 715), 1024)) + floorDivPow2V3((floorDivPow2V3(ksAttackCrest14[k], 16) * (isPalm ? 530 : 465)), 1024)));
                var effAtk10 = ((residualCarry10 > 0) ? Math.max(residualCarry10, vAtk10) : vAtk10);
                var velScale10 = (440 + floorDivPow2V3((velQ10 * 640), 1024));
                if ((useDualTake && takeRDelayRing)) {
                  var rawTakeL = cleanZero(Math.trunc((((floorDivPow2V3(((pickupSigV * 740) + (pickupSigH * 300)), 1024) + sympChunk) * velScale10)) / 1024));
                  var rawTakeRNow = cleanZero(Math.trunc((((floorDivPow2V3(((pickupSigH * 740) + (pickupSigV * 300)), 1024) + floorShr1(sympChunk)) * velScale10)) / 1024));
                  var sigLPre = floorDivPow2V3((cleanZero(Math.trunc(((rawTakeL * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  var sigRPre = floorDivPow2V3((cleanZero(Math.trunc(((rawTakeRNow * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  if ((k === 0)) {
                    var delayedR = takeRDelayRing[(((takeRDelayPtr + 512) - doubleTrackDelaySmp) & 511)];
                    takeRDelayRing[takeRDelayPtr] = sigRPre;
                    takeRDelayPtr = ((takeRDelayPtr + 1) & 511);
                    sumL = (sumL + sigLPre);
                    sumR = (sumR + ((localI >= doubleTrackDelaySmp) ? delayedR : floorDivPow2V3((sigRPre * residualCarry10), 1024)));
                  } else {
                    sumL = (sumL + sigLPre);
                    sumR = (sumR + sigRPre);
                  }
                } else {
                  var rawMono = cleanZero(Math.trunc((((pickupSigV + sympChunk) * velScale10)) / 1024));
                  var wireMono = floorDivPow2V3((cleanZero(Math.trunc(((rawMono * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  sumL = (sumL + wireMono);
                  sumR = (sumR + wireMono);
                }
              }
              var avgL = truncDivV3((sumL * 1024), normDiv);
              var avgR = truncDivV3((sumR * 1024), normDiv);
              var pickAtk10 = ((i < 16) ? cleanZero(Math.trunc(((i * 1024)) / 16)) : 1024);
              var monoTransient = 0;
              if ((pickSnap14 > 64)) {
                rngPick = prngPort.stepFwd(rngPick);
                var mixedPick = prngOps.mixU32(rngPick);
                var rawPick = floorDivPow2V3((((mixedPick & 1023) - 512) * (((pickSnap14 - (pickSnap14 & 15)) / 16) || 0)), 1024);
                var pickDiff = (rawPick - pickPrev);
                pickPrev = rawPick;
                pickBp = (pickBp + floorDivPow2V3(((pickDiff - pickBp) * 235), 1024));
                var scrapeBase = ((gwCfg.pickMaterial === 0) ? 78 : (isCleanClassAChord ? 98 : ((pickAngle === 1) ? 118 : (132 + (gwCfg.pickMaterial * 14)))));
                var scrapeGain = floorDivPow2V3((scrapeBase * velQ10), 1024);
                monoTransient = (monoTransient + floorDivPow2V3((floorDivPow2V3((pickBp * scrapeGain), 1024) * pickAtk10), 1024));
                if ((((!isCleanClassAChord) && (!isLegato)) && (pickSnap14 > 256))) {
                  var ppGain = floorDivPow2V3(((isPalm ? 90 : 128) * velQ10), 1024);
                  postPickQ10[i] = floorDivPow2V3((floorDivPow2V3((pickBp * ppGain), 1024) * pickAtk10), 1024);
                }
                pickSnap14 = floorDivPow2V3((pickSnap14 * 15360), 16384);
              }
              if ((woodSnap14 > 64)) {
                woodPh = ((woodPh + truncDivV3((258 * 16384), SAMPLE_RATE)) & 16383);
                var woodSin = sin16384Q10Gw(woodPh);
                var woodHit = floorDivPow2V3((floorDivPow2V3((woodSin * (((woodSnap14 - (woodSnap14 & 15)) / 16) || 0)), 1024) * floorDivPow2V3((185 * velQ10), 1024)), 1024);
                monoTransient = (monoTransient + floorDivPow2V3((woodHit * pickAtk10), 1024));
                woodSnap14 = floorDivPow2V3((woodSnap14 * 16090), 16384);
              }
              stepSvfLocalQ10Gw(avgL, bodyWoodSvf, 56, 620);
              var bodyWarmL = ((avgL + floorDivPow2V3((bodyWoodSvf.bp * bodyWoodGain), 1024)) + monoTransient);
              var bodyWarmR = ((avgR + floorDivPow2V3((bodyWoodSvf.bp * bodyWoodGain), 1024)) + monoTransient);
              cableLpL = (cableLpL + floorDivPow2V3(((bodyWarmL - cableLpL) * cableCutQ10), 1024));
              stepSvfLocalQ10Gw(cableLpL, pickupLcSvfL, lcFreqQ10, lcDampQ10);
              var outJL = (cableLpL + floorDivPow2V3((pickupLcSvfL.bp * lcPeakGain), 1024));
              var outJR = outJL;
              if (useDualTake) {
                cableLpR = (cableLpR + floorDivPow2V3(((bodyWarmR - cableLpR) * cableCutQ10), 1024));
                stepSvfLocalQ10Gw(cableLpR, pickupLcSvfR, Math.min(420, (lcFreqQ10 + 4)), lcDampQ10);
                outJR = (cableLpR + floorDivPow2V3((pickupLcSvfR.bp * lcPeakGain), 1024));
              }
              jackL[i] = outJL;
              jackR[i] = outJR;
              tailEnv10[i] = maxStrTail10;
              var mpk = Math.max(Math.abs(outJL), Math.abs(outJR));
              if ((mpk > peakQ10)) {
                peakQ10 = mpk;
              }
            }
            var jackBlk = new Int32Array((nSamples * 2));
            for (var jbi = 0; jbi < nSamples; jbi++) {
              jackBlk[(jbi * 2)] = jackL[jbi];
              jackBlk[((jbi * 2) + 1)] = jackR[jbi];
            }
            stepBlockFwd_jackChamber(chamber_jackChamber, jackBlk, jackBlk, nSamples);
            stepBlockRev_jackChamber(chamber_jackChamber, jackBlk, jackBlk, nSamples);
            for (var jbo = 0; jbo < nSamples; jbo++) {
              jackL[jbo] = jackBlk[(jbo * 2)];
              jackR[jbo] = jackBlk[((jbo * 2) + 1)];
            }
            return { "jackL": jackL, "jackR": jackR, "tailEnv10": tailEnv10, "postPickQ10": postPickQ10, "useDualTake": useDualTake, "peakQ10": cleanZero(peakQ10) };
          }
          function encodeJackMidSideBlock(jackL, jackR) {
            /* @dqf:L933 [+ TORQUE] */
            var n = (jackL ? jackL.length : 0);
            var blk = new Int32Array((n * 2));
            for (var i = 0; i < n; i++) {
              blk[(i * 2)] = jackL[i];
              blk[((i * 2) + 1)] = jackR[i];
            }
            stepBlockFwd_jackChamber(chamber_jackChamber, blk, blk, n);
            return blk;
          }
          function decodeJackMidSideBlock(msBlk, nFrames) {
            /* @dqf:L946 [+ TORQUE] */
            var out = new Int32Array((nFrames * 2));
            for (var i = 0; i < (nFrames * 2); i++) {
              out[i] = msBlk[i];
            }
            stepBlockRev_jackChamber(chamber_jackChamber, out, out, nFrames);
            return out;
          }
          function measureAutocorrCentsErrorTenths(pcmBuf, startSample, endSample, targetFreqTenths) {
            /* @dqf:L957 [= MESH] */
            var s0 = Math.max(0, cleanZero(Math.trunc((startSample || 0))));
            var s1 = Math.min(pcmBuf.length, cleanZero(Math.trunc((endSample || pcmBuf.length))));
            var expLagQ10 = truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(targetFreqTenths)), targetFreqTenths);
            var centerLag = Math.max(8, floorDivPow2V3((expLagQ10 + 512), 1024));
            var minLag = Math.max(6, (centerLag - Math.max(4, (((centerLag - (centerLag & 7)) / 8) || 0))));
            var maxLag = Math.min(((s1 - s0) - 64), (centerLag + Math.max(4, (((centerLag - (centerLag & 7)) / 8) || 0))));
            if ((maxLag <= (minLag + 2))) {
              return 9999;
            }
            var winLen = Math.min(4096, (((s1 - s0) - maxLag) - 2));
            if ((winLen < 512)) {
              return 9999;
            }
            var bestLag = centerLag;
            var bestCorr = (-9007199254740991);
            var corrByOff = new Array(((maxLag - minLag) + 1));
            for (var lag = minLag; lag <= maxLag; lag++) {
              var corr = 0;
              for (var n = 0; n < winLen; n += 2) {
                var a = pcmBuf[(s0 + n)];
                var b = pcmBuf[((s0 + n) + lag)];
                corr = (corr + (a * b));
              }
              corrByOff[(lag - minLag)] = corr;
              if ((corr > bestCorr)) {
                bestCorr = corr;
                bestLag = lag;
              }
            }
            var fracQ10 = 0;
            if (((bestLag > minLag) && (bestLag < maxLag))) {
              var cPrev = corrByOff[((bestLag - 1) - minLag)];
              var cZero = corrByOff[(bestLag - minLag)];
              var cNext = corrByOff[((bestLag + 1) - minLag)];
              var denom = ((cPrev - (2 * cZero)) + cNext);
              if ((denom < 0)) {
                fracQ10 = clampIntV3(truncDivV3(((cPrev - cNext) * 512), denom), (-512), 512);
              }
            }
            var measLagQ10 = ((bestLag * 1024) + fracQ10);
            var diffQ10 = (expLagQ10 - measLagQ10);
            return cleanZero(truncDivV3((diffQ10 * 17312), Math.max(1, measLagQ10)));
          }
          STEEL_MODAL_V256 = buildSteelModalTable256(false);
          STEEL_MODAL_H256 = buildSteelModalTable256(true);
          function verifyCompiledBrick() {
            var dChamber_jackChamber = chamber_jackChamber.stepBusFwd([8388607, 8388607]);
            var bChamber_jackChamber = chamber_jackChamber.stepBusRev(dChamber_jackChamber);
            if (!DQF.deepEq(bChamber_jackChamber, [8388607, 8388607])) return false;
            var threwFuse_jackChamber = false;
            try { chamber_jackChamber.stepBusFwd([4294967295, 8388607]); } catch (ef) { threwFuse_jackChamber = ef instanceof RangeError; }
            if (!threwFuse_jackChamber || chamber_jackChamber.inspectBus().tripped !== 1) return false;
            var testCodes = [GW1_BASE, (GW1_BASE + 1365), (GW1_BASE + 2730), ((GW1_BASE + GW1_SPAN) - 1)];
            for (var p = 0; p < GW_PRESETS_6.length; p++) {
              testCodes.push(encodeGw12(GW_PRESETS_6[p].spec));
            }
            for (var ti = 0; ti < testCodes.length; ti++) {
              var tc = testCodes[ti];
              var dec = decodeGw12(tc);
              if (!(((dec.code === tc) && (encodeGw12(dec) === tc)))) return false;
            }
            var baseCode = encodeGw12(GW_PRESETS_6[0].spec);
            var cleanHex = packPatchHex(baseCode);
            var rawHex = cleanHex.slice(3);
            var origBytes = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              origBytes[bi] = (parseInt(rawHex.slice((bi * 2), ((bi * 2) + 2)), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(origBytes);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var mutHex = (((("GW1" + byteToHex2Gw(mut[0])) + byteToHex2Gw(mut[1])) + byteToHex2Gw(mut[2])) + byteToHex2Gw(mut[3]));
              var healed = unpackPatchHex(mutHex);
              if (!(((((healed.valid === 1) && (healed.healed === 1)) && (healed.code === baseCode)) && (healed.flippedBit === bit)))) return false;
            }
            var hrvA = harvestToneDescriptor("Lavier Fender Stratocaster B3 Clean Dry Specimen 12/24", 123456789);
            var serA = JSON.stringify(hrvA).toLowerCase();
            if (!(((((serA.indexOf("lavier") < 0) && (serA.indexOf("fender") < 0)) && (serA.indexOf("stratocaster") < 0)) && (serA.indexOf("b3") < 0)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((((prngPort.stepRev(s1)) >>> 0) === ((s0) >>> 0)))) return false;
            var hrv1 = harvestToneDescriptor(" studio guitar ", s0);
            var hrv2 = harvestToneDescriptor(" studio guitar ", s1);
            if (!((!((hrv1.code === hrv2.code) && (hrv1.nextSeedU32 === hrv2.nextSeedU32))))) return false;
            var pitchSet = [1100, 1648, 2469, 3296, 4400, 6593, 8800];
            var woodSet = [0, 2];
            for (var wi = 0; wi < woodSet.length; wi++) {
              var gCode = encodeGw12({ "stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": woodSet[wi], "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 0 });
              for (var pi = 0; pi < pitchSet.length; pi++) {
                var fT = pitchSet[pi];
                var jack = renderGuitarJackQ10([fT], 16000, gCode, { "isDrivenCart": true, "velQ10": 900 });
                if (!((jack.peakQ10 > 50))) return false;
                var errTenths = Math.abs(measureAutocorrCentsErrorTenths(jack.jackL, 2800, 14500, fT));
                if (!((errTenths <= 25))) return false;
              }
            }
            var badCode = false;
            try {
              encodeGw12(81920);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeGw12((-1 * 0));
            } catch (e2) {
              badNegZ = (e2 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            var badHex = false;
            try {
              unpackAndHealPatchHex("ZZ900000000");
            } catch (e3) {
              badHex = (e3 instanceof RangeError);
            }
            if (!(badHex)) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_jackChamber,
            stepBusRev: pubStepBusRev_jackChamber,
            stepBlockFwd: pubStepBlockFwd_jackChamber,
            stepBlockRev: pubStepBlockRev_jackChamber,
            inspectBus: pubInspectBus_jackChamber,
            GW1_BASE: GW1_BASE,
            GW1_SPAN: GW1_SPAN,
            GW_PRESETS_6: GW_PRESETS_6,
            STEEL_MODAL_V256: STEEL_MODAL_V256,
            STEEL_MODAL_H256: STEEL_MODAL_H256,
            normalizeSpec: normalizeSpec,
            encodeGw12: encodeGw12,
            decodeGw12: decodeGw12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            harvestToneDescriptor: harvestToneDescriptor,
            renderGuitarJackQ10: renderGuitarJackQ10,
            encodeJackMidSideBlock: encodeJackMidSideBlock,
            decodeJackMidSideBlock: decodeJackMidSideBlock,
            measureAutocorrCentsErrorTenths: measureAutocorrCentsErrorTenths
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeGw12,
            decode: decodeGwPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_guitar_waveguide);
    })();

    return DQF;
  }

  install_music_guitar_waveguide._dqfInstallId = "install_music_guitar_waveguide";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_guitar_waveguide);
  }
  if (root && root.DQF) {
    root.DQF.install_music_guitar_waveguide = install_music_guitar_waveguide;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_guitar_waveguide: install_music_guitar_waveguide };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
