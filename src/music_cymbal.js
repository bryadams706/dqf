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
        requires: ["dqf.prng_weyl", "dqf.dsp_filter", "dqf.fourier_synth"],
        legacyAlias: "cymbalCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Zero-float 4-branch Hadamard waveguide plate (FDN-4) + Chladni B20 bronze crash cymbal cartridge with time-darkening air absorption & 1-bit self-healing CY1 patch hex.",
          in: "12-bit cymbal code (12288..16383) or { alloyDiameter, bloomSwell, decayIdx, shimmerCut, turbulence, bellEdge }",
          out: "48 kHz signed 24-bit stereo B20 crash PCM { pcmL, pcmR, peak } & 32-bit Chiral16 CY1 patch code",
          rosettaRef: ["KERNEL", "L01", "S17", "S23"],
          patch: {"prefix": "CY1", "base": 12288, "span": 4096, "fields": [["alloyDiameter", 3], ["bloomSwell", 2], ["decayIdx", 2], ["shimmerCut", 2], ["turbulence", 2], ["bellEdge", 1]]},
          guards: ["Use Q20 (1,048,576) accumulators for long >250 ms cymbal envelopes so 2350 ms tails never floor-truncate (CLASS-02).", "Keep dry low/mid bow+cup mix <= 760 bps (wash-dominant 10,000-bps unity sum) so pure sines never ring like a pitched gong.", "Preserve pcmL[0] === 0, bloom swell (20..50 ms > 0..5 ms), crest >= 4x mean500, tail zero-crossings >= 220, and lateHF < earlyHF."]
        },
        uiSpec: {"socketKind": "audio_fx_shaper", "title": "CY1 B20 Bronze Plate Crash & Swell", "patchPrefix": "CY1", "controls": [{"key": "alloyDiameter", "label": "B20 Diameter", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 1}, {"key": "bloomSwell", "label": "Plate Bloom", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "decayIdx", "label": "Bronze Sustain", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "shimmerCut", "label": "Air Shimmer", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "turbulence", "label": "FDN-4 Wash", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "bellEdge", "label": "Bell / Edge", "kind": "range", "bits": 1, "min": 0, "max": 1, "def": 0}]},
        datum: function () { return {"alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 0}; },
        create: function (ports) {
          var prngPort = ports["dqf.prng_weyl"];
          var dspPort = ports["dqf.dsp_filter"];
          var fsPort = ports["dqf.fourier_synth"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var HELIX_SIN_Q64 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var ALLOY_SPECS_8 = [{"id": 0, "label": "14in Fast Studio Thin Crash", "pitchScale": 1180, "durMs": 980}, {"id": 1, "label": "16in Seattle B20 Medium-Thin Crash", "pitchScale": 1024, "durMs": 1380}, {"id": 2, "label": "18in Arena B20 Rock Crash", "pitchScale": 890, "durMs": 1780}, {"id": 3, "label": "20in Dark Hand-Hammered Crash-Ride", "pitchScale": 780, "durMs": 2150}, {"id": 4, "label": "18in Trash China / Swish Pang", "pitchScale": 940, "durMs": 1460}, {"id": 5, "label": "10in Quick B20 Splash", "pitchScale": 1440, "durMs": 640}, {"id": 6, "label": "19in Siamese Swell / Orchestra Crash", "pitchScale": 830, "durMs": 2350}, {"id": 7, "label": "16in Tight Choked Stack / FX Crash", "pitchScale": 1100, "durMs": 520}];
          var CYMBAL_PRESETS_6 = [{"id": "seattle_b20_16", "title": "16in Seattle B20 Medium-Thin", "alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 0}, {"id": "arena_rock_18", "title": "18in Arena B20 Rock Crash", "alloyDiameter": 2, "bloomSwell": 1, "decayIdx": 2, "shimmerCut": 2, "turbulence": 2, "bellEdge": 1}, {"id": "dark_hammer_20", "title": "20in Dark Hand-Hammered", "alloyDiameter": 3, "bloomSwell": 2, "decayIdx": 2, "shimmerCut": 0, "turbulence": 1, "bellEdge": 0}, {"id": "trash_china_18", "title": "18in Trash China / Pang", "alloyDiameter": 4, "bloomSwell": 0, "decayIdx": 1, "shimmerCut": 3, "turbulence": 3, "bellEdge": 1}, {"id": "fast_splash_10", "title": "10in Quick B20 Splash", "alloyDiameter": 5, "bloomSwell": 0, "decayIdx": 0, "shimmerCut": 2, "turbulence": 1, "bellEdge": 0}, {"id": "siamese_swell_19", "title": "19in Siamese Orchestra Swell", "alloyDiameter": 6, "bloomSwell": 3, "decayIdx": 3, "shimmerCut": 1, "turbulence": 2, "bellEdge": 0}];
          var BOW_HZ_4 = [193, 283, 419, 571];
          var MID_HZ_4 = [1327, 1879, 2543, 3313];
          var HI_HZ_4 = [3671, 4933, 6577, 8713];
          var FDN_BASE_PRIMES_4 = [157, 241, 367, 509];
          var BLOOM_RISE_TAU_4 = [384, 1056, 2112, 3744];
          var DECAY_PCT_4 = [70, 100, 130, 160];
          var ROLL_HZ_8 = [397, 541, 1193, 2213, 2640, 3600, 4704, 5472];
          var CY1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "alloyDiameter": 1, "bloomSwell": 1, "decayIdx": 1, "shimmerCut": 1, "turbulence": 1, "bellEdge": 1};
          function sin256Cy(step) {
            /* @dqf:L123 [= MESH] */
            var idx = (((cleanZero(Math.trunc(step)) % 256) + 256) & 255);
            var q = (((idx) >>> 0) >>> (6));
            var r = (idx & 63);
            if ((q === 0)) {
              return HELIX_SIN_Q64[r];
            }
            if ((q === 1)) {
              return HELIX_SIN_Q64[(64 - r)];
            }
            if ((q === 2)) {
              return cleanZero((-HELIX_SIN_Q64[r]));
            }
            return cleanZero((-HELIX_SIN_Q64[(64 - r)]));
          }
          function sin16384Cy(phase14) {
            /* @dqf:L135 [= MESH] */
            var p = (phase14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256Cy(idx);
            var s1 = sin256Cy((idx + 1));
            return (s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64)));
          }
          function checkCyFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L146 [= MESH] */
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
            /* @dqf:L159 [= MESH] */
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
            /* @dqf:L197 [= MESH] */
            var w = assertSafeNonNegZeroInt(code, "CY1.decode");
            if (((w < 12288) || (w >= 16384))) {
              throw new RangeError((("dqf.cymbal_cartridge: invalid 12-bit CY1 code " + code) + " (expected 12288..16383)."));
            }
            return { "code": w, "alloyDiameter": (w & 7), "bloomSwell": ((((w) >>> 0) >>> (3)) & 3), "decayIdx": ((((w) >>> 0) >>> (5)) & 3), "shimmerCut": ((((w) >>> 0) >>> (7)) & 3), "turbulence": ((((w) >>> 0) >>> (9)) & 3), "bellEdge": ((((w) >>> 0) >>> (11)) & 1) };
          }
          function crc16Cy1(b0, b1) {
            /* @dqf:L215 [= MESH] */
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
            /* @dqf:L233 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyCy(s) {
            /* @dqf:L240 [= MESH] */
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
            /* @dqf:L253 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeCymbal12(codeOrSpec) : encodeCymbal12(codeOrSpec));
            decodeCymbal12(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Cy1(b0, b1);
            return (((("CY1" + byteToHex2Cy(b0)) + byteToHex2Cy(b1)) + byteToHex2Cy(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Cy((tag & 255)));
          }
          function validCyBytes4(b) {
            /* @dqf:L268 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 12288) || (wChk >= 16384))) {
              return false;
            }
            return (crc16Cy1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L278 [= MESH] */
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
            /* @dqf:L333 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeCymbal12(codeOrHex);
          }
          function getPresetById(id) {
            /* @dqf:L342 [= MESH] */
            for (var i = 0; i < CYMBAL_PRESETS_6.length; i++) {
              if ((CYMBAL_PRESETS_6[i].id === id)) {
                return CYMBAL_PRESETS_6[i];
              }
            }
            return CYMBAL_PRESETS_6[0];
          }
          function deriveAccentCode12(baseCodeIn) {
            /* @dqf:L353 [= MESH] */
            var baseW = (((((typeof (baseCodeIn)) === "number") && (baseCodeIn >= 12288)) && (baseCodeIn < 16384)) ? cleanZero(Math.trunc(baseCodeIn)) : encodeCymbal12(CYMBAL_PRESETS_6[0]));
            var d = decodeCymbal12(baseW);
            var nextAlloy = ((d.alloyDiameter === 1) ? 2 : ((d.alloyDiameter === 2) ? 1 : ((d.alloyDiameter + 1) & 7)));
            return encodeCymbal12({ "alloyDiameter": nextAlloy, "bloomSwell": d.bloomSwell, "decayIdx": Math.min(3, (d.decayIdx + 1)), "shimmerCut": Math.min(3, (d.shimmerCut + 1)), "turbulence": Math.min(3, (d.turbulence + 1)), "bellEdge": (d.bellEdge ^ 1) });
          }
          function renderCrashInt24(codeOrSpec, gainBpsIn, optRideWash) {
            /* @dqf:L371 [= MESH] */
            var code = (((typeof (codeOrSpec)) === "number") ? (((codeOrSpec >= 12288) && (codeOrSpec < 16384)) ? cleanZero(Math.trunc(codeOrSpec)) : encodeCymbal12(CYMBAL_PRESETS_6[0])) : encodeCymbal12(codeOrSpec));
            var cfg = decodeCymbal12(code);
            var isRideWash = Boolean(optRideWash);
            var gBps = clampIntV3(cleanZero(Math.trunc((gainBpsIn || 7800))), 500, 9600);
            var alloyMeta = (ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1]);
            var pitchScale = alloyMeta.pitchScale;
            var rawDurMs = cleanZero(Math.trunc(((alloyMeta.durMs * DECAY_PCT_4[cfg.decayIdx])) / 100));
            var durMs = (isRideWash ? clampIntV3(cleanZero(Math.trunc(((rawDurMs * 58)) / 100)), 620, 880) : clampIntV3(rawDurMs, 420, 2600));
            var nSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var prngOps = prngPort.ops;
            var dspOps = dspPort.ops;
            var fsOps = fsPort.ops;
            var inc24 = new Int32Array(12);
            var ph24 = new Int32Array(12);
            for (var m = 0; m < 12; m++) {
              var baseHz = ((m < 4) ? BOW_HZ_4[m] : ((m < 8) ? MID_HZ_4[(m - 4)] : HI_HZ_4[(m - 8)]));
              var effHz = clampIntV3(cleanZero(Math.trunc(((baseHz * pitchScale)) / 1024)), 120, 19400);
              inc24[m] = truncDivV3((effHz * 16777216), SAMPLE_RATE);
              ph24[m] = (((((prngOps.weyl2378(4161, m) * 6) & 16383)) | 0) << (10));
            }
            var envStick14 = (isRideWash ? 11200 : 16384);
            var stickMul14 = 16260;
            var envFlexRise20 = (isRideWash ? 320000 : 1048576);
            var flexRiseTau = 280;
            var isChina = (cfg.alloyDiameter === 4);
            var isStack = (cfg.alloyDiameter === 7);
            var envBowDry20 = 1048576;
            var bowDryTau = Math.max(960, cleanZero(Math.trunc(((nSamples * 3)) / 100)));
            var envBowMod20 = 1048576;
            var bowModTau = Math.max(3200, cleanZero(Math.trunc(((nSamples * 18)) / 100)));
            var envCup20 = 1048576;
            var cupTau = Math.max(1200, cleanZero(Math.trunc(((nSamples * ((cfg.bellEdge === 1) ? 6 : 4))) / 100)));
            var envHiModal20 = 1048576;
            var hiModalTau = Math.max(1350, cleanZero(Math.trunc(((nSamples * 4)) / 100)));
            var envSlow20 = 1048576;
            var slowTau = Math.max(6800, cleanZero(Math.trunc(((nSamples * 34)) / 100)));
            var envRise20 = (isRideWash ? 380000 : 1048576);
            var riseTau = (isRideWash ? 640 : (BLOOM_RISE_TAU_4[cfg.bloomSwell] || 1056));
            if (isStack) {
              bowDryTau = Math.max(640, cleanZero(Math.trunc((bowDryTau) / 2)));
              bowModTau = Math.max(1800, cleanZero(Math.trunc((bowModTau) / 2)));
              cupTau = Math.max(760, cleanZero(Math.trunc((cupTau) / 2)));
              hiModalTau = Math.max(820, cleanZero(Math.trunc((hiModalTau) / 2)));
              slowTau = Math.max(3200, cleanZero(Math.trunc((slowTau) / 2)));
            }
            var midGain10 = (((cfg.bellEdge === 1) || isChina) ? 840 : 540);
            var turbDepth = ((24 + (cfg.turbulence * 18)) + (isChina ? 20 : 0));
            var airSvfFreq = (305 + (cfg.shimmerCut * 25));
            var airSvfQ = (790 - (cfg.shimmerCut * 22));
            var hiShelfMix10 = (390 + (cfg.shimmerCut * 92));
            var outCutQ10 = (635 + (cfg.shimmerCut * 38));
            var midBusW = ((cfg.bellEdge === 1) ? 340 : 180);
            var edgeBusW = (((10000 - 780) - 110) - midBusW);
            var fdn0 = new Int32Array(1024);
            var fdn1 = new Int32Array(1024);
            var fdn2 = new Int32Array(1024);
            var fdn3 = new Int32Array(1024);
            var tap0 = clampIntV3(truncDivV3((FDN_BASE_PRIMES_4[0] * 1024), pitchScale), 88, 920);
            var tap1 = clampIntV3(truncDivV3((FDN_BASE_PRIMES_4[1] * 1024), pitchScale), 97, 928);
            var tap2 = clampIntV3(truncDivV3((FDN_BASE_PRIMES_4[2] * 1024), pitchScale), 109, 936);
            var tap3 = clampIntV3(truncDivV3((FDN_BASE_PRIMES_4[3] * 1024), pitchScale), 127, 948);
            var fPtr = 0;
            var lfoPhA = 1365;
            var lfoPhB = 5461;
            var dPrev0 = 0;
            var dPrev1 = 0;
            var dPrev2 = 0;
            var dPrev3 = 0;
            var apPrev0 = 0;
            var apPrev1 = 0;
            var apPrev2 = 0;
            var apPrev3 = 0;
            var lp0 = 0;
            var lp1 = 0;
            var lp2 = 0;
            var lp3 = 0;
            var fb14 = (isStack ? 8800 : clampIntV3(((10300 + (cfg.decayIdx * 360)) + ((cfg.alloyDiameter === 6) ? 240 : 0)), 8600, 11800));
            var prevPlate = 0;
            var apL1 = new Int32Array(149);
            var apL2 = new Int32Array(389);
            var apR1 = new Int32Array(257);
            var apR2 = new Int32Array(521);
            var pL1 = 0;
            var pL2 = 0;
            var pR1 = 0;
            var pR2 = 0;
            var bpExciteSvf = { "hp": 0, "bp": 0, "lp": 0 };
            var hiExciteSvf = { "hp": 0, "bp": 0, "lp": 0 };
            var midBodySvf = { "hp": 0, "bp": 0, "lp": 0 };
            var svfL = { "hp": 0, "bp": 0, "lp": 0 };
            var svfR = { "hp": 0, "bp": 0, "lp": 0 };
            var lowMudL = 0;
            var lowMudR = 0;
            var outLp1L = 0;
            var outLp2L = 0;
            var outLp1R = 0;
            var outLp2R = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var rng = (((1513922103 ^ Math.imul(code, 2654435761))) >>> 0);
            var prevWhite = 0;
            var targetCeil = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var peak = 0;
            var cymModal = fsOps.getDrumModalWaves16384(2);
            var cymMask = (cymModal.tableSize - 1);
            for (var i = 0; i < nSamples; i++) {
              var atk10 = ((i < 24) ? cleanZero(Math.trunc(((i * 1024)) / 24)) : 1024);
              var envSlow14 = (((envSlow20 - (envSlow20 & 63)) / 64) || 0);
              var envRise14 = (((envRise20 - (envRise20 & 63)) / 64) || 0);
              var bloom10 = Math.max(0, floorDivPow2V3((envSlow14 - envRise14), 16));
              var flexOnset10 = Math.max(0, floorDivPow2V3((1048576 - envFlexRise20), 1024));
              var envBowDry10 = floorDivPow2V3(((((envBowDry20 - (envBowDry20 & 1023)) / 1024) || 0) * flexOnset10), 1024);
              var envBowMod10 = floorDivPow2V3(((((envBowMod20 - (envBowMod20 & 1023)) / 1024) || 0) * flexOnset10), 1024);
              var cupEnv10 = floorDivPow2V3(((((envCup20 - (envCup20 & 1023)) / 1024) || 0) * flexOnset10), 1024);
              var hiModalEnv10 = (((envHiModal20 - (envHiModal20 & 1023)) / 1024) || 0);
              var stickEnv10 = (((envStick14 - (envStick14 & 15)) / 16) || 0);
              var endFade10 = Math.min(1024, cleanZero(Math.trunc((((nSamples - i) * 1024)) / 384)));
              rng = prngPort.stepFwd(rng);
              var mixed = prngOps.mixU32(rng);
              var whiteQ10 = ((mixed & 2047) - 1024);
              var hpQ10 = clampIntV3((whiteQ10 - prevWhite), (-1024), 1024);
              prevWhite = whiteQ10;
              dspOps.stepSvfQ10(whiteQ10, midBodySvf, 165, 780);
              dspOps.stepSvfQ10(whiteQ10, bpExciteSvf, 275, 770);
              dspOps.stepSvfQ10(hpQ10, hiExciteSvf, 385, 760);
              var bpNoise = bpExciteSvf.bp;
              var bronzeNoiseL = floorDivPow2V3(((((midBodySvf.bp * 310) + (bpNoise * 470)) + (hiExciteSvf.bp * 440)) + (hpQ10 * 140)), 1024);
              var bronzeNoiseR = floorDivPow2V3(((((hiExciteSvf.bp * 460) - (bpNoise * 430)) + (midBodySvf.bp * 290)) - (hpQ10 * 140)), 1024);
              var bowJitter24 = ((((bpNoise) | 0) << (9)) + (((prevPlate) | 0) << (8)));
              ph24[0] = (((ph24[0] + inc24[0]) + bowJitter24) & 16777215);
              ph24[1] = (((ph24[1] + inc24[1]) - bowJitter24) & 16777215);
              ph24[2] = (((ph24[2] + inc24[2]) + floorShr1(bowJitter24)) & 16777215);
              ph24[3] = (((ph24[3] + inc24[3]) - floorShr1(bowJitter24)) & 16777215);
              var bowRaw = floorDivPow2V3(((((sin16384Cy(((((ph24[0]) >>> 0) >>> (10)) & 16383)) * 310) + (sin16384Cy(((((ph24[1]) >>> 0) >>> (10)) & 16383)) * 275)) + (sin16384Cy(((((ph24[2]) >>> 0) >>> (10)) & 16383)) * 235)) + (sin16384Cy(((((ph24[3]) >>> 0) >>> (10)) & 16383)) * 204)), 1024);
              var bowDryQ10 = floorDivPow2V3((bowRaw * envBowDry10), 1024);
              var bowModQ10 = floorDivPow2V3((bowRaw * envBowMod10), 1024);
              var midFm24 = (((bowRaw * turbDepth) * 52) + (((bpNoise) | 0) << (10)));
              ph24[4] = (((ph24[4] + inc24[4]) + midFm24) & 16777215);
              var s4 = sin16384Cy(((((ph24[4]) >>> 0) >>> (10)) & 16383));
              ph24[5] = (((ph24[5] + inc24[5]) - midFm24) & 16777215);
              var s5 = sin16384Cy((((((ph24[5]) >>> 0) >>> (10)) + (((s4) | 0) << (1))) & 16383));
              ph24[6] = (((ph24[6] + inc24[6]) + floorShr1(midFm24)) & 16777215);
              var s6 = sin16384Cy((((((ph24[6]) >>> 0) >>> (10)) - (((s5) | 0) << (1))) & 16383));
              ph24[7] = (((ph24[7] + inc24[7]) - floorShr1(midFm24)) & 16777215);
              var s7 = sin16384Cy((((((ph24[7]) >>> 0) >>> (10)) + (((s6) | 0) << (1))) & 16383));
              var midRaw = floorDivPow2V3(((((s4 * 300) + (s5 * 270)) + (s6 * 240)) + (s7 * 214)), 1024);
              var midQ10 = floorDivPow2V3((floorDivPow2V3((midRaw * cupEnv10), 1024) * midGain10), 1024);
              var plateMod = (bowModQ10 + floorDivPow2V3((midRaw * cupEnv10), 1024));
              if (isChina) {
                var xc = clampIntV3(plateMod, (-1536), 1536);
                var x2 = floorDivPow2V3((xc * xc), 1024);
                var t2 = ((((x2) | 0) << (1)) - 512);
                var t3 = floorDivPow2V3((((((x2) | 0) << (2)) - 3072) * xc), 2048);
                plateMod = (floorDivPow2V3((plateMod * 620), 1024) + floorDivPow2V3(((t2 * 220) + (t3 * 340)), 1024));
              }
              var cymPosQ10 = cleanZero(Math.trunc(((i * pitchScale) + floorDivPow2V3((plateMod * turbDepth), 8))));
              var cymIdxL = ((((cymPosQ10) >>> 0) >>> (10)) & cymMask);
              var cymFrac = (cymPosQ10 & 1023);
              var chL24 = fsOps.readHermiteWaveInt24(cymModal.waveL, cymMask, cymIdxL, cymFrac);
              var chR24 = fsOps.readHermiteWaveInt24(cymModal.waveR, cymMask, ((cymIdxL + 137) & cymMask), cymFrac);
              var weylScatter = (prngOps.weyl2378((i + 17), 1) - 1189);
              var cymPos2Q10 = (cleanZero(Math.trunc((((i * pitchScale) * 239)) / 169)) + floorDivPow2V3((weylScatter * (6 + (cfg.turbulence * 3))), 8));
              var cymIdx2 = ((((cymPos2Q10) >>> 0) >>> (10)) & cymMask);
              var cymFrac2 = (cymPos2Q10 & 1023);
              var ch2L24 = fsOps.readHermiteWaveInt24(cymModal.waveR, cymMask, ((cymIdx2 + 53) & cymMask), cymFrac2);
              var ch2R24 = fsOps.readHermiteWaveInt24(cymModal.waveL, cymMask, ((cymIdx2 + 193) & cymMask), cymFrac2);
              var hiModalL = cleanZero(Math.trunc(((cleanZero(Math.trunc((((chL24 * 640) + (ch2L24 * 460))) / 2097152)) * hiModalEnv10)) / 1024));
              var hiModalR = cleanZero(Math.trunc(((cleanZero(Math.trunc((((chR24 * 640) + (ch2R24 * 460))) / 2097152)) * hiModalEnv10)) / 1024));
              var ringBurst = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hiModalL - hiModalR) * floorDivPow2V3(((hiModalEnv10 * 560) + 340), 1024))) / 1024)) * 560)) / 1024));
              var plateAbs = Math.abs(plateMod);
              var crestGate10 = ((320 + floorDivPow2V3((plateAbs * (520 + (cfg.turbulence * 150))), 1024)) + (floorDivPow2V3((plateAbs * plateAbs), 2048) * (1 + cfg.turbulence)));
              var washMod10 = (640 + floorDivPow2V3((plateAbs * 460), 1024));
              var airBurstL = floorDivPow2V3((((hiModalL * 760) + (ringBurst * 320)) + (floorDivPow2V3((bronzeNoiseL * washMod10), 1024) * 310)), 1024);
              var airBurstR = floorDivPow2V3((((hiModalR * 760) - (ringBurst * 320)) + (floorDivPow2V3((bronzeNoiseR * washMod10), 1024) * 300)), 1024);
              var edgeInL = floorDivPow2V3((floorDivPow2V3((airBurstL * bloom10), 1024) * crestGate10), 512);
              var edgeInR = floorDivPow2V3((floorDivPow2V3((airBurstR * bloom10), 1024) * crestGate10), 512);
              lfoPhA = ((lfoPhA + 3) & 16383);
              lfoPhB = ((lfoPhB + 5) & 16383);
              var tapModA = floorDivPow2V3((sin16384Cy(lfoPhA) * 6), 1024);
              var tapModB = floorDivPow2V3((sin16384Cy(lfoPhB) * 6), 1024);
              var d0 = fdn0[((fPtr - (tap0 + tapModA)) & 1023)];
              var d1 = fdn1[((fPtr - (tap1 - tapModB)) & 1023)];
              var d2 = fdn2[((fPtr - (tap2 + tapModB)) & 1023)];
              var d3 = fdn3[((fPtr - (tap3 - tapModA)) & 1023)];
              var disp0 = (floorDivPow2V3(((apPrev0 - d0) * 420), 1024) + dPrev0);
              dPrev0 = d0;
              apPrev0 = clampIntV3(disp0, (-16384), 16384);
              var disp1 = (floorDivPow2V3(((apPrev1 - d1) * 420), 1024) + dPrev1);
              dPrev1 = d1;
              apPrev1 = clampIntV3(disp1, (-16384), 16384);
              var disp2 = (floorDivPow2V3(((apPrev2 - d2) * 420), 1024) + dPrev2);
              dPrev2 = d2;
              apPrev2 = clampIntV3(disp2, (-16384), 16384);
              var disp3 = (floorDivPow2V3(((apPrev3 - d3) * 420), 1024) + dPrev3);
              dPrev3 = d3;
              apPrev3 = clampIntV3(disp3, (-16384), 16384);
              var slowQ10 = (((envSlow14 - (envSlow14 & 15)) / 16) || 0);
              var loopCutQ10 = ((260 + (cfg.shimmerCut * 40)) + floorDivPow2V3(((200 + (cfg.shimmerCut * 26)) * slowQ10), 1024));
              lp0 = (lp0 + floorDivPow2V3(((apPrev0 - lp0) * loopCutQ10), 1024));
              lp1 = (lp1 + floorDivPow2V3(((apPrev1 - lp1) * loopCutQ10), 1024));
              lp2 = (lp2 + floorDivPow2V3(((apPrev2 - lp2) * loopCutQ10), 1024));
              lp3 = (lp3 + floorDivPow2V3(((apPrev3 - lp3) * loopCutQ10), 1024));
              var s01 = (lp0 + lp1);
              var d01 = (lp0 - lp1);
              var s23 = (lp2 + lp3);
              var d23 = (lp2 - lp3);
              var h0 = floorShr1((s01 + s23));
              var h1 = floorShr1((d01 + d23));
              var h2 = floorShr1((s01 - s23));
              var h3 = floorShr1((d01 - d23));
              var exL = floorShr1(edgeInL);
              var exR = floorShr1(edgeInR);
              fdn0[fPtr] = clampIntV3((floorDivPow2V3((h0 * fb14), 16384) + exL), (-16384), 16384);
              fdn1[fPtr] = clampIntV3((floorDivPow2V3((h1 * fb14), 16384) - exR), (-16384), 16384);
              fdn2[fPtr] = clampIntV3((floorDivPow2V3((h2 * fb14), 16384) + exR), (-16384), 16384);
              fdn3[fPtr] = clampIntV3((floorDivPow2V3((h3 * fb14), 16384) - exL), (-16384), 16384);
              fPtr = ((fPtr + 1) & 1023);
              prevPlate = floorDivPow2V3((lp0 + lp1), 4);
              var fdnOutL = (floorShr1(((lp0 + lp2) - floorShr1(lp1))) + floorDivPow2V3((edgeInL * 640), 1024));
              var fdnOutR = (floorShr1(((lp1 + lp3) - floorShr1(lp0))) + floorDivPow2V3((edgeInR * 640), 1024));
              var dL1 = apL1[pL1];
              var vL1 = clampIntV3((fdnOutL + floorDivPow2V3((dL1 * 520), 1024)), (-16384), 16384);
              apL1[pL1] = vL1;
              var uL1 = (dL1 - floorDivPow2V3((vL1 * 520), 1024));
              pL1 = (pL1 + 1);
              if ((pL1 === 149)) {
                pL1 = 0;
              }
              var dL2 = apL2[pL2];
              var vL2 = clampIntV3((uL1 + floorDivPow2V3((dL2 * 520), 1024)), (-16384), 16384);
              apL2[pL2] = vL2;
              var diffL = (dL2 - floorDivPow2V3((vL2 * 520), 1024));
              pL2 = (pL2 + 1);
              if ((pL2 === 389)) {
                pL2 = 0;
              }
              var dR1 = apR1[pR1];
              var vR1 = clampIntV3((fdnOutR + floorDivPow2V3((dR1 * 520), 1024)), (-16384), 16384);
              apR1[pR1] = vR1;
              var uR1 = (dR1 - floorDivPow2V3((vR1 * 520), 1024));
              pR1 = (pR1 + 1);
              if ((pR1 === 257)) {
                pR1 = 0;
              }
              var dR2 = apR2[pR2];
              var vR2 = clampIntV3((uR1 + floorDivPow2V3((dR2 * 520), 1024)), (-16384), 16384);
              apR2[pR2] = vR2;
              var diffR = (dR2 - floorDivPow2V3((vR2 * 520), 1024));
              pR2 = (pR2 + 1);
              if ((pR2 === 521)) {
                pR2 = 0;
              }
              dspOps.stepSvfQ10(diffL, svfL, airSvfFreq, airSvfQ);
              dspOps.stepSvfQ10(diffR, svfR, airSvfFreq, airSvfQ);
              var curHiShelf10 = floorDivPow2V3((hiShelfMix10 * slowQ10), 1024);
              var formL = (diffL + floorDivPow2V3(((svfL.bp * 130) + (svfL.hp * curHiShelf10)), 1024));
              var formR = (diffR + floorDivPow2V3(((svfR.bp * 130) + (svfR.hp * curHiShelf10)), 1024));
              lowMudL = (lowMudL + floorDivPow2V3(((formL - lowMudL) * 46), 1024));
              lowMudR = (lowMudR + floorDivPow2V3(((formR - lowMudR) * 46), 1024));
              formL = (formL - lowMudL);
              formR = (formR - lowMudR);
              var dynOutCut = clampIntV3((outCutQ10 - floorDivPow2V3(((1024 - slowQ10) * 360), 1024)), 295, 820);
              outLp1L = (outLp1L + floorDivPow2V3(((formL - outLp1L) * dynOutCut), 1024));
              outLp2L = (outLp2L + floorDivPow2V3(((outLp1L - outLp2L) * dynOutCut), 1024));
              outLp1R = (outLp1R + floorDivPow2V3(((formR - outLp1R) * dynOutCut), 1024));
              outLp2R = (outLp2R + floorDivPow2V3(((outLp1R - outLp2R) * dynOutCut), 1024));
              var edgeDiffL = outLp2L;
              var edgeDiffR = outLp2R;
              var stickQ10 = floorDivPow2V3(((bpNoise * 580) + (hpQ10 * 280)), 1024);
              stickQ10 = floorDivPow2V3((stickQ10 * stickEnv10), 2048);
              var sumLQ10 = cleanZero(Math.trunc((((((edgeDiffL * edgeBusW) + (stickQ10 * 780)) + (midQ10 * midBusW)) + (bowDryQ10 * 110))) / 10000));
              var sumRQ10 = cleanZero(Math.trunc((((((edgeDiffR * edgeBusW) + (stickQ10 * 780)) + (midQ10 * midBusW)) - (bowDryQ10 * 110))) / 10000));
              var dcL = dspOps.stepDcBlockQ18(sumLQ10, dcAccL);
              var dcR = dspOps.stepDcBlockQ18(sumRQ10, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var acL = floorDivPow2V3((floorDivPow2V3((dcL[0] * atk10), 1024) * endFade10), 1024);
              var acR = floorDivPow2V3((floorDivPow2V3((dcR[0] * atk10), 1024) * endFade10), 1024);
              var absL = Math.abs(acL);
              if ((absL > 2450)) {
                var exLimL = (absL - 2450);
                var cL = (2450 + truncDivV3((exLimL * 950), (950 + exLimL)));
                acL = ((acL < 0) ? (-cL) : cL);
              }
              var absR = Math.abs(acR);
              if ((absR > 2450)) {
                var exLimR = (absR - 2450);
                var cR = (2450 + truncDivV3((exLimR * 950), (950 + exLimR)));
                acR = ((acR < 0) ? (-cR) : cR);
              }
              var outL = clampIntV3(cleanZero(Math.trunc(((acL * targetCeil)) / 3150)), (-targetCeil), targetCeil);
              var outR = clampIntV3(cleanZero(Math.trunc(((acR * targetCeil)) / 3150)), (-targetCeil), targetCeil);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
              envStick14 = floorDivPow2V3((envStick14 * stickMul14), 16384);
              if ((envFlexRise20 > 0)) {
                envFlexRise20 = (envFlexRise20 - Math.max(1, truncDivV3(envFlexRise20, flexRiseTau)));
              }
              if ((envRise20 > 0)) {
                envRise20 = (envRise20 - Math.max(1, truncDivV3(envRise20, riseTau)));
              }
              if ((envBowDry20 > 0)) {
                envBowDry20 = (envBowDry20 - Math.max(1, truncDivV3(envBowDry20, bowDryTau)));
              }
              if ((envBowMod20 > 0)) {
                envBowMod20 = (envBowMod20 - Math.max(1, truncDivV3(envBowMod20, bowModTau)));
              }
              if ((envCup20 > 0)) {
                envCup20 = (envCup20 - Math.max(1, truncDivV3(envCup20, cupTau)));
              }
              if ((envHiModal20 > 0)) {
                envHiModal20 = (envHiModal20 - Math.max(1, truncDivV3(envHiModal20, hiModalTau)));
              }
              if ((envSlow20 > 0)) {
                envSlow20 = (envSlow20 - Math.max(1, truncDivV3(envSlow20, slowTau)));
              }
            }
            var minFloorPeak = Math.min(targetCeil, 2400000);
            if (((peak > 0) && (peak < minFloorPeak))) {
              var boostNum = Math.min(targetCeil, 4800000);
              var newPeak = 0;
              for (var n = 0; n < nSamples; n++) {
                pcmL[n] = clampIntV3(truncDivV3((pcmL[n] * boostNum), peak), (-targetCeil), targetCeil);
                pcmR[n] = clampIntV3(truncDivV3((pcmR[n] * boostNum), peak), (-targetCeil), targetCeil);
                var mn = Math.max(Math.abs(pcmL[n]), Math.abs(pcmR[n]));
                if ((mn > newPeak)) {
                  newPeak = mn;
                }
              }
              peak = newPeak;
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function renderCymbalRollInt24(codeOrSpec, gainBpsIn, optDurMs) {
            /* @dqf:L723 [= MESH] */
            var cfg = (((typeof (codeOrSpec)) === "number") ? decodeCymbal12(codeOrSpec) : ((codeOrSpec && ((typeof (codeOrSpec)) === "object")) ? decodeCymbal12(encodeCymbal12(codeOrSpec)) : decodeCymbal12(encodeCymbal12(CYMBAL_PRESETS_6[0]))));
            var alloy = (ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1]);
            var gainBps = clampIntV3(((gainBpsIn === undefined) ? 8200 : cleanZero(Math.trunc(gainBpsIn))), 500, 10000);
            var targetCeil = Math.min(8180000, Math.max(1200000, cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 10000))));
            var durMs = clampIntV3(((optDurMs === undefined) ? 1280 : cleanZero(Math.trunc(optDurMs))), 480, 2400);
            var nSamples = Math.max(4096, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var crestIdx = cleanZero(Math.trunc(((nSamples * 630)) / 1000));
            var strokePeriod = 3264;
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var prngOps = prngPort.ops;
            var dspOps = dspPort.ops;
            var inc24 = new Int32Array(8);
            var ph24 = new Int32Array(8);
            for (var m = 0; m < 8; m++) {
              var hz = clampIntV3(cleanZero(Math.trunc(((ROLL_HZ_8[m] * alloy.pitchScale)) / 1024)), 220, 16800);
              inc24[m] = Math.max(16, truncDivV3((hz * 16777216), SAMPLE_RATE));
              ph24[m] = ((prngOps.weyl2378(5119, (m + 1)) * 6151) & 16777215);
            }
            var ap1L = new Int32Array(179);
            var ap2L = new Int32Array(419);
            var ap1R = new Int32Array(263);
            var ap2R = new Int32Array(547);
            var p1L = 0;
            var p2L = 0;
            var p1R = 0;
            var p2R = 0;
            var rng = (((1891125337 ^ Math.imul(cfg.code, 40503))) >>> 0);
            var prevN = 0;
            var lpL = 0;
            var lpR = 0;
            var dcL = 0;
            var dcR = 0;
            var swellEnv20 = 0;
            var strokeEnv14 = 0;
            var strokeHand = 0;
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              if (((i <= crestIdx) && ((i % strokePeriod) === 0))) {
                strokeHand = (strokeHand ^ 1);
                var prog10 = truncDivV3((i * 1024), Math.max(1, crestIdx));
                var quad10 = (140 + cleanZero(Math.trunc((((prog10 * prog10) * 884)) / 1048576)));
                strokeEnv14 = Math.min(16384, (((quad10) | 0) << (4)));
                swellEnv20 = Math.min(1048576, (swellEnv20 + (quad10 * 245)));
              }
              if ((i > crestIdx)) {
                swellEnv20 = Math.max(0, (swellEnv20 - Math.max(1, cleanZero(Math.trunc((swellEnv20) / 12200)))));
              } else {
                swellEnv20 = Math.min(1048576, (swellEnv20 + cleanZero(Math.trunc(((strokeEnv14 * 9)) / 64))));
                strokeEnv14 = floorDivPow2V3((strokeEnv14 * 16362), 16384);
              }
              rng = prngOps.mixU32((((rng + 2654435769)) >>> 0));
              var wQ10 = ((rng & 2047) - 1024);
              var hpQ10 = clampIntV3((wQ10 - prevN), (-1024), 1024);
              prevN = wQ10;
              var bowSum = 0;
              for (var b = 0; b < 4; b++) {
                ph24[b] = ((ph24[b] + inc24[b]) & 16777215);
                bowSum = (bowSum + sin16384Cy(((((ph24[b]) >>> 0) >>> (10)) & 16383)));
              }
              var bowQ10 = (((bowSum - (bowSum & 3)) / 4) || 0);
              var fmShift = (((((bowQ10 * 7) + (hpQ10 * 5))) | 0) << (7));
              var hiL = 0;
              var hiR = 0;
              for (var h = 4; h < 8; h++) {
                ph24[h] = (((ph24[h] + inc24[h]) + (((h & 1) === 0) ? fmShift : (-fmShift))) & 16777215);
                var shV = sin16384Cy(((((ph24[h]) >>> 0) >>> (10)) & 16383));
                if (((h & 1) === 0)) {
                  hiL = (hiL + shV);
                  hiR = (hiR - floorShr1(shV));
                } else {
                  hiR = (hiR + shV);
                  hiL = (hiL + floorShr1(shV));
                }
              }
              var swell10 = (((swellEnv20 - (swellEnv20 & 1023)) / 1024) || 0);
              var mallet10 = (((strokeEnv14 - (strokeEnv14 & 15)) / 16) || 0);
              var airMod10 = (420 + floorDivPow2V3((Math.abs(bowQ10) * 520), 1024));
              var washAir = floorDivPow2V3((floorDivPow2V3((hpQ10 * airMod10), 1024) * swell10), 1024);
              var plateL = (floorDivPow2V3(((floorShr1(hiL) + bowQ10) * swell10), 1024) + washAir);
              var plateR = (floorDivPow2V3(((floorShr1(hiR) + bowQ10) * swell10), 1024) - washAir);
              var panMalL = ((strokeHand === 0) ? 1140 : 720);
              var panMalR = ((strokeHand === 1) ? 1140 : 720);
              var malBody = floorDivPow2V3((bowQ10 * mallet10), 1024);
              var inL = floorDivPow2V3(((floorDivPow2V3((plateL * 780), 1024) + floorDivPow2V3((malBody * 340), 1024)) * panMalL), 1024);
              var inR = floorDivPow2V3(((floorDivPow2V3((plateR * 780), 1024) + floorDivPow2V3((malBody * 340), 1024)) * panMalR), 1024);
              var d1L = ap1L[p1L];
              var v1L = clampIntV3((inL + floorDivPow2V3((d1L * 580), 1024)), (-16384), 16384);
              ap1L[p1L] = v1L;
              p1L = (p1L + 1);
              if ((p1L >= 179)) {
                p1L = 0;
              }
              var y1L = (d1L - floorDivPow2V3((v1L * 580), 1024));
              var d2L = ap2L[p2L];
              var v2L = clampIntV3((y1L + floorDivPow2V3((d2L * 540), 1024)), (-16384), 16384);
              ap2L[p2L] = v2L;
              p2L = (p2L + 1);
              if ((p2L >= 419)) {
                p2L = 0;
              }
              var y2L = (d2L - floorDivPow2V3((v2L * 540), 1024));
              var d1R = ap1R[p1R];
              var v1R = clampIntV3((inR + floorDivPow2V3((d1R * 580), 1024)), (-16384), 16384);
              ap1R[p1R] = v1R;
              p1R = (p1R + 1);
              if ((p1R >= 263)) {
                p1R = 0;
              }
              var y1R = (d1R - floorDivPow2V3((v1R * 580), 1024));
              var d2R = ap2R[p2R];
              var v2R = clampIntV3((y1R + floorDivPow2V3((d2R * 540), 1024)), (-16384), 16384);
              ap2R[p2R] = v2R;
              p2R = (p2R + 1);
              if ((p2R >= 547)) {
                p2R = 0;
              }
              var y2R = (d2R - floorDivPow2V3((v2R * 540), 1024));
              lpL = (lpL + floorDivPow2V3(((y2L - lpL) * 520), 1024));
              lpR = (lpR + floorDivPow2V3(((y2R - lpR) * 520), 1024));
              var dcOutL = dspOps.stepDcBlockQ18(lpL, dcL);
              var dcOutR = dspOps.stepDcBlockQ18(lpR, dcR);
              dcL = dcOutL[1];
              dcR = dcOutR[1];
              var atk10 = ((i < 48) ? cleanZero(Math.trunc(((i * 1024)) / 48)) : 1024);
              var end10 = ((i > (nSamples - 384)) ? cleanZero(Math.trunc((((nSamples - i) * 1024)) / 384)) : 1024);
              var win10 = floorDivPow2V3((atk10 * end10), 1024);
              var sL10 = floorDivPow2V3((dcOutL[0] * win10), 1024);
              var sR10 = floorDivPow2V3((dcOutR[0] * win10), 1024);
              var softL = truncDivV3((sL10 * 1460), (1024 + floorShr1(Math.abs(sL10))));
              var softR = truncDivV3((sR10 * 1460), (1024 + floorShr1(Math.abs(sR10))));
              var outL = clampIntV3(cleanZero(Math.trunc(((softL * targetCeil)) / 1460)), (-targetCeil), targetCeil);
              var outR = clampIntV3(cleanZero(Math.trunc(((softR * targetCeil)) / 1460)), (-targetCeil), targetCeil);
              pcmL[i] = outL;
              pcmR[i] = outR;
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
