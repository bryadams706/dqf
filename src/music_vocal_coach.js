/* @dqf-generated-from src/dqf/music_vocal_coach.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_vocal_coach.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_vocal_coach.cart.dqf
 * Bricks (1): dqf.vocal_coach
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_vocal_coach(DQF) {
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
        id: "dqf.vocal_coach",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.music_lattice"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit VC1 (73728..77823) Call-and-Response Vocal Dojo: 4-bar Show-and-Echo auto-duck schedule, zero-float AMDF pitch tracker, S20 needle damper, 4-bit observability abstain gate, 3-second personal 'Ahhh' calibrator, Auto-Range Key Finder, and Take-1-vs-Take-2 A/B delta coach.",
          in: "{ dojoMode, octaveForgive, coachStrictness, confidenceGate, guideVoice, latencyCompIdx } (or VC1 hex / 48 kHz Int16Array mic slabs + target melody notes)",
          out: "12-bit VC1 code (73728..77823), 4-bar Show/Echo mix schedule, zero-float AMDF pitch/cent receipts, [5858, 2426, 1005, 711] == 10000 bps phrase score & A/B delta coaching cue",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23"],
          patch: {"prefix": "VC1", "base": 73728, "span": 4096, "fields": [["dojoMode", 2], ["octaveForgive", 1], ["coachStrictness", 2], ["confidenceGate", 2], ["guideVoice", 2], ["latencyCompIdx", 3]]},
          guards: ["Keep all pitch detection (coarse-to-fine AMDF) and SVF posture probes 100% zero-float (0 FFT floats, 0 continuous logs) using dqf.music_lattice.ops.centsTenthsFromRatio.", "Scale Q15 Int16 mic samples down by 16 (-2048..2047) before 2-pole Chamberlin SVF energy sums so multi-slab accumulators stay strictly within 53-bit integer limits.", "Enforce the 4-bit observabilityMask4 abstain gate: never emit jaw/mouth posture cues unless SNR, >= 350 ms voiced sustain, personal 'Ahhh' baseline calibration, and target vowel are all observed."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "VC1 Call-and-Response Vocal Dojo", "patchPrefix": "VC1", "controls": [{"key": "dojoMode", "label": "Vocal Dojo Mode", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 0, "options": [[0, "0: Off (Normal Playback)"], [1, "1: 4-Bar Show & Echo (2b Guide -> 2b You)"], [2, "2: Ghost-Guide Sing-Along (16% Ooh)"], [3, "3: Controlled Vowel Drill (Ooh -> Ahh)"]]}, {"key": "octaveForgive", "label": "Octave Folding", "kind": "select", "bits": 1, "min": 0, "max": 1, "def": 1, "options": [[0, "0: Strict Target Octave"], [1, "1: Auto-Fold Singer Octave (2:1)"]]}, {"key": "coachStrictness", "label": "JI Lock Window", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Relaxed (+/-35c)"], [1, "1: Studio JI (+/-18c)"], [2, "2: Tight Choir (+/-12c)"], [3, "3: Strobe (+/-8c)"]]}, {"key": "confidenceGate", "label": "Coaching Gate", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Pitch & Timing Only"], [1, "1: High-Confidence Support/Air"], [2, "2: Calibrated Baseline + Vowel"], [3, "3: Full Studio Telemetry"]]}, {"key": "guideVoice", "label": "Guide Teacher", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 0, "options": [[0, "0: LV1 Singer + LX1 Cushion"], [1, "1: Pure LX1 Vowel Pad"], [2, "2: Clean Class-A Guitar"], [3, "3: Dual Singer + Guitar"]]}, {"key": "latencyCompIdx", "label": "Mic Latency Offset", "kind": "select", "bits": 3, "min": 0, "max": 7, "def": 1, "options": [[0, "0: 0 ms (Direct)"], [1, "1: 20 ms (Wired Jack)"], [2, "2: 40 ms (USB Interface)"], [3, "3: 60 ms (Desktop OS)"], [4, "4: 85 ms (Mobile Mic)"], [5, "5: 115 ms"], [6, "6: 150 ms"], [7, "7: 200 ms"]]}]},
        datum: function () { return {"dojoMode": 0, "octaveForgive": 1, "coachStrictness": 1, "confidenceGate": 1, "guideVoice": 0, "latencyCompIdx": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var s20Port = ports["dqf.s20_damper"];
          var mPort = ports["dqf.music_lattice"];
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var SAMPLE_RATE = 48000;
          var VC1_BASE = 73728;
          var VC1_SPAN = 4096;
          var VC1_LIMIT = 77824;
          var VC1_WIRE_TAG = 16384;
          var LATENCY_MS_8 = [0, 20, 40, 60, 85, 115, 150, 200];
          var LOCK_WINDOW_CENTS_TENTHS_4 = [350, 180, 120, 80];
          var CLOSE_WINDOW_CENTS_TENTHS_4 = [650, 450, 320, 220];
          var STUDIO_TONICS_17 = [110, 117, 123, 131, 139, 147, 156, 165, 175, 185, 196, 208, 220, 233, 247, 262, 294];
          var HELIX_SIN_Q64 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var VC_PRESETS_6 = [{"id": "dojo_bypass_off", "title": "Off -- Standard Band Playback (Vocal Dojo Inactive)", "spec": {"dojoMode": 0, "octaveForgive": 1, "coachStrictness": 1, "confidenceGate": 1, "guideVoice": 0, "latencyCompIdx": 1}}, {"id": "show_and_echo_studio", "title": "4-Bar Show & Echo Dojo (Bars 1-2 Guide Shows -> Bars 3-4 You Echo, +/-18c JI Lock)", "spec": {"dojoMode": 1, "octaveForgive": 1, "coachStrictness": 1, "confidenceGate": 2, "guideVoice": 0, "latencyCompIdx": 1}}, {"id": "ghost_cushion_beginner", "title": "Beginner Ghost-Guide Sing-Along (16% Ooh Cushion + +/-35c Octave-Forgiving)", "spec": {"dojoMode": 2, "octaveForgive": 1, "coachStrictness": 0, "confidenceGate": 1, "guideVoice": 1, "latencyCompIdx": 2}}, {"id": "controlled_vowel_drill", "title": "Controlled Vowel & Jaw Drill (Ooh Cord Closure -> Ahh Open-Jaw Resonance)", "spec": {"dojoMode": 3, "octaveForgive": 1, "coachStrictness": 1, "confidenceGate": 2, "guideVoice": 1, "latencyCompIdx": 1}}, {"id": "guitar_topline_ear_dojo", "title": "Clean Guitar Hook Ear-Trainer (Guitar Shows Melody -> Pure Pitch & Timing Echo)", "spec": {"dojoMode": 1, "octaveForgive": 1, "coachStrictness": 2, "confidenceGate": 0, "guideVoice": 2, "latencyCompIdx": 1}}, {"id": "strict_strobe_master", "title": "Strict Octave Strobe Master (+/-8c Pure Just Intonation & Full Support Telemetry)", "spec": {"dojoMode": 1, "octaveForgive": 0, "coachStrictness": 3, "confidenceGate": 3, "guideVoice": 3, "latencyCompIdx": 1}}];
          var VC1_ALLOWED_KEYS = {"code": 1, "dojoMode": 1, "octaveForgive": 1, "coachStrictness": 1, "confidenceGate": 1, "guideVoice": 1, "latencyCompIdx": 1, "latencyOffsetMs": 1, "lockWindowCentsTenths": 1, "closeWindowCentsTenths": 1};
          function sin256Q10Vc(idx256) {
            /* @dqf:L139 [= MESH] */
            var k = (idx256 & 255);
            var q = (((k) >>> 0) >>> (6));
            var off = (k & 63);
            if ((q === 0)) {
              return HELIX_SIN_Q64[off];
            }
            if ((q === 1)) {
              return HELIX_SIN_Q64[(64 - off)];
            }
            if ((q === 2)) {
              return cleanZero((-HELIX_SIN_Q64[off]));
            }
            return cleanZero((-HELIX_SIN_Q64[(64 - off)]));
          }
          function sin16384Q10Vc(ph14) {
            /* @dqf:L151 [= MESH] */
            var p = (ph14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var y0 = sin256Q10Vc(idx);
            var y1 = sin256Q10Vc(((idx + 1) & 255));
            return cleanZero((y0 + cleanZero(Math.trunc((((y1 - y0) * frac)) / 64))));
          }
          function stepSvfQ10Vc(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L162 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampIntV3((fQ10In || 128), 8, 420);
            var qQ10 = clampIntV3((qQ10In || 360), 240, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var hp = ((sig - lp0) - floorDivPow2V3((qQ10 * bp0), 1024));
            var bp1 = clampIntV3((bp0 + floorDivPow2V3((fQ10 * hp), 1024)), (-8192), 8192);
            var lp1 = clampIntV3((lp0 + floorDivPow2V3((fQ10 * bp1), 1024)), (-8192), 8192);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function crc16Vc1(word16) {
            /* @dqf:L179 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if ((bit !== 0)) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 23715) & 65535);
          }
          function byteToHex2Vc(bv) {
            /* @dqf:L194 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Vc(s) {
            /* @dqf:L201 [= MESH] */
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
          function normalizeSpecVc(specIn) {
            /* @dqf:L213 [= MESH] */
            var s = ((specIn && ((typeof (specIn)) === "object")) ? specIn : {});
            return { "dojoMode": clampIntV3(((s.dojoMode === undefined) ? 0 : cleanZero(Math.trunc((s.dojoMode || 0)))), 0, 3), "octaveForgive": clampIntV3(((s.octaveForgive === undefined) ? 1 : cleanZero(Math.trunc((s.octaveForgive || 0)))), 0, 1), "coachStrictness": clampIntV3(((s.coachStrictness === undefined) ? 1 : cleanZero(Math.trunc((s.coachStrictness || 0)))), 0, 3), "confidenceGate": clampIntV3(((s.confidenceGate === undefined) ? 1 : cleanZero(Math.trunc((s.confidenceGate || 0)))), 0, 3), "guideVoice": clampIntV3(((s.guideVoice === undefined) ? 0 : cleanZero(Math.trunc((s.guideVoice || 0)))), 0, 3), "latencyCompIdx": clampIntV3(((s.latencyCompIdx === undefined) ? 1 : cleanZero(Math.trunc((s.latencyCompIdx || 0)))), 0, 7) };
          }
          function checkVcFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L227 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("VC1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.vocal_coach.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeVc12(specIn) {
            /* @dqf:L240 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "VC1.encode");
              if (((cNum < VC1_BASE) || (cNum >= VC1_LIMIT))) {
                throw new RangeError((("dqf.vocal_coach: out-of-keyway VC1 code " + specIn) + " (expected 73728..77823)"));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return (VC1_BASE + 556);
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.vocal_coach.encode: expected VC1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(VC1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.vocal_coach.encode: unknown VC1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "VC1.encode.code");
              if (((cOnly < VC1_BASE) || (cOnly >= VC1_LIMIT))) {
                throw new RangeError((("dqf.vocal_coach: out-of-keyway VC1 code " + cOnly) + " (expected 73728..77823)"));
              }
              return cleanZero(cOnly);
            }
            var fDojo = checkVcFieldInt(specIn, "dojoMode", 0, 3);
            var fOct = checkVcFieldInt(specIn, "octaveForgive", 1, 1);
            var fStrict = checkVcFieldInt(specIn, "coachStrictness", 1, 3);
            var fGate = checkVcFieldInt(specIn, "confidenceGate", 1, 3);
            var fGuide = checkVcFieldInt(specIn, "guideVoice", 0, 3);
            var fLat = checkVcFieldInt(specIn, "latencyCompIdx", 1, 7);
            var idx12 = ((((((fDojo & 3) | ((((fOct & 1)) | 0) << (2))) | ((((fStrict & 3)) | 0) << (3))) | ((((fGate & 3)) | 0) << (5))) | ((((fGuide & 3)) | 0) << (7))) | ((((fLat & 7)) | 0) << (9)));
            return cleanZero((VC1_BASE + (idx12 & 4095)));
          }
          function decodeVc12(codeIn) {
            /* @dqf:L279 [= MESH] */
            var raw = assertSafeNonNegZeroInt(codeIn, "VC1.decode");
            if (((raw < VC1_BASE) || (raw >= VC1_LIMIT))) {
              throw new RangeError((("dqf.vocal_coach: out-of-keyway VC1 code " + codeIn) + " (expected 73728..77823)"));
            }
            var idx12 = (raw - VC1_BASE);
            var w = (VC1_BASE + idx12);
            var dojoMode = (idx12 & 3);
            var octaveForgive = ((((idx12) >>> 0) >>> (2)) & 1);
            var coachStrictness = ((((idx12) >>> 0) >>> (3)) & 3);
            var confidenceGate = ((((idx12) >>> 0) >>> (5)) & 3);
            var guideVoice = ((((idx12) >>> 0) >>> (7)) & 3);
            var latencyCompIdx = ((((idx12) >>> 0) >>> (9)) & 7);
            return { "code": w, "dojoMode": dojoMode, "octaveForgive": octaveForgive, "coachStrictness": coachStrictness, "confidenceGate": confidenceGate, "guideVoice": guideVoice, "latencyCompIdx": latencyCompIdx, "latencyOffsetMs": LATENCY_MS_8[latencyCompIdx], "lockWindowCentsTenths": LOCK_WINDOW_CENTS_TENTHS_4[coachStrictness], "closeWindowCentsTenths": CLOSE_WINDOW_CENTS_TENTHS_4[coachStrictness] };
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L308 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeVc12(specOrCode) : encodeVc12((specOrCode || {})));
            var idx12 = ((code - VC1_BASE) & 4095);
            var word16 = (VC1_WIRE_TAG | idx12);
            var tag16 = crc16Vc1(word16);
            return (((("VC1" + byteToHex2Vc(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2Vc((word16 & 255))) + byteToHex2Vc(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2Vc((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L322 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "VC1")) || (!isHex8Vc(s.slice(3))))) {
              var fb = encodeVc12({});
              return { "ok": 0, "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": fb, "spec": normalizeSpecVc({}) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === VC1_WIRE_TAG) && (crc16Vc1(w0) === c0))) {
              var exactCode = (VC1_BASE + (w0 & 4095));
              return { "ok": 1, "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeVc12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === VC1_WIRE_TAG) && (crc16Vc1(candW) === candC))) {
                var healedCode = (VC1_BASE + (candW & 4095));
                return { "ok": 1, "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeVc12(healedCode) };
              }
            }
            var defC = encodeVc12({});
            return { "ok": 0, "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": defC, "spec": normalizeSpecVc({}) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L356 [= MESH] */
            if (((typeof (rawStr)) !== "string")) {
              throw new TypeError("VC1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var r = unpackPatchHex(rawStr);
            if (((!r) || (!r.valid))) {
              throw new RangeError("VC1.unpackAndHealPatchHex: invalid or unrecoverable VC1 wire");
            }
            var hb = (r.healed ? r.flippedBit : (-1));
            return { "ok": true, "valid": 1, "healed": Boolean(r.healed), "healedBit": hb, "flippedBit": hb, "code": r.code, "spec": r.spec, "decoded": r.spec, "hex": packPatchHex(r.code) };
          }
          function decodeVcPrimary(codeOrHex) {
            /* @dqf:L380 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeVc12(codeOrHex);
          }
          function getPresetById(presetId) {
            /* @dqf:L389 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < VC_PRESETS_6.length; i++) {
              if ((VC_PRESETS_6[i].id === want)) {
                return VC_PRESETS_6[i];
              }
            }
            return VC_PRESETS_6[0];
          }
          function resolveDojoBarMixSchedule(vcCodeIn, barIdxIn) {
            /* @dqf:L401 [= MESH] */
            var effCode = ((vcCodeIn === undefined) ? (VC1_BASE + 549) : vcCodeIn);
            var cfg = decodeVc12(effCode);
            var barIn4 = (Math.abs(cleanZero(Math.trunc((barIdxIn || 0)))) & 3);
            if ((cfg.dojoMode === 0)) {
              return { "active": 0, "phase": "normal", "barIn4": barIn4, "micListenOpen": 0, "targetVowel": "any", "leadMixPct": 100, "leadVoxMixPct": 100, "backupVoxMixPct": 100, "bannerText": "Vocal Dojo Off -- Normal 8-Bus Playback" };
            }
            var isEchoHalf = (barIn4 >= 2);
            var targetVowel = ((cfg.dojoMode === 3) ? (((cleanZero(Math.trunc((cleanZero(Math.trunc((barIdxIn || 0)))) / 4)) & 1) === 0) ? "ooh" : "ahh") : "ahh");
            var vowelTag = ((targetVowel === "ooh") ? "'Oooh' (Gentle Cord Closure)" : "'Ahhh' (Open Jaw Resonance)");
            if ((!isEchoHalf)) {
              var guideLeadPct = (((cfg.guideVoice === 2) || (cfg.guideVoice === 3)) ? 116 : 82);
              var guideLvPct = (((cfg.guideVoice === 0) || (cfg.guideVoice === 3)) ? 124 : 0);
              var guideBvPct = ((cfg.guideVoice === 1) ? 122 : 96);
              return { "active": 1, "phase": "show", "barIn4": barIn4, "micListenOpen": 0, "targetVowel": targetVowel, "leadMixPct": guideLeadPct, "leadVoxMixPct": guideLvPct, "backupVoxMixPct": guideBvPct, "bannerText": ((("IT SHOWS YOU (Bar " + (barIn4 + 1)) + "/2) -- Listen to Target Phrase ") + ((cfg.dojoMode === 3) ? vowelTag : "")) };
            }
            var ghostPct = ((cfg.dojoMode === 2) ? 16 : 0);
            var echoLeadPct = ((cfg.guideVoice === 2) ? ghostPct : 72);
            return { "active": 1, "phase": "echo", "barIn4": barIn4, "micListenOpen": 1, "targetVowel": targetVowel, "leadMixPct": echoLeadPct, "leadVoxMixPct": ghostPct, "backupVoxMixPct": ((cfg.dojoMode === 2) ? 18 : 0), "bannerText": ((("YOU SHOW IT (Bar " + (barIn4 - 1)) + "/2) -- Sing Echo Over Band Wall ") + ((cfg.dojoMode === 3) ? vowelTag : "")) };
          }
          function computeSignedCentOffsetTenths(detectedHzTenthsIn, targetHzTenthsIn, octaveForgiveIn) {
            /* @dqf:L456 [= MESH] */
            var det = Math.max(1, cleanZero(Math.trunc((detectedHzTenthsIn || 1))));
            var trg = Math.max(1, cleanZero(Math.trunc((targetHzTenthsIn || 1))));
            var forgive = Boolean(octaveForgiveIn);
            var octaveShift = 0;
            if (forgive) {
              var _wbCap_1 = 8, _wbCnt_1 = 0;
              while ((((det * 3) < (trg * 2)) && (octaveShift < 4))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                det = (det * 2);
                octaveShift = (octaveShift - 1);
              }
              var _wbCap_2 = 8, _wbCnt_2 = 0;
              while ((((det * 2) > (trg * 3)) && (octaveShift > (-4)))) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                trg = (trg * 2);
                octaveShift = (octaveShift + 1);
              }
            }
            if ((det === trg)) {
              return { "centsTenths": 0, "foldedDetectedTenths": det, "octaveShift": octaveShift };
            }
            var sign = 1;
            var hi = det;
            var lo = trg;
            if ((det < trg)) {
              sign = (-1);
              hi = trg;
              lo = det;
            }
            var octs = 0;
            var _wbCap_3 = 8, _wbCnt_3 = 0;
            while (((hi >= (lo * 2)) && (octs < 6))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              lo = (lo * 2);
              octs = (octs + 1);
            }
            var remCentsTenths = mPort.ops.centsTenthsFromRatio(hi, lo);
            var totalMag = ((octs * 12000) + remCentsTenths);
            if ((forgive && (totalMag > 6000))) {
              var altMag = (12000 - (totalMag % 12000));
              sign = (-sign);
              totalMag = altMag;
            }
            return { "centsTenths": cleanZero((sign * totalMag)), "foldedDetectedTenths": det, "octaveShift": octaveShift };
          }
          function amdfAtLagVc(slab16, winLen, tau, stride) {
            /* @dqf:L503 [= MESH] */
            var diffSum = 0;
            var cnt = 0;
            for (var j = 0; j < winLen; j += stride) {
              var d = (cleanZero(Math.trunc(slab16[j])) - cleanZero(Math.trunc(slab16[(j + tau)])));
              diffSum = (diffSum + ((d < 0) ? (-d) : d));
              cnt = (cnt + 1);
            }
            return ((cnt > 0) ? truncDivV3(diffSum, cnt) : 65535);
          }
          function detectPitchAmdfInt16(slab16, sampleRateIn, optNoiseFloor16) {
            /* @dqf:L516 [= MESH] */
            var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || SAMPLE_RATE))));
            var n = (slab16 ? slab16.length : 0);
            if ((n < 512)) {
              return { "voiced": 0, "freqTenths": 0, "tauSamples": 0, "dipBps": 0, "peak16": 0, "meanAbs16": 0, "snrDb": 0, "clipped": 0 };
            }
            var peak16 = 0;
            var sumAbs = 0;
            for (var i = 0; i < n; i++) {
              var v = cleanZero(Math.trunc((slab16[i] || 0)));
              var av = ((v < 0) ? (-v) : v);
              if ((av > peak16)) {
                peak16 = av;
              }
              sumAbs = (sumAbs + av);
            }
            var meanAbs16 = truncDivV3(sumAbs, n);
            var clipped = ((peak16 >= 31800) ? 1 : 0);
            var floor16 = Math.max(48, cleanZero(Math.trunc((optNoiseFloor16 || 96))));
            var snrRatio = truncDivV3((meanAbs16 * 100), Math.max(1, floor16));
            var snrDb = ((snrRatio >= 1600) ? 24 : ((snrRatio >= 800) ? 18 : ((snrRatio >= 400) ? 12 : ((snrRatio >= 200) ? 6 : 0))));
            if ((meanAbs16 < Math.max(140, (floor16 * 2)))) {
              return { "voiced": 0, "freqTenths": 0, "tauSamples": 0, "dipBps": 0, "peak16": peak16, "meanAbs16": meanAbs16, "snrDb": snrDb, "clipped": clipped };
            }
            var minTau = Math.max(24, cleanZero(Math.trunc((sr) / 800)));
            var maxTau = Math.min(floorShr1(n), cleanZero(Math.trunc((sr) / 72)));
            var winLen = Math.min(((n - maxTau) - 2), Math.max(256, cleanZero(Math.trunc((sr) / 60))));
            if (((winLen < 128) || (maxTau <= minTau))) {
              return { "voiced": 0, "freqTenths": 0, "tauSamples": 0, "dipBps": 0, "peak16": peak16, "meanAbs16": meanAbs16, "snrDb": snrDb, "clipped": clipped };
            }
            var dArr = new Int32Array((maxTau + 3));
            var cmndBps = new Int32Array((maxTau + 3));
            var cumSum = 0;
            var countLags = 0;
            var globalBestTau = minTau;
            var globalMinCmnd = 100000;
            for (var tau = minTau; tau <= maxTau; tau++) {
              var dVal = (((tau <= 180) || ((tau & 1) === 0)) ? amdfAtLagVc(slab16, winLen, tau, 2) : dArr[(tau - 1)]);
              dArr[tau] = dVal;
              cumSum = (cumSum + dVal);
              countLags = (countLags + 1);
              var normBps = ((cumSum > 0) ? truncDivV3(((dVal * countLags) * 10000), cumSum) : 10000);
              cmndBps[tau] = normBps;
              if ((normBps < globalMinCmnd)) {
                globalMinCmnd = normBps;
                globalBestTau = tau;
              }
            }
            var chosenCoarseTau = globalBestTau;
            var yinThresh = Math.max(2200, cleanZero(Math.trunc(((globalMinCmnd * 1280)) / 1024)));
            var foundDip = false;
            for (var tScan = (minTau + 1); tScan <= (maxTau - 2); tScan++) {
              if (((!foundDip) && (cmndBps[tScan] <= yinThresh))) {
                var curScan = tScan;
                var _wbCap_4 = 1024, _wbCnt_4 = 0;
                while ((((curScan + 1) <= (maxTau - 1)) && (cmndBps[(curScan + 1)] <= cmndBps[curScan]))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  curScan = (curScan + 1);
                }
                chosenCoarseTau = curScan;
                foundDip = true;
              }
            }
            var fineStart = Math.max(minTau, (chosenCoarseTau - 3));
            var fineEnd = Math.min(maxTau, (chosenCoarseTau + 3));
            var bestTau = chosenCoarseTau;
            var bestFineD = 2147483647;
            for (var tf = fineStart; tf <= fineEnd; tf++) {
              var df = amdfAtLagVc(slab16, winLen, tf, 1);
              if ((df < bestFineD)) {
                bestFineD = df;
                bestTau = tf;
              }
            }
            var halfTau = floorShr1(bestTau);
            if ((halfTau >= minTau)) {
              var halfD = amdfAtLagVc(slab16, winLen, halfTau, 1);
              if (((halfD * 1024) <= (bestFineD * 1080))) {
                bestTau = halfTau;
                bestFineD = halfD;
              }
            }
            var refScale = Math.max(1, (meanAbs16 * 2));
            var dipBps = clampIntV3((10000 - truncDivV3((bestFineD * 10000), refScale)), 0, 10000);
            var voiced = (((dipBps >= 5200) && (bestTau > 0)) ? 1 : 0);
            var tau16 = (bestTau * 16);
            if ((((voiced !== 0) && (bestTau > minTau)) && (bestTau < maxTau))) {
              var dMinus = amdfAtLagVc(slab16, winLen, (bestTau - 1), 1);
              var dPlus = amdfAtLagVc(slab16, winLen, (bestTau + 1), 1);
              var denom = (2 * ((dMinus + dPlus) - (2 * bestFineD)));
              if ((denom > 8)) {
                var delta16 = clampIntV3(truncDivV3(((dMinus - dPlus) * 16), denom), (-8), 8);
                tau16 = Math.max((minTau * 16), ((bestTau * 16) + delta16));
              }
            }
            var freqTenths = ((voiced !== 0) ? truncDivV3((sr * 160), Math.max(16, tau16)) : 0);
            return { "voiced": voiced, "freqTenths": freqTenths, "tauSamples": bestTau, "tau16": tau16, "dipBps": dipBps, "peak16": peak16, "meanAbs16": meanAbs16, "snrDb": snrDb, "clipped": clipped };
          }
          function createPostureSvfState(frameIn) {
            /* @dqf:L632 [= MESH] */
            return { "fund": { "bp": 0, "lp": 0, "hp": 0 }, "open": { "bp": 0, "lp": 0, "hp": 0 }, "ring": { "bp": 0, "lp": 0, "hp": 0 } };
          }
          function probeVocalPostureInt16(slab16, tauSamplesIn, optSvfState, sampleRateIn) {
            /* @dqf:L642 [= MESH] */
            var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || SAMPLE_RATE))));
            var nFrames = (slab16 ? slab16.length : 0);
            var svf = (optSvfState || createPostureSvfState());
            if ((nFrames <= 0)) {
              return { "fundBps": 0, "openBps": 0, "ringBps": 0, "airBps": 0, "attackRatioBps": 10000, "posPeak": 0, "negPeak": 0 };
            }
            var tau = Math.max(24, cleanZero(Math.trunc((tauSamplesIn || 240))));
            var f0Hz = truncDivV3(sr, tau);
            var fFundQ10 = clampIntV3(cleanZero(Math.trunc(((f0Hz * 134)) / 1000)), 12, 220);
            var fOpenQ10 = 104;
            var fRingQ10 = 388;
            var eFund = 0;
            var eOpen = 0;
            var eRing = 0;
            var eAir = 0;
            var peakOnset = 0;
            var sumBody = 0;
            var bodyCnt = 0;
            var posPeak = 0;
            var negPeak = 0;
            var onsetLim = Math.min(512, cleanZero(Math.trunc((nFrames) / 3)));
            for (var i = 0; i < nFrames; i++) {
              var x = floorDivPow2V3(cleanZero(Math.trunc((slab16[i] || 0))), 16);
              if ((x > posPeak)) {
                posPeak = x;
              }
              if (((-x) > negPeak)) {
                negPeak = (-x);
              }
              var ax = ((x < 0) ? (-x) : x);
              if ((i < onsetLim)) {
                if ((ax > peakOnset)) {
                  peakOnset = ax;
                }
              } else {
                sumBody = (sumBody + ax);
                bodyCnt = (bodyCnt + 1);
              }
              stepSvfQ10Vc(x, svf.fund, fFundQ10, 360);
              stepSvfQ10Vc(x, svf.open, fOpenQ10, 380);
              stepSvfQ10Vc(x, svf.ring, fRingQ10, 420);
              var bFund = svf.fund.bp;
              var bOpen = svf.open.bp;
              var bRing = svf.ring.bp;
              var hAir = svf.ring.hp;
              eFund = (eFund + ((bFund < 0) ? (-bFund) : bFund));
              eOpen = (eOpen + ((bOpen < 0) ? (-bOpen) : bOpen));
              eRing = (eRing + ((bRing < 0) ? (-bRing) : bRing));
              eAir = (eAir + ((hAir < 0) ? (-hAir) : hAir));
            }
            var tot = Math.max(1, (((eFund + eOpen) + eRing) + eAir));
            var meanBody = Math.max(1, ((bodyCnt > 0) ? truncDivV3(sumBody, bodyCnt) : peakOnset));
            return { "fundBps": truncDivV3((eFund * 10000), tot), "openBps": truncDivV3((eOpen * 10000), tot), "ringBps": truncDivV3((eRing * 10000), tot), "airBps": truncDivV3((eAir * 10000), tot), "attackRatioBps": truncDivV3((peakOnset * 10000), meanBody), "posPeak": posPeak, "negPeak": negPeak };
          }
          function calibrateVoiceBaseline(slabsIn, sampleRateIn) {
            /* @dqf:L704 [= MESH] */
            var slabs = (Array.isArray(slabsIn) ? slabsIn : (slabsIn ? [slabsIn] : []));
            var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || SAMPLE_RATE))));
            var svf = createPostureSvfState();
            var voicedCnt = 0;
            var sumFreqT = 0;
            var minFreqT = 999999;
            var maxFreqT = 0;
            var sumFund = 0;
            var sumOpen = 0;
            var sumRing = 0;
            var sumAir = 0;
            var sumDip = 0;
            var maxSilenceAbs = 48;
            for (var s = 0; s < slabs.length; s++) {
              var sl = slabs[s];
              var det = detectPitchAmdfInt16(sl, sr, 80);
              if ((!det.voiced)) {
                if (((det.meanAbs16 > maxSilenceAbs) && (det.meanAbs16 < 900))) {
                  maxSilenceAbs = det.meanAbs16;
                }
              } else {
                var post = probeVocalPostureInt16(sl, det.tauSamples, svf, sr);
                voicedCnt = (voicedCnt + 1);
                sumFreqT = (sumFreqT + det.freqTenths);
                if ((det.freqTenths < minFreqT)) {
                  minFreqT = det.freqTenths;
                }
                if ((det.freqTenths > maxFreqT)) {
                  maxFreqT = det.freqTenths;
                }
                sumFund = (sumFund + post.fundBps);
                sumOpen = (sumOpen + post.openBps);
                sumRing = (sumRing + post.ringBps);
                sumAir = (sumAir + post.airBps);
                sumDip = (sumDip + det.dipBps);
              }
            }
            if ((voicedCnt < 1)) {
              return { "calibrated": 0, "voicedFrames": 0, "homeFreqTenths": 1470, "lowFreqTenths": 1100, "highFreqTenths": 2940, "noiseFloor16": maxSilenceAbs, "fundBps": 3600, "openBps": 3400, "ringBps": 1800, "airBps": 1200, "dipBps": 7500 };
            }
            var avgF = truncDivV3(sumFreqT, voicedCnt);
            return { "calibrated": 1, "voicedFrames": voicedCnt, "homeFreqTenths": avgF, "lowFreqTenths": minFreqT, "highFreqTenths": maxFreqT, "noiseFloor16": clampIntV3(maxSilenceAbs, 48, 900), "fundBps": truncDivV3(sumFund, voicedCnt), "openBps": truncDivV3(sumOpen, voicedCnt), "ringBps": truncDivV3(sumRing, voicedCnt), "airBps": truncDivV3(sumAir, voicedCnt), "dipBps": truncDivV3(sumDip, voicedCnt) };
          }
          function recommendTonicForVocalRange(lowHzTenthsIn, highHzTenthsIn, currentTonicHzIn) {
            /* @dqf:L773 [= MESH] */
            var loT = clampIntV3((lowHzTenthsIn || 1100), 650, 6000);
            var hiT = clampIntV3((highHzTenthsIn || Math.max((loT * 2), 2600)), (loT + 200), 12000);
            var curHz = clampIntV3((currentTonicHzIn || 147), 110, 294);
            var idealTonicTenths = cleanZero(Math.trunc(((hiT * 52)) / 100));
            var _wbCap_5 = 16, _wbCnt_5 = 0;
            while ((idealTonicTenths > 2940)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              idealTonicTenths = cleanZero(Math.trunc((idealTonicTenths) / 2));
            }
            var _wbCap_6 = 16, _wbCnt_6 = 0;
            while ((idealTonicTenths < 1100)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.vocal_coach: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              idealTonicTenths = (idealTonicTenths * 2);
            }
            if ((idealTonicTenths < loT)) {
              idealTonicTenths = clampIntV3(cleanZero(Math.trunc(((loT * 112)) / 100)), 1100, 2940);
            }
            var bestHz = STUDIO_TONICS_17[0];
            var bestDist = 999999;
            for (var i = 0; i < STUDIO_TONICS_17.length; i++) {
              var candT = (STUDIO_TONICS_17[i] * 10);
              var d = Math.abs((candT - idealTonicTenths));
              if ((d < bestDist)) {
                bestDist = d;
                bestHz = STUDIO_TONICS_17[i];
              }
            }
            var off = computeSignedCentOffsetTenths((bestHz * 10), (curHz * 10), false);
            var semitoneShift = cleanZero(Math.trunc(((off.centsTenths + ((off.centsTenths >= 0) ? 500 : (-500)))) / 1000));
            var voiceClass = ((hiT < 2650) ? "Baritone / Low Chest" : ((hiT < 3700) ? "Tenor / Mid-Rock" : ((hiT < 5200) ? "High Tenor / Alto" : "Soprano / High Belt")));
            return { "recommendedTonicHz": bestHz, "currentTonicHz": curHz, "semitoneShift": cleanZero(semitoneShift), "voiceClass": voiceClass, "comfortableLowHz": cleanZero(Math.trunc((loT) / 10)), "comfortableHighHz": cleanZero(Math.trunc((hiT) / 10)) };
          }
          function evaluatePhraseTake(takeInput) {
            /* @dqf:L810 [= MESH] */
            var inp = ((takeInput && ((typeof (takeInput)) === "object")) ? takeInput : {});
            var effVcCode = ((inp.vcCode12 === undefined) ? (VC1_BASE + 549) : inp.vcCode12);
            var cfg = decodeVc12(effVcCode);
            var sr = Math.max(8000, cleanZero(Math.trunc((inp.sampleRate || SAMPLE_RATE))));
            var slabs = (Array.isArray(inp.slabs) ? inp.slabs : []);
            var targets = (Array.isArray(inp.targetNotes) ? inp.targetNotes : []);
            var baseline = ((inp.baseline && inp.baseline.calibrated) ? inp.baseline : null);
            var targetVowel = String((inp.targetVowel || "any")).toLowerCase();
            var prevTake = (inp.prevTake || null);
            var noiseFloor16 = (baseline ? baseline.noiseFloor16 : 96);
            var z2Ops = z2Port.ops;
            var s20Ops = s20Port.ops;
            var svf = createPostureSvfState();
            var trail = [];
            var ampRing8 = [];
            var voicedCount = 0;
            var lockedCount = 0;
            var closeCount = 0;
            var clippedCount = 0;
            var snrGoodCount = 0;
            var sumAbsCentsT = 0;
            var sumSignedCentsT = 0;
            var firstHalfCentsSum = 0;
            var firstHalfCnt = 0;
            var backHalfCentsSum = 0;
            var backHalfCnt = 0;
            var firstHalfEnvSum = 0;
            var backHalfEnvSum = 0;
            var sumFundBps = 0;
            var sumOpenBps = 0;
            var sumRingBps = 0;
            var sumAirBps = 0;
            var sumDipBps = 0;
            var maxAttackRatioBps = 10000;
            var minSungFreqT = 999999;
            var maxSungFreqT = 0;
            var firstVoicedSlabIdx = (-1);
            var nSlabs = slabs.length;
            for (var s = 0; s < nSlabs; s++) {
              var rec = slabs[s];
              var slabArr = ((rec && rec.slab16) ? rec.slab16 : rec);
              var slabMs = ((rec && (rec.timeMs !== undefined)) ? Math.max(0, (cleanZero(Math.trunc(rec.timeMs)) - cfg.latencyOffsetMs)) : Math.max(0, (truncDivV3(((s * 2048) * 1000), sr) - cfg.latencyOffsetMs)));
              var targetHzT = cleanZero(Math.trunc((inp.fallbackTargetTenths || 2200)));
              var matchedTarget = false;
              for (var ti = 0; ti < targets.length; ti++) {
                if ((!matchedTarget)) {
                  var tn = targets[ti];
                  if (((slabMs >= cleanZero(Math.trunc((tn.startMs || 0)))) && (slabMs <= cleanZero(Math.trunc((tn.endMs || 999999)))))) {
                    targetHzT = Math.max(300, cleanZero(Math.trunc((tn.freqTenths || targetHzT))));
                    matchedTarget = true;
                  }
                }
              }
              var det = detectPitchAmdfInt16(slabArr, sr, noiseFloor16);
              if ((det.clipped !== 0)) {
                clippedCount = (clippedCount + 1);
              }
              if ((!det.voiced)) {
                trail.push({ "idx": s, "timeMs": slabMs, "voiced": 0, "freqTenths": 0, "targetTenths": targetHzT, "centsTenths": 0, "zone": "rest" });
              } else {
                if ((firstVoicedSlabIdx < 0)) {
                  firstVoicedSlabIdx = s;
                }
                voicedCount = (voicedCount + 1);
                if ((det.snrDb >= 18)) {
                  snrGoodCount = (snrGoodCount + 1);
                }
                if ((det.freqTenths < minSungFreqT)) {
                  minSungFreqT = det.freqTenths;
                }
                if ((det.freqTenths > maxSungFreqT)) {
                  maxSungFreqT = det.freqTenths;
                }
                var cOff = computeSignedCentOffsetTenths(det.freqTenths, targetHzT, (cfg.octaveForgive === 1));
                var rawCentsT = cOff.centsTenths;
                var ampStep = clampIntV3(cleanZero(Math.trunc((rawCentsT) / 25)), (-48), 48);
                ampRing8.push(ampStep);
                if ((ampRing8.length > 8)) {
                  ampRing8.shift();
                }
                var s20Dc = s20Ops.dqf8TickDcZ2(ampRing8);
                var sgnS20 = z2Ops.cmpZ2(s20Dc[0], s20Dc[1], 0, 0);
                var magCenti = ((sgnS20 === 0) ? 0 : s20Ops.dcZ2ToCenti(((sgnS20 < 0) ? (-s20Dc[0]) : s20Dc[0]), ((sgnS20 < 0) ? (-s20Dc[1]) : s20Dc[1])));
                var smoothCentsT = cleanZero(Math.trunc((((rawCentsT * 65) + ((((sgnS20 < 0) ? (-magCenti) : magCenti) * 25) * 35))) / 100));
                var absC = Math.abs(rawCentsT);
                sumAbsCentsT = (sumAbsCentsT + absC);
                sumSignedCentsT = (sumSignedCentsT + rawCentsT);
                var zone = ((absC <= cfg.lockWindowCentsTenths) ? "emerald" : ((absC <= cfg.closeWindowCentsTenths) ? "amber" : "rose"));
                if ((zone === "emerald")) {
                  lockedCount = (lockedCount + 1);
                } else {
                  if ((zone === "amber")) {
                    closeCount = (closeCount + 1);
                  }
                }
                var post = probeVocalPostureInt16(slabArr, det.tauSamples, svf, sr);
                sumFundBps = (sumFundBps + post.fundBps);
                sumOpenBps = (sumOpenBps + post.openBps);
                sumRingBps = (sumRingBps + post.ringBps);
                sumAirBps = (sumAirBps + post.airBps);
                sumDipBps = (sumDipBps + det.dipBps);
                if (((voicedCount <= 2) && (post.attackRatioBps > maxAttackRatioBps))) {
                  maxAttackRatioBps = post.attackRatioBps;
                }
                if ((s < cleanZero(Math.trunc((nSlabs) / 2)))) {
                  firstHalfCentsSum = (firstHalfCentsSum + rawCentsT);
                  firstHalfEnvSum = (firstHalfEnvSum + det.meanAbs16);
                  firstHalfCnt = (firstHalfCnt + 1);
                } else {
                  backHalfCentsSum = (backHalfCentsSum + rawCentsT);
                  backHalfEnvSum = (backHalfEnvSum + det.meanAbs16);
                  backHalfCnt = (backHalfCnt + 1);
                }
                trail.push({ "idx": s, "timeMs": slabMs, "voiced": 1, "freqTenths": det.freqTenths, "foldedTenths": cOff.foldedDetectedTenths, "targetTenths": targetHzT, "centsTenths": cleanZero(smoothCentsT), "rawCentsTenths": cleanZero(rawCentsT), "zone": zone });
              }
            }
            var slabDurMs = Math.max(10, truncDivV3((2048 * 1000), sr));
            var voicedMs = (voicedCount * slabDurMs);
            var snrOk = ((((voicedCount > 0) && (clippedCount === 0)) && ((snrGoodCount * 2) >= voicedCount)) ? 1 : 0);
            var sustainOk = ((((voicedMs >= 340) && (voicedCount >= 6)) && (truncDivV3(sumDipBps, Math.max(1, voicedCount)) >= 5800)) ? 1 : 0);
            var calibratedOk = (baseline ? 1 : 0);
            var vowelKnownOk = (((targetVowel === "ahh") || (targetVowel === "ooh")) ? 1 : 0);
            var observabilityMask4 = (((((snrOk !== 0) ? 1 : 0) | ((sustainOk !== 0) ? 2 : 0)) | ((calibratedOk !== 0) ? 4 : 0)) | ((vowelKnownOk !== 0) ? 8 : 0));
            if ((voicedCount === 0)) {
              return { "voiced": 0, "scoreBps": 0, "pitchLockBps": 0, "onsetTimingBps": 0, "sustainSteadinessBps": 0, "cleanCutoffBps": 0, "meanAbsCentsTenths": 0, "meanSignedCentsTenths": 0, "sagCentsTenths": 0, "openBps": 0, "fundBps": 0, "ringBps": 0, "airBps": 0, "observabilityMask4": observabilityMask4, "postureAbstained": 1, "cueId": "no_voice_detected", "coachingCue": "No clean voice signal heard during the echo bars -- plug in wired headphones and sing clearly into the mic.", "delta": null, "trail": trail };
            }
            var meanAbsCentsT = truncDivV3(sumAbsCentsT, voicedCount);
            var meanSignedCentsT = truncDivV3(sumSignedCentsT, voicedCount);
            var firstMeanCents = ((firstHalfCnt > 0) ? truncDivV3(firstHalfCentsSum, firstHalfCnt) : meanSignedCentsT);
            var backMeanCents = ((backHalfCnt > 0) ? truncDivV3(backHalfCentsSum, backHalfCnt) : meanSignedCentsT);
            var sagCentsTenths = cleanZero((backMeanCents - firstMeanCents));
            var firstMeanEnv = ((firstHalfCnt > 0) ? truncDivV3(firstHalfEnvSum, firstHalfCnt) : 1);
            var backMeanEnv = ((backHalfCnt > 0) ? truncDivV3(backHalfEnvSum, backHalfCnt) : firstMeanEnv);
            var envDropBps = ((firstMeanEnv > 0) ? clampIntV3(truncDivV3(((firstMeanEnv - backMeanEnv) * 10000), firstMeanEnv), 0, 10000) : 0);
            var avgFundBps = truncDivV3(sumFundBps, voicedCount);
            var avgOpenBps = truncDivV3(sumOpenBps, voicedCount);
            var avgRingBps = truncDivV3(sumRingBps, voicedCount);
            var avgAirBps = truncDivV3(sumAirBps, voicedCount);
            var avgDipBps = truncDivV3(sumDipBps, voicedCount);
            var lockRatio1000 = truncDivV3(((lockedCount * 1000) + (closeCount * 550)), voicedCount);
            var centPenalty1000 = clampIntV3((1000 - cleanZero(Math.trunc(((meanAbsCentsT * 12)) / 10))), 0, 1000);
            var pitchLockBps = clampIntV3(cleanZero(Math.trunc(((5858 * ((lockRatio1000 * 60) + (centPenalty1000 * 40)))) / 100000)), 0, 5858);
            var expectedStartMs = ((targets.length > 0) ? cleanZero(Math.trunc((targets[0].startMs || 0))) : 0);
            var actualStartMs = ((firstVoicedSlabIdx >= 0) ? Math.max(0, ((firstVoicedSlabIdx * slabDurMs) - cfg.latencyOffsetMs)) : 0);
            var timingErrMs = Math.abs((actualStartMs - expectedStartMs));
            var onsetTimingBps = clampIntV3((2426 - cleanZero(Math.trunc(((timingErrMs * 2426)) / 480))), 0, 2426);
            var sagPenalty = Math.max(0, ((-sagCentsTenths) - 120));
            var sustainSteadinessBps = clampIntV3(((1005 - cleanZero(Math.trunc(((sagPenalty * 1005)) / 480))) - cleanZero(Math.trunc(((envDropBps * 220)) / 10000))), 0, 1005);
            var cleanCutoffBps = ((clippedCount > 0) ? 250 : clampIntV3((711 - ((maxAttackRatioBps > 24000) ? 280 : 0)), 0, 711));
            var scoreBps = (((pitchLockBps + onsetTimingBps) + sustainSteadinessBps) + cleanCutoffBps);
            var cueId = "locked_ji_pocket";
            var coachingCue = (("Locked right into pure Just Intonation (+/-" + cleanZero(Math.trunc((meanAbsCentsT) / 10))) + "c) -- zero acoustic beating against the guitar wall!");
            var postureAbstained = 1;
            if ((clippedCount > 0)) {
              cueId = "mic_clipping";
              coachingCue = "Mic input clipped -- step back 4 to 6 inches from the microphone so vowel peaks stay clean.";
            } else {
              if ((((((cfg.confidenceGate >= 1) && (snrOk !== 0)) && (sustainOk !== 0)) && (sagCentsTenths <= (-220))) && (envDropBps >= 3600))) {
                cueId = "diaphragm_breath_support";
                coachingCue = (("Note sagged " + Math.abs(cleanZero(Math.trunc((sagCentsTenths) / 10)))) + "c flat near the cutoff -- take a low belly/diaphragm breath and keep steady air moving through the final beat.");
                postureAbstained = 0;
              } else {
                if ((((cfg.confidenceGate >= 1) && (snrOk !== 0)) && (maxAttackRatioBps >= 24500))) {
                  cueId = "glottal_attack_slam";
                  coachingCue = "Hard glottal pop on note start -- ease airflow into the vowel like a gentle 'Haa' instead of holding breath against closed cords.";
                  postureAbstained = 0;
                } else {
                  if ((((((cfg.confidenceGate >= 1) && (snrOk !== 0)) && (sustainOk !== 0)) && (avgAirBps >= 2700)) && (avgDipBps < 6500))) {
                    cueId = "breathy_cord_closure";
                    coachingCue = "Extra unvoiced air escaping -- connect your cords gently (like humming into the note) so less breath leaks out.";
                    postureAbstained = 0;
                  } else {
                    if ((((((cfg.confidenceGate >= 2) && (observabilityMask4 === 15)) && (targetVowel === "ahh")) && baseline) && ((baseline.openBps - avgOpenBps) >= 1150))) {
                      cueId = "open_jaw_wider";
                      coachingCue = "Tone sounded tucked vs. your calibrated 'Ahhh' -- drop your jaw a finger-width wider (like the start of a yawn) on the next pass.";
                      postureAbstained = 0;
                    } else {
                      if (((((((cfg.confidenceGate >= 2) && (observabilityMask4 === 15)) && baseline) && ((avgFundBps + 1200) < baseline.fundBps)) && (avgRingBps > (baseline.ringBps + 1100))) && (meanSignedCentsT > 140))) {
                        cueId = "relax_throat_squeeze";
                        coachingCue = "Upper throat sounded pinched and pulled sharp -- relax your neck/chin and anchor from low breath support.";
                        postureAbstained = 0;
                      } else {
                        if ((meanAbsCentsT > cfg.lockWindowCentsTenths)) {
                          if ((meanSignedCentsT < (-cfg.lockWindowCentsTenths))) {
                            cueId = "pitch_flat";
                            coachingCue = (("Pulled " + Math.abs(cleanZero(Math.trunc((meanSignedCentsT) / 10)))) + "c flat on the phrase -- energize breath support or try Auto-Fit Key if the chorus sits too high.");
                          } else {
                            if ((meanSignedCentsT > cfg.lockWindowCentsTenths)) {
                              cueId = "pitch_sharp";
                              coachingCue = (("Pushed " + cleanZero(Math.trunc((meanSignedCentsT) / 10))) + "c sharp -- ease back throat pressure and let the vowel lock into the chord fifth/third.");
                            } else {
                              cueId = "pitch_wander";
                              coachingCue = (("Pitch drifted +/-" + cleanZero(Math.trunc((meanAbsCentsT) / 10))) + "c around center -- hold each vowel steady before stepping to the next syllable.");
                            }
                          }
                        } else {
                          if ((timingErrMs > 180)) {
                            cueId = "onset_timing";
                            coachingCue = (("Entered " + timingErrMs) + " ms off the downbeat -- breathe on Beat 4 of the guide bar so your vowel lands right on Beat 1.");
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            var delta = null;
            if ((prevTake && prevTake.voiced)) {
              var dScoreBps = cleanZero((scoreBps - cleanZero(Math.trunc((prevTake.scoreBps || 0)))));
              var dAbsCentsT = cleanZero((cleanZero(Math.trunc((prevTake.meanAbsCentsTenths || 0))) - meanAbsCentsT));
              var dOpenBps = cleanZero((avgOpenBps - cleanZero(Math.trunc((prevTake.openBps || 0)))));
              var dSagCentsT = cleanZero((sagCentsTenths - cleanZero(Math.trunc((prevTake.sagCentsTenths || 0)))));
              var improvedPitch = ((dAbsCentsT >= 40) ? 1 : 0);
              var improvedOpenness = ((dOpenBps >= 450) ? 1 : 0);
              var improvedSupport = (((prevTake.sagCentsTenths <= (-220)) && (sagCentsTenths > (prevTake.sagCentsTenths + 90))) ? 1 : 0);
              var deltaMsg = "";
              if (((improvedPitch !== 0) && (improvedOpenness !== 0))) {
                deltaMsg = (((("Take 2 locked +" + cleanZero(Math.trunc((dAbsCentsT) / 10))) + "c closer to pure JI and open-jaw resonance jumped +") + cleanZero(Math.trunc((dOpenBps) / 100))) + "%!");
              } else {
                if ((improvedPitch !== 0)) {
                  deltaMsg = (((("Nice adjustment -- Take 2 tightened pitch lock by +" + cleanZero(Math.trunc((dAbsCentsT) / 10))) + "c (") + cleanZero(Math.trunc((scoreBps) / 100))) + "% unity score)!");
                } else {
                  if ((improvedSupport !== 0)) {
                    deltaMsg = (("Much steadier breath support -- end-of-phrase pitch sag improved by +" + cleanZero(Math.trunc((dSagCentsT) / 10))) + "c!");
                  } else {
                    if ((improvedOpenness !== 0)) {
                      deltaMsg = (("Warmer open vowel -- mid-body resonance opened up +" + cleanZero(Math.trunc((dOpenBps) / 100))) + "% vs. Take 1!");
                    } else {
                      if (((meanSignedCentsT <= (-220)) && (prevTake.meanSignedCentsTenths <= (-220)))) {
                        deltaMsg = "Still pulling flat across both takes -- click Auto-Fit Key to drop the song tonic into your natural vocal sweet spot.";
                      } else {
                        deltaMsg = ((((("Take-to-Take Delta: " + ((dScoreBps >= 0) ? "+" : "")) + cleanZero(Math.trunc((dScoreBps) / 100))) + "% score (") + cleanZero(Math.trunc((meanAbsCentsT) / 10))) + "c avg offset).");
                      }
                    }
                  }
                }
              }
              delta = { "dScoreBps": dScoreBps, "dAbsCentsTenths": dAbsCentsT, "dOpenBps": dOpenBps, "dSagCentsTenths": dSagCentsT, "improvedPitch": improvedPitch, "improvedOpenness": improvedOpenness, "improvedSupport": improvedSupport, "summary": deltaMsg };
            }
            return { "voiced": 1, "scoreBps": scoreBps, "pitchLockBps": pitchLockBps, "onsetTimingBps": onsetTimingBps, "sustainSteadinessBps": sustainSteadinessBps, "cleanCutoffBps": cleanCutoffBps, "lockedFrames": lockedCount, "voicedFrames": voicedCount, "minFreqTenths": minSungFreqT, "maxFreqTenths": maxSungFreqT, "meanAbsCentsTenths": cleanZero(meanAbsCentsT), "meanSignedCentsTenths": cleanZero(meanSignedCentsT), "sagCentsTenths": sagCentsTenths, "envDropBps": envDropBps, "fundBps": avgFundBps, "openBps": avgOpenBps, "ringBps": avgRingBps, "airBps": avgAirBps, "observabilityMask4": observabilityMask4, "postureAbstained": postureAbstained, "advanceReady": ((scoreBps >= 7500) ? 1 : 0), "cueId": cueId, "coachingCue": coachingCue, "delta": delta, "trail": trail };
          }
          function synthesizeDemoVoiceSlabsInt16(specIn) {
            /* @dqf:L1130 [= MESH] */
            var s = ((specIn && ((typeof (specIn)) === "object")) ? specIn : {});
            var sr = Math.max(8000, cleanZero(Math.trunc((s.sampleRate || SAMPLE_RATE))));
            var nSlabs = clampIntV3(((s.slabCount === undefined) ? 10 : cleanZero(Math.trunc((s.slabCount || 0)))), 1, 64);
            var slabLen = clampIntV3(((s.slabFrames === undefined) ? 2048 : cleanZero(Math.trunc((s.slabFrames || 0)))), 512, 4096);
            var baseFreqT = clampIntV3((s.freqTenths || 2200), 750, 7800);
            var endSagCentsT = clampIntV3((s.endSagCentsTenths || 0), (-900), 900);
            var openWeight = clampIntV3(((s.openWeight === undefined) ? 520 : cleanZero(Math.trunc((s.openWeight || 0)))), 40, 900);
            var ringWeight = clampIntV3(((s.ringWeight === undefined) ? 240 : cleanZero(Math.trunc((s.ringWeight || 0)))), 20, 800);
            var airNoise = clampIntV3(((s.airNoise === undefined) ? 40 : cleanZero(Math.trunc((s.airNoise || 0)))), 0, 900);
            var envDropPct = clampIntV3((s.envDropPct || 0), 0, 85);
            var out = [];
            var ph24 = 0;
            var phOpen24 = 0;
            var phRing24 = 0;
            var rng = 2246822519;
            for (var b = 0; b < nSlabs; b++) {
              var slab = new Int16Array(slabLen);
              var prog1000 = ((nSlabs > 1) ? truncDivV3((b * 1000), (nSlabs - 1)) : 0);
              var curSagC = ((b >= cleanZero(Math.trunc((nSlabs) / 2))) ? cleanZero(Math.trunc(((endSagCentsT * (prog1000 - 500))) / 500)) : 0);
              var curFreqT = Math.max(600, cleanZero(Math.trunc(((baseFreqT * (12000 + cleanZero(Math.trunc(((curSagC * 693)) / 1000))))) / 12000)));
              var ampScale10 = (1024 - cleanZero(Math.trunc((((1024 * envDropPct) * prog1000)) / 100000)));
              var inc24 = Math.max(1024, truncDivV3((curFreqT * 16777216), (sr * 10)));
              var openMult = Math.max(2, truncDivV3((7800 + cleanZero(Math.trunc((curFreqT) / 2))), curFreqT));
              var ringMult = Math.max(5, truncDivV3((29000 + cleanZero(Math.trunc((curFreqT) / 2))), curFreqT));
              for (var i = 0; i < slabLen; i++) {
                var p14 = ((((ph24) >>> 0) >>> (10)) & 16383);
                var h1 = sin16384Q10Vc(p14);
                var h2 = sin16384Q10Vc(((p14 * 2) & 16383));
                var hOpen = sin16384Q10Vc(((((phOpen24) >>> 0) >>> (10)) & 16383));
                var hRing = sin16384Q10Vc(((((phRing24) >>> 0) >>> (10)) & 16383));
                rng = (((Math.imul(rng, 1664525) + 1013904223)) >>> 0);
                var hiss = ((((((rng) >>> 0) >>> (16)) & 1023) - 512) - (((((rng) >>> 0) >>> (6)) & 1023) - 512));
                var mixQ10 = cleanZero(Math.trunc(((((((h1 * 620) + (h2 * 240)) + (hOpen * openWeight)) + (hRing * ringWeight)) + cleanZero(Math.trunc(((hiss * airNoise)) / 2)))) / 1400));
                var scaled16 = clampIntV3((floorDivPow2V3((mixQ10 * ampScale10), 1024) * 14), (-32767), 32767);
                slab[i] = scaled16;
                ph24 = ((ph24 + inc24) & 16777215);
                phOpen24 = ((phOpen24 + (inc24 * openMult)) & 16777215);
                phRing24 = ((phRing24 + (inc24 * ringMult)) & 16777215);
              }
              out.push({ "slab16": slab, "timeMs": (truncDivV3(((b * slabLen) * 1000), sr) + 20) });
            }
            return out;
          }
          function verifyCompiledBrick() {
            for (var idx = 0; idx < VC1_SPAN; idx++) {
              var code = (VC1_BASE + idx);
              var dec = decodeVc12(code);
              if (!(((dec.code === code) && (encodeVc12(dec) === code)))) return false;
            }
            for (var p = 0; p < VC_PRESETS_6.length; p++) {
              var pCode = encodeVc12(VC_PRESETS_6[p].spec);
              var hx = packPatchHex(pCode);
              var clean = unpackPatchHex(hx);
              if (!(((((clean.ok === 1) && (clean.valid === 1)) && (clean.healed === 0)) && (clean.code === pCode)))) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) {
                raw4[b] = (parseInt(hx.slice((3 + (b * 2)), (5 + (b * 2))), 16) & 255);
              }
              for (var bit = 0; bit < 32; bit++) {
                var bi = (((bit) >>> 0) >>> (3));
                var m = (((1) | 0) << ((7 - (bit & 7))));
                raw4[bi] = (raw4[bi] ^ m);
                var badHex = (((("VC1" + byteToHex2Vc(raw4[0])) + byteToHex2Vc(raw4[1])) + byteToHex2Vc(raw4[2])) + byteToHex2Vc(raw4[3]));
                raw4[bi] = (raw4[bi] ^ m);
                var healed = unpackPatchHex(badHex);
                if (!((((((healed.ok === 1) && (healed.valid === 1)) && (healed.healed === 1)) && (healed.flippedBit === bit)) && (healed.code === pCode)))) return false;
              }
            }
            var testFreqs = [1100, 2200, 4400];
            for (var tf = 0; tf < testFreqs.length; tf++) {
              var wantF = testFreqs[tf];
              var demoSlabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": wantF, "slabCount": 1 });
              var detRes = detectPitchAmdfInt16(demoSlabs[0].slab16, 48000, 80);
              if (!((detRes.voiced === 1))) return false;
              var errC = computeSignedCentOffsetTenths(detRes.freqTenths, wantF, false);
              if (!((Math.abs(errC.centsTenths) <= 25))) return false;
            }
            var octFold = computeSignedCentOffsetTenths(1100, 2200, true);
            if (!(((octFold.centsTenths === 0) && (octFold.octaveShift === (-1))))) return false;
            var vcStudio = encodeVc12(VC_PRESETS_6[1].spec);
            var schShow = resolveDojoBarMixSchedule(vcStudio, 0);
            var schEcho = resolveDojoBarMixSchedule(vcStudio, 2);
            if (!((((((schShow.phase === "show") && (schShow.micListenOpen === 0)) && (schEcho.phase === "echo")) && (schEcho.micListenOpen === 1)) && (schEcho.leadVoxMixPct === 0)))) return false;
            var shortSlabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": 2160, "slabCount": 2, "openWeight": 90 });
            var uncalRes = evaluatePhraseTake({ "vcCode12": vcStudio, "slabs": shortSlabs, "targetNotes": [{ "startMs": 0, "endMs": 800, "freqTenths": 2200 }], "targetVowel": "ahh", "baseline": null });
            if (!((((uncalRes.voiced === 1) && (uncalRes.postureAbstained === 1)) && (uncalRes.cueId !== "open_jaw_wider")))) return false;
            var calSlabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": 1470, "slabCount": 10, "openWeight": 620, "ringWeight": 240 });
            var rawCalSlabs = [];
            for (var ci = 0; ci < calSlabs.length; ci++) {
              rawCalSlabs.push(calSlabs[ci].slab16);
            }
            var baseDatum = calibrateVoiceBaseline(rawCalSlabs, 48000);
            if (!(((baseDatum.calibrated === 1) && (baseDatum.openBps >= 2200)))) return false;
            var take1Slabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": 2158, "slabCount": 10, "openWeight": 80, "ringWeight": 160 });
            var take1 = evaluatePhraseTake({ "vcCode12": vcStudio, "slabs": take1Slabs, "targetNotes": [{ "startMs": 0, "endMs": 900, "freqTenths": 2200 }], "targetVowel": "ahh", "baseline": baseDatum });
            if (!(((((take1.voiced === 1) && (take1.observabilityMask4 === 15)) && (take1.cueId === "open_jaw_wider")) && (take1.postureAbstained === 0)))) return false;
            var take2Slabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": 2200, "slabCount": 10, "openWeight": 620, "ringWeight": 250 });
            var take2 = evaluatePhraseTake({ "vcCode12": vcStudio, "slabs": take2Slabs, "targetNotes": [{ "startMs": 0, "endMs": 900, "freqTenths": 2200 }], "targetVowel": "ahh", "baseline": baseDatum, "prevTake": take1 });
            if (!((((((take2.voiced === 1) && take2.delta) && (take2.delta.dScoreBps > 0)) && (take2.delta.improvedPitch === 1)) && (take2.delta.improvedOpenness === 1)))) return false;
            var sagSlabs = synthesizeDemoVoiceSlabsInt16({ "freqTenths": 2200, "slabCount": 12, "endSagCentsTenths": (-520), "envDropPct": 68 });
            var sagTake = evaluatePhraseTake({ "vcCode12": vcStudio, "slabs": sagSlabs, "targetNotes": [{ "startMs": 0, "endMs": 1200, "freqTenths": 2200 }], "targetVowel": "ahh", "baseline": baseDatum });
            if (!((sagTake.cueId === "diaphragm_breath_support"))) return false;
            var keyRec = recommendTonicForVocalRange(980, 2470, 165);
            if (!(((keyRec.recommendedTonicHz < 165) && (keyRec.semitoneShift < 0)))) return false;
            var badCode = false;
            try {
              encodeVc12(77824);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeVcPrimary((-1 * 0));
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
            VC1_BASE: VC1_BASE,
            VC1_SPAN: VC1_SPAN,
            VC1_LIMIT: VC1_LIMIT,
            LATENCY_MS_8: LATENCY_MS_8,
            STUDIO_TONICS_17: STUDIO_TONICS_17,
            VC_PRESETS_6: VC_PRESETS_6,
            encodeVc12: encodeVc12,
            decodeVc12: decodeVc12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            resolveDojoBarMixSchedule: resolveDojoBarMixSchedule,
            computeSignedCentOffsetTenths: computeSignedCentOffsetTenths,
            detectPitchAmdfInt16: detectPitchAmdfInt16,
            createPostureSvfState: createPostureSvfState,
            probeVocalPostureInt16: probeVocalPostureInt16,
            calibrateVoiceBaseline: calibrateVoiceBaseline,
            recommendTonicForVocalRange: recommendTonicForVocalRange,
            evaluatePhraseTake: evaluatePhraseTake,
            synthesizeDemoVoiceSlabsInt16: synthesizeDemoVoiceSlabsInt16
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeVc12,
            decode: decodeVcPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_vocal_coach);
    })();

    return DQF;
  }

  install_music_vocal_coach._dqfInstallId = "install_music_vocal_coach";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_vocal_coach);
  }
  if (root && root.DQF) {
    root.DQF.install_music_vocal_coach = install_music_vocal_coach;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_vocal_coach: install_music_vocal_coach };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
