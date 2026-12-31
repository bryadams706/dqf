/* @dqf-generated-from src/dqf/music_chord_progression.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_chord_progression.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_chord_progression.cart.dqf
 * Bricks (1): dqf.chord_progression
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_chord_progression(DQF) {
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
        id: "dqf.chord_progression",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.dsp_filter", "dqf.music_lattice"],
        legacyAlias: "progression",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Meso-Orbit single-coordinate Z[sqrt(2)] L02 Major/Minor/Dom7 progression codec & parsimonious voice-leader.",
          in: "[A_c, B_c] progression coordinate in Z[sqrt(2)] or 16-bit CX1 4-chord Roman descriptor",
          out: "L02 functional chord tape (4:5:6 Major, 10:12:15 Minor, 4:5:6:7 V7, I vs i) & [tonic, 2*tonic) voice-led PCM",
          rosettaRef: ["L02", "L12", "S08", "S23"],
          patch: {"prefix": "CX1", "base": 196608, "span": 65536, "fields": [["c0", 4], ["c1", 4], ["c2", 4], ["c3", 4]]},
          guards: ["Verify exact L02 unwinding empirically in Node whenever adding new progression seed coordinates."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "CX1 Functional Roman Progression", "patchPrefix": "CX1", "controls": [{"key": "c0", "label": "Bar 1 Roman", "kind": "range", "bits": 4, "min": 0, "max": 15, "def": 13}, {"key": "c1", "label": "Bar 2 Roman", "kind": "range", "bits": 4, "min": 0, "max": 15, "def": 5}, {"key": "c2", "label": "Bar 3 Roman", "kind": "range", "bits": 4, "min": 0, "max": 15, "def": 9}, {"key": "c3", "label": "Bar 4 Roman", "kind": "range", "bits": 4, "min": 0, "max": 15, "def": 0}]},
        datum: function () { return {"c0": 13, "c1": 5, "c2": 9, "c3": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var dspPort = ports["dqf.dsp_filter"];
          var mPort = ports["dqf.music_lattice"];
          var SAMPLE_RATE = 48000;
          var CX1_BASE = 196608;
          var CX1_LIMIT = 262144;
          var PROGRESSION_LIBRARY_8 = [{"id": "aeolian_anthem", "seed": [-3, 10], "title": "Aeolian Anthem (vi \u2192 IV \u2192 V7 \u2192 i)", "style": "Anthem / Pop-Minor"}, {"id": "pell_classical", "seed": [17, 12], "title": "Pell Classical (#IV\u00b0 \u2192 IV \u2192 V7 \u2192 I)", "style": "Classical / Pell"}, {"id": "soul_turnaround", "seed": [-4, 9], "title": "Soul Turnaround (ii \u2192 bVII \u2192 IV \u2192 V7 \u2192 i)", "style": "Soul / Jazz-Modal"}, {"id": "modal_plagal", "seed": [-10, -3], "title": "Modal Plagal Borrow (VI \u2192 bIII \u2192 iv \u2192 I)", "style": "Cinematic Major"}, {"id": "mixolydian_drive", "seed": [9, -2], "title": "Mixolydian Drive (bVII \u2192 IV \u2192 V7 \u2192 i)", "style": "Rock / Celtic"}, {"id": "andalusian_epic", "seed": [-12, 30], "title": "Andalusian Sci-Fi (iii \u2192 bvi \u2192 IV \u2192 V7 \u2192 i)", "style": "Sci-Fi / Flamenco"}, {"id": "septimal_blues", "seed": [4, 7], "title": "Septimal Blues (II7 \u2192 bVII7 \u2192 v \u2192 I)", "style": "7-Limit Barbershop"}, {"id": "counter_grand", "seed": [24, 17], "title": "Counter-Anchor (V/V \u2192 #IV\u00b0 \u2192 IV \u2192 V7 \u2192 I)", "style": "Extended Cadence"}, {"id": "grunge_teen_spirit", "seed": [-27, -17], "title": "Seattle Chiral Planing (bVI \u2192 bIII \u2192 IV \u2192 i)", "style": "90s Grunge Planing"}, {"id": "grunge_heart_box", "seed": [15, -6], "title": "Heart-Shaped Drag (bVI \u2192 i \u2192 IV \u2192 i)", "style": "90s Brooding Grunge"}, {"id": "grunge_sludge_aic", "seed": [-47, -22], "title": "Dirt Phrygian Half-Step (bII5 \u2192 V5 \u2192 IV5 \u2192 i5)", "style": "Drop-D Sludge"}, {"id": "grunge_black_hole", "seed": [5, -12], "title": "Tritone Sun Planing (bIII \u2192 III \u2192 bVI \u2192 #IV\u00b0 \u2192 i)", "style": "90s Psych Grunge"}, {"id": "synth_outrun_prog", "seed": [-50, -28], "title": "Outrun Night Drive (bVII \u2192 ii \u2192 bVI \u2192 i)", "style": "80s Dark Synthwave"}, {"id": "pumpkins_cherub", "seed": [-56, -50], "title": "Siamese Dream Wall (II \u2192 bVII \u2192 bVI \u2192 i)", "style": "Pumpkins Sus2/#11"}, {"id": "apc_judith", "seed": [-45, -25], "title": "Mer de Noms 12/8 (bVII \u2192 bVI \u2192 III \u2192 i)", "style": "APC Compound Duplex"}, {"id": "staind_awhile", "seed": [-71, -15], "title": "Pedal-Drone Ballad (bIII \u2192 iv \u2192 II \u2192 bVII \u2192 i)", "style": "Staind / Unplugged"}, {"id": "alt_slash_walkdown", "seed": [-19, 14], "title": "Slash-Bass Walkdown (I \u2192 V/7 \u2192 vi7 \u2192 IVadd9)", "style": "90s Alt Slash Walk"}, {"id": "incubus_dorian_m7", "seed": [-31, 21], "title": "Dorian Pocket 7ths (i7 \u2192 iv7 \u2192 bVIIsus2 \u2192 I)", "style": "Incubus / STP Groove"}, {"id": "cornell_mediant", "seed": [29, -18], "title": "Chromatic Mediant Sigh (i \u2192 III \u2192 IV \u2192 iv \u2192 i)", "style": "Cornell / Soundgarden"}, {"id": "chamber_cello_elegy", "seed": [-23, 17], "title": "Chamber Cello Elegy (vi7 \u2192 II7 \u2192 IVadd9 \u2192 I)", "style": "Chamber Rock / Quartet"}];
          var ROMAN_DEGREE_MAP = {"1:1M": "I", "1:1m": "i", "16:15M": "bII", "16:15m": "bii", "10:9M": "II", "10:9m": "ii", "9:8M": "II", "9:8m": "ii", "8:7M": "II7", "8:7m": "ii7", "7:6M": "bIII7", "7:6m": "biii7", "6:5M": "bIII", "6:5m": "biii", "5:4M": "III", "5:4m": "iii", "4:3M": "IV", "4:3m": "iv", "11:8M": "IV+", "11:8m": "iv+", "7:5M": "#IV\u00b0", "7:5m": "#iv\u00b0", "17:12M": "#IV\u00b0", "17:12m": "#iv\u00b0", "24:17M": "V/V", "24:17m": "v/V", "10:7M": "bV", "10:7m": "bv", "3:2M": "V", "3:2m": "v", "8:5M": "bVI", "8:5m": "bvi", "5:3M": "VI", "5:3m": "vi", "12:7M": "VI7", "12:7m": "vi7", "7:4M": "bVII7", "7:4m": "bvii7", "16:9M": "bVII", "16:9m": "bvii", "9:5M": "bVII", "9:5m": "bvii", "15:8M": "vii\u00b0", "15:8m": "vii\u00b0"};
          var TONAL_5LIM_ROOTS_12 = [[1, 1], [16, 15], [9, 8], [6, 5], [5, 4], [4, 3], [17, 12], [3, 2], [8, 5], [5, 3], [16, 9], [15, 8]];
          var ALLOWED_TONAL_ROOT_KEYS = {"1:1": 1, "16:15": 1, "10:9": 1, "9:8": 1, "6:5": 1, "5:4": 1, "4:3": 1, "7:5": 1, "17:12": 1, "24:17": 1, "3:2": 1, "8:5": 1, "5:3": 1, "16:9": 1, "9:5": 1, "15:8": 1};
          var ROMAN_PALETTE_16 = [{"idx": 0, "roman": "i", "rootNum": 1, "rootDen": 1, "minor": true}, {"idx": 1, "roman": "I", "rootNum": 1, "rootDen": 1, "minor": false}, {"idx": 2, "roman": "bII", "rootNum": 16, "rootDen": 15, "minor": false}, {"idx": 3, "roman": "ii", "rootNum": 9, "rootDen": 8, "minor": true}, {"idx": 4, "roman": "II", "rootNum": 9, "rootDen": 8, "minor": false}, {"idx": 5, "roman": "bIII", "rootNum": 6, "rootDen": 5, "minor": false}, {"idx": 6, "roman": "iii", "rootNum": 5, "rootDen": 4, "minor": true}, {"idx": 7, "roman": "III", "rootNum": 5, "rootDen": 4, "minor": false}, {"idx": 8, "roman": "iv", "rootNum": 4, "rootDen": 3, "minor": true}, {"idx": 9, "roman": "IV", "rootNum": 4, "rootDen": 3, "minor": false}, {"idx": 10, "roman": "#IV\u00b0", "rootNum": 17, "rootDen": 12, "minor": true}, {"idx": 11, "roman": "v", "rootNum": 3, "rootDen": 2, "minor": true}, {"idx": 12, "roman": "V7", "rootNum": 3, "rootDen": 2, "minor": false, "forceDom7": true}, {"idx": 13, "roman": "bVI", "rootNum": 8, "rootDen": 5, "minor": false}, {"idx": 14, "roman": "vi", "rootNum": 5, "rootDen": 3, "minor": true}, {"idx": 15, "roman": "bVII", "rootNum": 16, "rootDen": 9, "minor": false}];
          var CX1_ALLOWED_KEYS = {"code": 1, "c0": 1, "c1": 1, "c2": 1, "c3": 1, "indices": 1};
          function toNum53Cx(v) {
            /* @dqf:L152 [= MESH] */
            if (((typeof (v)) === "number")) {
              return cleanZero(cleanZero(Math.trunc(v)));
            }
            return cleanZero((parseInt(String(v), 10) || 0));
          }
          function getProgressionPresetById(id) {
            /* @dqf:L159 [= MESH] */
            for (var i = 0; i < PROGRESSION_LIBRARY_8.length; i++) {
              if ((PROGRESSION_LIBRARY_8[i].id === id)) {
                return PROGRESSION_LIBRARY_8[i];
              }
            }
            return PROGRESSION_LIBRARY_8[0];
          }
          function fromPayload16(u16) {
            /* @dqf:L170 [= MESH] */
            return cleanZero((CX1_BASE + (cleanZero(Math.trunc((u16 || 0))) & 65535)));
          }
          function checkCxNibble(val, defVal, lbl) {
            /* @dqf:L176 [= MESH] */
            if ((val === undefined)) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(val, lbl);
            if (((n < 0) || (n > 15))) {
              throw new RangeError((((("dqf.chord_progression.encode: " + lbl) + "=") + n) + " outside [0..15]"));
            }
            return n;
          }
          function encodeCustomProg16(indicesIn) {
            /* @dqf:L187 [= MESH] */
            if (((typeof (indicesIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(indicesIn, "CX1.encode");
              if (((cNum < CX1_BASE) || (cNum >= CX1_LIMIT))) {
                throw new RangeError((("dqf.chord_progression: out-of-keyway CX1 code " + indicesIn) + " (expected 196608..262143)"));
              }
              return cleanZero(cNum);
            }
            if (((indicesIn === undefined) || (indicesIn === null))) {
              return cleanZero((CX1_BASE + ((13 | (((5) | 0) << (4))) | (((9) | 0) << (8)))));
            }
            if (Array.isArray(indicesIn)) {
              var a0 = checkCxNibble(indicesIn[0], 13, "CX1[0]");
              var a1 = checkCxNibble(indicesIn[1], 5, "CX1[1]");
              var a2 = checkCxNibble(indicesIn[2], 9, "CX1[2]");
              var a3 = checkCxNibble(indicesIn[3], 0, "CX1[3]");
              return cleanZero((CX1_BASE + (((a0 | (((a1) | 0) << (4))) | (((a2) | 0) << (8))) | (((a3) | 0) << (12)))));
            }
            if (((typeof (indicesIn)) !== "object")) {
              throw new TypeError("dqf.chord_progression.encode: expected CX1 spec object, array, or integer code");
            }
            var ks = Object.keys(indicesIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(CX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.chord_progression.encode: unknown CX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(indicesIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(indicesIn.code, "CX1.encode.code");
              if (((cOnly < CX1_BASE) || (cOnly >= CX1_LIMIT))) {
                throw new RangeError(("dqf.chord_progression: out-of-keyway CX1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            if ((Array.isArray(indicesIn.indices) && (indicesIn.c0 === undefined))) {
              var arr = indicesIn.indices;
              var b0 = checkCxNibble(arr[0], 13, "CX1.indices[0]");
              var b1 = checkCxNibble(arr[1], 5, "CX1.indices[1]");
              var b2 = checkCxNibble(arr[2], 9, "CX1.indices[2]");
              var b3 = checkCxNibble(arr[3], 0, "CX1.indices[3]");
              return cleanZero((CX1_BASE + (((b0 | (((b1) | 0) << (4))) | (((b2) | 0) << (8))) | (((b3) | 0) << (12)))));
            }
            var c0 = checkCxNibble(indicesIn.c0, 13, "CX1.c0");
            var c1 = checkCxNibble(indicesIn.c1, 5, "CX1.c1");
            var c2 = checkCxNibble(indicesIn.c2, 9, "CX1.c2");
            var c3 = checkCxNibble(indicesIn.c3, 0, "CX1.c3");
            return cleanZero((CX1_BASE + (((c0 | (((c1) | 0) << (4))) | (((c2) | 0) << (8))) | (((c3) | 0) << (12)))));
          }
          function decodeCustomProg16(codeIn) {
            /* @dqf:L238 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "CX1.decode");
            if (((w < CX1_BASE) || (w >= CX1_LIMIT))) {
              throw new RangeError((("dqf.chord_progression: out-of-keyway CX1 code " + codeIn) + " (expected 196608..262143)"));
            }
            var p16 = ((w - CX1_BASE) & 65535);
            return [(p16 & 15), ((((p16) >>> 0) >>> (4)) & 15), ((((p16) >>> 0) >>> (8)) & 15), ((((p16) >>> 0) >>> (12)) & 15)];
          }
          function crc16Cx1(b0, b1) {
            /* @dqf:L249 [= MESH] */
            var crc = 65535;
            var arr = [(b0 & 255), (b1 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((arr[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 21930) & 65535);
          }
          function byteToHex2Cx(v) {
            /* @dqf:L267 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyCx(s) {
            /* @dqf:L274 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packProgPatchHex(codeOrArr) {
            /* @dqf:L287 [= MESH] */
            var w = (((typeof (codeOrArr)) === "number") ? encodeCustomProg16(codeOrArr) : encodeCustomProg16(codeOrArr));
            decodeCustomProg16(w);
            var p16 = ((w - CX1_BASE) & 65535);
            var b0 = ((((p16) >>> 0) >>> (8)) & 255);
            var b1 = (p16 & 255);
            var tag = crc16Cx1(b0, b1);
            return (((("CX1" + byteToHex2Cx(b0)) + byteToHex2Cx(b1)) + byteToHex2Cx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Cx((tag & 255)));
          }
          function packPatchHex(codeOrArr) {
            /* @dqf:L303 [= MESH] */
            return packProgPatchHex(codeOrArr);
          }
          function unpackAndHealProgPatchHex(hexStr) {
            /* @dqf:L309 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("CX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "CX1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.chord_progression: foreign prefix on CX1 wire.");
              }
            }
            var clean = stripHexOnlyCx(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.chord_progression: expected 8 hex digits after CX1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((crc16Cx1(buf[0], buf[1]) !== ((((buf[2]) | 0) << (8)) | buf[3]))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if ((crc16Cx1(buf[0], buf[1]) === ((((buf[2]) | 0) << (8)) | buf[3]))) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.chord_progression: unrecoverable >1-bit CX1 fault.");
              }
            }
            var wOk = (CX1_BASE + (((((buf[0]) | 0) << (8)) | buf[1]) & 65535));
            var idx4 = decodeCustomProg16(wOk);
            var cxSpec = { "code": wOk, "c0": idx4[0], "c1": idx4[1], "c2": idx4[2], "c3": idx4[3], "indices": idx4 };
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "indices": idx4, "spec": cxSpec, "decoded": cxSpec, "healedBit": healedBit, "flippedBit": healedBit, "hex": packProgPatchHex(wOk) };
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L355 [= MESH] */
            return unpackAndHealProgPatchHex(hexStr);
          }
          function classifyChordIntervals(rootNum, rootDen, isMinor, isPreResolutionV, optVoicingMode) {
            /* @dqf:L361 [= MESH] */
            var vMode = cleanZero(Math.trunc((optVoicingMode || 0)));
            if ((vMode === 1)) {
              return { "quality": "pow5", "suffix": "5", "intervals": [[1, 1], [3, 2], [2, 1]] };
            }
            if ((vMode === 2)) {
              var isTri2 = ((((rootNum === 17) && (rootDen === 12)) || ((rootNum === 7) && (rootDen === 5))) || (((rootNum === 1) && (rootDen === 1)) && isMinor));
              if (isTri2) {
                return { "quality": "pow5", "suffix": "5", "intervals": [[1, 1], [3, 2], [2, 1]] };
              }
              return { "quality": "planed", "suffix": "", "intervals": [[1, 1], [5, 4], [3, 2]] };
            }
            if ((vMode === 3)) {
              return { "quality": "dom7", "suffix": "7", "intervals": [[1, 1], [5, 4], [3, 2], [16, 9]] };
            }
            if ((vMode === 4)) {
              return { "quality": "quartal", "suffix": "sus4", "intervals": [[1, 1], [4, 3], [3, 2], [16, 9]] };
            }
            if ((vMode === 5)) {
              var isWarmAdd9 = (((rootNum === 8) && (rootDen === 5)) || ((rootNum === 4) && (rootDen === 3)));
              return { "quality": "sus2", "suffix": (isWarmAdd9 ? "add9" : "sus2"), "intervals": (isWarmAdd9 ? [[1, 1], [9, 8], [5, 4], [3, 2]] : [[1, 1], [9, 8], [3, 2], [2, 1]]) };
            }
            if ((vMode === 6)) {
              return { "quality": "pedal", "suffix": "add9", "intervals": [[1, 1], [3, 2], [9, 8]] };
            }
            var isTritone = (((((rootNum === 17) && (rootDen === 12)) || ((rootNum === 7) && (rootDen === 5))) || ((rootNum === 24) && (rootDen === 17))) || ((rootNum === 15) && (rootDen === 8)));
            if (isTritone) {
              return { "quality": "dim", "suffix": "\u00b0", "intervals": [[1, 1], [6, 5], [7, 5]] };
            }
            var isSeptimalDom = ((!isMinor) && (((((rootNum === 3) && (rootDen === 2)) && isPreResolutionV) || ((rootNum === 7) && (rootDen === 4))) || ((rootNum === 8) && (rootDen === 7))));
            if (isSeptimalDom) {
              var dom7Iv = ((((rootNum === 7) && (rootDen === 4)) || ((rootNum === 8) && (rootDen === 7))) ? [7, 4] : [16, 9]);
              return { "quality": "dom7", "suffix": "7", "intervals": [[1, 1], [5, 4], [3, 2], dom7Iv] };
            }
            if (isMinor) {
              return { "quality": "min", "suffix": "m", "intervals": [[1, 1], [6, 5], [3, 2]] };
            }
            return { "quality": "maj", "suffix": "", "intervals": [[1, 1], [5, 4], [3, 2]] };
          }
          function buildVoiceLedChordTenths(chordStage, tonicHzIn, optPrevVoices) {
            /* @dqf:L405 [= MESH] */
            var tonicT = Math.max(400, (cleanZero(Math.trunc((tonicHzIn || 264))) * 10));
            var halfT = cleanZero(Math.trunc((tonicT) / 2));
            var twoT = (tonicT * 2);
            var rNum = (chordStage.rootNum || 1);
            var rDen = (chordStage.rootDen || 1);
            var bNum = (chordStage.bassRootNum || rNum);
            var bDen = (chordStage.bassRootDen || rDen);
            var bassT = truncDivV3((tonicT * bNum), (2 * bDen));
            var _wbCap_1 = 32, _wbCnt_1 = 0;
            while ((bassT < halfT)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.chord_progression: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              bassT = (bassT * 2);
            }
            var _wbCap_2 = 32, _wbCnt_2 = 0;
            while ((bassT >= tonicT)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.chord_progression: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              bassT = cleanZero(Math.trunc((bassT) / 2));
            }
            var ivs = (chordStage.intervals || [[1, 1], [5, 4], [3, 2]]);
            var voices = [];
            for (var i = 0; i < ivs.length; i++) {
              var f = truncDivV3(((tonicT * rNum) * ivs[i][0]), (rDen * ivs[i][1]));
              var _wbCap_3 = 32, _wbCnt_3 = 0;
              while ((f < tonicT)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.chord_progression: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                f = (f * 2);
              }
              var _wbCap_4 = 32, _wbCnt_4 = 0;
              while ((f >= twoT)) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.chord_progression: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                f = cleanZero(Math.trunc((f) / 2));
              }
              voices.push(f);
            }
            (voices).sort(function (x, y) { return (x - y); });
            if (((!Array.isArray(optPrevVoices)) || (optPrevVoices.length === 0))) {
              return { "bassTenths": bassT, "voiceTenths": voices };
            }
            var minF = cleanZero(Math.trunc(((tonicT * 5)) / 8));
            var maxF = cleanZero(Math.trunc(((tonicT * 11)) / 4));
            var minGap = cleanZero(Math.trunc((tonicT) / 11));
            var maxSpan = cleanZero(Math.trunc(((tonicT * 7)) / 4));
            var centerT = cleanZero(Math.trunc(((tonicT * 3)) / 2));
            var nV = voices.length;
            var totalCombos = 1;
            for (var p = 0; p < nV; p++) {
              totalCombos = (totalCombos * 3);
            }
            var bestVoices = voices;
            var bestCost = 2147483647;
            for (var mask = 0; mask < totalCombos; mask++) {
              var tmp = mask;
              var cand = [];
              var inRange = true;
              for (var vi = 0; vi < nV; vi++) {
                var dig = (tmp % 3);
                tmp = cleanZero(Math.trunc((tmp) / 3));
                var fv = ((dig === 0) ? cleanZero(Math.trunc((voices[vi]) / 2)) : ((dig === 1) ? voices[vi] : (voices[vi] * 2)));
                if (((fv < minF) || (fv > maxF))) {
                  inRange = false;
                } else {
                  cand.push(fv);
                }
              }
              if (inRange) {
                (cand).sort(function (a, b) { return (a - b); });
                if (((cand[(nV - 1)] - cand[0]) <= maxSpan)) {
                  var spacingOk = true;
                  var sumV = cand[0];
                  for (var g = 1; g < nV; g++) {
                    if (((cand[g] - cand[(g - 1)]) < minGap)) {
                      spacingOk = false;
                    }
                    sumV = (sumV + cand[g]);
                  }
                  if (spacingOk) {
                    var cost = 0;
                    for (var k = 0; k < nV; k++) {
                      var refV = optPrevVoices[Math.min(k, (optPrevVoices.length - 1))];
                      cost = (cost + Math.abs((cand[k] - refV)));
                    }
                    var meanV = truncDivV3(sumV, nV);
                    cost = (cost + cleanZero(Math.trunc((Math.abs((meanV - centerT))) / 4)));
                    if ((cost < bestCost)) {
                      bestCost = cost;
                      bestVoices = cand;
                    }
                  }
                }
              }
            }
            return { "bassTenths": bassT, "voiceTenths": bestVoices };
          }
          function voiceLeadSequence(chords, tonicHzIn) {
            /* @dqf:L486 [= MESH] */
            var list = (Array.isArray(chords) ? chords : []);
            var out = [];
            var prev = null;
            for (var i = 0; i < list.length; i++) {
              var vl = buildVoiceLedChordTenths(list[i], tonicHzIn, prev);
              out.push(vl);
              prev = vl.voiceTenths;
            }
            return out;
          }
          function findNearestRomanPaletteIdx(chordObj) {
            /* @dqf:L500 [= MESH] */
            if ((!chordObj)) {
              return 0;
            }
            var mOps = mPort.ops;
            var targetC = mOps.centsTenthsFromRatio((chordObj.rootNum || 1), (chordObj.rootDen || 1));
            var wantMin = Boolean(chordObj.minor);
            var wantDom7 = (chordObj.quality === "dom7");
            var bestIdx = 0;
            var bestScore = 999999;
            for (var i = 0; i < ROMAN_PALETTE_16.length; i++) {
              var p = ROMAN_PALETTE_16[i];
              var pC = mOps.centsTenthsFromRatio(p.rootNum, p.rootDen);
              var rawD = Math.abs((pC - targetC));
              var circD = Math.min(rawD, (12000 - rawD));
              var penalty = (((Boolean(p.minor) !== wantMin) ? 140 : 0) + ((Boolean(p.forceDom7) !== wantDom7) ? 60 : 0));
              if (((circD + penalty) < bestScore)) {
                bestScore = (circD + penalty);
                bestIdx = i;
              }
            }
            return bestIdx;
          }
          function stripTrailingCharCx(s, ch) {
            /* @dqf:L524 [= MESH] */
            if (((s.length > 0) && (s.charAt((s.length - 1)) === ch))) {
              return s.slice(0, (s.length - 1));
            }
            return s;
          }
          function compileCustomRomanProgression(codeOrIndices, optVoicingMode) {
            /* @dqf:L533 [= MESH] */
            var mOps = mPort.ops;
            var vMode = cleanZero(Math.trunc((optVoicingMode || 0)));
            var idxs = (((typeof (codeOrIndices)) === "number") ? decodeCustomProg16(codeOrIndices) : decodeCustomProg16(encodeCustomProg16(codeOrIndices)));
            var code16 = encodeCustomProg16(idxs);
            var chords = [];
            var romList = [];
            for (var i = 0; i < 4; i++) {
              var p = (ROMAN_PALETTE_16[idxs[i]] || ROMAN_PALETTE_16[0]);
              var cls = classifyChordIntervals(p.rootNum, p.rootDen, p.minor, Boolean(p.forceDom7), vMode);
              if ((p.forceDom7 && (vMode === 0))) {
                cls = { "quality": "dom7", "suffix": "7", "intervals": [[1, 1], [5, 4], [3, 2], [16, 9]] };
              }
              var roman = p.roman;
              if ((vMode === 1)) {
                roman = (p.roman.split("\u00b0").join("").split("7").join("") + "5");
              } else {
                if ((vMode === 3)) {
                  roman = (stripTrailingCharCx(p.roman, "7") + "7");
                } else {
                  if ((vMode === 4)) {
                    roman = (stripTrailingCharCx(p.roman, "7") + "sus4");
                  }
                }
              }
              var qTag = ((cls.quality === "pow5") ? "5" : ((cls.quality === "planed") ? "M*" : ((cls.quality === "quartal") ? "Q4" : ((cls.quality === "sus2") ? "sus2" : ((cls.quality === "pedal") ? "drn" : (p.minor ? "m" : ((cls.quality === "dom7") ? "7" : ((cls.quality === "dim") ? "\u00b0" : "M"))))))));
              romList.push(roman);
              chords.push({ "idx": (i + 1), "paletteIdx": p.idx, "pair": [p.rootNum, (p.minor ? (-p.rootDen) : p.rootDen)], "op": ((i === 3) ? 7 : (i & 3)), "roman": roman, "quality": cls.quality, "rootNum": p.rootNum, "rootDen": p.rootDen, "minor": (((vMode === 2) && (cls.quality === "planed")) ? false : Boolean(p.minor)), "pulses": 4, "intervals": cls.intervals, "centsTenths": mOps.centsTenthsFromRatio(p.rootNum, p.rootDen), "label": ((((((roman + " [") + p.rootNum) + ":") + p.rootDen) + qTag) + "]") });
            }
            return { "seed": [(-27), (-17)], "customCode16": code16, "cx1Hex": packProgPatchHex(code16), "l02Ops": [0, 2, 1, 7], "crcV2": 1, "dSnap": 2, "lRad": 5, "chords": chords, "summary": romList.join(" \u2192 ") };
          }
          function compileChordProgression(pairIn, optVoicingMode) {
            /* @dqf:L591 [= MESH] */
            var mOps = mPort.ops;
            var vMode = cleanZero(Math.trunc((optVoicingMode || 0)));
            var a = cleanZero(Math.trunc(((pairIn && (pairIn[0] !== undefined)) ? pairIn[0] : (-3))));
            var b = cleanZero(Math.trunc(((pairIn && (pairIn[1] !== undefined)) ? pairIn[1] : 10)));
            if (((a === 0) && (b === 0))) {
              a = (-3);
              b = 10;
            }
            var allowSeptimalRoots = ((vMode === 3) || ((a === 4) && (b === 7)));
            var syr = mOps.encodeOrbit53(a, b);
            var rawStages = [];
            var seenIdxByKey = {};
            for (var i = 0; i < syr.states.length; i++) {
              var st = syr.states[i];
              var pa = st.pair[0];
              var pb = st.pair[1];
              var isUnitAxis = ((((pa === 0) && (pb === 0)) || ((Math.abs(pa) === 1) && (pb === 0))) || ((pa === 0) && (Math.abs(pb) === 1)));
              if ((!isUnitAxis)) {
                var r = mOps.pairToRatioInfo(pa, pb);
                if ((!r.isRest)) {
                  var rNum = (((r.num === 2) && (r.den === 1)) ? 1 : r.num);
                  var rDen = (((r.num === 2) && (r.den === 1)) ? 1 : r.den);
                  var rootKeyChk = ((rNum + ":") + rDen);
                  var isAllowedSept = (allowSeptimalRoots && (((rootKeyChk === "8:7") || (rootKeyChk === "7:4")) || (rootKeyChk === "7:6")));
                  if (((!Object.prototype.hasOwnProperty.call(ALLOWED_TONAL_ROOT_KEYS, rootKeyChk)) && (!isAllowedSept))) {
                    var snapC = r.centsTenths;
                    var bestR = TONAL_5LIM_ROOTS_12[0];
                    var bestDiff = 99999;
                    for (var ci = 0; ci < TONAL_5LIM_ROOTS_12.length; ci++) {
                      var candR = TONAL_5LIM_ROOTS_12[ci];
                      var cCt = mOps.centsTenthsFromRatio(candR[0], candR[1]);
                      var rawDf = Math.abs((cCt - snapC));
                      var df = Math.min(rawDf, (12000 - rawDf));
                      if ((df < bestDiff)) {
                        bestDiff = df;
                        bestR = candR;
                      }
                    }
                    rNum = bestR[0];
                    rDen = bestR[1];
                  }
                  var pw = mOps.gatePulseWeight(st.op, true);
                  var key = (((rNum + ":") + rDen) + (r.utonal ? "m" : "M"));
                  if (Object.prototype.hasOwnProperty.call(seenIdxByKey, key)) {
                    var sIdx = seenIdxByKey[key];
                    rawStages[sIdx].pulses = Math.min(8, (rawStages[sIdx].pulses + 1));
                  } else {
                    seenIdxByKey[key] = rawStages.length;
                    rawStages.push({ "pair": [pa, pb], "op": st.op, "rootNum": rNum, "rootDen": rDen, "minor": r.utonal, "key": key, "pulses": Math.max(4, (pw * 2)) });
                  }
                }
              }
            }
            if ((rawStages.length === 0)) {
              var isNegProd = ((a * b) < 0);
              rawStages.push({ "pair": [1, 1], "op": 1, "rootNum": 1, "rootDen": 1, "minor": isNegProd, "key": (isNegProd ? "1:1m" : "1:1M"), "pulses": 4 });
            }
            var lastSt = rawStages[(rawStages.length - 1)];
            if (((lastSt.rootNum !== 1) || (lastSt.rootDen !== 1))) {
              var homeMinor = rawStages[0].minor;
              rawStages.push({ "pair": (homeMinor ? [1, (-1)] : [1, 1]), "op": 7, "rootNum": 1, "rootDen": 1, "minor": homeMinor, "key": (homeMinor ? "1:1m" : "1:1M"), "pulses": 4 });
            }
            if ((rawStages.length > 6)) {
              var head = rawStages.slice(0, 3);
              var tail = rawStages.slice((rawStages.length - 3));
              rawStages = head.concat(tail);
            }
            var chords = [];
            var romSummary = [];
            for (var c = 0; c < rawStages.length; c++) {
              var rs = rawStages[c];
              var nextIsTonic = ((((c + 1) < rawStages.length) && (rawStages[(c + 1)].rootNum === 1)) && (rawStages[(c + 1)].rootDen === 1));
              var cls = classifyChordIntervals(rs.rootNum, rs.rootDen, rs.minor, nextIsTonic, vMode);
              var lookupKey = ((vMode === 2) ? (((rs.rootNum + ":") + rs.rootDen) + "M") : rs.key);
              var baseRoman = ((ROMAN_DEGREE_MAP[lookupKey] || ROMAN_DEGREE_MAP[rs.key]) || (((rs.rootNum + ":") + rs.rootDen) + (rs.minor ? "m" : "")));
              var roman = baseRoman;
              if ((vMode === 1)) {
                roman = (baseRoman.split("\u00b0").join("").split("7").join("") + "5");
              } else {
                if ((vMode === 3)) {
                  roman = (stripTrailingCharCx(baseRoman, "7") + "7");
                } else {
                  if ((vMode === 4)) {
                    roman = (baseRoman + "sus4");
                  } else {
                    if (((cls.quality === "dom7") && (baseRoman === "V"))) {
                      roman = "V7";
                    }
                  }
                }
              }
              var qTag = ((cls.quality === "pow5") ? "5" : ((cls.quality === "planed") ? "M*" : ((cls.quality === "quartal") ? "Q4" : ((cls.quality === "sus2") ? "sus2" : ((cls.quality === "pedal") ? "drn" : (rs.minor ? "m" : ((cls.quality === "dom7") ? "7" : ((cls.quality === "dim") ? "\u00b0" : "M"))))))));
              romSummary.push(roman);
              chords.push({ "idx": (c + 1), "pair": rs.pair, "op": rs.op, "roman": roman, "quality": cls.quality, "rootNum": rs.rootNum, "rootDen": rs.rootDen, "minor": (((vMode === 2) && (cls.quality === "planed")) ? false : Boolean(rs.minor)), "pulses": rs.pulses, "intervals": cls.intervals, "centsTenths": mOps.centsTenthsFromRatio(rs.rootNum, rs.rootDen), "label": ((((((roman + " [") + rs.rootNum) + ":") + rs.rootDen) + qTag) + "]") });
            }
            return { "seed": [a, b], "l02Ops": syr.ops.slice(0), "crcV2": syr.crcV2, "dSnap": syr.dSnap, "lRad": syr.lRad, "chords": chords, "summary": romSummary.join(" \u2192 ") };
          }
          function decodeChordProgression(progObj) {
            /* @dqf:L733 [= MESH] */
            if ((((!progObj) || ((typeof (progObj)) !== "object")) || (!Array.isArray(progObj.l02Ops)))) {
              throw new TypeError("dqf.chord_progression.decode requires compiled progression with l02Ops.");
            }
            var dec = l02Port.decode(progObj.l02Ops);
            return [toNum53Cx(dec[0]), toNum53Cx(dec[1])];
          }
          function mixSegProgInt24(mixL, mixR, totalSamples, seg, startSample, gainPct) {
            /* @dqf:L743 [= MESH] */
            var maxK = Math.min(seg.pcmL.length, (totalSamples - startSample));
            for (var k = 0; k < maxK; k++) {
              mixL[(startSample + k)] = (mixL[(startSample + k)] + cleanZero(Math.trunc(((seg.pcmL[k] * gainPct)) / 100)));
              mixR[(startSample + k)] = (mixR[(startSample + k)] + cleanZero(Math.trunc(((seg.pcmR[k] * gainPct)) / 100)));
            }
            return maxK;
          }
          function renderChordProgressionInt24(progObj, opts) {
            /* @dqf:L754 [= MESH] */
            var mOps = mPort.ops;
            var dspOps = dspPort.ops;
            var o = (opts || {});
            var tonicHz = cleanZero(Math.trunc((o.tonicHz || 264)));
            var bpm = Math.max(72, cleanZero(Math.trunc((o.bpm || 124))));
            var gBps = cleanZero(Math.trunc((o.gainBps || 7800)));
            var wMode = (o.waveMode || "s20");
            var pulseMs = Math.max(95, truncDivV3(30000, bpm));
            var pulseSamples = cleanZero(Math.trunc(((SAMPLE_RATE * pulseMs)) / 1000));
            var totalPulses = 0;
            for (var i = 0; i < progObj.chords.length; i++) {
              totalPulses = (totalPulses + progObj.chords[i].pulses);
            }
            var tailSamples = cleanZero(Math.trunc(((SAMPLE_RATE * 550)) / 1000));
            var totalSamples = ((totalPulses * pulseSamples) + tailSamples);
            var mixL = new Int32Array(totalSamples);
            var mixR = new Int32Array(totalSamples);
            var curP = 0;
            var prevV = null;
            for (var c = 0; c < progObj.chords.length; c++) {
              var ch = progObj.chords[c];
              var vl = buildVoiceLedChordTenths(ch, tonicHz, prevV);
              prevV = vl.voiceTenths;
              var startS = (curP * pulseSamples);
              var durMs = ((ch.pulses * pulseMs) + 220);
              var bassSeg = mOps.renderVoicesInt24([vl.bassTenths, (vl.bassTenths * 2)], durMs, "sine", 8200, 0);
              mixSegProgInt24(mixL, mixR, totalSamples, bassSeg, startS, 46);
              var isKeyProg = ((wMode === "piano_grand") || (wMode === "ep_rhodes"));
              var padSeg = mOps.renderVoicesInt24(vl.voiceTenths, durMs, (isKeyProg ? wMode : "sine"), 8000, (isKeyProg ? (-1) : 0));
              mixSegProgInt24(mixL, mixR, totalSamples, padSeg, startS, (isKeyProg ? 52 : 42));
              for (var v = 0; v < vl.voiceTenths.length; v++) {
                var arpOffset = (startS + cleanZero(Math.trunc(((v * pulseSamples)) / 2)));
                if ((arpOffset < totalSamples)) {
                  var pan = (((v & 1) === 0) ? (-1) : 1);
                  var arpSeg = mOps.renderVoicesInt24([vl.voiceTenths[v]], Math.max(320, (durMs - (v * 70))), wMode, 8400, pan);
                  mixSegProgInt24(mixL, mixR, totalSamples, arpSeg, arpOffset, 54);
                }
              }
              curP = (curP + ch.pulses);
            }
            var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
            return { "pcmL": mixL, "pcmR": mixR, "peak": peak, "totalPulses": totalPulses, "pulseMs": pulseMs };
          }
          function enrichSectionChordStage(chIn, nxtIn, localBarIdx, secBars, secKind, isLoud, optVoicingMode, optSeedU32) {
            /* @dqf:L807 [= MESH] */
            if ((!chIn)) {
              return chIn;
            }
            var vMode = cleanZero(Math.trunc((optVoicingMode || 0)));
            var seed = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            if ((seed === 0)) {
              return chIn;
            }
            var sec = String((secKind || "verse1"));
            var rNum = (chIn.rootNum || 1);
            var rDen = (chIn.rootDen || 1);
            var isMin = Boolean(chIn.minor);
            var baseIvs = (Array.isArray(chIn.intervals) ? chIn.intervals.slice(0) : [[1, 1], (isMin ? [6, 5] : [5, 4]), [3, 2]]);
            var mix = (((seed ^ Math.imul((localBarIdx + 1), 2654435761))) >>> 0);
            var newIvs = baseIvs;
            var changedIvs = false;
            var colorSuffix = "";
            var bassNum = rNum;
            var bassDen = rDen;
            var slashTag = "";
            if ((((((nxtIn && (vMode !== 1)) && (vMode !== 2)) && (chIn.quality !== "pow5")) && ((nxtIn.rootNum !== rNum) || (nxtIn.rootDen !== rDen))) && (sec !== "outro"))) {
              if (((((((!isMin) && (!Boolean(nxtIn.minor))) && (rNum === 3)) && (rDen === 2)) && (((nxtIn.rootNum === 5) && (nxtIn.rootDen === 3)) || ((nxtIn.rootNum === 1) && (nxtIn.rootDen === 1)))) && ((mix & 1) === 0))) {
                bassNum = 15;
                bassDen = 8;
                slashTag = "/7";
              } else {
                if ((((((!isMin) && (rNum === 1)) && (rDen === 1)) && (((nxtIn.rootNum === 9) && (nxtIn.rootDen === 8)) || ((nxtIn.rootNum === 4) && (nxtIn.rootDen === 3)))) && (((((mix) >>> 0) >>> (1)) & 1) === 1))) {
                  bassNum = 5;
                  bassDen = 4;
                  slashTag = "/3";
                } else {
                  if (((((((!isMin) && (rNum === 4)) && (rDen === 3)) && (nxtIn.rootNum === 3)) && (nxtIn.rootDen === 2)) && (((((mix) >>> 0) >>> (2)) & 1) === 1))) {
                    bassNum = 5;
                    bassDen = 3;
                    slashTag = "/6";
                  }
                }
              }
            }
            if ((((vMode !== 3) && (chIn.quality !== "dim")) && (chIn.quality !== "dom7"))) {
              var flavor = ((((mix) >>> 0) >>> (4)) & 3);
              if (((!isLoud) && (((((sec === "intro") || (sec === "verse1")) || (sec === "verse2")) || (sec === "breakdown")) || (sec === "outro")))) {
                if (isMin) {
                  if (((flavor === 0) || (sec === "bridge"))) {
                    newIvs = [[1, 1], [6, 5], [3, 2], [9, 5]];
                    colorSuffix = "7";
                    changedIvs = true;
                  } else {
                    if ((flavor === 1)) {
                      newIvs = [[1, 1], [6, 5], [3, 2], [9, 4]];
                      colorSuffix = "(add9)";
                      changedIvs = true;
                    }
                  }
                } else {
                  if ((chIn.quality === "pow5")) {
                    if (((flavor === 0) && (slashTag === ""))) {
                      newIvs = [[1, 1], [9, 8], [3, 2], [2, 1]];
                      colorSuffix = "sus2";
                      changedIvs = true;
                    }
                  } else {
                    if ((((rNum === 8) && (rDen === 5)) || ((rNum === 4) && (rDen === 3)))) {
                      newIvs = ((flavor === 2) ? [[1, 1], [5, 4], [3, 2], [5, 3]] : [[1, 1], [5, 4], [3, 2], [9, 4]]);
                      colorSuffix = ((flavor === 2) ? "6" : "add9");
                      changedIvs = true;
                    } else {
                      if (((flavor === 0) && (slashTag === ""))) {
                        newIvs = [[1, 1], [9, 8], [3, 2], [2, 1]];
                        colorSuffix = "sus2";
                        changedIvs = true;
                      } else {
                        if ((((((flavor === 1) && (localBarIdx === (secBars - 1))) && (rNum === 3)) && (rDen === 2)) && (slashTag === ""))) {
                          newIvs = [[1, 1], [4, 3], [3, 2], [16, 9]];
                          colorSuffix = "7sus4";
                          changedIvs = true;
                        }
                      }
                    }
                  }
                }
              } else {
                if ((((((sec === "prechorus") || (sec === "bridge")) || (sec === "chorus2")) || (sec === "chorus3")) || (sec === "climax"))) {
                  if (((!isMin) && ((((rNum === 8) && (rDen === 5)) || ((rNum === 4) && (rDen === 3))) || ((rNum === 16) && (rDen === 9))))) {
                    newIvs = [[1, 1], [5, 4], [3, 2], [9, 4]];
                    colorSuffix = "add9";
                    changedIvs = true;
                  } else {
                    if ((isMin && ((sec === "bridge") || (flavor === 0)))) {
                      newIvs = [[1, 1], [6, 5], [3, 2], [9, 5]];
                      colorSuffix = "7";
                      changedIvs = true;
                    }
                  }
                }
              }
            }
            if (((!changedIvs) && (slashTag === ""))) {
              return chIn;
            }
            var outCh = {};
            var cKeys = Object.keys(chIn);
            for (var k = 0; k < cKeys.length; k++) {
              var ck = cKeys[k];
              outCh[ck] = chIn[ck];
            }
            outCh.intervals = newIvs;
            outCh.bassRootNum = bassNum;
            outCh.bassRootDen = bassDen;
            var baseRom = stripTrailingCharCx(String((chIn.roman || "i")), "5");
            outCh.roman = ((baseRom + colorSuffix) + slashTag);
            outCh.label = (((((outCh.roman + " [") + rNum) + ":") + rDen) + "]");
            return outCh;
          }
          function encodeCxPrimary(pairOrCxSpec) {
            /* @dqf:L922 [= MESH] */
            if (((typeof (pairOrCxSpec)) === "number")) {
              return encodeCustomProg16(pairOrCxSpec);
            }
            if (Array.isArray(pairOrCxSpec)) {
              if ((pairOrCxSpec.length === 4)) {
                return encodeCustomProg16(pairOrCxSpec);
              }
              if ((pairOrCxSpec.length === 2)) {
                var p0 = assertSafeNonNegZeroInt(pairOrCxSpec[0], "chord_progression.pair[0]");
                var p1 = assertSafeNonNegZeroInt(pairOrCxSpec[1], "chord_progression.pair[1]");
                return compileChordProgression([p0, p1]);
              }
              throw new RangeError("dqf.chord_progression.encode: expected 2-coord Z[sqrt(2)] pair or 4-chord CX1 array");
            }
            if ((pairOrCxSpec && ((typeof (pairOrCxSpec)) === "object"))) {
              return encodeCustomProg16(pairOrCxSpec);
            }
            throw new TypeError("dqf.chord_progression.encode: expected pair array, CX1 spec, or integer code");
          }
          function decodeCxPrimary(progOrCx) {
            /* @dqf:L943 [= MESH] */
            if (((typeof (progOrCx)) === "number")) {
              var idxN = decodeCustomProg16(progOrCx);
              return { "code": cleanZero(Math.trunc(progOrCx)), "c0": idxN[0], "c1": idxN[1], "c2": idxN[2], "c3": idxN[3], "indices": idxN };
            }
            if (((typeof (progOrCx)) === "string")) {
              return unpackAndHealProgPatchHex(progOrCx).spec;
            }
            return decodeChordProgression(progOrCx);
          }
          function verifyCompiledBrick() {
            var p1 = compileChordProgression([(-3), 10]);
            var back1 = decodeChordProgression(p1);
            if (!((((back1[0] === (-3)) && (back1[1] === 10)) && (p1.chords.length >= 3)))) return false;
            if (!((((p1.chords[0].roman === "vi") && (p1.chords[1].roman === "IV")) && (p1.chords[2].roman === "V7")))) return false;
            var p2 = compileChordProgression([17, 12]);
            var back2 = decodeChordProgression(p2);
            if (!((((back2[0] === 17) && (back2[1] === 12)) && (p2.chords[(p2.chords.length - 1)].roman === "I")))) return false;
            var cxCode = encodeCustomProg16([13, 5, 9, 0]);
            var cxDec = decodeCustomProg16(cxCode);
            if (!(((((cxDec[0] === 13) && (cxDec[1] === 5)) && (cxDec[2] === 9)) && (cxDec[3] === 0)))) return false;
            var cxHex = packProgPatchHex(cxCode);
            var cxRaw = new Uint8Array(4);
            for (var cbi = 0; cbi < 4; cbi++) {
              cxRaw[cbi] = (parseInt(cxHex.slice((3 + (cbi * 2)), (5 + (cbi * 2))), 16) & 255);
            }
            for (var cbit = 0; cbit < 32; cbit++) {
              var cmut = Uint8Array.from(cxRaw);
              var bIdx = (((cbit) >>> 0) >>> (3));
              cmut[bIdx] = (cmut[bIdx] ^ (((1) | 0) << ((7 - (cbit & 7)))));
              var ccor = (((("CX1" + byteToHex2Cx(cmut[0])) + byteToHex2Cx(cmut[1])) + byteToHex2Cx(cmut[2])) + byteToHex2Cx(cmut[3]));
              var cheal = unpackAndHealProgPatchHex(ccor);
              if (!(((cheal.healedBit === cbit) && (cheal.code === cxCode)))) return false;
            }
            var cxProg = compileCustomRomanProgression(cxCode, 0);
            if (!((((cxProg.chords.length === 4) && (cxProg.chords[0].roman === "bVI")) && (cxProg.chords[3].roman === "i")))) return false;
            if (!(((p1.chords[2].intervals[3][0] === 16) && (p1.chords[2].intervals[3][1] === 9)))) return false;
            var cxPlaned = compileCustomRomanProgression(cxCode, 2);
            if (!((((cxPlaned.chords[3].intervals[1][0] === 3) && (cxPlaned.chords[3].intervals[1][1] === 2)) && (cxPlaned.chords[3].minor === true)))) return false;
            var cxPow5 = compileCustomRomanProgression(cxCode, 1);
            if (!((cxPow5.chords[3].minor === true))) return false;
            var enrI5 = enrichSectionChordStage(cxPlaned.chords[3], cxPlaned.chords[2], 0, 4, "verse2", false, 2, 2654435769);
            if (!((((enrI5.bassRootNum === undefined) || (enrI5.bassRootNum === 1)) && (enrI5.minor === true)))) return false;
            var cxBlues = compileCustomRomanProgression(cxCode, 3);
            if (!(((cxBlues.chords[0].intervals[3][0] === 16) && (cxBlues.chords[0].intervals[3][1] === 9)))) return false;
            var vl = buildVoiceLedChordTenths(p1.chords[0], 264);
            var seq = voiceLeadSequence(p1.chords, 264);
            if (!(((((vl.voiceTenths.length >= 3) && (vl.voiceTenths[0] >= 2640)) && (vl.voiceTenths[2] < 5280)) && (seq.length === p1.chords.length)))) return false;
            var badCode = false;
            try {
              encodeCxPrimary(262144);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeCxPrimary((-1 * 0));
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
            PROGRESSION_LIBRARY_8: PROGRESSION_LIBRARY_8,
            ROMAN_PALETTE_16: ROMAN_PALETTE_16,
            getProgressionPresetById: getProgressionPresetById,
            fromPayload16: fromPayload16,
            encodeCustomProg16: encodeCustomProg16,
            decodeCustomProg16: decodeCustomProg16,
            packProgPatchHex: packProgPatchHex,
            packPatchHex: packPatchHex,
            unpackAndHealProgPatchHex: unpackAndHealProgPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            buildVoiceLedChordTenths: buildVoiceLedChordTenths,
            voiceLeadSequence: voiceLeadSequence,
            findNearestRomanPaletteIdx: findNearestRomanPaletteIdx,
            compileCustomRomanProgression: compileCustomRomanProgression,
            compileChordProgression: compileChordProgression,
            decodeChordProgression: decodeChordProgression,
            renderChordProgressionInt24: renderChordProgressionInt24,
            enrichSectionChordStage: enrichSectionChordStage
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCxPrimary,
            decode: decodeCxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_chord_progression);
    })();

    return DQF;
  }

  install_music_chord_progression._dqfInstallId = "install_music_chord_progression";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_chord_progression);
  }
  if (root && root.DQF) {
    root.DQF.install_music_chord_progression = install_music_chord_progression;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_chord_progression: install_music_chord_progression };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
