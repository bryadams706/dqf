/* @dqf-generated-from src/dqf/music_ref_amp.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_ref_amp.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_ref_amp.cart.dqf
 * Bricks (1): dqf.ref_amp
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_ref_amp(DQF) {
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
      var RA1_PRESETS = [
      {
            "id": "pnw_1990_eb_woody_wall",
            "title": "1990 Eb Woody EL34 + 25W M-Cone 4x12 (Baseline #1)",
            "label": "1990 Eb Woody EL34 + 25W M-Cone 4x12 (Baseline #1)",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 5,
                  "midContour": 2,
                  "cabMicAxis": 0,
                  "phraseIdx": 1,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_drop_db_chug",
            "title": "1990 Drop-Db Tight Chug -> Slam Rig (Baseline #2)",
            "label": "1990 Drop-Db Tight Chug -> Slam Rig (Baseline #2)",
            "spec": {
                  "tuningMode": 1,
                  "preampGain": 5,
                  "midContour": 2,
                  "cabMicAxis": 1,
                  "phraseIdx": 2,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_eb_clean_bell",
            "title": "1990 Eb Rolled-Volume Open Let-Ring Clean (Baseline #3)",
            "label": "1990 Eb Rolled-Volume Open Let-Ring Clean (Baseline #3)",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 1,
                  "midContour": 1,
                  "cabMicAxis": 3,
                  "phraseIdx": 0,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_eb_singing_lead",
            "title": "1990 Eb Cold-Clipper Singing Lead + Outer Wood Mic",
            "label": "1990 Eb Cold-Clipper Singing Lead + Outer Wood Mic",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 6,
                  "midContour": 3,
                  "cabMicAxis": 2,
                  "phraseIdx": 3,
                  "tapPoint": 0
            }
      }
];
      var RA1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 90112, "max": 94207}, "tuningMode": {"kind": "int", "min": 0, "max": 3}, "preampGain": {"kind": "int", "min": 0, "max": 7}, "midContour": {"kind": "int", "min": 0, "max": 3}, "cabMicAxis": {"kind": "int", "min": 0, "max": 3}, "phraseIdx": {"kind": "int", "min": 0, "max": 3}, "tapPoint": {"kind": "int", "min": 0, "max": 1}};
      var RA1_UI_SPEC = {
      "socketKind": "pcm_insert_int24",
      "patchPrefix": "RA1",
      "controls": [
            {
                  "key": "tuningMode",
                  "label": "Guitar Tuning",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Eb Standard (78 Hz)"
                        ],
                        [
                              1,
                              "1: Drop Db (69 Hz)"
                        ],
                        [
                              2,
                              "2: E Standard (82 Hz)"
                        ],
                        [
                              3,
                              "3: Drop D (73 Hz)"
                        ]
                  ]
            },
            {
                  "key": "preampGain",
                  "label": "EL34 Preamp Gain",
                  "kind": "range",
                  "min": 0,
                  "max": 7,
                  "def": 5
            },
            {
                  "key": "midContour",
                  "label": "Passive Mid Contour",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Tight Scoop"
                        ],
                        [
                              1,
                              "1: Studio Flat"
                        ],
                        [
                              2,
                              "2: Woody M-Cone Bark"
                        ],
                        [
                              3,
                              "3: Singing Lead"
                        ]
                  ]
            },
            {
                  "key": "cabMicAxis",
                  "label": "4x12 Cabinet & Mic",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 25W M-Cone Blend"
                        ],
                        [
                              1,
                              "1: Cap-Edge Dynamic"
                        ],
                        [
                              2,
                              "2: Outer Cone Wood"
                        ],
                        [
                              3,
                              "3: Open Alnico Clean"
                        ]
                  ]
            },
            {
                  "key": "phraseIdx",
                  "label": "Diagnostic Phrase",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Open Let-Ring Chord"
                        ],
                        [
                              1,
                              "1: Sustained Power Wall"
                        ],
                        [
                              2,
                              "2: Palm-Mute Chug -> Slam"
                        ],
                        [
                              3,
                              "3: Singing Bend & Lead"
                        ]
                  ]
            },
            {
                  "key": "tapPoint",
                  "label": "Monitor Tap",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Tap 3 (Post-4x12 Cab)"
                        ],
                        [
                              1,
                              "1: Tap 2 (Post-EL34 Preamp)"
                        ]
                  ]
            }
      ],
      "title": "RA1 1990 EL34 + 4x12 Reference Amp"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.ref_amp",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.wasm_dsp_int24", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.voice_foundry", "dqf.rosetta_synth", "dqf.synchro_transmission"],
        optional: ["dqf.l12_amp_cabinet", "dqf.galois_dac"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Clean-sheet single-wire 1990 half-step reference guitar chain (GW1 mono steel string -> 2x oversampled cold-clipper EL34 -> energy-normalized passive tone stack -> Wasm i64 128-tap 25W M-cone 4x12 IR) with 3-tap Seam Probe & Locked Acoustic Baseline Vault (RA1 90112..94207).",
          in: "12-bit RA1 rig spec { tuningMode: 0..3, preampGain: 0..7, midContour: 0..3, cabMicAxis: 0..3, phraseIdx: 0..3, tapPoint: 0..1 } or RA1 hex",
          out: "RA1 Chiral16 self-healing patch code + 48 kHz int24 3-tap Seam Probe { tap1StringPcm, tap2TubePcm, tap3CabPcm, tap1Telem, tap2Telem, tap3Telem }",
          rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S23", "S27", "S36", "S38", "S49", "S50", "S51"],
          patch: {"prefix": "RA1", "base": 90112, "span": 4096, "fields": [["tuningMode", 2], ["preampGain", 3], ["midContour", 2], ["cabMicAxis", 2], ["phraseIdx", 2], ["tapPoint", 1]]},
          guards: ["Zero pre-clipper narrow resonant bandpasses, zero duplicate cabinet FIRs, zero bus compressor, and zero brickwall limiter (ML-29 anti-domino single-wire contract).", "Passive Tap 3 peaks strictly <= 6,500,000 int24 (~7,071 bps L12 clean headroom) with 10,000 bps L01-conserving 4-band [Sub/Body/Bite/Air] telemetry and ESSENCE-01 Fence == 0."]
        },
        uiSpec: RA1_UI_SPEC,
        datum: function () { return {"tuningMode": 0, "preampGain": 5, "midContour": 2, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.ra1_cab_chamber` (alias: `cabChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_CABCHAMBER_R = 54794158;
          var CHAMBER_CABCHAMBER_MAX = 109588316;
          var CHAMBER_CABCHAMBER_FUSE = 4294967295;
          function orbFwd_cabChamber_0_bfly(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            if (!((((((Wa + Wb) - R) >= 0) && (((Wa + Wb) - R) <= 109588316)) && ((((Wa + R) - Wb) >= 0) && (((Wa + R) - Wb) <= 109588316))))) {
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
          function orbRev_cabChamber_0_bfly(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wc = bus[outOff + 0];
            var Wd = bus[outOff + 1];
            if (Wc === 4294967295 || Wc > 109588316 || Wd === 4294967295 || Wd > 109588316) {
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
          function latchTailFuseFwd_cabChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_cabChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_cabChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.ref_amp.cabChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_cabChamber_0_bfly(bus, 0, 2)) {
              latchTailFuseFwd_cabChamber(ch, 1);
              throw new RangeError("dqf.ref_amp.cabChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_cabChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.ref_amp.cabChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_cabChamber_0_bfly(bus, 2, 0)) {
              latchHeadFuseRev_cabChamber(ch, 0);
              throw new RangeError("dqf.ref_amp.cabChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_cabChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.ref_amp.cabChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_cabChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_cabChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.ref_amp.cabChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_cabChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_cabChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.cabChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.cabChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_cabChamber_0_bfly(bus, 0, 2)) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_cabChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.cabChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.cabChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_cabChamber_0_bfly(bus, 2, 0)) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_cabChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.ra1_cab_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158))] },
            { stage: "bfly", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] }
              ]
            };
          }
      
          function createChamber_cabChamber() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_cabChamber,
              stepBusRev: pubStepBusRev_cabChamber,
              stepSignedFwd: pubStepSignedFwd_cabChamber,
              stepSignedRev: pubStepSignedRev_cabChamber,
              stepBlockFwd: pubStepBlockFwd_cabChamber,
              stepBlockRev: pubStepBlockRev_cabChamber,
              inspectBus: pubInspectBus_cabChamber
            };
          }
          function pubStepBusFwd_cabChamber(uIn) { return stepBusFwd_cabChamber(chamber_cabChamber, uIn); }
          function pubStepBusRev_cabChamber(uOut) { return stepBusRev_cabChamber(chamber_cabChamber, uOut); }
          function pubStepSignedFwd_cabChamber(sIn) { return stepSignedFwd_cabChamber(chamber_cabChamber, sIn); }
          function pubStepSignedRev_cabChamber(sOut) { return stepSignedRev_cabChamber(chamber_cabChamber, sOut); }
          function pubStepBlockFwd_cabChamber(inB, outB, nf) { return stepBlockFwd_cabChamber(chamber_cabChamber, inB, outB, nf); }
          function pubStepBlockRev_cabChamber(outB, inB, nf) { return stepBlockRev_cabChamber(chamber_cabChamber, outB, inB, nf); }
          function pubInspectBus_cabChamber() { return inspectBus_cabChamber(chamber_cabChamber); }
          var chamber_cabChamber = createChamber_cabChamber();
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var wdspPort = ports["dqf.wasm_dsp_int24"];
          var gwPort = ports["dqf.guitar_waveguide"];
          var fsPort = ports["dqf.fourier_synth"];
          var vfPort = ports["dqf.voice_foundry"];
          var rsPort = ports["dqf.rosetta_synth"];
          var txPort = ports["dqf.synchro_transmission"];
          var _optRef_l12AmpPort = null;
          function _getOpt_l12AmpPort() {
            if (_optRef_l12AmpPort !== null) return _optRef_l12AmpPort;
            _optRef_l12AmpPort = ports.optional("dqf.l12_amp_cabinet");
            return _optRef_l12AmpPort;
          }
          var l12AmpPort = {
            get: _getOpt_l12AmpPort,
            get ops() { var p = _getOpt_l12AmpPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_l12AmpPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_l12AmpPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_l12AmpPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_l12AmpPort(); return p ? p.stepRev : null; }
          };
          var _optRef_dacPort = null;
          function _getOpt_dacPort() {
            if (_optRef_dacPort !== null) return _optRef_dacPort;
            _optRef_dacPort = ports.optional("dqf.galois_dac");
            return _optRef_dacPort;
          }
          var dacPort = {
            get: _getOpt_dacPort,
            get ops() { var p = _getOpt_dacPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_dacPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_dacPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_dacPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_dacPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var SAMPLE_RATE = 48000;
          var FULL_SCALE_24 = 8388607;
          var TUNING_STRINGS_TENTHS_4 = [[778, 1038, 1386, 1850, 2331, 3111], [693, 1038, 1386, 1850, 2331, 3111], [824, 1100, 1468, 1960, 2469, 3296], [734, 1100, 1468, 1960, 2469, 3296]];
          var TUNING_LABELS_4 = ["Eb Standard (78 Hz Half-Step)", "Drop Db (69 Hz Heavy Low-6th)", "E Standard (82 Hz Concert)", "Drop D (73 Hz Low-6th)"];
          var SEMITONE_MUL_Q20_13 = [1048576, 1110927, 1176986, 1246974, 1321122, 1399680, 1482910, 1571088, 1664510, 1763487, 1868349, 1979447, 2097152];
          var PREAMP_DRIVE_Q10_8 = [460, 760, 1280, 2150, 3450, 5200, 7400, 10200];
          var PREAMP_TRIM_Q10_8 = [1780, 1480, 1240, 1060, 955, 885, 840, 805];
          var AMP_STAGE_DRIVE_Q10_8 = [520, 790, 1180, 1720, 2420, 3320, 4420, 5750];
          var AMP_STAGE_TRIM_Q10_8 = [1480, 1340, 1220, 1130, 1065, 1015, 975, 940];
          var MID_CONTOUR_WEIGHTS_4 = [[1090, 810, 1160], [1024, 1024, 1024], [940, 1145, 1055], [885, 1230, 1020]];
          var REF_TARGET_ISOLATED_GUITAR_BPS4 = [2378, 3046, 3769, 807];
          var REF_TARGET_FULL_QUARTET_BPS4 = [5188, 2532, 1956, 323];
          var HELIX_SIN_QUAD65 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var SPLICE_DRY_GTR_HARM32_Q14 = new Int16Array([16384, 12964, 9270, 4822, 4316, 4277, 1810, 2713, 1462, 2183, 852, 1825, 945, 569, 877, 608, 365, 613, 555, 451, 412, 280, 691, 255, 223, 207, 556, 317, 411, 230, 238, 186]);
          var SPLICE_BASE_VOICES_6 = {"electric_guitar_dry": {"specimens": 19, "crestPermil": 6359, "holdBps": 7978, "bands4Bps": [3938, 3935, 1956, 171]}, "electric_guitar_palm_chug": {"specimens": 10, "crestPermil": 4122, "holdBps": 8278, "bands4Bps": [3326, 3259, 3055, 360]}, "acoustic_steel_guitar": {"specimens": 20, "crestPermil": 7484, "holdBps": 7648, "bands4Bps": [5714, 3115, 1087, 84]}, "electric_bass_picked_drop": {"specimens": 11, "crestPermil": 5928, "holdBps": 6887, "bands4Bps": [7345, 1999, 588, 68]}, "drums_shell_kick_snare_tom": {"specimens": 38, "crestPermil": 12630, "holdBps": 846, "bands4Bps": [6993, 2157, 752, 98]}, "drums_b20_cymbals_hats": {"specimens": 31, "crestPermil": 17448, "holdBps": 3785, "bands4Bps": [977, 1305, 4232, 3486]}};
          var CAB128_MCONE_BLEND_Q14 = new Int16Array([1569, 2196, 2064, 1579, 991, 428, -46, -398, -621, -722, -720, -644, -527, -395, -541, -549, -456, -329, -203, -91, 6, 89, 161, 222, 271, 307, 328, 332, 319, 289, 244, 188, 124, 58, -4, -60, -103, -133, -147, -147, -133, -109, -76, -39, -215, -263, -212, -118, -16, 74, 146, 194, 219, 222, 207, 179, 144, 106, 70, 38, 13, 122, 160, 140, 95, 43, -4, -44, -72, -89, -94, -88, -76, -58, -38, -19, -3, 10, 19, 23, 23, 21, 17, 12, 6, 1, -4, -9, -14, -18, -22, -26, -30, -33, -36, -37, -37, -37, -34, -31, -27, -23, -18, -13, -10, -6, -4, -2, -2, -2, -3, -4, -6, -7, -7, -8, -7, -7, -7, -6, -5, -4, -3, -2, -2, -1, -1, 0]);
          var CAB128_CAP_DYNAMIC_Q14 = new Int16Array([1740, 2279, 1999, 1393, 730, 137, -323, -628, -777, -793, -711, -573, -740, -697, -533, -346, -183, -54, 42, 112, 166, 209, 246, 276, 298, 308, 302, 279, 237, 180, 112, 40, -30, -91, -136, -163, -171, -159, -131, -313, -335, -252, -129, -6, 100, 180, 230, 252, 248, 226, 192, 153, 114, 78, 48, 24, 148, 177, 143, 84, 22, -32, -72, -96, -104, -98, -80, -55, -28, -3, 18, 33, 40, 42, 39, 32, 24, 15, 7, 0, -7, -12, -17, -22, -27, -31, -34, -37, -39, -39, -37, -34, -30, -25, -20, -15, -10, -7, -5, -4, -4, -5, -6, -9, -11, -13, -15, -16, -17, -17, -17, -16, -15, -12, -10, -8, -6, -4, -3, -1, -1, 0, 0, 0, 0, 0, 0, 0]);
          var CAB128_OPEN_ALNICO_Q14 = new Int16Array([1483, 2225, 2239, 1874, 1380, 891, 459, 105, -167, -359, -477, -750, -852, -796, -647, -458, -262, -78, 79, 204, 290, 337, 349, 328, 283, 220, 149, 77, 11, -43, -82, 91, 184, 196, 171, 138, 111, 92, 82, 77, 75, 75, 76, 76, 75, 74, 72, 69, 67, 64, 196, 260, 260, 227, 182, 138, 99, 68, 43, 26, 15, 10, 10, 14, 21, 29, 38, 46, 53, 58, 61, 61, 59, 55, 50, 43, 37, 30, 24, 19, 15, 12, 10, 9, 9, 10, 10, 11, 12, 12, 12, 12, 10, 9, 7, 4, 2, 0, -3, -5, -6, -8, -9, -10, -10, -11, -11, -11, -11, -11, -12, -12, -11, -11, -10, -10, -9, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 0]);
          var CAB128_OVERSIZED_400W_Q14 = new Int16Array([620, 1380, 1960, 2240, 2210, 1930, 1490, 975, 465, 20, -325, -555, -675, -700, -650, -545, -410, -265, -125, -5, 90, 160, 204, 224, 222, 202, 168, 126, 80, 36, -4, -36, -58, -70, -72, -64, -49, -28, -4, 20, 44, 64, 80, 90, 94, 92, 84, 71, 54, 35, 16, -2, -18, -31, -40, -45, -46, -43, -37, -29, -19, -9, 1, 10, 18, 24, 28, 30, 30, 28, 24, 19, 14, 8, 3, -2, -6, -10, -12, -14, -14, -14, -12, -10, -8, -6, -3, -1, 1, 3, 5, 6, 7, 7, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -2, -3, -3, -3, -2, -2, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
          var CAB128_OVERSIZED_HEAVY_Q14 = new Int16Array([540, 1260, 1875, 2225, 2280, 2055, 1640, 1115, 565, 55, -365, -670, -850, -905, -855, -725, -545, -345, -150, 20, 155, 250, 304, 320, 304, 262, 202, 132, 60, -8, -66, -110, -138, -148, -142, -122, -92, -55, -16, 22, 55, 81, 98, 105, 102, 91, 73, 51, 27, 4, -16, -32, -43, -49, -50, -46, -39, -29, -18, -7, 3, 12, 19, 23, 25, 25, 22, 18, 13, 8, 3, -2, -6, -9, -11, -12, -12, -11, -9, -7, -5, -3, -1, 1, 2, 3, 4, 4, 4, 3, 3, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
          var CAB_NORM_DIVS_4 = new Int32Array([0]);
          var MODAL1024_WOUND_V = new Int32Array([0]);
          var MODAL1024_MID_V = new Int32Array([0]);
          var MODAL1024_PLAIN_V = new Int32Array([0]);
          var MODAL1024_ORTHO_H = new Int32Array([0]);
          var RA_RUNTIME_STATE = {"cabTaps4": null, "cachedFactoryBaselines": null};
          var rawRA1Codec = DQF.createXx1Codec({
            prefix: "RA1",
            base: 90112,
            span: 4096,
            xorMask16: 29483,
            fields: [["tuningMode", 2], ["preampGain", 3], ["midContour", 2], ["cabMicAxis", 2], ["phraseIdx", 2], ["tapPoint", 1]],
            defaults: {"tuningMode": 0, "preampGain": 5, "midContour": 2, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0},
            presets: RA1_PRESETS
          });
          function encodeRA1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "RA1.encode");
              if (n < 90112 || n > 94207) {
                throw new RangeError("RA1.encode: code " + n + " outside [90112..94207] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawRA1Codec.encode(RA1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("RA1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.ref_amp", input, "RA1_SPEC", RA1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawRA1Codec.encode(input);
          }
          function unpackAndHealRA1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("RA1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "RA1" || trimmed.length !== 11) {
              throw new RangeError("RA1.unpackAndHealPatchHex: invalid RA1 prefix or frame length (CLASS-35/39).");
            }
            return rawRA1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeRA1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealRA1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "RA1.decode");
            if (c < 90112 || c > 94207) {
              throw new RangeError("RA1.decode: code " + c + " outside [90112..94207] (CLASS-35).");
            }
            return rawRA1Codec.decode(c);
          }
          function packRA1HexStrict(specOrCode) {
            return rawRA1Codec.packPatchHex(encodeRA1Strict(specOrCode));
          }
          function encodeRa12(specOrCode) {
            /* @dqf:L249 [= MESH] */
            return encodeRA1Strict(specOrCode);
          }
          function decodeRa12(codeOrHex) {
            /* @dqf:L255 [= MESH] */
            return decodeRA1Strict(codeOrHex);
          }
          function normalizeRaCfgInternal(specOrCode) {
            /* @dqf:L261 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              return decodeRA1Strict(encodeRA1Strict(specOrCode));
            }
            var s = (specOrCode || {});
            return decodeRA1Strict(encodeRA1Strict({ "tuningMode": clampIntV3(((s.tuningMode === undefined) ? 0 : cleanZero(Math.trunc(s.tuningMode))), 0, 3), "preampGain": clampIntV3(((s.preampGain === undefined) ? 5 : cleanZero(Math.trunc(s.preampGain))), 0, 7), "midContour": clampIntV3(((s.midContour === undefined) ? 2 : cleanZero(Math.trunc(s.midContour))), 0, 3), "cabMicAxis": clampIntV3(((s.cabMicAxis === undefined) ? 0 : cleanZero(Math.trunc(s.cabMicAxis))), 0, 3), "phraseIdx": clampIntV3(((s.phraseIdx === undefined) ? 1 : cleanZero(Math.trunc(s.phraseIdx))), 0, 3), "tapPoint": clampIntV3(((s.tapPoint === undefined) ? 0 : cleanZero(Math.trunc(s.tapPoint))), 0, 1) }));
          }
          function normalizeFsCfgInternalRa(rawFs) {
            /* @dqf:L278 [= MESH] */
            var s = (rawFs || {});
            return { "voiceFamily": clampIntV3(((s.voiceFamily === undefined) ? 0 : cleanZero(Math.trunc(s.voiceFamily))), 0, 7), "bwSpread": clampIntV3(((s.bwSpread === undefined) ? 0 : cleanZero(Math.trunc(s.bwSpread))), 0, 3), "stiffnessMode": clampIntV3(((s.stiffnessMode === undefined) ? 0 : cleanZero(Math.trunc(s.stiffnessMode))), 0, 3), "attackEdge": clampIntV3(((s.attackEdge === undefined) ? 2 : cleanZero(Math.trunc(s.attackEdge))), 0, 3), "harmTilt": clampIntV3(((s.harmTilt === undefined) ? 0 : cleanZero(Math.trunc(s.harmTilt))), 0, 3), "nttRoomEnable": clampIntV3(((s.nttRoomEnable === undefined) ? 0 : cleanZero(Math.trunc(s.nttRoomEnable))), 0, 1) };
          }
          function normalizeVfCfgInternalRa(rawVf) {
            /* @dqf:L292 [= MESH] */
            var s = (rawVf || {});
            return { "evenOddMode": clampIntV3(((s.evenOddMode === undefined) ? 1 : cleanZero(Math.trunc(s.evenOddMode))), 0, 3), "combFocus": clampIntV3(((s.combFocus === undefined) ? 1 : cleanZero(Math.trunc(s.combFocus))), 0, 3), "harmonicDecay": clampIntV3(((s.harmonicDecay === undefined) ? 1 : cleanZero(Math.trunc(s.harmonicDecay))), 0, 3), "scoopCenter": clampIntV3(((s.scoopCenter === undefined) ? 1 : cleanZero(Math.trunc(s.scoopCenter))), 0, 3), "scoopDepth": clampIntV3(((s.scoopDepth === undefined) ? 1 : cleanZero(Math.trunc(s.scoopDepth))), 0, 3), "eqTilt": clampIntV3(((s.eqTilt === undefined) ? 1 : cleanZero(Math.trunc(s.eqTilt))), 0, 3) };
          }
          function normalizeRsCfgInternalRa(rawRs) {
            /* @dqf:L306 [= MESH] */
            var s = (rawRs || {});
            return { "seedKind": clampIntV3(((s.seedKind === undefined) ? 0 : cleanZero(Math.trunc(s.seedKind))), 0, 3), "hyperVoicing": clampIntV3(((s.hyperVoicing === undefined) ? 0 : cleanZero(Math.trunc(s.hyperVoicing))), 0, 3), "snapBloom": clampIntV3(((s.snapBloom === undefined) ? 2 : cleanZero(Math.trunc(s.snapBloom))), 0, 3), "l12DriveBand": clampIntV3(((s.l12DriveBand === undefined) ? 2 : cleanZero(Math.trunc(s.l12DriveBand))), 0, 3), "resonatorBody": clampIntV3(((s.resonatorBody === undefined) ? 1 : cleanZero(Math.trunc(s.resonatorBody))), 0, 3), "galoisStereo": clampIntV3(((s.galoisStereo === undefined) ? 1 : cleanZero(Math.trunc(s.galoisStereo))), 0, 3) };
          }
          function sin16384Q14Ra(ph14In) {
            /* @dqf:L320 [= MESH] */
            var p = (ph14In & 16383);
            var quad = (((p) >>> 0) >>> (12));
            var rem = (p & 4095);
            var idx = (((quad === 1) || (quad === 3)) ? (4096 - rem) : rem);
            var i0 = (((idx) >>> 0) >>> (6));
            var frac = (idx & 63);
            var v0 = (HELIX_SIN_QUAD65[i0] * 16);
            var v1 = (HELIX_SIN_QUAD65[((i0 < 64) ? (i0 + 1) : 64)] * 16);
            var mag = (v0 + cleanZero(Math.trunc((((v1 - v0) * frac)) / 64)));
            return ((mag === 0) ? 0 : ((quad >= 2) ? (-mag) : mag));
          }
          function buildSpliceModalTable1024Ra(maxHarm, isOrthoH, brightTiltQ10) {
            /* @dqf:L335 [= MESH] */
            var n = 1024;
            var tbl = new Int32Array(n);
            var sum = 0;
            var peak = 1;
            for (var i = 0; i < n; i++) {
              var basePh14 = (i * 16);
              var acc = 0;
              for (var h = 1; h <= maxHarm; h++) {
                var hAmp14 = SPLICE_DRY_GTR_HARM32_Q14[(h - 1)];
                if (((brightTiltQ10 !== 1024) && (h >= 4))) {
                  hAmp14 = cleanZero(Math.trunc(((hAmp14 * brightTiltQ10)) / 1024));
                }
                var dispPh14 = (((((h * h) * 719) + (h * 2653)) + (isOrthoH ? 4096 : 0)) & 16383);
                var ang14 = (((basePh14 * h) + dispPh14) & 16383);
                acc = (acc + cleanZero(Math.trunc(((sin16384Q14Ra(ang14) * hAmp14)) / 256)));
              }
              tbl[i] = acc;
              sum = (sum + acc);
            }
            var mean = truncDivV3(sum, n);
            for (var j = 0; j < n; j++) {
              var c = (tbl[j] - mean);
              tbl[j] = c;
              var ac = ((c < 0) ? (-c) : c);
              if ((ac > peak)) {
                peak = ac;
              }
            }
            for (var k = 0; k < n; k++) {
              tbl[k] = cleanZero(truncDivV3((tbl[k] * 2097152), peak));
            }
            return tbl;
          }
          function phiCarryDivInto(rawProduct, scalePow2, remArr, remSlot) {
            /* @dqf:L370 [? DAMPER] */
            var acc = (rawProduct + remArr[remSlot]);
            var rem = euclidModV3(acc, scalePow2);
            remArr[remSlot] = cleanZero(rem);
            var out = truncDivV3((acc - rem), scalePow2);
            return cleanZero(out);
          }
          function stepP0QuadratureInto(stateZ4) {
            /* @dqf:L380 [= MESH] */
            var ax = stateZ4[0];
            var bx = stateZ4[1];
            var ay = stateZ4[2];
            var by = stateZ4[3];
            var dxA = (ax - ay);
            var dxB = (bx - by);
            var syA = (ax + ay);
            var syB = (bx + by);
            if ((((dxA & 1) !== 0) || ((syA & 1) !== 0))) {
              throw new RangeError("dqf.ref_amp: P0 quadrature parity violation (expected even a-legs)");
            }
            stateZ4[0] = cleanZero(dxB);
            stateZ4[1] = cleanZero(cleanZero(Math.trunc((dxA) / 2)));
            stateZ4[2] = cleanZero(syB);
            stateZ4[3] = cleanZero(cleanZero(Math.trunc((syA) / 2)));
            return stateZ4;
          }
          function renderP0CarrierInt24(numSamples, amp24In, holdTicksIn) {
            /* @dqf:L401 [= MESH] */
            var n = Math.max(64, cleanZero(Math.trunc((numSamples || 4800))));
            var amp = clampIntV3((amp24In || 1800000), 1000, 6000000);
            var hold = Math.max(1, cleanZero(Math.trunc((holdTicksIn || 1))));
            var out = new Int32Array(n);
            var st4 = [(amp * 2), 0, 0, 0];
            var remProj = new Int32Array(1);
            for (var i = 0; i < n; i++) {
              var ay = st4[2];
              var by = st4[3];
              var projWide = ((ay * 16384) + (by * 23170));
              out[i] = clampIntV3(phiCarryDivInto(projWide, 32768, remProj, 0), (-FULL_SCALE_24), FULL_SCALE_24);
              if ((((i + 1) % hold) === 0)) {
                stepP0QuadratureInto(st4);
              }
            }
            return out;
          }
          function stringFretTenths(tuningIdx, stringZeroToFive, fretNum) {
            /* @dqf:L422 [= MESH] */
            var strs = TUNING_STRINGS_TENTHS_4[clampIntV3(tuningIdx, 0, 3)];
            var openT = strs[clampIntV3(stringZeroToFive, 0, 5)];
            var f = Math.max(0, cleanZero(Math.trunc((fretNum || 0))));
            var octs = cleanZero(Math.trunc((f) / 12));
            var semi = (f % 12);
            var mulQ20 = SEMITONE_MUL_Q20_13[semi];
            var mulOct = (((1) | 0) << (Math.min(4, octs)));
            return cleanZero(Math.trunc(((((openT * mulOct) * mulQ20) + 524288)) / 1048576));
          }
          function exactPowerTriadTenthsRa(rootT) {
            /* @dqf:L435 [= MESH] */
            var r = Math.max(280, cleanZero(Math.trunc((rootT || 778))));
            return [r, cleanZero(Math.trunc((((r * 3) + 1)) / 2)), (r * 2)];
          }
          function exactPowerDyadTenthsRa(rootT) {
            /* @dqf:L442 [= MESH] */
            var r = Math.max(280, cleanZero(Math.trunc((rootT || 778))));
            return [r, cleanZero(Math.trunc((((r * 3) + 1)) / 2))];
          }
          function fretHzRa(tIdx, str6to1, fret) {
            /* @dqf:L449 [= MESH] */
            return stringFretTenths(tIdx, (6 - clampIntV3(str6to1, 1, 6)), fret);
          }
          function clampPhraseRa(rawObj, maxSmp) {
            /* @dqf:L455 [= MESH] */
            if (((!maxSmp) || (rawObj.totalSamples <= maxSmp))) {
              return rawObj;
            }
            var trimmed = [];
            for (var ei = 0; ei < rawObj.events.length; ei++) {
              var e = rawObj.events[ei];
              if ((e.startSample < (maxSmp - 1024))) {
                trimmed.push({ "startSample": e.startSample, "durSamples": Math.min(e.durSamples, (maxSmp - e.startSample)), "freqs": e.freqs, "stringGroup": e.stringGroup, "palmMute": e.palmMute, "legatoSlur": e.legatoSlur, "slideFromTenths": e.slideFromTenths, "velQ10": e.velQ10, "rollSamples": e.rollSamples });
              }
            }
            return { "totalSamples": maxSmp, "events": trimmed, "label": rawObj.label };
          }
          function buildDiagnosticPhraseEvents(phraseIdxIn, tuningIdxIn, optMaxSamples, optVoiceFamily) {
            /* @dqf:L479 [= MESH] */
            var pIdx = clampIntV3(phraseIdxIn, 0, 3);
            var tIdx = clampIntV3(tuningIdxIn, 0, 3);
            var vFam = ((optVoiceFamily === undefined) ? 0 : clampIntV3(optVoiceFamily, 0, 7));
            var maxSmp = ((optMaxSamples > 0) ? Math.max(16000, cleanZero(Math.trunc(optMaxSamples))) : 0);
            var isDrop = ((tIdx === 1) || (tIdx === 3));
            var evs = [];
            if ((vFam === 4)) {
              var bRoot = Math.max(320, cleanZero(Math.trunc((fretHzRa(tIdx, 6, 0)) / 2)));
              var bFifth = cleanZero(Math.trunc((((bRoot * 3) + 1)) / 2));
              var bOct = (bRoot * 2);
              var bFlat3 = cleanZero(Math.trunc((((bRoot * 6) + 2)) / 5));
              var bStep = 11200;
              var bNotes = [{ "p": 0, "dur": 10600, "fr": bRoot, "pm": false, "vel": 950 }, { "p": 1, "dur": 10200, "fr": bRoot, "pm": true, "vel": 860 }, { "p": 2, "dur": 21000, "fr": bOct, "pm": false, "vel": 940 }, { "p": 4, "dur": 10600, "fr": bRoot, "pm": false, "vel": 930 }, { "p": 5, "dur": 10600, "fr": bFlat3, "pm": false, "vel": 910 }, { "p": 6, "dur": 21600, "fr": bFifth, "pm": false, "vel": 960 }, { "p": 8, "dur": 42000, "fr": bRoot, "pm": false, "vel": 980 }];
              for (var bi = 0; bi < bNotes.length; bi++) {
                var bn = bNotes[bi];
                evs.push({ "startSample": (bn.p * bStep), "durSamples": bn.dur, "freqs": [bn.fr], "stringGroup": 0, "palmMute": bn.pm, "velQ10": bn.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((8 * bStep) + 44000), "events": evs, "label": "Picked SVT Sub-Bass Pocket" }, maxSmp);
            }
            if ((vFam === 5)) {
              var dStep = 16000;
              var dHits = [{ "p": 0, "dur": 15000, "fr": [580], "grp": 0, "vel": 980 }, { "p": 1, "dur": 15000, "fr": [1920, 2880], "grp": 1, "vel": 950 }, { "p": 2, "dur": 15000, "fr": [580], "grp": 0, "vel": 960 }, { "p": 3, "dur": 15000, "fr": [1920, 2880], "grp": 1, "vel": 970 }, { "p": 4, "dur": 14000, "fr": [1380], "grp": 2, "vel": 930 }, { "p": 5, "dur": 22000, "fr": [920], "grp": 3, "vel": 960 }];
              for (var di = 0; di < dHits.length; di++) {
                var dh = dHits[di];
                evs.push({ "startSample": (dh.p * dStep), "durSamples": dh.dur, "freqs": dh.fr, "stringGroup": dh.grp, "palmMute": false, "velQ10": dh.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((5 * dStep) + 26000), "events": evs, "label": "4-Piece Bessel Drum Shell Kit" }, maxSmp);
            }
            if ((vFam === 6)) {
              var cStep = 12000;
              var cHits = [{ "p": 0, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 860 }, { "p": 1, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 800 }, { "p": 2, "dur": 22000, "fr": [4320, 5280], "grp": 1, "pm": false, "vel": 920 }, { "p": 4, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 870 }, { "p": 5, "dur": 68000, "fr": [3840, 4680], "grp": 2, "pm": false, "vel": 980 }];
              for (var ci2 = 0; ci2 < cHits.length; ci2++) {
                var ch = cHits[ci2];
                evs.push({ "startSample": (ch.p * cStep), "durSamples": ch.dur, "freqs": ch.fr, "stringGroup": ch.grp, "palmMute": ch.pm, "velQ10": ch.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((5 * cStep) + 72000), "events": evs, "label": "B20 Bronze Hi-Hat & Crash Plate" }, maxSmp);
            }
            if ((vFam === 7)) {
              var vRoot = fretHzRa(tIdx, 4, 2);
              var vChords = [{ "t": 0, "d": 36000, "fr": [vRoot, cleanZero(Math.trunc(((vRoot * 6)) / 5)), cleanZero(Math.trunc(((vRoot * 3)) / 2))] }, { "t": 35200, "d": 36000, "fr": [cleanZero(Math.trunc(((vRoot * 4)) / 5)), vRoot, cleanZero(Math.trunc(((vRoot * 6)) / 5))] }, { "t": 70400, "d": 36000, "fr": [cleanZero(Math.trunc(((vRoot * 9)) / 10)), cleanZero(Math.trunc(((vRoot * 9)) / 8)), cleanZero(Math.trunc(((vRoot * 27)) / 20))] }, { "t": 105600, "d": 46000, "fr": [vRoot, cleanZero(Math.trunc(((vRoot * 3)) / 2)), (vRoot * 2)] }];
              for (var vi = 0; vi < vChords.length; vi++) {
                evs.push({ "startSample": vChords[vi].t, "durSamples": vChords[vi].d, "freqs": vChords[vi].fr, "stringGroup": 0, "palmMute": false, "legatoSlur": (vi > 0), "velQ10": 910, "rollSamples": 96 });
              }
              return clampPhraseRa({ "totalSamples": 154000, "events": evs, "label": "3-Voice Choir & Drawbar Swell" }, maxSmp);
            }
            if ((pIdx === 0)) {
              var stepSmp = 13200;
              var arpNotes = [{ "s": 6, "fr": 0, "grp": 0, "dur": 92000, "vel": 860 }, { "s": 5, "fr": 2, "grp": 1, "dur": 82000, "vel": 820 }, { "s": 4, "fr": 4, "grp": 2, "dur": 72000, "vel": 800 }, { "s": 3, "fr": 0, "grp": 3, "dur": 64000, "vel": 830 }, { "s": 2, "fr": 0, "grp": 4, "dur": 56000, "vel": 850 }, { "s": 3, "fr": 4, "grp": 3, "dur": 48000, "vel": 790 }, { "s": 4, "fr": 2, "grp": 2, "dur": 54000, "vel": 810 }, { "s": 6, "fr": (isDrop ? 3 : 3), "grp": 0, "dur": 68000, "vel": 880 }, { "s": 5, "fr": 3, "grp": 1, "dur": 62000, "vel": 830 }, { "s": 2, "fr": 3, "grp": 4, "dur": 58000, "vel": 840 }, { "s": 1, "fr": 0, "grp": 5, "dur": 52000, "vel": 820 }];
              for (var i = 0; i < arpNotes.length; i++) {
                var an = arpNotes[i];
                evs.push({ "startSample": (i * stepSmp), "durSamples": an.dur, "freqs": [fretHzRa(tIdx, an.s, an.fr)], "stringGroup": an.grp, "palmMute": false, "velQ10": an.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((11 * stepSmp) + 36000), "events": evs, "label": "Open Let-Ring Add9 Arpeggio" }, maxSmp);
            }
            if ((pIdx === 1)) {
              var r0 = fretHzRa(tIdx, 6, 0);
              var r1 = (isDrop ? fretHzRa(tIdx, 6, 1) : fretHzRa(tIdx, 5, 3));
              var r2 = (isDrop ? fretHzRa(tIdx, 6, 5) : fretHzRa(tIdx, 6, 3));
              var chords = [{ "t": 0, "d": 44000, "freqs": exactPowerTriadTenthsRa(r0), "vel": 940 }, { "t": 43200, "d": 44000, "freqs": exactPowerTriadTenthsRa(r1), "vel": 920 }, { "t": 86400, "d": 44000, "freqs": exactPowerTriadTenthsRa(r2), "vel": 930 }, { "t": 129600, "d": 52000, "freqs": exactPowerTriadTenthsRa(r0), "vel": 960 }];
              for (var c = 0; c < chords.length; c++) {
                evs.push({ "startSample": chords[c].t, "durSamples": chords[c].d, "freqs": chords[c].freqs, "stringGroup": 0, "palmMute": false, "velQ10": chords[c].vel, "rollSamples": 48 });
              }
              return clampPhraseRa({ "totalSamples": 184000, "events": evs, "label": "Sustained 3-String Power Wall" }, maxSmp);
            }
            if ((pIdx === 2)) {
              var eighth = 11200;
              var rootChord = exactPowerDyadTenthsRa(fretHzRa(tIdx, 6, 0));
              var flat2Chord = exactPowerDyadTenthsRa(fretHzRa(tIdx, 6, 1));
              var fourthChord = exactPowerTriadTenthsRa(fretHzRa(tIdx, 6, 3));
              var finalSlam = exactPowerTriadTenthsRa(fretHzRa(tIdx, 6, 0));
              var pattern = [{ "p": 0, "dur": 9600, "pm": true, "fr": rootChord, "vel": 900 }, { "p": 1, "dur": 9600, "pm": true, "fr": rootChord, "vel": 860 }, { "p": 2, "dur": 21600, "pm": false, "fr": flat2Chord, "vel": 960 }, { "p": 4, "dur": 9600, "pm": true, "fr": rootChord, "vel": 910 }, { "p": 5, "dur": 9600, "pm": true, "fr": rootChord, "vel": 860 }, { "p": 6, "dur": 9600, "pm": true, "fr": rootChord, "vel": 920 }, { "p": 7, "dur": 24000, "pm": false, "fr": fourthChord, "vel": 980 }, { "p": 9, "dur": 9600, "pm": true, "fr": rootChord, "vel": 900 }, { "p": 10, "dur": 9600, "pm": true, "fr": rootChord, "vel": 870 }, { "p": 11, "dur": 44000, "pm": false, "fr": finalSlam, "vel": 990 }];
              for (var k = 0; k < pattern.length; k++) {
                var pt = pattern[k];
                evs.push({ "startSample": (pt.p * eighth), "durSamples": pt.dur, "freqs": pt.fr, "stringGroup": 0, "palmMute": pt.pm, "velQ10": pt.vel, "rollSamples": (pt.pm ? 24 : 48) });
              }
              return clampPhraseRa({ "totalSamples": ((11 * eighth) + 46000), "events": evs, "label": "Palm-Mute Chug -> Open Power Slam" }, maxSmp);
            }
            var leadNotes = [{ "t": 0, "d": 26000, "fr": fretHzRa(tIdx, 3, 7), "slide": fretHzRa(tIdx, 3, 5), "leg": false, "vel": 930 }, { "t": 24800, "d": 22000, "fr": fretHzRa(tIdx, 3, 9), "slide": 0, "leg": true, "vel": 880 }, { "t": 45600, "d": 28000, "fr": fretHzRa(tIdx, 2, 8), "slide": fretHzRa(tIdx, 2, 7), "leg": false, "vel": 950 }, { "t": 72000, "d": 22000, "fr": fretHzRa(tIdx, 2, 10), "slide": 0, "leg": false, "vel": 940 }, { "t": 92800, "d": 24000, "fr": fretHzRa(tIdx, 2, 8), "slide": 0, "leg": true, "vel": 870 }, { "t": 115200, "d": 50000, "fr": fretHzRa(tIdx, 3, 9), "slide": fretHzRa(tIdx, 3, 7), "leg": false, "vel": 970 }];
            for (var ln = 0; ln < leadNotes.length; ln++) {
              var nd = leadNotes[ln];
              evs.push({ "startSample": nd.t, "durSamples": nd.d, "freqs": [nd.fr], "stringGroup": 1, "palmMute": false, "legatoSlur": nd.leg, "slideFromTenths": nd.slide, "velQ10": nd.vel, "rollSamples": 0 });
            }
            return clampPhraseRa({ "totalSamples": 168000, "events": evs, "label": "Single-Note Singing Lead & Slide" }, maxSmp);
          }
          function renderPhysicalGuitarEventInt24(freqsArr, nSamplesIn, opts) {
            /* @dqf:L703 [? DAMPER] */
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var outBuf = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return outBuf;
            }
            var cfg = (opts || {});
            var gw = ((cfg.gwSpec && ((typeof (cfg.gwSpec)) === "object")) ? cfg.gwSpec : null);
            var isPalm = Boolean(cfg.palmMute);
            var isLegato = Boolean(((!isPalm) && cfg.legatoSlur));
            var isClean = Boolean(cfg.isClean);
            var velQ10 = clampIntV3(((cfg.velQ10 !== undefined) ? cleanZero(Math.trunc(cfg.velQ10)) : 920), 380, 1024);
            var rollStep = Math.max(0, cleanZero(Math.trunc((cfg.rollSamples || 0))));
            var slideFromT = ((cfg.slideFromTenths > 0) ? cleanZero(Math.trunc(cfg.slideFromTenths)) : 0);
            var slideSamples = ((slideFromT > 0) ? Math.min(cleanZero(Math.trunc((nSamples) / 3)), 2400) : 0);
            var gwGauge = (gw ? clampIntV3(gw.stringGauge, 0, 3) : (-1));
            var gwPick = (gw ? clampIntV3(gw.pickMaterial, 0, 3) : (-1));
            var gwWood = (gw ? clampIntV3(gw.bridgeWoodDamp, 0, 3) : (-1));
            var gwCoil = (gw ? clampIntV3(gw.pickupCoilVoicing, 0, 3) : (-1));
            var gwDbl = (gw ? clampIntV3(gw.doubleTrackMode, 0, 3) : 0);
            var gwSymp = (gw ? clampIntV3(gw.sympatheticCoupling, 0, 3) : (-1));
            var fastMono = Boolean(cfg.fastMonoPlane);
            var polyDiv = (cfg.isArp6 ? 2 : 1);
            var voiceAmp24 = truncDivV3((isClean ? 2050000 : ((nV >= 3) ? 1620000 : ((nV === 2) ? 1920000 : 2480000))), polyDiv);
            var ampVel24 = cleanZero(Math.trunc(((voiceAmp24 * (384 + cleanZero(Math.trunc(((velQ10 * 640)) / 1024))))) / 1024));
            var ringV = [];
            var ringH = [];
            var maskArr = new Int32Array(nV);
            var ptrV = new Int32Array(nV);
            var ptrH = new Int32Array(nV);
            var perQ10Arr = new Int32Array(nV);
            var startPerQ10Arr = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var prevBrV = new Int32Array(nV);
            var prevApV = new Int32Array(nV);
            var prevBrH = new Int32Array(nV);
            var prevApH = new Int32Array(nV);
            var dispPrevInV = new Int32Array(nV);
            var dispPrevOutV = new Int32Array(nV);
            var beta10Arr = new Int32Array(nV);
            var gain14VArr = new Int32Array(nV);
            var gain14HArr = new Int32Array(nV);
            var onsetArr = new Int32Array(nV);
            var chirp14Arr = new Int32Array(nV);
            var scrapeEnv14Arr = new Int32Array(nV);
            var scrapeLpArr = new Int32Array(nV);
            var magSqLpArr = new Int32Array(nV);
            var remStr = new Int32Array((nV * 6));
            var prngOps = prngPort.ops;
            for (var v = 0; v < nV; v++) {
              var fT = Math.max(300, cleanZero(Math.trunc((freqsArr[v] || 1556))));
              onsetArr[v] = (v * rollStep);
              var perQ10 = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(fT)), fT), 12288, (2000 * 1024));
              perQ10Arr[v] = perQ10;
              if (startPerQ10Arr) {
                var sT = ((v === 0) ? slideFromT : Math.max(250, truncDivV3((fT * slideFromT), Math.max(1, freqsArr[0]))));
                startPerQ10Arr[v] = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(sT)), sT), 12288, (2000 * 1024));
              }
              var dLen = clampIntV3(floorDivPow2V3((perQ10 + 512), 1024), 12, 1980);
              var maxStartD = (startPerQ10Arr ? floorDivPow2V3((startPerQ10Arr[v] + 512), 1024) : dLen);
              var ringPow2 = 64;
              var _wbCap_1 = 16, _wbCnt_1 = 0;
              while (((ringPow2 < (Math.max(dLen, maxStartD) + 24)) && (ringPow2 < 2048))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.ref_amp: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                ringPow2 = (ringPow2 * 2);
              }
              var rMask = (ringPow2 - 1);
              maskArr[v] = rMask;
              var baseTau = (isPalm ? 8200 : (isClean ? 156000 : 108000));
              var tauSamples = ((gwGauge >= 0) ? cleanZero(Math.trunc(((baseTau * [84, 96, 108, 124][gwGauge])) / 100)) : baseTau);
              gain14VArr[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), tauSamples)));
              gain14HArr[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), cleanZero(Math.trunc(((tauSamples * 145)) / 100)))));
              var saddleRate = (isPalm ? 156 : (isLegato ? 44 : (isClean ? 16 : 22)));
              var baseBeta = (isPalm ? clampIntV3(cleanZero(Math.trunc(((dLen * saddleRate)) / 384)), 72, 196) : clampIntV3(cleanZero(Math.trunc(((dLen * saddleRate)) / 512)), 6, 42));
              if ((gwWood >= 0)) {
                baseBeta = clampIntV3((baseBeta + [(-6), 0, 10, 24][gwWood]), 4, 220);
              }
              beta10Arr[v] = baseBeta;
              chirp14Arr[v] = ((isLegato || isClean) ? 0 : 16384);
              scrapeEnv14Arr[v] = (isLegato ? 2600 : 16384);
              var initPeriod = Math.max(dLen, maxStartD);
              var rv = new Int32Array(ringPow2);
              var rh = new Int32Array(ringPow2);
              var modalTblV = ((fT <= 1750) ? MODAL1024_WOUND_V : ((fT <= 3400) ? MODAL1024_MID_V : MODAL1024_PLAIN_V));
              var phOff1024 = ((((fT * 7) + (v * 173)) + (gwDbl * 43)) & 1023);
              var pickRatio10 = (isPalm ? 132 : (isClean ? 212 : 146));
              if ((gwPick >= 0)) {
                pickRatio10 = clampIntV3((pickRatio10 + [(-36), (-12), 0, 28][gwPick]), 64, 340);
              }
              var snapLen = clampIntV3(cleanZero(Math.trunc(((initPeriod * pickRatio10)) / 1024)), 4, Math.max(5, cleanZero(Math.trunc((initPeriod) / 2))));
              var pullLen = Math.max(4, (initPeriod - snapLen));
              var vSnap24 = ampVel24;
              var vPull24 = truncDivV3((vSnap24 * snapLen), pullLen);
              var rngSeed = (((2166136261 ^ Math.imul((fT + (v * 977)), 16777619))) >>> 0);
              var wLp = 0;
              var wrapTexAmp = ((fT < 2600) ? truncDivV3(ampVel24, (isPalm ? 13 : 16)) : cleanZero(Math.trunc((ampVel24) / 28)));
              var modalScale10 = cleanZero(Math.trunc(((ampVel24 * 1024)) / 2097152));
              for (var s = 0; s < initPeriod; s++) {
                var qPos20 = truncDivV3((s * 1048576), initPeriod);
                var idx0 = (((((qPos20) >>> 0) >>> (10)) + phOff1024) & 1023);
                var frac10 = (qPos20 & 1023);
                var m0 = modalTblV[idx0];
                var m1 = modalTblV[((idx0 + 1) & 1023)];
                var modV24 = cleanZero(Math.trunc((((m0 + cleanZero(Math.trunc((((m1 - m0) * frac10)) / 1024))) * modalScale10)) / 1024));
                var h0 = MODAL1024_ORTHO_H[idx0];
                var h1 = MODAL1024_ORTHO_H[((idx0 + 1) & 1023)];
                var modH24 = cleanZero(Math.trunc((((h0 + cleanZero(Math.trunc((((h1 - h0) * frac10)) / 1024))) * modalScale10)) / 1024));
                var stepVel24 = ((s < pullLen) ? (-vPull24) : vSnap24);
                rngSeed = prngPort.stepFwd(rngSeed);
                var nRaw = ((prngOps.mixU32(rngSeed) & 2047) - 1024);
                wLp = (wLp + cleanZero(Math.trunc((((nRaw - wLp) * 340)) / 1024)));
                var nearEdge = ((s >= pullLen) ? 1024 : 150);
                var tex24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((wLp * wrapTexAmp)) / 1024)) * nearEdge)) / 1024));
                var sympH = ((gwSymp >= 0) ? (200 + (gwSymp * 60)) : 260);
                rv[s] = (cleanZero(Math.trunc((((modV24 * (isPalm ? 580 : 756)) + (stepVel24 * (isPalm ? 444 : 268)))) / 1024)) + tex24);
                rh[s] = cleanZero(Math.trunc((((modH24 * sympH) + (stepVel24 * 90))) / 1024));
              }
              var bevelPasses = (isPalm ? 3 : (isLegato ? 2 : 1));
              var bevelHalf = (isPalm ? 5 : (isLegato ? 4 : ((gwPick >= 0) ? [3, 2, 1, 1][gwPick] : (isClean ? 2 : 1))));
              var tmpS = new Int32Array(initPeriod);
              for (var bp = 0; bp < bevelPasses; bp++) {
                var winW = ((2 * bevelHalf) + 1);
                for (var j = 0; j < initPeriod; j++) {
                  var accB = 0;
                  for (var d = (-bevelHalf); d <= bevelHalf; d++) {
                    accB = (accB + rv[(((j + d) + initPeriod) % initPeriod)]);
                  }
                  tmpS[j] = truncDivV3(accB, winW);
                }
                for (var j2 = 0; j2 < initPeriod; j2++) {
                  rv[j2] = tmpS[j2];
                }
              }
              for (var jh = 0; jh < initPeriod; jh++) {
                tmpS[jh] = cleanZero(Math.trunc((((rh[(((jh - 1) + initPeriod) % initPeriod)] + (2 * rh[jh])) + rh[((jh + 1) % initPeriod)])) / 4));
              }
              for (var jh2 = 0; jh2 < initPeriod; jh2++) {
                rh[jh2] = tmpS[jh2];
              }
              var sumV0 = 0;
              var sumH0 = 0;
              for (var zm = 0; zm < initPeriod; zm++) {
                sumV0 = (sumV0 + rv[zm]);
                sumH0 = (sumH0 + rh[zm]);
              }
              var meanV0 = truncDivV3(sumV0, initPeriod);
              var meanH0 = truncDivV3(sumH0, initPeriod);
              for (var zm2 = 0; zm2 < initPeriod; zm2++) {
                rv[zm2] = (rv[zm2] - meanV0);
                rh[zm2] = (rh[zm2] - meanH0);
              }
              var initW = (initPeriod & rMask);
              var dInt0 = Math.max(4, floorDivPow2V3(((startPerQ10Arr ? startPerQ10Arr[v] : perQ10) - 512), 1024));
              var p0V = rv[(((initW - dInt0) - 1) & rMask)];
              var p0H = rh[(((initW - dInt0) - 1) & rMask)];
              prevBrV[v] = p0V;
              prevApV[v] = p0V;
              dispPrevInV[v] = p0V;
              dispPrevOutV[v] = p0V;
              prevBrH[v] = p0H;
              prevApH[v] = p0H;
              ptrV[v] = initW;
              ptrH[v] = initW;
              ringV.push(rv);
              ringH.push(rh);
            }
            var lcFreq10 = ((gwCoil >= 0) ? [378, 456, 312, 512][gwCoil] : (isPalm ? 290 : (isClean ? 456 : 378)));
            var lcDamp10 = (isPalm ? 740 : (isClean ? 540 : 590));
            var lcFloor10 = (isPalm ? 980 : (isClean ? 920 : 940));
            var lcFaraday10 = ((gwCoil >= 0) ? [380, 460, 290, 510][gwCoil] : (isPalm ? 220 : (isClean ? 460 : 380)));
            var lcBp24 = 0;
            var lcLp24 = 0;
            var cablePole24 = 0;
            var remOut = new Int32Array(5);
            var rngScrape = 2271560481;
            var atkRampSmp = (isLegato ? 96 : 28);
            var relRampSmp = Math.min(224, Math.max(32, cleanZero(Math.trunc((nSamples) / 16))));
            for (var i = 0; i < nSamples; i++) {
              var sumFlux24 = 0;
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if (((((nV === 1) && (!isPalm)) && (nSamples >= 22000)) && (i > 13440))) {
                var vAge = (i - 13440);
                var vScale10 = ((vAge < 9600) ? cleanZero(Math.trunc(((vAge * 1024)) / 9600)) : 1024);
                var vPos = (vAge % 9230);
                var triLfo10 = ((vPos < 2307) ? cleanZero(Math.trunc(((vPos * 1024)) / 2307)) : ((vPos < 6922) ? (1024 - cleanZero(Math.trunc((((vPos - 2307) * 2048)) / 4615))) : ((-1024) + cleanZero(Math.trunc((((vPos - 6922) * 1024)) / 2308)))));
                vibPpm = cleanZero(Math.trunc((((triLfo10 * vScale10) * 240)) / 1048576));
              }
              for (var k = 0; k < nV; k++) {
                var locI = (i - onsetArr[k]);
                if ((locI < 0)) {
                  continue;
                }
                var rvK = ringV[k];
                var rhK = ringH[k];
                var rMaskK = maskArr[k];
                var wV = (ptrV[k] & rMaskK);
                var rBase = (k * 6);
                var curPerQ10 = perQ10Arr[k];
                if ((startPerQ10Arr && (slidePermil < 1000))) {
                  curPerQ10 = (startPerQ10Arr[k] + cleanZero(Math.trunc((((perQ10Arr[k] - startPerQ10Arr[k]) * slidePermil)) / 1000)));
                }
                if (((chirp14Arr[k] > 128) && (slideSamples === 0))) {
                  var chAmt = cleanZero(Math.trunc(((chirp14Arr[k] * velQ10)) / 16384));
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * chAmt)) / 640000)));
                  chirp14Arr[k] = cleanZero(Math.trunc(((chirp14Arr[k] * 14680)) / 16384));
                }
                if ((vibPpm !== 0)) {
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * vibPpm)) / 131072)));
                }
                var useDisp = (perQ10Arr[k] >= (180 * 1024));
                var dispCoeff10 = ((gwGauge >= 0) ? [108, 132, 148, 176][gwGauge] : 148);
                var dispCompQ10 = (useDisp ? truncDivV3((((1024 - dispCoeff10) * 1024) + cleanZero(Math.trunc(((1024 + dispCoeff10)) / 2))), (1024 + dispCoeff10)) : 0);
                var effPerQ10 = clampIntV3((curPerQ10 - dispCompQ10), 8192, (2000 * 1024));
                var dIntV = Math.max(4, floorDivPow2V3((effPerQ10 - 512), 1024));
                var deltaVQ10 = (effPerQ10 - (dIntV * 1024));
                var thCoeffV10 = truncDivV3(((1024 - deltaVQ10) * 1024), (1024 + deltaVQ10));
                var beta10 = beta10Arr[k];
                var centerW10 = (1024 - (beta10 * 2));
                var rVm1 = rvK[(((wV - dIntV) + 1) & rMaskK)];
                var rV0 = rvK[((wV - dIntV) & rMaskK)];
                var rVp1 = rvK[(((wV - dIntV) - 1) & rMaskK)];
                var brV = phiCarryDivInto(((beta10 * (rVm1 + rVp1)) + (centerW10 * rV0)), 1024, remStr, rBase);
                var delV = (prevBrV[k] + phiCarryDivInto((thCoeffV10 * (brV - prevApV[k])), 1024, remStr, (rBase + 1)));
                prevBrV[k] = brV;
                prevApV[k] = delV;
                var dispV = delV;
                if (useDisp) {
                  dispV = (dispPrevInV[k] + phiCarryDivInto((dispCoeff10 * (delV - dispPrevOutV[k])), 1024, remStr, (rBase + 2)));
                  dispPrevInV[k] = delV;
                  dispPrevOutV[k] = dispV;
                }
                var pickEdge24 = 0;
                if ((scrapeEnv14Arr[k] > 128)) {
                  rngScrape = prngPort.stepFwd(rngScrape);
                  var pN = ((prngOps.mixU32(rngScrape) & 2047) - 1024);
                  scrapeLpArr[k] = (scrapeLpArr[k] + cleanZero(Math.trunc((((pN - scrapeLpArr[k]) * (isPalm ? 240 : 420))) / 1024)));
                  var edgeAmp = truncDivV3((ampVel24 * scrapeEnv14Arr[k]), (16384 * (isPalm ? 11 : 13)));
                  pickEdge24 = cleanZero(Math.trunc(((scrapeLpArr[k] * edgeAmp)) / 1024));
                  scrapeEnv14Arr[k] = cleanZero(Math.trunc(((scrapeEnv14Arr[k] * (isPalm ? 14600 : 15120))) / 16384));
                }
                var dampedV = phiCarryDivInto((dispV * gain14VArr[k]), 16384, remStr, (rBase + 3));
                var fretLimit24 = cleanZero(Math.trunc(((ampVel24 * 115)) / 100));
                if (((!isClean) && (dampedV < (-fretLimit24)))) {
                  var over = ((-dampedV) - fretLimit24);
                  dampedV = (-(fretLimit24 + truncDivV3((over * fretLimit24), (fretLimit24 + (over * 2)))));
                }
                var nextV = clampIntV3((dampedV + pickEdge24), (-FULL_SCALE_24), FULL_SCALE_24);
                rvK[wV] = nextV;
                ptrV[k] = ((wV + 1) & rMaskK);
                var delH = 0;
                if ((!fastMono)) {
                  var wH = (ptrH[k] & rMaskK);
                  var perHQ10 = Math.max(8192, (curPerQ10 - Math.max(1, (((curPerQ10 - (curPerQ10 & 2047)) / 2048) || 0))));
                  var dIntH = Math.max(4, floorDivPow2V3((perHQ10 - 512), 1024));
                  var deltaHQ10 = (perHQ10 - (dIntH * 1024));
                  var thCoeffH10 = truncDivV3(((1024 - deltaHQ10) * 1024), (1024 + deltaHQ10));
                  var betaH10 = clampIntV3((beta10 - 6), 14, 228);
                  var rHm1 = rhK[(((wH - dIntH) + 1) & rMaskK)];
                  var rH0 = rhK[((wH - dIntH) & rMaskK)];
                  var rHp1 = rhK[(((wH - dIntH) - 1) & rMaskK)];
                  var brH = phiCarryDivInto(((betaH10 * (rHm1 + rHp1)) + ((1024 - (betaH10 * 2)) * rH0)), 1024, remStr, (rBase + 4));
                  delH = (prevBrH[k] + cleanZero(Math.trunc(((thCoeffH10 * (brH - prevApH[k]))) / 1024)));
                  prevBrH[k] = brH;
                  prevApH[k] = delH;
                  var nextH = clampIntV3(phiCarryDivInto(((delH * gain14HArr[k]) + (dispV * 48)), 16384, remStr, (rBase + 5)), (-FULL_SCALE_24), FULL_SCALE_24);
                  rhK[wH] = nextH;
                  ptrH[k] = ((wH + 1) & rMaskK);
                }
                var coil1 = dispV;
                var coilFlux24 = coil1;
                if ((!isClean)) {
                  var coil2 = rvK[((wV - 3) & rMaskK)];
                  coilFlux24 = cleanZero(Math.trunc(((coil1 + coil2)) / 2));
                }
                var strLinear24 = (fastMono ? coilFlux24 : (coilFlux24 + cleanZero(Math.trunc(((delH * 148)) / 1024))));
                var sqScale = Math.max(524288, (ampVel24 * 6));
                var sqRaw = truncDivV3((strLinear24 * strLinear24), sqScale);
                magSqLpArr[k] = (magSqLpArr[k] + cleanZero(Math.trunc((((sqRaw - magSqLpArr[k]) * 28)) / 1024)));
                var strOut24 = (strLinear24 + (sqRaw - magSqLpArr[k]));
                var atk10 = ((locI < atkRampSmp) ? truncDivV3((locI * 1024), atkRampSmp) : 1024);
                sumFlux24 = (sumFlux24 + cleanZero(Math.trunc(((strOut24 * atk10)) / 1024)));
              }
              var dampTerm = phiCarryDivInto((lcDamp10 * lcBp24), 1024, remOut, 0);
              var lcHp24 = ((sumFlux24 - lcLp24) - dampTerm);
              lcBp24 = (lcBp24 + phiCarryDivInto((lcFreq10 * lcHp24), 1024, remOut, 1));
              lcLp24 = (lcLp24 + phiCarryDivInto((lcFreq10 * lcBp24), 1024, remOut, 2));
              var rawJack24 = phiCarryDivInto(((lcLp24 * lcFloor10) + (lcBp24 * lcFaraday10)), 1024, remOut, 3);
              cablePole24 = (cablePole24 + phiCarryDivInto(((rawJack24 - cablePole24) * (isClean ? 760 : 680)), 1024, remOut, 4));
              var outSample24 = cablePole24;
              if ((i >= (nSamples - relRampSmp))) {
                outSample24 = truncDivV3((outSample24 * ((nSamples - 1) - i)), relRampSmp);
              }
              outBuf[i] = clampIntV3(outSample24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            return outBuf;
          }
          function applyZeroCrossingLoopWrapInt24(pcm) {
            /* @dqf:L1035 [= MESH] */
            var n = (pcm ? pcm.length : 0);
            if ((n < 64)) {
              return pcm;
            }
            var headLen = Math.min(24, cleanZero(Math.trunc((n) / 8)));
            for (var h = 0; h < headLen; h++) {
              pcm[h] = cleanZero(truncDivV3((pcm[h] * h), headLen));
            }
            var tailLen = Math.min(480, cleanZero(Math.trunc((n) / 4)));
            for (var t = 0; t < tailLen; t++) {
              var idx = ((n - tailLen) + t);
              pcm[idx] = cleanZero(truncDivV3((pcm[idx] * ((tailLen - 1) - t)), tailLen));
            }
            pcm[0] = 0;
            pcm[(n - 1)] = 0;
            return pcm;
          }
          function synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts) {
            /* @dqf:L1054 [? DAMPER] */
            var sOpts = (optSynthOpts || {});
            var engineMode = clampIntV3(((sOpts.engineMode !== undefined) ? cleanZero(Math.trunc(sOpts.engineMode)) : 0), 0, 3);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var gwOps = gwPort.ops;
            var coreOps = corePort.ops;
            var fsCode12 = fsOps.encodeFs12(normalizeFsCfgInternalRa(sOpts.fsSpec));
            var fsDecoded = fsOps.decodeFs12(fsCode12);
            var vfCode12 = (((typeof (sOpts.vfCode12)) === "number") ? vfOps.encodeVf12(sOpts.vfCode12) : vfOps.encodeVf12(normalizeVfCfgInternalRa(sOpts.vfSpec)));
            var vfDecoded = vfOps.decodeVf12(vfCode12);
            var hasVfActive = (!vfOps.isNeutralVfSpec(vfDecoded));
            var rsCode12 = (((typeof (sOpts.rsCode12)) === "number") ? rsOps.encodeRs12(sOpts.rsCode12) : rsOps.encodeRs12(normalizeRsCfgInternalRa(sOpts.rsSpec)));
            var rsDecoded = rsOps.decodeRs12(rsCode12);
            var phraseFam = ((engineMode === 3) ? ((rsDecoded.seedKind === 2) ? 5 : ((rsDecoded.seedKind === 3) ? 6 : fsDecoded.voiceFamily)) : ((engineMode === 0) ? 0 : fsDecoded.voiceFamily));
            var phrase = buildDiagnosticPhraseEvents(cfg.phraseIdx, cfg.tuningMode, optMaxSamples, phraseFam);
            var nTot = phrase.totalSamples;
            var isClean = (cfg.preampGain <= 2);
            var hintFreqT = ((((phrase.events.length > 0) && phrase.events[0].freqs) && (phrase.events[0].freqs.length > 0)) ? phrase.events[0].freqs[0] : stringFretTenths(cfg.tuningMode, 0, 0));
            var defaultGwSpec = { "stringGauge": (((cfg.tuningMode === 1) || (cfg.tuningMode === 3)) ? 3 : 2), "pickMaterial": (isClean ? 1 : 2), "bridgeWoodDamp": ((cfg.phraseIdx === 3) ? 2 : 1), "pickupCoilVoicing": (isClean ? 1 : 0), "doubleTrackMode": 0, "sympatheticCoupling": (isClean ? 0 : 1) };
            var hasExplicitGw = (((typeof (sOpts.gwCode12)) === "number") || Boolean((sOpts.gwSpec && ((typeof (sOpts.gwSpec)) === "object"))));
            var gwCode = (((typeof (sOpts.gwCode12)) === "number") ? gwOps.encodeGw12(sOpts.gwCode12) : gwOps.encodeGw12(gwOps.normalizeSpec((hasExplicitGw ? sOpts.gwSpec : defaultGwSpec))));
            var gwDecoded = gwOps.decodeGw12(gwCode);
            var groupBufs = [null, null, null, null, null, null];
            var groupBufsB = ((engineMode === 3) ? [null, null, null, null, null, null] : null);
            var evs = phrase.events;
            for (var i = 0; i < evs.length; i++) {
              var ev = evs[i];
              var grp = clampIntV3((ev.stringGroup || 0), 0, 5);
              if ((!groupBufs[grp])) {
                groupBufs[grp] = new Int32Array(nTot);
              }
              if ((groupBufsB && (!groupBufsB[grp]))) {
                groupBufsB[grp] = new Int32Array(nTot);
              }
              var lane = groupBufs[grp];
              var laneB = (groupBufsB ? groupBufsB[grp] : null);
              var stSmp = clampIntV3(ev.startSample, 0, (nTot - 128));
              var durSmp = Math.min(ev.durSamples, (nTot - stSmp));
              var fadeLen = Math.min(144, (nTot - stSmp));
              for (var fd = 0; fd < fadeLen; fd++) {
                lane[(stSmp + fd)] = truncDivV3((lane[(stSmp + fd)] * (fadeLen - fd)), fadeLen);
                if (laneB) {
                  laneB[(stSmp + fd)] = truncDivV3((laneB[(stSmp + fd)] * (fadeLen - fd)), fadeLen);
                }
              }
              for (var clr = (stSmp + fadeLen); clr < nTot; clr++) {
                if ((((lane[clr] === 0) && ((!laneB) || (laneB[clr] === 0))) && (clr > (stSmp + 2048)))) {
                  break;
                }
                lane[clr] = 0;
                if (laneB) {
                  laneB[clr] = 0;
                }
              }
              var evOpts = { "palmMute": ev.palmMute, "legatoSlur": Boolean(ev.legatoSlur), "slideFromTenths": (ev.slideFromTenths || 0), "isClean": isClean, "isArp6": ((cfg.phraseIdx === 0) && (phraseFam <= 3)), "velQ10": ev.velQ10, "rollSamples": (ev.rollSamples || 0), "fsSpec": ((sOpts.fsSpec || hasVfActive) ? fsDecoded : null), "vfSpec": (hasVfActive ? vfDecoded : null), "rsSpec": rsDecoded, "gwSpec": (hasExplicitGw ? gwDecoded : null), "skipVfEq": true };
              var note24 = null;
              var note24B = null;
              if ((engineMode === 3)) {
                var rsEv = rsOps.renderRosettaSeedEventInt24(ev.freqs, durSmp, evOpts);
                note24 = rsEv.railA;
                note24B = rsEv.railB;
              } else if ((engineMode === 1)) {
                note24 = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
              } else if ((engineMode === 2)) {
                var noteFs = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
                var noteWg = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
                note24 = new Int32Array(durSmp);
                for (var hs = 0; hs < durSmp; hs++) {
                  note24[hs] = cleanZero(Math.trunc((((noteFs[hs] * 5858) + (noteWg[hs] * 4142))) / 10000));
                }
              } else {
                note24 = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
              }
              for (var s = 0; s < durSmp; s++) {
                lane[(stSmp + s)] = (lane[(stSmp + s)] + note24[s]);
                if ((laneB && note24B)) {
                  laneB[(stSmp + s)] = (laneB[(stSmp + s)] + note24B[s]);
                }
              }
            }
            var tap1 = new Int32Array(nTot);
            var tap1B = (groupBufsB ? new Int32Array(nTot) : null);
            var dcAcc1 = 0;
            for (var n = 0; n < nTot; n++) {
              var sumV = 0;
              var sumVB = 0;
              for (var g = 0; g < 6; g++) {
                if (groupBufs[g]) {
                  sumV = (sumV + groupBufs[g][n]);
                }
                if ((groupBufsB && groupBufsB[g])) {
                  sumVB = (sumVB + groupBufsB[g][n]);
                }
              }
              var dcR1 = coreOps.stepDcBlockQ18(sumV, dcAcc1);
              dcAcc1 = dcR1[1];
              tap1[n] = clampIntV3(dcR1[0], (-FULL_SCALE_24), FULL_SCALE_24);
              if (tap1B) {
                tap1B[n] = clampIntV3(sumVB, (-FULL_SCALE_24), FULL_SCALE_24);
              }
            }
            applyZeroCrossingLoopWrapInt24(tap1);
            if (tap1B) {
              applyZeroCrossingLoopWrapInt24(tap1B);
            }
            return { "pcm": tap1, "railB": tap1B, "phraseLabel": phrase.label, "hintFreqTenths": hintFreqT, "gwCode12": gwCode, "engineMode": engineMode, "fsCode12": fsCode12, "fsPatchHex": fsOps.packPatchHex(fsCode12), "vfCode12": vfCode12, "vfPatchHex": vfOps.packPatchHex(vfCode12), "vfSpec": vfDecoded, "hasVfActive": hasVfActive, "rsCode12": rsCode12, "rsPatchHex": rsOps.packPatchHex(rsCode12), "rsSpec": rsDecoded };
          }
          function shapeColdClipperEl34Int24Ra(u24In, isCleanMode) {
            /* @dqf:L1205 [= MESH] */
            var u = cleanZero(Math.trunc((u24In || 0)));
            if ((u === 0)) {
              return 0;
            }
            if (isCleanMode) {
              return ((u >= 0) ? truncDivV3((u * 2484000), (2376000 + u)) : truncDivV3((u * 2412000), (2304000 - u)));
            }
            if ((u >= 0)) {
              return truncDivV3((u * 2736000), (1548000 + u));
            }
            return truncDivV3((u * 2322000), (1332000 - u));
          }
          function processTap2El34PreampInt24(tap1Pcm, cfg) {
            /* @dqf:L1221 [? DAMPER] */
            var n = tap1Pcm.length;
            var tap2 = new Int32Array(n);
            var gIdx = clampIntV3(cfg.preampGain, 0, 7);
            var isClean = (gIdx <= 1);
            var driveQ10 = PREAMP_DRIVE_Q10_8[gIdx];
            var trimQ10 = PREAMP_TRIM_Q10_8[gIdx];
            var contour = MID_CONTOUR_WEIGHTS_4[clampIntV3(cfg.midContour, 0, 3)];
            var wLow = contour[0];
            var wMid = contour[1];
            var wHi = contour[2];
            var hpAlpha10 = ((gIdx >= 4) ? 18 : ((gIdx >= 2) ? 13 : 8));
            var brightShelf10 = ((gIdx >= 3) ? 340 : 180);
            var cplLp = 0;
            var brtLp = 0;
            var prevGrid24 = 0;
            var prevPrevClipped24 = 0;
            var toneLpLow = 0;
            var toneLpMidHi = 0;
            var postTubeDcAcc = 0;
            var remPre = new Int32Array(9);
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var x24 = tap1Pcm[i];
              cplLp = (cplLp + phiCarryDivInto(((x24 - cplLp) * hpAlpha10), 1024, remPre, 0));
              var hp24 = (x24 - cplLp);
              brtLp = (brtLp + phiCarryDivInto(((hp24 - brtLp) * 240), 1024, remPre, 1));
              var bright24 = (hp24 + phiCarryDivInto(((hp24 - brtLp) * brightShelf10), 1024, remPre, 2));
              var curGrid24 = phiCarryDivInto((bright24 * driveQ10), 1024, remPre, 3);
              var midGrid24 = cleanZero(Math.trunc(((prevGrid24 + curGrid24)) / 2));
              prevGrid24 = curGrid24;
              var cHalf24 = shapeColdClipperEl34Int24Ra(midGrid24, isClean);
              var cFull24 = shapeColdClipperEl34Int24Ra(curGrid24, isClean);
              var dec24 = phiCarryDivInto(((prevPrevClipped24 + (2 * cHalf24)) + cFull24), 4, remPre, 4);
              prevPrevClipped24 = cFull24;
              var rawTube24 = phiCarryDivInto((dec24 * trimQ10), 1024, remPre, 5);
              var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
              postTubeDcAcc = dcTubeR[1];
              var centered24 = dcTubeR[0];
              toneLpLow = (toneLpLow + phiCarryDivInto(((centered24 - toneLpLow) * 28), 1024, remPre, 6));
              toneLpMidHi = (toneLpMidHi + phiCarryDivInto(((centered24 - toneLpMidHi) * 148), 1024, remPre, 7));
              var bLow = toneLpLow;
              var bMid = (toneLpMidHi - toneLpLow);
              var bHi = (centered24 - toneLpMidHi);
              var shaped24 = phiCarryDivInto((((bLow * wLow) + (bMid * wMid)) + (bHi * wHi)), 1024, remPre, 8);
              tap2[i] = clampIntV3(shaped24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap2);
            return tap2;
          }
          function processTap3CabinetInt24(tap2Pcm, cfg) {
            /* @dqf:L1280 [? DAMPER] */
            var cabIdx = clampIntV3(cfg.cabMicAxis, 0, 5);
            var taps128 = RA_RUNTIME_STATE.cabTaps4[cabIdx];
            var normDiv = CAB_NORM_DIVS_4[cabIdx];
            var n = tap2Pcm.length;
            var conv = new Int32Array(n);
            wdspPort.ops.convolveFir128I64(tap2Pcm, taps128, conv, normDiv);
            var tap3 = new Int32Array(n);
            var outDcAcc = 0;
            var consoleHpLp = 0;
            var remCab = new Int32Array(1);
            var hpTrackAlpha10 = ((cabIdx === 3) ? 8 : 13);
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var rawCab = conv[i];
              consoleHpLp = (consoleHpLp + phiCarryDivInto(((rawCab - consoleHpLp) * hpTrackAlpha10), 1024, remCab, 0));
              var deskSig = (rawCab - consoleHpLp);
              var dcOutR = coreOps.stepDcBlockQ18(deskSig, outDcAcc);
              outDcAcc = dcOutR[1];
              tap3[i] = clampIntV3(dcOutR[0], (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap3);
            return tap3;
          }
          function measureTapTelemetryInt24(pcm) {
            /* @dqf:L1307 [= MESH] */
            var n = (pcm ? pcm.length : 0);
            if ((n === 0)) {
              return { "samples": 0, "peak24": 0, "rms24": 0, "crestPermil": 1000, "dcOffset24": 0, "headroomBps": 0, "bandBps4": [5858, 2426, 1005, 711], "fnv32Hex": "00000000", "chiralTag16": "#0000" };
            }
            var peak = 0;
            var sumSigned = 0;
            var sumSqSh8 = 0;
            var lpSub = 0;
            var lpBody = 0;
            var lpBite = 0;
            var eSub = 1;
            var eBody = 1;
            var eBite = 1;
            var eAir = 1;
            var fnv = 2166136261;
            var crc = 65535;
            for (var i = 0; i < n; i++) {
              var v = pcm[i];
              var av = ((v < 0) ? (-v) : v);
              if ((av > peak)) {
                peak = av;
              }
              sumSigned = (sumSigned + v);
              var vs8 = cleanZero(Math.trunc((v) / 256));
              sumSqSh8 = (sumSqSh8 + (vs8 * vs8));
              lpSub = (lpSub + cleanZero(Math.trunc((((v - lpSub) * 29)) / 1024)));
              lpBody = (lpBody + cleanZero(Math.trunc((((v - lpBody) * 124)) / 1024)));
              lpBite = (lpBite + cleanZero(Math.trunc((((v - lpBite) * 512)) / 1024)));
              var sSub = cleanZero(Math.trunc((lpSub) / 512));
              var sBody = cleanZero(Math.trunc(((lpBody - lpSub)) / 512));
              var sBite = cleanZero(Math.trunc(((lpBite - lpBody)) / 512));
              var sAir = cleanZero(Math.trunc(((v - lpBite)) / 512));
              eSub = (eSub + (sSub * sSub));
              eBody = (eBody + (sBody * sBody));
              eBite = (eBite + (sBite * sBite));
              eAir = (eAir + (sAir * sAir));
              if (((i % 7) === 0)) {
                var b0 = (v & 255);
                var b1 = ((((v) >>> 0) >>> (8)) & 255);
                var b2 = ((((v) >>> 0) >>> (16)) & 255);
                fnv = ((Math.imul((fnv ^ b0), 16777619)) >>> 0);
                fnv = ((Math.imul((fnv ^ b1), 16777619)) >>> 0);
                fnv = ((Math.imul((fnv ^ b2), 16777619)) >>> 0);
                var bytes3 = [b0, b1, b2];
                for (var bi = 0; bi < 3; bi++) {
                  crc = (crc ^ (((bytes3[bi]) | 0) << (8)));
                  for (var bit = 0; bit < 8; bit++) {
                    if (((crc & 32768) !== 0)) {
                      crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                    } else {
                      crc = ((((crc) | 0) << (1)) & 65535);
                    }
                  }
                }
              }
            }
            var rmsSh8 = z2Port.ops.isqrt53(truncDivV3(sumSqSh8, n));
            var rms24 = (rmsSh8 * 256);
            var crestPermil = ((rms24 > 0) ? truncDivV3((peak * 1000), rms24) : 1000);
            var dcOffset24 = cleanZero(truncDivV3(sumSigned, n));
            var headroomBps = truncDivV3((peak * 10000), FULL_SCALE_24);
            var eTot = (((eSub + eBody) + eBite) + eAir);
            var bSub = Math.max(1, truncDivV3((eSub * 10000), eTot));
            var bBody = Math.max(1, truncDivV3((eBody * 10000), eTot));
            var bBite = Math.max(1, truncDivV3((eBite * 10000), eTot));
            var bAir = Math.max(1, truncDivV3((eAir * 10000), eTot));
            bBody = (bBody + (10000 - (((bSub + bBody) + bBite) + bAir)));
            var fnvHex = ((fnv) >>> 0).toString(16).toUpperCase().padStart(8, "0");
            var tag16 = ("#" + ((crc ^ 32897) & 65535).toString(16).toUpperCase().padStart(4, "0"));
            return { "samples": n, "peak24": cleanZero(peak), "rms24": cleanZero(rms24), "crestPermil": cleanZero(crestPermil), "dcOffset24": dcOffset24, "headroomBps": cleanZero(headroomBps), "bandBps4": [cleanZero(bSub), cleanZero(bBody), cleanZero(bBite), cleanZero(bAir)], "fnv32Hex": fnvHex, "chiralTag16": tag16 };
          }
          function shapeMultiStageTubeSampleInt24Ra(uGrid24, topo, driveQ10, gsArr, ampVoicing) {
            /* @dqf:L1400 [= MESH] */
            var u = cleanZero(Math.trunc((uGrid24 || 0)));
            if ((u === 0)) {
              return 0;
            }
            if (((ampVoicing === 1) && (topo >= 2))) {
              var ul1 = ((u >= 0) ? truncDivV3((u * 2760000), (1180000 + u)) : truncDivV3((u * 2380000), (960000 - u)));
              var gsUl1 = (gsArr[0] + cleanZero(Math.trunc((((ul1 - gsArr[0]) * 290)) / 1024)));
              gsArr[0] = gsUl1;
              var ul2In = cleanZero(Math.trunc(((gsUl1 * (1320 + cleanZero(Math.trunc((driveQ10) / 14))))) / 1024));
              var ul2 = ((ul2In >= 0) ? truncDivV3((ul2In * 2840000), (1160000 + ul2In)) : truncDivV3((ul2In * 2140000), (880000 - ul2In)));
              var gsUl2 = (gsArr[1] + cleanZero(Math.trunc((((ul2 - gsArr[1]) * 310)) / 1024)));
              gsArr[1] = gsUl2;
              var ul3In = cleanZero(Math.trunc(((gsUl2 * 1310)) / 1024));
              return ((ul3In >= 0) ? truncDivV3((ul3In * 2860000), (1200000 + ul3In)) : truncDivV3((ul3In * 2560000), (1060000 - ul3In)));
            }
            if (((ampVoicing === 2) && (topo >= 2))) {
              var tr1 = ((u >= 0) ? truncDivV3((u * 2820000), (1120000 + u)) : truncDivV3((u * 2540000), (1020000 - u)));
              var gsTr1 = (gsArr[0] + cleanZero(Math.trunc((((tr1 - gsArr[0]) * 305)) / 1024)));
              gsArr[0] = gsTr1;
              var tr2In = cleanZero(Math.trunc(((gsTr1 * (1380 + cleanZero(Math.trunc((driveQ10) / 13))))) / 1024));
              var tr2 = ((tr2In >= 0) ? truncDivV3((tr2In * 2880000), (1080000 + tr2In)) : truncDivV3((tr2In * 2360000), (920000 - tr2In)));
              var gsTr2 = (gsArr[1] + cleanZero(Math.trunc((((tr2 - gsArr[1]) * 320)) / 1024)));
              gsArr[1] = gsTr2;
              var tr3In = cleanZero(Math.trunc(((gsTr2 * 1340)) / 1024));
              return ((tr3In >= 0) ? truncDivV3((tr3In * 2880000), (1160000 + tr3In)) : truncDivV3((tr3In * 2680000), (1080000 - tr3In)));
            }
            if ((topo === 4)) {
              var s1 = truncDivV3((u * 2680000), (940000 + Math.abs(u)));
              var gs1 = (gsArr[0] + cleanZero(Math.trunc((((s1 - gsArr[0]) * 265)) / 1024)));
              gsArr[0] = gs1;
              var gsScaled = cleanZero(Math.trunc((gs1) / 2048));
              var asym2 = (cleanZero(Math.trunc(((gsScaled * Math.abs(gsScaled))) / 4)) * 380);
              var u2 = (cleanZero(Math.trunc(((gs1 * (1440 + cleanZero(Math.trunc((driveQ10) / 18))))) / 1024)) + asym2);
              var s2 = truncDivV3((u2 * 2760000), (900000 + Math.abs(u2)));
              var gs2 = (gsArr[1] + cleanZero(Math.trunc((((s2 - gsArr[1]) * 295)) / 1024)));
              gsArr[1] = gs2;
              var u3 = cleanZero(Math.trunc(((gs2 * 1400)) / 1024));
              return truncDivV3((u3 * 2820000), (940000 + Math.abs(u3)));
            }
            if ((topo === 5)) {
              var s1r = ((u >= 0) ? truncDivV3((u * 2780000), (860000 + u)) : truncDivV3((u * 2460000), (960000 - u)));
              var gsr = (gsArr[0] + cleanZero(Math.trunc((((s1r - gsArr[0]) * 340)) / 1024)));
              gsArr[0] = gsr;
              var u2r = cleanZero(Math.trunc(((gsr * (1480 + cleanZero(Math.trunc((driveQ10) / 18))))) / 1024));
              return ((u2r >= 0) ? truncDivV3((u2r * 2820000), (960000 + u2r)) : truncDivV3((u2r * 2520000), (880000 - u2r)));
            }
            if ((topo === 6)) {
              var sign6 = ((u < 0) ? (-1) : 1);
              var mag6 = Math.abs(u);
              var wedge24 = 2480000;
              var band24 = 1240000;
              var folded6 = ((mag6 <= wedge24) ? mag6 : ((((mag6 - wedge24) % (2 * band24)) <= band24) ? (wedge24 - ((mag6 - wedge24) % (2 * band24))) : ((mag6 - wedge24) % (2 * band24))));
              var gs6 = (gsArr[0] + cleanZero(Math.trunc(((((sign6 * folded6) - gsArr[0]) * 420)) / 1024)));
              gsArr[0] = gs6;
              return clampIntV3(gs6, (-2840000), 2840000);
            }
            if ((topo === 7)) {
              var sign7 = ((u < 0) ? (-1) : 1);
              var mag7 = Math.abs(u);
              if ((mag7 < 16384)) {
                return 0;
              }
              var cap7 = ((mag7 > 2680000) ? (2680000 + truncDivV3(((mag7 - 2680000) * 420000), (1200000 + (mag7 - 2680000)))) : mag7);
              var kOct7 = clampIntV3((31 - Math.clz32(cap7)), 0, 22);
              var base7 = (((1) | 0) << (kOct7));
              var rhoMid7 = cleanZero(Math.trunc(((base7 * 99)) / 70));
              var shell7 = ((cap7 >= rhoMid7) ? rhoMid7 : base7);
              return clampIntV3((sign7 * shell7), (-2840000), 2840000);
            }
            var v1Pos = ((topo === 1) ? 1420000 : 1140000);
            var v1Neg = ((topo === 1) ? 1180000 : 880000);
            var v1 = ((u >= 0) ? truncDivV3((u * 2720000), (v1Pos + u)) : truncDivV3((u * 2280000), (v1Neg - u)));
            var gsAlpha = ((topo === 1) ? 390 : 330);
            var gs = (gsArr[0] + cleanZero(Math.trunc((((v1 - gsArr[0]) * gsAlpha)) / 1024)));
            gsArr[0] = gs;
            if ((topo === 1)) {
              var u2a = cleanZero(Math.trunc(((gs * (1180 + cleanZero(Math.trunc((driveQ10) / 22))))) / 1024));
              return ((u2a >= 0) ? truncDivV3((u2a * 2760000), (1440000 + u2a)) : truncDivV3((u2a * 2420000), (1240000 - u2a)));
            }
            var u2 = cleanZero(Math.trunc(((gs * (1340 + cleanZero(Math.trunc((driveQ10) / 12))))) / 1024));
            var cc = ((u2 >= 0) ? truncDivV3((u2 * 2860000), (1180000 + u2)) : truncDivV3((u2 * 1920000), (780000 - u2)));
            if ((topo === 3)) {
              var zp = truncDivV3((u2 * 2580000), (1080000 + Math.abs(u2)));
              var octRect = ((zp >= 0) ? zp : (-cleanZero(Math.trunc(((zp * 3)) / 8))));
              var octMix = cleanZero(Math.trunc((((octRect * 320) + (cc * 740))) / 1024));
              var gs3 = (gsArr[1] + cleanZero(Math.trunc((((octMix - gsArr[1]) * 360)) / 1024)));
              gsArr[1] = gs3;
              var u3o = cleanZero(Math.trunc(((gs3 * 1260)) / 1024));
              return truncDivV3((u3o * 2820000), (1180000 + Math.abs(u3o)));
            }
            var gs2c = (gsArr[1] + cleanZero(Math.trunc((((cc - gsArr[1]) * 360)) / 1024)));
            gsArr[1] = gs2c;
            var u3c = cleanZero(Math.trunc(((gs2c * 1280)) / 1024));
            return ((u3c >= 0) ? truncDivV3((u3c * 2840000), (1220000 + u3c)) : truncDivV3((u3c * 2520000), (1040000 - u3c)));
          }
          function processMultiStageGuitarAmpInt24Ra(tap1Pcm, ampCfg) {
            /* @dqf:L1523 [? DAMPER] */
            var n = tap1Pcm.length;
            var tap2 = new Int32Array(n);
            var topo = clampIntV3(((ampCfg.topology === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.topology))), 1, 7);
            var ampVoicing = clampIntV3(((ampCfg.ampVoicing === undefined) ? 0 : cleanZero(Math.trunc(ampCfg.ampVoicing))), 0, 2);
            var gIdx = clampIntV3(((ampCfg.driveIdx === undefined) ? 5 : cleanZero(Math.trunc(ampCfg.driveIdx))), 0, 7);
            var midFocus = clampIntV3(((ampCfg.midFocus === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.midFocus))), 0, 3);
            var sustainComp = clampIntV3(((ampCfg.sustainComp === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.sustainComp))), 0, 3);
            var isPalm = Boolean(ampCfg.isPalm);
            var wahOn = Boolean(ampCfg.wahEnable);
            var polyN = clampIntV3(((ampCfg.polyVoices === undefined) ? 1 : cleanZero(Math.trunc(ampCfg.polyVoices))), 1, 6);
            var polyTrim10 = ((polyN >= 3) ? 760 : ((polyN === 2) ? 890 : 1024));
            var voiceDriveMul = ((ampVoicing === 2) ? 1088 : ((ampVoicing === 1) ? 1056 : 1024));
            var driveQ10 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((AMP_STAGE_DRIVE_Q10_8[gIdx] * polyTrim10)) / 1024)) * voiceDriveMul)) / 1024));
            var trimQ10 = AMP_STAGE_TRIM_Q10_8[gIdx];
            var contourIdx = clampIntV3(((ampCfg.midContour === undefined) ? midFocus : cleanZero(Math.trunc(ampCfg.midContour))), 0, 3);
            var contour = MID_CONTOUR_WEIGHTS_4[contourIdx];
            var wLow = ((isPalm ? (contour[0] + 150) : contour[0]) + ((ampVoicing === 2) ? 95 : ((ampVoicing === 1) ? 75 : 35)));
            var wMid = ((ampVoicing === 2) ? Math.max(760, (contour[1] - 45)) : ((ampVoicing === 1) ? (contour[1] + 25) : contour[1]));
            var wHi = (isPalm ? Math.max(720, (contour[2] - 150)) : Math.max(760, (contour[2] - 60)));
            var hpAlpha10 = (isPalm ? 18 : ((ampVoicing === 2) ? 28 : ((ampVoicing === 1) ? 22 : ((topo === 5) ? 30 : ((topo === 4) ? 20 : ((gIdx >= 4) ? 24 : 15))))));
            var midPre10 = ((topo === 4) ? 0 : ((ampVoicing === 2) ? ((midFocus === 0) ? (-90) : 110) : ((ampVoicing === 1) ? 165 : ((midFocus === 0) ? (-110) : ((midFocus === 1) ? 125 : ((midFocus === 2) ? 210 : 310))))));
            var brightShelf10 = ((ampVoicing === 2) ? 155 : ((ampVoicing === 1) ? 140 : ((topo === 5) ? 215 : ((gIdx >= 4) ? 170 : 115))));
            var cplLp = 0;
            var brtLp = 0;
            var envIn24 = 0;
            var prevGrid24 = 0;
            var prevPrevClip24 = 0;
            var gsState = new Int32Array(2);
            var postTubeDcAcc = 0;
            var bPlusQ16 = 65536;
            var toneLpLow = 0;
            var toneLpMidHi = 0;
            var muffLp = 0;
            var muffHpLp = 0;
            var deepLp = 0;
            var fizzLp = 0;
            var fizzLp2 = 0;
            var wahEnv24 = 0;
            var wahBp = 0;
            var wahLp = 0;
            var remPre = new Int32Array(9);
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var x24 = tap1Pcm[i];
              if (wahOn) {
                var axW = Math.abs(x24);
                if ((axW > wahEnv24)) {
                  wahEnv24 = (wahEnv24 + cleanZero(Math.trunc(((axW - wahEnv24)) / 32)));
                } else {
                  wahEnv24 = (wahEnv24 - cleanZero(Math.trunc((wahEnv24) / 2048)));
                }
                var wahSweep10 = clampIntV3(cleanZero(Math.trunc((wahEnv24) / 1700)), 0, 1024);
                var wahLfo10 = cleanZero(Math.trunc(((sin16384Q14Ra(((i * 15) & 16383)) + 16384)) / 32));
                var wahPos10 = clampIntV3(cleanZero(Math.trunc((((wahSweep10 * 660) + (wahLfo10 * 364))) / 1024)), 0, 1024);
                var fWah10 = (44 + cleanZero(Math.trunc(((wahPos10 * 128)) / 1024)));
                var wahHi = ((x24 - wahLp) - cleanZero(Math.trunc(((wahBp * 460)) / 1024)));
                wahBp = clampIntV3((wahBp + cleanZero(Math.trunc(((wahHi * fWah10)) / 1024))), (-FULL_SCALE_24), FULL_SCALE_24);
                wahLp = clampIntV3((wahLp + cleanZero(Math.trunc(((wahBp * fWah10)) / 1024))), (-FULL_SCALE_24), FULL_SCALE_24);
                x24 = clampIntV3(cleanZero(Math.trunc((((x24 * 500) + (wahBp * 640))) / 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
              }
              cplLp = (cplLp + phiCarryDivInto(((x24 - cplLp) * hpAlpha10), 1024, remPre, 0));
              var hp24 = (x24 - cplLp);
              brtLp = (brtLp + phiCarryDivInto(((hp24 - brtLp) * ((topo === 5) ? 196 : 236)), 1024, remPre, 1));
              var midBand = (brtLp - cplLp);
              var pre24 = ((hp24 + cleanZero(Math.trunc(((midBand * midPre10)) / 1024))) + phiCarryDivInto(((hp24 - brtLp) * brightShelf10), 1024, remPre, 2));
              var magPre = Math.abs(pre24);
              if ((magPre > envIn24)) {
                envIn24 = (envIn24 + cleanZero(Math.trunc(((magPre - envIn24)) / 32)));
              } else {
                envIn24 = (envIn24 - cleanZero(Math.trunc((envIn24) / 2048)));
              }
              if (((sustainComp > 0) && (envIn24 > 14000))) {
                var refEnv24 = 1480000;
                var deficit10 = truncDivV3(((refEnv24 - Math.min(refEnv24, envIn24)) * 1024), refEnv24);
                var gate10 = ((envIn24 < 96000) ? cleanZero(Math.trunc(((envIn24 * 1024)) / 96000)) : 1024);
                var compDepth = ((gIdx >= 5) ? 500 : 410);
                var lift10 = (1024 + cleanZero(Math.trunc(((cleanZero(Math.trunc((((sustainComp * compDepth) * deficit10)) / 1024)) * gate10)) / 1024)));
                pre24 = cleanZero(Math.trunc(((pre24 * lift10)) / 1024));
              }
              var curGrid24 = phiCarryDivInto((pre24 * driveQ10), 1024, remPre, 3);
              var midGrid24 = cleanZero(Math.trunc(((prevGrid24 + curGrid24)) / 2));
              prevGrid24 = curGrid24;
              var cHalf24 = shapeMultiStageTubeSampleInt24Ra(midGrid24, topo, driveQ10, gsState, ampVoicing);
              var cFull24 = shapeMultiStageTubeSampleInt24Ra(curGrid24, topo, driveQ10, gsState, ampVoicing);
              var dec24 = phiCarryDivInto(((prevPrevClip24 + (2 * cHalf24)) + cFull24), 4, remPre, 4);
              prevPrevClip24 = cFull24;
              var pwrAbs = Math.abs(dec24);
              var wantBPlus10 = 1024;
              var sagDepth = ((ampVoicing === 2) ? 96 : ((ampVoicing === 1) ? 82 : 76));
              if (((sustainComp > 0) && (pwrAbs > 720000))) {
                wantBPlus10 = Math.max(696, (1024 - cleanZero(Math.trunc((((pwrAbs - 720000) * (sagDepth * sustainComp))) / 2097152))));
              }
              var wantBPlus16 = (((wantBPlus10) | 0) << (6));
              var sagAtkDiv = ((ampVoicing === 2) ? 288 : 384);
              var sagRelDiv = ((ampVoicing === 2) ? 1920 : 1536);
              if ((wantBPlus16 < bPlusQ16)) {
                bPlusQ16 = Math.max(44544, (bPlusQ16 - Math.max(1, truncDivV3((bPlusQ16 - wantBPlus16), sagAtkDiv))));
              } else if ((bPlusQ16 < 65536)) {
                bPlusQ16 = Math.min(65536, (bPlusQ16 + Math.max(1, truncDivV3((wantBPlus16 - bPlusQ16), sagRelDiv))));
              }
              var bPlus10 = (((bPlusQ16) >>> 0) >>> (6));
              var ppDrive10 = (((topo === 4) || (topo === 5)) ? (1120 + (gIdx * 36)) : (1180 + (gIdx * 58)));
              var ppIn24 = cleanZero(Math.trunc(((dec24 * ppDrive10)) / 1024));
              var ppCeil24 = cleanZero(Math.trunc(((2920000 * bPlus10)) / 1024));
              var ppKnee24 = Math.max(520000, cleanZero(Math.trunc(((1420000 * bPlus10)) / 1024)));
              var ppOut24 = truncDivV3((ppIn24 * ppCeil24), (ppKnee24 + Math.abs(ppIn24)));
              var rawTube24 = phiCarryDivInto((ppOut24 * trimQ10), 1024, remPre, 5);
              var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
              postTubeDcAcc = dcTubeR[1];
              var centered24 = dcTubeR[0];
              var shaped24 = 0;
              if ((topo === 4)) {
                var lowW = ((midFocus === 0) ? 780 : ((midFocus === 1) ? 730 : ((midFocus === 2) ? 670 : 610)));
                var hiW = ((midFocus === 0) ? 720 : ((midFocus === 1) ? 750 : ((midFocus === 2) ? 780 : 805)));
                var midRest = (120 + (midFocus * 125));
                muffLp = (muffLp + phiCarryDivInto(((centered24 - muffLp) * 58), 1024, remPre, 6));
                muffHpLp = (muffHpLp + phiCarryDivInto(((centered24 - muffHpLp) * 196), 1024, remPre, 7));
                var muffHp = (centered24 - muffHpLp);
                var muffRaw = phiCarryDivInto((((muffLp * lowW) + (muffHp * hiW)) + (centered24 * midRest)), 1024, remPre, 8);
                shaped24 = cleanZero(Math.trunc(((muffRaw * 1720)) / 1024));
              } else {
                toneLpLow = (toneLpLow + phiCarryDivInto(((centered24 - toneLpLow) * 32), 1024, remPre, 6));
                toneLpMidHi = (toneLpMidHi + phiCarryDivInto(((centered24 - toneLpMidHi) * 156), 1024, remPre, 7));
                var bLow = toneLpLow;
                var bMid = (toneLpMidHi - toneLpLow);
                var bHi = (centered24 - toneLpMidHi);
                shaped24 = phiCarryDivInto((((bLow * wLow) + (bMid * wMid)) + (bHi * wHi)), 1024, remPre, 8);
              }
              deepLp = (deepLp + cleanZero(Math.trunc((((shaped24 - deepLp) * 12)) / 1024)));
              var deepBoost10 = ((ampVoicing === 2) ? 250 : ((ampVoicing === 1) ? 215 : (isPalm ? 150 : 105)));
              shaped24 = (shaped24 + cleanZero(Math.trunc(((deepLp * deepBoost10)) / 1024)));
              var dynFizzCut = clampIntV3((((ampVoicing >= 1) ? 215 : 200) + cleanZero(Math.trunc((envIn24) / 14000))), 200, 310);
              fizzLp = (fizzLp + cleanZero(Math.trunc((((shaped24 - fizzLp) * dynFizzCut)) / 1024)));
              fizzLp2 = (fizzLp2 + cleanZero(Math.trunc((((fizzLp - fizzLp2) * 380)) / 1024)));
              var warmOut24 = fizzLp2;
              tap2[i] = clampIntV3(warmOut24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap2);
            return tap2;
          }
          function renderIdealGuitarMikedInt24(freqsArr, durationMsIn, rigOpts) {
            /* @dqf:L1676 [? DAMPER] */
            var durMs = Math.max(24, cleanZero(Math.trunc((durationMsIn || 240))));
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var o = (rigOpts || {});
            var isPalm = Boolean(o.palmMute);
            var isLegato = Boolean(((!isPalm) && o.legatoSlur));
            var isClean = Boolean(((!isPalm) && o.isClean));
            var isLeadMic = Boolean((((!isPalm) && (!isClean)) && o.isLeadMic));
            var panBias = cleanZero(Math.trunc((o.panBias || 0)));
            var gainBps = clampIntV3(((o.gainBps === undefined) ? 8200 : cleanZero(Math.trunc(o.gainBps))), 400, 9800);
            var velQ10 = clampIntV3(((o.velQ10 === undefined) ? 900 : cleanZero(Math.trunc(o.velQ10))), 380, 1024);
            var fretMute = Boolean(o.fretMute);
            var slideFromT = ((o.slideFromTenths > 0) ? cleanZero(Math.trunc(o.slideFromTenths)) : 0);
            var defRake = (((nV > 1) && (slideFromT === 0)) ? Math.min(Math.max(0, truncDivV3(cleanZero(Math.trunc((nSamples) / 5)), (nV - 1))), (isClean ? 220 : 180)) : 0);
            var rollSmp = ((o.rollSamples !== undefined) ? Math.max(0, cleanZero(Math.trunc(o.rollSamples))) : defRake);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var gwOps = gwPort.ops;
            var coreOps = corePort.ops;
            var gtrSrcMode = ((o.gtrSourceMode === undefined) ? 0 : clampIntV3(cleanZero(Math.trunc(o.gtrSourceMode)), 0, 3));
            var hasCustomRs = Boolean(((gtrSrcMode === 3) || ((((typeof (o.rsCode12)) === "number") && (o.rsCode12 >= 102400)) && (o.rsCode12 < 106496))));
            var customVfSpec = (((((typeof (o.vfCode12)) === "number") && (o.vfCode12 >= 98304)) && (o.vfCode12 < 102400)) ? vfOps.decodeVf12(o.vfCode12) : null);
            var hasCustomVf = Boolean((customVfSpec && (!vfOps.isNeutralVfSpec(customVfSpec))));
            var takeSalt = ((panBias < 0) ? 1 : ((panBias > 0) ? 2 : 0));
            var driveIn = ((o.driveIdx === undefined) ? (isClean ? 1 : 5) : clampIntV3(o.driveIdx, 0, 7));
            var topoIn = (isClean ? 0 : clampIntV3(((o.topology === undefined) ? 2 : cleanZero(Math.trunc(o.topology))), 1, 7));
            var midFocusIn = ((o.midFocus === undefined) ? (isClean ? 1 : (isLeadMic ? 3 : (isPalm ? 0 : ((panBias > 0) ? 2 : 1)))) : clampIntV3(cleanZero(Math.trunc(o.midFocus)), 0, 3));
            var sustainCompIn = ((o.sustainComp === undefined) ? (isClean ? 0 : ((topoIn === 4) ? 3 : 2)) : clampIntV3(cleanZero(Math.trunc(o.sustainComp)), 0, 3));
            var midContour = (isClean ? 1 : (isLeadMic ? 3 : (isPalm ? 0 : midFocusIn)));
            if (hasCustomRs) {
              var rsCodeUse = (((((typeof (o.rsCode12)) === "number") && (o.rsCode12 >= 102400)) && (o.rsCode12 < 106496)) ? cleanZero(Math.trunc(o.rsCode12)) : 103840);
              var rsBase = rsOps.decodeRs12(rsCodeUse);
              var txOps = ((txPort && txPort.ops) ? txPort.ops : null);
              var txSpec = ((((txOps && ((typeof (o.txCode12)) === "number")) && (o.txCode12 >= 110592)) && (o.txCode12 < 114688)) ? txOps.decodeTx12(cleanZero(Math.trunc(o.txCode12))) : null);
              var txOctave = 1;
              var txLoadBps = 0;
              var effSeedKind = rsBase.seedKind;
              if (txSpec) {
                if ((txSpec.clutchMode === 3)) {
                  var octIdx = clampIntV3(((txSpec.baseGearIdx > 0) ? txSpec.baseGearIdx : txSpec.loadProfile), 0, 3);
                  txOctave = [1, 2, 4, 8][octIdx];
                } else {
                  var loadIdx = clampIntV3(((txSpec.loadProfile > 0) ? txSpec.loadProfile : txSpec.baseGearIdx), 0, 3);
                  txLoadBps = [1200, 6000, 19000, 72000][loadIdx];
                  if (((effSeedKind === 0) && ((txSpec.baseGearIdx > 0) || (txSpec.loadProfile > 0)))) {
                    effSeedKind = 1;
                  }
                }
              }
              var effRsSpec = { "seedKind": effSeedKind, "hyperVoicing": (isClean ? 3 : (isPalm ? 2 : (isLeadMic ? 1 : rsBase.hyperVoicing))), "snapBloom": (isLegato ? 1 : (isPalm ? 3 : rsBase.snapBloom)), "l12DriveBand": (isClean ? 0 : Math.max(1, rsBase.l12DriveBand)), "resonatorBody": (isClean ? 0 : ((rsBase.resonatorBody === 0) ? 1 : rsBase.resonatorBody)), "galoisStereo": rsBase.galoisStereo };
              var rsEv = rsOps.renderRosettaSeedEventInt24(freqsArr, nSamples, { "rsSpec": effRsSpec, "palmMute": isPalm, "legatoSlur": isLegato, "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 4)), "slideFromTenths": slideFromT, "synchroOctave": txOctave, "synchroLoadBps": txLoadBps });
              var rsStereoL = null;
              var rsStereoR = null;
              if (((((l12AmpPort && l12AmpPort.ops) && dacPort) && dacPort.ops) && (effSeedKind <= 1))) {
                var ampBus = l12AmpPort.encode({ "frameTag": "L12_AMP_CMD", "railA": rsEv.railA, "railB": rsEv.railB, "sampleRate": SAMPLE_RATE, "l12DriveBand": effRsSpec.l12DriveBand, "driveGainQ10": (isClean ? 1024 : clampIntV3((1220 + (driveIn * 190)), 1024, 3200)), "svtSagQ10": (isClean ? 0 : clampIntV3((sustainCompIn * 240), 0, 960)), "cabMode": (isClean ? 3 : clampIntV3(effRsSpec.resonatorBody, 1, 3)), "midScoopQ10": ((midContour === 0) ? 740 : ((midContour === 3) ? 260 : 480)), "widthQ10": [0, 380, 680, 580][effRsSpec.galoisStereo], "quadOrbit": ((effRsSpec.galoisStereo === 3) ? 1 : 0) });
                var dacRes = dacPort.encode(ampBus);
                rsStereoL = dacRes.pcmL;
                rsStereoR = dacRes.pcmR;
              } else {
                var rsChainM = rsOps.processRosettaChain3TapInt24(rsEv.railA, rsEv.railB, effRsSpec);
                rsStereoL = rsChainM.pcmL;
                rsStereoR = rsChainM.pcmR;
              }
              if (hasCustomVf) {
                rsStereoL = vfOps.processVoiceFoundryEqInt24(rsStereoL, customVfSpec);
                rsStereoR = vfOps.processVoiceFoundryEqInt24(rsStereoR, customVfSpec);
              }
              var tailFadeRs = (fretMute ? Math.max(240, cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000))) : Math.max(160, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000))));
              var crossPanRs10 = (isClean ? 420 : 220);
              var panRsL10 = ((panBias < 0) ? 1024 : ((panBias > 0) ? crossPanRs10 : 960));
              var panRsR10 = ((panBias > 0) ? 1024 : ((panBias < 0) ? crossPanRs10 : 960));
              var postRsEnv20 = 1048576;
              var postRsTau = (isClean ? 240000 : (isPalm ? 9200 : (28000 + (sustainCompIn * 1800))));
              var remRsOut = new Int32Array(2);
              var peakRs = 0;
              for (var rsi = 0; rsi < nSamples; rsi++) {
                var remTr = (nSamples - rsi);
                var linEr = ((remTr < tailFadeRs) ? truncDivV3((remTr * 1024), tailFadeRs) : 1024);
                var endEr = ((fretMute && (linEr < 1024)) ? cleanZero(Math.trunc(((linEr * (linEr + 1024))) / 2048)) : linEr);
                var natEr10 = (isClean ? 1024 : (16 + cleanZero(Math.trunc((((((postRsEnv20) >>> 0) >>> (10)) * 1008)) / 1024))));
                if ((!isClean)) {
                  postRsEnv20 = coreOps.stepEnvQ20(postRsEnv20, postRsTau);
                }
                var totEr10 = cleanZero(Math.trunc(((endEr * natEr10)) / 1024));
                var dRsL = ((panBias > 0) ? rsStereoR[rsi] : rsStereoL[rsi]);
                var dRsR = ((panBias > 0) ? rsStereoL[rsi] : rsStereoR[rsi]);
                var rsTrim10 = (((((l12AmpPort && l12AmpPort.ops) && dacPort) && dacPort.ops) && (effSeedKind <= 1)) ? 880 : 1080);
                var gRsL = phiCarryDivInto((cleanZero(Math.trunc((((cleanZero(Math.trunc(((dRsL * rsTrim10)) / 1024)) * totEr10) * gainBps)) / 10000)) * panRsL10), 1048576, remRsOut, 0);
                var gRsR = phiCarryDivInto((cleanZero(Math.trunc((((cleanZero(Math.trunc(((dRsR * rsTrim10)) / 1024)) * totEr10) * gainBps)) / 10000)) * panRsR10), 1048576, remRsOut, 1);
                var sRsL = clampIntV3(gRsL, (-FULL_SCALE_24), FULL_SCALE_24);
                var sRsR = clampIntV3(gRsR, (-FULL_SCALE_24), FULL_SCALE_24);
                pcmL[rsi] = sRsL;
                pcmR[rsi] = sRsR;
                var magRs = Math.max(((sRsL < 0) ? (-sRsL) : sRsL), ((sRsR < 0) ? (-sRsR) : sRsR));
                if ((magRs > peakRs)) {
                  peakRs = magRs;
                }
              }
              var chkRsFrames = Math.min(nSamples, 8);
              var micRsBlk = new Int32Array((chkRsFrames * 2));
              for (var rbi = 0; rbi < chkRsFrames; rbi++) {
                micRsBlk[(rbi * 2)] = pcmL[rbi];
                micRsBlk[((rbi * 2) + 1)] = pcmR[rbi];
              }
              stepBlockFwd_cabChamber(chamber_cabChamber, micRsBlk, micRsBlk, chkRsFrames);
              stepBlockRev_cabChamber(chamber_cabChamber, micRsBlk, micRsBlk, chkRsFrames);
              for (var rbo = 0; rbo < chkRsFrames; rbo++) {
                pcmL[rbo] = micRsBlk[(rbo * 2)];
                pcmR[rbo] = micRsBlk[((rbo * 2) + 1)];
              }
              pcmL[0] = 0;
              pcmR[0] = 0;
              pcmL[(nSamples - 1)] = 0;
              pcmR[(nSamples - 1)] = 0;
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peakRs) };
            }
            var customFsSpec = (((((typeof (o.fsCode12)) === "number") && (o.fsCode12 >= 94208)) && (o.fsCode12 < 98304)) ? fsOps.decodeFs12(o.fsCode12) : null);
            var customGwSpec = (((((typeof (o.gwCode12)) === "number") && (o.gwCode12 >= 77824)) && (o.gwCode12 < 81920)) ? gwOps.decodeGw12(o.gwCode12) : null);
            var rawDry = null;
            if ((gtrSrcMode === 2)) {
              rawDry = renderPhysicalGuitarEventInt24(freqsArr, nSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": isClean, "fastMonoPlane": false, "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 6)), "slideFromTenths": slideFromT, "gwSpec": customGwSpec });
            } else {
              var rawFs = fsOps.renderFourierGuitarEventInt24(freqsArr, nSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": isClean, "velQ10": velQ10, "rollSamples": rollSmp, "slideFromTenths": slideFromT, "takeSalt": takeSalt, "allowVibrato": Boolean(o.allowVibrato), "ampTauOverride": (isClean ? 112000 : (isPalm ? 7800 : 54000)), "bodyTauOverride": (isClean ? 52000 : (isPalm ? 2200 : 22000)), "vfSpec": (hasCustomVf ? customVfSpec : null), "skipVfEq": true, "fsSpec": (customFsSpec ? { "voiceFamily": clampIntV3(customFsSpec.voiceFamily, 0, 3), "bwSpread": customFsSpec.bwSpread, "stiffnessMode": customFsSpec.stiffnessMode, "attackEdge": (isLegato ? 0 : (isPalm ? Math.max(2, customFsSpec.attackEdge) : customFsSpec.attackEdge)), "harmTilt": customFsSpec.harmTilt, "nttRoomEnable": customFsSpec.nttRoomEnable } : { "voiceFamily": 0, "bwSpread": (((!isClean) && (!isPalm)) ? 1 : 0), "stiffnessMode": ((!isClean) ? 1 : 0), "attackEdge": (isLegato ? 0 : (isPalm ? 3 : (isClean ? 1 : 2))), "harmTilt": (isClean ? 0 : 1), "nttRoomEnable": 0 }) });
              rawDry = rawFs;
              if (((!isClean) && (gtrSrcMode === 0))) {
                var wgSamples = Math.min(nSamples, 11520);
                var rawWg = renderPhysicalGuitarEventInt24(freqsArr, wgSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": false, "fastMonoPlane": true, "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 6)), "slideFromTenths": slideFromT });
                var wgFadeDen = Math.max(1, (wgSamples - 6720));
                for (var hbi = 0; hbi < wgSamples; hbi++) {
                  var wgW = ((hbi <= 6720) ? 4142 : truncDivV3((4142 * (wgSamples - hbi)), wgFadeDen));
                  var fsW = (10000 - wgW);
                  rawDry[hbi] = cleanZero(Math.trunc((((rawFs[hbi] * fsW) + (rawWg[hbi] * wgW))) / 10000));
                }
              }
            }
            var ampVoicingIn = (isClean ? 0 : clampIntV3(((o.ampVoicing === undefined) ? 0 : cleanZero(Math.trunc(o.ampVoicing))), 0, 2));
            var tap2 = (isClean ? processTap2El34PreampInt24(rawDry, { "preampGain": Math.min(1, driveIn), "midContour": midContour }) : processMultiStageGuitarAmpInt24Ra(rawDry, { "topology": topoIn, "ampVoicing": ampVoicingIn, "driveIdx": (isPalm ? clampIntV3(driveIn, 4, 7) : clampIntV3(driveIn, 2, 7)), "midFocus": midFocusIn, "midContour": midContour, "sustainComp": (isPalm ? Math.min(1, sustainCompIn) : sustainCompIn), "isPalm": isPalm, "wahEnable": Boolean(o.wahEnable), "polyVoices": nV }));
            var hasCabOpt = (o.cabBody !== undefined);
            var cabOptIdx = (hasCabOpt ? clampIntV3(cleanZero(Math.trunc(o.cabBody)), 0, 3) : (-1));
            var mappedCab = ((cabOptIdx === 1) ? 1 : ((cabOptIdx === 2) ? 2 : ((cabOptIdx === 0) ? (isClean ? 3 : 2) : 0)));
            var cabPri = (isClean ? 3 : ((ampVoicingIn === 1) ? 4 : ((ampVoicingIn === 2) ? 5 : (hasCabOpt ? (((panBias > 0) && (mappedCab === 0)) ? 2 : (((panBias > 0) && (mappedCab === 1)) ? 0 : mappedCab)) : (isLeadMic ? 2 : ((panBias > 0) ? 2 : 0))))));
            var cabSec = (isClean ? 2 : ((cabPri === 4) ? 0 : ((cabPri === 5) ? 4 : ((cabPri === 0) ? 2 : ((cabPri === 2) ? 0 : 1)))));
            var cabMain = processTap3CabinetInt24(tap2, { "cabMicAxis": cabPri });
            if (hasCustomVf) {
              cabMain = vfOps.processVoiceFoundryEqInt24(cabMain, customVfSpec);
            }
            var needDualMic = (((panBias === 0) || isLeadMic) || isClean);
            var cabAlt = (needDualMic ? processTap3CabinetInt24(tap2, { "cabMicAxis": cabSec }) : cabMain);
            if ((needDualMic && hasCustomVf)) {
              cabAlt = vfOps.processVoiceFoundryEqInt24(cabAlt, customVfSpec);
            }
            var airDelay = (isClean ? 7 : 13);
            var tailFade = (fretMute ? Math.max(240, cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000))) : Math.max(160, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000))));
            var outTrim10 = (isClean ? 2360 : (Boolean(o.wahEnable) ? 1680 : (isLeadMic ? 2280 : (isPalm ? 2480 : 2320))));
            var crossPan10 = (isClean ? 420 : 136);
            var panL10 = ((panBias < 0) ? 1024 : ((panBias > 0) ? crossPan10 : 960));
            var panR10 = ((panBias > 0) ? 1024 : ((panBias < 0) ? crossPan10 : 960));
            var postAmpEnv20 = 1048576;
            var postAmpTau = (isClean ? 240000 : (isPalm ? 8400 : (23500 + (sustainCompIn * 1500))));
            var remOut = new Int32Array(2);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var remT = (nSamples - i);
              var linE = ((remT < tailFade) ? truncDivV3((remT * 1024), tailFade) : 1024);
              var endE = ((fretMute && (linE < 1024)) ? cleanZero(Math.trunc(((linE * (linE + 1024))) / 2048)) : linE);
              var natDecay10 = (isClean ? 1024 : (16 + cleanZero(Math.trunc((((((postAmpEnv20) >>> 0) >>> (10)) * 1008)) / 1024))));
              if ((!isClean)) {
                postAmpEnv20 = coreOps.stepEnvQ20(postAmpEnv20, postAmpTau);
              }
              var totEnv10 = cleanZero(Math.trunc(((endE * natDecay10)) / 1024));
              var altIdx = ((i >= airDelay) ? (i - airDelay) : 0);
              var dryL = ((panBias > 0) ? cabAlt[altIdx] : cabMain[i]);
              var dryR = ((panBias > 0) ? cabMain[i] : cabAlt[altIdx]);
              var scaleNumL = (cleanZero(Math.trunc(((dryL * outTrim10)) / 1024)) * totEnv10);
              var scaleNumR = (cleanZero(Math.trunc(((dryR * outTrim10)) / 1024)) * totEnv10);
              var gL = phiCarryDivInto((cleanZero(Math.trunc(((scaleNumL * gainBps)) / 10000)) * panL10), 1048576, remOut, 0);
              var gR = phiCarryDivInto((cleanZero(Math.trunc(((scaleNumR * gainBps)) / 10000)) * panR10), 1048576, remOut, 1);
              var sL = clampIntV3(gL, (-FULL_SCALE_24), FULL_SCALE_24);
              var sR = clampIntV3(gR, (-FULL_SCALE_24), FULL_SCALE_24);
              pcmL[i] = sL;
              pcmR[i] = sR;
              var mag = Math.max(((sL < 0) ? (-sL) : sL), ((sR < 0) ? (-sR) : sR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            var chkFramesG = Math.min(nSamples, 8);
            var micBlk = new Int32Array((chkFramesG * 2));
            for (var mbi = 0; mbi < chkFramesG; mbi++) {
              micBlk[(mbi * 2)] = pcmL[mbi];
              micBlk[((mbi * 2) + 1)] = pcmR[mbi];
            }
            stepBlockFwd_cabChamber(chamber_cabChamber, micBlk, micBlk, chkFramesG);
            stepBlockRev_cabChamber(chamber_cabChamber, micBlk, micBlk, chkFramesG);
            for (var mbo = 0; mbo < chkFramesG; mbo++) {
              pcmL[mbo] = micBlk[(mbo * 2)];
              pcmR[mbo] = micBlk[((mbo * 2) + 1)];
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            pcmL[(nSamples - 1)] = 0;
            pcmR[(nSamples - 1)] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function encodeDualMicMidSideInt24(pcmL, pcmR) {
            /* @dqf:L2008 [+ TORQUE] */
            var n = (pcmL ? pcmL.length : 0);
            var blk = new Int32Array((n * 2));
            for (var i = 0; i < n; i++) {
              blk[(i * 2)] = pcmL[i];
              blk[((i * 2) + 1)] = pcmR[i];
            }
            stepBlockFwd_cabChamber(chamber_cabChamber, blk, blk, n);
            return blk;
          }
          function decodeDualMicMidSideInt24(msBlk, nFrames) {
            /* @dqf:L2021 [+ TORQUE] */
            var out = new Int32Array((nFrames * 2));
            for (var i = 0; i < (nFrames * 2); i++) {
              out[i] = msBlk[i];
            }
            stepBlockRev_cabChamber(chamber_cabChamber, out, out, nFrames);
            return out;
          }
          function renderIdealBassSvtInt24(freqsArr, durationMsIn, bassOpts) {
            /* @dqf:L2032 [? DAMPER] */
            var durMs = Math.max(28, cleanZero(Math.trunc((durationMsIn || 240))));
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var o = (bassOpts || {});
            var gainBps = clampIntV3(((o.gainBps === undefined) ? 8200 : cleanZero(Math.trunc(o.gainBps))), 400, 9800);
            var velQ10 = clampIntV3(((o.velQ10 === undefined) ? 940 : cleanZero(Math.trunc(o.velQ10))), 380, 1024);
            var articMode = clampIntV3((o.articMode || 0), 0, 3);
            var isMutedBass = (articMode === 3);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var coreOps = corePort.ops;
            var bassVfSpec = (((((typeof (o.vfCode12)) === "number") && (o.vfCode12 >= 98304)) && (o.vfCode12 < 102400)) ? vfOps.decodeVf12(o.vfCode12) : null);
            var hasBassVf = Boolean((bassVfSpec && (!vfOps.isNeutralVfSpec(bassVfSpec))));
            var rawBass = fsOps.renderFourierGuitarEventInt24(freqsArr, nSamples, { "palmMute": isMutedBass, "legatoSlur": (articMode === 1), "isClean": false, "velQ10": velQ10, "ampTauOverride": (isMutedBass ? 14000 : 68000), "bodyTauOverride": (isMutedBass ? 4200 : 24000), "vfSpec": (hasBassVf ? bassVfSpec : null), "skipVfEq": false, "fsSpec": { "voiceFamily": 4, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": ((articMode === 1) ? 0 : ((articMode === 2) ? 3 : 2)), "harmTilt": ((articMode === 1) ? 2 : 1), "nttRoomEnable": 0 } });
            var subLp = 0;
            var cabLp = 0;
            var prevHi = 0;
            var prevClip = 0;
            var dcAcc = 0;
            var remB = new Int32Array(5);
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 14)) / 1000)));
            var gritDrive10 = ((articMode === 2) ? 2100 : ((articMode === 1) ? 1150 : 1620));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var x = rawBass[i];
              subLp = (subLp + phiCarryDivInto(((x - subLp) * 25), 1024, remB, 0));
              var hiRaw = (x - subLp);
              var gritIn = phiCarryDivInto((hiRaw * gritDrive10), 1024, remB, 1);
              var midIn = cleanZero(Math.trunc(((prevHi + gritIn)) / 2));
              prevHi = gritIn;
              var cHalf = shapeColdClipperEl34Int24Ra(midIn, false);
              var cFull = shapeColdClipperEl34Int24Ra(gritIn, false);
              var hiTube = phiCarryDivInto(((prevClip + (2 * cHalf)) + cFull), 4, remB, 2);
              prevClip = cFull;
              cabLp = (cabLp + phiCarryDivInto(((hiTube - cabLp) * 310), 1024, remB, 3));
              var combined = cleanZero(Math.trunc((((subLp * 1360) + (cabLp * 920))) / 1024));
              var dcR = coreOps.stepDcBlockQ18(combined, dcAcc);
              dcAcc = dcR[1];
              var remT = (nSamples - i);
              var envEnd = ((remT < tailFade) ? truncDivV3((remT * 1024), tailFade) : 1024);
              var outVal = phiCarryDivInto((cleanZero(Math.trunc(((dcR[0] * gainBps)) / 10000)) * envEnd), 1024, remB, 4);
              var s = clampIntV3(outVal, (-FULL_SCALE_24), FULL_SCALE_24);
              pcmL[i] = s;
              pcmR[i] = s;
              var av = ((s < 0) ? (-s) : s);
              if ((av > peak)) {
                peak = av;
              }
            }
            var chkFramesG = Math.min(nSamples, 8);
            var micBlk = new Int32Array((chkFramesG * 2));
            for (var mbi = 0; mbi < chkFramesG; mbi++) {
              micBlk[(mbi * 2)] = pcmL[mbi];
              micBlk[((mbi * 2) + 1)] = pcmR[mbi];
            }
            stepBlockFwd_cabChamber(chamber_cabChamber, micBlk, micBlk, chkFramesG);
            stepBlockRev_cabChamber(chamber_cabChamber, micBlk, micBlk, chkFramesG);
            for (var mbo = 0; mbo < chkFramesG; mbo++) {
              pcmL[mbo] = micBlk[(mbo * 2)];
              pcmR[mbo] = micBlk[((mbo * 2) + 1)];
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            pcmL[(nSamples - 1)] = 0;
            pcmR[(nSamples - 1)] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function renderRung1PhraseInt24(specOrCode, optMaxSamples, optSynthOpts) {
            /* @dqf:L2127 [? DAMPER] */
            var cfg = normalizeRaCfgInternal(specOrCode);
            var code = cfg.code;
            var t1 = synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts);
            var tap1Out = null;
            var tap2 = null;
            var tap3 = null;
            var stereoL = null;
            var stereoR = null;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            if ((t1.engineMode === 3)) {
              var rsChain = rsOps.processRosettaChain3TapInt24(t1.pcm, t1.railB, t1.rsSpec);
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.tap1Pcm, t1.vfSpec) : rsChain.tap1Pcm);
              tap2 = rsChain.tap2Pcm;
              tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.tap3Pcm, t1.vfSpec) : rsChain.tap3Pcm);
              stereoL = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.pcmL, t1.vfSpec) : rsChain.pcmL);
              stereoR = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.pcmR, t1.vfSpec) : rsChain.pcmR);
              applyZeroCrossingLoopWrapInt24(tap1Out);
              applyZeroCrossingLoopWrapInt24(tap2);
              applyZeroCrossingLoopWrapInt24(tap3);
              applyZeroCrossingLoopWrapInt24(stereoL);
              applyZeroCrossingLoopWrapInt24(stereoR);
            } else if (((t1.engineMode === 1) && ((fsPort.ops.decodeFs12(t1.fsCode12).voiceFamily === 5) || (fsPort.ops.decodeFs12(t1.fsCode12).voiceFamily === 6)))) {
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm);
              tap2 = tap1Out;
              tap3 = tap1Out;
              stereoL = tap1Out;
              stereoR = tap1Out;
            } else {
              tap2 = processTap2El34PreampInt24(t1.pcm, cfg);
              var tap3Raw = processTap3CabinetInt24(tap2, cfg);
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm);
              tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(tap3Raw, t1.vfSpec) : tap3Raw);
              stereoL = tap3;
              stereoR = tap3;
            }
            var activePcm = ((cfg.tapPoint === 1) ? tap2 : tap3);
            return { "code": code, "patchHex": packRA1HexStrict(code), "engineMode": t1.engineMode, "fsCode12": t1.fsCode12, "fsPatchHex": t1.fsPatchHex, "vfCode12": t1.vfCode12, "vfPatchHex": t1.vfPatchHex, "vfSpec": t1.vfSpec, "rsCode12": t1.rsCode12, "rsPatchHex": t1.rsPatchHex, "rsSpec": t1.rsSpec, "hintFreqTenths": t1.hintFreqTenths, "spec": cfg, "phraseLabel": t1.phraseLabel, "tuningLabel": TUNING_LABELS_4[cfg.tuningMode], "gwCode12": t1.gwCode12, "activePcm": activePcm, "tap1StringPcm": tap1Out, "tap2TubePcm": tap2, "tap3CabPcm": tap3, "stereoPcmL": stereoL, "stereoPcmR": stereoR, "tap1Telem": measureTapTelemetryInt24(tap1Out), "tap2Telem": measureTapTelemetryInt24(tap2), "tap3Telem": measureTapTelemetryInt24(tap3) };
          }
          function getAcousticCorridorForFamily(voiceFamilyIn, isCleanGuitar) {
            /* @dqf:L2196 [= MESH] */
            var fam = clampIntV3(voiceFamilyIn, 0, 7);
            if ((fam === 3)) {
              return { "label": "Sitka Steel Acoustic (#24B6)", "targetBps4": [5770, 3077, 1072, 81], "minH2Permil": 400, "maxFizzBps": 520, "minBodyBps": 2100, "maxSubBps": 6800 };
            }
            if ((fam === 4)) {
              return { "label": "Picked SVT Electric Bass (#24B6)", "targetBps4": [7321, 1977, 626, 76], "minH2Permil": 380, "maxFizzBps": 420, "minBodyBps": 1350, "maxSubBps": 8400 };
            }
            if ((fam === 5)) {
              return { "label": "Bessel Drum Shells (#24B6)", "targetBps4": [6992, 2131, 777, 100], "minH2Permil": 110, "maxFizzBps": 620, "minBodyBps": 1400, "maxSubBps": 8400 };
            }
            if ((fam === 6)) {
              return { "label": "B20 Bronze Cymbals & Hats (#24B6)", "targetBps4": [977, 1305, 4232, 3486], "minH2Permil": 80, "maxFizzBps": 4800, "minBodyBps": 700, "maxSubBps": 2600 };
            }
            if ((fam === 7)) {
              return { "label": "Studio Glottal Choir & Organ", "targetBps4": [3550, 3850, 2280, 320], "minH2Permil": 420, "maxFizzBps": 580, "minBodyBps": 2500, "maxSubBps": 5600 };
            }
            if ((fam === 2)) {
              return { "label": "Palm-Mute Rock Chug (#24B6)", "targetBps4": [4355, 2828, 2460, 357], "minH2Permil": 350, "maxFizzBps": 680, "minBodyBps": 2000, "maxSubBps": 5800 };
            }
            if ((isCleanGuitar || (fam === 1))) {
              return { "label": "Clean Electric Guitar DI (#24B6)", "targetBps4": [3850, 3932, 2046, 172], "minH2Permil": 380, "maxFizzBps": 620, "minBodyBps": 2400, "maxSubBps": 5400 };
            }
            return { "label": "1990 Driven 4x12 Guitar (12-Spec)", "targetBps4": copyIntArray(REF_TARGET_ISOLATED_GUITAR_BPS4), "minH2Permil": 360, "maxFizzBps": 760, "minBodyBps": 2300, "maxSubBps": 4400 };
          }
          function snapToAcousticCorridor(bundleIn) {
            /* @dqf:L2224 [? DAMPER] */
            var bIn = (bundleIn || {});
            var probeSamples = ((bIn.probeSamples > 0) ? clampIntV3(bIn.probeSamples, 9600, 48000) : 16000);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var raCfg = normalizeRaCfgInternal(bIn.raSpec);
            var fsCfg = fsOps.decodeFs12(fsOps.encodeFs12(normalizeFsCfgInternalRa(bIn.fsSpec)));
            var vfCfg = vfOps.decodeVf12(vfOps.encodeVf12(normalizeVfCfgInternalRa(bIn.vfSpec)));
            var rsCfg = rsOps.decodeRs12(rsOps.encodeRs12(normalizeRsCfgInternalRa(bIn.rsSpec)));
            var eng = clampIntV3(((bIn.engineMode === undefined) ? 1 : cleanZero(Math.trunc(bIn.engineMode))), 0, 3);
            var fam = ((eng === 0) ? 0 : ((eng === 3) ? ((rsCfg.seedKind === 2) ? 5 : ((rsCfg.seedKind === 3) ? 6 : 0)) : fsCfg.voiceFamily));
            var useTap = ((fam >= 4) ? 1 : ((bIn.selectedTap === 1) ? 1 : 3));
            var isCleanGtr = Boolean(((fam <= 3) && ((useTap === 1) || (raCfg.preampGain <= 2))));
            var corr = getAcousticCorridorForFamily(fam, isCleanGtr);
            var probeBefore = renderRung1PhraseInt24(raCfg, probeSamples, { "engineMode": eng, "fsSpec": fsCfg, "vfSpec": vfCfg, "rsSpec": rsCfg });
            var pBuf0 = ((useTap === 1) ? probeBefore.tap1StringPcm : probeBefore.tap3CabPcm);
            var pTel0 = ((useTap === 1) ? probeBefore.tap1Telem : probeBefore.tap3Telem);
            var cyc0 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf0, probeBefore.hintFreqTenths);
            var fixes = [];
            if ((((fam !== 5) && (fam !== 6)) && ((cyc0.h2ToH1Permil < corr.minH2Permil) || (vfCfg.evenOddMode === 0)))) {
              vfCfg.evenOddMode = 2;
              if ((((fam <= 3) && (fsCfg.harmTilt === 0)) && (!isCleanGtr))) {
                fsCfg.harmTilt = 1;
              }
              fixes.push("Lifted H2 even-harmonic warmth");
            }
            if ((pTel0.bandBps4[3] > corr.maxFizzBps)) {
              vfCfg.eqTilt = ((pTel0.bandBps4[0] < corr.targetBps4[0]) ? 2 : 3);
              if ((((fsCfg.attackEdge === 3) && (fam !== 2)) && (fam !== 6))) {
                fsCfg.attackEdge = 2;
              }
              if ((((fam <= 3) && (useTap === 3)) && (raCfg.preampGain >= 7))) {
                raCfg.preampGain = 5;
              }
              fixes.push("Rolled >4800 Hz fizz into silk ceiling");
            }
            if (((pTel0.bandBps4[1] < corr.minBodyBps) || ((vfCfg.scoopDepth === 3) && (raCfg.midContour === 0)))) {
              if ((vfCfg.scoopDepth === 3)) {
                vfCfg.scoopDepth = 2;
              }
              if ((((fam <= 2) && (useTap === 3)) && (raCfg.midContour === 0))) {
                raCfg.midContour = 2;
              }
              if (((vfCfg.combFocus === 0) && (fam === 0))) {
                vfCfg.combFocus = 1;
              }
              fixes.push("Restored woody midrange body");
            } else if ((((pTel0.bandBps4[1] > (corr.targetBps4[1] + 1250)) && (vfCfg.scoopDepth <= 1)) && (fam <= 4))) {
              vfCfg.scoopCenter = ((fam === 4) ? 0 : 1);
              vfCfg.scoopDepth = 2;
              fixes.push("Carved 380/520 Hz boxiness scoop");
            }
            if ((pTel0.bandBps4[0] > corr.maxSubBps)) {
              vfCfg.eqTilt = 0;
              if ((fsCfg.harmTilt === 3)) {
                fsCfg.harmTilt = 1;
              }
              fixes.push("Tightened excess sub-bass boom");
            }
            if (((fam === 6) && (vfCfg.harmonicDecay === 0))) {
              vfCfg.harmonicDecay = 2;
              fixes.push("Opened B20 bronze shimmer sustain");
            } else if (((fam === 2) && (vfCfg.harmonicDecay >= 2))) {
              vfCfg.harmonicDecay = 0;
              fixes.push("Tightened palm-chug decay gate");
            }
            if ((fixes.length === 0)) {
              if (((vfOps.isNeutralVfSpec(vfCfg) && (fam === 0)) && (useTap === 3))) {
                vfCfg.evenOddMode = 2;
                vfCfg.scoopCenter = 1;
                vfCfg.scoopDepth = 2;
                fixes.push("Dialed 520 Hz studio rock pocket + H2 warmth");
              } else {
                fixes.push((("Verified inside " + corr.label) + " corridor"));
              }
            }
            var raCodeOut = normalizeRaCfgInternal(raCfg).code;
            var fsCodeOut = fsOps.encodeFs12(normalizeFsCfgInternalRa(fsCfg));
            var vfCodeOut = vfOps.encodeVf12(normalizeVfCfgInternalRa(vfCfg));
            var rsCodeOut = rsOps.encodeRs12(normalizeRsCfgInternalRa(rsCfg));
            var probeAfter = renderRung1PhraseInt24(raCodeOut, probeSamples, { "engineMode": eng, "fsSpec": fsOps.decodeFs12(fsCodeOut), "vfSpec": vfOps.decodeVf12(vfCodeOut), "rsSpec": rsOps.decodeRs12(rsCodeOut) });
            var pBuf1 = ((useTap === 1) ? probeAfter.tap1StringPcm : probeAfter.tap3CabPcm);
            var pTel1 = ((useTap === 1) ? probeAfter.tap1Telem : probeAfter.tap3Telem);
            var cyc1 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf1, probeAfter.hintFreqTenths);
            return { "corridorLabel": corr.label, "targetBps4": corr.targetBps4, "selectedTap": useTap, "engineMode": eng, "raCode12": raCodeOut, "patchHex": packRA1HexStrict(raCodeOut), "raSpec": decodeRA1Strict(raCodeOut), "fsCode12": fsCodeOut, "fsPatchHex": fsOps.packPatchHex(fsCodeOut), "fsSpec": fsOps.decodeFs12(fsCodeOut), "vfCode12": vfCodeOut, "vfPatchHex": vfOps.packPatchHex(vfCodeOut), "vfSpec": vfOps.decodeVf12(vfCodeOut), "rsCode12": rsCodeOut, "rsPatchHex": rsOps.packPatchHex(rsCodeOut), "rsSpec": rsOps.decodeRs12(rsCodeOut), "beforeBands": pTel0.bandBps4, "afterBands": pTel1.bandBps4, "beforeH2Permil": cyc0.h2ToH1Permil, "afterH2Permil": cyc1.h2ToH1Permil, "fixes": fixes };
          }
          function evolveVoiceFoundryTakes4(bundleIn, optSeedU32) {
            /* @dqf:L2342 [= MESH] */
            var bIn = (bundleIn || {});
            var fsOps = fsPort.ops;
            var rsOps = rsPort.ops;
            var prngOps = prngPort.ops;
            var baseRa = normalizeRaCfgInternal(bIn.raSpec);
            var baseFs = fsOps.decodeFs12(fsOps.encodeFs12(normalizeFsCfgInternalRa(bIn.fsSpec)));
            var baseRs = rsOps.decodeRs12(rsOps.encodeRs12(normalizeRsCfgInternalRa(bIn.rsSpec)));
            var eng = clampIntV3(((bIn.engineMode === undefined) ? 1 : cleanZero(Math.trunc(bIn.engineMode))), 0, 3);
            if ((eng === 0)) {
              eng = 1;
            }
            var fam = ((eng === 3) ? ((baseRs.seedKind === 2) ? 5 : ((baseRs.seedKind === 3) ? 6 : 0)) : baseFs.voiceFamily);
            var useTap = ((fam >= 4) ? 1 : ((bIn.selectedTap === 1) ? 1 : 3));
            var isCleanGtr = Boolean(((fam <= 3) && ((useTap === 1) || (baseRa.preampGain <= 2))));
            var corr = getAcousticCorridorForFamily(fam, isCleanGtr);
            var seed = ((((typeof (optSeedU32)) === "number") && (optSeedU32 !== 0)) ? ((cleanZero(Math.trunc(optSeedU32))) >>> 0) : 2654435769);
            var archetypes4 = [{ "tag": "A", "role": "Balanced Studio Reference", "eo": 2, "cf": 1, "hd": 1, "sc": 1, "sd": 1, "tilt": 1, "wrm": 1 }, { "tag": "B", "role": "Tight 520/780 Hz Punch Scoop", "eo": 2, "cf": 3, "hd": ((fam === 2) ? 0 : 1), "sc": ((fam === 4) ? 0 : 1), "sd": 2, "tilt": 0, "wrm": 1 }, { "tag": "C", "role": "Warm H2 Wood & Ribbon Silk", "eo": 3, "cf": 1, "hd": 2, "sc": 0, "sd": 1, "tilt": 2, "wrm": 2 }, { "tag": "D", "role": "Vocal-Mid Bark & Presence Cut", "eo": 2, "cf": 2, "hd": 2, "sc": 3, "sd": 0, "tilt": 3, "wrm": 1 }];
            var takes = [];
            var bestIdx = 0;
            var bestScore = (-1);
            for (var t = 0; t < 4; t++) {
              seed = prngPort.stepFwd(seed);
              var hMix = prngOps.mixU32(seed);
              var arc = archetypes4[t];
              var candFs = { "voiceFamily": fam, "bwSpread": (((fam === 3) || (fam === 6)) ? clampIntV3((1 + (hMix & 1)), 0, 3) : (((t === 2) && ((hMix & 1) === 1)) ? 1 : 0)), "stiffnessMode": (((fam === 5) || (fam === 6)) ? 3 : ((t === 2) ? (hMix & 1) : 0)), "attackEdge": ((fam === 2) ? (2 + (hMix & 1)) : clampIntV3(((arc.cf === 3) ? (2 + (hMix & 1)) : (1 + ((((hMix) >>> 0) >>> (2)) & 1))), 0, 3)), "harmTilt": clampIntV3((arc.wrm + (((((((hMix) >>> 0) >>> (4)) & 1) === 1) && (t === 2)) ? 1 : 0)), 0, 3), "nttRoomEnable": (((t === 2) && (((fam === 3) || (fam === 5)) || (fam === 7))) ? 1 : baseFs.nttRoomEnable) };
              var candVf = { "evenOddMode": clampIntV3(arc.eo, 1, 3), "combFocus": clampIntV3(((((arc.cf + ((((hMix) >>> 0) >>> (6)) & 1)) % 4) === 0) ? 1 : arc.cf), 0, 3), "harmonicDecay": clampIntV3(arc.hd, 0, 3), "scoopCenter": ((t === 1) ? ((((((hMix) >>> 0) >>> (8)) & 1) !== 0) ? 2 : 1) : arc.sc), "scoopDepth": arc.sd, "eqTilt": arc.tilt };
              var candRa = { "tuningMode": baseRa.tuningMode, "preampGain": (isCleanGtr ? baseRa.preampGain : clampIntV3((baseRa.preampGain + ((t === 1) ? 0 : ((t === 3) ? 1 : (-1)))), 3, 6)), "midContour": ((t === 1) ? 0 : ((t === 3) ? 3 : 2)), "cabMicAxis": (isCleanGtr ? 3 : ((t === 1) ? 1 : ((t === 2) ? 2 : 0))), "phraseIdx": baseRa.phraseIdx, "tapPoint": baseRa.tapPoint };
              var snapped = snapToAcousticCorridor({ "raSpec": candRa, "fsSpec": candFs, "vfSpec": candVf, "rsSpec": baseRs, "engineMode": eng, "selectedTap": useTap });
              var ab = snapped.afterBands;
              var tb = corr.targetBps4;
              var l1Dist = (((Math.abs((ab[0] - tb[0])) + Math.abs((ab[1] - tb[1]))) + Math.abs((ab[2] - tb[2]))) + Math.abs((ab[3] - tb[3])));
              var fitPermil = clampIntV3((1000 - cleanZero(Math.trunc((l1Dist) / 12))), 120, 999);
              if ((fitPermil > bestScore)) {
                bestScore = fitPermil;
                bestIdx = t;
              }
              takes.push({ "takeIdx": t, "tag": arc.tag, "label": (((("Take " + arc.tag) + " (") + arc.role) + ")"), "fitPermil": fitPermil, "isWinner": 0, "engineMode": eng, "selectedTap": useTap, "raCode12": snapped.raCode12, "patchHex": snapped.patchHex, "raSpec": snapped.raSpec, "fsCode12": snapped.fsCode12, "fsPatchHex": snapped.fsPatchHex, "fsSpec": snapped.fsSpec, "vfCode12": snapped.vfCode12, "vfPatchHex": snapped.vfPatchHex, "vfSpec": snapped.vfSpec, "bandBps4": snapped.afterBands, "h2Permil": snapped.afterH2Permil });
            }
            if (takes[bestIdx]) {
              takes[bestIdx].isWinner = 1;
            }
            return { "nextSeedU32": ((seed) >>> 0), "winnerIdx": bestIdx, "corridorLabel": corr.label, "takes": takes };
          }
          function buildBaselineSnapshot(id, title, specIn) {
            /* @dqf:L2445 [= MESH] */
            var res = renderRung1PhraseInt24(specIn);
            var t3 = res.tap3Telem;
            return { "id": String((id || "baseline_rung1")), "rung": 1, "epochId": "STUDIO_V4_REF_2026_12", "title": String((title || res.phraseLabel)), "ra1Code12": res.code, "patchHex": res.patchHex, "tuningLabel": res.tuningLabel, "phraseLabel": res.phraseLabel, "peak24": t3.peak24, "rms24": t3.rms24, "crestPermil": t3.crestPermil, "headroomBps": t3.headroomBps, "bandBps4": copyIntArray(t3.bandBps4), "fnv32Hex": t3.fnv32Hex, "chiralTag16": t3.chiralTag16 };
          }
          function getFactoryBaselines(frameIn) {
            /* @dqf:L2469 [= MESH] */
            if (RA_RUNTIME_STATE.cachedFactoryBaselines) {
              return RA_RUNTIME_STATE.cachedFactoryBaselines;
            }
            var list = [];
            for (var i = 0; i < 3; i++) {
              var p = RA1_PRESETS[i];
              list.push(buildBaselineSnapshot(p.id, p.title, p.spec));
            }
            RA_RUNTIME_STATE.cachedFactoryBaselines = list;
            return list;
          }
          function diffAgainstBaseline(currentTelem, baselineEntry) {
            /* @dqf:L2484 [= MESH] */
            var cur = (currentTelem || { "peak24": 0, "rms24": 0, "headroomBps": 0, "bandBps4": [5858, 2426, 1005, 711], "fnv32Hex": "" });
            var base = (baselineEntry || cur);
            var bb = (base.bandBps4 || [5858, 2426, 1005, 711]);
            var cb = (cur.bandBps4 || [5858, 2426, 1005, 711]);
            return { "exactPcmMatch": ((cur.fnv32Hex === base.fnv32Hex) ? 1 : 0), "deltaPeak24": cleanZero((cur.peak24 - base.peak24)), "deltaRms24": cleanZero((cur.rms24 - base.rms24)), "deltaHeadroomBps": cleanZero((cur.headroomBps - base.headroomBps)), "deltaBandBps4": [cleanZero((cb[0] - bb[0])), cleanZero((cb[1] - bb[1])), cleanZero((cb[2] - bb[2])), cleanZero((cb[3] - bb[3]))] };
          }
          MODAL1024_WOUND_V = buildSpliceModalTable1024Ra(32, false, 1024);
          MODAL1024_MID_V = buildSpliceModalTable1024Ra(22, false, 1120);
          MODAL1024_PLAIN_V = buildSpliceModalTable1024Ra(14, false, 1280);
          MODAL1024_ORTHO_H = buildSpliceModalTable1024Ra(20, true, 1024);
          var outerWood = new Int16Array(128);
          for (var i = 0; i < 128; i++) {
            var xm1 = ((i > 0) ? CAB128_MCONE_BLEND_Q14[(i - 1)] : 0);
            var x0 = CAB128_MCONE_BLEND_Q14[i];
            var xp1 = (((i + 1) < 128) ? CAB128_MCONE_BLEND_Q14[(i + 1)] : 0);
            outerWood[i] = cleanZero(Math.trunc((((xm1 + (2 * x0)) + xp1)) / 4));
          }
          var tapsList = [CAB128_MCONE_BLEND_Q14, CAB128_CAP_DYNAMIC_Q14, outerWood, CAB128_OPEN_ALNICO_Q14, CAB128_OVERSIZED_400W_Q14, CAB128_OVERSIZED_HEAVY_Q14];
          RA_RUNTIME_STATE.cabTaps4 = tapsList;
          var z2Ops = z2Port.ops;
          var refE = 0;
          for (var k = 0; k < 128; k++) {
            refE = (refE + (CAB128_MCONE_BLEND_Q14[k] * CAB128_MCONE_BLEND_Q14[k]));
          }
          var refRms = Math.max(1, z2Ops.isqrt53(refE));
          var divs = new Int32Array(6);
          for (var c = 0; c < 6; c++) {
            var taps = tapsList[c];
            var e = 0;
            for (var ti = 0; ti < 128; ti++) {
              e = (e + (taps[ti] * taps[ti]));
            }
            var curRms = Math.max(1, z2Ops.isqrt53(e));
            var scaleNorm = ((c >= 4) ? 11200 : 9600);
            divs[c] = Math.max(2048, truncDivV3((scaleNorm * curRms), refRms));
          }
          CAB_NORM_DIVS_4 = divs;
          function verifyCompiledBrick() {
            var dChamber_cabChamber = chamber_cabChamber.stepBusFwd([54794158, 54794158]);
            var bChamber_cabChamber = chamber_cabChamber.stepBusRev(dChamber_cabChamber);
            if (!DQF.deepEq(bChamber_cabChamber, [54794158, 54794158])) return false;
            var threwFuse_cabChamber = false;
            try { chamber_cabChamber.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_cabChamber = ef instanceof RangeError; }
            if (!threwFuse_cabChamber || chamber_cabChamber.inspectBus().tripped !== 1) return false;
            if (!rawRA1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeRA1Strict(94208); },
              function () { decodeRA1Strict((90112 * 2 + 1) / 2); },
              function () { decodeRA1Strict(-1 * 0); },
              function () { unpackAndHealRA1Strict("ZZ900000000"); },
              function () { encodeRA1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var a0 = 1048576;
            var stQ = [(2 * a0), 0, 0, 0];
            var targetNormA = ((4 * a0) * a0);
            for (var qStep = 0; qStep < 4096; qStep++) {
              stepP0QuadratureInto(stQ);
              var nA = ((((stQ[0] * stQ[0]) + ((2 * stQ[1]) * stQ[1])) + (stQ[2] * stQ[2])) + ((2 * stQ[3]) * stQ[3]));
              var nB = (2 * ((stQ[0] * stQ[1]) + (stQ[2] * stQ[3])));
              if (!(((nA === targetNormA) && (nB === 0)))) return false;
            }
            var remTest = new Int32Array(1);
            var seedPhi = 2166136261;
            var prngOps = prngPort.ops;
            for (var pStep = 0; pStep < 1024; pStep++) {
              seedPhi = prngPort.stepFwd(seedPhi);
              var rawWide = (((prngOps.mixU32(seedPhi) - 2147483648) * 16384) + (pStep - 512));
              var prevR = remTest[0];
              var qOut = phiCarryDivInto(rawWide, 1024, remTest, 0);
              if (!((((qOut * 1024) + remTest[0]) === (rawWide + prevR)))) return false;
              if (!(((remTest[0] >= 0) && (remTest[0] < 1024)))) return false;
            }
            var bWall = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 48000);
            var bChug = renderRung1PhraseInt24(RA1_PRESETS[1].spec, 48000);
            if (!(((bWall.tap3Telem.peak24 >= 600000) && (bWall.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((bChug.tap3Telem.peak24 >= 600000) && (bChug.tap3Telem.peak24 <= 6500000)))) return false;
            var s3 = bWall.tap3Telem.bandBps4;
            if (!(((((s3[0] + s3[1]) + s3[2]) + s3[3]) === 10000))) return false;
            if (!((((s3[2] >= 2400) && (s3[3] >= 180)) && (s3[3] <= 1350)))) return false;
            var c0 = renderRung1PhraseInt24({ "tuningMode": 0, "preampGain": 5, "midContour": 0, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0 }, 48000);
            var ratioPermil = truncDivV3((c0.tap2Telem.rms24 * 1000), Math.max(1, bWall.tap2Telem.rms24));
            if (!(((ratioPermil >= 650) && (ratioPermil <= 1350)))) return false;
            if (!(((bWall.tap1StringPcm[0] === 0) && (bWall.tap1StringPcm[(bWall.tap1StringPcm.length - 1)] === 0)))) return false;
            if (!(((bWall.tap2TubePcm[0] === 0) && (bWall.tap2TubePcm[(bWall.tap2TubePcm.length - 1)] === 0)))) return false;
            if (!(((bWall.tap3CabPcm[0] === 0) && (bWall.tap3CabPcm[(bWall.tap3CabPcm.length - 1)] === 0)))) return false;
            var snap = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 48000).tap3Telem;
            var diff0 = diffAgainstBaseline(bWall.tap3Telem, snap);
            if (!((((diff0.exactPcmMatch === 1) && (diff0.deltaPeak24 === 0)) && (diff0.deltaRms24 === 0)))) return false;
            var wgEb = renderPhysicalGuitarEventInt24([778], 9600, { "isClean": true });
            var fsEb = fsPort.ops.renderFourierGuitarEventInt24([778], 9600, { "isClean": true });
            var checks = [wgEb, fsEb];
            var z2Ops = z2Port.ops;
            for (var ci = 0; ci < checks.length; ci++) {
              var arr = checks[ci];
              var r1 = 0;
              var i1 = 0;
              var r2 = 0;
              var i2 = 0;
              for (var n = 2400; n < 7200; n++) {
                var ph1 = (cleanZero(Math.trunc((((n * 778) * 16384)) / 480000)) & 16383);
                var ph2 = ((ph1 * 2) & 16383);
                var smp = cleanZero(Math.trunc((arr[n]) / 256));
                r1 = (r1 + (smp * sin16384Q14Ra(((ph1 + 4096) & 16383))));
                i1 = (i1 + (smp * sin16384Q14Ra(ph1)));
                r2 = (r2 + (smp * sin16384Q14Ra(((ph2 + 4096) & 16383))));
                i2 = (i2 + (smp * sin16384Q14Ra(ph2)));
              }
              var m1 = z2Ops.isqrt53(((cleanZero(Math.trunc((r1) / 65536)) * cleanZero(Math.trunc((r1) / 65536))) + (cleanZero(Math.trunc((i1) / 65536)) * cleanZero(Math.trunc((i1) / 65536)))));
              var m2 = z2Ops.isqrt53(((cleanZero(Math.trunc((r2) / 65536)) * cleanZero(Math.trunc((r2) / 65536))) + (cleanZero(Math.trunc((i2) / 65536)) * cleanZero(Math.trunc((i2) / 65536)))));
              if (!(((m1 >= 50) && (truncDivV3((m2 * 1000), m1) >= 350)))) return false;
            }
            var bFourier = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 24000, { "engineMode": 1 });
            var bHybrid = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 24000, { "engineMode": 2 });
            if (!(((bFourier.tap3Telem.peak24 >= 600000) && (bFourier.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((bHybrid.tap3Telem.peak24 >= 600000) && (bHybrid.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((((bFourier.tap3Telem.bandBps4[0] + bFourier.tap3Telem.bandBps4[1]) + bFourier.tap3Telem.bandBps4[2]) + bFourier.tap3Telem.bandBps4[3]) === 10000))) return false;
            var extremeSnap = snapToAcousticCorridor({ "raSpec": { "tuningMode": 0, "preampGain": 7, "midContour": 0, "cabMicAxis": 1, "phraseIdx": 1, "tapPoint": 0 }, "fsSpec": { "voiceFamily": 0, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": 3, "harmTilt": 0, "nttRoomEnable": 0 }, "vfSpec": { "evenOddMode": 0, "combFocus": 0, "harmonicDecay": 1, "scoopCenter": 2, "scoopDepth": 3, "eqTilt": 0 }, "engineMode": 1, "selectedTap": 3 });
            if (!(((extremeSnap && (extremeSnap.afterH2Permil >= 350)) && (extremeSnap.afterBands[3] <= 780)))) return false;
            var tour4 = evolveVoiceFoundryTakes4({ "engineMode": 1, "selectedTap": 3 }, 2654435769);
            if (!(((tour4 && Array.isArray(tour4.takes)) && (tour4.takes.length === 4)))) return false;
            var rsCodeDefault = rsPort.ops.encodeRs12(rsPort.ops.RS_PRESETS_6[0].spec);
            var txCodeHeavy4x = txPort.ops.encodeTx12(txPort.ops.TX_PRESETS_4[1].spec);
            var rsDirect = renderIdealGuitarMikedInt24([778, 1167, 1556], 240, { "gtrSourceMode": 3, "rsCode12": rsCodeDefault });
            var rsTxSub = renderIdealGuitarMikedInt24([778, 1167, 1556], 240, { "gtrSourceMode": 3, "rsCode12": rsCodeDefault, "txCode12": txCodeHeavy4x });
            if (!(((rsDirect.peak >= 200000) && (rsDirect.peak <= 6500000)))) return false;
            if (!(((rsTxSub.peak >= 200000) && (rsTxSub.peak <= 6500000)))) return false;
            var txDiffCnt = 0;
            for (var tdi = 0; tdi < rsDirect.pcmL.length; tdi++) {
              if ((rsDirect.pcmL[tdi] !== rsTxSub.pcmL[tdi])) {
                txDiffCnt = (txDiffCnt + 1);
              }
            }
            if (!((txDiffCnt >= 128))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_cabChamber,
            stepBusRev: pubStepBusRev_cabChamber,
            stepBlockFwd: pubStepBlockFwd_cabChamber,
            stepBlockRev: pubStepBlockRev_cabChamber,
            inspectBus: pubInspectBus_cabChamber,
            TUNING_LABELS_4: TUNING_LABELS_4,
            REF_TARGET_ISOLATED_GUITAR_BPS4: REF_TARGET_ISOLATED_GUITAR_BPS4,
            REF_TARGET_FULL_QUARTET_BPS4: REF_TARGET_FULL_QUARTET_BPS4,
            SPLICE_DRY_GTR_HARM32_Q14: SPLICE_DRY_GTR_HARM32_Q14,
            SPLICE_BASE_VOICES_6: SPLICE_BASE_VOICES_6,
            CAB128_OVERSIZED_400W_Q14: CAB128_OVERSIZED_400W_Q14,
            CAB128_OVERSIZED_HEAVY_Q14: CAB128_OVERSIZED_HEAVY_Q14,
            CAB_NORM_DIVS_4: CAB_NORM_DIVS_4,
            RA1_BASE: 90112,
            RA1_SPAN: 4096,
            DATUM_CODE: encodeRA1Strict(RA1_PRESETS[0].spec),
            PRESETS: RA1_PRESETS,
            packPatchHex: packRA1HexStrict,
            unpackAndHealPatchHex: unpackAndHealRA1Strict,
            getPresetById: rawRA1Codec.getPresetById,
            RA_PRESETS_4: RA1_PRESETS,
            encodeRa12: encodeRa12,
            decodeRa12: decodeRa12,
            phiCarryDivInto: phiCarryDivInto,
            stepP0QuadratureInto: stepP0QuadratureInto,
            renderP0CarrierInt24: renderP0CarrierInt24,
            stringFretTenths: stringFretTenths,
            buildDiagnosticPhraseEvents: buildDiagnosticPhraseEvents,
            renderPhysicalGuitarEventInt24: renderPhysicalGuitarEventInt24,
            processTap2El34PreampInt24: processTap2El34PreampInt24,
            processTap3CabinetInt24: processTap3CabinetInt24,
            measureTapTelemetryInt24: measureTapTelemetryInt24,
            renderIdealGuitarMikedInt24: renderIdealGuitarMikedInt24,
            encodeDualMicMidSideInt24: encodeDualMicMidSideInt24,
            decodeDualMicMidSideInt24: decodeDualMicMidSideInt24,
            renderIdealBassSvtInt24: renderIdealBassSvtInt24,
            renderRung1PhraseInt24: renderRung1PhraseInt24,
            getAcousticCorridorForFamily: getAcousticCorridorForFamily,
            snapToAcousticCorridor: snapToAcousticCorridor,
            evolveVoiceFoundryTakes4: evolveVoiceFoundryTakes4,
            buildBaselineSnapshot: buildBaselineSnapshot,
            getFactoryBaselines: getFactoryBaselines,
            diffAgainstBaseline: diffAgainstBaseline
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeRA1Strict,
            decode: decodeRA1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_ref_amp);
    })();

    return DQF;
  }

  install_music_ref_amp._dqfInstallId = "install_music_ref_amp";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_ref_amp);
  }
  if (root && root.DQF) {
    root.DQF.install_music_ref_amp = install_music_ref_amp;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_ref_amp: install_music_ref_amp };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
