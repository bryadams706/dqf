/* @dqf-generated-from src/dqf/music_cymbal.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_cymbal.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_cymbal.cart.dqf
 * Bricks (1): dqf.cymbal_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_cymbal(DQF) {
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
        id: "dqf.cymbal_cartridge",
        kind: "codec",
        requires: ["dqf.bronze_cymbal_l2", "dqf.galois_dac"],
        legacyAlias: "cymbalCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Zero-float 12-bit CY1 B20 bronze crash & mallet-roll facade over dqf.bronze_cymbal_l2 ([S26] {226, 416, 626, 761} 4x4 Householder cavity + [L01] 4-tap radial readout, nonlinearCount == 0) & Line 12 dqf.galois_dac stereo projection with 1-bit self-healing Chiral16 CY1 patch hex.",
          in: "12-bit cymbal code (12288..16383) or { alloyDiameter, bloomSwell, decayIdx, shimmerCut, turbulence, bellEdge }",
          out: "48 kHz signed 24-bit stereo B20 crash PCM { pcmL, pcmR, peak } & 32-bit Chiral16 CY1 patch code",
          rosettaRef: ["KERNEL", "L01", "L12", "S17", "S20", "S23", "S26", "S34"],
          patch: {"prefix": "CY1", "base": 12288, "span": 4096, "fields": [["alloyDiameter", 3], ["bloomSwell", 2], ["decayIdx", 2], ["shimmerCut", 2], ["turbulence", 2], ["bellEdge", 1]]},
          guards: ["Route all B20 crash, ride-wash, and multi-stroke mallet-roll synthesis strictly through linear dqf.bronze_cymbal_l2 -> dqf.galois_dac (nonlinearCount === 0, 0 frozen wavetables, 0 rational soft-clippers).", "Scale physical [S26] {226, 416, 626, 761} plate cavity sizeQ10 inversely with ALLOY_SPECS_8 pitchScale (780..1440 -> sizeQ10 728..1344) across 10in splash through 20in dark crash-ride.", "Preserve pcmL[0] === 0, bloom swell (20..50 ms > 0..5 ms), crest >= 4x mean500, tail zero-crossings >= 220, and lateHF < earlyHF."]
        },
        uiSpec: {"socketKind": "audio_fx_shaper", "title": "CY1 B20 Bronze Plate Crash & Swell", "patchPrefix": "CY1", "controls": [{"key": "alloyDiameter", "label": "B20 Diameter", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 1}, {"key": "bloomSwell", "label": "Plate Bloom", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "decayIdx", "label": "Bronze Sustain", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "shimmerCut", "label": "Air Shimmer", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "turbulence", "label": "FDN-4 Wash", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "bellEdge", "label": "Bell / Edge", "kind": "range", "bits": 1, "min": 0, "max": 1, "def": 0}]},
        datum: function () { return {"alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 0}; },
        create: function (ports) {
          var bronzePort = ports["dqf.bronze_cymbal_l2"];
          var dacPort = ports["dqf.galois_dac"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var ALLOY_SPECS_8 = [{"id": 0, "label": "14in Fast Studio Thin Crash", "pitchScale": 1180, "durMs": 980}, {"id": 1, "label": "16in Seattle B20 Medium-Thin Crash", "pitchScale": 1024, "durMs": 1380}, {"id": 2, "label": "18in Arena B20 Rock Crash", "pitchScale": 890, "durMs": 1780}, {"id": 3, "label": "20in Dark Hand-Hammered Crash-Ride", "pitchScale": 780, "durMs": 2150}, {"id": 4, "label": "18in Trash China / Swish Pang", "pitchScale": 940, "durMs": 1460}, {"id": 5, "label": "10in Quick B20 Splash", "pitchScale": 1440, "durMs": 640}, {"id": 6, "label": "19in Siamese Swell / Orchestra Crash", "pitchScale": 830, "durMs": 2350}, {"id": 7, "label": "16in Tight Choked Stack / FX Crash", "pitchScale": 1100, "durMs": 520}];
          var CYMBAL_PRESETS_6 = [{"id": "seattle_b20_16", "title": "16in Seattle B20 Medium-Thin", "alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 0}, {"id": "arena_rock_18", "title": "18in Arena B20 Rock Crash", "alloyDiameter": 2, "bloomSwell": 1, "decayIdx": 2, "shimmerCut": 2, "turbulence": 2, "bellEdge": 1}, {"id": "dark_hammer_20", "title": "20in Dark Hand-Hammered", "alloyDiameter": 3, "bloomSwell": 2, "decayIdx": 2, "shimmerCut": 0, "turbulence": 1, "bellEdge": 0}, {"id": "trash_china_18", "title": "18in Trash China / Pang", "alloyDiameter": 4, "bloomSwell": 0, "decayIdx": 1, "shimmerCut": 3, "turbulence": 3, "bellEdge": 1}, {"id": "fast_splash_10", "title": "10in Quick B20 Splash", "alloyDiameter": 5, "bloomSwell": 0, "decayIdx": 0, "shimmerCut": 2, "turbulence": 1, "bellEdge": 0}, {"id": "siamese_swell_19", "title": "19in Siamese Orchestra Swell", "alloyDiameter": 6, "bloomSwell": 3, "decayIdx": 3, "shimmerCut": 1, "turbulence": 2, "bellEdge": 0}];
          var SWELL_SMP_4 = [720, 1120, 1680, 2400];
          var DECAY_PCT_4 = [70, 100, 130, 160];
          var CY1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 1};
          function checkCyFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L106 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("CY1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.cymbal_cartridge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeCymbal12(spec) {
            /* @dqf:L119 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "CY1.encode");
              if (((cNum < 12288) || (cNum >= 16384))) {
                throw new RangeError(("dqf.cymbal_cartridge.encode: invalid 12-bit CY1 code " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((((((12288 | 1) | (((1) | 0) << (3))) | (((1) | 0) << (5))) | (((1) | 0) << (7))) | (((1) | 0) << (9))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.cymbal_cartridge.encode: expected CY1 spec object or integer code");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(CY1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.cymbal_cartridge.encode: unknown CY1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(spec, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(spec.code, "CY1.encode.code");
              if (((cOnly < 12288) || (cOnly >= 16384))) {
                throw new RangeError(("dqf.cymbal_cartridge.encode: invalid 12-bit CY1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var alloy = checkCyFieldInt(spec, "alloyDiameter", 1, 7);
            var bloom = checkCyFieldInt(spec, "bloomSwell", 1, 3);
            var decay = checkCyFieldInt(spec, "decayIdx", 1, 3);
            var shimmer = checkCyFieldInt(spec, "shimmerCut", 1, 3);
            var turb = checkCyFieldInt(spec, "turbulence", 1, 3);
            var bell = checkCyFieldInt(spec, "bellEdge", 0, 1);
            return cleanZero(((((((12288 | alloy) | (((bloom) | 0) << (3))) | (((decay) | 0) << (5))) | (((shimmer) | 0) << (7))) | (((turb) | 0) << (9))) | (((bell) | 0) << (11))));
          }
          function decodeCymbal12(code) {
            /* @dqf:L157 [= MESH] */
            var w = assertSafeNonNegZeroInt(code, "CY1.decode");
            if (((w < 12288) || (w >= 16384))) {
              throw new RangeError((("dqf.cymbal_cartridge: invalid 12-bit CY1 code " + code) + " (expected 12288..16383)."));
            }
            return { "code": w, "alloyDiameter": (w & 7), "bloomSwell": ((((w) >>> 0) >>> (3)) & 3), "decayIdx": ((((w) >>> 0) >>> (5)) & 3), "shimmerCut": ((((w) >>> 0) >>> (7)) & 3), "turbulence": ((((w) >>> 0) >>> (9)) & 3), "bellEdge": ((((w) >>> 0) >>> (11)) & 1) };
          }
          function crc16Cy1(b0, b1) {
            /* @dqf:L175 [= MESH] */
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
            return ((crc ^ 32897) & 65535);
          }
          function byteToHex2Cy(v) {
            /* @dqf:L193 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyCy(s) {
            /* @dqf:L200 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L213 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeCymbal12(codeOrSpec) : encodeCymbal12(codeOrSpec));
            decodeCymbal12(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Cy1(b0, b1);
            return (((("CY1" + byteToHex2Cy(b0)) + byteToHex2Cy(b1)) + byteToHex2Cy(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Cy((tag & 255)));
          }
          function validCyBytes4(b) {
            /* @dqf:L228 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 12288) || (wChk >= 16384))) {
              return false;
            }
            return (crc16Cy1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L238 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("CY1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "CY1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.cymbal_cartridge: foreign prefix on CY1 wire.");
              }
            }
            var clean = stripHexOnlyCy(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.cymbal_cartridge: expected 8 hex digits after CY1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!validCyBytes4(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if (validCyBytes4(buf)) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.cymbal_cartridge: unrecoverable >1-bit CY1 fault.");
              }
            }
            var wOk = ((((buf[0]) | 0) << (8)) | buf[1]);
            var decCy = decodeCymbal12(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decCy, "decoded": decCy, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(wOk) };
          }
          function decodeCyPrimary(codeOrHex) {
            /* @dqf:L293 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeCymbal12(codeOrHex);
          }
          function getPresetById(id) {
            /* @dqf:L302 [= MESH] */
            for (var i = 0; i < CYMBAL_PRESETS_6.length; i++) {
              if ((CYMBAL_PRESETS_6[i].id === id)) {
                return CYMBAL_PRESETS_6[i];
              }
            }
            return CYMBAL_PRESETS_6[0];
          }
          function deriveAccentCode12(baseCodeIn) {
            /* @dqf:L313 [= MESH] */
            var baseW = (((((typeof (baseCodeIn)) === "number") && (baseCodeIn >= 12288)) && (baseCodeIn < 16384)) ? cleanZero(Math.trunc(baseCodeIn)) : encodeCymbal12(CYMBAL_PRESETS_6[0]));
            var d = decodeCymbal12(baseW);
            var nextAlloy = ((d.alloyDiameter === 1) ? 2 : ((d.alloyDiameter === 2) ? 1 : ((d.alloyDiameter + 1) & 7)));
            return encodeCymbal12({ "alloyDiameter": nextAlloy, "bloomSwell": d.bloomSwell, "decayIdx": Math.min(3, (d.decayIdx + 1)), "shimmerCut": Math.min(3, (d.shimmerCut + 1)), "turbulence": Math.min(3, (d.turbulence + 1)), "bellEdge": (d.bellEdge ^ 1) });
          }
          function renderCrashInt24(codeOrSpec, gainBpsIn, optRideWash) {
            /* @dqf:L331 [= MESH] */
            var code = (((typeof (codeOrSpec)) === "number") ? (((codeOrSpec >= 12288) && (codeOrSpec < 16384)) ? cleanZero(Math.trunc(codeOrSpec)) : encodeCymbal12(CYMBAL_PRESETS_6[0])) : encodeCymbal12(codeOrSpec));
            var cfg = decodeCymbal12(code);
            var isRideWash = Boolean(optRideWash);
            var gBps = clampIntV3(cleanZero(Math.trunc((gainBpsIn || 7800))), 500, 9600);
            var alloyMeta = (ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1]);
            var pitchScale = alloyMeta.pitchScale;
            var rawDurMs = cleanZero(Math.trunc(((alloyMeta.durMs * DECAY_PCT_4[cfg.decayIdx])) / 100));
            var durMs = (isRideWash ? clampIntV3(cleanZero(Math.trunc(((rawDurMs * 58)) / 100)), 620, 880) : clampIntV3(rawDurMs, 420, 2600));
            var nSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var isChina = (cfg.alloyDiameter === 4);
            var isStack = (cfg.alloyDiameter === 7);
            var sizeQ10 = clampIntV3(truncDivV3(1048576, pitchScale), 512, 1536);
            var fT = clampIntV3(((cleanZero(Math.trunc(((4120 * pitchScale)) / 1024)) + (cfg.shimmerCut * 260)) + (isChina ? 340 : 0)), 1800, 14000);
            var chokeTau = (isStack ? Math.max(1800, cleanZero(Math.trunc((nSamples) / 6))) : Math.max(3200, cleanZero(Math.trunc(((nSamples * (26 + (cfg.decayIdx * 5)))) / 100))));
            var swellSamples = (isRideWash ? 560 : (SWELL_SMP_4[cfg.bloomSwell] || 1120));
            var sizzleQ10 = Math.min(1536, ((420 + (cfg.turbulence * 220)) + (isChina ? 220 : 0)));
            var bellPingQ10 = ((cfg.bellEdge === 1) ? (isRideWash ? 780 : 620) : (isRideWash ? 520 : 300));
            var airDarkenQ10 = (760 - (cfg.shimmerCut * 150));
            var saltU32 = (((1513922103 ^ Math.imul(code, 2654435761))) >>> 0);
            var bus = bronzePort.encode({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": (isRideWash ? 2 : 3), "freqTenths": fT, "nSamples": nSamples, "sampleRate": SAMPLE_RATE, "chokeTau": chokeTau, "sizzleQ10": sizzleQ10, "bellPingQ10": bellPingQ10, "gainQ10": 1024, "saltU32": saltU32, "sizeQ10": sizeQ10, "swellSamples": swellSamples, "airDarkenQ10": airDarkenQ10, "skipAutocorr": 1 });
            var st = dacPort.encode({ "frameTag": "Z2_RAIL_BUS", "railA": bus.railA, "railB": bus.railB, "widthQ10": 560, "fadeInSamples": 12, "fadeOutSamples": 256 });
            var crashRef24 = (isRideWash ? 2650000 : 3750000);
            var targetCeil = cleanZero(Math.trunc(((crashRef24 * gBps)) / 10000));
            var srcPeak = Math.max(1, st.peakInt24);
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var outL = clampIntV3(truncDivV3((st.pcmL[i] * targetCeil), srcPeak), (-targetCeil), targetCeil);
              var outR = clampIntV3(truncDivV3((st.pcmR[i] * targetCeil), srcPeak), (-targetCeil), targetCeil);
              pcmL[i] = cleanZero(outL);
              pcmR[i] = cleanZero(outR);
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function renderCymbalRollInt24(codeOrSpec, gainBpsIn, optDurMs) {
            /* @dqf:L399 [= MESH] */
            var cfg = (((typeof (codeOrSpec)) === "number") ? decodeCymbal12(codeOrSpec) : ((codeOrSpec && ((typeof (codeOrSpec)) === "object")) ? decodeCymbal12(encodeCymbal12(codeOrSpec)) : decodeCymbal12(encodeCymbal12(CYMBAL_PRESETS_6[0]))));
            var alloy = (ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1]);
            var gainBps = clampIntV3(((gainBpsIn === undefined) ? 8200 : cleanZero(Math.trunc(gainBpsIn))), 500, 10000);
            var targetCeil = Math.min(8180000, Math.max(1200000, cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 10000))));
            var durMs = clampIntV3(((optDurMs === undefined) ? 1280 : cleanZero(Math.trunc(optDurMs))), 480, 2400);
            var nSamples = Math.max(4096, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var crestIdx = cleanZero(Math.trunc(((nSamples * 630)) / 1000));
            var strokeLen = Math.min(nSamples, 28800);
            var sizeQ10 = clampIntV3(truncDivV3(1048576, alloy.pitchScale), 512, 1536);
            var fT = clampIntV3((cleanZero(Math.trunc(((3920 * alloy.pitchScale)) / 1024)) + (cfg.shimmerCut * 220)), 1800, 14000);
            var strokeBus = bronzePort.encode({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 3, "freqTenths": fT, "nSamples": strokeLen, "sampleRate": SAMPLE_RATE, "chokeTau": (9600 + (cfg.decayIdx * 2600)), "sizzleQ10": (420 + (cfg.turbulence * 180)), "bellPingQ10": ((cfg.bellEdge === 1) ? 360 : 180), "gainQ10": 1024, "saltU32": (((1891125337 ^ Math.imul(cfg.code, 40503))) >>> 0), "sizeQ10": sizeQ10, "swellSamples": 1440, "airDarkenQ10": (640 - (cfg.shimmerCut * 120)), "skipAutocorr": 1 });
            var railA = new Int32Array(nSamples);
            var railB = new Int32Array(nSamples);
            var strokeHand = 0;
            for (var t0 = 0; t0 <= crestIdx; t0 += 3264) {
              strokeHand = (strokeHand ^ 1);
              var prog10 = truncDivV3((t0 * 1024), Math.max(1, crestIdx));
              var quad10 = (110 + cleanZero(Math.trunc((((prog10 * prog10) * 914)) / 1048576)));
              var handSign = ((strokeHand === 0) ? 1 : (-1));
              var panSide10 = cleanZero(Math.trunc((((quad10 * 280) * handSign)) / 1024));
              var lim = Math.min(strokeLen, (nSamples - t0));
              for (var k = 0; k < lim; k++) {
                var sA = strokeBus.railA[k];
                var sB = strokeBus.railB[k];
                railA[(t0 + k)] = (railA[(t0 + k)] + cleanZero(Math.trunc(((sA * quad10)) / 1024)));
                railB[(t0 + k)] = (railB[(t0 + k)] + cleanZero(Math.trunc((((sB * quad10) + (sA * panSide10))) / 1024)));
              }
            }
            var st = dacPort.encode({ "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 620, "fadeInSamples": 48, "fadeOutSamples": 384 });
            var srcPeak = Math.max(1, st.peakInt24);
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var outL = clampIntV3(truncDivV3((st.pcmL[i] * targetCeil), srcPeak), (-targetCeil), targetCeil);
              var outR = clampIntV3(truncDivV3((st.pcmR[i] * targetCeil), srcPeak), (-targetCeil), targetCeil);
              pcmL[i] = cleanZero(outL);
              pcmR[i] = cleanZero(outR);
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function verifyCompiledBrick() {
            var total = 0;
            for (var al = 0; al < 8; al++) {
              for (var bl = 0; bl < 4; bl++) {
                for (var dc = 0; dc < 4; dc++) {
                  for (var sh = 0; sh < 4; sh++) {
                    for (var tb = 0; tb < 4; tb++) {
                      for (var be = 0; be < 2; be++) {
                        var c = encodeCymbal12({ "alloyDiameter": al, "bloomSwell": bl, "decayIdx": dc, "shimmerCut": sh, "turbulence": tb, "bellEdge": be });
                        if (!(((c >= 12288) && (c < 16384)))) return false;
                        var u = decodeCymbal12(c);
                        if (!((((((((u.code === c) && (u.alloyDiameter === al)) && (u.bloomSwell === bl)) && (u.decayIdx === dc)) && (u.shimmerCut === sh)) && (u.turbulence === tb)) && (u.bellEdge === be)))) return false;
                        total = (total + 1);
                      }
                    }
                  }
                }
              }
            }
            if (!((total === 4096))) return false;
            var cyHex = packPatchHex(CYMBAL_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = (parseInt(cyHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("CY1" + byteToHex2Cy(mut[0])) + byteToHex2Cy(mut[1])) + byteToHex2Cy(mut[2])) + byteToHex2Cy(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!(((healed.healedBit === bit) && (healed.hex === cyHex)))) return false;
            }
            var rollRes = renderCymbalRollInt24(CYMBAL_PRESETS_6[0], 8200, 960);
            var rollAlt = renderCymbalRollInt24(CYMBAL_PRESETS_6[3], 8200, 960);
            if (!((decodeCymbal12(12969).code === 12969))) return false;
            if (!(((((rollRes.pcmL[0] === 0) && (rollRes.pcmR[0] === 0)) && (rollRes.peak > 1200000)) && (rollRes.peak < INT24_MAX)))) return false;
            if (!((!((rollRes.pcmL[4096] === rollAlt.pcmL[4096]) && (rollRes.pcmR[4096] === rollAlt.pcmR[4096]))))) return false;
            var rollEarly = 0;
            var rollCrest = 0;
            var rollStereoDiff = 0;
            for (var ri = 960; ri < 5760; ri++) {
              rollEarly = (rollEarly + Math.abs(rollRes.pcmL[ri]));
            }
            var rcEnd = Math.min(26800, rollRes.pcmL.length);
            for (var rc = 22000; rc < rcEnd; rc++) {
              rollCrest = (rollCrest + Math.abs(rollRes.pcmL[rc]));
              rollStereoDiff = (rollStereoDiff + Math.abs((rollRes.pcmL[rc] - rollRes.pcmR[rc])));
            }
            if (!(((rollCrest > (rollEarly * 2)) && (rollStereoDiff > 0)))) return false;
            var testIds = ["seattle_b20_16", "trash_china_18"];
            for (var ti = 0; ti < testIds.length; ti++) {
              var pr = getPresetById(testIds[ti]);
              var res = renderCrashInt24(pr, 8400);
              if (!(((((res.pcmL[0] === 0) && (res.pcmR[0] === 0)) && (res.peak > 2000000)) && (res.peak < INT24_MAX)))) return false;
              var sumOnset = 0;
              for (var i0 = 0; i0 < 240; i0++) {
                sumOnset = (sumOnset + Math.abs(res.pcmL[i0]));
              }
              var meanOnset = cleanZero(Math.trunc((sumOnset) / 240));
              var sumBloom = 0;
              for (var ib = 960; ib < 2400; ib++) {
                sumBloom = (sumBloom + Math.abs(res.pcmL[ib]));
              }
              var meanBloom = cleanZero(Math.trunc((sumBloom) / 1440));
              if (!((meanBloom > meanOnset))) return false;
              var win500 = Math.min(24000, res.pcmL.length);
              var sum500 = 0;
              var diffSum = 0;
              for (var k = 0; k < win500; k++) {
                sum500 = (sum500 + Math.max(Math.abs(res.pcmL[k]), Math.abs(res.pcmR[k])));
                diffSum = (diffSum + Math.abs((res.pcmL[k] - res.pcmR[k])));
              }
              var mean500 = Math.max(1, truncDivV3(sum500, win500));
              if (!(((res.peak >= (4 * mean500)) && (diffSum > 0)))) return false;
              var zcTail = 0;
              var zEnd = Math.min(24000, res.pcmL.length);
              for (var z = 14401; z < zEnd; z++) {
                if ((((res.pcmL[z] >= 0) && (res.pcmL[(z - 1)] < 0)) || ((res.pcmL[z] < 0) && (res.pcmL[(z - 1)] >= 0)))) {
                  zcTail = (zcTail + 1);
                }
              }
              if (!((zcTail >= 220))) return false;
              var earlyDiff = 0;
              var earlyAbs = 0;
              for (var eh = 961; eh < 3360; eh++) {
                earlyDiff = (earlyDiff + Math.abs((res.pcmL[eh] - res.pcmL[(eh - 1)])));
                earlyAbs = (earlyAbs + Math.abs(res.pcmL[eh]));
              }
              var lateDiff = 0;
              var lateAbs = 0;
              var lateEnd = Math.min(28800, res.pcmL.length);
              for (var lh = 19201; lh < lateEnd; lh++) {
                lateDiff = (lateDiff + Math.abs((res.pcmL[lh] - res.pcmL[(lh - 1)])));
                lateAbs = (lateAbs + Math.abs(res.pcmL[lh]));
              }
              var earlyHfPermil = truncDivV3((earlyDiff * 1000), Math.max(1, earlyAbs));
              var lateHfPermil = truncDivV3((lateDiff * 1000), Math.max(1, lateAbs));
              if (!(((earlyHfPermil < 1450) && (lateHfPermil < earlyHfPermil)))) return false;
              var acStart = Math.min(8640, Math.max(0, (res.pcmL.length - 4600)));
              var acLen = Math.min(3600, ((res.pcmL.length - acStart) - 245));
              if ((acLen > 1000)) {
                var e0 = 0;
                for (var an = 0; an < acLen; an++) {
                  var sv0 = floorDivPow2V3(res.pcmL[(acStart + an)], 1024);
                  e0 = (e0 + (sv0 * sv0));
                }
                if ((e0 > 0)) {
                  for (var lag = 6; lag <= 240; lag += 3) {
                    var cov = 0;
                    for (var al2 = 0; al2 < acLen; al2++) {
                      cov = (cov + (floorDivPow2V3(res.pcmL[(acStart + al2)], 1024) * floorDivPow2V3(res.pcmL[((acStart + al2) + lag)], 1024)));
                    }
                    if (!((truncDivV3((Math.abs(cov) * 1000), e0) <= 420))) return false;
                  }
                }
              }
            }
            var badCode = false;
            try {
              encodeCymbal12(16384);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeCyPrimary((-1 * 0));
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
            ALLOY_SPECS_8: ALLOY_SPECS_8,
            CYMBAL_PRESETS_6: CYMBAL_PRESETS_6,
            encodeCymbal12: encodeCymbal12,
            decodeCymbal12: decodeCymbal12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            deriveAccentCode12: deriveAccentCode12,
            renderCrashInt24: renderCrashInt24,
            renderCymbalRollInt24: renderCymbalRollInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCymbal12,
            decode: decodeCyPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_cymbal);
    })();

    return DQF;
  }

  install_music_cymbal._dqfInstallId = "install_music_cymbal";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_cymbal);
  }
  if (root && root.DQF) {
    root.DQF.install_music_cymbal = install_music_cymbal;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_cymbal: install_music_cymbal };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
