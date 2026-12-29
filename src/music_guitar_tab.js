/* @dqf-generated-from src/dqf/music_guitar_tab.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_guitar_tab.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_guitar_tab.cart.dqf
 * Bricks (1): dqf.guitar_tab
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_guitar_tab(DQF) {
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
        id: "dqf.guitar_tab",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_lattice", "dqf.chord_progression", "dqf.genre_cartridge"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Zero-float 12-bit (81920..86015) 6-String Guitar & 4-String Bass dynamic-programming fretboard solver and printable/round-trip ASCII Tablature cartridge with 32/32 1-bit self-healing TB1 Chiral16 hex codes.",
          in: "12-bit TB1 spec { tuningMode, tabTarget, neckZonePref, articLegendMode, gridDensity, capoFret } + compiled Orbital SongPlan or ASCII Tab sheet",
          out: "TB1 Chiral16 patch hex + formatted multi-section ASCII Guitar/Bass Tablature sheet + ergonomic DP fret assignment list",
          rosettaRef: ["KERNEL", "L01", "L02", "S23"],
          patch: {"prefix": "TB1", "base": 81920, "span": 4096, "fields": [["tuningMode", 3], ["tabTarget", 2], ["neckZonePref", 2], ["articLegendMode", 2], ["gridDensity", 2], ["capoFret", 1]]},
          guards: ["Bijective 4,096-state TB1 (81920..86015) codec returning .code on decode (CLASS-17) with 32/32 1-bit Chiral16 self-healing.", "Dynamic-programming fretboard solver keeps all assigned frets within physical [0..22] integer bounds and zero-echoes external artist/title strings (CLASS-18)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "TB1 Guitar & Bass Tablature Solver", "patchPrefix": "TB1", "controls": [{"key": "tuningMode", "label": "Guitar/Bass Tuning", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 0}, {"key": "tabTarget", "label": "Tab Track Target", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "neckZonePref", "label": "Neck Zone Box", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "articLegendMode", "label": "Articulation Symbols", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "gridDensity", "label": "Tab Grid Density", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "capoFret", "label": "Capo Fret-2", "kind": "range", "bits": 1, "min": 0, "max": 1, "def": 0}]},
        datum: function () { return {"tuningMode": 0, "tabTarget": 0, "neckZonePref": 0, "articLegendMode": 0, "gridDensity": 0, "capoFret": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var mPort = ports["dqf.music_lattice"];
          var progPort = ports["dqf.chord_progression"];
          var genrePort = ports["dqf.genre_cartridge"];
          var TB1_BASE = 81920;
          var TB1_SPAN = 4096;
          var TB1_WIRE_TAG = 49152;
          var TUNINGS_8 = [{"id": 0, "key": "auto_genre", "title": "0 - Auto Genre-Matched Tuning", "strings": [40, 45, 50, 55, 59, 64], "labels": ["E", "A", "D", "G", "B", "e"]}, {"id": 1, "key": "standard_e", "title": "1 - Standard E (E A D G B e)", "strings": [40, 45, 50, 55, 59, 64], "labels": ["E", "A", "D", "G", "B", "e"]}, {"id": 2, "key": "drop_d", "title": "2 - Drop-D Rock (D A D G B e)", "strings": [38, 45, 50, 55, 59, 64], "labels": ["D", "A", "D", "G", "B", "e"]}, {"id": 3, "key": "eb_seattle", "title": "3 - Eb Half-Step (Eb Ab Db Gb Bb eb)", "strings": [39, 44, 49, 54, 58, 63], "labels": ["d#", "g#", "c#", "f#", "a#", "d#"]}, {"id": 4, "key": "drop_c", "title": "4 - Drop-C Heavy (C G C F A d)", "strings": [36, 43, 48, 53, 57, 62], "labels": ["C", "G", "C", "F", "A", "d"]}, {"id": 5, "key": "dadgad_modal", "title": "5 - DADGAD Modal (D A D G A d)", "strings": [38, 45, 50, 55, 57, 62], "labels": ["D", "A", "D", "G", "A", "d"]}, {"id": 6, "key": "baritone_b", "title": "6 - Baritone B (B F# B E G# c#)", "strings": [35, 42, 47, 52, 56, 61], "labels": ["B", "F#", "B", "E", "G#", "c#"]}, {"id": 7, "key": "bass_4str", "title": "7 - 4-String SVT Bass (E1 A1 D2 G2)", "strings": [28, 33, 38, 43], "labels": ["E", "A", "D", "G"]}];
          var TB_PRESETS_6 = [{"id": "lead_riff_auto_tab", "title": "Lead Guitar 1 (Auto Drop-D / Standard E + Studio Symbols)", "spec": {"tuningMode": 0, "tabTarget": 0, "neckZonePref": 0, "articLegendMode": 0, "gridDensity": 0, "capoFret": 0}}, {"id": "rhythm_power_arp_tab", "title": "Rhythm Guitar L (Power Walls & Let-Ring Verse Arpeggios)", "spec": {"tuningMode": 0, "tabTarget": 1, "neckZonePref": 1, "articLegendMode": 2, "gridDensity": 0, "capoFret": 0}}, {"id": "harmony_bridge_solo_tab", "title": "Harmony & Bridge Solo (HX1 Mid/High-Neck Lead Box)", "spec": {"tuningMode": 1, "tabTarget": 2, "neckZonePref": 2, "articLegendMode": 0, "gridDensity": 2, "capoFret": 0}}, {"id": "svt_bass_4string_tab", "title": "4-String SVT Rock Bass (E1-A1-D2-G2 Root & Walkups)", "spec": {"tuningMode": 7, "tabTarget": 3, "neckZonePref": 1, "articLegendMode": 2, "gridDensity": 0, "capoFret": 0}}, {"id": "seattle_eb_sludge_tab", "title": "Seattle Eb Half-Step Down Riff Sheet (AIC / STP)", "spec": {"tuningMode": 3, "tabTarget": 0, "neckZonePref": 0, "articLegendMode": 0, "gridDensity": 2, "capoFret": 0}}, {"id": "unplugged_capo2_sheet", "title": "Unplugged Acoustic Capo-2 Open Chord & Riff Sheet", "spec": {"tuningMode": 1, "tabTarget": 1, "neckZonePref": 1, "articLegendMode": 2, "gridDensity": 3, "capoFret": 1}}];
          var MIDI_HZ_TENTHS_73 = new Int32Array([327, 346, 367, 389, 412, 437, 462, 490, 519, 550, 583, 617, 654, 693, 734, 778, 824, 873, 925, 980, 1038, 1100, 1165, 1235, 1308, 1386, 1468, 1556, 1648, 1746, 1850, 1960, 2077, 2200, 2331, 2469, 2616, 2772, 2937, 3111, 3296, 3492, 3700, 3920, 4153, 4400, 4662, 4939, 5233, 5544, 5873, 6223, 6593, 6985, 7400, 7840, 8306, 8800, 9323, 9878, 10465, 11087, 11747, 12445, 13185, 13969, 14800, 15680, 16612, 17600, 18647, 19755, 20930]);
          var TB1_ALLOWED_KEYS = {"code": 1, "tuningMode": 1, "tabTarget": 1, "neckZonePref": 1, "articLegendMode": 1, "gridDensity": 1, "capoFret": 1};
          function freqTenthsToNearestMidi(freqTenths) {
            /* @dqf:L137 [= MESH] */
            var f = Math.max(300, cleanZero(Math.trunc((freqTenths || 1308))));
            var bestIdx = 0;
            var bestDiff = 999999999;
            for (var i = 0; i < MIDI_HZ_TENTHS_73.length; i++) {
              var d = Math.abs((MIDI_HZ_TENTHS_73[i] - f));
              if ((d < bestDiff)) {
                bestDiff = d;
                bestIdx = i;
              }
            }
            return (24 + bestIdx);
          }
          function midiToFreqTenths(midiNote) {
            /* @dqf:L153 [= MESH] */
            var idx = clampIntV3((cleanZero(Math.trunc((midiNote || 60))) - 24), 0, 72);
            return MIDI_HZ_TENTHS_73[idx];
          }
          function normalizeSpec(specIn) {
            /* @dqf:L160 [= MESH] */
            var s = ((specIn && ((typeof (specIn)) === "object")) ? specIn : {});
            return { "tuningMode": clampIntV3(((s.tuningMode !== undefined) ? cleanZero(Math.trunc((s.tuningMode || 0))) : 0), 0, 7), "tabTarget": clampIntV3(((s.tabTarget !== undefined) ? cleanZero(Math.trunc((s.tabTarget || 0))) : 0), 0, 3), "neckZonePref": clampIntV3(((s.neckZonePref !== undefined) ? cleanZero(Math.trunc((s.neckZonePref || 0))) : 0), 0, 3), "articLegendMode": clampIntV3(((s.articLegendMode !== undefined) ? cleanZero(Math.trunc((s.articLegendMode || 0))) : 0), 0, 3), "gridDensity": clampIntV3(((s.gridDensity !== undefined) ? cleanZero(Math.trunc((s.gridDensity || 0))) : 0), 0, 3), "capoFret": clampIntV3(((s.capoFret !== undefined) ? cleanZero(Math.trunc((s.capoFret || 0))) : 0), 0, 1) };
          }
          function checkTbFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L174 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("TB1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.guitar_tab.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeTb12(specOrCode) {
            /* @dqf:L187 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              var c = assertSafeNonNegZeroInt(specOrCode, "TB1.encode");
              if (((c < TB1_BASE) || (c >= (TB1_BASE + TB1_SPAN)))) {
                throw new RangeError(("dqf.guitar_tab.encode: expected 81920..86015, got " + c));
              }
              return cleanZero(c);
            }
            if (((specOrCode === undefined) || (specOrCode === null))) {
              return TB1_BASE;
            }
            if ((((typeof (specOrCode)) !== "object") || Array.isArray(specOrCode))) {
              throw new TypeError("dqf.guitar_tab.encode: expected TB1 spec object or integer code");
            }
            var ks = Object.keys(specOrCode);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(TB1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.guitar_tab.encode: unknown TB1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specOrCode, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specOrCode.code, "TB1.encode.code");
              if (((cOnly < TB1_BASE) || (cOnly >= (TB1_BASE + TB1_SPAN)))) {
                throw new RangeError(("dqf.guitar_tab.encode: expected 81920..86015, got " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var fTun = checkTbFieldInt(specOrCode, "tuningMode", 0, 7);
            var fTrg = checkTbFieldInt(specOrCode, "tabTarget", 0, 3);
            var fNeck = checkTbFieldInt(specOrCode, "neckZonePref", 0, 3);
            var fArt = checkTbFieldInt(specOrCode, "articLegendMode", 0, 3);
            var fGrid = checkTbFieldInt(specOrCode, "gridDensity", 0, 3);
            var fCapo = checkTbFieldInt(specOrCode, "capoFret", 0, 1);
            var idx12 = (((((fTun | (((fTrg) | 0) << (3))) | (((fNeck) | 0) << (5))) | (((fArt) | 0) << (7))) | (((fGrid) | 0) << (9))) | (((fCapo) | 0) << (11)));
            return cleanZero((TB1_BASE + idx12));
          }
          function decodeTb12(codeIn) {
            /* @dqf:L226 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "TB1.decode");
            if (((w < TB1_BASE) || (w >= (TB1_BASE + TB1_SPAN)))) {
              throw new RangeError(("dqf.guitar_tab: expected 81920..86015, got " + w));
            }
            var idx = ((w - TB1_BASE) & 4095);
            return { "code": w, "tuningMode": (idx & 7), "tabTarget": ((((idx) >>> 0) >>> (3)) & 3), "neckZonePref": ((((idx) >>> 0) >>> (5)) & 3), "articLegendMode": ((((idx) >>> 0) >>> (7)) & 3), "gridDensity": ((((idx) >>> 0) >>> (9)) & 3), "capoFret": ((((idx) >>> 0) >>> (11)) & 1) };
          }
          function crc16Tb1(word16) {
            /* @dqf:L245 [= MESH] */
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
            return ((crc ^ 39241) & 65535);
          }
          function byteToHex2Tb(v) {
            /* @dqf:L263 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Tb(s) {
            /* @dqf:L270 [= MESH] */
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
            /* @dqf:L282 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeTb12(specOrCode) : encodeTb12((specOrCode || {})));
            var idx12 = ((code - TB1_BASE) & 4095);
            var word16 = (TB1_WIRE_TAG | idx12);
            var tag16 = crc16Tb1(word16);
            return (((("TB1" + byteToHex2Tb(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2Tb((word16 & 255))) + byteToHex2Tb(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2Tb((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L296 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "TB1")) || (!isHex8Tb(s.slice(3))))) {
              var fb = encodeTb12({});
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": fb, "spec": decodeTb12(fb) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === TB1_WIRE_TAG) && (crc16Tb1(w0) === c0))) {
              var exactCode = (TB1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeTb12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === TB1_WIRE_TAG) && (crc16Tb1(candW) === candC))) {
                var healedCode = (TB1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeTb12(healedCode) };
              }
            }
            var defC = encodeTb12({});
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": defC, "spec": decodeTb12(defC) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L330 [= MESH] */
            if (((typeof (rawStr)) !== "string")) {
              throw new TypeError("TB1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var r = unpackPatchHex(rawStr);
            if (((!r) || (!r.valid))) {
              throw new RangeError("TB1.unpackAndHealPatchHex: invalid or unrecoverable TB1 wire");
            }
            return { "ok": true, "valid": 1, "code": r.code, "spec": r.spec, "decoded": r.spec, "healed": Boolean(r.healed), "healedBit": (r.healed ? r.flippedBit : (-1)), "flippedBit": (r.healed ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function decodeTbPrimary(codeOrHex) {
            /* @dqf:L353 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeTb12(codeOrHex);
          }
          function getPresetById(presetId) {
            /* @dqf:L362 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < TB_PRESETS_6.length; i++) {
              if ((TB_PRESETS_6[i].id === want)) {
                return TB_PRESETS_6[i];
              }
            }
            return TB_PRESETS_6[0];
          }
          function resolveEffectiveTuning(tbCfg, genreId, tonicHz) {
            /* @dqf:L374 [= MESH] */
            if (((tbCfg.tabTarget === 3) || (tbCfg.tuningMode === 7))) {
              return TUNINGS_8[7];
            }
            if (((tbCfg.tuningMode >= 1) && (tbCfg.tuningMode <= 6))) {
              return TUNINGS_8[tbCfg.tuningMode];
            }
            var gid = String((genreId || "")).toLowerCase();
            var tHz = cleanZero(Math.trunc((tonicHz || 147)));
            if (((((tHz <= 125) || (gid.indexOf("sludge") >= 0)) || (gid.indexOf("baritone") >= 0)) || (gid.indexOf("doom") >= 0))) {
              return TUNINGS_8[4];
            }
            if (((((gid.indexOf("grunge") >= 0) || (gid.indexOf("metal") >= 0)) || (gid.indexOf("post") >= 0)) || (gid.indexOf("pell") >= 0))) {
              return TUNINGS_8[2];
            }
            if ((((gid.indexOf("seattle") >= 0) || (tHz === 156)) || (tHz === 311))) {
              return TUNINGS_8[3];
            }
            return TUNINGS_8[1];
          }
          function solveSingleNoteFrettingDP(midiNotes, tuningObj, neckZonePref, capoOffset) {
            /* @dqf:L393 [= MESH] */
            var n = midiNotes.length;
            if ((n === 0)) {
              return [];
            }
            var strs = tuningObj.strings;
            var nStr = strs.length;
            var capo = ((capoOffset > 0) ? 2 : 0);
            var zoneCenter = ((neckZonePref === 1) ? 3 : ((neckZonePref === 2) ? 7 : ((neckZonePref === 3) ? 12 : 5)));
            var candsByStep = [];
            for (var t = 0; t < n; t++) {
              var wantM = midiNotes[t];
              var stepCands = [];
              for (var s = 0; s < nStr; s++) {
                var openM = (strs[s] + capo);
                var fret = (wantM - openM);
                if (((fret >= 0) && (fret <= 22))) {
                  stepCands.push({ "strIdx": s, "fret": (fret + capo), "relFret": fret });
                }
              }
              if ((stepCands.length === 0)) {
                var foldedM = wantM;
                var minOpen = (strs[0] + capo);
                var maxPlay = ((strs[(nStr - 1)] + capo) + 22);
                var _wbCap_1 = 16, _wbCnt_1 = 0;
                while ((foldedM < minOpen)) {
                  if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                  foldedM = (foldedM + 12);
                }
                var _wbCap_2 = 16, _wbCnt_2 = 0;
                while ((foldedM > maxPlay)) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  foldedM = (foldedM - 12);
                }
                for (var s2 = 0; s2 < nStr; s2++) {
                  var fr2 = (foldedM - (strs[s2] + capo));
                  if (((fr2 >= 0) && (fr2 <= 22))) {
                    stepCands.push({ "strIdx": s2, "fret": (fr2 + capo), "relFret": fr2 });
                  }
                }
                if ((stepCands.length === 0)) {
                  stepCands.push({ "strIdx": 0, "fret": capo, "relFret": 0 });
                }
              }
              candsByStep.push(stepCands);
            }
            var dpCost = [];
            var dpPrev = [];
            for (var i = 0; i < n; i++) {
              var curList = candsByStep[i];
              var costs = new Int32Array(curList.length);
              var prevs = new Int32Array(curList.length);
              for (var c = 0; c < curList.length; c++) {
                var cand = curList[c];
                var zonePen = (Math.abs((((cand.relFret === 0) ? zoneCenter : cand.fret) - zoneCenter)) * ((neckZonePref === 0) ? 4 : 9));
                var openBonus = ((cand.relFret === 0) ? (-5) : 0);
                var woundBonus = (((cand.strIdx <= 2) && (cand.fret <= 9)) ? (-3) : 0);
                var localCost = Math.max(0, (((20 + zonePen) + openBonus) + woundBonus));
                if ((i === 0)) {
                  costs[c] = localCost;
                  prevs[c] = (-1);
                } else {
                  var prevList = candsByStep[(i - 1)];
                  var prevCosts = dpCost[(i - 1)];
                  var bestTotal = 999999999;
                  var bestP = 0;
                  for (var p = 0; p < prevList.length; p++) {
                    var pr = prevList[p];
                    var shiftPen = (((cand.relFret === 0) || (pr.relFret === 0)) ? 4 : (Math.abs((cand.fret - pr.fret)) * 12));
                    var strPen = (Math.abs((cand.strIdx - pr.strIdx)) * 7);
                    var tot = (((prevCosts[p] + localCost) + shiftPen) + strPen);
                    if ((tot < bestTotal)) {
                      bestTotal = tot;
                      bestP = p;
                    }
                  }
                  costs[c] = bestTotal;
                  prevs[c] = bestP;
                }
              }
              dpCost.push(costs);
              dpPrev.push(prevs);
            }
            var lastList = candsByStep[(n - 1)];
            var lastCosts = dpCost[(n - 1)];
            var bestEnd = 0;
            for (var e = 1; e < lastList.length; e++) {
              if ((lastCosts[e] < lastCosts[bestEnd])) {
                bestEnd = e;
              }
            }
            var out = new Array(n);
            var curIdx = bestEnd;
            for (var stepBack = 0; stepBack < n; stepBack++) {
              var k = ((n - 1) - stepBack);
              out[k] = candsByStep[k][curIdx];
              curIdx = dpPrev[k][curIdx];
            }
            return out;
          }
          function solveChordVoicingFrets(voiceFreqTenths, tuningObj, capoOffset) {
            /* @dqf:L489 [= MESH] */
            var strs = tuningObj.strings;
            var nStr = strs.length;
            var capo = ((capoOffset > 0) ? 2 : 0);
            var assigned = new Int32Array(nStr);
            for (var s = 0; s < nStr; s++) {
              assigned[s] = (-1);
            }
            var anchorFret = (-1);
            var sorted = voiceFreqTenths.slice(0);
            (sorted).sort(function (a, b) { return (a - b); });
            for (var vi = 0; vi < sorted.length; vi++) {
              var m = freqTenthsToNearestMidi(sorted[vi]);
              var bestS = (-1);
              var bestF = (-1);
              var bestScore = 999999;
              for (var si = 0; si < nStr; si++) {
                if ((assigned[si] < 0)) {
                  var relF = (m - (strs[si] + capo));
                  if (((relF >= 0) && (relF <= 17))) {
                    var absF = (relF + capo);
                    var spanPen = (((anchorFret >= 0) && (relF > 0)) ? (Math.abs((absF - anchorFret)) * 14) : (absF * 3));
                    if ((((anchorFret >= 0) && (relF > 0)) && (Math.abs((absF - anchorFret)) > 4))) {
                      spanPen = (spanPen + 200);
                    }
                    if ((spanPen < bestScore)) {
                      bestScore = spanPen;
                      bestS = si;
                      bestF = absF;
                    }
                  }
                }
              }
              if ((bestS >= 0)) {
                assigned[bestS] = bestF;
                if (((anchorFret < 0) && (bestF > capo))) {
                  anchorFret = bestF;
                }
              }
            }
            return assigned;
          }
          function formatSecTitle(secKind) {
            /* @dqf:L530 [= MESH] */
            var sk = String((secKind || "verse1")).toLowerCase();
            if ((sk === "intro")) {
              return "Intro";
            }
            if ((sk === "verse1")) {
              return "Verse 1";
            }
            if ((sk === "verse2")) {
              return "Verse 2";
            }
            if ((sk === "prechorus")) {
              return "Pre-Chorus";
            }
            if ((sk === "chorus1")) {
              return "Chorus 1";
            }
            if ((sk === "chorus2")) {
              return "Chorus 2";
            }
            if (((sk === "chorus3") || (sk === "climax"))) {
              return "Final Chorus";
            }
            if ((sk === "bridge")) {
              return "Bridge / Solo";
            }
            if ((sk === "breakdown")) {
              return "Breakdown";
            }
            if ((sk === "outro")) {
              return "Outro";
            }
            return "Section";
          }
          function compileSongTab(planIn, tbCodeOrSpec, optTonicHz) {
            /* @dqf:L547 [= MESH] */
            var plan = ((planIn && ((typeof (planIn)) === "object")) ? planIn : {});
            var tbCfg = (((((typeof (tbCodeOrSpec)) === "number") && (tbCodeOrSpec >= TB1_BASE)) && (tbCodeOrSpec < (TB1_BASE + TB1_SPAN))) ? decodeTb12(tbCodeOrSpec) : decodeTb12(encodeTb12(tbCodeOrSpec)));
            var tonicHz = clampIntV3((optTonicHz || 264), 55, 880);
            var tonicT = (tonicHz * 10);
            var tuning = resolveEffectiveTuning(tbCfg, plan.genreId, tonicHz);
            var nStr = tuning.strings.length;
            var phrases = (Array.isArray(plan.phrases) ? plan.phrases : []);
            var events = (Array.isArray(plan.events) ? plan.events : []);
            var barLen = Math.max(4, cleanZero(Math.trunc((plan.barLen || 8))));
            var colsPerPulse = ((tbCfg.gridDensity === 1) ? 3 : ((tbCfg.gridDensity === 2) ? 4 : 3));
            var colsPerBar = (barLen * colsPerPulse);
            var barsPerRow = ((tbCfg.gridDensity === 3) ? 3 : 2);
            var barGrid = [];
            for (var bi = 0; bi < phrases.length; bi++) {
              var ph = phrases[bi];
              var cells = [];
              for (var si = 0; si < nStr; si++) {
                var row = new Array(colsPerBar);
                for (var ci = 0; ci < colsPerBar; ci++) {
                  row[ci] = "-";
                }
                cells.push(row);
              }
              var pmRow = new Array(colsPerBar);
              for (var pi = 0; pi < colsPerBar; pi++) {
                pmRow[pi] = " ";
              }
              barGrid.push({ "secKind": (ph.secKind || "verse1"), "chordRoman": String((ph.chordRoman || "i")), "cells": cells, "pmRow": pmRow, "hasNotes": 0 });
            }
            if ((barGrid.length === 0)) {
              return { "tbCode12": tbCfg.code, "patchHex": packPatchHex(tbCfg.code), "tuningTitle": tuning.title, "noteCount": 0, "barCount": 0, "asciiTab": "[DQF TB1 TAB - EMPTY SONG PLAN]" };
            }
            var progOps = progPort.ops;
            var mOps = mPort.ops;
            var noteJobs = [];
            if ((tbCfg.tabTarget === 1)) {
              for (var ei = 0; ei < events.length; ei++) {
                var ev = events[ei];
                if ((ev && (ev.kind === "chord_pad"))) {
                  var bIdx = clampIntV3(((ev.phraseIdx !== undefined) ? ev.phraseIdx : 0), 0, (barGrid.length - 1));
                  var chSt = (ev.chordStage || { "rootNum": 1, "rootDen": 1, "minor": true });
                  var vl = progOps.buildVoiceLedChordTenths(chSt, Math.max(82, cleanZero(Math.trunc((tonicHz) / 2))));
                  var chordFreqs = (ev.loud ? [vl.bassTenths, cleanZero(Math.trunc(((vl.bassTenths * 3)) / 2)), (vl.bassTenths * 2)] : [vl.bassTenths].concat(vl.voiceTenths.slice(0, 3)));
                  var frets = solveChordVoicingFrets(chordFreqs, tuning, tbCfg.capoFret);
                  var hitPulses = (ev.loud ? [0, Math.min((barLen - 1), cleanZero(Math.trunc((barLen) / 2)))] : [0]);
                  for (var hp = 0; hp < hitPulses.length; hp++) {
                    var col0 = (hitPulses[hp] * colsPerPulse);
                    for (var s = 0; s < nStr; s++) {
                      if (((frets[s] >= 0) && (col0 < colsPerBar))) {
                        var fStr = String(frets[s]);
                        barGrid[bIdx].cells[s][col0] = fStr.charAt(0);
                        if (((fStr.length > 1) && ((col0 + 1) < colsPerBar))) {
                          barGrid[bIdx].cells[s][(col0 + 1)] = fStr.charAt(1);
                        }
                        barGrid[bIdx].hasNotes = (barGrid[bIdx].hasNotes + 1);
                      }
                    }
                  }
                }
              }
            } else {
              if (((tbCfg.tabTarget === 3) || (tbCfg.tuningMode === 7))) {
                var bassMidis = [];
                var bassMeta = [];
                for (var eb = 0; eb < events.length; eb++) {
                  var evB = events[eb];
                  if ((evB && (evB.kind === "chord_pad"))) {
                    var bIdxB = clampIntV3(((evB.phraseIdx !== undefined) ? evB.phraseIdx : 0), 0, (barGrid.length - 1));
                    var chB = (evB.chordStage || { "rootNum": 1, "rootDen": 1, "minor": true });
                    var vlB = progOps.buildVoiceLedChordTenths(chB, tonicHz);
                    var bRoot = vlB.bassTenths;
                    var _wbCap_3 = 16, _wbCnt_3 = 0;
                    while ((bRoot > 1180)) {
                      if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                      bRoot = cleanZero(Math.trunc((bRoot) / 2));
                    }
                    var _wbCap_4 = 16, _wbCnt_4 = 0;
                    while ((bRoot < 410)) {
                      if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                      bRoot = (bRoot * 2);
                    }
                    var stepB = (evB.loud ? 1 : 2);
                    for (var bp = 0; bp < barLen; bp += stepB) {
                      var fHere = (((bp >= (barLen - stepB)) && (barLen >= 6)) ? cleanZero(Math.trunc(((bRoot * 3)) / 2)) : bRoot);
                      var _wbCap_5 = 16, _wbCnt_5 = 0;
                      while ((fHere > 1320)) {
                        if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                        fHere = cleanZero(Math.trunc((fHere) / 2));
                      }
                      bassMidis.push(freqTenthsToNearestMidi(fHere));
                      bassMeta.push({ "bIdx": bIdxB, "col": (bp * colsPerPulse) });
                    }
                  }
                }
                var bassFrets = solveSingleNoteFrettingDP(bassMidis, tuning, tbCfg.neckZonePref, 0);
                for (var bmi = 0; bmi < bassFrets.length; bmi++) {
                  var bf = bassFrets[bmi];
                  var bm = bassMeta[bmi];
                  var bsStr = String(bf.fret);
                  barGrid[bm.bIdx].cells[bf.strIdx][bm.col] = bsStr.charAt(0);
                  if (((bsStr.length > 1) && ((bm.col + 1) < colsPerBar))) {
                    barGrid[bm.bIdx].cells[bf.strIdx][(bm.col + 1)] = bsStr.charAt(1);
                  }
                  barGrid[bm.bIdx].hasNotes = (barGrid[bm.bIdx].hasNotes + 1);
                }
              } else {
                var wantHarmTrack = (tbCfg.tabTarget === 2);
                var leadMidis = [];
                for (var el = 0; el < events.length; el++) {
                  var evL = events[el];
                  if ((evL && (evL.kind === "riff_note"))) {
                    var isH = Boolean((evL.overdubChannel === 6));
                    var isG2 = Boolean(((evL.overdubChannel === 5) || (evL.role === "verse_g2_dyad_answer")));
                    var isLV = Boolean((evL.overdubChannel === 7));
                    var skipEv = (((isLV || isG2) || ((wantHarmTrack && (!isH)) && (!evL.harmonyRatio))) || ((!wantHarmTrack) && isH));
                    if ((!skipEv)) {
                      var bIdxL = clampIntV3(((evL.phraseIdx !== undefined) ? evL.phraseIdx : 0), 0, (barGrid.length - 1));
                      var chR = (evL.chordStage || { "rootNum": 1, "rootDen": 1 });
                      var folded = mOps.resolveMelodicRatioWithGravity((evL.ratio || [1, 1]), chR, cleanZero(Math.trunc((evL.relPulse || 0))), (evL.durPulses || 1), Boolean(evL.palm));
                      var fLead = (truncDivV3((tonicT * folded[0]), folded[1]) * (evL.octaveMul || 1));
                      if (((!evL.palm) && (fLead < tonicT))) {
                        fLead = (fLead * 2);
                      }
                      var isSoloSec = ((evL.secKind === "bridge") || (evL.secKind === "climax"));
                      if (((!isH) && (!evL.palm))) {
                        fLead = cleanZero(Math.trunc((fLead) / 2));
                        if (((isSoloSec && ((evL.octaveMul || 1) < 2)) && (fLead < cleanZero(Math.trunc(((tonicT * 9)) / 10))))) {
                          fLead = (fLead * 2);
                        }
                        if ((fLead < cleanZero(Math.trunc((tonicT) / 2)))) {
                          fLead = (fLead * 2);
                        }
                      }
                      if (((wantHarmTrack && (!isH)) && evL.harmonyRatio)) {
                        var hRel = mOps.resolveHarmonyRatioWithGravity(folded, evL.harmonyRatio, chR);
                        fLead = truncDivV3((fLead * hRel[0]), hRel[1]);
                      }
                      var relP = clampIntV3(cleanZero(Math.trunc((evL.relPulse || 0))), 0, (barLen - 1));
                      var subCol = (((evL.off12 && (evL.off12 >= 6)) && (colsPerPulse >= 2)) ? 1 : 0);
                      var colL = clampIntV3(((relP * colsPerPulse) + subCol), 0, (colsPerBar - 1));
                      leadMidis.push(freqTenthsToNearestMidi(fLead));
                      noteJobs.push({ "bIdx": bIdxL, "col": colL, "palm": Boolean(evL.palm), "slide": Boolean((evL.transitionSlide || evL.graceFromRatio)), "vib": Boolean((((evL.durPulses || 1) >= 2) && (!evL.palm))), "pinch": Boolean(evL.pinchHarmonic), "dyad5th": Boolean(((!wantHarmTrack) && evL.palm)) });
                    }
                  }
                }
                var solved = solveSingleNoteFrettingDP(leadMidis, tuning, tbCfg.neckZonePref, tbCfg.capoFret);
                for (var nj = 0; nj < solved.length; nj++) {
                  var sv = solved[nj];
                  var jb = noteJobs[nj];
                  var barObj = barGrid[jb.bIdx];
                  var fTxt = String(sv.fret);
                  var c0 = jb.col;
                  if (((((tbCfg.articLegendMode === 0) && jb.slide) && (c0 > 0)) && (barObj.cells[sv.strIdx][(c0 - 1)] === "-"))) {
                    barObj.cells[sv.strIdx][(c0 - 1)] = "/";
                  }
                  barObj.cells[sv.strIdx][c0] = fTxt.charAt(0);
                  var afterCol = (c0 + 1);
                  if (((fTxt.length > 1) && (afterCol < colsPerBar))) {
                    barObj.cells[sv.strIdx][afterCol] = fTxt.charAt(1);
                    afterCol = (afterCol + 1);
                  }
                  if ((((tbCfg.articLegendMode === 0) && (afterCol < colsPerBar)) && (barObj.cells[sv.strIdx][afterCol] === "-"))) {
                    if (jb.pinch) {
                      barObj.cells[sv.strIdx][afterCol] = "*";
                    } else {
                      if (jb.vib) {
                        barObj.cells[sv.strIdx][afterCol] = "~";
                      }
                    }
                  }
                  if ((jb.dyad5th && ((sv.strIdx + 1) < nStr))) {
                    var fifthShift = ((((((tuning.id === 2) || (tuning.id === 4)) || (tuning.id === 5)) || (tuning.id === 6)) && (sv.strIdx === 0)) ? 0 : 2);
                    var f5 = clampIntV3((sv.fret + fifthShift), 0, 22);
                    var f5Txt = String(f5);
                    barObj.cells[(sv.strIdx + 1)][c0] = f5Txt.charAt(0);
                    if (((f5Txt.length > 1) && ((c0 + 1) < colsPerBar))) {
                      barObj.cells[(sv.strIdx + 1)][(c0 + 1)] = f5Txt.charAt(1);
                    }
                  }
                  if (((tbCfg.articLegendMode === 0) && jb.palm)) {
                    barObj.pmRow[c0] = "P";
                    if (((c0 + 1) < colsPerBar)) {
                      barObj.pmRow[(c0 + 1)] = "M";
                    }
                  }
                  barObj.hasNotes = (barObj.hasNotes + 1);
                }
              }
            }
            var totalNoteCount = 0;
            for (var cntI = 0; cntI < barGrid.length; cntI++) {
              totalNoteCount = (totalNoteCount + barGrid[cntI].hasNotes);
            }
            var trackTitle = ((tbCfg.tabTarget === 1) ? "Ch 2 Rhythm Guitar L" : ((tbCfg.tabTarget === 2) ? "Ch 6 Harmony & Bridge Solo (HX1)" : (((tbCfg.tabTarget === 3) || (tbCfg.tuningMode === 7)) ? "Ch 3 4-String SVT Bass" : "Ch 1 Lead Guitar 1")));
            var lines = [];
            lines.push((((("# DQF ZERO-FLOAT TABLATURE (" + packPatchHex(tbCfg.code)) + " | ") + trackTitle) + ")"));
            lines.push(((((("# Tuning: " + tuning.title) + ((tbCfg.capoFret > 0) ? " | Capo: Fret 2" : "")) + " | BPM: ") + cleanZero(Math.trunc((plan.bpm || 120)))) + " | Legend: PM=Palm Mute /=Slide ~=Vibrato *=Pinch"));
            var maxLblLen = 1;
            for (var mli = 0; mli < nStr; mli++) {
              if ((tuning.labels[mli].length > maxLblLen)) {
                maxLblLen = tuning.labels[mli].length;
              }
            }
            var hdrPad = ((maxLblLen === 2) ? "   " : "  ");
            var curIdxBar = 0;
            var lastSec = "";
            var _wbCap_6 = 4096, _wbCnt_6 = 0;
            while ((curIdxBar < barGrid.length)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var secNow = barGrid[curIdxBar].secKind;
              if ((secNow !== lastSec)) {
                lines.push("");
                lines.push((("[" + formatSecTitle(secNow)) + "]"));
                lastSec = secNow;
              }
              var endRowBar = (curIdxBar + 1);
              var _wbCap_7 = 64, _wbCnt_7 = 0;
              while ((((endRowBar < barGrid.length) && ((endRowBar - curIdxBar) < barsPerRow)) && (barGrid[endRowBar].secKind === secNow))) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                endRowBar = (endRowBar + 1);
              }
              if (((tbCfg.articLegendMode === 0) || (tbCfg.articLegendMode === 2))) {
                var hdrParts = [hdrPad];
                var hasPmAny = false;
                var pmParts = [hdrPad];
                for (var hb = curIdxBar; hb < endRowBar; hb++) {
                  var rom = ((("Bar " + (hb + 1)) + ": ") + barGrid[hb].chordRoman);
                  var _wbCap_8 = 256, _wbCnt_8 = 0;
                  while ((rom.length < colsPerBar)) {
                    if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                    rom = (rom + " ");
                  }
                  hdrParts.push((rom.slice(0, colsPerBar) + " "));
                  var pmStr = barGrid[hb].pmRow.join("");
                  if ((pmStr.indexOf("P") >= 0)) {
                    hasPmAny = true;
                  }
                  pmParts.push((pmStr + " "));
                }
                lines.push(hdrParts.join(""));
                if ((hasPmAny && (tbCfg.articLegendMode === 0))) {
                  lines.push(pmParts.join(""));
                }
              }
              for (var sBack = 0; sBack < nStr; sBack++) {
                var sRow = ((nStr - 1) - sBack);
                var lbl = tuning.labels[sRow];
                var _wbCap_9 = 8, _wbCnt_9 = 0;
                while ((lbl.length < maxLblLen)) {
                  if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                  lbl = (lbl + " ");
                }
                var rowChunks = [(lbl + "|")];
                for (var rb = curIdxBar; rb < endRowBar; rb++) {
                  rowChunks.push((barGrid[rb].cells[sRow].join("") + "|"));
                }
                lines.push(rowChunks.join(""));
              }
              curIdxBar = endRowBar;
            }
            return { "tbCode12": tbCfg.code, "patchHex": packPatchHex(tbCfg.code), "tuningId": tuning.id, "tuningKey": tuning.key, "tuningTitle": tuning.title, "trackTitle": trackTitle, "noteCount": totalNoteCount, "barCount": barGrid.length, "asciiTab": lines.join("\n") };
          }
          function isTabStringLineTb(ln) {
            /* @dqf:L819 [= MESH] */
            var pipePos = ln.indexOf("|");
            if ((((pipePos < 1) || (pipePos > 4)) || ((pipePos + 1) >= ln.length))) {
              return false;
            }
            var prefix = ln.slice(0, pipePos).trim();
            if (((prefix.length < 1) || (prefix.length > 2))) {
              return false;
            }
            for (var pi = 0; pi < prefix.length; pi++) {
              var pc = prefix.charCodeAt(pi);
              var okP = ((((pc >= 65) && (pc <= 90)) || ((pc >= 97) && (pc <= 122))) || (pc === 35));
              if ((!okP)) {
                return false;
              }
            }
            for (var bi = (pipePos + 1); bi < ln.length; bi++) {
              var bc = ln.charCodeAt(bi);
              var okB = (((((((((bc === 45) || ((bc >= 48) && (bc <= 57))) || (bc === 47)) || (bc === 124)) || (bc === 126)) || (bc === 42)) || (bc === 104)) || (bc === 112)) || (bc === 80));
              if ((!okB)) {
                return false;
              }
            }
            return true;
          }
          function parseAsciiTabToEvents(tabText, optTuningId) {
            /* @dqf:L843 [= MESH] */
            var rawLines = String((tabText || "")).split("\r").join("").split("\n");
            var tuning = TUNINGS_8[clampIntV3(((optTuningId !== undefined) ? optTuningId : 1), 1, 7)];
            var nStr = tuning.strings.length;
            var strLines = [];
            for (var i = 0; i < rawLines.length; i++) {
              var ln = rawLines[i].trim();
              if (isTabStringLineTb(ln)) {
                var pipePos = ln.indexOf("|");
                strLines.push(ln.slice((pipePos + 1)));
              }
            }
            var parsed = [];
            var g0 = 0;
            var _wbCap_10 = 2048, _wbCnt_10 = 0;
            while (((g0 + nStr) <= strLines.length)) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.guitar_tab: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              var maxC = strLines[g0].length;
              for (var c = 0; c < maxC; c++) {
                for (var r = 0; r < nStr; r++) {
                  var sIdx = ((nStr - 1) - r);
                  var lineStr = strLines[(g0 + r)];
                  if ((c < lineStr.length)) {
                    var cc0 = lineStr.charCodeAt(c);
                    if (((cc0 >= 48) && (cc0 <= 57))) {
                      var prevCc = ((c > 0) ? lineStr.charCodeAt((c - 1)) : 45);
                      if ((!((prevCc >= 48) && (prevCc <= 57)))) {
                        var nxtCc = (((c + 1) < lineStr.length) ? lineStr.charCodeAt((c + 1)) : 45);
                        var fretVal = (((nxtCc >= 48) && (nxtCc <= 57)) ? (((cc0 - 48) * 10) + (nxtCc - 48)) : (cc0 - 48));
                        fretVal = clampIntV3(fretVal, 0, 24);
                        var midiN = (tuning.strings[sIdx] + fretVal);
                        parsed.push({ "blockIdx": truncDivV3(g0, nStr), "col": c, "strIdx": sIdx, "fret": fretVal, "midi": midiN, "freqTenths": midiToFreqTenths(midiN) });
                      }
                    }
                  }
                }
              }
              g0 = (g0 + nStr);
            }
            return parsed;
          }
          function harvestTabEssence(rawTabText, optSeedU32) {
            /* @dqf:L894 [= MESH] */
            var evs = parseAsciiTabToEvents(rawTabText, 2);
            var seed = ((cleanZero(Math.trunc((optSeedU32 || 2654435769)))) >>> 0);
            var nxt = prngPort.stepFwd(seed);
            var h = prngPort.ops.mixU32(nxt);
            var hasDropLow = false;
            var highZoneCnt = 0;
            for (var i = 0; i < evs.length; i++) {
              if (((evs[i].strIdx === 0) && (evs[i].fret <= 3))) {
                hasDropLow = true;
              }
              if ((evs[i].fret >= 9)) {
                highZoneCnt = (highZoneCnt + 1);
              }
            }
            var tbCode = encodeTb12({ "tuningMode": (hasDropLow ? 2 : 1), "tabTarget": 0, "neckZonePref": (((highZoneCnt * 2) > evs.length) ? 3 : (((h & 1) === 0) ? 0 : 1)), "articLegendMode": 0, "gridDensity": ((((h) >>> 0) >>> (2)) & 3), "capoFret": 0 });
            return { "code": tbCode, "patchHex": packPatchHex(tbCode), "eventDensityBps": clampIntV3((evs.length * 125), 0, 4142), "nextSeedU32": nxt, "l01UnityBps": [5858, 2426, 1005, 711] };
          }
          function verifyCompiledBrick() {
            var testCodes = [TB1_BASE, (TB1_BASE + 777), (TB1_BASE + 2048), ((TB1_BASE + TB1_SPAN) - 1)];
            for (var p = 0; p < TB_PRESETS_6.length; p++) {
              testCodes.push(encodeTb12(TB_PRESETS_6[p].spec));
            }
            for (var ti = 0; ti < testCodes.length; ti++) {
              var tc = testCodes[ti];
              var dec = decodeTb12(tc);
              if (!(((dec.code === tc) && (encodeTb12(dec) === tc)))) return false;
            }
            var baseCode = encodeTb12(TB_PRESETS_6[0].spec);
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
              var mutHex = (((("TB1" + byteToHex2Tb(mut[0])) + byteToHex2Tb(mut[1])) + byteToHex2Tb(mut[2])) + byteToHex2Tb(mut[3]));
              var healed = unpackPatchHex(mutHex);
              if (!(((((healed.valid === 1) && (healed.healed === 1)) && (healed.code === baseCode)) && (healed.flippedBit === bit)))) return false;
            }
            var sampleTab = (((((("Artist: Stone Temple Pilots - Interstate Love Song\n" + "e|----------------|\n") + "B|----------------|\n") + "G|------4---2-----|\n") + "D|--2---4---2---0-|\n") + "A|--2-----------0-|\n") + "D|--2-----------0-|\n");
            var hrv = harvestTabEssence(sampleTab, 987654321);
            var ser = JSON.stringify(hrv).toLowerCase();
            if (!(((((ser.indexOf("stone") < 0) && (ser.indexOf("temple") < 0)) && (ser.indexOf("pilots") < 0)) && (ser.indexOf("interstate") < 0)))) return false;
            var s0 = 135792468;
            var s1 = prngPort.stepFwd(s0);
            if (!((((prngPort.stepRev(s1)) >>> 0) === ((s0) >>> 0)))) return false;
            var h1 = harvestTabEssence(sampleTab, s0);
            var h2 = harvestTabEssence(sampleTab, s1);
            if (!((!((h1.code === h2.code) && (h1.nextSeedU32 === h2.nextSeedU32))))) return false;
            var mockPlan = { "genreId": "grunge_seattle", "bpm": 118, "barLen": 8, "phrases": [{ "secKind": "intro", "chordRoman": "i", "pulses": 8 }, { "secKind": "chorus1", "chordRoman": "bVI", "pulses": 8 }], "events": [{ "kind": "riff_note", "secKind": "intro", "phraseIdx": 0, "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "palm": true, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true } }, { "kind": "riff_note", "secKind": "intro", "phraseIdx": 0, "relPulse": 4, "durPulses": 2, "ratio": [3, 2], "palm": false, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true } }, { "kind": "riff_note", "secKind": "chorus1", "phraseIdx": 1, "relPulse": 0, "durPulses": 2, "ratio": [8, 5], "palm": false, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false } }] };
            var tabOut = compileSongTab(mockPlan, baseCode, 264);
            if (!(((tabOut && (tabOut.noteCount >= 3)) && (tabOut.asciiTab.indexOf("[Intro]") >= 0)))) return false;
            var reparsed = parseAsciiTabToEvents(tabOut.asciiTab, tabOut.tuningId);
            if (!((Array.isArray(reparsed) && (reparsed.length >= 3)))) return false;
            for (var ri = 0; ri < reparsed.length; ri++) {
              if (!(((reparsed[ri].fret >= 0) && (reparsed[ri].fret <= 24)))) return false;
            }
            var badCode = false;
            try {
              encodeTb12(86016);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeTbPrimary((-1 * 0));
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
            TB1_BASE: TB1_BASE,
            TB1_SPAN: TB1_SPAN,
            TUNINGS_8: TUNINGS_8,
            TB_PRESETS_6: TB_PRESETS_6,
            freqTenthsToNearestMidi: freqTenthsToNearestMidi,
            midiToFreqTenths: midiToFreqTenths,
            normalizeSpec: normalizeSpec,
            encodeTb12: encodeTb12,
            decodeTb12: decodeTb12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            solveSingleNoteFrettingDP: solveSingleNoteFrettingDP,
            compileSongTab: compileSongTab,
            parseAsciiTabToEvents: parseAsciiTabToEvents,
            harvestTabEssence: harvestTabEssence
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeTb12,
            decode: decodeTbPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_guitar_tab);
    })();

    return DQF;
  }

  install_music_guitar_tab._dqfInstallId = "install_music_guitar_tab";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_guitar_tab);
  }
  if (root && root.DQF) {
    root.DQF.install_music_guitar_tab = install_music_guitar_tab;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_guitar_tab: install_music_guitar_tab };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
