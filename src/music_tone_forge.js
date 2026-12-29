/* @dqf-generated-from src/dqf/music_tone_forge.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_tone_forge.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_tone_forge.cart.dqf
 * Bricks (1): dqf.tone_forge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_tone_forge(DQF) {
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
        id: "dqf.tone_forge",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.guitar_waveguide", "dqf.distortion_cartridge", "dqf.fx_rack"],
        optional: ["dqf.vocal_coach", "dqf.wasm_dsp_int24"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Zero-float 12-bit (86016..90111) Tone Forge & Live Electric Guitar Jack / RIFF-WAV Profiler (TF1): analyzes live host.mic_int16 or wav guitar plucks under ESSENCE-01 zero-echo into { GW1, DX1, FX1 } + algebraic 128-tap Q14 Tone-Match FIR.",
          in: "12-bit TF1 spec { subThump, bodyWood, midBite, fizzCut, matchBlend }, TF1 hex, or Int16Array / RIFF wav guitar capture",
          out: "TF1 Chiral16 self-healing patch hex, deterministic 128-tap Q14 Tone-Match FIR, and solved { gwCode12, distCode13, fxCode12, tfCode12 } guitar rig",
          rosettaRef: ["KERNEL", "L01", "L02", "S23"],
          patch: {"prefix": "TF1", "base": 86016, "span": 4096, "fields": [["subThump", 2], ["bodyWood", 3], ["midBite", 3], ["fizzCut", 2], ["matchBlend", 2]]},
          guards: ["Bijective 4,096-state TF1 (86016..90111) codec returning integer code on encode and .code on decode(codeOrHex) (CLASS-17 / Gate 3S) with 32/32 1-bit Chiral16 self-healing.", "Algebraic 128-tap Q14 Tone-Match FIR is synthesized purely from 5 integer fields at runtime with zero stored specimen PCM samples (ESSENCE-01 Fence == 0) and |nyquistAltSum| <= 256.", "4-Band spectral profiler conserves exact [KERNEL] 10,000 bps unity (subBps + bodyBps + biteBps + airBps === 10000)."]
        },
        uiSpec: {"socketKind": "pcm_insert_int24", "title": "TF1 Algebraic Tone Forge & Live Profiler", "patchPrefix": "TF1", "controls": [{"key": "subThump", "label": "Sub Thump (90..145 Hz)", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "bodyWood", "label": "Body Wood (220..480 Hz)", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 3}, {"key": "midBite", "label": "Mid Bite (850..2400 Hz)", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 2}, {"key": "fizzCut", "label": "Fizz Roll-Off (4800..8500 Hz)", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "matchBlend", "label": "Tone-Match Blend", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}]},
        datum: function () { return {"subThump": 1, "bodyWood": 3, "midBite": 2, "fizzCut": 1, "matchBlend": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var gwPort = ports["dqf.guitar_waveguide"];
          var distPort = ports["dqf.distortion_cartridge"];
          var fxPort = ports["dqf.fx_rack"];
          var _optRef_vcPort = null;
          function _getOpt_vcPort() {
            if (_optRef_vcPort !== null) return _optRef_vcPort;
            _optRef_vcPort = ports.optional("dqf.vocal_coach");
            return _optRef_vcPort;
          }
          var vcPort = {
            get: _getOpt_vcPort,
            get ops() { var p = _getOpt_vcPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_vcPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_vcPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_vcPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_vcPort(); return p ? p.stepRev : null; }
          };
          var _optRef_wdspPort = null;
          function _getOpt_wdspPort() {
            if (_optRef_wdspPort !== null) return _optRef_wdspPort;
            _optRef_wdspPort = ports.optional("dqf.wasm_dsp_int24");
            return _optRef_wdspPort;
          }
          var wdspPort = {
            get: _getOpt_wdspPort,
            get ops() { var p = _getOpt_wdspPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wdspPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wdspPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wdspPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wdspPort(); return p ? p.stepRev : null; }
          };
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var TF1_BASE = 86016;
          var TF1_SPAN = 4096;
          var TF1_WIRE_TAG = 53248;
          var TF1_CRC_XOR = 27813;
          var NOTE_NAMES_12 = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"];
          var MIDI_HZ_TENTHS_61 = new Int32Array([654, 693, 734, 778, 824, 873, 925, 980, 1038, 1100, 1165, 1235, 1308, 1386, 1468, 1556, 1648, 1746, 1850, 1960, 2077, 2200, 2331, 2469, 2616, 2772, 2937, 3111, 3296, 3492, 3700, 3920, 4153, 4400, 4662, 4939, 5233, 5544, 5873, 6223, 6593, 6985, 7400, 7840, 8306, 8800, 9323, 9878, 10465, 11087, 11747, 12445, 13185, 13969, 14800, 15680, 16612, 17600, 18647, 19755, 20930]);
          var DIRECT_PULSE_8 = [2800, 4150, 3100, 1450, 380, -320, -480, -290];
          var TF_PRESETS_6 = [{"id": "studio_bypass_neutral", "title": "Neutral Bypass (0% Tone-Match FIR - Pure GW1 + DX1 Native)", "spec": {"subThump": 1, "bodyWood": 3, "midBite": 2, "fizzCut": 1, "matchBlend": 0}}, {"id": "american_alnico_spank", "title": "Boutique Alnico Combo Spank (Open-Back Wood + Pick Chime)", "spec": {"subThump": 1, "bodyWood": 2, "midBite": 4, "fizzCut": 1, "matchBlend": 3}}, {"id": "british_mahogany_stack", "title": "Mahogany 4x12 Stack Authority (Chest Thump + PAF Bark)", "spec": {"subThump": 3, "bodyWood": 5, "midBite": 5, "fizzCut": 2, "matchBlend": 3}}, {"id": "seattle_drop_d_authority", "title": "Seattle Drop-D Tight Wall (Focused Low-Mid + Presence Cut)", "spec": {"subThump": 3, "bodyWood": 4, "midBite": 6, "fizzCut": 2, "matchBlend": 3}}, {"id": "hollowbody_velvet_wood", "title": "Chambered Hollowbody Velvet (Sitka/Maple Resonance + Ribbon Top)", "spec": {"subThump": 2, "bodyWood": 7, "midBite": 1, "fizzCut": 3, "matchBlend": 2}}, {"id": "ribbon_solo_spotlight", "title": "R-121 Solo Spotlight (1450 Hz Singing Mid Focus + Smooth Fizz Cut)", "spec": {"subThump": 1, "bodyWood": 5, "midBite": 7, "fizzCut": 2, "matchBlend": 3}}];
          var TF1_ALLOWED_KEYS = {"code": 1, "subThump": 1, "bodyWood": 1, "midBite": 1, "fizzCut": 1, "matchBlend": 1};
          var FIR_CACHE_4096 = [0];
          function normalizeSpec(specIn) {
            /* @dqf:L138 [= MESH] */
            var s = ((specIn && ((typeof (specIn)) === "object")) ? specIn : {});
            return { "subThump": clampIntV3(((s.subThump !== undefined) ? cleanZero(Math.trunc((s.subThump || 0))) : 1), 0, 3), "bodyWood": clampIntV3(((s.bodyWood !== undefined) ? cleanZero(Math.trunc((s.bodyWood || 0))) : 3), 0, 7), "midBite": clampIntV3(((s.midBite !== undefined) ? cleanZero(Math.trunc((s.midBite || 0))) : 2), 0, 7), "fizzCut": clampIntV3(((s.fizzCut !== undefined) ? cleanZero(Math.trunc((s.fizzCut || 0))) : 1), 0, 3), "matchBlend": clampIntV3(((s.matchBlend !== undefined) ? cleanZero(Math.trunc((s.matchBlend || 0))) : 0), 0, 3) };
          }
          function checkTfFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L151 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("TF1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.tone_forge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeTf12(specOrCode) {
            /* @dqf:L164 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              var c = assertSafeNonNegZeroInt(specOrCode, "TF1.encode");
              if (((c < TF1_BASE) || (c >= (TF1_BASE + TF1_SPAN)))) {
                throw new RangeError(("dqf.tone_forge.encode: expected 86016..90111, got " + c));
              }
              return cleanZero(c);
            }
            if (((specOrCode === undefined) || (specOrCode === null))) {
              return cleanZero((TF1_BASE + (((1 | (((3) | 0) << (2))) | (((2) | 0) << (5))) | (((1) | 0) << (8)))));
            }
            if ((((typeof (specOrCode)) !== "object") || Array.isArray(specOrCode))) {
              throw new TypeError("dqf.tone_forge.encode: expected TF1 spec object or integer code");
            }
            var ks = Object.keys(specOrCode);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(TF1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.tone_forge.encode: unknown TF1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specOrCode, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specOrCode.code, "TF1.encode.code");
              if (((cOnly < TF1_BASE) || (cOnly >= (TF1_BASE + TF1_SPAN)))) {
                throw new RangeError(("dqf.tone_forge.encode: expected 86016..90111, got " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var fSub = checkTfFieldInt(specOrCode, "subThump", 1, 3);
            var fWood = checkTfFieldInt(specOrCode, "bodyWood", 3, 7);
            var fBite = checkTfFieldInt(specOrCode, "midBite", 2, 7);
            var fFizz = checkTfFieldInt(specOrCode, "fizzCut", 1, 3);
            var fBlend = checkTfFieldInt(specOrCode, "matchBlend", 0, 3);
            var idx12 = ((((fSub | (((fWood) | 0) << (2))) | (((fBite) | 0) << (5))) | (((fFizz) | 0) << (8))) | (((fBlend) | 0) << (10)));
            return cleanZero((TF1_BASE + idx12));
          }
          function decodeTfInt12(codeIn) {
            /* @dqf:L202 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "TF1.decode");
            if (((w < TF1_BASE) || (w >= (TF1_BASE + TF1_SPAN)))) {
              throw new RangeError(("dqf.tone_forge: expected 86016..90111, got " + w));
            }
            var idx = ((w - TF1_BASE) & 4095);
            return { "code": w, "subThump": (idx & 3), "bodyWood": ((((idx) >>> 0) >>> (2)) & 7), "midBite": ((((idx) >>> 0) >>> (5)) & 7), "fizzCut": ((((idx) >>> 0) >>> (8)) & 3), "matchBlend": ((((idx) >>> 0) >>> (10)) & 3) };
          }
          function stripHexOnlyTf(s) {
            /* @dqf:L220 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L233 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeTf12(specOrCode) : encodeTf12((specOrCode || {})));
            var idx12 = ((code - TF1_BASE) & 4095);
            var word16 = (TF1_WIRE_TAG | idx12);
            return corePort.ops.packXx1Hex("TF1", word16, TF1_CRC_XOR);
          }
          function unpackPatchHexTfInternal(rawStr) {
            /* @dqf:L242 [= MESH] */
            var clean = String((rawStr || "")).trim().toUpperCase();
            if ((clean.slice(0, 2) === "0X")) {
              clean = clean.slice(2);
            }
            if ((clean.indexOf("TF1") === 0)) {
              clean = clean.slice(3);
            }
            clean = stripHexOnlyTf(clean);
            var defCode = encodeTf12({});
            if ((clean.length !== 8)) {
              var spBad = decodeTfInt12(defCode);
              return { "ok": false, "valid": 0, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": defCode, "spec": spBad, "decoded": spBad, "hex": packPatchHex(defCode) };
            }
            var b0 = (parseInt(clean.slice(0, 2), 16) & 255);
            var b1 = (parseInt(clean.slice(2, 4), 16) & 255);
            var b2 = (parseInt(clean.slice(4, 6), 16) & 255);
            var b3 = (parseInt(clean.slice(6, 8), 16) & 255);
            var word16 = ((((b0) | 0) << (8)) | b1);
            var gotTag = ((((b2) | 0) << (8)) | b3);
            var coreOps = corePort.ops;
            if ((((word16 & 61440) === TF1_WIRE_TAG) && (coreOps.crc16CcittXor(word16, TF1_CRC_XOR) === gotTag))) {
              var cOk = (TF1_BASE + (word16 & 4095));
              var spOk = decodeTfInt12(cOk);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": cOk, "spec": spOk, "decoded": spOk, "hex": packPatchHex(cOk) };
            }
            var rawBytes = [b0, b1, b2, b3];
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              rawBytes[byteIdx] = (rawBytes[byteIdx] ^ mask);
              var candW = ((((rawBytes[0]) | 0) << (8)) | rawBytes[1]);
              var candT = ((((rawBytes[2]) | 0) << (8)) | rawBytes[3]);
              rawBytes[byteIdx] = (rawBytes[byteIdx] ^ mask);
              if ((((candW & 61440) === TF1_WIRE_TAG) && (coreOps.crc16CcittXor(candW, TF1_CRC_XOR) === candT))) {
                var cH = (TF1_BASE + (candW & 4095));
                var spH = decodeTfInt12(cH);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cH, "spec": spH, "decoded": spH, "hex": packPatchHex(cH) };
              }
            }
            var spDef = decodeTfInt12(defCode);
            return { "ok": false, "valid": 0, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": defCode, "spec": spDef, "decoded": spDef, "hex": packPatchHex(defCode) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L328 [= MESH] */
            if (((typeof (rawStr)) !== "string")) {
              throw new TypeError("TF1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var res = unpackPatchHexTfInternal(rawStr);
            if ((!res.ok)) {
              throw new RangeError("TF1.unpackAndHealPatchHex: invalid or unrecoverable TF1 wire");
            }
            return res;
          }
          function decodeTf12(codeOrHex) {
            /* @dqf:L341 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              var unp = unpackAndHealPatchHex(codeOrHex);
              return unp.spec;
            }
            return decodeTfInt12(codeOrHex);
          }
          function getPresetById(presetId) {
            /* @dqf:L351 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < TF_PRESETS_6.length; i++) {
              if ((TF_PRESETS_6[i].id === want)) {
                return TF_PRESETS_6[i];
              }
            }
            return TF_PRESETS_6[0];
          }
          function fallbackDetectPitchInt16(slice16, sr) {
            /* @dqf:L363 [= MESH] */
            var n = slice16.length;
            var minLag = Math.max(24, cleanZero(Math.trunc((sr) / 1100)));
            var maxLag = Math.min(cleanZero(Math.trunc((n) / 2)), cleanZero(Math.trunc((sr) / 65)));
            var bestLag = cleanZero(Math.trunc(((sr * 10)) / 1468));
            var winWasm = Math.min(2048, ((n - maxLag) - 1));
            var wDsp = wdspPort.ops;
            if (((wDsp && ((typeof (wDsp.amdfPitchPeriodI64)) === "function")) && (winWasm >= 32))) {
              var am = wDsp.amdfPitchPeriodI64(slice16, winWasm, minLag, maxLag, 4);
              return { "voiced": true, "freqTenths": Math.max(650, truncDivV3(((sr * 10) + floorShr1(am.bestLag)), am.bestLag)) };
            }
            var bestDiff = 2147483647;
            var win = Math.min(1024, ((n - maxLag) - 1));
            if ((win < 128)) {
              return { "voiced": false, "freqTenths": 1468 };
            }
            for (var lag = minLag; lag <= maxLag; lag += 2) {
              var diff = 0;
              for (var i = 0; i < win; i += 4) {
                diff = (diff + Math.abs((slice16[i] - slice16[(i + lag)])));
              }
              if ((diff < bestDiff)) {
                bestDiff = diff;
                bestLag = lag;
              }
            }
            return { "voiced": true, "freqTenths": Math.max(650, truncDivV3(((sr * 10) + floorShr1(bestLag)), bestLag)) };
          }
          function buildToneMatchFir128Q14(tfCodeOrSpec) {
            /* @dqf:L394 [= MESH] */
            var cfg = (((((typeof (tfCodeOrSpec)) === "number") && (tfCodeOrSpec >= TF1_BASE)) && (tfCodeOrSpec < (TF1_BASE + TF1_SPAN))) ? decodeTfInt12(tfCodeOrSpec) : decodeTfInt12(encodeTf12(tfCodeOrSpec)));
            var cacheIdx = (cfg.code - TF1_BASE);
            if (FIR_CACHE_4096[cacheIdx]) {
              return FIR_CACHE_4096[cacheIdx];
            }
            var coreOps = corePort.ops;
            var raw = new Int32Array(128);
            var subHz = (105 + (cfg.subThump * 14));
            var woodHz = (225 + (cfg.bodyWood * 31));
            var biteHz = (880 + (cfg.midBite * 210));
            var subGain = ((cfg.subThump - 1) * 185);
            var woodGain = ((cfg.bodyWood - 3) * 145);
            var biteGain = ((cfg.midBite - 2) * 165);
            var envSub20 = 1048576;
            var envWood20 = 1048576;
            var envBite20 = 1048576;
            for (var n = 0; n < 128; n++) {
              var dir = ((n < 8) ? DIRECT_PULSE_8[n] : 0);
              var phSub = (truncDivV3(((n * subHz) * 16384), SAMPLE_RATE) & 16383);
              var phWood = (truncDivV3(((n * woodHz) * 16384), SAMPLE_RATE) & 16383);
              var phBite = (truncDivV3(((n * biteHz) * 16384), SAMPLE_RATE) & 16383);
              var sSub = floorDivPow2V3((coreOps.sin16384Q10(((phSub + 2048) & 16383)) * (((envSub20 - (envSub20 & 1023)) / 1024) || 0)), 1024);
              var sWood = floorDivPow2V3((coreOps.sin16384Q10(((phWood + 1024) & 16383)) * (((envWood20 - (envWood20 & 1023)) / 1024) || 0)), 1024);
              var sBite = floorDivPow2V3((coreOps.sin16384Q10(phBite) * (((envBite20 - (envBite20 & 1023)) / 1024) || 0)), 1024);
              raw[n] = (dir + cleanZero(Math.trunc(((((sSub * subGain) + (sWood * woodGain)) + (sBite * biteGain))) / 1024)));
              envSub20 = Math.max(0, (envSub20 - Math.max(1, cleanZero(Math.trunc((envSub20) / 42)))));
              envWood20 = Math.max(0, (envWood20 - Math.max(1, cleanZero(Math.trunc((envWood20) / 28)))));
              envBite20 = Math.max(0, (envBite20 - Math.max(1, cleanZero(Math.trunc((envBite20) / 16)))));
            }
            var passes = (1 + cfg.fizzCut);
            for (var p = 0; p < passes; p++) {
              var prev = 0;
              for (var k = 0; k < 128; k++) {
                var cur = raw[k];
                var nxt = (((k + 1) < 128) ? raw[(k + 1)] : 0);
                raw[k] = cleanZero(Math.trunc((((prev + (cur * 2)) + nxt)) / 4));
                prev = cur;
              }
            }
            var l1Abs = 0;
            for (var t = 0; t < 128; t++) {
              if ((t >= 112)) {
                raw[t] = cleanZero(Math.trunc(((raw[t] * (127 - t))) / 16));
              }
              l1Abs = (l1Abs + Math.abs(raw[t]));
            }
            var targetL1 = 15200;
            var taps = new Int16Array(128);
            var scaleDen = Math.max(1, l1Abs);
            for (var m = 0; m < 128; m++) {
              taps[m] = clampIntV3(truncDivV3((raw[m] * targetL1), scaleDen), (-16384), 16384);
            }
            var nyqSum = 0;
            for (var nq = 0; nq < 128; nq++) {
              nyqSum = (nyqSum + (((nq & 1) === 0) ? taps[nq] : (-taps[nq])));
            }
            if ((Math.abs(nyqSum) > 128)) {
              var adj = cleanZero(Math.trunc((nyqSum) / 32));
              for (var fx = 0; fx < 32; fx++) {
                taps[(fx * 2)] = clampIntV3((taps[(fx * 2)] - adj), (-16384), 16384);
              }
            }
            FIR_CACHE_4096[cacheIdx] = taps;
            return taps;
          }
          function applyToneMatchStereoInt24(pcmL, pcmR, tfCodeOrSpec) {
            /* @dqf:L472 [= MESH] */
            if ((((!pcmL) || (!pcmR)) || (pcmL.length === 0))) {
              return { "applied": false, "peak": 0 };
            }
            var cfg = (((((typeof (tfCodeOrSpec)) === "number") && (tfCodeOrSpec >= TF1_BASE)) && (tfCodeOrSpec < (TF1_BASE + TF1_SPAN))) ? decodeTfInt12(tfCodeOrSpec) : decodeTfInt12(encodeTf12(tfCodeOrSpec)));
            if ((cfg.matchBlend === 0)) {
              var pk0 = 0;
              for (var z = 0; z < pcmL.length; z++) {
                var mz = Math.max(Math.abs(pcmL[z]), Math.abs(pcmR[z]));
                if ((mz > pk0)) {
                  pk0 = mz;
                }
              }
              return { "applied": false, "peak": cleanZero(pk0) };
            }
            var wetQ10 = ((cfg.matchBlend === 1) ? 512 : ((cfg.matchBlend === 2) ? 768 : 1024));
            var dryQ10 = (1024 - wetQ10);
            var taps = buildToneMatchFir128Q14(cfg.code);
            var n = Math.min(pcmL.length, pcmR.length);
            var wDsp = wdspPort.ops;
            if (((wDsp && ((typeof (wDsp.convolveFir128I64)) === "function")) && (n >= 256))) {
              var wetBufL = new Int32Array(n);
              var wetBufR = new Int32Array(n);
              wDsp.convolveFir128I64(pcmL, taps, wetBufL, 10752);
              wDsp.convolveFir128I64(pcmR, taps, wetBufR, 10752);
              var peakW = 0;
              for (var wi = 0; wi < n; wi++) {
                var oL = clampIntV3(cleanZero(Math.trunc((((pcmL[wi] * dryQ10) + (wetBufL[wi] * wetQ10))) / 1024)), (-INT24_MAX), INT24_MAX);
                var oR = clampIntV3(cleanZero(Math.trunc((((pcmR[wi] * dryQ10) + (wetBufR[wi] * wetQ10))) / 1024)), (-INT24_MAX), INT24_MAX);
                pcmL[wi] = oL;
                pcmR[wi] = oR;
                var mW = Math.max(Math.abs(oL), Math.abs(oR));
                if ((mW > peakW)) {
                  peakW = mW;
                }
              }
              return { "applied": true, "peak": cleanZero(peakW) };
            }
            var ringL = new Int32Array(256);
            var ringR = new Int32Array(256);
            var ptr = 0;
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var inL = pcmL[i];
              var inR = pcmR[i];
              var sL = cleanZero(Math.trunc((inL) / 64));
              var sR = cleanZero(Math.trunc((inR) / 64));
              var p = ((ptr - 1) & 127);
              ptr = p;
              ringL[p] = sL;
              ringL[(p + 128)] = sL;
              ringR[p] = sR;
              ringR[(p + 128)] = sR;
              var accL = 0;
              var accR = 0;
              for (var k = 0; k < 128; k += 4) {
                var rk = (p + k);
                var t0 = taps[k];
                var t1 = taps[(k + 1)];
                var t2 = taps[(k + 2)];
                var t3 = taps[(k + 3)];
                accL = ((((accL + (ringL[rk] * t0)) + (ringL[(rk + 1)] * t1)) + (ringL[(rk + 2)] * t2)) + (ringL[(rk + 3)] * t3));
                accR = ((((accR + (ringR[rk] * t0)) + (ringR[(rk + 1)] * t1)) + (ringR[(rk + 2)] * t2)) + (ringR[(rk + 3)] * t3));
              }
              var wetL = cleanZero(Math.trunc((accL) / 168));
              var wetR = cleanZero(Math.trunc((accR) / 168));
              var outL = clampIntV3(cleanZero(Math.trunc((((inL * dryQ10) + (wetL * wetQ10))) / 1024)), (-INT24_MAX), INT24_MAX);
              var outR = clampIntV3(cleanZero(Math.trunc((((inR * dryQ10) + (wetR * wetQ10))) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "applied": true, "peak": cleanZero(peak) };
          }
          function decodeWavBytesToMonoInt16(wavBytesIn) {
            /* @dqf:L548 [= MESH] */
            var u8 = ((wavBytesIn instanceof Uint8Array) ? wavBytesIn : new Uint8Array(0));
            if ((u8.length < 44)) {
              throw new RangeError("dqf.tone_forge: WAV file too short (< 44 bytes).");
            }
            if (((((u8[0] !== 82) || (u8[1] !== 73)) || (u8[2] !== 70)) || (u8[3] !== 70))) {
              throw new RangeError("dqf.tone_forge: Missing RIFF header on WAV file.");
            }
            var audioFmt = 1;
            var numCh = 1;
            var sampleRate = SAMPLE_RATE;
            var bitsPerSample = 16;
            var dataOff = (-1);
            var dataLen = 0;
            var pos = 12;
            var _wbCap_1 = 1024, _wbCnt_1 = 0;
            while ((((pos + 8) <= u8.length) && (dataOff < 0))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.tone_forge: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var c0 = u8[pos];
              var c1 = u8[(pos + 1)];
              var c2 = u8[(pos + 2)];
              var c3 = u8[(pos + 3)];
              var sz = (((((u8[(pos + 4)] | (((u8[(pos + 5)]) | 0) << (8))) | (((u8[(pos + 6)]) | 0) << (16))) | (((u8[(pos + 7)]) | 0) << (24)))) >>> 0);
              var body = (pos + 8);
              if (((((((c0 === 102) && (c1 === 109)) && (c2 === 116)) && (c3 === 32)) && (sz >= 16)) && ((body + 16) <= u8.length))) {
                audioFmt = (u8[body] | (((u8[(body + 1)]) | 0) << (8)));
                numCh = Math.max(1, (u8[(body + 2)] | (((u8[(body + 3)]) | 0) << (8))));
                sampleRate = (((((u8[(body + 4)] | (((u8[(body + 5)]) | 0) << (8))) | (((u8[(body + 6)]) | 0) << (16))) | (((u8[(body + 7)]) | 0) << (24)))) >>> 0);
                bitsPerSample = (u8[(body + 14)] | (((u8[(body + 15)]) | 0) << (8)));
                pos = ((body + sz) + (sz & 1));
              } else {
                if (((((c0 === 100) && (c1 === 97)) && (c2 === 116)) && (c3 === 97))) {
                  dataOff = body;
                  dataLen = Math.min(sz, (u8.length - body));
                } else {
                  pos = ((body + sz) + (sz & 1));
                }
              }
            }
            if ((((dataOff < 0) || (dataLen <= 0)) || ((audioFmt !== 1) && (audioFmt !== 65534)))) {
              throw new RangeError("dqf.tone_forge: Unsupported WAV encoding (expected linear integer PCM 16/24/32-bit).");
            }
            var bytesPerSmp = Math.max(2, cleanZero(Math.trunc((bitsPerSample) / 8)));
            var frameStep = (bytesPerSmp * numCh);
            var totalFrames = Math.min((SAMPLE_RATE * 6), truncDivV3(dataLen, frameStep));
            var mono16 = new Int16Array(totalFrames);
            for (var f = 0; f < totalFrames; f++) {
              var base = (dataOff + (f * frameStep));
              var sumCh = 0;
              for (var ch = 0; ch < numCh; ch++) {
                var o = (base + (ch * bytesPerSmp));
                var v16 = 0;
                if ((bytesPerSmp === 2)) {
                  v16 = (u8[o] | (((u8[(o + 1)]) | 0) << (8)));
                  if ((v16 >= 32768)) {
                    v16 = (v16 - 65536);
                  }
                } else {
                  if ((bytesPerSmp === 3)) {
                    var v24 = ((u8[o] | (((u8[(o + 1)]) | 0) << (8))) | (((u8[(o + 2)]) | 0) << (16)));
                    if ((v24 >= 8388608)) {
                      v24 = (v24 - 16777216);
                    }
                    v16 = (((v24 - (v24 & 255)) / 256) || 0);
                  } else {
                    var v32 = (u8[(o + 2)] | (((u8[(o + 3)]) | 0) << (8)));
                    if ((v32 >= 32768)) {
                      v32 = (v32 - 65536);
                    }
                    v16 = v32;
                  }
                }
                sumCh = (sumCh + v16);
              }
              mono16[f] = clampIntV3(truncDivV3(sumCh, numCh), (-32767), 32767);
            }
            return { "samples16": mono16, "sampleRate": clampIntV3(sampleRate, 8000, 192000), "channels": numCh, "bitsPerSample": bitsPerSample };
          }
          function nearestNoteMetaFromTenths(freqTenthsIn) {
            /* @dqf:L626 [= MESH] */
            var f = clampIntV3(freqTenthsIn, 550, 20000);
            var bestIdx = 0;
            var bestDiff = 999999999;
            for (var i = 0; i < MIDI_HZ_TENTHS_61.length; i++) {
              var d = Math.abs((MIDI_HZ_TENTHS_61[i] - f));
              if ((d < bestDiff)) {
                bestDiff = d;
                bestIdx = i;
              }
            }
            var midi = (36 + bestIdx);
            var refTenths = MIDI_HZ_TENTHS_61[bestIdx];
            var noteName = (NOTE_NAMES_12[(midi % 12)] + String((cleanZero(Math.trunc((midi) / 12)) - 1)));
            var centsOff = corePort.ops.centsTenthsFromRatio(f, refTenths);
            var _wbCap_2 = 16, _wbCnt_2 = 0;
            while ((centsOff > 6000)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.tone_forge: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              centsOff = (centsOff - 12000);
            }
            var _wbCap_3 = 16, _wbCnt_3 = 0;
            while ((centsOff < (-6000))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.tone_forge: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              centsOff = (centsOff + 12000);
            }
            return { "midi": midi, "noteName": noteName, "refTenths": refTenths, "centsOffsetTenths": cleanZero(centsOff) };
          }
          function profileGuitarSampleInt16(samplesIn, sampleRateIn) {
            /* @dqf:L653 [= MESH] */
            var sr = clampIntV3((sampleRateIn || SAMPLE_RATE), 8000, 192000);
            var buf = (((samplesIn instanceof Int16Array) || (samplesIn instanceof Int32Array)) ? samplesIn : new Int16Array(0));
            if ((buf.length < 1024)) {
              throw new RangeError("dqf.tone_forge: Capture at least 1024 samples (~25 ms) of guitar audio to profile.");
            }
            var peak16 = 0;
            var peakIdx = 0;
            for (var i = 0; i < buf.length; i++) {
              var a = Math.abs(buf[i]);
              if ((a > peak16)) {
                peak16 = a;
                peakIdx = i;
              }
            }
            if ((peak16 < 180)) {
              throw new RangeError("dqf.tone_forge: Input guitar signal too quiet (peak < 180 / 32767) - pluck louder or raise interface gain.");
            }
            var threshStart = Math.max(80, cleanZero(Math.trunc((peak16) / 14)));
            var onsetIdx = 0;
            var foundOnset = false;
            for (var s = 0; s < peakIdx; s++) {
              if (((!foundOnset) && (Math.abs(buf[s]) >= threshStart))) {
                onsetIdx = s;
                foundOnset = true;
              }
            }
            var attackMs = clampIntV3(truncDivV3(((peakIdx - onsetIdx) * 1000), sr), 1, 280);
            var cSub = clampIntV3(truncDivV3((24 * SAMPLE_RATE), sr), 8, 120);
            var cBody = clampIntV3(truncDivV3((96 * SAMPLE_RATE), sr), 24, 280);
            var cBite = clampIntV3(truncDivV3((368 * SAMPLE_RATE), sr), 96, 680);
            var lpSub = 0;
            var lpBody = 0;
            var lpBite = 0;
            var eSub = 1;
            var eBody = 1;
            var eBite = 1;
            var eAir = 1;
            var earlySum = 1;
            var earlyCnt = 0;
            var lateSum = 1;
            var lateCnt = 0;
            var clippedLikeCnt = 0;
            var activeCnt = 0;
            var winEnd = Math.min(buf.length, (onsetIdx + (sr * 3)));
            var earlyEnd = Math.min(winEnd, (onsetIdx + cleanZero(Math.trunc(((sr * 120)) / 1000))));
            var lateStart = Math.min((winEnd - 1), (onsetIdx + cleanZero(Math.trunc(((sr * 420)) / 1000))));
            for (var k = onsetIdx; k < winEnd; k++) {
              var x = buf[k];
              lpSub = (lpSub + floorDivPow2V3(((x - lpSub) * cSub), 1024));
              lpBody = (lpBody + floorDivPow2V3(((x - lpBody) * cBody), 1024));
              lpBite = (lpBite + floorDivPow2V3(((x - lpBite) * cBite), 1024));
              var bandSub = lpSub;
              var bandBody = (lpBody - lpSub);
              var bandBite = (lpBite - lpBody);
              var bandAir = (x - lpBite);
              eSub = (eSub + Math.abs(bandSub));
              eBody = (eBody + Math.abs(bandBody));
              eBite = (eBite + Math.abs(bandBite));
              eAir = (eAir + Math.abs(bandAir));
              var ax = Math.abs(x);
              if ((k < earlyEnd)) {
                earlySum = (earlySum + ax);
                earlyCnt = (earlyCnt + 1);
              }
              if ((k >= lateStart)) {
                lateSum = (lateSum + ax);
                lateCnt = (lateCnt + 1);
              }
              if ((ax > threshStart)) {
                activeCnt = (activeCnt + 1);
                if (((ax * 100) >= (peak16 * 72))) {
                  clippedLikeCnt = (clippedLikeCnt + 1);
                }
              }
            }
            var eTot = Math.max(1, (((eSub + eBody) + eBite) + eAir));
            var subBps = truncDivV3((eSub * 10000), eTot);
            var bodyBps = truncDivV3((eBody * 10000), eTot);
            var biteBps = truncDivV3((eBite * 10000), eTot);
            var airBps = (10000 - ((subBps + bodyBps) + biteBps));
            var earlyMean = Math.max(1, truncDivV3(earlySum, Math.max(1, earlyCnt)));
            var lateMean = Math.max(1, truncDivV3(lateSum, Math.max(1, lateCnt)));
            var crestPermil = clampIntV3(truncDivV3((peak16 * 1000), earlyMean), 1000, 9500);
            var sustainRatioBps = clampIntV3(truncDivV3((lateMean * 10000), earlyMean), 400, 9900);
            var clipDensityBps = clampIntV3(truncDivV3((clippedLikeCnt * 10000), Math.max(1, activeCnt)), 0, 10000);
            var pitchStart = Math.min((buf.length - 1024), (onsetIdx + Math.min(cleanZero(Math.trunc(((sr * 40)) / 1000)), cleanZero(Math.trunc(((winEnd - onsetIdx)) / 4)))));
            var pitchLen = Math.min(4096, (buf.length - pitchStart));
            var pitchSlice = new Int16Array(pitchLen);
            for (var ps = 0; ps < pitchLen; ps++) {
              pitchSlice[ps] = buf[(pitchStart + ps)];
            }
            var vcOps = vcPort.ops;
            var det = ((vcOps && ((typeof (vcOps.detectPitchAmdfInt16)) === "function")) ? vcOps.detectPitchAmdfInt16(pitchSlice, sr, 48) : fallbackDetectPitchInt16(pitchSlice, sr));
            var freqTenths = ((det && det.voiced) ? det.freqTenths : 1468);
            var noteMeta = nearestNoteMetaFromTenths(freqTenths);
            var isDrivenInput = Boolean((((clipDensityBps >= 1450) || (crestPermil <= 1950)) || (sustainRatioBps >= 6800)));
            var isEdgeInput = Boolean(((!isDrivenInput) && ((clipDensityBps >= 680) || (biteBps >= 2900))));
            var solvedGauge = ((subBps >= 3300) ? 3 : ((subBps >= 2600) ? 2 : ((airBps >= 1500) ? 0 : 1)));
            var solvedPick = (((attackMs <= 6) && (airBps >= 1100)) ? 3 : ((attackMs <= 12) ? 2 : ((attackMs <= 22) ? 1 : 0)));
            var solvedBridgeWood = ((airBps <= 650) ? 3 : ((airBps <= 1050) ? 2 : ((airBps <= 1650) ? 1 : 0)));
            var solvedCoil = (((biteBps >= 3100) && (bodyBps < 3400)) ? 0 : (((airBps >= 1450) && (bodyBps < 3600)) ? 2 : (((subBps >= 3200) && isDrivenInput) ? 3 : 1)));
            var solvedDouble = (isDrivenInput ? 2 : 1);
            var solvedSymp = (((subBps >= 2800) && isDrivenInput) ? 2 : ((subBps >= 2400) ? 1 : 0));
            var gwOps = gwPort.ops;
            var distOps = distPort.ops;
            var fxOps = fxPort.ops;
            var gwCode12 = gwOps.encodeGw12({ "stringGauge": solvedGauge, "pickMaterial": solvedPick, "bridgeWoodDamp": solvedBridgeWood, "pickupCoilVoicing": solvedCoil, "doubleTrackMode": solvedDouble, "sympatheticCoupling": solvedSymp });
            var solvedTopo = (isDrivenInput ? ((subBps >= 3400) ? 4 : ((biteBps >= 3300) ? 5 : 2)) : 1);
            var solvedDrive = (isDrivenInput ? clampIntV3((4 + cleanZero(Math.trunc((clipDensityBps) / 1100))), 4, 7) : (isEdgeInput ? 3 : ((clipDensityBps >= 320) ? 2 : 1)));
            var solvedMid = ((biteBps >= 3200) ? 3 : ((biteBps >= 2400) ? 2 : ((bodyBps >= 4000) ? 1 : 0)));
            var solvedCab = (isDrivenInput ? ((airBps >= 1200) ? 1 : 2) : 2);
            var solvedComp = ((sustainRatioBps >= 5800) ? 2 : ((sustainRatioBps >= 3400) ? 1 : 0));
            var distCode13 = distOps.encodeDist13({ "topology": solvedTopo, "driveIdx": solvedDrive, "midFocus": solvedMid, "cabBody": solvedCab, "sustainComp": solvedComp });
            var fxCode12 = fxOps.encodeFx12({ "chorusMode": (isDrivenInput ? 0 : ((airBps >= 1550) ? 1 : 0)), "delaySubdiv": (isDrivenInput ? 5 : 1), "delayMix": 1, "limiterMode": 2, "routing": 1 });
            var tfSub = clampIntV3(cleanZero(Math.trunc((subBps) / 1050)), 0, 3);
            var tfWood = clampIntV3(cleanZero(Math.trunc((bodyBps) / 620)), 0, 7);
            var tfBite = clampIntV3(cleanZero(Math.trunc((biteBps) / 480)), 0, 7);
            var tfFizz = ((airBps <= 650) ? 3 : ((airBps <= 1150) ? 2 : ((airBps <= 1750) ? 1 : 0)));
            var tfCode12 = encodeTf12({ "subThump": tfSub, "bodyWood": tfWood, "midBite": tfBite, "fizzCut": tfFizz, "matchBlend": 3 });
            var feelLabel = (isDrivenInput ? "Driven Tube/Stack" : (isEdgeInput ? "Class-A Edge-Breakup" : "Clean Alnico Electric"));
            var gwHex = gwOps.packPatchHex(gwCode12);
            var dxHex = distOps.packPatchHex(distCode13);
            var fxHex = fxOps.packPatchHex(fxCode12);
            var tfHex = packPatchHex(tfCode12);
            return { "ok": true, "sampleRate": sr, "analyzedFrames": (winEnd - onsetIdx), "detectedHzTenths": cleanZero(freqTenths), "noteName": noteMeta.noteName, "centsOffsetTenths": noteMeta.centsOffsetTenths, "attackMs": attackMs, "crestPermil": crestPermil, "sustainRatioBps": sustainRatioBps, "bandsBps": { "subBps": subBps, "bodyBps": bodyBps, "biteBps": biteBps, "airBps": airBps }, "feelLabel": feelLabel, "gwCode12": gwCode12, "gwHex": gwHex, "distCode13": distCode13, "dxHex": dxHex, "fxCode12": fxCode12, "fxHex": fxHex, "tfCode12": tfCode12, "tfHex": tfHex, "summary": ((((((((((((((((((((((feelLabel + " (") + noteMeta.noteName) + " @ ") + cleanZero(Math.trunc((freqTenths) / 10))) + " Hz) | ") + "Bands [Sub ") + cleanZero(Math.trunc((subBps) / 100))) + "% / Body ") + cleanZero(Math.trunc((bodyBps) / 100))) + "% / Bite ") + cleanZero(Math.trunc((biteBps) / 100))) + "% / Air ") + cleanZero(Math.trunc((airBps) / 100))) + "%] | ") + "Atk ") + attackMs) + " ms -> ") + gwHex) + " + ") + dxHex) + " + ") + tfHex) };
          }
          function synthesizeDemoGuitarCaptureInt16(kindIn, optFreqTenths, optDurMs) {
            /* @dqf:L858 [= MESH] */
            var kind = String((kindIn || "clean_alnico")).toLowerCase();
            var fTenths = clampIntV3((optFreqTenths || 1468), 824, 6593);
            var durMs = clampIntV3((optDurMs || 750), 220, 2500);
            var nSmp = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var gwOps = gwPort.ops;
            var distOps = distPort.ops;
            var gwSpec = ((kind === "warm_neck") ? gwOps.GW_PRESETS_6[2].spec : ((kind === "crunch_stack") ? gwOps.GW_PRESETS_6[4].spec : gwOps.GW_PRESETS_6[1].spec));
            var dxSpec = ((kind === "crunch_stack") ? { "topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 2, "sustainComp": 2 } : ((kind === "warm_neck") ? { "topology": 1, "driveIdx": 2, "midFocus": 1, "cabBody": 2, "sustainComp": 1 } : { "topology": 1, "driveIdx": 1, "midFocus": 2, "cabBody": 2, "sustainComp": 1 }));
            var jack = gwOps.renderGuitarJackQ10([fTenths], nSmp, gwOps.encodeGw12(gwSpec), { "isCleanTopology": (kind !== "crunch_stack"), "isDrivenCart": (kind === "crunch_stack"), "sustainComp": dxSpec.sustainComp, "velQ10": 900 });
            var rig = distOps.createRigState();
            var dCfg = distOps.decodeDist13(distOps.encodeDist13(dxSpec));
            var out16 = new Int16Array(nSmp);
            for (var i = 0; i < nSmp; i++) {
              var sh = distOps.stepStereoQ10(rig, jack.jackL[i], jack.jackR[i], dCfg);
              out16[i] = clampIntV3((sh[0] * 24), (-32000), 32000);
            }
            return out16;
          }
          FIR_CACHE_4096 = new Array(4096);
          function verifyCompiledBrick() {
            var probes = [TF1_BASE, (TF1_BASE + 1365), (TF1_BASE + 2730), ((TF1_BASE + TF1_SPAN) - 1)];
            for (var p = 0; p < TF_PRESETS_6.length; p++) {
              probes.push(encodeTf12(TF_PRESETS_6[p].spec));
            }
            for (var i = 0; i < probes.length; i++) {
              var c = probes[i];
              var decInt = decodeTf12(c);
              var hx = packPatchHex(c);
              var decHex = decodeTf12(hx);
              if (!((((typeof (encodeTf12(decInt))) === "number") && (encodeTf12(decInt) === c)))) return false;
              if (!(((decInt.code === c) && (decHex.code === c)))) return false;
            }
            var baseCode = encodeTf12(TF_PRESETS_6[1].spec);
            var cleanHex = packPatchHex(baseCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = (parseInt(cleanHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw4);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var mutHex = "TF1";
              for (var h = 0; h < 4; h++) {
                var s2 = mut[h].toString(16).toUpperCase();
                mutHex = (mutHex + ((s2.length < 2) ? ("0" + s2) : s2));
              }
              var healed = unpackAndHealPatchHex(mutHex);
              if (!((((((healed.ok && (healed.valid === 1)) && healed.healed) && (healed.healedBit === bit)) && (healed.flippedBit === bit)) && (healed.code === baseCode)))) return false;
            }
            var bannedWords = ["fender", "gibson", "marshall", "mesa", "soldano", "metallica", "nirvana", "lavier", "splice"];
            for (var pr = 0; pr < TF_PRESETS_6.length; pr++) {
              var lowId = TF_PRESETS_6[pr].id.toLowerCase();
              var lowTitle = TF_PRESETS_6[pr].title.toLowerCase();
              for (var bw = 0; bw < bannedWords.length; bw++) {
                var wBan = bannedWords[bw];
                if (!(((lowId.indexOf(wBan) < 0) && (lowTitle.indexOf(wBan) < 0)))) return false;
              }
            }
            var fir = buildToneMatchFir128Q14(baseCode);
            if (!((fir.length === 128))) return false;
            var nyq = 0;
            for (var nq = 0; nq < 128; nq++) {
              nyq = (nyq + (((nq & 1) === 0) ? fir[nq] : (-fir[nq])));
            }
            if (!((Math.abs(nyq) <= 256))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((((prngPort.stepRev(s1)) >>> 0) === ((s0) >>> 0)))) return false;
            var cleanDemo = synthesizeDemoGuitarCaptureInt16("clean_alnico", 1648, 360);
            var crunchDemo = synthesizeDemoGuitarCaptureInt16("crunch_stack", 1468, 360);
            var profClean = profileGuitarSampleInt16(cleanDemo, SAMPLE_RATE);
            var profCrunch = profileGuitarSampleInt16(crunchDemo, SAMPLE_RATE);
            var bSum = (((profClean.bandsBps.subBps + profClean.bandsBps.bodyBps) + profClean.bandsBps.biteBps) + profClean.bandsBps.airBps);
            if (!((profClean.ok && (bSum === 10000)))) return false;
            if (!((profClean.distCode13 !== profCrunch.distCode13))) return false;
            var wavU8 = new Uint8Array((44 + 2048));
            var hdrAscii = "RIFF";
            for (var hi = 0; hi < 4; hi++) {
              wavU8[hi] = hdrAscii.charCodeAt(hi);
            }
            var fileSz = (36 + 2048);
            wavU8[4] = (fileSz & 255);
            wavU8[5] = ((((fileSz) >>> 0) >>> (8)) & 255);
            wavU8[8] = 87;
            wavU8[9] = 65;
            wavU8[10] = 86;
            wavU8[11] = 69;
            wavU8[12] = 102;
            wavU8[13] = 109;
            wavU8[14] = 116;
            wavU8[15] = 32;
            wavU8[16] = 16;
            wavU8[20] = 1;
            wavU8[22] = 1;
            wavU8[24] = (SAMPLE_RATE & 255);
            wavU8[25] = ((((SAMPLE_RATE) >>> 0) >>> (8)) & 255);
            wavU8[32] = 2;
            wavU8[34] = 16;
            wavU8[36] = 100;
            wavU8[37] = 97;
            wavU8[38] = 116;
            wavU8[39] = 97;
            wavU8[40] = (2048 & 255);
            wavU8[41] = ((((2048) >>> 0) >>> (8)) & 255);
            for (var ws = 0; ws < 1024; ws++) {
              var sv = (cleanDemo[(ws + 200)] & 65535);
              wavU8[(44 + (ws * 2))] = (sv & 255);
              wavU8[(45 + (ws * 2))] = ((((sv) >>> 0) >>> (8)) & 255);
            }
            var decWav = decodeWavBytesToMonoInt16(wavU8);
            if (!(((decWav.samples16.length === 1024) && (decWav.samples16[10] === cleanDemo[210])))) return false;
            var testL = new Int32Array(1024);
            var testR = new Int32Array(1024);
            for (var ti = 1; ti < 1024; ti++) {
              testL[ti] = (cleanDemo[ti] * 120);
              testR[ti] = ((-cleanDemo[ti]) * 115);
            }
            var tmOut = applyToneMatchStereoInt24(testL, testR, baseCode);
            if (!((((tmOut.applied && (tmOut.peak > 1000)) && (tmOut.peak <= INT24_MAX)) && (prngPort.ops.mixU32(s1) !== 0)))) return false;
            var badCode = false;
            try {
              encodeTf12(90112);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeTf12((-1 * 0));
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
            TF1_BASE: TF1_BASE,
            TF1_SPAN: TF1_SPAN,
            TF_PRESETS_6: TF_PRESETS_6,
            normalizeSpec: normalizeSpec,
            encodeTf12: encodeTf12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            decodeTf12: decodeTf12,
            getPresetById: getPresetById,
            buildToneMatchFir128Q14: buildToneMatchFir128Q14,
            applyToneMatchStereoInt24: applyToneMatchStereoInt24,
            decodeWavBytesToMonoInt16: decodeWavBytesToMonoInt16,
            profileGuitarSampleInt16: profileGuitarSampleInt16,
            synthesizeDemoGuitarCaptureInt16: synthesizeDemoGuitarCaptureInt16
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeTf12,
            decode: decodeTf12,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_tone_forge);
    })();

    return DQF;
  }

  install_music_tone_forge._dqfInstallId = "install_music_tone_forge";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_tone_forge);
  }
  if (root && root.DQF) {
    root.DQF.install_music_tone_forge = install_music_tone_forge;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_tone_forge: install_music_tone_forge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
