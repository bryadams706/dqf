/* @dqf-generated-from src/dqf/music_vocal_harmonics.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_vocal_harmonics.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_vocal_harmonics.cart.dqf
 * Bricks (1): dqf.vocal_harmonics
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_vocal_harmonics(DQF) {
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
        id: "dqf.vocal_harmonics",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.fourier_synth"],
        legacyAlias: "vocalHarmonics",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit LX1 Vocal, Gang-Choir & Kinetic Formant Brick (32768..36863): synthesizes chest-rich Gospel/Soul Ooh chorus cushions, 5-voice micro-staggered Stadium Gang Ahh shouts, aspirated breath/scoop + 2950 Hz Singer's-Formant hooks, wide Haas formant chops, and kinetic 16th-note pulse beds.",
          in: "12-bit LX1 spec {vocalRole, vowelTimbre, ensembleWidth, breathAndScoop, syllabicPulse, bandBlend} or {freqTenthsArr, durationMs, lxCode12}",
          out: "Bijective LX1 integer [32768..36863], 32-bit 1-bit self-healing LX1 hex, zero-echo scrubbed vocal essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
          title: "12-Bit Climax Choir, Gang-Vocal & Kinetic Formant Cartridge (LX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "LX1", "base": 32768, "span": 4096, "fields": [["vocalRole", 2], ["vowelTimbre", 2], ["ensembleWidth", 2], ["breathAndScoop", 2], ["syllabicPulse", 2], ["bandBlend", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeLx12 (CLASS-17), maintain 4096-state bijection across [32768..36863], and repair all 32/32 MSB-first 1-bit LX1 flips.", "Scrub all external pack/artist names and lyric words at the Exclusion Fence (ESSENCE-01), stage Q10 shifts pairwise (CLASS-01), use Q20 tails (CLASS-02), and avoid linear-Hz voice detuning (CLASS-23)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "LX1 Climax Choir, Gang Vocals & Formants", "patchPrefix": "LX1", "controls": [{"key": "vocalRole", "label": "Chorus & Song Role", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off (Pure Guitar Band)"], [1, "1 - Climax & Chorus-2 Cushion"], [2, "2 - All Choruses + Gang Shouts"], [3, "3 - Full Song + Hook Chops"]]}, {"key": "vowelTimbre", "label": "Vowel & Formant Body", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Gospel/Soul Ooh Pad"], [1, "1 - Stadium Gang Ahh Crowd"], [2, "2 - Dark-Pop Ohh->Ahh Diphthong"], [3, "3 - Belted 2950 Hz Ring"]]}, {"key": "ensembleWidth", "label": "Stereo Ensemble", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0 - Focused Center"], [1, "1 - Tight Double"], [2, "2 - 3-Part Triad (2584 bps)"], [3, "3 - Wide Edge Haas (5037 bps)"]]}, {"key": "breathAndScoop", "label": "Breath, Scoop & Vib", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Tight Dry Onset"], [1, "1 - Chest Breath + Late Vib"], [2, "2 - Soul Breath + -35c Scoop"], [3, "3 - Q20 Wet Swell"]]}, {"key": "syllabicPulse", "label": "Syllabic Pulse Gate", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Legato Pad"], [1, "1 - Lyric Phrase Cadence"], [2, "2 - Anthemic Beat-1/3 Chant"], [3, "3 - Kinetic 16th Pluck"]]}, {"key": "bandBlend", "label": "Band Mix Level", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Tucked Glue (24%)"], [1, "1 - Balanced Backing (36%)"], [2, "2 - Stadium Chorus Lift (50%)"], [3, "3 - Front Hook Feature (68%)"]]}]},
        datum: function () { return {"vocalRole": 1, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 0, "bandBlend": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var fsPort = ports["dqf.fourier_synth"];
          var CEIL_SQ53 = 94906265;
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LX1_BASE = 32768;
          var LX1_SPAN = 4096;
          var LX1_LIMIT = 36864;
          var BLEND_PCT_4 = [24, 36, 50, 68];
          var SIDE_TARGET_BPS_4 = [240, 1440, 2584, 5037];
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var LX_PRESETS_6 = [{"id": "climax_chorus_cushion", "label": "Climax & Chorus-2 Warm Ooh Cushion (Subtle Gospel Triad Tucked Under KX1 Guitars)", "spec": {"vocalRole": 1, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 0, "bandBlend": 1}}, {"id": "stadium_gang_anthem", "label": "Stadium Gang Ahh Chorus Shouts (5-Voice Staggered Crowd Unison + Beat-1/3 Chant)", "spec": {"vocalRole": 2, "vowelTimbre": 1, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 2, "bandBlend": 2}}, {"id": "gospel_soul_ooh_triad", "label": "Warm Gospel & Soul Ooh Harmony Pad (Chest-Rich 6634 bps 3-Part Stereo Swell)", "spec": {"vocalRole": 2, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 3, "syllabicPulse": 0, "bandBlend": 1}}, {"id": "dark_pop_breath_hook", "label": "Dark-Pop & Alt-Rock Breath Hook (Ohh->Ahh Diphthong, Soul Breath Adlib & -35c Scoop)", "spec": {"vocalRole": 3, "vowelTimbre": 2, "ensembleWidth": 1, "breathAndScoop": 2, "syllabicPulse": 1, "bandBlend": 2}}, {"id": "wide_kinetic_chop_arp", "label": "Wide Haas Formant Chops & Kinetic 16th Pulse (5037 bps Stereo Edges + 10957 bps Pluck)", "spec": {"vocalRole": 3, "vowelTimbre": 3, "ensembleWidth": 3, "breathAndScoop": 0, "syllabicPulse": 3, "bandBlend": 2}}, {"id": "pure_guitar_band_off", "label": "Off \u2014 Pure Instrumental Guitar Band (Zero Vocal/Formant Layering)", "spec": {"vocalRole": 0, "vowelTimbre": 0, "ensembleWidth": 0, "breathAndScoop": 0, "syllabicPulse": 0, "bandBlend": 0}}];
          var LX_CACHE = {"glottal": null};
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L208 [= MESH] */
            var s = String((patchStr || "")).trim();
            if ((s.slice(0, 3).toUpperCase() === pfxUpper)) {
              s = s.slice(3);
            }
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function isWordCharCodeV3(cc) {
            /* @dqf:L224 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L229 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                var idx = low.indexOf(pat, pos);
                if ((idx < 0)) {
                  break;
                }
                var beforeOk = ((idx === 0) || (!isWordCharCodeV3(low.charCodeAt((idx - 1)))));
                var afterOk = (((idx + m) >= n) || (!isWordCharCodeV3(low.charCodeAt((idx + m)))));
                if ((beforeOk && afterOk)) {
                  return true;
                }
                pos = (idx + 1);
              }
            }
            return false;
          }
          function hasAnySubCiV3(text, subs) {
            /* @dqf:L253 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L264 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function sin256Q10(idx256) {
            /* @dqf:L270 [= MESH] */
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
          function sin16384Q10(ph14) {
            /* @dqf:L287 [= MESH] */
            var p = (ph14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var y0 = sin256Q10(idx);
            var y1 = sin256Q10(((idx + 1) & 255));
            return cleanZero((y0 + cleanZero(Math.trunc((((y1 - y0) * frac)) / 64))));
          }
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L297 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampInt((fQ10In || 128), 8, 420);
            var qQ10 = clampInt((qQ10In || 340), 256, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var hp = ((sig - lp0) - ((((qQ10 * bp0)) | 0) >> (10)));
            var bp1 = clampInt((bp0 + ((((fQ10 * hp)) | 0) >> (10))), (-4096), 4096);
            var lp1 = clampInt((lp0 + ((((fQ10 * bp1)) | 0) >> (10))), (-4096), 4096);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function stepDcBlockQ18(sigIn, accIn) {
            /* @dqf:L313 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var acc = cleanZero(Math.trunc((accIn || 0)));
            var qDc = cleanZero(Math.trunc((acc) / 256));
            var nextAcc = (acc + (sig - qDc));
            return [cleanZero((sig - qDc)), cleanZero(nextAcc)];
          }
          function crc16Lx1(word16) {
            /* @dqf:L322 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 59733) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L336 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function createGlottalTable256(vowelTimbre) {
            /* @dqf:L342 [= MESH] */
            var vt = clampInt(vowelTimbre, 0, 3);
            var tbl = new Int32Array(256);
            var raw = new Int32Array(256);
            var sumDC = 0;
            var w1 = ((vt === 0) ? 640 : 480);
            var w2 = ((vt === 0) ? 410 : 390);
            var w3 = ((vt === 0) ? 220 : 310);
            var w4 = ((vt === 0) ? 110 : 230);
            var w5 = ((vt === 0) ? 52 : 170);
            var w6 = ((vt === 0) ? 24 : 120);
            var w7 = ((vt === 0) ? 10 : 84);
            var w8 = ((vt === 0) ? 4 : 56);
            var norm = ((vt === 0) ? 1240 : 1420);
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = truncDivV3(((((((((sin16384Q10(p) * w1) + (sin16384Q10(((p * 2) & 16383)) * w2)) + (sin16384Q10(((p * 3) & 16383)) * w3)) + (sin16384Q10(((p * 4) & 16383)) * w4)) + (sin16384Q10(((p * 5) & 16383)) * w5)) + (sin16384Q10(((p * 6) & 16383)) * w6)) + (sin16384Q10(((p * 7) & 16383)) * w7)) + (sin16384Q10(((p * 8) & 16383)) * w8)), norm);
              raw[m] = sig;
              sumDC += sig;
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampInt((raw[k] - meanDC), (-1024), 1024);
            }
            return tbl;
          }
          function stepSvfInt24Choir(sigIn, stObj, fQ10In, qQ10In, remArr, remBase) {
            /* @dqf:L370 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampInt((fQ10In || 128), 8, 420);
            var qQ10 = clampInt((qQ10In || 320), 220, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var qDamp = fsPort.ops.phiCarryDivInto((qQ10 * bp0), 1024, remArr, remBase);
            var hp = ((sig - lp0) - qDamp);
            var bp1 = clampInt((bp0 + fsPort.ops.phiCarryDivInto((fQ10 * hp), 1024, remArr, (remBase + 1))), (-6800000), 6800000);
            var lp1 = clampInt((lp0 + fsPort.ops.phiCarryDivInto((fQ10 * bp1), 1024, remArr, (remBase + 2))), (-6800000), 6800000);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function encodeLx12(specIn) {
            /* @dqf:L387 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= LX1_BASE)) && (specIn < LX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var vr = clampInt(((s.vocalRole === undefined) ? 1 : s.vocalRole), 0, 3);
            var vt = clampInt(((s.vowelTimbre === undefined) ? 0 : s.vowelTimbre), 0, 3);
            var ew = clampInt(((s.ensembleWidth === undefined) ? 2 : s.ensembleWidth), 0, 3);
            var bs = clampInt(((s.breathAndScoop === undefined) ? 1 : s.breathAndScoop), 0, 3);
            var sp = clampInt(((s.syllabicPulse === undefined) ? 0 : s.syllabicPulse), 0, 3);
            var bb = clampInt(((s.bandBlend === undefined) ? 1 : s.bandBlend), 0, 3);
            var off12 = ((((((vr & 3) | ((((vt & 3)) | 0) << (2))) | ((((ew & 3)) | 0) << (4))) | ((((bs & 3)) | 0) << (6))) | ((((sp & 3)) | 0) << (8))) | ((((bb & 3)) | 0) << (10)));
            return (LX1_BASE + off12);
          }
          function decodeLx12(codeIn) {
            /* @dqf:L403 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("LX1 descriptor out of [32768..36863] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < LX1_BASE) || (c >= LX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("LX1 descriptor out of [32768..36863] range: " + c));
            }
            var off = (c - LX1_BASE);
            var ew = ((((off) >>> 0) >>> (4)) & 3);
            var bb = ((((off) >>> 0) >>> (10)) & 3);
            return { "code": c, "vocalRole": (off & 3), "vowelTimbre": ((((off) >>> 0) >>> (2)) & 3), "ensembleWidth": ew, "breathAndScoop": ((((off) >>> 0) >>> (6)) & 3), "syllabicPulse": ((((off) >>> 0) >>> (8)) & 3), "bandBlend": bb, "blendPct": BLEND_PCT_4[bb], "sideTargetBps": SIDE_TARGET_BPS_4[ew] };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L418 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeLx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < LX1_BASE) || (c >= LX1_LIMIT))) {
              throw new RangeError("packPatchHex expects LX1 code in [32768..36863].");
            }
            var tag = crc16Lx1(c);
            return (((("LX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L428 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= LX1_BASE) && (w < LX1_LIMIT)) && (crc16Lx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L435 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "LX1");
            if ((clean.length !== 8)) {
              var d0 = encodeLx12(LX_PRESETS_6[0].spec);
              var dec0 = decodeLx12(d0);
              return { "ok": false, "valid": 0, "healed": false, "code": d0, "spec": dec0, "decoded": dec0, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var byteIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[byteIdx] = (buf[byteIdx] ^ mask);
                if (unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[byteIdx] = (buf[byteIdx] ^ mask);
              }
            }
            if ((!unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf))) {
              var df = encodeLx12(LX_PRESETS_6[0].spec);
              var decF = decodeLx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeLx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L471 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < LX_PRESETS_6.length; i++) {
              if ((LX_PRESETS_6[i].id === key)) {
                return LX_PRESETS_6[i];
              }
            }
            return LX_PRESETS_6[0];
          }
          function resolveAutoLx12ForGenre(genreIdIn) {
            /* @dqf:L482 [= MESH] */
            var gid = String((genreIdIn || ""));
            if ((gid === "chip_arcade")) {
              return encodeLx12(LX_PRESETS_6[5].spec);
            }
            if ((gid === "synth_outrun")) {
              return encodeLx12(LX_PRESETS_6[4].spec);
            }
            if (((gid === "modal_funk_jazz") || (gid === "chicago_blues"))) {
              return encodeLx12(LX_PRESETS_6[2].spec);
            }
            return encodeLx12(LX_PRESETS_6[0].spec);
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L497 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var isKinetic = hasAnyWordCiV3(s, ["arpeggio", "kinetic", "pluck", "chop", "trance", "future"]);
            var isGang = hasAnyWordCiV3(s, ["gang", "crowd", "chant", "power", "anthem", "nemesis"]);
            var isGospel = hasAnyWordCiV3(s, ["gospel", "ooh", "choir", "pad", "harmony", "silk"]);
            var isBreath = hasAnyWordCiV3(s, ["breath", "adlib", "soul", "dark", "wet", "ohh"]);
            var vr = (isKinetic ? 3 : (isGang ? 2 : 1));
            var vt = (isKinetic ? 3 : (isGang ? 1 : (isGospel ? 0 : (isBreath ? 2 : 3))));
            var ew = (isKinetic ? 3 : ((isGospel || isGang) ? 2 : 1));
            var bs = (hasAnyWordCiV3(s, ["wet", "swell"]) ? 3 : (isBreath ? 2 : (isKinetic ? 0 : 1)));
            var sp = (isKinetic ? 3 : (isGang ? 2 : (isGospel ? 0 : 1)));
            var bb = ((isGang || isKinetic) ? 2 : 1);
            var code = encodeLx12({ "vocalRole": vr, "vowelTimbre": vt, "ensembleWidth": ew, "breathAndScoop": bs, "syllabicPulse": sp, "bandBlend": bb });
            return { "lxCode12": code, "lxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeLx12(code) };
          }
          function planBarVocalCue(lxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L514 [= MESH] */
            var cfg = (((((typeof (lxCodeIn)) === "number") && (lxCodeIn >= LX1_BASE)) && (lxCodeIn < LX1_LIMIT)) ? decodeLx12(lxCodeIn) : decodeLx12(encodeLx12((lxCodeIn || LX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var isEntry = Boolean(ctx.isSectionEntry);
            var isEnd = Boolean(ctx.isSectionEnd);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 2654435761))) >>> 0));
            if ((cfg.vocalRole === 0)) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false };
            }
            var isClimaxLike = (((secKind === "climax") || (secKind === "chorus2")) || (secKind === "chorus3"));
            var isAnyChorus = ((isClimaxLike || (secKind === "chorus1")) || (isLoud && (secKind === "outro")));
            var isPreOrBridge = (((secKind === "prechorus") || (secKind === "bridge")) || (secKind === "breakdown"));
            var lvActiveInBar = Boolean(ctx.lvActiveInBar);
            var lvBreathingTail = Boolean(ctx.lvBreathingTail);
            if ((lvActiveInBar && ((secKind === "verse1") || (secKind === "verse2")))) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false, "callResponseEcho": false };
            }
            var active = false;
            if ((cfg.vocalRole === 1)) {
              active = Boolean(((isClimaxLike || (lvBreathingTail && isAnyChorus)) || (((secKind === "outro") && isLoud) && ((barIdx & 1) === 0))));
            } else if ((cfg.vocalRole === 2)) {
              active = Boolean((isAnyChorus || ((secKind === "prechorus") && (isEnd || lvActiveInBar))));
            } else {
              active = Boolean(((isAnyChorus || isPreOrBridge) || (((barIdx + (mix & 1)) & 1) === 0)));
            }
            if ((!active)) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false, "callResponseEcho": false };
            }
            var gangShout = Boolean(((cfg.vowelTimbre === 1) || ((((cfg.vocalRole >= 2) && isClimaxLike) && ((isEntry || ((barIdx & 1) === 0)) || lvBreathingTail)) && (cfg.syllabicPulse !== 3))));
            var effectiveTimbre = (((gangShout && (cfg.vowelTimbre === 0)) && (cfg.vocalRole >= 2)) ? 1 : cfg.vowelTimbre);
            var pulseMask = 0;
            var maxP = Math.min(16, pulses);
            var callResponseEcho = Boolean(((lvBreathingTail && isAnyChorus) && (maxP >= 4)));
            if ((callResponseEcho && (cfg.syllabicPulse !== 0))) {
              pulseMask = ((((1) | 0) << ((maxP - 2))) | (((1) | 0) << ((maxP - 1))));
            } else if ((cfg.syllabicPulse === 0)) {
              pulseMask = 1;
            } else if ((cfg.syllabicPulse === 1)) {
              pulseMask = (1 | (((1) | 0) << (Math.max(2, cleanZero(Math.trunc((maxP) / 2))))));
              if (((((((mix) >>> 0) >>> (3)) & 1) === 1) && (maxP >= 6))) {
                pulseMask = (pulseMask | (((1) | 0) << ((maxP - 2))));
              }
            } else if ((cfg.syllabicPulse === 2)) {
              pulseMask = (1 | (((1) | 0) << (Math.max(2, cleanZero(Math.trunc((maxP) / 2))))));
              if (((isEnd && (maxP >= 8)) && (((((mix) >>> 0) >>> (5)) & 1) === 1))) {
                pulseMask = (pulseMask | (((1) | 0) << ((maxP - 2))));
              }
            } else {
              for (var p = 0; p < maxP; p++) {
                if ((((p & 1) === 0) || (((((mix) >>> 0) >>> ((p & 7))) & 1) === 1))) {
                  pulseMask = (pulseMask | (((1) | 0) << (p)));
                }
              }
            }
            var secBoost = ((secKind === "climax") ? 112 : ((secKind === "chorus1") ? 90 : (isLoud ? 100 : 78)));
            var lvDuck = ((lvActiveInBar && (!callResponseEcho)) ? 84 : (callResponseEcho ? 108 : 100));
            var gainPct = clampInt(cleanZero(Math.trunc((((cfg.blendPct * secBoost) * lvDuck)) / 10000)), 10, 78);
            var echoPanSign = (callResponseEcho ? [(-1), 0, 1, 0][(((barIdx % 4) + 4) % 4)] : 0);
            if (((ctx.barLoadBps !== undefined) && (cleanZero(Math.trunc(ctx.barLoadBps)) >= 4142))) {
              echoPanSign = 0;
            }
            return { "active": true, "lxCode12": cfg.code, "effectiveTimbre": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? 1 : effectiveTimbre), "ensembleWidth": (callResponseEcho ? Math.max(2, cfg.ensembleWidth) : cfg.ensembleWidth), "breathAndScoop": cfg.breathAndScoop, "syllabicPulse": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? 2 : cfg.syllabicPulse), "gangShout": gangShout, "callResponseEcho": callResponseEcho, "panSign": echoPanSign, "pulseMask": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? ((((1) | 0) << ((maxP - 2))) | (((1) | 0) << ((maxP - 1)))) : pulseMask), "pulses": maxP, "gainPct": gainPct, "onsetScatterIdx": ((((mix) >>> 0) >>> (8)) & 7) };
          }
          function renderVocalCueInt24(freqTenthsArr, durationMsIn, lxCodeIn, barCueIn, gainBpsIn, seedU32In) {
            /* @dqf:L583 [= MESH] */
            var cfg = (((((typeof (lxCodeIn)) === "number") && (lxCodeIn >= LX1_BASE)) && (lxCodeIn < LX1_LIMIT)) ? decodeLx12(lxCodeIn) : decodeLx12(encodeLx12((lxCodeIn || LX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 600), 60, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if (((nIn === 0) || (cfg.vocalRole === 0))) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var cue = (barCueIn || null);
            var vt = ((cue && (cue.effectiveTimbre !== undefined)) ? clampInt(cue.effectiveTimbre, 0, 3) : cfg.vowelTimbre);
            var ew = ((cue && (cue.ensembleWidth !== undefined)) ? clampInt(cue.ensembleWidth, 0, 3) : cfg.ensembleWidth);
            var bs = ((cue && (cue.breathAndScoop !== undefined)) ? clampInt(cue.breathAndScoop, 0, 3) : cfg.breathAndScoop);
            var sp = ((cue && (cue.syllabicPulse !== undefined)) ? clampInt(cue.syllabicPulse, 0, 3) : cfg.syllabicPulse);
            var isGang = Boolean(((cue && cue.gangShout) || (vt === 1)));
            var gainBps = clampInt((gainBpsIn || 7600), 800, 9800);
            var glotMode = ((vt === 0) ? 0 : ((vt === 2) ? 2 : 1));
            var glotEntry = fsPort.ops.getVocalGlottalWave2048(glotMode);
            var tSize = glotEntry.tableSize;
            var tMask = (tSize - 1);
            var wrapMod20 = (tSize * 1048576);
            var baseSteps20 = [];
            for (var vi = 0; vi < nIn; vi++) {
              var fT = Math.max(320, cleanZero(Math.trunc((freqTenthsArr[vi] || 2200))));
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((fT < 1750)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                fT = (fT * 2);
              }
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while ((fT > 7200)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              baseSteps20.push(Math.max(1024, truncDivV3(((fT * wrapMod20) + 240000), (SAMPLE_RATE * 10))));
            }
            if ((isGang && (baseSteps20.length < 3))) {
              var octStep = (baseSteps20[0] * 2);
              if ((octStep < 680000000)) {
                baseSteps20.push(octStep);
              }
            }
            var nV = baseSteps20.length;
            var phC20 = [];
            var phL20 = [];
            var phR20 = [];
            var onsetDelay = new Int32Array(nV);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ (((cfg.code * 40503)) >>> 0))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            for (var k = 0; k < nV; k++) {
              rng = prngPort.stepFwd(rng);
              var mixK = prngPort.ops.mixU32(rng);
              phC20.push(((mixK & tMask) * 1048576));
              phL20.push(((((((mixK) >>> 0) >>> (3)) * 193) & tMask) * 1048576));
              phR20.push(((((((mixK) >>> 0) >>> (5)) * 317) & tMask) * 1048576));
              onsetDelay[k] = (isGang ? ((k * 320) + ((((mixK) >>> 0) >>> (9)) & 127)) : 0);
            }
            var pulses = ((cue && cue.pulses) ? clampInt(cue.pulses, 1, 16) : ((sp === 3) ? 8 : ((sp >= 1) ? 4 : 1)));
            var pulseMask = ((cue && cue.pulseMask) ? cue.pulseMask : ((sp === 0) ? 1 : 65535));
            var pulseSamples = (((cue && cue.pulseMs) && (cue.pulseMs > 0)) ? Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * cleanZero(Math.trunc(cue.pulseMs)))) / 1000))) : Math.max(256, truncDivV3(nSamples, pulses)));
            var atkSamples = ((sp === 3) ? cleanZero(Math.trunc(((SAMPLE_RATE * 5)) / 1000)) : ((bs === 3) ? cleanZero(Math.trunc(((SAMPLE_RATE * 135)) / 1000)) : (isGang ? cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000)) : cleanZero(Math.trunc(((SAMPLE_RATE * 54)) / 1000)))));
            atkSamples = Math.max(64, atkSamples);
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 26)) / 1000)));
            var scoopSamples = ((bs === 2) ? cleanZero(Math.trunc(((SAMPLE_RATE * 46)) / 1000)) : 0);
            var vibDelaySamples = (((bs === 1) || (bs === 2)) ? cleanZero(Math.trunc(((SAMPLE_RATE * 220)) / 1000)) : (nSamples + 1));
            var vibRampSamples = cleanZero(Math.trunc(((SAMPLE_RATE * 170)) / 1000));
            var f1Start = ((vt === 0) ? 56 : ((vt === 2) ? 64 : 102));
            var f1End = ((vt === 0) ? 50 : ((vt === 2) ? 99 : 100));
            var f2Start = ((vt === 0) ? 112 : ((vt === 2) ? 120 : ((vt === 3) ? 180 : 164)));
            var f2End = ((vt === 0) ? 102 : ((vt === 2) ? 162 : ((vt === 3) ? 176 : 158)));
            var f3Start = ((vt === 0) ? 304 : ((vt === 2) ? 328 : ((vt === 3) ? 378 : 354)));
            var f3End = ((vt === 0) ? 292 : ((vt === 2) ? 362 : ((vt === 3) ? 378 : 348)));
            var svf1L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf2L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf3L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf1R = { "bp": 0, "lp": 0, "hp": 0 };
            var svf2R = { "bp": 0, "lp": 0, "hp": 0 };
            var svf3R = { "bp": 0, "lp": 0, "hp": 0 };
            var airSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var remChoir = new Int32Array(24);
            var dcAccL = 0;
            var dcAccR = 0;
            var haasLen = 32;
            var haasRing = new Int32Array(haasLen);
            var haasPtr = 0;
            var haasTap = ((ew === 3) ? 26 : ((ew === 2) ? 14 : ((ew === 1) ? 8 : 0)));
            var env20 = ((sp === 0) ? 1048576 : 0);
            var breathEnv20 = ((bs === 2) ? 1048576 : ((bs === 1) ? 620000 : ((bs === 3) ? 480000 : 0)));
            var tauPluck = ((sp === 3) ? Math.max(900, cleanZero(Math.trunc(((pulseSamples * 42)) / 100))) : Math.max(2400, cleanZero(Math.trunc(((pulseSamples * 85)) / 100))));
            var tauBreath = ((bs === 2) ? 1350 : 920);
            var curSlot = (-1);
            var slotAge = 0;
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = ((sp === 0) ? 0 : Math.min((pulses - 1), truncDivV3(i, pulseSamples)));
              if ((slot !== curSlot)) {
                curSlot = slot;
                slotAge = 0;
                if ((((((pulseMask) >>> 0) >>> (slot)) & 1) === 1)) {
                  env20 = 1048576;
                  if (((bs >= 1) && (sp >= 1))) {
                    breathEnv20 = ((bs === 2) ? 960000 : 480000);
                  }
                }
              } else {
                slotAge += 1;
              }
              if ((sp === 3)) {
                env20 = Math.max(0, (env20 - Math.max(1, truncDivV3(env20, tauPluck))));
              } else if ((sp >= 1)) {
                if ((((((pulseMask) >>> 0) >>> (curSlot)) & 1) === 0)) {
                  env20 = Math.max(0, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 960)))));
                } else if ((slotAge > cleanZero(Math.trunc(((pulseSamples * 74)) / 100)))) {
                  env20 = Math.max(0, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 1200)))));
                }
              }
              var envQ10 = ((sp === 0) ? ((i < atkSamples) ? truncDivV3((i * 1024), atkSamples) : 1024) : (((((((env20) | 0) >> (10)) * ((slotAge < atkSamples) ? truncDivV3((slotAge * 1024), atkSamples) : 1024))) | 0) >> (10)));
              var pitchDeltaQ15 = 0;
              if (((scoopSamples > 0) && (slotAge < scoopSamples))) {
                var remScoop = (scoopSamples - slotAge);
                pitchDeltaQ15 -= truncDivV3((660 * remScoop), scoopSamples);
              }
              if ((i > vibDelaySamples)) {
                var vAge = (i - vibDelaySamples);
                var vDepth = ((vAge < vibRampSamples) ? truncDivV3((vAge * ((bs === 2) ? 260 : 190)), vibRampSamples) : ((bs === 2) ? 260 : 190));
                var vibIdx = (truncDivV3((vAge * 1382), SAMPLE_RATE) & 255);
                pitchDeltaQ15 += ((((sin256Q10(vibIdx) * vDepth)) | 0) >> (10));
              }
              var sumL24 = 0;
              var sumR24 = 0;
              for (var v = 0; v < nV; v++) {
                if ((i < onsetDelay[v])) {
                  continue;
                }
                var vAgeHere = (i - onsetDelay[v]);
                var vAtk = ((vAgeHere < 384) ? cleanZero(Math.trunc(((vAgeHere * 1024)) / 384)) : 1024);
                var cStep20 = baseSteps20[v];
                if ((pitchDeltaQ15 !== 0)) {
                  cStep20 += cleanZero(Math.trunc(((cStep20 * pitchDeltaQ15)) / 32768));
                }
                var detShift = (isGang ? 8 : ((ew >= 2) ? 9 : 10));
                var lStep20 = (cStep20 - Math.max(1, truncDivV3(cStep20, (((1) | 0) << (detShift)))));
                var rStep20 = (cStep20 + Math.max(1, truncDivV3(cStep20, (((1) | 0) << (detShift)))));
                var pC20 = phC20[v];
                var pL20 = phL20[v];
                var pR20 = phR20[v];
                var sC24 = fsPort.ops.readHermiteWaveInt24(glotEntry.bodyWave, tMask, (cleanZero(Math.trunc((pC20) / 1048576)) & tMask), (cleanZero(Math.trunc((pC20) / 1024)) & 1023));
                var sL24 = fsPort.ops.readHermiteWaveInt24(glotEntry.bodyWave, tMask, (cleanZero(Math.trunc((pL20) / 1048576)) & tMask), (cleanZero(Math.trunc((pL20) / 1024)) & 1023));
                var sR24 = fsPort.ops.readHermiteWaveInt24(glotEntry.bodyWave, tMask, (cleanZero(Math.trunc((pR20) / 1048576)) & tMask), (cleanZero(Math.trunc((pR20) / 1024)) & 1023));
                var wC = ((ew === 0) ? 720 : ((ew === 3) ? 220 : 380));
                var wSide = ((ew === 0) ? 152 : ((ew === 3) ? 640 : 460));
                var wCross = ((1024 - wC) - wSide);
                var vL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((((sC24 * wC) + (sL24 * wSide)) + (sR24 * wCross))) / 1024)) * vAtk)) / 1024));
                var vR24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((((sC24 * wC) + (sR24 * wSide)) + (sL24 * wCross))) / 1024)) * vAtk)) / 1024));
                if (((ew === 2) && (nV >= 2))) {
                  if ((v === 1)) {
                    vR24 = cleanZero(Math.trunc(((vR24 * 640)) / 1024));
                  } else if ((v === 2)) {
                    vL24 = cleanZero(Math.trunc(((vL24 * 640)) / 1024));
                  }
                }
                sumL24 += vL24;
                sumR24 += vR24;
                pC20 += cStep20;
                if ((pC20 >= wrapMod20)) {
                  pC20 = (pC20 % wrapMod20);
                }
                phC20[v] = pC20;
                pL20 += lStep20;
                if ((pL20 >= wrapMod20)) {
                  pL20 = (pL20 % wrapMod20);
                }
                phL20[v] = pL20;
                pR20 += rStep20;
                if ((pR20 >= wrapMod20)) {
                  pR20 = (pR20 % wrapMod20);
                }
                phR20[v] = pR20;
              }
              var normDiv = (1024 + ((nV - 1) * 620));
              var glotOutL24 = truncDivV3((sumL24 * 1024), normDiv);
              var glotOutR24 = truncDivV3((sumR24 * 1024), normDiv);
              var airL24 = 0;
              var airR24 = 0;
              if ((breathEnv20 > 2048)) {
                rng = prngPort.stepFwd(rng);
                var bMix = prngPort.ops.mixU32(rng);
                var noise24 = (((bMix & 4095) - 2048) * 512);
                stepSvfInt24Choir(noise24, airSvf, 360, 420, remChoir, 18);
                var airAmp10 = (((breathEnv20) >>> 0) >>> (10));
                var airGain10 = ((vt === 3) ? 250 : ((bs === 2) ? 220 : 140));
                airL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((airSvf.bp * airAmp10)) / 1024)) * airGain10)) / 1024));
                airR24 = ((ew >= 2) ? cleanZero((-airL24)) : airL24);
                breathEnv20 = Math.max(0, (breathEnv20 - Math.max(1, truncDivV3(breathEnv20, tauBreath))));
              }
              var morphQ10 = Math.min(1024, truncDivV3((i * 1024), Math.max(1, nSamples)));
              var f1Cut = (f1Start + (((((f1End - f1Start) * morphQ10)) | 0) >> (10)));
              var f2Cut = (f2Start + (((((f2End - f2Start) * morphQ10)) | 0) >> (10)));
              var f3Cut = (f3Start + (((((f3End - f3Start) * morphQ10)) | 0) >> (10)));
              var q1 = ((vt === 0) ? 340 : 300);
              var q2 = ((vt === 3) ? 280 : 320);
              var q3 = ((vt === 3) ? 270 : 350);
              var inL24 = (glotOutL24 + airL24);
              var inR24 = (glotOutR24 + airR24);
              var rOff = ((ew >= 2) ? 6 : 2);
              stepSvfInt24Choir(inL24, svf1L, f1Cut, q1, remChoir, 0);
              stepSvfInt24Choir(inL24, svf2L, f2Cut, q2, remChoir, 3);
              stepSvfInt24Choir(inL24, svf3L, f3Cut, q3, remChoir, 6);
              stepSvfInt24Choir(inR24, svf1R, (f1Cut + rOff), q1, remChoir, 9);
              stepSvfInt24Choir(inR24, svf2R, Math.max(24, (f2Cut - rOff)), q2, remChoir, 12);
              stepSvfInt24Choir(inR24, svf3R, Math.min(410, (f3Cut + rOff)), q3, remChoir, 15);
              var gChest = ((vt === 0) ? 540 : ((vt === 1) ? 260 : 310));
              var gF1 = ((vt === 0) ? 560 : ((vt === 1) ? 640 : 580));
              var gF2 = ((vt === 0) ? 150 : ((vt === 1) ? 470 : 440));
              var gF3 = ((vt === 0) ? 64 : ((vt === 3) ? 430 : 280));
              var vowL24 = (cleanZero(Math.trunc((((((svf1L.lp * gChest) + (svf1L.bp * gF1)) + (svf2L.bp * gF2)) + (svf3L.bp * gF3))) / 1024)) + airL24);
              var vowR24 = (cleanZero(Math.trunc((((((svf1R.lp * gChest) + (svf1R.bp * gF1)) + (svf2R.bp * gF2)) + (svf3R.bp * gF3))) / 1024)) + airR24);
              if ((haasTap > 0)) {
                haasRing[haasPtr] = vowR24;
                var tapIdx = (((haasPtr - haasTap) + haasLen) & (haasLen - 1));
                var delayedR = haasRing[tapIdx];
                haasPtr = ((haasPtr + 1) & (haasLen - 1));
                vowR24 = ((ew === 3) ? delayedR : cleanZero(Math.trunc((((vowR24 * 420) + (delayedR * 604))) / 1024)));
              }
              var dcL = stepDcBlockQ18(vowL24, dcAccL);
              var dcR = stepDcBlockQ18(vowR24, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var satL24 = truncDivV3((dcL[0] * 4700000), (2550000 + Math.abs(dcL[0])));
              var satR24 = truncDivV3((dcR[0] * 4700000), (2550000 + Math.abs(dcR[0])));
              var shapedL24 = cleanZero(Math.trunc(((satL24 * envQ10)) / 1024));
              var shapedR24 = cleanZero(Math.trunc(((satR24 * envQ10)) / 1024));
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var cuePanSign = ((cue && (cue.panSign !== undefined)) ? cleanZero(Math.trunc(cue.panSign)) : 0);
              var panLQ10 = ((cuePanSign > 0) ? 640 : 1024);
              var panRQ10 = ((cuePanSign < 0) ? 640 : 1024);
              var rawL24 = fsPort.ops.phiCarryDivInto((cleanZero(Math.trunc(((shapedL24 * endEnv10)) / 1024)) * gainBps), 10000, remChoir, 21);
              var rawR24 = fsPort.ops.phiCarryDivInto((cleanZero(Math.trunc(((shapedR24 * endEnv10)) / 1024)) * gainBps), 10000, remChoir, 22);
              var outL = clampInt(cleanZero(Math.trunc(((rawL24 * panLQ10)) / 1024)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc(((rawR24 * panRQ10)) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeLx12OrHex(codeOrHex) {
            /* @dqf:L835 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeLx12(codeOrHex);
          }
          LX_CACHE.glottal = [createGlottalTable256(0), createGlottalTable256(1), createGlottalTable256(2), createGlottalTable256(3)];
          function verifyCompiledBrick() {
            for (var c = LX1_BASE; c < LX1_LIMIT; c++) {
              var dec = decodeLx12(c);
              if (!((!((dec.code !== c) || (encodeLx12(dec) !== c))))) return false;
            }
            var refCode = encodeLx12(LX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("LX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("SentinelSinger PackVendor ring_the_alarm dont_fade_away gang power gospel ooh harmony");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["sentinelsinger", "packvendor", "ring_the_alarm", "dont_fade_away"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var gangCode = encodeLx12(LX_PRESETS_6[1].spec);
            var kinCode = encodeLx12(LX_PRESETS_6[4].spec);
            var cueA = planBarVocalCue(kinCode, { "barIdx": 2, "secKind": "chorus2", "loud": true, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarVocalCue(kinCode, { "barIdx": 2, "secKind": "chorus2", "loud": true, "pulses": 8 }, cur);
              if (((cueB.pulseMask !== cueA.pulseMask) || (cueB.onsetScatterIdx !== cueA.onsetScatterIdx))) {
                diverged = true;
              }
            }
            var pcmO = renderVocalCueInt24([2200, 2750, 3300], 240, refCode, null, 7600, s0);
            var pcmG = renderVocalCueInt24([2200, 3300], 240, gangCode, null, 7600, s1);
            if (!((!(((!pcmO) || (pcmO.peak <= 50000)) || (pcmO.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmG) || (pcmG.peak <= 50000)) || (pcmG.peak > INT24_MAX))))) return false;
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            LX1_BASE: LX1_BASE,
            LX1_SPAN: LX1_SPAN,
            BLEND_PCT_4: BLEND_PCT_4,
            SIDE_TARGET_BPS_4: SIDE_TARGET_BPS_4,
            LX_PRESETS_6: LX_PRESETS_6,
            encodeLx12: encodeLx12,
            decodeLx12: decodeLx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            resolveAutoLx12ForGenre: resolveAutoLx12ForGenre,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarVocalCue: planBarVocalCue,
            renderVocalCueInt24: renderVocalCueInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeLx12,
            decode: decodeLx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_vocal_harmonics);
    })();

    return DQF;
  }

  install_music_vocal_harmonics._dqfInstallId = "install_music_vocal_harmonics";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_vocal_harmonics);
  }
  if (root && root.DQF) {
    root.DQF.install_music_vocal_harmonics = install_music_vocal_harmonics;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_vocal_harmonics: install_music_vocal_harmonics };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
