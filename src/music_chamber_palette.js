/* @dqf-generated-from src/dqf/music_chamber_palette.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_chamber_palette.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_chamber_palette.cart.dqf
 * Bricks (1): dqf.chamber_rock_palette
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_chamber_palette(DQF) {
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
        id: "dqf.chamber_rock_palette",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        optional: ["dqf.music_core"],
        legacyAlias: "chamberRockPalette",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit ZX1 Chamber-Rock Palette Brick (57344..61439): synthesizes 2-part rosin cello harmony & 4-voice bowed/pizzicato chamber quartet, Hammond B3 tonewheel drawbars with stereo Doppler Leslie horn, midrange-articulated picked & palm-muted 8th rock bass (zero < 135 Hz sub excursion boost), and syncopated clean palm-mute / banjo membrane plucks.",
          in: "12-bit ZX1 spec {celloMode, hammondMode, bassArticMode, pluckTextureMode, sectionStaging, stereoRoomDepth} or bar synthesis request",
          out: "Bijective ZX1 integer [57344..61439], 32-bit 1-bit self-healing ZX1 hex, zero-echo scrubbed essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
          title: "12-Bit Chamber Cello, Hammond B3 Rotary Organ, Picked Rock Bass & Syncopated Pluck Cartridge (ZX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "ZX1", "base": 57344, "span": 4096, "fields": [["celloMode", 2], ["hammondMode", 2], ["bassArticMode", 2], ["pluckTextureMode", 2], ["sectionStaging", 2], ["stereoRoomDepth", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeZx12 (CLASS-17), maintain 4096-state bijection across [57344..61439], and repair all 32/32 MSB-first 1-bit ZX1 flips.", "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01), stage Q10 shifts pairwise (CLASS-01), use Q20 tails (CLASS-02), and keep picked/palm-muted bass < 135 Hz sub-energy at or below unity fingered baseline (Pass 62 excursion guard)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "ZX1 Chamber Cello, Hammond B3, Picked Bass & Pluck", "patchPrefix": "ZX1", "controls": [{"key": "celloMode", "label": "Chamber & Solo Cello", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Rosin 2-Part Cello Harmony (Bridge/Outro)"], [2, "2 - 4-Voice Chamber Cello Quartet"], [3, "3 - Pizzicato Verse -> Bowed Quartet"]]}, {"key": "hammondMode", "label": "Hammond B3 & Leslie", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Warm Chorale B3 Cushion"], [2, "2 - Fast Rotary Leslie Rock B3"], [3, "3 - Overdriven B3 + Key-Click"]]}, {"key": "bassArticMode", "label": "Rock Bass Articulation", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Classic Fingered SVT"], [1, "1 - Verse Palm-Mute 8ths -> Chorus Pick"], [2, "2 - Bright Plectrum Alt-Rock Bass"], [3, "3 - Gritty Drop-Rock Pick Bass"]]}, {"key": "pluckTextureMode", "label": "Syncopated Pluck & Twang", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Clean Palm-Mute Chord Pulse"], [2, "2 - Shimmer Chorus Hook Pick"], [3, "3 - Resonant Membrane Banjo Pluck"]]}, {"key": "sectionStaging", "label": "Ensemble Staging Arc", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Subtle Intro/Bridge/Outro Accents"], [1, "1 - Dynamic Song Arc (Default)"], [2, "2 - Lush 90s Chamber-Rock Wall"], [3, "3 - Full Studio Ensemble"]]}, {"key": "stereoRoomDepth", "label": "Quartet & Leslie Stage", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Close-Mic Studio"], [1, "1 - Wide Quartet & Leslie (4900 bps)"], [2, "2 - Warm Tape Chamber"], [3, "3 - Concert Wood Hall"]]}]},
        datum: function () { return {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 1}; },
        create: function (ports) {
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
          var CEIL_SQ53 = 94906265;
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var ZX1_BASE = 57344;
          var ZX1_SPAN = 4096;
          var ZX1_LIMIT = 61440;
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var ZX_PRESETS_6 = [{"id": "dynamic_90s_chamber_rock", "label": "Dynamic 90s Alt-Rock Arc (Verse Palm-Mute Bass & Pluck + Chorus B3 Glue + Bridge/Outro Cello)", "spec": {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 1}}, {"id": "tonight_cello_quartet_wall", "label": "Soaring 4-Voice Chamber Cello Quartet & Pizzicato Verse + Chorus Hook Pick", "spec": {"celloMode": 3, "hammondMode": 0, "bassArticMode": 2, "pluckTextureMode": 2, "sectionStaging": 2, "stereoRoomDepth": 3}}, {"id": "leslie_b3_gritty_pick_rock", "label": "Fast Rotary Leslie Hammond B3 Organ + Gritty Picked Rock Bass & Chorus Shimmer", "spec": {"celloMode": 0, "hammondMode": 3, "bassArticMode": 3, "pluckTextureMode": 2, "sectionStaging": 2, "stereoRoomDepth": 1}}, {"id": "acoustic_roots_cello_banjo", "label": "Unplugged Roots Crossover (2-Part Cello Harmony + Resonant Banjo Pluck + Warm Chorale B3)", "spec": {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 3, "sectionStaging": 2, "stereoRoomDepth": 2}}, {"id": "tight_plectrum_palm_groove", "label": "Tight Guitar/Bass Pocket (Verse Palm-Mute 8ths -> Chorus Pick Bass + Clean Palm-Mute Plucks, 0 Synth/Organ)", "spec": {"celloMode": 0, "hammondMode": 0, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 0}}, {"id": "raw_four_piece_bypass", "label": "Off \u2014 Raw 4-Piece Guitar/Bass/Drums Only (Zero Cello, Hammond, or Extra Pluck Layers)", "spec": {"celloMode": 0, "hammondMode": 0, "bassArticMode": 0, "pluckTextureMode": 0, "sectionStaging": 0, "stereoRoomDepth": 0}}];
          var ZX_CACHE = {"tables": null};
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L205 [= MESH] */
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
            /* @dqf:L221 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L226 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L250 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L261 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function sin256Q10(idx256) {
            /* @dqf:L267 [= MESH] */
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
            /* @dqf:L284 [= MESH] */
            var p = (ph14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var y0 = sin256Q10(idx);
            var y1 = sin256Q10(((idx + 1) & 255));
            return cleanZero((y0 + cleanZero(Math.trunc((((y1 - y0) * frac)) / 64))));
          }
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L294 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampInt((fQ10In || 128), 8, 440);
            var qQ10 = clampInt((qQ10In || 340), 240, 900);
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
          function stepDcBlockQ18(sigIn, accQ18In) {
            /* @dqf:L310 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var acc = cleanZero(Math.trunc((accQ18In || 0)));
            var diff18 = ((sig * 256) - acc);
            var step = ((diff18 >= 0) ? cleanZero(Math.trunc(((diff18 + 1024)) / 2048)) : (-cleanZero(Math.trunc((((-diff18) + 1024)) / 2048))));
            if (((step === 0) && (diff18 !== 0))) {
              step = ((diff18 > 0) ? 1 : (-1));
            }
            var nextAcc = (acc + step);
            var dcEst = ((nextAcc >= 0) ? cleanZero(Math.trunc(((nextAcc + 128)) / 256)) : (-cleanZero(Math.trunc((((-nextAcc) + 128)) / 256))));
            return [cleanZero((sig - dcEst)), cleanZero(nextAcc)];
          }
          function crc16Zx1(word16) {
            /* @dqf:L324 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 60917) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L338 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function buildChamberWaveTable256(modeIdx) {
            /* @dqf:L344 [= MESH] */
            var tbl = new Int32Array(256);
            var raw = new Int32Array(256);
            var sumDC = 0;
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = 0;
              if ((modeIdx === 0)) {
                sig = cleanZero(Math.trunc((((((((((sin16384Q10(p) * 520) + (sin16384Q10(((p * 2) & 16383)) * 390)) + (sin16384Q10(((p * 3) & 16383)) * 310)) + (sin16384Q10(((p * 4) & 16383)) * 235)) + (sin16384Q10(((p * 5) & 16383)) * 180)) + (sin16384Q10(((p * 6) & 16383)) * 130)) + (sin16384Q10(((p * 7) & 16383)) * 95)) + (sin16384Q10(((p * 8) & 16383)) * 68))) / 1480));
              } else if ((modeIdx === 1)) {
                sig = cleanZero(Math.trunc(((((((sin16384Q10(p) * 680) + (sin16384Q10(((p * 2) & 16383)) * 340)) + (sin16384Q10(((p * 3) & 16383)) * 180)) + (sin16384Q10(((p * 4) & 16383)) * 75)) + (sin16384Q10(((p * 5) & 16383)) * 32))) / 1160));
              } else if ((modeIdx === 2)) {
                sig = cleanZero(Math.trunc((((((((sin16384Q10(p) * 240) + (sin16384Q10(((p * 2) & 16383)) * 560)) + (sin16384Q10(((p * 3) & 16383)) * 360)) + (sin16384Q10(((p * 4) & 16383)) * 340)) + (sin16384Q10(((p * 6) & 16383)) * 210)) + (sin16384Q10(((p * 8) & 16383)) * 145))) / 1420));
              } else if ((modeIdx === 3)) {
                sig = cleanZero(Math.trunc(((((((((sin16384Q10(p) * 410) + (sin16384Q10(((p * 2) & 16383)) * 480)) + (sin16384Q10(((p * 3) & 16383)) * 370)) + (sin16384Q10(((p * 4) & 16383)) * 260)) + (sin16384Q10(((p * 5) & 16383)) * 185)) + (sin16384Q10(((p * 6) & 16383)) * 130)) + (sin16384Q10(((p * 7) & 16383)) * 85))) / 1460));
              } else {
                sig = cleanZero(Math.trunc(((((((((sin16384Q10(p) * 420) + (sin16384Q10(((p * 2) & 16383)) * 410)) + (sin16384Q10(((p * 3) & 16383)) * 340)) + (sin16384Q10(((p * 4) & 16383)) * 270)) + (sin16384Q10(((p * 5) & 16383)) * 210)) + (sin16384Q10(((p * 6) & 16383)) * 150)) + (sin16384Q10(((p * 7) & 16383)) * 105))) / 1450));
              }
              raw[m] = sig;
              sumDC += sig;
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampInt((raw[k] - meanDC), (-1024), 1024);
            }
            return tbl;
          }
          function encodeZx12(specIn) {
            /* @dqf:L373 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= ZX1_BASE)) && (specIn < ZX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var cm = clampInt(((s.celloMode === undefined) ? 1 : s.celloMode), 0, 3);
            var hm = clampInt(((s.hammondMode === undefined) ? 1 : s.hammondMode), 0, 3);
            var bm = clampInt(((s.bassArticMode === undefined) ? 1 : s.bassArticMode), 0, 3);
            var pm = clampInt(((s.pluckTextureMode === undefined) ? 1 : s.pluckTextureMode), 0, 3);
            var st = clampInt(((s.sectionStaging === undefined) ? 1 : s.sectionStaging), 0, 3);
            var sr = clampInt(((s.stereoRoomDepth === undefined) ? 1 : s.stereoRoomDepth), 0, 3);
            var off12 = ((((((cm & 3) | ((((hm & 3)) | 0) << (2))) | ((((bm & 3)) | 0) << (4))) | ((((pm & 3)) | 0) << (6))) | ((((st & 3)) | 0) << (8))) | ((((sr & 3)) | 0) << (10)));
            return (ZX1_BASE + off12);
          }
          function decodeZx12(codeIn) {
            /* @dqf:L389 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("ZX1 descriptor out of [57344..61439] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < ZX1_BASE) || (c >= ZX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("ZX1 descriptor out of [57344..61439] range: " + c));
            }
            var off = (c - ZX1_BASE);
            return { "code": c, "celloMode": (off & 3), "hammondMode": ((((off) >>> 0) >>> (2)) & 3), "bassArticMode": ((((off) >>> 0) >>> (4)) & 3), "pluckTextureMode": ((((off) >>> 0) >>> (6)) & 3), "sectionStaging": ((((off) >>> 0) >>> (8)) & 3), "stereoRoomDepth": ((((off) >>> 0) >>> (10)) & 3) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L402 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeZx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < ZX1_BASE) || (c >= ZX1_LIMIT))) {
              throw new RangeError("packPatchHex expects ZX1 code in [57344..61439].");
            }
            var tag = crc16Zx1(c);
            return (((("ZX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L412 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= ZX1_BASE) && (w < ZX1_LIMIT)) && (crc16Zx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L419 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "ZX1");
            if ((clean.length !== 8)) {
              var d0 = encodeZx12(ZX_PRESETS_6[0].spec);
              var dec0 = decodeZx12(d0);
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
              var df = encodeZx12(ZX_PRESETS_6[0].spec);
              var decF = decodeZx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeZx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L455 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < ZX_PRESETS_6.length; i++) {
              if ((ZX_PRESETS_6[i].id === key)) {
                return ZX_PRESETS_6[i];
              }
            }
            return ZX_PRESETS_6[0];
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L466 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var hasPizz = hasAnyWordCiV3(s, ["pizz", "pizzicato"]);
            var hasQuartet = hasAnyWordCiV3(s, ["fourvoices", "ensemble", "doubled", "quartet"]);
            var hasCello = ((hasPizz || hasQuartet) || hasAnyWordCiV3(s, ["cello", "bowed", "strings"]));
            var hasHammond = hasAnyWordCiV3(s, ["hammond", "organ", "leslie", "drawbar"]);
            var hasDropBass = hasAnyWordCiV3(s, ["dropdirty", "gritty", "overdrive_bass"]);
            var hasPickBass = hasAnyWordCiV3(s, ["picked", "pickedclassic", "palm_muted_eighths", "plectrum"]);
            var hasBanjo = hasAnyWordCiV3(s, ["banjo", "twang"]);
            var hasChorusPick = hasAnyWordCiV3(s, ["chorus_pick", "hook_pick"]);
            var hasPalmPluck = hasAnyWordCiV3(s, ["palm_mutes", "pluck", "clean_chords"]);
            var code = encodeZx12({ "celloMode": (hasPizz ? 3 : (hasQuartet ? 2 : (hasCello ? 1 : 0))), "hammondMode": (hasHammond ? (hasAnyWordCiV3(s, ["hardchords", "riff"]) ? 3 : 2) : 1), "bassArticMode": (hasDropBass ? 3 : (hasPickBass ? 2 : 1)), "pluckTextureMode": (hasBanjo ? 3 : (hasChorusPick ? 2 : (hasPalmPluck ? 1 : 0))), "sectionStaging": ((hasQuartet || hasHammond) ? 2 : 1), "stereoRoomDepth": (hasQuartet ? 3 : (hasHammond ? 1 : 1)) });
            return { "zxCode12": code, "zxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeZx12(code) };
          }
          function planBarChamberCue(zxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L482 [= MESH] */
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var outroStage = String((ctx.outroStage || "none"));
            var introStage = String((ctx.introStage || "none"));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 2246822519))) >>> 0));
            if (((((cfg.celloMode === 0) && (cfg.hammondMode === 0)) && (cfg.bassArticMode === 0)) && (cfg.pluckTextureMode === 0))) {
              return { "active": false, "zxCode12": cfg.code, "useCello": false, "celloPizz": false, "useHammond": false, "leslieFast": false, "bassArtic": 0, "usePluck": false, "celloGainPct": 0, "hammondGainPct": 0, "pluckGainPct": 0, "pluckMask": 0 };
            }
            var isIntro = (secKind === "intro");
            var isVerse = ((secKind === "verse1") || (secKind === "verse2"));
            var isPre = (secKind === "prechorus");
            var isBridgeOrBreak = ((secKind === "bridge") || (secKind === "breakdown"));
            var isClimaxChorus = (((secKind === "chorus2") || (secKind === "chorus3")) || (secKind === "climax"));
            var isAnyChorus = (isLoud && (((secKind === "chorus1") || isClimaxChorus) || (secKind === "postchorus")));
            var isOutro = (secKind === "outro");
            var isChokeOutro = ((outroStage === "riff_breakdown_choke") || (outroStage === "syncopated_chug_tag"));
            var useCello = false;
            var celloPizz = false;
            if (((cfg.celloMode > 0) && (!isChokeOutro))) {
              if ((((introStage === "cello_noir_swell") || (outroStage === "chamber_cello_fade")) || (outroStage === "quiet_clean_deconstruct"))) {
                useCello = true;
              } else if ((((cfg.celloMode === 3) && isVerse) && (!isLoud))) {
                useCello = ((cfg.sectionStaging >= 2) || ((barIdx & 1) === 0));
                celloPizz = true;
              } else if (((isBridgeOrBreak || isOutro) || ((isIntro && (!isLoud)) && (cfg.sectionStaging >= 1)))) {
                useCello = true;
              } else if ((isClimaxChorus && (cfg.sectionStaging >= 1))) {
                useCello = true;
              } else if ((isAnyChorus && (cfg.sectionStaging >= 2))) {
                useCello = true;
              }
            }
            var useHammond = false;
            if (((cfg.hammondMode > 0) && (!isChokeOutro))) {
              if (((outroStage === "organ_tube_letring") || (outroStage === "pedal_drone_fade"))) {
                useHammond = true;
              } else if ((cfg.sectionStaging === 0)) {
                useHammond = (isBridgeOrBreak || isClimaxChorus);
              } else if ((cfg.sectionStaging === 1)) {
                useHammond = ((isClimaxChorus || (isBridgeOrBreak && isLoud)) || (isPre && ((barIdx & 1) === 1)));
              } else {
                useHammond = (((isAnyChorus || isBridgeOrBreak) || isPre) || (isOutro && (outroStage !== "quiet_clean_deconstruct")));
              }
            }
            var leslieFast = Boolean(((cfg.hammondMode >= 2) && (isLoud || isClimaxChorus)));
            var bassArtic = cfg.bassArticMode;
            if ((cfg.bassArticMode === 1)) {
              bassArtic = (isLoud ? 2 : 1);
            }
            var usePluck = false;
            if (((cfg.pluckTextureMode > 0) && (!isChokeOutro))) {
              if ((cfg.pluckTextureMode === 2)) {
                usePluck = (isAnyChorus || (isPre && (cfg.sectionStaging >= 2)));
              } else if ((cfg.pluckTextureMode === 3)) {
                usePluck = (((!isLoud) && (((isIntro || isVerse) || isBridgeOrBreak) || isOutro)) || ((cfg.sectionStaging >= 3) && isAnyChorus));
              } else {
                usePluck = ((!isLoud) && ((isVerse || isPre) || isBridgeOrBreak));
              }
            }
            var PLUCK_MASKS_8 = [149, 73, 165, 85];
            var pMask = PLUCK_MASKS_8[((((mix) >>> 0) >>> (3)) & 3)];
            if ((pulses > 8)) {
              pMask = (pMask | ((((pMask & 15)) | 0) << (8)));
            }
            return { "active": Boolean((((useCello || useHammond) || (bassArtic > 0)) || usePluck)), "zxCode12": cfg.code, "useCello": useCello, "celloPizz": celloPizz, "useHammond": useHammond, "leslieFast": leslieFast, "bassArtic": bassArtic, "usePluck": usePluck, "celloGainPct": (celloPizz ? 30 : (isLoud ? 26 : 32)), "hammondGainPct": (isLoud ? 25 : 22), "pluckGainPct": ((cfg.pluckTextureMode === 3) ? 26 : (isLoud ? 22 : 27)), "pluckMask": pMask };
          }
          function renderChamberCelloInt24(freqTenthsArr, durationMsIn, zxCodeIn, isPizzIn, gainBpsIn, seedU32In) {
            /* @dqf:L555 [= MESH] */
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var isPizz = Boolean(isPizzIn);
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9800);
            var waveTbl = ZX_CACHE.tables[(isPizz ? 1 : 0)];
            var maxVoices = (((cfg.celloMode === 1) && (!isPizz)) ? Math.min(2, nIn) : nIn);
            var incsL = new Int32Array(maxVoices);
            var incsR = new Int32Array(maxVoices);
            var phL = new Int32Array(maxVoices);
            var phR = new Int32Array(maxVoices);
            var panL = new Int32Array(maxVoices);
            var panR = new Int32Array(maxVoices);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 1357924681)) >>> 0);
            for (var v = 0; v < maxVoices; v++) {
              var srcIdx = (((cfg.celloMode === 1) && (nIn > 2)) ? ((nIn - maxVoices) + v) : v);
              var fT = Math.max(680, cleanZero(Math.trunc((freqTenthsArr[srcIdx] || 1470))));
              if (((cfg.celloMode === 1) && (!isPizz))) {
                var _wbCap_2 = 1048576, _wbCnt_2 = 0;
                while ((fT < 1450)) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  fT = (fT * 2);
                }
                var _wbCap_3 = 1048576, _wbCnt_3 = 0;
                while ((fT > 4400)) {
                  if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
              } else {
                if (((v === 0) && (fT >= 1460))) {
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
                var _wbCap_4 = 1048576, _wbCnt_4 = 0;
                while ((fT < 740)) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  fT = (fT * 2);
                }
                var _wbCap_5 = 1048576, _wbCnt_5 = 0;
                while ((fT > 3800)) {
                  if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
              }
              var baseInc = Math.max(16, truncDivV3((fT * 16777216), (SAMPLE_RATE * 10)));
              var spread = (((!isPizz) && (cfg.stereoRoomDepth >= 1)) ? Math.max(1, (((baseInc) >>> 0) >>> (10))) : 0);
              incsL[v] = (baseInc - spread);
              incsR[v] = (baseInc + spread);
              rng = prngPort.stepFwd(rng);
              phL[v] = (prngPort.ops.mixU32(rng) & 16777215);
              phR[v] = (((phL[v] + 4194304) + (v * 2097152)) & 16777215);
              var seatPan = ((maxVoices === 1) ? 0 : ((v === 0) ? (-240) : ((v === 1) ? 240 : ((v === 2) ? (-380) : 380))));
              panL[v] = (740 - seatPan);
              panR[v] = (740 + seatPan);
            }
            var bowAtkSamples = (isPizz ? cleanZero(Math.trunc(((SAMPLE_RATE * 4)) / 1000)) : Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 78)) / 1000))));
            var relSamples = (isPizz ? cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000)) : Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 90)) / 1000))));
            var env20 = 1048576;
            var bodySvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var bodySvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var bridgeSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var bridgeSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var dcAccL = 0;
            var dcAccR = 0;
            var vibPh = ((((rng) >>> 0) >>> (4)) & 16383);
            var vibInc = 18;
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var vibMod = (((!isPizz) && (i > bowAtkSamples)) ? cleanZero(Math.trunc((sin16384Q10(vibPh)) / 340)) : 0);
              vibPh = ((vibPh + vibInc) & 16383);
              var sumL = 0;
              var sumR = 0;
              for (var c = 0; c < maxVoices; c++) {
                var pL = ((((phL[c]) >>> 0) >>> (10)) & 16383);
                var pR = ((((phR[c]) >>> 0) >>> (10)) & 16383);
                var iL = (((pL) >>> 0) >>> (6));
                var fL = (pL & 63);
                var iR = (((pR) >>> 0) >>> (6));
                var fR = (pR & 63);
                var wL = (waveTbl[iL] + cleanZero(Math.trunc((((waveTbl[((iL + 1) & 255)] - waveTbl[iL]) * fL)) / 64)));
                var wR = (waveTbl[iR] + cleanZero(Math.trunc((((waveTbl[((iR + 1) & 255)] - waveTbl[iR]) * fR)) / 64)));
                sumL += ((((wL * panL[c])) | 0) >> (10));
                sumR += ((((wR * panR[c])) | 0) >> (10));
                phL[c] = (((phL[c] + incsL[c]) + vibMod) & 16777215);
                phR[c] = (((phR[c] + incsR[c]) + vibMod) & 16777215);
              }
              var normDiv = (960 + ((maxVoices - 1) * 460));
              var rawL = truncDivV3((sumL * 1024), normDiv);
              var rawR = truncDivV3((sumR * 1024), normDiv);
              stepSvfQ10(rawL, bodySvfL, 32, 540);
              stepSvfQ10(rawR, bodySvfR, 33, 540);
              stepSvfQ10(rawL, bridgeSvfL, (isPizz ? 92 : 126), 680);
              stepSvfQ10(rawR, bridgeSvfR, (isPizz ? 94 : 130), 680);
              var resL = (isPizz ? (((((bodySvfL.lp * 800)) | 0) >> (10)) + ((((bridgeSvfL.bp * 250)) | 0) >> (10))) : ((((((bodySvfL.lp * 680)) | 0) >> (10)) + ((((bodySvfL.bp * 240)) | 0) >> (10))) + ((((bridgeSvfL.bp * 210)) | 0) >> (10))));
              var resR = (isPizz ? (((((bodySvfR.lp * 800)) | 0) >> (10)) + ((((bridgeSvfR.bp * 250)) | 0) >> (10))) : ((((((bodySvfR.lp * 680)) | 0) >> (10)) + ((((bodySvfR.bp * 240)) | 0) >> (10))) + ((((bridgeSvfR.bp * 210)) | 0) >> (10))));
              if (isPizz) {
                env20 = Math.max(0, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 8900)))));
              } else {
                env20 = Math.max(262144, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 160000)))));
              }
              var atk10 = ((i < bowAtkSamples) ? truncDivV3((i * 1024), Math.max(1, bowAtkSamples)) : 1024);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = (((((((((((env20) | 0) >> (10)) * atk10)) | 0) >> (10)) * rel10)) | 0) >> (10));
              var dcL = stepDcBlockQ18(resL, dcAccL);
              var dcR = stepDcBlockQ18(resR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var shapedL = ((((dcL[0] * env10)) | 0) >> (10));
              var shapedR = ((((dcR[0] * env10)) | 0) >> (10));
              var outL = clampInt(cleanZero(Math.trunc((((shapedL * 6800) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((shapedR * 6800) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderHammondLeslieInt24(freqTenthsArr, durationMsIn, zxCodeIn, leslieFastIn, gainBpsIn, seedU32In) {
            /* @dqf:L675 [= MESH] */
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var gainBps = clampInt((gainBpsIn || 7200), 800, 9800);
            var b3Tbl = ZX_CACHE.tables[2];
            var incs = new Int32Array(nIn);
            var ph = new Int32Array(nIn);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 2049581733)) >>> 0);
            for (var v = 0; v < nIn; v++) {
              var fT = Math.max(800, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              var _wbCap_6 = 1048576, _wbCnt_6 = 0;
              while ((fT < 1650)) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                fT = (fT * 2);
              }
              var _wbCap_7 = 1048576, _wbCnt_7 = 0;
              while ((fT > 6400)) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              incs[v] = Math.max(16, truncDivV3((fT * 8388608), (SAMPLE_RATE * 10)));
              rng = prngPort.stepFwd(rng);
              ph[v] = (prngPort.ops.mixU32(rng) & 16777215);
            }
            var fastHorn = Boolean((leslieFastIn || (cfg.hammondMode >= 2)));
            var hornPh = ((((rng) >>> 0) >>> (5)) & 16383);
            var hornInc = (fastHorn ? 20 : 3);
            var clickEnv20 = ((cfg.hammondMode === 3) ? 820000 : 380000);
            var cabSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var cabSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var hornWoodLpL = 0;
            var hornWoodLpR = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var atkSamples = cleanZero(Math.trunc(((SAMPLE_RATE * 14)) / 1000));
            var relSamples = Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 46)) / 1000)));
            var noiseReg = (((rng | 1)) >>> 0);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var mono = 0;
              var doppler = (fastHorn ? cleanZero(Math.trunc((sin16384Q10(((hornPh + 4096) & 16383))) / 180)) : 0);
              for (var k = 0; k < nIn; k++) {
                var p14 = ((((ph[k]) >>> 0) >>> (10)) & 16383);
                var idx = (((p14) >>> 0) >>> (6));
                var fr = (p14 & 63);
                mono += (b3Tbl[idx] + cleanZero(Math.trunc((((b3Tbl[((idx + 1) & 255)] - b3Tbl[idx]) * fr)) / 64)));
                ph[k] = (((ph[k] + incs[k]) + doppler) & 16777215);
              }
              var normMono = truncDivV3((mono * 1024), (980 + ((nIn - 1) * 430)));
              if ((clickEnv20 > 2048)) {
                noiseReg = (noiseReg ^ (((noiseReg) | 0) << (13)));
                noiseReg = (noiseReg ^ (((noiseReg) >>> 0) >>> (17)));
                noiseReg = (noiseReg ^ (((noiseReg) | 0) << (5)));
                var clk = ((noiseReg & 1023) - 512);
                normMono += ((((clk * (((clickEnv20) | 0) >> (10)))) | 0) >> (11));
                clickEnv20 = Math.max(0, (clickEnv20 - Math.max(1, cleanZero(Math.trunc((clickEnv20) / 260)))));
              }
              var sat = normMono;
              if ((cfg.hammondMode === 3)) {
                var driven = cleanZero(Math.trunc(((normMono * 1680)) / 1024));
                sat = truncDivV3((driven * 1360), (980 + Math.abs(driven)));
              }
              var lfoL = sin16384Q10(hornPh);
              var lfoR = sin16384Q10(((hornPh + 4096) & 16383));
              hornPh = ((hornPh + hornInc) & 16383);
              var cutSwing = (fastHorn ? 32 : 12);
              var cutL = (144 + cleanZero(Math.trunc(((lfoL * cutSwing)) / 1024)));
              var cutR = (144 + cleanZero(Math.trunc(((lfoR * cutSwing)) / 1024)));
              stepSvfQ10(sat, cabSvfL, cutL, 730);
              stepSvfQ10(sat, cabSvfR, cutR, 730);
              var amSwing = (fastHorn ? 180 : 68);
              var amL = (848 + cleanZero(Math.trunc(((lfoL * amSwing)) / 1024)));
              var amR = (848 + cleanZero(Math.trunc(((lfoR * amSwing)) / 1024)));
              var rawRotL = (((((cabSvfL.lp + ((((cabSvfL.bp * 124)) | 0) >> (10))) * amL)) | 0) >> (10));
              var rawRotR = (((((cabSvfR.lp + ((((cabSvfR.bp * 124)) | 0) >> (10))) * amR)) | 0) >> (10));
              hornWoodLpL += (((((rawRotL - hornWoodLpL) * 390)) | 0) >> (10));
              hornWoodLpR += (((((rawRotR - hornWoodLpR) * 390)) | 0) >> (10));
              var rotL = hornWoodLpL;
              var rotR = hornWoodLpR;
              var dcL = stepDcBlockQ18(rotL, dcAccL);
              var dcR = stepDcBlockQ18(rotR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var atk10 = ((i < atkSamples) ? truncDivV3((i * 1024), Math.max(1, atkSamples)) : 1024);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = ((((atk10 * rel10)) | 0) >> (10));
              var shapedL = ((((dcL[0] * env10)) | 0) >> (10));
              var shapedR = ((((dcR[0] * env10)) | 0) >> (10));
              var outL = clampInt(cleanZero(Math.trunc((((shapedL * 6400) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((shapedR * 6400) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderPickedRockBassNoteInt24(freqTenthsIn, durationMsIn, articModeIn, gainBpsIn, seedU32In) {
            /* @dqf:L779 [= MESH] */
            var durMs = clampInt((durationMsIn || 240), 40, 4000);
            var nSamples = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var artic = clampInt(((articModeIn === undefined) ? 2 : articModeIn), 1, 3);
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9600);
            var fT = Math.max(360, cleanZero(Math.trunc((freqTenthsIn || 735))));
            var _wbCap_8 = 1048576, _wbCnt_8 = 0;
            while ((fT > 1480)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              fT = cleanZero(Math.trunc((fT) / 2));
            }
            var _wbCap_9 = 1048576, _wbCnt_9 = 0;
            while ((fT < 380)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              fT = (fT * 2);
            }
            var inc = Math.max(12, truncDivV3((fT * 16777216), (SAMPLE_RATE * 10)));
            var pickTbl = ZX_CACHE.tables[3];
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 1773991245)) >>> 0);
            var ph = (prngPort.ops.mixU32(rng) & 16777215);
            var noiseReg = (((rng | 1)) >>> 0);
            var env20 = 1048576;
            var pickClickEnv20 = 1048576;
            var subLp = 0;
            var clankSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var bodySvf = { "bp": 0, "lp": 0, "hp": 0 };
            var dcAcc = 0;
            var relSamples = Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 16)) / 1000)));
            var peak = 0;
            var envTau = ((artic === 1) ? 5600 : 26000);
            var clankFreqQ10 = ((artic === 1) ? 92 : ((artic === 3) ? 156 : 138));
            for (var i = 0; i < nSamples; i++) {
              var p14 = ((((ph) >>> 0) >>> (10)) & 16383);
              var idx = (((p14) >>> 0) >>> (6));
              var fr = (p14 & 63);
              var raw = (pickTbl[idx] + cleanZero(Math.trunc((((pickTbl[((idx + 1) & 255)] - pickTbl[idx]) * fr)) / 64)));
              ph = ((ph + inc) & 16777215);
              if ((pickClickEnv20 > 2048)) {
                noiseReg = (noiseReg ^ (((noiseReg) | 0) << (13)));
                noiseReg = (noiseReg ^ (((noiseReg) >>> 0) >>> (17)));
                noiseReg = (noiseReg ^ (((noiseReg) | 0) << (5)));
                var pNoise = ((noiseReg & 1023) - 512);
                raw += ((((pNoise * (((pickClickEnv20) | 0) >> (10)))) | 0) >> (((artic === 1) ? 11 : 10)));
                pickClickEnv20 = Math.max(0, (pickClickEnv20 - Math.max(1, cleanZero(Math.trunc((pickClickEnv20) / 165)))));
              }
              subLp += (((((raw - subLp) * 16)) | 0) >> (10));
              var midHigh = (raw - subLp);
              if ((artic === 3)) {
                var drvMid = cleanZero(Math.trunc(((midHigh * 2850)) / 1024));
                midHigh = truncDivV3((drvMid * 1340), (860 + Math.abs(drvMid)));
              } else if ((artic === 2)) {
                var drvPick = cleanZero(Math.trunc(((midHigh * 1720)) / 1024));
                midHigh = truncDivV3((drvPick * 1280), (940 + Math.abs(drvPick)));
              }
              stepSvfQ10(midHigh, bodySvf, 42, 420);
              stepSvfQ10(midHigh, clankSvf, clankFreqQ10, 390);
              var clankAmt = ((artic === 1) ? 300 : ((artic === 3) ? 520 : 460));
              var combined = ((((((subLp * 430)) | 0) >> (10)) + ((((bodySvf.bp * 560)) | 0) >> (10))) + ((((clankSvf.bp * clankAmt)) | 0) >> (10)));
              env20 = Math.max(0, (env20 - Math.max(1, truncDivV3(env20, envTau))));
              var atk10 = ((i < 48) ? cleanZero(Math.trunc(((i * 1024)) / 48)) : 1024);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = (((((((((((env20) | 0) >> (10)) * atk10)) | 0) >> (10)) * rel10)) | 0) >> (10));
              var dc = stepDcBlockQ18(combined, dcAcc);
              dcAcc = dc[1];
              var shaped = ((((dc[0] * env10)) | 0) >> (10));
              var outS = clampInt(cleanZero(Math.trunc((((shaped * 5900) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outS;
              pcmR[i] = outS;
              var mag = Math.abs(outS);
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderSyncopatedPluckBarInt24(freqTenthsArr, durationMsIn, pulsesIn, zxCodeIn, maskIn, gainBpsIn, seedU32In) {
            /* @dqf:L854 [= MESH] */
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 800), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var mode = (cfg.pluckTextureMode || 1);
            var pulses = clampInt((pulsesIn || 8), 2, 16);
            var pulseSamples = Math.max(384, truncDivV3(nSamples, pulses));
            var gainBps = clampInt((gainBpsIn || 7200), 800, 9600);
            var pluckTbl = ZX_CACHE.tables[4];
            var hitMask = ((maskIn && (maskIn > 0)) ? cleanZero(Math.trunc(maskIn)) : 149);
            var incs = new Int32Array(nIn);
            var ph = new Int32Array(nIn);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 991827365)) >>> 0);
            for (var v = 0; v < nIn; v++) {
              var fT = Math.max(1100, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              var _wbCap_10 = 1048576, _wbCnt_10 = 0;
              while ((fT < ((mode === 2) ? 2600 : 1800))) {
                if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                fT = (fT * 2);
              }
              var _wbCap_11 = 1048576, _wbCnt_11 = 0;
              while ((fT > 8800)) {
                if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              incs[v] = Math.max(20, truncDivV3((fT * 16777216), (SAMPLE_RATE * 10)));
              rng = prngPort.stepFwd(rng);
              ph[v] = (prngPort.ops.mixU32(rng) & 16777215);
            }
            var resSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var resSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var dcAccL = 0;
            var dcAccR = 0;
            var env20 = 0;
            var snapEnv20 = 0;
            var curSlot = (-1);
            var activeVoiceIdx = 0;
            var tauDecay = ((mode === 3) ? 4100 : ((mode === 1) ? 13500 : 10200));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = Math.min((pulses - 1), truncDivV3(i, pulseSamples));
              if ((slot !== curSlot)) {
                curSlot = slot;
                var fires = ((mode === 2) ? true : (((((hitMask) >>> 0) >>> (slot)) & 1) === 1));
                if (fires) {
                  env20 = 1048576;
                  snapEnv20 = 1048576;
                  activeVoiceIdx = ((slot + (rng & 3)) % nIn);
                }
              }
              if ((env20 <= 512)) {
                pcmL[i] = 0;
                pcmR[i] = 0;
                continue;
              }
              var sigL = 0;
              var sigR = 0;
              if (((mode === 2) || (mode === 3))) {
                var vIdx = activeVoiceIdx;
                var p14 = ((((ph[vIdx]) >>> 0) >>> (10)) & 16383);
                var idx = (((p14) >>> 0) >>> (6));
                var fr = (p14 & 63);
                var w = (pluckTbl[idx] + cleanZero(Math.trunc((((pluckTbl[((idx + 1) & 255)] - pluckTbl[idx]) * fr)) / 64)));
                ph[vIdx] = ((ph[vIdx] + incs[vIdx]) & 16777215);
                var panAlt = (((curSlot & 1) === 0) ? 180 : (-180));
                sigL = ((((w * (740 + panAlt))) | 0) >> (10));
                sigR = ((((w * (740 - panAlt))) | 0) >> (10));
              } else {
                var acc = 0;
                for (var c = 0; c < nIn; c++) {
                  var pc = ((((ph[c]) >>> 0) >>> (10)) & 16383);
                  var ic = (((pc) >>> 0) >>> (6));
                  var fc = (pc & 63);
                  acc += (pluckTbl[ic] + cleanZero(Math.trunc((((pluckTbl[((ic + 1) & 255)] - pluckTbl[ic]) * fc)) / 64)));
                  ph[c] = ((ph[c] + incs[c]) & 16777215);
                }
                var normC = truncDivV3((acc * 1024), (980 + ((nIn - 1) * 440)));
                sigL = ((((normC * 820)) | 0) >> (10));
                sigR = ((((normC * 680)) | 0) >> (10));
              }
              var cutQ10 = ((mode === 3) ? (82 + (((((((snapEnv20) | 0) >> (10)) * 110)) | 0) >> (10))) : ((mode === 1) ? (64 + (((((((snapEnv20) | 0) >> (10)) * 96)) | 0) >> (10))) : 180));
              stepSvfQ10(sigL, resSvfL, cutQ10, ((mode === 3) ? 280 : 420));
              stepSvfQ10(sigR, resSvfR, (cutQ10 + 3), ((mode === 3) ? 280 : 420));
              var bodyL = ((mode === 3) ? (resSvfL.bp + ((((resSvfL.lp * 420)) | 0) >> (10))) : (resSvfL.lp + ((((resSvfL.bp * 320)) | 0) >> (10))));
              var bodyR = ((mode === 3) ? (resSvfR.bp + ((((resSvfR.lp * 420)) | 0) >> (10))) : (resSvfR.lp + ((((resSvfR.bp * 320)) | 0) >> (10))));
              env20 = Math.max(0, (env20 - Math.max(1, truncDivV3(env20, tauDecay))));
              snapEnv20 = Math.max(0, (snapEnv20 - Math.max(1, cleanZero(Math.trunc((snapEnv20) / 1200)))));
              var dcL = stepDcBlockQ18(bodyL, dcAccL);
              var dcR = stepDcBlockQ18(bodyR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var env10 = (((env20) | 0) >> (10));
              var shapedL = ((((dcL[0] * env10)) | 0) >> (10));
              var shapedR = ((((dcR[0] * env10)) | 0) >> (10));
              var outL = clampInt(cleanZero(Math.trunc((((shapedL * 6400) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((shapedR * 6400) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeZx12OrHex(codeOrHex) {
            /* @dqf:L963 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeZx12(codeOrHex);
          }
          ZX_CACHE.tables = [buildChamberWaveTable256(0), buildChamberWaveTable256(1), buildChamberWaveTable256(2), buildChamberWaveTable256(3), buildChamberWaveTable256(4)];
          function verifyCompiledBrick() {
            for (var c = ZX1_BASE; c < ZX1_LIMIT; c++) {
              var dec = decodeZx12(c);
              if (!((!((dec.code !== c) || (encodeZx12(dec) !== c))))) return false;
            }
            var refCode = encodeZx12(ZX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("ZX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("WillowCreek Aquamarine StarsAndPaisley Moonshine Mustang cello_pizz hammond pickedclassic banjo");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["willowcreek", "aquamarine", "starsandpaisley", "moonshine", "mustang"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var cueA = planBarChamberCue(refCode, { "barIdx": 0, "secKind": "verse1", "loud": false, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarChamberCue(refCode, { "barIdx": 0, "secKind": "verse1", "loud": false, "pulses": 8 }, cur);
              if ((cueB.pluckMask !== cueA.pluckMask)) {
                diverged = true;
              }
            }
            var pcmCello = renderChamberCelloInt24([1470, 1838, 2205], 220, refCode, false, 7400, s0);
            var pcmB3 = renderHammondLeslieInt24([1470, 1838, 2205], 220, encodeZx12(ZX_PRESETS_6[2].spec), true, 7200, s1);
            var pcmBass = renderPickedRockBassNoteInt24(735, 180, 2, 7400, s0);
            var pcmPluck = renderSyncopatedPluckBarInt24([1470, 2205, 2940], 220, 4, encodeZx12(ZX_PRESETS_6[3].spec), 149, 7200, s0);
            if (!((!(((!pcmCello) || (pcmCello.peak <= 50000)) || (pcmCello.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmB3) || (pcmB3.peak <= 50000)) || (pcmB3.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmBass) || (pcmBass.peak <= 50000)) || (pcmBass.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmPluck) || (pcmPluck.peak <= 50000)) || (pcmPluck.peak > INT24_MAX))))) return false;
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            ZX1_BASE: ZX1_BASE,
            ZX1_SPAN: ZX1_SPAN,
            ZX_PRESETS_6: ZX_PRESETS_6,
            encodeZx12: encodeZx12,
            decodeZx12: decodeZx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarChamberCue: planBarChamberCue,
            renderChamberCelloInt24: renderChamberCelloInt24,
            renderHammondLeslieInt24: renderHammondLeslieInt24,
            renderPickedRockBassNoteInt24: renderPickedRockBassNoteInt24,
            renderSyncopatedPluckBarInt24: renderSyncopatedPluckBarInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeZx12,
            decode: decodeZx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_chamber_palette);
    })();

    return DQF;
  }

  install_music_chamber_palette._dqfInstallId = "install_music_chamber_palette";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_chamber_palette);
  }
  if (root && root.DQF) {
    root.DQF.install_music_chamber_palette = install_music_chamber_palette;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_chamber_palette: install_music_chamber_palette };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
