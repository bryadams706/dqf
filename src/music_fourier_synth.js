/* @dqf-generated-from src/dqf/music_fourier_synth.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_fourier_synth.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_fourier_synth.cart.dqf
 * Bricks (2): dqf.fourier_synth, dqf.voice_foundry
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_fourier_synth(DQF) {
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
      var FS1_PRESETS = [
      {
            "id": "fs_1990_paf_woody_guitar",
            "title": "Ideal Perfect Unified Guitar (0 Drift / 0 Phase Hash Datum)",
            "label": "Ideal Perfect Unified Guitar (0 Drift / 0 Phase Hash Datum)",
            "spec": {
                  "voiceFamily": 0,
                  "bwSpread": 0,
                  "stiffnessMode": 0,
                  "attackEdge": 2,
                  "harmTilt": 0,
                  "nttRoomEnable": 0
            }
      },
      {
            "id": "fs_1990_clean_bell_neck",
            "title": "Ideal Neck+Mid Glassy Chime Guitar",
            "label": "Ideal Neck+Mid Glassy Chime Guitar",
            "spec": {
                  "voiceFamily": 1,
                  "bwSpread": 0,
                  "stiffnessMode": 0,
                  "attackEdge": 1,
                  "harmTilt": 0,
                  "nttRoomEnable": 0
            }
      },
      {
            "id": "fs_1990_sitka_acoustic",
            "title": "Fourier 3-Stage IFFT Sitka Steel Acoustic + NTT Wood",
            "label": "Fourier 3-Stage IFFT Sitka Steel Acoustic + NTT Wood",
            "spec": {
                  "voiceFamily": 3,
                  "bwSpread": 2,
                  "stiffnessMode": 1,
                  "attackEdge": 2,
                  "harmTilt": 2,
                  "nttRoomEnable": 1
            }
      },
      {
            "id": "fs_1990_picked_svt_bass",
            "title": "Fourier 3-Stage IFFT Picked Drop-Tuned SVT Bass",
            "label": "Fourier 3-Stage IFFT Picked Drop-Tuned SVT Bass",
            "spec": {
                  "voiceFamily": 4,
                  "bwSpread": 0,
                  "stiffnessMode": 0,
                  "attackEdge": 3,
                  "harmTilt": 1,
                  "nttRoomEnable": 0
            }
      }
];
      var FS1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 94208, "max": 98303}, "voiceFamily": {"kind": "int", "min": 0, "max": 7}, "bwSpread": {"kind": "int", "min": 0, "max": 3}, "stiffnessMode": {"kind": "int", "min": 0, "max": 3}, "attackEdge": {"kind": "int", "min": 0, "max": 3}, "harmTilt": {"kind": "int", "min": 0, "max": 3}, "nttRoomEnable": {"kind": "int", "min": 0, "max": 1}};
      var FS1_UI_SPEC = {
      "socketKind": "pcm_source_int24",
      "patchPrefix": "FS1",
      "controls": [
            {
                  "key": "voiceFamily",
                  "label": "Spectral Voice Family",
                  "kind": "select",
                  "min": 0,
                  "max": 7,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Electric Guitar PAF"
                        ],
                        [
                              1,
                              "1: Clean Neck Single-Coil"
                        ],
                        [
                              2,
                              "2: Tight Palm-Mute Chug"
                        ],
                        [
                              3,
                              "3: Sitka Acoustic Steel"
                        ],
                        [
                              4,
                              "4: Picked SVT Electric Bass"
                        ],
                        [
                              5,
                              "5: Drum Shell Bessel Modal"
                        ],
                        [
                              6,
                              "6: B20 Bronze Cymbal Plate"
                        ],
                        [
                              7,
                              "7: Drawbar Organ & Choir"
                        ]
                  ]
            },
            {
                  "key": "bwSpread",
                  "label": "PADsynth Micro-Spread",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Locked Crystal"
                        ],
                        [
                              1,
                              "1: Tight Wire (+-2c)"
                        ],
                        [
                              2,
                              "2: Natural String (+-5c)"
                        ],
                        [
                              3,
                              "3: Sympathetic Ensemble"
                        ]
                  ]
            },
            {
                  "key": "stiffnessMode",
                  "label": "Core Stiffness Dispersion",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Pure Harmonic"
                        ],
                        [
                              1,
                              "1: Nickel-Wound Core"
                        ],
                        [
                              2,
                              "2: Heavy Baritone Wire"
                        ],
                        [
                              3,
                              "3: Plate/Shell Eigenmodes"
                        ]
                  ]
            },
            {
                  "key": "attackEdge",
                  "label": "Pick & Chug Articulation",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Soft Finger/Legato"
                        ],
                        [
                              1,
                              "1: Warm Rounded Pick"
                        ],
                        [
                              2,
                              "2: Crisp 73-mil Tortex"
                        ],
                        [
                              3,
                              "3: Sharp 114-mil Tight Chug"
                        ]
                  ]
            },
            {
                  "key": "harmTilt",
                  "label": "Warmth & Wood Layer",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Crystal Ideal Clean DI"
                        ],
                        [
                              1,
                              "1: Balanced Alder + H2"
                        ],
                        [
                              2,
                              "2: Mahogany + Triode H2"
                        ],
                        [
                              3,
                              "3: Thick Analog Tape Glow"
                        ]
                  ]
            },
            {
                  "key": "nttRoomEnable",
                  "label": "Line-5 Proth NTT Wood",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Dry Direct"
                        ],
                        [
                              1,
                              "1: Exact NTT Early Wood"
                        ]
                  ]
            }
      ],
      "title": "FS1 Cyclotomic Fourier PADsynth"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.fourier_synth",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Pure-integer DQF Cyclotomic Q(zeta_8) Radix-2/Radix-8 FFT/IFFT, Rosetta Line-5 Proth Number-Theoretic Transform (NTT mod 15*2^27+1), and phase-coherent PADsynth spectral synthesizer across 8 studio instrument families (FS1 94208..98303).",
          in: "12-bit FS1 spectral descriptor { voiceFamily: 0..7, bwSpread: 0..3, stiffnessMode: 0..3, attackEdge: 0..3, harmTilt: 0..3, nttRoomEnable: 0..1 } or FS1 hex",
          out: "FS1 Chiral16 self-healing patch code + 48 kHz 24-bit zero-echo IFFT/NTT synthesized PCM buffers",
          rosettaRef: ["KERNEL", "L01", "L04_EXT_PROTH_Z2", "S17", "S23", "S27", "S35", "S36"],
          patch: {"prefix": "FS1", "base": 94208, "span": 4096, "fields": [["voiceFamily", 3], ["bwSpread", 2], ["stiffnessMode", 2], ["attackEdge", 2], ["harmTilt", 2], ["nttRoomEnable", 1]]},
          guards: ["Bootstrap all dyadic FFT/IFFT twiddles strictly via Rosetta [KERNEL] P0 (zeta_8) and [S36] Tsirelson_L02 half-angle isqrt53 with 0 continuous trig and 0 floats.", "Verify Rosetta Line-5 Proth NTT norm N(62493, 30758) == 15*2^27 + 1, [L04_EXT_PROTH_Z2] sqrt(2) mod P tap, and 0-LSB exact INTT(NTT(x)) == x identity.", "Keep low fundamentals (< 380 Hz) single-bin pitch-locked while spreading upper partials via [S17] Weyl(-1,1) phase-coherent dual-IFFT envelopes."]
        },
        uiSpec: FS1_UI_SPEC,
        datum: function () { return {"voiceFamily": 0, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": 2, "harmTilt": 0, "nttRoomEnable": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var SAMPLE_RATE = 48000;
          var FULL_SCALE_24 = 8388607;
          var VF1_BASE = 98304;
          var VF1_SPAN = 4096;
          var ONE_Q20 = 1048576;
          var Q22_ONE = 4194304;
          var Q24_BOOT = 16777216;
          var NTT_TRACK_A = 62493;
          var NTT_TRACK_B = 30758;
          var NTT_PRIME = 2013265921;
          var NTT_K_ODD = 15;
          var NTT_TWO_EXP = 27;
          var SINGLE_N = 2048;
          var SINGLE_HALF = 1024;
          var PAD_N = 16384;
          var PAD_HALF = 8192;
          var VF_PRESETS_6 = [{"id": "vf_neutral_datum", "title": "Neutral 0-LSB Studio Datum (Bypass)", "spec": {"evenOddMode": 1, "combFocus": 1, "harmonicDecay": 1, "scoopCenter": 1, "scoopDepth": 1, "eqTilt": 1}}, {"id": "vf_warm_triode_wood", "title": "Warm H2 Triode Octave & Ribbon Silk", "spec": {"evenOddMode": 2, "combFocus": 1, "harmonicDecay": 2, "scoopCenter": 1, "scoopDepth": 1, "eqTilt": 2}}, {"id": "vf_tight_rock_scoop", "title": "Tight 520 Hz 4x12 Rock Wall Scoop", "spec": {"evenOddMode": 2, "combFocus": 3, "harmonicDecay": 1, "scoopCenter": 1, "scoopDepth": 2, "eqTilt": 0}}, {"id": "vf_deep_metal_contour", "title": "Deep 780 Hz Heavy Chug V-Scoop", "spec": {"evenOddMode": 1, "combFocus": 3, "harmonicDecay": 0, "scoopCenter": 2, "scoopDepth": 3, "eqTilt": 3}}, {"id": "vf_singing_vocal_lead", "title": "Singing Octave-Bloom Lead Mid Bark", "spec": {"evenOddMode": 3, "combFocus": 2, "harmonicDecay": 2, "scoopCenter": 0, "scoopDepth": 0, "eqTilt": 2}}, {"id": "vf_vocal_pocket_carve", "title": "1150 Hz Vocal-Pocket Rhythm Carve", "spec": {"evenOddMode": 1, "combFocus": 0, "harmonicDecay": 1, "scoopCenter": 3, "scoopDepth": 2, "eqTilt": 1}}];
          var GTR_PAF_HARM32_Q14 = new Int16Array([16384, 12964, 9270, 4822, 4316, 4277, 1810, 2713, 1462, 2183, 852, 1825, 945, 569, 877, 608, 365, 613, 555, 451, 412, 280, 691, 255, 223, 207, 556, 317, 411, 230, 238, 186]);
          var GTR_CLEAN_HARM32_Q14 = new Int16Array([16384, 14120, 10680, 6120, 5840, 4920, 3180, 1420, 2890, 2410, 1980, 1120, 2140, 1680, 1390, 820, 1460, 1180, 940, 640, 980, 760, 610, 420, 540, 430, 360, 280, 310, 240, 190, 150]);
          var GTR_PALM_HARM32_Q14 = new Int16Array([16384, 14680, 10240, 7180, 4320, 2640, 1580, 1120, 740, 520, 360, 290, 210, 160, 120, 96, 72, 56, 44, 34, 26, 20, 16, 12, 10, 8, 6, 5, 4, 3, 2, 2]);
          var ACOUSTIC_SITKA_HARM32_Q14 = new Int16Array([16384, 8305, 5488, 4930, 619, 1652, 1729, 1691, 1172, 906, 440, 1296, 645, 744, 705, 625, 265, 429, 363, 320, 316, 305, 168, 426, 248, 361, 246, 253, 193, 161, 107, 162]);
          var BASS_PICKED_HARM32_Q14 = new Int16Array([16384, 10065, 6866, 6216, 1969, 1840, 2276, 1920, 1737, 1739, 1211, 797, 860, 999, 857, 940, 1314, 1494, 820, 782, 908, 1125, 769, 553, 568, 629, 968, 389, 397, 453, 558, 446]);
          var ORGAN_CHOIR_HARM32_Q14 = new Int16Array([16384, 15200, 11800, 12900, 3200, 8600, 2100, 7400, 1800, 3400, 1200, 4200, 900, 1400, 760, 2800, 520, 680, 420, 920, 340, 410, 280, 740, 210, 180, 160, 220, 130, 110, 90, 140]);
          var DRUM_BESSEL_MODES16 = [[1, 1, 16384], [51, 32, 9840], [137, 64, 7120], [147, 64, 6280], [85, 32, 4640], [187, 64, 3820], [101, 32, 3140], [7, 2, 2480], [115, 32, 2120], [249, 64, 1740], [65, 16, 1420], [133, 32, 1180], [287, 64, 940], [153, 32, 740], [41, 8, 580], [349, 64, 440]];
          var CYMBAL_CHLADNI_MODES24 = [[1000, 4800], [1414, 6400], [1739, 8200], [2183, 10800], [2531, 13200], [3194, 15200], [3763, 16384], [4359, 16100], [4987, 15600], [5641, 15100], [6329, 14500], [7043, 13900], [7789, 13200], [8563, 12500], [9367, 11800], [10199, 11000], [11057, 10200], [11943, 9400], [12859, 8600], [13801, 7800], [14773, 7000], [15771, 6200], [16799, 5400], [17853, 4600]];
          var DYADIC_COS_Q24 = new Int32Array([0]);
          var DYADIC_SIN_Q24 = new Int32Array([0]);
          var STUDIO_WOOD_ROOM64_Q14 = new Int32Array([0]);
          var PROTH_TAP = {"genA": 0, "root27": 0, "invRoot27": 0, "zeta8Mod": 0, "imagMod": 0, "minusOneMod": 0, "sqrt2Mod": 0};
          var FS_RUNTIME_STATE = {"p0InvSqrt2Q22": 0, "twiddleCache": null, "padTableCache": null, "padTableKeys": null, "vocalGlottalCache4": null, "drumModalCache3": null};
          var rawFS1Codec = DQF.createXx1Codec({
            prefix: "FS1",
            base: 94208,
            span: 4096,
            xorMask16: 41789,
            fields: [["voiceFamily", 3], ["bwSpread", 2], ["stiffnessMode", 2], ["attackEdge", 2], ["harmTilt", 2], ["nttRoomEnable", 1]],
            defaults: {"voiceFamily": 0, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": 2, "harmTilt": 0, "nttRoomEnable": 0},
            presets: FS1_PRESETS
          });
          function encodeFS1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "FS1.encode");
              if (n < 94208 || n > 98303) {
                throw new RangeError("FS1.encode: code " + n + " outside [94208..98303] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawFS1Codec.encode(FS1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("FS1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.fourier_synth", input, "FS1_SPEC", FS1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawFS1Codec.encode(input);
          }
          function unpackAndHealFS1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("FS1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "FS1" || trimmed.length !== 11) {
              throw new RangeError("FS1.unpackAndHealPatchHex: invalid FS1 prefix or frame length (CLASS-35/39).");
            }
            return rawFS1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeFS1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealFS1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "FS1.decode");
            if (c < 94208 || c > 98303) {
              throw new RangeError("FS1.decode: code " + c + " outside [94208..98303] (CLASS-35).");
            }
            return rawFS1Codec.decode(c);
          }
          function packFS1HexStrict(specOrCode) {
            return rawFS1Codec.packPatchHex(encodeFS1Strict(specOrCode));
          }
          function encodeFs12(specOrCode) {
            /* @dqf:L230 [= MESH] */
            return encodeFS1Strict(specOrCode);
          }
          function decodeFs12(codeOrHex) {
            /* @dqf:L236 [= MESH] */
            return decodeFS1Strict(codeOrHex);
          }
          function normalizeVfSpec(raw) {
            /* @dqf:L242 [= MESH] */
            var s = (raw || {});
            return { "evenOddMode": clampIntV3(((s.evenOddMode === undefined) ? 1 : cleanZero(Math.trunc(s.evenOddMode))), 0, 3), "combFocus": clampIntV3(((s.combFocus === undefined) ? 1 : cleanZero(Math.trunc(s.combFocus))), 0, 3), "harmonicDecay": clampIntV3(((s.harmonicDecay === undefined) ? 1 : cleanZero(Math.trunc(s.harmonicDecay))), 0, 3), "scoopCenter": clampIntV3(((s.scoopCenter === undefined) ? 1 : cleanZero(Math.trunc(s.scoopCenter))), 0, 3), "scoopDepth": clampIntV3(((s.scoopDepth === undefined) ? 1 : cleanZero(Math.trunc(s.scoopDepth))), 0, 3), "eqTilt": clampIntV3(((s.eqTilt === undefined) ? 1 : cleanZero(Math.trunc(s.eqTilt))), 0, 3) };
          }
          function isNeutralVfSpec(raw) {
            /* @dqf:L256 [= MESH] */
            if ((!raw)) {
              return true;
            }
            var s = normalizeVfSpec(raw);
            return ((((((s.evenOddMode === 1) && (s.combFocus === 1)) && (s.harmonicDecay === 1)) && (s.scoopCenter === 1)) && (s.scoopDepth === 1)) && (s.eqTilt === 1));
          }
          function roundIsqrt53Fs(xIn) {
            /* @dqf:L269 [= MESH] */
            var x = ((xIn <= 0) ? 0 : cleanZero(Math.trunc(xIn)));
            if ((x === 0)) {
              return 0;
            }
            var r = z2Port.ops.isqrt53(x);
            if (((x - (r * r)) > r)) {
              r = (r + 1);
            }
            return r;
          }
          function divRoundSymFs(val, scale) {
            /* @dqf:L281 [= MESH] */
            var half = cleanZero(Math.trunc((scale) / 2));
            if ((val >= 0)) {
              return cleanZero(truncDivV3((val + half), scale));
            }
            return cleanZero((-truncDivV3(((-val) + half), scale)));
          }
          function phiCarryDivInto(rawProduct, scalePow2, remArr, remSlot) {
            /* @dqf:L291 [? DAMPER] */
            var acc = (rawProduct + remArr[remSlot]);
            var rem = euclidModV3(acc, scalePow2);
            remArr[remSlot] = cleanZero(rem);
            var out = truncDivV3((acc - rem), scalePow2);
            return cleanZero(out);
          }
          function mulModP(aIn, bIn) {
            /* @dqf:L301 [= MESH] */
            var a = euclidModV3(aIn, NTT_PRIME);
            var b = euclidModV3(bIn, NTT_PRIME);
            var aHi = cleanZero(Math.trunc((a) / 32768));
            var aLo = (a - (aHi * 32768));
            var hiTerm = ((aHi * b) % NTT_PRIME);
            return cleanZero((((hiTerm * 32768) + (aLo * b)) % NTT_PRIME));
          }
          function modPowP(baseIn, expIn) {
            /* @dqf:L312 [= MESH] */
            var res = 1;
            var b = euclidModV3(baseIn, NTT_PRIME);
            var e = Math.max(0, cleanZero(Math.trunc((expIn || 0))));
            var _wbCap_1 = 64, _wbCnt_1 = 0;
            while ((e > 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if (((e & 1) !== 0)) {
                res = mulModP(res, b);
              }
              b = mulModP(b, b);
              e = cleanZero(Math.trunc((e) / 2));
            }
            return res;
          }
          function initProthQzeta8TapFs(frameIn) {
            /* @dqf:L328 [= MESH] */
            var halfOrder = cleanZero(Math.trunc(((NTT_PRIME - 1)) / 2));
            var genA = 2;
            var _wbCap_2 = 100, _wbCnt_2 = 0;
            while ((genA < 97)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              if ((modPowP(genA, halfOrder) === (NTT_PRIME - 1))) {
                break;
              }
              genA = (genA + 1);
            }
            var x0 = modPowP(genA, NTT_K_ODD);
            var x24 = modPowP(x0, 16777216);
            var x25 = modPowP(x0, 33554432);
            var x26 = modPowP(x0, 67108864);
            var sqrt2Mod = mulModP(x24, (((1 + NTT_PRIME) - x25) % NTT_PRIME));
            return { "genA": genA, "root27": x0, "invRoot27": modPowP(x0, (NTT_PRIME - 2)), "zeta8Mod": x24, "imagMod": x25, "minusOneMod": x26, "sqrt2Mod": sqrt2Mod };
          }
          function getTwiddlePlan(nIn) {
            /* @dqf:L355 [= MESH] */
            var n = cleanZero(Math.trunc((nIn || 1024)));
            if ((((n < 4) || ((n & (n - 1)) !== 0)) || (n > 32768))) {
              throw new RangeError(("dqf.fourier_synth: FFT size must be power of 2 in [4..32768], got " + String(n)));
            }
            var cache = FS_RUNTIME_STATE.twiddleCache;
            var nKey = String(n);
            if (cache[nKey]) {
              return cache[nKey];
            }
            var logN = 0;
            var tmp = n;
            var _wbCap_3 = 32, _wbCnt_3 = 0;
            while ((tmp > 1)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              tmp = cleanZero(Math.trunc((tmp) / 2));
              logN = (logN + 1);
            }
            var bitRev = new Int32Array(n);
            for (var i = 0; i < n; i++) {
              var rev = 0;
              var x = i;
              for (var b = 0; b < logN; b++) {
                rev = ((((rev) | 0) << (1)) | (x & 1));
                x = (((x) >>> 0) >>> (1));
              }
              bitRev[i] = rev;
            }
            var halfN = cleanZero(Math.trunc((n) / 2));
            var cos24 = new Int32Array(halfN);
            var sin24 = new Int32Array(halfN);
            cos24[0] = Q24_BOOT;
            sin24[0] = 0;
            if ((n >= 4)) {
              var qIdx = cleanZero(Math.trunc((n) / 4));
              cos24[qIdx] = 0;
              sin24[qIdx] = Q24_BOOT;
            }
            if ((n >= 8)) {
              var eIdx = cleanZero(Math.trunc((n) / 8));
              cos24[eIdx] = DYADIC_COS_Q24[3];
              sin24[eIdx] = DYADIC_SIN_Q24[3];
              cos24[(3 * eIdx)] = (-DYADIC_COS_Q24[3]);
              sin24[(3 * eIdx)] = DYADIC_SIN_Q24[3];
            }
            for (var level = 4; level <= logN; level++) {
              var stride = truncDivV3(n, (((1) | 0) << ((level - 1))));
              var halfStride = cleanZero(Math.trunc((stride) / 2));
              var gC = DYADIC_COS_Q24[level];
              var gS = DYADIC_SIN_Q24[level];
              for (var base = 0; base < halfN; base += stride) {
                var c0 = cos24[base];
                var s0 = sin24[base];
                cos24[(base + halfStride)] = divRoundSymFs(((c0 * gC) - (s0 * gS)), Q24_BOOT);
                sin24[(base + halfStride)] = divRoundSymFs(((c0 * gS) + (s0 * gC)), Q24_BOOT);
              }
            }
            var cosQ22 = new Int32Array(halfN);
            var sinQ22 = new Int32Array(halfN);
            for (var k = 0; k < halfN; k++) {
              cosQ22[k] = divRoundSymFs(cos24[k], 4);
              sinQ22[k] = divRoundSymFs(sin24[k], 4);
            }
            var plan = { "n": n, "logN": logN, "halfN": halfN, "bitRev": bitRev, "cosQ22": cosQ22, "sinQ22": sinQ22, "nttFwd": null, "nttInv": null, "nttInvN": 0 };
            cache[nKey] = plan;
            return plan;
          }
          function transformComplexQ22Into(reArr, imArr, inverseFlag, scaleByN) {
            /* @dqf:L438 [= MESH] */
            var n = reArr.length;
            var plan = getTwiddlePlan(n);
            var bitRev = plan.bitRev;
            var cosQ22 = plan.cosQ22;
            var sinQ22 = plan.sinQ22;
            var isInv = Boolean(inverseFlag);
            var p0InvSqrt2 = FS_RUNTIME_STATE.p0InvSqrt2Q22;
            for (var i = 0; i < n; i++) {
              var j = bitRev[i];
              if ((j > i)) {
                var tr0 = reArr[i];
                reArr[i] = reArr[j];
                reArr[j] = tr0;
                var ti0 = imArr[i];
                imArr[i] = imArr[j];
                imArr[j] = ti0;
              }
            }
            for (var b2 = 0; b2 < n; b2 += 2) {
              var uR2 = reArr[b2];
              var uI2 = imArr[b2];
              var vR2 = reArr[(b2 + 1)];
              var vI2 = imArr[(b2 + 1)];
              reArr[b2] = (uR2 + vR2);
              imArr[b2] = (uI2 + vI2);
              reArr[(b2 + 1)] = (uR2 - vR2);
              imArr[(b2 + 1)] = (uI2 - vI2);
            }
            if ((n >= 4)) {
              for (var b4 = 0; b4 < n; b4 += 4) {
                var u0R = reArr[b4];
                var u0I = imArr[b4];
                var v0R = reArr[(b4 + 2)];
                var v0I = imArr[(b4 + 2)];
                reArr[b4] = (u0R + v0R);
                imArr[b4] = (u0I + v0I);
                reArr[(b4 + 2)] = (u0R - v0R);
                imArr[(b4 + 2)] = (u0I - v0I);
                var u1R = reArr[(b4 + 1)];
                var u1I = imArr[(b4 + 1)];
                var v1R = reArr[(b4 + 3)];
                var v1I = imArr[(b4 + 3)];
                var t1R = (isInv ? (-v1I) : v1I);
                var t1I = (isInv ? v1R : (-v1R));
                reArr[(b4 + 1)] = (u1R + t1R);
                imArr[(b4 + 1)] = (u1I + t1I);
                reArr[(b4 + 3)] = (u1R - t1R);
                imArr[(b4 + 3)] = (u1I - t1I);
              }
            }
            if ((n >= 8)) {
              for (var b8 = 0; b8 < n; b8 += 8) {
                var a0R = reArr[b8];
                var a0I = imArr[b8];
                var c0R = reArr[(b8 + 4)];
                var c0I = imArr[(b8 + 4)];
                reArr[b8] = (a0R + c0R);
                imArr[b8] = (a0I + c0I);
                reArr[(b8 + 4)] = (a0R - c0R);
                imArr[(b8 + 4)] = (a0I - c0I);
                var a1R = reArr[(b8 + 1)];
                var a1I = imArr[(b8 + 1)];
                var c1R = reArr[(b8 + 5)];
                var c1I = imArr[(b8 + 5)];
                var p1R = (isInv ? divRoundSymFs(((c1R - c1I) * p0InvSqrt2), Q22_ONE) : divRoundSymFs(((c1R + c1I) * p0InvSqrt2), Q22_ONE));
                var p1I = (isInv ? divRoundSymFs(((c1R + c1I) * p0InvSqrt2), Q22_ONE) : divRoundSymFs(((c1I - c1R) * p0InvSqrt2), Q22_ONE));
                reArr[(b8 + 1)] = (a1R + p1R);
                imArr[(b8 + 1)] = (a1I + p1I);
                reArr[(b8 + 5)] = (a1R - p1R);
                imArr[(b8 + 5)] = (a1I - p1I);
                var a2R = reArr[(b8 + 2)];
                var a2I = imArr[(b8 + 2)];
                var c2R = reArr[(b8 + 6)];
                var c2I = imArr[(b8 + 6)];
                var p2R = (isInv ? (-c2I) : c2I);
                var p2I = (isInv ? c2R : (-c2R));
                reArr[(b8 + 2)] = (a2R + p2R);
                imArr[(b8 + 2)] = (a2I + p2I);
                reArr[(b8 + 6)] = (a2R - p2R);
                imArr[(b8 + 6)] = (a2I - p2I);
                var a3R = reArr[(b8 + 3)];
                var a3I = imArr[(b8 + 3)];
                var c3R = reArr[(b8 + 7)];
                var c3I = imArr[(b8 + 7)];
                var p3R = (isInv ? divRoundSymFs((((-c3R) - c3I) * p0InvSqrt2), Q22_ONE) : divRoundSymFs(((c3I - c3R) * p0InvSqrt2), Q22_ONE));
                var p3I = (isInv ? divRoundSymFs(((c3R - c3I) * p0InvSqrt2), Q22_ONE) : divRoundSymFs((((-c3R) - c3I) * p0InvSqrt2), Q22_ONE));
                reArr[(b8 + 3)] = (a3R + p3R);
                imArr[(b8 + 3)] = (a3I + p3I);
                reArr[(b8 + 7)] = (a3R - p3R);
                imArr[(b8 + 7)] = (a3I - p3I);
              }
            }
            var len = 16;
            var _wbCap_4 = 24, _wbCnt_4 = 0;
            while ((len <= n)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var halfLen = (((len) >>> 0) >>> (1));
              var twStep = truncDivV3(n, len);
              for (var base = 0; base < n; base += len) {
                var u0r = reArr[base];
                var u0i = imArr[base];
                var v0r = reArr[(base + halfLen)];
                var v0i = imArr[(base + halfLen)];
                reArr[base] = (u0r + v0r);
                imArr[base] = (u0i + v0i);
                reArr[(base + halfLen)] = (u0r - v0r);
                imArr[(base + halfLen)] = (u0i - v0i);
                for (var m = 1; m < halfLen; m++) {
                  var twIdx = (m * twStep);
                  var wR = cosQ22[twIdx];
                  var wI = (isInv ? sinQ22[twIdx] : (-sinQ22[twIdx]));
                  var idxU = (base + m);
                  var idxV = (idxU + halfLen);
                  var uR = reArr[idxU];
                  var uI = imArr[idxU];
                  var vR = reArr[idxV];
                  var vI = imArr[idxV];
                  var tR = divRoundSymFs(((vR * wR) - (vI * wI)), Q22_ONE);
                  var tI = divRoundSymFs(((vR * wI) + (vI * wR)), Q22_ONE);
                  reArr[idxU] = (uR + tR);
                  imArr[idxU] = (uI + tI);
                  reArr[idxV] = (uR - tR);
                  imArr[idxV] = (uI - tI);
                }
              }
              len = (len * 2);
            }
            if (scaleByN) {
              for (var s = 0; s < n; s++) {
                reArr[s] = divRoundSymFs(reArr[s], n);
                imArr[s] = divRoundSymFs(imArr[s], n);
              }
            }
            return { "re": reArr, "im": imArr };
          }
          function synthesizeCoherentRealWavesIfft(nSize, posReArrList, posImArrList, targetPeak24) {
            /* @dqf:L586 [= MESH] */
            var n = cleanZero(Math.trunc((nSize || 2048)));
            var halfN = cleanZero(Math.trunc((n) / 2));
            var count = posReArrList.length;
            var rawWaves = [];
            var pkRef = 1;
            for (var sIdx = 0; sIdx < count; sIdx++) {
              var posBinRe = posReArrList[sIdx];
              var posBinIm = posImArrList[sIdx];
              var re = new Int32Array(n);
              var im = new Int32Array(n);
              var lim = Math.min((halfN - 1), (posBinRe.length - 1));
              for (var k = 1; k <= lim; k++) {
                var br = posBinRe[k];
                var bi = posBinIm[k];
                if (((br !== 0) || (bi !== 0))) {
                  re[k] = br;
                  im[k] = bi;
                  re[(n - k)] = br;
                  im[(n - k)] = (-bi);
                }
              }
              transformComplexQ22Into(re, im, true, false);
              var sum = 0;
              for (var i = 0; i < n; i++) {
                sum = (sum + re[i]);
              }
              var mean = truncDivV3(sum, n);
              var centered = new Int32Array(n);
              for (var j = 0; j < n; j++) {
                var c = (re[j] - mean);
                centered[j] = c;
                var ac = ((c < 0) ? (-c) : c);
                if (((sIdx === 0) && (ac > pkRef))) {
                  pkRef = ac;
                }
              }
              rawWaves.push(centered);
            }
            var pkTarget = clampIntV3((targetPeak24 || 2097152), 1024, FULL_SCALE_24);
            var outList = [];
            for (var w = 0; w < count; w++) {
              var src = rawWaves[w];
              var dst = new Int32Array(n);
              for (var m = 0; m < n; m++) {
                dst[m] = cleanZero(truncDivV3((src[m] * pkTarget), pkRef));
              }
              outList.push(dst);
            }
            return outList;
          }
          function synthesizeRealWaveFromBinsIfft(nSize, posBinRe, posBinIm, targetPeak24) {
            /* @dqf:L642 [= MESH] */
            return synthesizeCoherentRealWavesIfft(nSize, [posBinRe], [posBinIm], targetPeak24)[0];
          }
          function nttTransformInto(arr, inverseFlag) {
            /* @dqf:L648 [= MESH] */
            var n = arr.length;
            var plan = getTwiddlePlan(n);
            if ((!plan.nttFwd)) {
              var halfPlan = plan.halfN;
              var shiftExpN = truncDivV3(134217728, n);
              var wStepF = modPowP(PROTH_TAP.root27, shiftExpN);
              var wStepI = modPowP(PROTH_TAP.invRoot27, shiftExpN);
              var twF = new Int32Array(halfPlan);
              var twI = new Int32Array(halfPlan);
              twF[0] = 1;
              twI[0] = 1;
              for (var tk = 1; tk < halfPlan; tk++) {
                twF[tk] = mulModP(twF[(tk - 1)], wStepF);
                twI[tk] = mulModP(twI[(tk - 1)], wStepI);
              }
              plan.nttFwd = twF;
              plan.nttInv = twI;
              plan.nttInvN = modPowP(n, (NTT_PRIME - 2));
            }
            var bitRev = plan.bitRev;
            for (var i = 0; i < n; i++) {
              var j = bitRev[i];
              if ((j > i)) {
                var t0 = arr[i];
                arr[i] = arr[j];
                arr[j] = t0;
              }
            }
            for (var b2 = 0; b2 < n; b2 += 2) {
              var u2 = arr[b2];
              var v2 = arr[(b2 + 1)];
              var s2 = (u2 + v2);
              if ((s2 >= NTT_PRIME)) {
                s2 = (s2 - NTT_PRIME);
              }
              var d2 = (u2 - v2);
              if ((d2 < 0)) {
                d2 = (d2 + NTT_PRIME);
              }
              arr[b2] = s2;
              arr[(b2 + 1)] = d2;
            }
            var twArr = (inverseFlag ? plan.nttInv : plan.nttFwd);
            var len = 4;
            var _wbCap_5 = 24, _wbCnt_5 = 0;
            while ((len <= n)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var halfLen = (((len) >>> 0) >>> (1));
              var twStep = truncDivV3(n, len);
              for (var base = 0; base < n; base += len) {
                var u0 = arr[base];
                var v0 = arr[(base + halfLen)];
                var s0 = (u0 + v0);
                if ((s0 >= NTT_PRIME)) {
                  s0 = (s0 - NTT_PRIME);
                }
                var d0 = (u0 - v0);
                if ((d0 < 0)) {
                  d0 = (d0 + NTT_PRIME);
                }
                arr[base] = s0;
                arr[(base + halfLen)] = d0;
                for (var k = 1; k < halfLen; k++) {
                  var w = twArr[(k * twStep)];
                  var idxU = (base + k);
                  var idxV = (idxU + halfLen);
                  var u = arr[idxU];
                  var bVal = arr[idxV];
                  var bHi = (((bVal) >>> 0) >>> (15));
                  var bLo = (bVal & 32767);
                  var v = (((((bHi * w) % NTT_PRIME) * 32768) + (bLo * w)) % NTT_PRIME);
                  var sum = (u + v);
                  if ((sum >= NTT_PRIME)) {
                    sum = (sum - NTT_PRIME);
                  }
                  var diff = (u - v);
                  if ((diff < 0)) {
                    diff = (diff + NTT_PRIME);
                  }
                  arr[idxU] = sum;
                  arr[idxV] = diff;
                }
              }
              len = (len * 2);
            }
            if (inverseFlag) {
              var invN = plan.nttInvN;
              for (var m = 0; m < n; m++) {
                var xm = arr[m];
                var xHi = (((xm) >>> 0) >>> (15));
                var xLo = (xm & 32767);
                arr[m] = (((((xHi * invN) % NTT_PRIME) * 32768) + (xLo * invN)) % NTT_PRIME);
              }
            }
            return arr;
          }
          function convolveNttExactInt24(sigArr, irQ14Arr, normDivIn) {
            /* @dqf:L734 [= MESH] */
            var nSig = (sigArr ? sigArr.length : 0);
            var nIr = (irQ14Arr ? irQ14Arr.length : 0);
            var out = new Int32Array(nSig);
            if (((nSig === 0) || (nIr === 0))) {
              return out;
            }
            var normDiv = Math.max(1, cleanZero(Math.trunc((normDivIn || 16384))));
            var blockN = 256;
            var _wbCap_6 = 16, _wbCnt_6 = 0;
            while (((blockN < (nIr * 2)) && (blockN < 8192))) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.fourier_synth: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              blockN = (blockN * 2);
            }
            var stepL = ((blockN - nIr) + 1);
            var hMod = new Int32Array(blockN);
            var irL1 = 0;
            for (var h = 0; h < nIr; h++) {
              var hv = cleanZero(Math.trunc((irQ14Arr[h] || 0)));
              irL1 = (irL1 + Math.abs(hv));
              hMod[h] = ((hv < 0) ? (hv + NTT_PRIME) : hv);
            }
            if ((irL1 === 0)) {
              return out;
            }
            var maxSig = 0;
            for (var ms = 0; ms < nSig; ms++) {
              var av = Math.abs(cleanZero(Math.trunc((sigArr[ms] || 0))));
              if ((av > maxSig)) {
                maxSig = av;
              }
            }
            if ((maxSig === 0)) {
              return out;
            }
            nttTransformInto(hMod, false);
            var halfP = cleanZero(Math.trunc((NTT_PRIME) / 2));
            var maxLimb2 = Math.max(2048, cleanZero(Math.trunc(((maxSig + 2048)) / 4096)));
            var limbMode = (((maxSig * irL1) <= halfP) ? 1 : (((maxLimb2 * irL1) <= halfP) ? 2 : 3));
            var fullLen = (nSig + nIr);
            var acc0 = new Int32Array(fullLen);
            var acc1 = ((limbMode >= 2) ? new Int32Array(fullLen) : null);
            var acc2 = ((limbMode === 3) ? new Int32Array(fullLen) : null);
            var buf0 = new Int32Array(blockN);
            var buf1 = ((limbMode >= 2) ? new Int32Array(blockN) : null);
            var buf2 = ((limbMode === 3) ? new Int32Array(blockN) : null);
            for (var pos = 0; pos < nSig; pos += stepL) {
              var chunkEnd = Math.min(nSig, (pos + stepL));
              var copyLim = Math.min(blockN, (fullLen - pos));
              if ((limbMode === 1)) {
                for (var z1 = 0; z1 < blockN; z1++) {
                  buf0[z1] = 0;
                }
                for (var s1 = pos; s1 < chunkEnd; s1++) {
                  var v1s = cleanZero(Math.trunc((sigArr[s1] || 0)));
                  buf0[(s1 - pos)] = ((v1s < 0) ? (v1s + NTT_PRIME) : v1s);
                }
                nttTransformInto(buf0, false);
                for (var b1 = 0; b1 < blockN; b1++) {
                  var hm1 = hMod[b1];
                  var x1 = buf0[b1];
                  buf0[b1] = ((((((((x1) >>> 0) >>> (15)) * hm1) % NTT_PRIME) * 32768) + ((x1 & 32767) * hm1)) % NTT_PRIME);
                }
                nttTransformInto(buf0, true);
                for (var c1k = 0; c1k < copyLim; c1k++) {
                  var c0a = ((buf0[c1k] > halfP) ? (buf0[c1k] - NTT_PRIME) : buf0[c1k]);
                  acc0[(pos + c1k)] = (acc0[(pos + c1k)] + c0a);
                }
              } else if ((limbMode === 2)) {
                for (var z2 = 0; z2 < blockN; z2++) {
                  buf0[z2] = 0;
                  buf1[z2] = 0;
                }
                for (var s2 = pos; s2 < chunkEnd; s2++) {
                  var v2s = cleanZero(Math.trunc((sigArr[s2] || 0)));
                  var r20 = ((v2s) & 4095);
                  var l20 = ((r20 >= 2048) ? (r20 - 4096) : r20);
                  var l21 = cleanZero(Math.trunc(((v2s - l20)) / 4096));
                  var k2 = (s2 - pos);
                  buf0[k2] = ((l20 < 0) ? (l20 + NTT_PRIME) : l20);
                  buf1[k2] = ((l21 < 0) ? (l21 + NTT_PRIME) : l21);
                }
                nttTransformInto(buf0, false);
                nttTransformInto(buf1, false);
                for (var b2k = 0; b2k < blockN; b2k++) {
                  var hm2 = hMod[b2k];
                  var x20 = buf0[b2k];
                  var x21 = buf1[b2k];
                  buf0[b2k] = ((((((((x20) >>> 0) >>> (15)) * hm2) % NTT_PRIME) * 32768) + ((x20 & 32767) * hm2)) % NTT_PRIME);
                  buf1[b2k] = ((((((((x21) >>> 0) >>> (15)) * hm2) % NTT_PRIME) * 32768) + ((x21 & 32767) * hm2)) % NTT_PRIME);
                }
                nttTransformInto(buf0, true);
                nttTransformInto(buf1, true);
                for (var c2k = 0; c2k < copyLim; c2k++) {
                  var c20 = ((buf0[c2k] > halfP) ? (buf0[c2k] - NTT_PRIME) : buf0[c2k]);
                  var c21 = ((buf1[c2k] > halfP) ? (buf1[c2k] - NTT_PRIME) : buf1[c2k]);
                  acc0[(pos + c2k)] = (acc0[(pos + c2k)] + c20);
                  acc1[(pos + c2k)] = (acc1[(pos + c2k)] + c21);
                }
              } else {
                for (var z = 0; z < blockN; z++) {
                  buf0[z] = 0;
                  buf1[z] = 0;
                  buf2[z] = 0;
                }
                for (var s = pos; s < chunkEnd; s++) {
                  var v = cleanZero(Math.trunc((sigArr[s] || 0)));
                  var r0 = ((v) & 255);
                  var v0 = ((r0 >= 128) ? (r0 - 256) : r0);
                  var q1 = cleanZero(Math.trunc(((v - v0)) / 256));
                  var r1 = ((q1) & 255);
                  var v1 = ((r1 >= 128) ? (r1 - 256) : r1);
                  var v2 = cleanZero(Math.trunc(((q1 - v1)) / 256));
                  var kIdx = (s - pos);
                  buf0[kIdx] = ((v0 < 0) ? (v0 + NTT_PRIME) : v0);
                  buf1[kIdx] = ((v1 < 0) ? (v1 + NTT_PRIME) : v1);
                  buf2[kIdx] = ((v2 < 0) ? (v2 + NTT_PRIME) : v2);
                }
                nttTransformInto(buf0, false);
                nttTransformInto(buf1, false);
                nttTransformInto(buf2, false);
                for (var b = 0; b < blockN; b++) {
                  var hm = hMod[b];
                  var x30 = buf0[b];
                  var x31 = buf1[b];
                  var x32 = buf2[b];
                  buf0[b] = ((((((((x30) >>> 0) >>> (15)) * hm) % NTT_PRIME) * 32768) + ((x30 & 32767) * hm)) % NTT_PRIME);
                  buf1[b] = ((((((((x31) >>> 0) >>> (15)) * hm) % NTT_PRIME) * 32768) + ((x31 & 32767) * hm)) % NTT_PRIME);
                  buf2[b] = ((((((((x32) >>> 0) >>> (15)) * hm) % NTT_PRIME) * 32768) + ((x32 & 32767) * hm)) % NTT_PRIME);
                }
                nttTransformInto(buf0, true);
                nttTransformInto(buf1, true);
                nttTransformInto(buf2, true);
                for (var c = 0; c < copyLim; c++) {
                  var c0 = ((buf0[c] > halfP) ? (buf0[c] - NTT_PRIME) : buf0[c]);
                  var c1 = ((buf1[c] > halfP) ? (buf1[c] - NTT_PRIME) : buf1[c]);
                  var c2 = ((buf2[c] > halfP) ? (buf2[c] - NTT_PRIME) : buf2[c]);
                  acc0[(pos + c)] = (acc0[(pos + c)] + c0);
                  acc1[(pos + c)] = (acc1[(pos + c)] + c1);
                  acc2[(pos + c)] = (acc2[(pos + c)] + c2);
                }
              }
            }
            var remNtt = new Int32Array(1);
            for (var i = 0; i < nSig; i++) {
              var wide = ((limbMode === 1) ? acc0[i] : ((limbMode === 2) ? ((acc1[i] * 4096) + acc0[i]) : (((acc2[i] * 65536) + (acc1[i] * 256)) + acc0[i])));
              var scaled = (((normDiv & (normDiv - 1)) === 0) ? phiCarryDivInto(wide, normDiv, remNtt, 0) : truncDivV3(wide, normDiv));
              out[i] = clampIntV3(scaled, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            return out;
          }
          function getHarmonicProfileForFamily(familyIdx) {
            /* @dqf:L887 [= MESH] */
            if ((familyIdx === 1)) {
              return GTR_CLEAN_HARM32_Q14;
            }
            if ((familyIdx === 2)) {
              return GTR_PALM_HARM32_Q14;
            }
            if ((familyIdx === 3)) {
              return ACOUSTIC_SITKA_HARM32_Q14;
            }
            if ((familyIdx === 4)) {
              return BASS_PICKED_HARM32_Q14;
            }
            if ((familyIdx === 7)) {
              return ORGAN_CHOIR_HARM32_Q14;
            }
            return GTR_PAF_HARM32_Q14;
          }
          function decorrelatedPhaseCosSinQ14(seedA, seedB) {
            /* @dqf:L898 [= MESH] */
            var plan = getTwiddlePlan(PAD_N);
            var coreOps = corePort.ops;
            var w2378 = coreOps.stepWeyl2378(((seedA & 4095) + 17));
            var a239 = coreOps.AMMANN_239[((seedA + seedB) % 239)];
            var hMix = prngPort.ops.mixU32((((((Math.imul((seedA + 1), 2246822519) ^ Math.imul((seedB + 11), 3266489917)) + (w2378 * 7919)) + (a239 * 65537))) >>> 0));
            var phIdx = (hMix & (PAD_N - 1));
            var half = PAD_HALF;
            var c22 = ((phIdx < half) ? plan.cosQ22[phIdx] : (-plan.cosQ22[(phIdx - half)]));
            var s22 = ((phIdx < half) ? plan.sinQ22[phIdx] : (-plan.sinQ22[(phIdx - half)]));
            return [divRoundSymFs(c22, 256), divRoundSymFs(s22, 256)];
          }
          function computeIdealCleanGuitarHarmQ14(h, fT, fam, atk, warmthIdx) {
            /* @dqf:L913 [= MESH] */
            var plan2k = getTwiddlePlan(SINGLE_N);
            var sinTbl = plan2k.sinQ22;
            var divSq = ((fT >= 2400) ? 3 : ((fT >= 1500) ? 6 : 11));
            var wire14 = truncDivV3((16384 * 24), ((18 + (6 * h)) + truncDivV3((h * h), divSq)));
            var pickPos1024 = [224, 176, 138, 104][atk];
            if ((fam === 1)) {
              pickPos1024 = (pickPos1024 + 26);
            } else if ((fam === 2)) {
              pickPos1024 = ((atk === 3) ? 78 : 92);
            }
            var sinPick22 = sinTbl[((h * pickPos1024) & 1023)];
            var pickComb10 = (360 + truncDivV3((664 * sinPick22), Q22_ONE));
            var bevelCoeff = [9, 3, 1, 0][atk];
            var bevel10 = truncDivV3(1048576, (1024 + ((bevelCoeff * h) * h)));
            var amp14 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((wire14 * pickComb10)) / 1024)) * bevel10)) / 1024));
            var coilComb10 = 1024;
            if ((fam === 1)) {
              var sNeck = sinTbl[((h * 248) & 1023)];
              var sMid = sinTbl[((h * 166) & 1023)];
              coilComb10 = (340 + truncDivV3((684 * cleanZero(Math.trunc(((sNeck + sMid)) / 2))), Q22_ONE));
            } else {
              var sBob1 = sinTbl[((h * 96) & 1023)];
              var sBob2 = sinTbl[((h * 128) & 1023)];
              coilComb10 = (360 + truncDivV3((664 * cleanZero(Math.trunc(((sBob1 + sBob2)) / 2))), Q22_ONE));
            }
            amp14 = cleanZero(Math.trunc(((amp14 * coilComb10)) / 1024));
            if ((h === 1)) {
              amp14 = cleanZero(Math.trunc(((amp14 * 1280)) / 1024));
            }
            var freqHz = cleanZero(Math.trunc(((fT * h)) / 10));
            if ((fam === 2)) {
              var pmStiff = ((atk === 3) ? 58 : ((atk === 2) ? 42 : 30));
              var hm1 = (h - 1);
              amp14 = truncDivV3((amp14 * 1024), (1024 + ((hm1 * hm1) * pmStiff)));
              if (((freqHz >= 90) && (freqHz <= 270))) {
                amp14 = cleanZero(Math.trunc(((amp14 * 1240)) / 1024));
              }
            }
            if ((((fam === 1) && (freqHz >= 1650)) && (freqHz <= 5600))) {
              var dClean = Math.abs((freqHz - 3350));
              var pkClean10 = (1024 + cleanZero(Math.trunc((((1950 - Math.min(1950, dClean)) * 680)) / 1950)));
              amp14 = cleanZero(Math.trunc(((amp14 * pkClean10)) / 1024));
            } else if ((((fam === 0) && (freqHz >= 1000)) && (freqHz <= 4200))) {
              if ((warmthIdx === 0)) {
                if ((freqHz >= 1100)) {
                  var dPaf = Math.abs((freqHz - 2380));
                  var pkPaf10 = (1024 + cleanZero(Math.trunc((((1550 - Math.min(1550, dPaf)) * 780)) / 1550)));
                  amp14 = cleanZero(Math.trunc(((amp14 * pkPaf10)) / 1024));
                }
              } else if ((freqHz <= 3900)) {
                var dPafW = Math.abs((freqHz - 2150));
                var pkPafW10 = (1024 + cleanZero(Math.trunc((((1450 - Math.min(1450, dPafW)) * 430)) / 1450)));
                amp14 = cleanZero(Math.trunc(((amp14 * pkPafW10)) / 1024));
              }
            } else if (((fam === 0) && (freqHz < 110))) {
              amp14 = cleanZero(Math.trunc(((amp14 * 830)) / 1024));
            }
            var woodBoost10 = [1024, 1180, 1360, 1540][warmthIdx];
            var airTilt10 = [1380, 1024, 760, 540][warmthIdx];
            if ((((freqHz >= 140) && (freqHz <= 460)) && (warmthIdx > 0))) {
              amp14 = cleanZero(Math.trunc(((amp14 * woodBoost10)) / 1024));
            }
            if ((h >= 4)) {
              var mixTilt10 = (1024 + cleanZero(Math.trunc((((airTilt10 - 1024) * Math.min(14, (h - 3)))) / 14)));
              amp14 = cleanZero(Math.trunc(((amp14 * mixTilt10)) / 1024));
            }
            return clampIntV3(amp14, 0, 28000);
          }
          function getDualPadTables(freqTenthsIn, fsCfg, optVfCfg) {
            /* @dqf:L990 [= MESH] */
            var fT = clampIntV3((freqTenthsIn || 1100), 280, 14000);
            var fam = clampIntV3(fsCfg.voiceFamily, 0, 7);
            var bw = clampIntV3(fsCfg.bwSpread, 0, 3);
            var stiff = clampIntV3(fsCfg.stiffnessMode, 0, 3);
            var tilt = clampIntV3(fsCfg.harmTilt, 0, 3);
            var atk = clampIntV3(fsCfg.attackEdge, 0, 3);
            var vf = normalizeVfSpec(optVfCfg);
            var hasVfHarm = (((vf.evenOddMode !== 1) || (vf.combFocus !== 1)) || (vf.harmonicDecay !== 1));
            var isInharmModal = ((fam === 5) || (fam === 6));
            var maxHarmSafe = clampIntV3(truncDivV3(202000, Math.max(280, fT)), 2, 40);
            var pitchZone = cleanZero(Math.trunc((fT) / 180));
            var cyclesC0 = (isInharmModal ? clampIntV3(truncDivV3(((fT * PAD_N) + 240000), (SAMPLE_RATE * 10)), 6, 1200) : 1);
            var cacheKey = (((((((((((fam + ":") + bw) + ":") + stiff) + ":") + tilt) + ":") + atk) + ":") + fT) + (hasVfHarm ? (((((":vf" + vf.evenOddMode) + "_") + vf.combFocus) + "_") + vf.harmonicDecay) : ""));
            var padCache = FS_RUNTIME_STATE.padTableCache;
            var padKeys = FS_RUNTIME_STATE.padTableKeys;
            if (padCache[cacheKey]) {
              return padCache[cacheKey];
            }
            var tiltHighQ10 = [1260, 1024, 860, 710][tilt];
            var entry = null;
            if (isInharmModal) {
              var tblFreqModal = truncDivV3(((cyclesC0 * SAMPLE_RATE) * 10), PAD_N);
              var mAtRe = new Int32Array(PAD_HALF);
              var mAtIm = new Int32Array(PAD_HALF);
              var mBdRe = new Int32Array(PAD_HALF);
              var mBdIm = new Int32Array(PAD_HALF);
              var mTlRe = new Int32Array(PAD_HALF);
              var mTlIm = new Int32Array(PAD_HALF);
              var bellMQ10 = [1024, 240, 92, 32];
              var modes = ((fam === 5) ? DRUM_BESSEL_MODES16 : CYMBAL_CHLADNI_MODES24);
              for (var mi = 0; mi < modes.length; mi++) {
                var isRat3 = (modes[mi].length === 3);
                var baseAmp14 = (isRat3 ? modes[mi][2] : modes[mi][1]);
                if ((mi >= 3)) {
                  baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * tiltHighQ10)) / 1024));
                }
                if (hasVfHarm) {
                  if (((vf.evenOddMode === 0) && ((mi & 1) === 1))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 620)) / 1024));
                  } else if (((vf.evenOddMode === 2) && (mi <= 4))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 1280)) / 1024));
                  } else if (((vf.evenOddMode === 3) && (mi <= 2))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 1480)) / 1024));
                  }
                  if ((((vf.combFocus === 0) && (mi >= 4)) && (mi <= 9))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 680)) / 1024));
                  } else if ((((vf.combFocus === 2) && (mi >= 2)) && (mi <= 6))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 1360)) / 1024));
                  } else if (((vf.combFocus === 3) && (mi >= 6))) {
                    baseAmp14 = cleanZero(Math.trunc(((baseAmp14 * 1320)) / 1024));
                  }
                }
                var centerBinM = (isRat3 ? truncDivV3(((cyclesC0 * modes[mi][0]) + cleanZero(Math.trunc((modes[mi][1]) / 2))), modes[mi][1]) : cleanZero(Math.trunc((((cyclesC0 * modes[mi][0]) + 500)) / 1000)));
                if (((centerBinM >= 2) && (centerBinM < 6895))) {
                  var spreadM = ((fam === 6) ? clampIntV3(bw, 0, 3) : clampIntV3(((mi >= 3) ? Math.min(1, bw) : 0), 0, 1));
                  var bodyR10 = ((fam === 5) ? ((mi === 0) ? 1024 : Math.max(120, truncDivV3(920, (mi + 1)))) : Math.max(320, (1000 - (mi * 22))));
                  var tailR10 = ((fam === 5) ? ((mi === 0) ? 1024 : Math.max(24, truncDivV3(420, (mi + 1)))) : Math.max(140, (860 - (mi * 32))));
                  if (((hasVfHarm && (vf.harmonicDecay !== 1)) && (mi > 0))) {
                    var mDecMul = [580, 1024, 1340, 1680][vf.harmonicDecay];
                    bodyR10 = clampIntV3(cleanZero(Math.trunc(((bodyR10 * mDecMul)) / 1024)), 48, 1024);
                    tailR10 = clampIntV3(cleanZero(Math.trunc(((tailR10 * mDecMul)) / 1024)), 16, 1024);
                  }
                  for (var dm = (-spreadM); dm <= spreadM; dm++) {
                    var bIdxM = (centerBinM + dm);
                    if (((bIdxM >= 1) && (bIdxM < (PAD_HALF - 1)))) {
                      var ampBinM = cleanZero(Math.trunc(((baseAmp14 * bellMQ10[((dm < 0) ? (-dm) : dm)])) / 1024));
                      var phM = decorrelatedPhaseCosSinQ14(((bIdxM * 37) + (mi * 197)), ((fam * 997) + cyclesC0));
                      var reValM = cleanZero(Math.trunc(((ampBinM * phM[0])) / 16384));
                      var imValM = cleanZero(Math.trunc(((ampBinM * phM[1])) / 16384));
                      mAtRe[bIdxM] = (mAtRe[bIdxM] + reValM);
                      mAtIm[bIdxM] = (mAtIm[bIdxM] + imValM);
                      mBdRe[bIdxM] = (mBdRe[bIdxM] + cleanZero(Math.trunc(((reValM * bodyR10)) / 1024)));
                      mBdIm[bIdxM] = (mBdIm[bIdxM] + cleanZero(Math.trunc(((imValM * bodyR10)) / 1024)));
                      mTlRe[bIdxM] = (mTlRe[bIdxM] + cleanZero(Math.trunc(((reValM * tailR10)) / 1024)));
                      mTlIm[bIdxM] = (mTlIm[bIdxM] + cleanZero(Math.trunc(((imValM * tailR10)) / 1024)));
                    }
                  }
                }
              }
              var mWaves = synthesizeCoherentRealWavesIfft(PAD_N, [mAtRe, mBdRe, mTlRe], [mAtIm, mBdIm, mTlIm], 2097152);
              entry = { "tableSize": PAD_N, "cyclesC0": cyclesC0, "tblFreqTenths": tblFreqModal, "attackWave": mWaves[0], "bodyWave": mWaves[1], "tailWave": mWaves[2], "orthoWave": mWaves[1], "transient1024": null };
            } else {
              var atRe = new Int32Array(SINGLE_HALF);
              var atIm = new Int32Array(SINGLE_HALF);
              var bdRe = new Int32Array(SINGLE_HALF);
              var bdIm = new Int32Array(SINGLE_HALF);
              var tlRe = new Int32Array(SINGLE_HALF);
              var tlIm = new Int32Array(SINGLE_HALF);
              var orRe = new Int32Array(SINGLE_HALF);
              var orIm = new Int32Array(SINGLE_HALF);
              var isIdealCleanGuitar = (fam <= 2);
              var prof32 = getHarmonicProfileForFamily(fam);
              var limH = Math.min((isIdealCleanGuitar ? 36 : 32), maxHarmSafe);
              for (var h = 1; h <= limH; h++) {
                var hAmp14 = 0;
                if (isIdealCleanGuitar) {
                  hAmp14 = computeIdealCleanGuitarHarmQ14(h, fT, fam, atk, tilt);
                } else {
                  hAmp14 = prof32[(h - 1)];
                  if ((h >= 4)) {
                    var tiltMix10 = (1024 + cleanZero(Math.trunc((((tiltHighQ10 - 1024) * Math.min(16, (h - 3)))) / 16)));
                    hAmp14 = cleanZero(Math.trunc(((hAmp14 * tiltMix10)) / 1024));
                  }
                  if ((h >= 5)) {
                    var atkBoost10 = [680, 900, 1080, 1260][atk];
                    hAmp14 = cleanZero(Math.trunc(((hAmp14 * atkBoost10)) / 1024));
                  }
                }
                if (hasVfHarm) {
                  if ((vf.evenOddMode === 0)) {
                    if (((h & 1) === 0)) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 560)) / 1024));
                    } else if ((h >= 3)) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 1280)) / 1024));
                    }
                  } else if ((vf.evenOddMode === 2)) {
                    if ((((h & 1) === 0) && (h <= 10))) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 1360)) / 1024));
                    } else if ((((h & 1) === 1) && (h >= 7))) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 860)) / 1024));
                    }
                  } else if ((vf.evenOddMode === 3)) {
                    if ((h === 2)) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 1580)) / 1024));
                    } else if ((((h & 1) === 0) && (h <= 8))) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 1380)) / 1024));
                    } else if ((((h & 1) === 1) && (h >= 5))) {
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * 740)) / 1024));
                    }
                  }
                  if ((vf.combFocus !== 1)) {
                    var plan2kVf = getTwiddlePlan(SINGLE_N);
                    var sinVf = plan2kVf.sinQ22;
                    var fHzVf = cleanZero(Math.trunc(((fT * h)) / 10));
                    if ((vf.combFocus === 0)) {
                      var neckNode10 = (420 + truncDivV3((640 * sinVf[((h * 256) & 1023)]), Q22_ONE));
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * neckNode10)) / 1024));
                    } else if ((vf.combFocus === 2)) {
                      var dForm = Math.abs((fHzVf - 1780));
                      var formMul10 = ((dForm < 1300) ? (1024 + cleanZero(Math.trunc((((1300 - dForm) * 520)) / 1300))) : 860);
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * formMul10)) / 1024));
                    } else if ((vf.combFocus === 3)) {
                      var brNode10 = (480 + truncDivV3((680 * sinVf[((h * 72) & 1023)]), Q22_ONE));
                      hAmp14 = cleanZero(Math.trunc(((hAmp14 * brNode10)) / 1024));
                    }
                  }
                  hAmp14 = clampIntV3(hAmp14, 0, 30000);
                }
                var bodyKeep10 = ((h <= 3) ? 1024 : ((h === 4) ? 970 : ((h <= 10) ? Math.max(600, (1060 - ((h - 4) * 70))) : Math.max(260, truncDivV3(4800, (h + 1))))));
                var tailKeep10 = ((h === 1) ? 1024 : ((h === 2) ? 950 : ((h === 3) ? 780 : ((h === 4) ? 540 : Math.max(24, truncDivV3(1200, (h * h)))))));
                if ((fam === 2)) {
                  var pmDrop = ((atk === 3) ? 820 : 1150);
                  bodyKeep10 = ((h === 1) ? 1024 : ((h === 2) ? 840 : Math.max(16, truncDivV3(pmDrop, (h * h)))));
                  tailKeep10 = ((h === 1) ? 900 : ((h === 2) ? 440 : 0));
                } else if ((fam === 7)) {
                  bodyKeep10 = 1000;
                  tailKeep10 = 980;
                }
                if (((hasVfHarm && (vf.harmonicDecay !== 1)) && (h >= 2))) {
                  var decMul10 = [560, 1024, 1340, 1760][vf.harmonicDecay];
                  bodyKeep10 = clampIntV3(cleanZero(Math.trunc(((bodyKeep10 * decMul10)) / 1024)), 16, 1024);
                  tailKeep10 = clampIntV3(cleanZero(Math.trunc(((tailKeep10 * decMul10)) / 1024)), 8, 1024);
                }
                var reV = 0;
                var imV = (-hAmp14);
                if ((stiff > 0)) {
                  var stiffPhaseSalt = (((stiff * h) * h) * 719);
                  var ph = decorrelatedPhaseCosSinQ14(((h * 257) + stiffPhaseSalt), ((fam * 613) + (atk * 89)));
                  reV = cleanZero(Math.trunc(((hAmp14 * ph[0])) / 16384));
                  imV = cleanZero(Math.trunc(((hAmp14 * ph[1])) / 16384));
                }
                atRe[h] = reV;
                atIm[h] = imV;
                bdRe[h] = cleanZero(Math.trunc(((reV * bodyKeep10)) / 1024));
                bdIm[h] = cleanZero(Math.trunc(((imV * bodyKeep10)) / 1024));
                tlRe[h] = cleanZero(Math.trunc(((reV * tailKeep10)) / 1024));
                tlIm[h] = cleanZero(Math.trunc(((imV * tailKeep10)) / 1024));
                var phOrtho = ((stiff === 0) ? [(-16384), 0] : ((h <= 2) ? [0, 16384] : decorrelatedPhaseCosSinQ14(((h * 521) + 911), ((fam * 337) + 47))));
                var orthoAmp14 = cleanZero(Math.trunc(((hAmp14 * bodyKeep10)) / 1024));
                orRe[h] = cleanZero(Math.trunc(((orthoAmp14 * phOrtho[0])) / 16384));
                orIm[h] = cleanZero(Math.trunc(((orthoAmp14 * phOrtho[1])) / 16384));
              }
              var waves4 = synthesizeCoherentRealWavesIfft(SINGLE_N, [atRe, bdRe, tlRe, orRe], [atIm, bdIm, tlIm, orIm], 2097152);
              entry = { "tableSize": SINGLE_N, "cyclesC0": 1, "tblFreqTenths": truncDivV3((SAMPLE_RATE * 10), SINGLE_N), "attackWave": waves4[0], "bodyWave": waves4[1], "tailWave": waves4[2], "orthoWave": waves4[3], "transient1024": null };
            }
            var trRe = new Int32Array(512);
            var trIm = new Int32Array(512);
            var pickCenterBin = [26, 44, 58, 76][atk];
            var pickWidthBins = [22, 34, 46, 52][atk];
            var pickPeakMag = [5400, 8200, 10400, 12600][atk];
            var woodPeakMag = ((fam === 2) ? ((atk === 3) ? 16400 : 14800) : 12800);
            for (var tk = 2; tk < 148; tk++) {
              var woodLobe = ((tk <= 10) ? (woodPeakMag - (Math.abs((tk - 4)) * 1950)) : 0);
              var distP = Math.abs((tk - pickCenterBin));
              var pickLobe = ((distP < pickWidthBins) ? truncDivV3((pickPeakMag * (pickWidthBins - distP)), pickWidthBins) : 0);
              var tMag = (Math.max(0, woodLobe) + Math.max(0, ((fam === 2) ? cleanZero(Math.trunc(((pickLobe * 640)) / 1024)) : pickLobe)));
              if ((tMag > 0)) {
                if ((stiff === 0)) {
                  trRe[tk] = 0;
                  trIm[tk] = (-tMag);
                } else {
                  var tPh = decorrelatedPhaseCosSinQ14(((tk * 173) + (atk * 389)), ((fam * 733) + (pitchZone * 53)));
                  trRe[tk] = cleanZero(Math.trunc(((tMag * tPh[0])) / 16384));
                  trIm[tk] = cleanZero(Math.trunc(((tMag * tPh[1])) / 16384));
                }
              }
            }
            var rawTrans1024 = synthesizeRealWaveFromBinsIfft(1024, trRe, trIm, 1520000);
            var transient1024 = new Int32Array(1024);
            var trEnv20 = 1048576;
            var trTau = ((stiff === 0) ? [95, 130, 155, 115][atk] : ((fam === 2) ? ((atk === 3) ? 135 : 175) : [105, 165, 215, 170][atk]));
            var coreOps = corePort.ops;
            for (var ti = 0; ti < 1024; ti++) {
              var trRamp10 = ((ti < 14) ? cleanZero(Math.trunc(((ti * 1024)) / 14)) : 1024);
              transient1024[ti] = cleanZero(Math.trunc(((cleanZero(Math.trunc(((rawTrans1024[ti] * trEnv20)) / 1048576)) * trRamp10)) / 1024));
              trEnv20 = coreOps.stepEnvQ20(trEnv20, trTau);
            }
            entry.transient1024 = transient1024;
            entry.brightWave = entry.attackWave;
            entry.warmWave = entry.bodyWave;
            if ((padKeys.length >= 64)) {
              var oldK = padKeys.shift();
              (delete (padCache)[oldK]);
            }
            padKeys.push(cacheKey);
            padCache[cacheKey] = entry;
            return entry;
          }
          function readHermiteWaveInt24(waveArr, mask, idxInt, frac10) {
            /* @dqf:L1245 [= MESH] */
            var ym1 = waveArr[((idxInt - 1) & mask)];
            var y0 = waveArr[(idxInt & mask)];
            var y1 = waveArr[((idxInt + 1) & mask)];
            var y2 = waveArr[((idxInt + 2) & mask)];
            var c1 = cleanZero(Math.trunc(((y1 - ym1)) / 2));
            var c2 = (((ym1 - cleanZero(Math.trunc(((5 * y0)) / 2))) + (2 * y1)) - cleanZero(Math.trunc((y2) / 2)));
            var c3 = (cleanZero(Math.trunc(((y2 - ym1)) / 2)) + cleanZero(Math.trunc(((3 * (y0 - y1))) / 2)));
            var t1 = (cleanZero(Math.trunc(((c3 * frac10)) / 1024)) + c2);
            var t2 = (cleanZero(Math.trunc(((t1 * frac10)) / 1024)) + c1);
            return (y0 + cleanZero(Math.trunc(((t2 * frac10)) / 1024)));
          }
          function renderFourierGuitarEventInt24(freqsArr, nSamplesIn, opts) {
            /* @dqf:L1260 [? DAMPER] */
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var outBuf = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return outBuf;
            }
            var cfg = (opts || {});
            var isPalm = Boolean(cfg.palmMute);
            var isLegato = Boolean(((!isPalm) && cfg.legatoSlur));
            var isClean = Boolean(cfg.isClean);
            var velQ10 = clampIntV3(((cfg.velQ10 !== undefined) ? cleanZero(Math.trunc(cfg.velQ10)) : 920), 380, 1024);
            var rollStep = Math.max(0, cleanZero(Math.trunc((cfg.rollSamples || 0))));
            var slideFromT = ((cfg.slideFromTenths > 0) ? cleanZero(Math.trunc(cfg.slideFromTenths)) : 0);
            var slideSamples = ((slideFromT > 0) ? Math.min(cleanZero(Math.trunc((nSamples) / 3)), 2400) : 0);
            var fsSpec = null;
            if (cfg.fsSpec) {
              var rawFs = cfg.fsSpec;
              var cleanFs = { "voiceFamily": clampIntV3(((rawFs.voiceFamily === undefined) ? 0 : cleanZero(Math.trunc(rawFs.voiceFamily))), 0, 7), "bwSpread": clampIntV3(((rawFs.bwSpread === undefined) ? 0 : cleanZero(Math.trunc(rawFs.bwSpread))), 0, 3), "stiffnessMode": clampIntV3(((rawFs.stiffnessMode === undefined) ? 0 : cleanZero(Math.trunc(rawFs.stiffnessMode))), 0, 3), "attackEdge": clampIntV3(((rawFs.attackEdge === undefined) ? 2 : cleanZero(Math.trunc(rawFs.attackEdge))), 0, 3), "harmTilt": clampIntV3(((rawFs.harmTilt === undefined) ? 0 : cleanZero(Math.trunc(rawFs.harmTilt))), 0, 3), "nttRoomEnable": clampIntV3(((rawFs.nttRoomEnable === undefined) ? 0 : cleanZero(Math.trunc(rawFs.nttRoomEnable))), 0, 1) };
              fsSpec = decodeFS1Strict(encodeFS1Strict(cleanFs));
            } else {
              fsSpec = { "voiceFamily": 0, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": (isLegato ? 0 : 2), "harmTilt": 0, "nttRoomEnable": 0 };
            }
            var vfSpec = (cfg.vfSpec ? normalizeVfSpec(cfg.vfSpec) : null);
            var hasVf = Boolean((vfSpec && (!isNeutralVfSpec(vfSpec))));
            var isPureIdeal = ((fsSpec.stiffnessMode === 0) && (fsSpec.bwSpread === 0));
            var takeSalt = clampIntV3(cleanZero(Math.trunc((cfg.takeSalt || 0))), 0, 7);
            var allowVib = Boolean(cfg.allowVibrato);
            var polyDiv = (cfg.isArp6 ? 2 : 1);
            var voiceAmp24 = truncDivV3((isClean ? 2050000 : ((nV >= 3) ? 1560000 : ((nV === 2) ? 1880000 : 2460000))), polyDiv);
            var ampScale10 = cleanZero(Math.trunc(((voiceAmp24 * (384 + cleanZero(Math.trunc(((velQ10 * 640)) / 1024))))) / 2097152));
            var warmthIdx = clampIntV3(fsSpec.harmTilt, 0, 3);
            var h2WarmthPermil = [0, 75, 165, 260][warmthIdx];
            var warmSqLp = 0;
            var tables = [];
            var phaseV_Q20 = [];
            var phaseH_Q20 = [];
            var targetStepQ20 = [];
            var startStepQ20 = ((slideSamples > 0) ? [] : null);
            var orthoStepQ20 = [];
            var onsetArr = new Int32Array(nV);
            var ampEnv20Arr = new Int32Array(nV);
            var pickEnv20Arr = new Int32Array(nV);
            var bodyEnv20Arr = new Int32Array(nV);
            var ampTauArr = new Int32Array(nV);
            var pickTauArr = new Int32Array(nV);
            var bodyTauArr = new Int32Array(nV);
            var chirp14Arr = new Int32Array(nV);
            var orthoMix10 = [0, 68, 124, 210][clampIntV3(fsSpec.bwSpread, 0, 3)];
            if (((isPalm || (fsSpec.voiceFamily === 5)) || (fsSpec.voiceFamily === 6))) {
              orthoMix10 = 0;
            }
            for (var v = 0; v < nV; v++) {
              var fT = Math.max(280, cleanZero(Math.trunc((freqsArr[v] || 1556))));
              onsetArr[v] = (v * rollStep);
              var tbl = getDualPadTables(fT, fsSpec, (hasVf ? vfSpec : null));
              tables.push(tbl);
              var tSize = tbl.tableSize;
              var wrapMod20 = (tSize * 1048576);
              phaseV_Q20.push(((isPureIdeal && (takeSalt === 0)) ? 0 : (((((v * 677) + (fT * 13)) + (takeSalt * 331)) & (tSize - 1)) * 1048576)));
              phaseH_Q20.push(((((((v * 1103) + (fT * 29)) + 512) + (takeSalt * 491)) & (tSize - 1)) * 1048576));
              var denomHz10 = ((SAMPLE_RATE * 10) * tbl.cyclesC0);
              var st20 = Math.max(1024, truncDivV3(((fT * wrapMod20) + cleanZero(Math.trunc((denomHz10) / 2))), denomHz10));
              var detSign = (((takeSalt & 1) === 1) ? (-1) : 1);
              var takeDet20 = ((takeSalt === 0) ? 0 : (detSign * Math.max(1, cleanZero(Math.trunc((st20) / 4096)))));
              targetStepQ20.push((st20 + takeDet20));
              orthoStepQ20.push((st20 + (detSign * Math.max(1, cleanZero(Math.trunc((st20) / 6144))))));
              if (startStepQ20) {
                var sT = ((v === 0) ? slideFromT : Math.max(250, truncDivV3((fT * slideFromT), Math.max(1, freqsArr[0]))));
                startStepQ20.push(Math.max(1024, truncDivV3(((sT * wrapMod20) + cleanZero(Math.trunc((denomHz10) / 2))), denomHz10)));
              }
              ampEnv20Arr[v] = 1048576;
              pickEnv20Arr[v] = (isLegato ? 240000 : 1048576);
              bodyEnv20Arr[v] = 1048576;
              var isDrum = ((fsSpec.voiceFamily === 5) || (fsSpec.voiceFamily === 6));
              var palmSustain = ((fsSpec.attackEdge === 3) ? 4600 : ((fsSpec.attackEdge === 1) ? 7600 : 5600));
              var defOpenTau = ((cfg.ampTauOverride > 0) ? cleanZero(Math.trunc(cfg.ampTauOverride)) : 136000);
              var defBodyTau = ((cfg.bodyTauOverride > 0) ? cleanZero(Math.trunc(cfg.bodyTauOverride)) : 58000);
              var baseAmpTau = (isDrum ? ((fsSpec.voiceFamily === 5) ? 9600 : 28000) : (isPalm ? palmSustain : ((fsSpec.voiceFamily === 7) ? 320000 : defOpenTau)));
              var baseBodyTau = (isPalm ? ((fsSpec.attackEdge === 3) ? 1200 : 1650) : defBodyTau);
              if ((hasVf && (vfSpec.harmonicDecay !== 1))) {
                var tauScale10 = [560, 1024, 1480, 2400][vfSpec.harmonicDecay];
                baseAmpTau = Math.max(1200, cleanZero(Math.trunc(((baseAmpTau * tauScale10)) / 1024)));
                baseBodyTau = Math.max(480, cleanZero(Math.trunc(((baseBodyTau * tauScale10)) / 1024)));
              }
              ampTauArr[v] = baseAmpTau;
              pickTauArr[v] = (isPalm ? ((fsSpec.attackEdge === 3) ? 720 : 960) : 2200);
              bodyTauArr[v] = baseBodyTau;
              chirp14Arr[v] = ((((isPureIdeal || isLegato) || isClean) || (fsSpec.voiceFamily === 7)) ? 0 : ((fsSpec.voiceFamily === 5) ? 32768 : 14000));
            }
            var transScale10 = (isLegato ? 0 : [210, 520, 860, 1180][clampIntV3(fsSpec.attackEdge, 0, 3)]);
            if (isPalm) {
              transScale10 = cleanZero(Math.trunc(((transScale10 * 1160)) / 1024));
            }
            var atkRampSmp = (isLegato ? 84 : (isPureIdeal ? 12 : [64, 28, 18, 10][clampIntV3(fsSpec.attackEdge, 0, 3)]));
            var relRampSmp = Math.min(240, Math.max(32, cleanZero(Math.trunc((nSamples) / 16))));
            var remMix = new Int32Array(1);
            var coreOps = corePort.ops;
            for (var i = 0; i < nSamples; i++) {
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if (((((((allowVib && (!isPureIdeal)) && (nV === 1)) && (!isPalm)) && (nSamples >= 22000)) && (i > 13440)) && (fsSpec.voiceFamily <= 3))) {
                var vAge = (i - 13440);
                var vScale10 = ((vAge < 9600) ? cleanZero(Math.trunc(((vAge * 1024)) / 9600)) : 1024);
                var vPos = (vAge % 9230);
                var triLfo10 = ((vPos < 2307) ? cleanZero(Math.trunc(((vPos * 1024)) / 2307)) : ((vPos < 6922) ? (1024 - cleanZero(Math.trunc((((vPos - 2307) * 2048)) / 4615))) : ((-1024) + cleanZero(Math.trunc((((vPos - 6922) * 1024)) / 2308)))));
                vibPpm = cleanZero(Math.trunc((((triLfo10 * vScale10) * 240)) / 1048576));
              }
              var accWide = 0;
              for (var k = 0; k < nV; k++) {
                var locI = (i - onsetArr[k]);
                if ((locI < 0)) {
                  continue;
                }
                var tb = tables[k];
                var tMask = (tb.tableSize - 1);
                var wrap20 = (tb.tableSize * 1048576);
                var step20 = targetStepQ20[k];
                if ((startStepQ20 && (slidePermil < 1000))) {
                  step20 = (startStepQ20[k] + cleanZero(Math.trunc((((targetStepQ20[k] - startStepQ20[k]) * slidePermil)) / 1000)));
                }
                if (((chirp14Arr[k] > 128) && (slideSamples === 0))) {
                  var chScale = ((fsSpec.voiceFamily === 5) ? 42000 : 720000);
                  step20 = (step20 + truncDivV3((step20 * chirp14Arr[k]), chScale));
                  chirp14Arr[k] = cleanZero(Math.trunc(((chirp14Arr[k] * ((fsSpec.voiceFamily === 5) ? 15800 : 14680))) / 16384));
                }
                if ((vibPpm !== 0)) {
                  step20 = (step20 + cleanZero(Math.trunc(((step20 * vibPpm)) / 131072)));
                }
                var ph20 = phaseV_Q20[k];
                var idxInt = (cleanZero(Math.trunc((ph20) / 1048576)) & tMask);
                var frac10 = (cleanZero(Math.trunc((ph20) / 1024)) & 1023);
                var nextPh20 = (ph20 + step20);
                if ((nextPh20 >= wrap20)) {
                  nextPh20 = (nextPh20 % wrap20);
                }
                phaseV_Q20[k] = nextPh20;
                var sBody = readHermiteWaveInt24(tb.bodyWave, tMask, idxInt, frac10);
                var sTail = readHermiteWaveInt24(tb.tailWave, tMask, idxInt, frac10);
                var body10 = (((bodyEnv20Arr[k]) >>> 0) >>> (10));
                var morphed24 = (sTail + cleanZero(Math.trunc((((sBody - sTail) * body10)) / 1024)));
                var pick10 = (((pickEnv20Arr[k]) >>> 0) >>> (10));
                if ((pick10 > 2)) {
                  var sAtk = readHermiteWaveInt24(tb.attackWave, tMask, idxInt, frac10);
                  morphed24 = (morphed24 + cleanZero(Math.trunc((((sAtk - sBody) * pick10)) / 1024)));
                }
                if ((orthoMix10 > 0)) {
                  var phH20 = phaseH_Q20[k];
                  var idxH = (cleanZero(Math.trunc((phH20) / 1048576)) & tMask);
                  var fracH10 = (cleanZero(Math.trunc((phH20) / 1024)) & 1023);
                  var nextH20 = (phH20 + orthoStepQ20[k]);
                  if ((nextH20 >= wrap20)) {
                    nextH20 = (nextH20 % wrap20);
                  }
                  phaseH_Q20[k] = nextH20;
                  var sOrtho = readHermiteWaveInt24(tb.orthoWave, tMask, idxH, fracH10);
                  morphed24 = (morphed24 + cleanZero(Math.trunc(((sOrtho * orthoMix10)) / 1024)));
                }
                var env14 = (((ampEnv20Arr[k]) >>> 0) >>> (6));
                var voiced24 = cleanZero(Math.trunc(((morphed24 * env14)) / 16384));
                if ((((locI < 1024) && (transScale10 > 0)) && tb.transient1024)) {
                  voiced24 = (voiced24 + cleanZero(Math.trunc(((tb.transient1024[locI] * transScale10)) / 1024)));
                }
                ampEnv20Arr[k] = coreOps.stepEnvQ20(ampEnv20Arr[k], ampTauArr[k]);
                pickEnv20Arr[k] = coreOps.stepEnvQ20(pickEnv20Arr[k], pickTauArr[k]);
                bodyEnv20Arr[k] = coreOps.stepEnvQ20(bodyEnv20Arr[k], bodyTauArr[k]);
                var atk10 = ((locI < atkRampSmp) ? truncDivV3((locI * 1024), atkRampSmp) : 1024);
                accWide = (accWide + ((voiced24 * ampScale10) * atk10));
              }
              var sample24 = phiCarryDivInto(accWide, 1048576, remMix, 0);
              if ((h2WarmthPermil > 0)) {
                var sqNorm = truncDivV3((sample24 * sample24), Math.max(524288, (voiceAmp24 * 2)));
                warmSqLp = (warmSqLp + cleanZero(Math.trunc((((sqNorm - warmSqLp) * 24)) / 1024)));
                sample24 = (sample24 + cleanZero(Math.trunc((((sqNorm - warmSqLp) * h2WarmthPermil)) / 1000)));
              }
              if ((i >= (nSamples - relRampSmp))) {
                var remTail = ((nSamples - 1) - i);
                sample24 = truncDivV3((sample24 * remTail), relRampSmp);
              }
              outBuf[i] = clampIntV3(sample24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            var rendered = ((fsSpec.nttRoomEnable === 1) ? convolveNttExactInt24(outBuf, STUDIO_WOOD_ROOM64_Q14, 16384) : outBuf);
            if (((hasVf && (!cfg.skipVfEq)) && ((vfSpec.scoopDepth !== 1) || (vfSpec.eqTilt !== 1)))) {
              return processVoiceFoundryEqInt24(rendered, vfSpec);
            }
            return rendered;
          }
          function processVoiceFoundryEqInt24(pcmIn, vfSpecIn) {
            /* @dqf:L1495 [? DAMPER] */
            var n = (pcmIn ? pcmIn.length : 0);
            if (((n === 0) || (!vfSpecIn))) {
              return pcmIn;
            }
            var vf = normalizeVfSpec(vfSpecIn);
            if (((vf.scoopDepth === 1) && (vf.eqTilt === 1))) {
              return pcmIn;
            }
            var scoopF10_4 = [51, 70, 104, 153];
            var scoopQ10_4 = [560, 540, 520, 520];
            var scoopGain10_4 = [620, 0, (-430), (-690)];
            var tiltTable4 = [[740, 1024, 1320, 620], [1024, 1024, 1024, 1024], [1380, 1060, 680, 390], [1360, 960, 1280, 520]];
            var f10 = scoopF10_4[vf.scoopCenter];
            var q10 = scoopQ10_4[vf.scoopCenter];
            var bpGain10 = scoopGain10_4[vf.scoopDepth];
            var tRow = tiltTable4[vf.eqTilt];
            var wSub = tRow[0];
            var wMid = tRow[1];
            var wAir = tRow[2];
            var fizzAlpha = tRow[3];
            var out = new Int32Array(n);
            var svfLp = 0;
            var svfBp = 0;
            var tiltLpSub = 0;
            var tiltLpHi = 0;
            var fizzLp = 0;
            var dcAcc = 0;
            var remEq = new Int32Array(8);
            var inSqSh8 = 1;
            var outSqSh8 = 1;
            var rawPeak = 1;
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var x = pcmIn[i];
              var xs8 = cleanZero(Math.trunc((x) / 256));
              inSqSh8 = (inSqSh8 + (xs8 * xs8));
              var y = x;
              if ((bpGain10 !== 0)) {
                var qTerm = phiCarryDivInto((q10 * svfBp), 1024, remEq, 0);
                var svfHp = ((x - svfLp) - qTerm);
                svfBp = clampIntV3((svfBp + phiCarryDivInto((f10 * svfHp), 1024, remEq, 1)), (-FULL_SCALE_24), FULL_SCALE_24);
                svfLp = clampIntV3((svfLp + phiCarryDivInto((f10 * svfBp), 1024, remEq, 2)), (-FULL_SCALE_24), FULL_SCALE_24);
                var normBp = phiCarryDivInto((svfBp * q10), 1024, remEq, 3);
                y = (x + phiCarryDivInto((normBp * bpGain10), 1024, remEq, 4));
              }
              if ((vf.eqTilt !== 1)) {
                tiltLpSub = (tiltLpSub + phiCarryDivInto(((y - tiltLpSub) * 24), 1024, remEq, 5));
                tiltLpHi = (tiltLpHi + phiCarryDivInto(((y - tiltLpHi) * 360), 1024, remEq, 6));
                var bSub = tiltLpSub;
                var bMid = (tiltLpHi - tiltLpSub);
                var bAir = (y - tiltLpHi);
                y = phiCarryDivInto((((bSub * wSub) + (bMid * wMid)) + (bAir * wAir)), 1024, remEq, 7);
                if ((fizzAlpha < 1024)) {
                  fizzLp = (fizzLp + cleanZero(Math.trunc((((y - fizzLp) * fizzAlpha)) / 1024)));
                  y = fizzLp;
                }
              }
              var dcR = coreOps.stepDcBlockQ18(y, dcAcc);
              dcAcc = dcR[1];
              var yc = clampIntV3(dcR[0], (-FULL_SCALE_24), FULL_SCALE_24);
              out[i] = yc;
              var ys8 = cleanZero(Math.trunc((yc) / 256));
              outSqSh8 = (outSqSh8 + (ys8 * ys8));
              var ay = ((yc < 0) ? (-yc) : yc);
              if ((ay > rawPeak)) {
                rawPeak = ay;
              }
            }
            var inRms = Math.max(1, roundIsqrt53Fs(truncDivV3(inSqSh8, n)));
            var outRms = Math.max(1, roundIsqrt53Fs(truncDivV3(outSqSh8, n)));
            var makeup10 = clampIntV3(truncDivV3((inRms * 1024), outRms), 720, 1480);
            var maxSafe10 = Math.max(512, truncDivV3((6200000 * 1024), rawPeak));
            if ((makeup10 > maxSafe10)) {
              makeup10 = maxSafe10;
            }
            if ((makeup10 !== 1024)) {
              var remMk = new Int32Array(1);
              for (var k = 0; k < n; k++) {
                out[k] = clampIntV3(phiCarryDivInto((out[k] * makeup10), 1024, remMk, 0), (-FULL_SCALE_24), FULL_SCALE_24);
              }
            }
            if ((n >= 64)) {
              var headL = Math.min(24, cleanZero(Math.trunc((n) / 8)));
              for (var h = 0; h < headL; h++) {
                out[h] = cleanZero(truncDivV3((out[h] * h), headL));
              }
              var tailL = Math.min(320, cleanZero(Math.trunc((n) / 4)));
              for (var t = 0; t < tailL; t++) {
                var idx = ((n - tailL) + t);
                out[idx] = cleanZero(truncDivV3((out[idx] * ((tailL - 1) - t)), tailL));
              }
              out[0] = 0;
              out[(n - 1)] = 0;
            }
            return out;
          }
          function analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths) {
            /* @dqf:L1605 [= MESH] */
            var n = (pcm ? pcm.length : 0);
            var emptyHarm = new Int32Array(32);
            if ((n < 256)) {
              return { "periodSamples": 256, "estFreqHzTenths": 1875, "zeroCrossIdx": 0, "twoCycleWave": new Int32Array(512), "harm32Permil": emptyHarm, "h2ToH1Permil": 0, "evenBps": 5000, "oddBps": 5000 };
            }
            var winStart = Math.min(cleanZero(Math.trunc((n) / 4)), 4800);
            var winEnd = Math.min((n - 2048), (winStart + 28000));
            if ((winEnd <= (winStart + 512))) {
              winStart = cleanZero(Math.trunc((n) / 8));
              winEnd = Math.max((winStart + 128), (n - 128));
            }
            var hintT = ((optHintFreqTenths > 0) ? clampIntV3(optHintFreqTenths, 320, 12000) : 0);
            var minLag = ((hintT > 0) ? clampIntV3(truncDivV3(((SAMPLE_RATE * 10) * 82), (hintT * 100)), 24, 1500) : 64);
            var maxLag = ((hintT > 0) ? clampIntV3(truncDivV3(((SAMPLE_RATE * 10) * 122), (hintT * 100)), (minLag + 8), 1600) : 920);
            maxLag = Math.min(maxLag, Math.max((minLag + 4), cleanZero(Math.trunc(((n - winStart)) / 3))));
            var bestLag = ((hintT > 0) ? clampIntV3(truncDivV3(((SAMPLE_RATE * 10) + cleanZero(Math.trunc((hintT) / 2))), hintT), 32, 1400) : 308);
            var bestDiff = 9007199254740991;
            var probeCount = 96;
            var probeSpan = Math.max(128, Math.min(4096, ((winEnd - winStart) - maxLag)));
            var probeStep = Math.max(1, truncDivV3(probeSpan, probeCount));
            for (var lag = minLag; lag <= maxLag; lag++) {
              var diffAcc = 0;
              for (var p = 0; p < probeCount; p++) {
                var sIdx = (winStart + (p * probeStep));
                if (((sIdx + lag) >= n)) {
                  break;
                }
                var dv = (pcm[sIdx] - pcm[(sIdx + lag)]);
                diffAcc = (diffAcc + ((dv < 0) ? (-dv) : dv));
              }
              var weighted = (diffAcc + cleanZero(Math.trunc(((diffAcc * lag)) / 8192)));
              if ((weighted < bestDiff)) {
                bestDiff = weighted;
                bestLag = lag;
              }
            }
            var zcIdx = winStart;
            var bestSlope = (-1);
            var searchLim = Math.min(((n - (bestLag * 2)) - 4), (winStart + (bestLag * 4)));
            for (var i = Math.max(1, winStart); i < searchLim; i++) {
              if (((pcm[(i - 1)] <= 0) && (pcm[i] > 0))) {
                var slope = (pcm[i] - pcm[(i - 1)]);
                if ((slope > bestSlope)) {
                  bestSlope = slope;
                  zcIdx = i;
                }
              }
            }
            var twoLen = Math.min((n - zcIdx), (bestLag * 2));
            var twoCycle = new Int32Array(Math.max(16, twoLen));
            for (var c = 0; c < twoLen; c++) {
              twoCycle[c] = pcm[(zcIdx + c)];
            }
            var plan2k = getTwiddlePlan(SINGLE_N);
            var cos22 = plan2k.cosQ22;
            var sin22 = plan2k.sinQ22;
            var dftLen = Math.max(16, twoLen);
            var mags = new Int32Array(32);
            var evenE = 1;
            var oddE = 1;
            for (var h = 1; h <= 32; h++) {
              if (((h * 2) >= cleanZero(Math.trunc((dftLen) / 2)))) {
                break;
              }
              var sumR = 0;
              var sumI = 0;
              for (var s = 0; s < dftLen; s++) {
                var ang2048 = (truncDivV3((((s * 2) * h) * SINGLE_N), dftLen) & (SINGLE_N - 1));
                var c22 = ((ang2048 < SINGLE_HALF) ? cos22[ang2048] : (-cos22[(ang2048 - SINGLE_HALF)]));
                var s22 = ((ang2048 < SINGLE_HALF) ? sin22[ang2048] : (-sin22[(ang2048 - SINGLE_HALF)]));
                var vSh8 = cleanZero(Math.trunc((twoCycle[s]) / 256));
                sumR = (sumR + (vSh8 * divRoundSymFs(c22, 256)));
                sumI = (sumI + (vSh8 * divRoundSymFs(s22, 256)));
              }
              var rNorm = truncDivV3(sumR, (dftLen * 64));
              var iNorm = truncDivV3(sumI, (dftLen * 64));
              var magSq = ((rNorm * rNorm) + (iNorm * iNorm));
              var mag = roundIsqrt53Fs(magSq);
              mags[(h - 1)] = mag;
              var eSh = cleanZero(Math.trunc((magSq) / 16));
              if (((h & 1) === 0)) {
                evenE = (evenE + eSh);
              } else {
                oddE = (oddE + eSh);
              }
            }
            var h1Mag = Math.max(1, mags[0]);
            var maxMag = h1Mag;
            for (var m = 1; m < 32; m++) {
              if ((mags[m] > maxMag)) {
                maxMag = mags[m];
              }
            }
            var harm32Permil = new Int32Array(32);
            for (var q = 0; q < 32; q++) {
              harm32Permil[q] = cleanZero(truncDivV3((mags[q] * 1000), maxMag));
            }
            var h2ToH1Permil = cleanZero(truncDivV3((mags[1] * 1000), h1Mag));
            var totEO = (evenE + oddE);
            var evenBps = clampIntV3(truncDivV3((evenE * 10000), totEO), 1, 9999);
            var oddBps = (10000 - evenBps);
            return { "periodSamples": bestLag, "estFreqHzTenths": Math.max(100, truncDivV3(((SAMPLE_RATE * 10) + cleanZero(Math.trunc((bestLag) / 2))), bestLag)), "zeroCrossIdx": zcIdx, "twoCycleWave": twoCycle, "harm32Permil": harm32Permil, "h2ToH1Permil": h2ToH1Permil, "evenBps": cleanZero(evenBps), "oddBps": cleanZero(oddBps) };
          }
          function getVocalGlottalWave2048(charModeIn) {
            /* @dqf:L1734 [= MESH] */
            var cm = clampIntV3(charModeIn, 0, 3);
            var cache4 = FS_RUNTIME_STATE.vocalGlottalCache4;
            if (cache4[cm]) {
              return cache4[cm];
            }
            var atRe = new Int32Array(SINGLE_HALF);
            var atIm = new Int32Array(SINGLE_HALF);
            var bdRe = new Int32Array(SINGLE_HALF);
            var bdIm = new Int32Array(SINGLE_HALF);
            var maxH = ((cm === 3) ? 16 : 32);
            for (var h = 1; h <= maxH; h++) {
              var amp14 = 0;
              if ((cm === 3)) {
                amp14 = truncDivV3((16384 * 6), ((4 + (2 * h)) + (h * h)));
              } else if ((cm === 2)) {
                amp14 = truncDivV3((16384 * 12), (9 + (3 * h)));
              } else if ((cm === 1)) {
                amp14 = truncDivV3((16384 * 14), ((10 + (4 * h)) + cleanZero(Math.trunc(((h * h)) / 10))));
                if (((h >= 7) && (h <= 14))) {
                  amp14 = cleanZero(Math.trunc(((amp14 * 1260)) / 1024));
                }
              } else {
                amp14 = truncDivV3((16384 * 12), ((8 + (4 * h)) + cleanZero(Math.trunc(((h * h)) / 5))));
              }
              var bodyKeep10 = ((h <= 4) ? 1024 : Math.max(420, (1120 - (h * 24))));
              atRe[h] = 0;
              atIm[h] = (-amp14);
              bdRe[h] = 0;
              bdIm[h] = (-cleanZero(Math.trunc(((amp14 * bodyKeep10)) / 1024)));
            }
            var wPair = synthesizeCoherentRealWavesIfft(SINGLE_N, [atRe, bdRe], [atIm, bdIm], 2097152);
            var res = { "attackWave": wPair[0], "bodyWave": wPair[1], "tableSize": SINGLE_N };
            cache4[cm] = res;
            return res;
          }
          function getDrumModalWaves16384(modalKindIn) {
            /* @dqf:L1771 [= MESH] */
            var mk = clampIntV3(modalKindIn, 0, 2);
            var cache3 = FS_RUNTIME_STATE.drumModalCache3;
            if (cache3[mk]) {
              return cache3[mk];
            }
            var reL = new Int32Array(PAD_HALF);
            var imL = new Int32Array(PAD_HALF);
            var reR = new Int32Array(PAD_HALF);
            var imR = new Int32Array(PAD_HALF);
            var baseCyc = ((mk === 0) ? 64 : ((mk === 1) ? 266 : 126));
            var modes = ((mk === 0) ? DRUM_BESSEL_MODES16 : CYMBAL_CHLADNI_MODES24);
            var spread = ((mk === 0) ? 1 : 2);
            var bellD = [1024, 340, 128];
            for (var mi = 0; mi < modes.length; mi++) {
              var isRat3D = (modes[mi].length === 3);
              var ampM = (isRat3D ? modes[mi][2] : modes[mi][1]);
              if (((mk === 1) && (mi < 6))) {
                ampM = cleanZero(Math.trunc(((ampM * 420)) / 1024));
              }
              var cBin = (isRat3D ? truncDivV3(((baseCyc * modes[mi][0]) + cleanZero(Math.trunc((modes[mi][1]) / 2))), modes[mi][1]) : cleanZero(Math.trunc((((baseCyc * modes[mi][0]) + 500)) / 1000)));
              if (((cBin >= 3) && (cBin < 7400))) {
                for (var d = (-spread); d <= spread; d++) {
                  var bIdx = (cBin + d);
                  if (((bIdx >= 2) && (bIdx < (PAD_HALF - 2)))) {
                    var mag = cleanZero(Math.trunc(((ampM * bellD[((d < 0) ? (-d) : d)])) / 1024));
                    var phL = decorrelatedPhaseCosSinQ14(((bIdx * 43) + (mi * 211)), ((mk * 977) + 19));
                    var phR = decorrelatedPhaseCosSinQ14((((bIdx * 59) + (mi * 307)) + 71), ((mk * 1237) + 83));
                    reL[bIdx] = (reL[bIdx] + cleanZero(Math.trunc(((mag * phL[0])) / 16384)));
                    imL[bIdx] = (imL[bIdx] + cleanZero(Math.trunc(((mag * phL[1])) / 16384)));
                    reR[bIdx] = (reR[bIdx] + cleanZero(Math.trunc(((mag * phR[0])) / 16384)));
                    imR[bIdx] = (imR[bIdx] + cleanZero(Math.trunc(((mag * phR[1])) / 16384)));
                  }
                }
              }
            }
            var stereoWaves = synthesizeCoherentRealWavesIfft(PAD_N, [reL, reR], [imL, imR], 2240000);
            var outEntry = { "waveL": stereoWaves[0], "waveR": stereoWaves[1], "tableSize": PAD_N };
            cache3[mk] = outEntry;
            return outEntry;
          }
          var cosArr = new Int32Array(16);
          var sinArr = new Int32Array(16);
          cosArr[1] = (-Q24_BOOT);
          sinArr[1] = 0;
          cosArr[2] = 0;
          sinArr[2] = Q24_BOOT;
          for (var m = 3; m <= 15; m++) {
            var prevC = cosArr[(m - 1)];
            cosArr[m] = roundIsqrt53Fs(cleanZero(Math.trunc((((Q24_BOOT * (Q24_BOOT + prevC)) + 1)) / 2)));
            sinArr[m] = roundIsqrt53Fs(cleanZero(Math.trunc((((Q24_BOOT * (Q24_BOOT - prevC)) + 1)) / 2)));
          }
          DYADIC_COS_Q24 = cosArr;
          DYADIC_SIN_Q24 = sinArr;
          FS_RUNTIME_STATE.p0InvSqrt2Q22 = divRoundSymFs(DYADIC_COS_Q24[3], 4);
          FS_RUNTIME_STATE.twiddleCache = Object.create(null);
          FS_RUNTIME_STATE.padTableCache = Object.create(null);
          FS_RUNTIME_STATE.padTableKeys = [];
          FS_RUNTIME_STATE.vocalGlottalCache4 = [null, null, null, null];
          FS_RUNTIME_STATE.drumModalCache3 = [null, null, null];
          var wood64 = new Int32Array(64);
          wood64[0] = 14680;
          wood64[7] = 1840;
          wood64[11] = (-1420);
          wood64[17] = 1620;
          wood64[23] = (-1180);
          wood64[29] = 980;
          wood64[37] = (-820);
          wood64[43] = 690;
          wood64[53] = (-540);
          wood64[61] = 410;
          STUDIO_WOOD_ROOM64_Q14 = wood64;
          PROTH_TAP = initProthQzeta8TapFs();
          function verifyCompiledBrick() {
            if (!rawFS1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeFS1Strict(98304); },
              function () { decodeFS1Strict((94208 * 2 + 1) / 2); },
              function () { decodeFS1Strict(-1 * 0); },
              function () { unpackAndHealFS1Strict("ZZ900000000"); },
              function () { encodeFS1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var normLine5 = ((NTT_TRACK_A * NTT_TRACK_A) - ((2 * NTT_TRACK_B) * NTT_TRACK_B));
            if (!(((normLine5 === NTT_PRIME) && (NTT_PRIME === ((NTT_K_ODD * 134217728) + 1))))) return false;
            if (!((PROTH_TAP.minusOneMod === (NTT_PRIME - 1)))) return false;
            if (!((mulModP(PROTH_TAP.imagMod, PROTH_TAP.imagMod) === (NTT_PRIME - 1)))) return false;
            if (!((mulModP(PROTH_TAP.zeta8Mod, PROTH_TAP.zeta8Mod) === PROTH_TAP.imagMod))) return false;
            if (!((mulModP(PROTH_TAP.sqrt2Mod, PROTH_TAP.sqrt2Mod) === 2))) return false;
            var testNtt = new Int32Array(64);
            var origNtt = new Int32Array(64);
            for (var n = 0; n < 64; n++) {
              var val = (((n * 19937) % 500000) - 250000);
              origNtt[n] = val;
              testNtt[n] = ((val < 0) ? (val + NTT_PRIME) : val);
            }
            nttTransformInto(testNtt, false);
            nttTransformInto(testNtt, true);
            var halfP = cleanZero(Math.trunc((NTT_PRIME) / 2));
            for (var c = 0; c < 64; c++) {
              var rec = ((testNtt[c] > halfP) ? (testNtt[c] - NTT_PRIME) : testNtt[c]);
              if (!((rec === origNtt[c]))) return false;
            }
            var irTest = Int32Array.from([8192, (-3200), 1600, (-800), 400]);
            var sigTest = new Int32Array(48);
            for (var si = 0; si < 48; si++) {
              sigTest[si] = ((((si % 2) === 0) ? 1800000 : (-1450000)) + (si * 1024));
            }
            var convFast = convolveNttExactInt24(sigTest, irTest, 1);
            for (var ci = 0; ci < 48; ci++) {
              var direct = 0;
              for (var hi = 0; hi < irTest.length; hi++) {
                if (((ci - hi) >= 0)) {
                  direct = (direct + (sigTest[(ci - hi)] * irTest[hi]));
                }
              }
              if (!((convFast[ci] === clampIntV3(direct, (-FULL_SCALE_24), FULL_SCALE_24)))) return false;
            }
            var irDense24 = new Int32Array(24);
            var sigDense32 = new Int32Array(32);
            for (var di = 0; di < 24; di++) {
              irDense24[di] = 16384;
            }
            for (var ds = 0; ds < 32; ds++) {
              sigDense32[ds] = FULL_SCALE_24;
            }
            var convDense = convolveNttExactInt24(sigDense32, irDense24, 393216);
            if (!(((convDense[23] === FULL_SCALE_24) && (convDense[31] === FULL_SCALE_24)))) return false;
            var irDense64 = new Int32Array(64);
            var sigDense80 = new Int32Array(80);
            for (var di64 = 0; di64 < 64; di64++) {
              irDense64[di64] = 16384;
            }
            for (var ds80 = 0; ds80 < 80; ds80++) {
              sigDense80[ds80] = FULL_SCALE_24;
            }
            var convDense64 = convolveNttExactInt24(sigDense80, irDense64, 1048576);
            if (!(((convDense64[63] === FULL_SCALE_24) && (convDense64[79] === FULL_SCALE_24)))) return false;
            var re64 = new Int32Array(64);
            var im64 = new Int32Array(64);
            var ref64 = new Int32Array(64);
            for (var fi = 0; fi < 64; fi++) {
              var fv = (((fi * 7919) % 1200000) - 600000);
              re64[fi] = fv;
              ref64[fi] = fv;
            }
            transformComplexQ22Into(re64, im64, false, false);
            transformComplexQ22Into(re64, im64, true, true);
            for (var fk = 0; fk < 64; fk++) {
              if (!(((Math.abs((re64[fk] - ref64[fk])) <= 8) && (Math.abs(im64[fk]) <= 8)))) return false;
            }
            var gtrPcm = renderFourierGuitarEventInt24([778], 24000, { "isClean": false });
            var cymPcm = renderFourierGuitarEventInt24([3200], 4096, { "fsSpec": { "voiceFamily": 6, "bwSpread": 2, "stiffnessMode": 3, "attackEdge": 3, "harmTilt": 3, "nttRoomEnable": 0 } });
            var pkG = 0;
            var pkC = 0;
            var diffGC = 0;
            for (var gi = 0; gi < 4096; gi++) {
              var ag = Math.abs(gtrPcm[gi]);
              var ac2 = Math.abs(cymPcm[gi]);
              if ((ag > pkG)) {
                pkG = ag;
              }
              if ((ac2 > pkC)) {
                pkC = ac2;
              }
              if ((gtrPcm[gi] !== cymPcm[gi])) {
                diffGC = (diffGC + 1);
              }
            }
            if (!(((((pkG >= 200000) && (pkG <= FULL_SCALE_24)) && (pkC >= 100000)) && (diffGC >= 3000)))) return false;
            if (!((gtrPcm[23999] === 0))) return false;
            var perEb = 617;
            var prevHfSum = 0;
            for (var cyc = 8; cyc <= 28; cyc++) {
              var hfAbsSum = 0;
              var baseIdx = (cyc * perEb);
              for (var pIdx = 1; pIdx < perEb; pIdx++) {
                hfAbsSum = (hfAbsSum + Math.abs((gtrPcm[(baseIdx + pIdx)] - gtrPcm[((baseIdx + pIdx) - 1)])));
              }
              if ((cyc > 8)) {
                if (!((hfAbsSum <= cleanZero(Math.trunc(((prevHfSum * 1025)) / 1000))))) return false;
              }
              prevHfSum = hfAbsSum;
            }
            return true;
          }
          var _opsObj = {
            VF1_BASE: VF1_BASE,
            VF1_SPAN: VF1_SPAN,
            NTT_PRIME: NTT_PRIME,
            VF_PRESETS_6: VF_PRESETS_6,
            PROTH_TAP: PROTH_TAP,
            FS1_BASE: 94208,
            FS1_SPAN: 4096,
            DATUM_CODE: encodeFS1Strict(FS1_PRESETS[0].spec),
            PRESETS: FS1_PRESETS,
            packPatchHex: packFS1HexStrict,
            unpackAndHealPatchHex: unpackAndHealFS1Strict,
            getPresetById: rawFS1Codec.getPresetById,
            FS_PRESETS_4: FS1_PRESETS,
            encodeFs12: encodeFs12,
            decodeFs12: decodeFs12,
            normalizeVfSpec: normalizeVfSpec,
            isNeutralVfSpec: isNeutralVfSpec,
            phiCarryDivInto: phiCarryDivInto,
            mulModP: mulModP,
            modPowP: modPowP,
            getTwiddlePlan: getTwiddlePlan,
            transformComplexQ22Into: transformComplexQ22Into,
            synthesizeRealWaveFromBinsIfft: synthesizeRealWaveFromBinsIfft,
            nttTransformInto: nttTransformInto,
            convolveNttExactInt24: convolveNttExactInt24,
            getDualPadTables: getDualPadTables,
            readHermiteWaveInt24: readHermiteWaveInt24,
            renderFourierGuitarEventInt24: renderFourierGuitarEventInt24,
            processVoiceFoundryEqInt24: processVoiceFoundryEqInt24,
            analyzeSingleCycleAndHarmonics32: analyzeSingleCycleAndHarmonics32,
            getVocalGlottalWave2048: getVocalGlottalWave2048,
            getDrumModalWaves16384: getDrumModalWaves16384
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeFS1Strict,
            decode: decodeFS1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_fourier_synth);
    })();

    (function registerCartridgeScope_1() {
      var VF1_PRESETS = [
      {
            "id": "vf_neutral_datum",
            "title": "Neutral 0-LSB Studio Datum (Bypass)",
            "label": "Neutral 0-LSB Studio Datum (Bypass)",
            "spec": {
                  "evenOddMode": 1,
                  "combFocus": 1,
                  "harmonicDecay": 1,
                  "scoopCenter": 1,
                  "scoopDepth": 1,
                  "eqTilt": 1
            }
      },
      {
            "id": "vf_warm_triode_wood",
            "title": "Warm H2 Triode Octave & Ribbon Silk",
            "label": "Warm H2 Triode Octave & Ribbon Silk",
            "spec": {
                  "evenOddMode": 2,
                  "combFocus": 1,
                  "harmonicDecay": 2,
                  "scoopCenter": 1,
                  "scoopDepth": 1,
                  "eqTilt": 2
            }
      },
      {
            "id": "vf_tight_rock_scoop",
            "title": "Tight 520 Hz 4x12 Rock Wall Scoop",
            "label": "Tight 520 Hz 4x12 Rock Wall Scoop",
            "spec": {
                  "evenOddMode": 2,
                  "combFocus": 3,
                  "harmonicDecay": 1,
                  "scoopCenter": 1,
                  "scoopDepth": 2,
                  "eqTilt": 0
            }
      },
      {
            "id": "vf_deep_metal_contour",
            "title": "Deep 780 Hz Heavy Chug V-Scoop",
            "label": "Deep 780 Hz Heavy Chug V-Scoop",
            "spec": {
                  "evenOddMode": 1,
                  "combFocus": 3,
                  "harmonicDecay": 0,
                  "scoopCenter": 2,
                  "scoopDepth": 3,
                  "eqTilt": 3
            }
      },
      {
            "id": "vf_singing_vocal_lead",
            "title": "Singing Octave-Bloom Lead Mid Bark",
            "label": "Singing Octave-Bloom Lead Mid Bark",
            "spec": {
                  "evenOddMode": 3,
                  "combFocus": 2,
                  "harmonicDecay": 2,
                  "scoopCenter": 0,
                  "scoopDepth": 0,
                  "eqTilt": 2
            }
      },
      {
            "id": "vf_vocal_pocket_carve",
            "title": "1150 Hz Vocal-Pocket Rhythm Carve",
            "label": "1150 Hz Vocal-Pocket Rhythm Carve",
            "spec": {
                  "evenOddMode": 1,
                  "combFocus": 0,
                  "harmonicDecay": 1,
                  "scoopCenter": 3,
                  "scoopDepth": 2,
                  "eqTilt": 1
            }
      }
];
      var VF1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 98304, "max": 102399}, "evenOddMode": {"kind": "int", "min": 0, "max": 3}, "combFocus": {"kind": "int", "min": 0, "max": 3}, "harmonicDecay": {"kind": "int", "min": 0, "max": 3}, "scoopCenter": {"kind": "int", "min": 0, "max": 3}, "scoopDepth": {"kind": "int", "min": 0, "max": 3}, "eqTilt": {"kind": "int", "min": 0, "max": 3}};
      var VF1_UI_SPEC = {
      "socketKind": "pcm_insert_int24",
      "patchPrefix": "VF1",
      "controls": [
            {
                  "key": "evenOddMode",
                  "label": "Even / Odd Harmonic Balance",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Hollow Odd Quack"
                        ],
                        [
                              1,
                              "1: Natural Balanced (Datum)"
                        ],
                        [
                              2,
                              "2: Warm Even Triode H2"
                        ],
                        [
                              3,
                              "3: Rich Octave Bloom H2/H4"
                        ]
                  ]
            },
            {
                  "key": "combFocus",
                  "label": "Pickup / Formant Comb Node",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Wide Neck Hollow"
                        ],
                        [
                              1,
                              "1: Natural Comb (Datum)"
                        ],
                        [
                              2,
                              "2: Vocal-Mid Formant Peak"
                        ],
                        [
                              3,
                              "3: Tight Bridge Bite"
                        ]
                  ]
            },
            {
                  "key": "harmonicDecay",
                  "label": "Upper-Harmonic Decay Speed",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Fast Percussive Pluck"
                        ],
                        [
                              1,
                              "1: Natural Decay (Datum)"
                        ],
                        [
                              2,
                              "2: Singing Sustain Bloom"
                        ],
                        [
                              3,
                              "3: Infinite Organ/EBow Hold"
                        ]
                  ]
            },
            {
                  "key": "scoopCenter",
                  "label": "Mid-Scoop Center Hz",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: 380 Hz (Boxiness/Mud)"
                        ],
                        [
                              1,
                              "1: 520 Hz (4x12 Rock Wood)"
                        ],
                        [
                              2,
                              "2: 780 Hz (Heavy Metal V)"
                        ],
                        [
                              3,
                              "3: 1150 Hz (Vocal Pocket)"
                        ]
                  ]
            },
            {
                  "key": "scoopDepth",
                  "label": "Scoop / Mid-Bark Depth",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: +4 dB Mid Bark Push"
                        ],
                        [
                              1,
                              "1: 0 dB Flat (Datum)"
                        ],
                        [
                              2,
                              "2: -4 dB Studio Scoop"
                        ],
                        [
                              3,
                              "3: -9 dB Deep Metal Scoop"
                        ]
                  ]
            },
            {
                  "key": "eqTilt",
                  "label": "4-Band Spectral Tilt & Fizz",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Sub-Tight & Crisp Bite"
                        ],
                        [
                              1,
                              "1: 0 dB Flat (Datum)"
                        ],
                        [
                              2,
                              "2: Warm Chest & Ribbon Silk"
                        ],
                        [
                              3,
                              "3: Smile + <4800 Hz Fizz Cut"
                        ]
                  ]
            }
      ],
      "title": "VF1 Fourier Voice Foundry & Mid-Scoop"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.voice_foundry",
        kind: "codec",
        requires: ["dqf.fourier_synth"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "12-bit Fourier Voice Foundry & Phi_s-conserving Parametric Mid-Scoop Shaper (VF1 98304..102399) controlling Even/Odd harmonic balance, pickup/formant comb node, harmonic decay speed, scoop center (380..1150 Hz), L2-compensated scoop depth, and 4-band spectral tilt.",
          in: "12-bit VF1 spec { evenOddMode: 0..3, combFocus: 0..3, harmonicDecay: 0..3, scoopCenter: 0..3, scoopDepth: 0..3, eqTilt: 0..3 } or VF1 hex",
          out: "VF1 Chiral16 1-bit self-healing patch code + 0-LSB neutral datum bypass + L2-compensated 24-bit Scoop/EQ shaping",
          rosettaRef: ["KERNEL", "L01", "L12", "S17", "S20", "S23", "S36"],
          patch: {"prefix": "VF1", "base": 98304, "span": 4096, "fields": [["evenOddMode", 2], ["combFocus", 2], ["harmonicDecay", 2], ["scoopCenter", 2], ["scoopDepth", 2], ["eqTilt", 2]]},
          guards: ["Enforce exact 0-LSB identity bypass at neutral datum {1, 1, 1, 1, 1, 1} so Factory Golden Baselines #1..#3 (#90A8) remain untouched.", "Conserve remainder bits via 53-bit Phi_s carry and apply isqrt53 L2 energy compensation on mid-scoops below [L12] 7,071 bps passive headroom."]
        },
        uiSpec: VF1_UI_SPEC,
        datum: function () { return {"evenOddMode": 1, "combFocus": 1, "harmonicDecay": 1, "scoopCenter": 1, "scoopDepth": 1, "eqTilt": 1}; },
        create: function (ports) {
          var fsPort = ports["dqf.fourier_synth"];
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var rawVF1Codec = DQF.createXx1Codec({
            prefix: "VF1",
            base: 98304,
            span: 4096,
            xorMask16: 51923,
            fields: [["evenOddMode", 2], ["combFocus", 2], ["harmonicDecay", 2], ["scoopCenter", 2], ["scoopDepth", 2], ["eqTilt", 2]],
            defaults: {"evenOddMode": 1, "combFocus": 1, "harmonicDecay": 1, "scoopCenter": 1, "scoopDepth": 1, "eqTilt": 1},
            presets: VF1_PRESETS
          });
          function encodeVF1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "VF1.encode");
              if (n < 98304 || n > 102399) {
                throw new RangeError("VF1.encode: code " + n + " outside [98304..102399] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawVF1Codec.encode(VF1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("VF1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.voice_foundry", input, "VF1_SPEC", VF1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawVF1Codec.encode(input);
          }
          function unpackAndHealVF1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("VF1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "VF1" || trimmed.length !== 11) {
              throw new RangeError("VF1.unpackAndHealPatchHex: invalid VF1 prefix or frame length (CLASS-35/39).");
            }
            return rawVF1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeVF1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealVF1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "VF1.decode");
            if (c < 98304 || c > 102399) {
              throw new RangeError("VF1.decode: code " + c + " outside [98304..102399] (CLASS-35).");
            }
            return rawVF1Codec.decode(c);
          }
          function packVF1HexStrict(specOrCode) {
            return rawVF1Codec.packPatchHex(encodeVF1Strict(specOrCode));
          }
          function encodeVf12(specOrCode) {
            /* @dqf:L1980 [= MESH] */
            return encodeVF1Strict(specOrCode);
          }
          function decodeVf12(codeOrHex) {
            /* @dqf:L1986 [= MESH] */
            return decodeVF1Strict(codeOrHex);
          }
          function normalizeVfSpec(raw) {
            /* @dqf:L1992 [= MESH] */
            return fsPort.ops.normalizeVfSpec(raw);
          }
          function isNeutralVfSpec(raw) {
            /* @dqf:L1998 [= MESH] */
            return fsPort.ops.isNeutralVfSpec(raw);
          }
          function processVoiceFoundryEqInt24(pcmIn, vfSpecIn) {
            /* @dqf:L2004 [? DAMPER] */
            return fsPort.ops.processVoiceFoundryEqInt24(pcmIn, vfSpecIn);
          }
          function analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths) {
            /* @dqf:L2010 [= MESH] */
            return fsPort.ops.analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths);
          }
          function verifyCompiledBrick() {
            if (!rawVF1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeVF1Strict(102400); },
              function () { decodeVF1Strict((98304 * 2 + 1) / 2); },
              function () { decodeVF1Strict(-1 * 0); },
              function () { unpackAndHealVF1Strict("ZZ900000000"); },
              function () { encodeVF1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var datumCode = encodeVF1Strict(VF1_PRESETS[0].spec);
            if (!(isNeutralVfSpec(decodeVF1Strict(datumCode)))) return false;
            var probeIn = new Int32Array(2048);
            for (var i = 0; i < 2048; i++) {
              probeIn[i] = (((i * 7919) % 2400000) - 1200000);
            }
            probeIn[0] = 0;
            probeIn[2047] = 0;
            var bypassed = processVoiceFoundryEqInt24(probeIn, decodeVF1Strict(datumCode));
            if (!((bypassed === probeIn))) return false;
            var fsOps = fsPort.ops;
            var gtrRaw = fsOps.renderFourierGuitarEventInt24([1100], 9600, { "isClean": true });
            var scooped = processVoiceFoundryEqInt24(gtrRaw, VF1_PRESETS[3].spec);
            if (!(((scooped[0] === 0) && (scooped[(scooped.length - 1)] === 0)))) return false;
            var diffCount = 0;
            for (var k = 64; k < 4096; k++) {
              if ((scooped[k] !== gtrRaw[k])) {
                diffCount = (diffCount + 1);
              }
            }
            if (!((diffCount >= 2000))) return false;
            var cyc = analyzeSingleCycleAndHarmonics32(gtrRaw, 1100);
            if (!(((cyc.periodSamples >= 420) && (cyc.periodSamples <= 452)))) return false;
            if (!(((cyc.harm32Permil[0] >= 600) && (cyc.h2ToH1Permil >= 350)))) return false;
            if (!(((cyc.evenBps + cyc.oddBps) === 10000))) return false;
            return true;
          }
          var _opsObj = {
            VF1_BASE: 98304,
            VF1_SPAN: 4096,
            DATUM_CODE: encodeVF1Strict(VF1_PRESETS[0].spec),
            PRESETS: VF1_PRESETS,
            packPatchHex: packVF1HexStrict,
            unpackAndHealPatchHex: unpackAndHealVF1Strict,
            getPresetById: rawVF1Codec.getPresetById,
            VF_PRESETS_6: VF1_PRESETS,
            encodeVf12: encodeVf12,
            decodeVf12: decodeVf12,
            normalizeVfSpec: normalizeVfSpec,
            isNeutralVfSpec: isNeutralVfSpec,
            processVoiceFoundryEqInt24: processVoiceFoundryEqInt24,
            analyzeSingleCycleAndHarmonics32: analyzeSingleCycleAndHarmonics32
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeVF1Strict,
            decode: decodeVF1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_fourier_synth);
    })();

    return DQF;
  }

  install_music_fourier_synth._dqfInstallId = "install_music_fourier_synth";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_fourier_synth);
  }
  if (root && root.DQF) {
    root.DQF.install_music_fourier_synth = install_music_fourier_synth;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_fourier_synth: install_music_fourier_synth };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
