/* @dqf-generated-from src/dqf/music_acoustic_unplugged.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_acoustic_unplugged.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_acoustic_unplugged.cart.dqf
 * Bricks (1): dqf.acoustic_unplugged
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_acoustic_unplugged(DQF) {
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
        id: "dqf.acoustic_unplugged",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        optional: ["dqf.music_core"],
        legacyAlias: "acousticUnplugged",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit YX1 Acoustic Unplugged & Dynamic Contrast Brick (53248..57343): synthesizes dual-chamber 104 Hz Helmholtz + 218 Hz Sitka spruce acoustic dreadnought strums, chuggy open-5ths rock acoustic, fingerpicked steel, nylon bell harmonics, 12-string 2:1 octave jangle, felt noir soft piano, and wide 3781 bps mosh-pit chug contrast.",
          in: "12-bit YX1 spec {unpluggedRole, acousticBody, jangleAndCourse, noirKeysBlend, heavyContrastMode, micWoodAir} or bar synthesis request",
          out: "Bijective YX1 integer [53248..57343], 32-bit 1-bit self-healing YX1 hex, zero-echo scrubbed instrument essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
          title: "12-Bit Acoustic Unplugged Dreadnought, Felt-Noir Piano, Jangle & Mosh-Pit Contrast Cartridge (YX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "YX1", "base": 53248, "span": 4096, "fields": [["unpluggedRole", 2], ["acousticBody", 2], ["jangleAndCourse", 2], ["noirKeysBlend", 2], ["heavyContrastMode", 2], ["micWoodAir", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeYx12 (CLASS-17), maintain 4096-state bijection across [53248..57343], and repair all 32/32 MSB-first 1-bit YX1 flips.", "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01), stage Q10 shifts pairwise (CLASS-01), use Q20 tails (CLASS-02), and lift 12-string octave courses strictly via 2:1 integer doubling (CLASS-23)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "YX1 Acoustic Unplugged, Felt Noir & Moshpit Contrast", "patchPrefix": "YX1", "controls": [{"key": "unpluggedRole", "label": "Unplugged Section Role", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off (All-Electric Band)"], [1, "1 - Intro & Breakdown Acoustic -> Slam"], [2, "2 - Acoustic Verse & Bridge -> Chorus"], [3, "3 - Full Unplugged Session"]]}, {"key": "acousticBody", "label": "Acoustic Wood & Pick", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Sitka Dreadnought Strum"], [1, "1 - Chuggy Open-5ths Acoustic"], [2, "2 - Fingerpicked Wildflowers"], [3, "3 - Warm Nylon & Bell Harmonics"]]}, {"key": "jangleAndCourse", "label": "Jangle & 12-String", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Pure 6-String"], [1, "1 - Jangly Bronze Chime"], [2, "2 - 12-String 2:1 Octave Shimmer"], [3, "3 - Double-Track Stereo Acoustic"]]}, {"key": "noirKeysBlend", "label": "Felt Noir Soft Piano", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Subtle Intro/Bridge Felt Piano"], [2, "2 - Soft Felt Cushion"], [3, "3 - Noir Piano + Acoustic Duet"]]}, {"key": "heavyContrastMode", "label": "Loud Chorus & Moshpit", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Smooth KX1 Chorus"], [1, "1 - Quiet->Loud Wall Slam"], [2, "2 - +Mosh-Pit Wide Chugs (3781 bps)"], [3, "3 - Max Unplugged-to-Moshpit Arc"]]}, {"key": "micWoodAir", "label": "Soundhole & Tape Air", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Dry Close-Mic"], [1, "1 - Soundhole + Neck Stereo"], [2, "2 - Warm Slowcore Tape"], [3, "3 - Live Unplugged Room"]]}]},
        datum: function () { return {"unpluggedRole": 1, "acousticBody": 0, "jangleAndCourse": 1, "noirKeysBlend": 1, "heavyContrastMode": 1, "micWoodAir": 1}; },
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
          var YX1_BASE = 53248;
          var YX1_SPAN = 4096;
          var YX1_LIMIT = 57344;
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var BODY_FIR128_SITKA_DREAD_Q14 = [2540, 1520, 1049, 814, 677, 583, 505, 435, 368, -416, -187, -111, -97, -107, -122, -136, -146, -150, -149, -143, -132, -117, -98, 767, 451, 319, 265, 244, 236, 231, 226, 220, 212, 201, 188, 173, 156, 137, 117, 95, 73, -544, -327, -239, -204, -192, -189, -187, -186, -184, -180, -175, -169, -162, -154, -145, -136, -127, -117, -108, -100, -91, -84, -77, -70, -65, -60, 378, 207, 128, 90, 68, 52, 39, 27, 15, 4, -7, -17, -26, -34, -41, -47, -51, -53, -54, -53, -51, -48, -44, -38, -32, -25, -18, -283, -166, -108, -76, -55, -39, -25, -14, -3, 5, 13, 18, 23, 25, 26, 25, 23, 19, 13, 7, 0, -6, -12, -17, -21, -23, -25, -25, -24, -21, -18, -13, -7, 0];
          var YX_PRESETS_6 = [{"id": "intro_unplugged_slam", "label": "Intro & Breakdown Sitka Dreadnought -> Electric Chorus Slam (Default)", "spec": {"unpluggedRole": 1, "acousticBody": 0, "jangleAndCourse": 1, "noirKeysBlend": 0, "heavyContrastMode": 1, "micWoodAir": 1}}, {"id": "grunge_chuggy_5ths_arc", "label": "90s Grunge Chuggy Open-5ths Acoustic Verse -> Wide Mosh-Pit & Fuzz Chorus Slam", "spec": {"unpluggedRole": 2, "acousticBody": 1, "jangleAndCourse": 3, "noirKeysBlend": 0, "heavyContrastMode": 3, "micWoodAir": 1}}, {"id": "wildflowers_12string_jangle", "label": "Fingerpicked Steel & 12-String Octave Jangle Verse + Soft Felt Piano Bridge", "spec": {"unpluggedRole": 2, "acousticBody": 2, "jangleAndCourse": 2, "noirKeysBlend": 2, "heavyContrastMode": 1, "micWoodAir": 1}}, {"id": "nylon_harmonics_noir_duet", "label": "Warm Nylon Arpeggiated Harmonics & Felt Noir Soft Piano Duet", "spec": {"unpluggedRole": 3, "acousticBody": 3, "jangleAndCourse": 0, "noirKeysBlend": 3, "heavyContrastMode": 0, "micWoodAir": 2}}, {"id": "unplugged_live_session", "label": "Full Unplugged Live Wood Room Session (Double-Tracked Sitka Dreadnought + Felt Piano)", "spec": {"unpluggedRole": 3, "acousticBody": 0, "jangleAndCourse": 3, "noirKeysBlend": 2, "heavyContrastMode": 0, "micWoodAir": 3}}, {"id": "all_electric_bypass", "label": "Off \u2014 All-Electric Guitar Band (Zero Acoustic / Felt-Piano Substitution)", "spec": {"unpluggedRole": 0, "acousticBody": 0, "jangleAndCourse": 0, "noirKeysBlend": 0, "heavyContrastMode": 0, "micWoodAir": 0}}];
          var YX_CACHE = {"waves": null};
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L335 [= MESH] */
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
            /* @dqf:L351 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L356 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L380 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L391 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function sin256Q10(idx256) {
            /* @dqf:L397 [= MESH] */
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
            /* @dqf:L414 [= MESH] */
            var p = (ph14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var y0 = sin256Q10(idx);
            var y1 = sin256Q10(((idx + 1) & 255));
            return cleanZero((y0 + cleanZero(Math.trunc((((y1 - y0) * frac)) / 64))));
          }
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
            /* @dqf:L424 [= MESH] */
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
          function stepDcBlockQ18(sigIn, accQ18In) {
            /* @dqf:L440 [= MESH] */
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
          function crc16Yx1(word16) {
            /* @dqf:L454 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 57941) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L468 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function buildStringWaveTable256(modeIdx, prngOps) {
            /* @dqf:L474 [= MESH] */
            var tbl = new Int32Array(256);
            var raw = new Int32Array(256);
            var sumDC = 0;
            var h1 = ((modeIdx === 3) ? 690 : ((modeIdx === 2) ? 620 : 480));
            var h2 = ((modeIdx === 3) ? 280 : ((modeIdx === 2) ? 410 : 350));
            var h3 = ((modeIdx === 3) ? 120 : ((modeIdx === 2) ? 170 : 275));
            var h4 = ((modeIdx === 3) ? 42 : ((modeIdx === 2) ? 240 : 210));
            var h5 = ((modeIdx === 3) ? 14 : ((modeIdx === 2) ? 56 : 165));
            var h6 = ((modeIdx === 3) ? 4 : ((modeIdx === 2) ? 32 : ((modeIdx === 1) ? 140 : 120)));
            var h7 = ((modeIdx === 3) ? 0 : ((modeIdx === 1) ? 110 : 88));
            var h8 = ((modeIdx === 3) ? 0 : ((modeIdx === 1) ? 84 : 62));
            var norm = ((modeIdx === 3) ? 1120 : ((modeIdx === 2) ? 1360 : 1460));
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = truncDivV3(((((((((sin16384Q10(p) * h1) + (sin16384Q10(((p * 2) & 16383)) * h2)) + (sin16384Q10(((p * 3) & 16383)) * h3)) + (sin16384Q10(((p * 4) & 16383)) * h4)) + (sin16384Q10(((p * 5) & 16383)) * h5)) + (sin16384Q10(((p * 6) & 16383)) * h6)) + (sin16384Q10(((p * 7) & 16383)) * h7)) + (sin16384Q10(((p * 8) & 16383)) * h8)), norm);
              if ((((modeIdx !== 3) && prngPort.ops) && ((typeof (prngPort.ops.weyl2378)) === "function"))) {
                var jit = truncDivV3((prngPort.ops.weyl2378((197 + (modeIdx * 67)), m) - 1189), ((modeIdx === 2) ? 48 : 26));
                sig += jit;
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
          function stepBodyFir128Q14(xIn, ring256, ptrIn) {
            /* @dqf:L505 [= MESH] */
            var p = ((ptrIn - 1) & 127);
            ring256[p] = xIn;
            ring256[(p + 128)] = xIn;
            var taps = BODY_FIR128_SITKA_DREAD_Q14;
            var acc = 0;
            for (var k = 0; k < 128; k += 8) {
              var rk = (p + k);
              acc += ((((((((ring256[rk] * taps[k]) + (ring256[(rk + 1)] * taps[(k + 1)])) + (ring256[(rk + 2)] * taps[(k + 2)])) + (ring256[(rk + 3)] * taps[(k + 3)])) + (ring256[(rk + 4)] * taps[(k + 4)])) + (ring256[(rk + 5)] * taps[(k + 5)])) + (ring256[(rk + 6)] * taps[(k + 6)])) + (ring256[(rk + 7)] * taps[(k + 7)]));
            }
            return [cleanZero(Math.trunc((acc) / 10240)), p];
          }
          function encodeYx12(specIn) {
            /* @dqf:L519 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= YX1_BASE)) && (specIn < YX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var ur = clampInt(((s.unpluggedRole === undefined) ? 1 : s.unpluggedRole), 0, 3);
            var ab = clampInt(((s.acousticBody === undefined) ? 0 : s.acousticBody), 0, 3);
            var jc = clampInt(((s.jangleAndCourse === undefined) ? 1 : s.jangleAndCourse), 0, 3);
            var nk = clampInt(((s.noirKeysBlend === undefined) ? 1 : s.noirKeysBlend), 0, 3);
            var hc = clampInt(((s.heavyContrastMode === undefined) ? 1 : s.heavyContrastMode), 0, 3);
            var mw = clampInt(((s.micWoodAir === undefined) ? 1 : s.micWoodAir), 0, 3);
            var off12 = ((((((ur & 3) | ((((ab & 3)) | 0) << (2))) | ((((jc & 3)) | 0) << (4))) | ((((nk & 3)) | 0) << (6))) | ((((hc & 3)) | 0) << (8))) | ((((mw & 3)) | 0) << (10)));
            return (YX1_BASE + off12);
          }
          function decodeYx12(codeIn) {
            /* @dqf:L535 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("YX1 descriptor out of [53248..57343] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < YX1_BASE) || (c >= YX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("YX1 descriptor out of [53248..57343] range: " + c));
            }
            var off = (c - YX1_BASE);
            return { "code": c, "unpluggedRole": (off & 3), "acousticBody": ((((off) >>> 0) >>> (2)) & 3), "jangleAndCourse": ((((off) >>> 0) >>> (4)) & 3), "noirKeysBlend": ((((off) >>> 0) >>> (6)) & 3), "heavyContrastMode": ((((off) >>> 0) >>> (8)) & 3), "micWoodAir": ((((off) >>> 0) >>> (10)) & 3) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L548 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeYx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < YX1_BASE) || (c >= YX1_LIMIT))) {
              throw new RangeError("packPatchHex expects YX1 code in [53248..57343].");
            }
            var tag = crc16Yx1(c);
            return (((("YX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L558 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= YX1_BASE) && (w < YX1_LIMIT)) && (crc16Yx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L565 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "YX1");
            if ((clean.length !== 8)) {
              var d0 = encodeYx12(YX_PRESETS_6[0].spec);
              var dec0 = decodeYx12(d0);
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
              var df = encodeYx12(YX_PRESETS_6[0].spec);
              var decF = decodeYx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeYx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L601 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < YX_PRESETS_6.length; i++) {
              if ((YX_PRESETS_6[i].id === key)) {
                return YX_PRESETS_6[i];
              }
            }
            return YX_PRESETS_6[0];
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L612 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var isChug5 = hasAnyWordCiV3(s, ["chuggy", "open5ths", "5ths", "power"]);
            var isFinger = hasAnyWordCiV3(s, ["wildflowers", "picking", "fingerstyle", "finger"]);
            var isNylon = hasAnyWordCiV3(s, ["nylon", "harmonic", "harmonics"]);
            var isJangle = hasAnyWordCiV3(s, ["jangly", "12string", "indie", "chime"]);
            var isNoir = hasAnyWordCiV3(s, ["noir", "soft_piano", "felt"]);
            var isMosh = hasAnyWordCiV3(s, ["moshpit", "mosh", "cityofchaos"]);
            var code = encodeYx12({ "unpluggedRole": ((isNylon && isNoir) ? 3 : ((isChug5 || isFinger) ? 2 : 1)), "acousticBody": (isNylon ? 3 : (isFinger ? 2 : (isChug5 ? 1 : 0))), "jangleAndCourse": (isJangle ? 2 : (isChug5 ? 3 : 1)), "noirKeysBlend": (isNoir ? 3 : 1), "heavyContrastMode": (isMosh ? 3 : 1), "micWoodAir": (hasAnyWordCiV3(s, ["slowcore", "tape"]) ? 2 : 1) });
            return { "yxCode12": code, "yxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeYx12(code) };
          }
          function planBarUnpluggedCue(yxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L625 [= MESH] */
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var isEnd = Boolean(ctx.isSectionEnd);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 1597334677))) >>> 0));
            if ((((cfg.unpluggedRole === 0) && (cfg.heavyContrastMode < 2)) && (cfg.noirKeysBlend === 0))) {
              return { "active": false, "yxCode12": cfg.code, "useAcoustic": false, "replaceElectricRhythm": false, "useFeltPiano": false, "useMoshpitChug": false, "acousticGainPct": 0, "pianoGainPct": 0, "moshGainPct": 0, "strumPatternMask": 0 };
            }
            var isIntroOrOutQuiet = ((!isLoud) && (((secKind === "intro") || (secKind === "breakdown")) || (secKind === "outro")));
            var isQuietVerseOrBridge = ((!isLoud) && ((((secKind === "verse1") || (secKind === "verse2")) || (secKind === "bridge")) || (secKind === "prechorus")));
            var useAcoustic = false;
            if ((cfg.unpluggedRole === 1)) {
              useAcoustic = isIntroOrOutQuiet;
            } else if ((cfg.unpluggedRole === 2)) {
              useAcoustic = Boolean((isIntroOrOutQuiet || isQuietVerseOrBridge));
            } else if ((cfg.unpluggedRole === 3)) {
              useAcoustic = true;
            }
            var replaceElectricRhythm = Boolean((useAcoustic && ((!isLoud) || (cfg.unpluggedRole === 3))));
            var useFeltPiano = false;
            if ((cfg.noirKeysBlend === 1)) {
              useFeltPiano = Boolean(((!isLoud) && ((((secKind === "intro") || (secKind === "bridge")) || (secKind === "breakdown")) || (secKind === "outro"))));
            } else if ((cfg.noirKeysBlend === 2)) {
              useFeltPiano = Boolean(((!isLoud) || (cfg.unpluggedRole === 3)));
            } else if ((cfg.noirKeysBlend === 3)) {
              useFeltPiano = Boolean((((!isLoud) || (secKind === "bridge")) || (cfg.unpluggedRole === 3)));
            }
            var useMoshpitChug = Boolean((((cfg.unpluggedRole !== 3) && (cfg.heavyContrastMode >= 2)) && (((isLoud && ((secKind === "breakdown") || (secKind === "bridge"))) || ((secKind === "prechorus") && isEnd)) || (((cfg.heavyContrastMode === 3) && isLoud) && ((barIdx & 3) === 0)))));
            var maxP = Math.min(16, pulses);
            var strumMask = 0;
            var chugMask = 0;
            if ((cfg.acousticBody === 1)) {
              var midB = Math.max(2, cleanZero(Math.trunc((maxP) / 2)));
              strumMask = (1 | (((1) | 0) << (midB)));
              if (((((((mix) >>> 0) >>> (2)) & 1) === 1) && (maxP >= 7))) {
                strumMask = (strumMask | (((1) | 0) << ((maxP - 2))));
              }
              for (var cp = 0; cp < maxP; cp++) {
                if ((((((strumMask) >>> 0) >>> (cp)) & 1) === 0)) {
                  chugMask = (chugMask | (((1) | 0) << (cp)));
                }
              }
            } else if (((cfg.acousticBody === 2) || (cfg.acousticBody === 3))) {
              for (var fp = 0; fp < maxP; fp++) {
                strumMask = (strumMask | (((1) | 0) << (fp)));
              }
            } else {
              strumMask = ((1 | (((1) | 0) << (2))) | (((1) | 0) << (3)));
              if ((maxP >= 6)) {
                strumMask = (strumMask | (((1) | 0) << (5)));
              }
              if ((maxP >= 8)) {
                strumMask = (strumMask | ((((((mix) >>> 0) >>> (4)) & 1) === 1) ? ((((1) | 0) << (6)) | (((1) | 0) << (7))) : (((1) | 0) << (6))));
              }
            }
            var acousticGainPct = (useAcoustic ? (replaceElectricRhythm ? 46 : 30) : 0);
            var pianoGainPct = (useFeltPiano ? ((cfg.noirKeysBlend === 3) ? 34 : ((cfg.noirKeysBlend === 2) ? 24 : 18)) : 0);
            var moshGainPct = (useMoshpitChug ? ((cfg.heavyContrastMode === 3) ? 44 : 36) : 0);
            return { "active": Boolean(((useAcoustic || useFeltPiano) || useMoshpitChug)), "yxCode12": cfg.code, "useAcoustic": useAcoustic, "replaceElectricRhythm": replaceElectricRhythm, "useFeltPiano": useFeltPiano, "useMoshpitChug": useMoshpitChug, "acousticBody": cfg.acousticBody, "jangleAndCourse": cfg.jangleAndCourse, "micWoodAir": cfg.micWoodAir, "pulses": maxP, "strumPatternMask": strumMask, "chugPatternMask": chugMask, "rakeJitterIdx": ((((mix) >>> 0) >>> (7)) & 7), "acousticGainPct": acousticGainPct, "pianoGainPct": pianoGainPct, "moshGainPct": moshGainPct };
          }
          function exciteDispersivePluckRingInto(ringArr, wPtrIn, dLen, pluckRatio10, ampQ10, smoothPasses, texGain, seedIn) {
            /* @dqf:L691 [= MESH] */
            var pNode = clampInt(((((dLen * pluckRatio10)) | 0) >> (10)), 2, Math.max(3, (dLen - 2)));
            var remLen = Math.max(1, (dLen - pNode));
            var rng = (((seedIn || 2654435769)) >>> 0);
            var baseIdx = (((wPtrIn - dLen) + 1024) & 1023);
            var sum0 = 0;
            for (var k = 0; k < dLen; k++) {
              var idx = ((baseIdx + k) & 1023);
              var tri = (((k < pNode) ? truncDivV3(((k * 2) * ampQ10), pNode) : truncDivV3((((dLen - k) * 2) * ampQ10), remLen)) - ampQ10);
              var tex = 0;
              if ((texGain > 0)) {
                var wVal = (prngPort.ops.weyl2378(197, ((k + cleanZero(Math.trunc((rng & 255)))) % 2378)) - 1189);
                tex = cleanZero(Math.trunc(((wVal * texGain)) / 1189));
              }
              var blended = ((((((ringArr[idx] * 384)) | 0) >> (10)) + tri) + tex);
              ringArr[idx] = blended;
              sum0 += blended;
            }
            var dc0 = truncDivV3(sum0, dLen);
            for (var m = 0; m < dLen; m++) {
              var idxM = ((baseIdx + m) & 1023);
              ringArr[idxM] = (ringArr[idxM] - dc0);
            }
            for (var passIdx = 0; passIdx < smoothPasses; passIdx++) {
              var first0 = ringArr[baseIdx];
              var prevVal = ringArr[(((wPtrIn - 1) + 1024) & 1023)];
              for (var s = 0; s < dLen; s++) {
                var idxS = ((baseIdx + s) & 1023);
                var nxtVal = (((s + 1) < dLen) ? ringArr[(((baseIdx + s) + 1) & 1023)] : first0);
                var curVal = ringArr[idxS];
                ringArr[idxS] = cleanZero(Math.trunc(((((5858 * curVal) + (2426 * prevVal)) + (1716 * nxtVal))) / 10000));
                prevVal = curVal;
              }
            }
            ringArr[(((baseIdx - 1) + 1024) & 1023)] = ringArr[(((wPtrIn - 1) + 1024) & 1023)];
            return ringArr;
          }
          function renderAcousticCueInt24(freqTenthsArr, durationMsIn, yxCodeIn, barCueIn, gainBpsIn, seedU32In) {
            /* @dqf:L730 [= MESH] */
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 800), 80, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(5, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var cue = (barCueIn || null);
            var bodyMode = ((cue && (cue.acousticBody !== undefined)) ? clampInt(cue.acousticBody, 0, 3) : cfg.acousticBody);
            var jangle = ((cue && (cue.jangleAndCourse !== undefined)) ? clampInt(cue.jangleAndCourse, 0, 3) : cfg.jangleAndCourse);
            var airMode = ((cue && (cue.micWoodAir !== undefined)) ? clampInt(cue.micWoodAir, 0, 3) : cfg.micWoodAir);
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var strFreqs = [];
            var strIsOctCourse = [];
            for (var si = 0; si < nIn; si++) {
              var fT = Math.max(550, cleanZero(Math.trunc((freqTenthsArr[si] || 1470))));
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((fT > 6800)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              strFreqs.push(fT);
              strIsOctCourse.push(0);
              if ((((jangle === 2) && (si < 2)) && ((fT * 2) <= 11200))) {
                strFreqs.push((fT * 2));
                strIsOctCourse.push(1);
              }
            }
            var nV = strFreqs.length;
            var RING_LEN = 1024;
            var RING_MASK = 1023;
            var ringsL = [];
            var ringsR = ((jangle === 3) ? [] : null);
            var dLenL = new Int32Array(nV);
            var dLenR = new Int32Array(nV);
            var apCoeffL = new Int32Array(nV);
            var apCoeffR = new Int32Array(nV);
            var apPrevInL = new Int32Array(nV);
            var apPrevOutL = new Int32Array(nV);
            var apPrevInR = new Int32Array(nV);
            var apPrevOutR = new Int32Array(nV);
            var wPtrL = new Int32Array(nV);
            var wPtrR = new Int32Array(nV);
            var strActive = new Int32Array(nV);
            var strOnset = new Int32Array(nV);
            var strVel10 = new Int32Array(nV);
            var strBeta10 = new Int32Array(nV);
            var strGain14 = new Int32Array(nV);
            var panL = new Int32Array(nV);
            var panR = new Int32Array(nV);
            var baseBeta = ((bodyMode === 3) ? 196 : ((bodyMode === 2) ? 132 : ((bodyMode === 1) ? 140 : 118)));
            var openTau = ((bodyMode === 3) ? 42000 : ((bodyMode === 2) ? 54000 : 46000));
            var pulses = ((cue && cue.pulses) ? clampInt(cue.pulses, 1, 16) : 8);
            var pulseSamples = (((cue && cue.pulseMs) && (cue.pulseMs > 0)) ? Math.max(512, cleanZero(Math.trunc(((SAMPLE_RATE * cleanZero(Math.trunc(cue.pulseMs)))) / 1000))) : Math.max(512, truncDivV3(nSamples, pulses)));
            var strumMask = ((cue && cue.strumPatternMask) ? cue.strumPatternMask : 65535);
            var chugMask = ((cue && cue.chugPatternMask) ? cue.chugPatternMask : 0);
            var rakeBase = ((bodyMode === 3) ? 620 : ((bodyMode === 1) ? 340 : 560));
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ (((cfg.code * 40503)) >>> 0))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            for (var vi = 0; vi < nV; vi++) {
              var fTv = strFreqs[vi];
              var perQ10 = clampInt(truncDivV3((((SAMPLE_RATE * 10) * 1024) + cleanZero(Math.trunc((fTv) / 2))), fTv), 8192, 960000);
              var dIntL = clampInt(cleanZero(Math.trunc(((perQ10 - 512)) / 1024)), 7, 940);
              var deltaL10 = clampInt((perQ10 - (dIntL * 1024)), 512, 1535);
              dLenL[vi] = dIntL;
              apCoeffL[vi] = truncDivV3(((1024 - deltaL10) * 1024), (1024 + deltaL10));
              var perRQ10 = ((jangle === 3) ? (perQ10 + Math.max(2, cleanZero(Math.trunc((perQ10) / 820)))) : perQ10);
              var dIntR = clampInt(cleanZero(Math.trunc(((perRQ10 - 512)) / 1024)), 7, 940);
              var deltaR10 = clampInt((perRQ10 - (dIntR * 1024)), 512, 1535);
              dLenR[vi] = dIntR;
              apCoeffR[vi] = truncDivV3(((1024 - deltaR10) * 1024), (1024 + deltaR10));
              ringsL.push(new Int32Array(RING_LEN));
              if (ringsR) {
                ringsR.push(new Int32Array(RING_LEN));
              }
              var highStrDamp = ((fTv > 3200) ? 20 : ((fTv > 2200) ? 10 : 0));
              strBeta10[vi] = clampInt(((baseBeta + highStrDamp) - ((jangle === 1) ? 10 : 0)), 22, 240);
              strGain14[vi] = (16384 - Math.max(3, truncDivV3((dIntL * 16384), openTau)));
              strOnset[vi] = (-1);
              strVel10[vi] = 860;
              var seatMag = ((vi === 0) ? 0 : (48 + (cleanZero(Math.trunc(((vi + 1)) / 2)) * 28)));
              var seatSpread = (((vi & 1) === 1) ? seatMag : (-seatMag));
              panL[vi] = (768 - seatSpread);
              panR[vi] = (768 + seatSpread);
            }
            var helmSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var plateSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var pickSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var bodyFirRing = new Int32Array(256);
            var bodyFirPtr = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var woodLpL = 0;
            var woodLpR = 0;
            var tapeLpL = 0;
            var tapeLpR = 0;
            var bodyHaasL = new Int32Array(64);
            var bodyHaasR = new Int32Array(64);
            var haasPtr = 0;
            var haasTapL = ((airMode === 0) ? 0 : ((airMode === 3) ? 11 : 6));
            var haasTapR = ((airMode === 0) ? 0 : ((airMode === 3) ? 23 : 15));
            var pickEnv20 = 0;
            var thumpEnv20 = 0;
            var curSlot = (-1);
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000)));
            var pluckRatioBase = ((bodyMode === 3) ? 284 : ((bodyMode === 2) ? 236 : 196));
            var smoothPasses = ((bodyMode === 3) ? 5 : ((bodyMode === 2) ? 4 : 3));
            var texGain = ((bodyMode === 3) ? 14 : ((bodyMode === 2) ? 28 : ((jangle >= 1) ? 46 : 34)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var rawSlot = truncDivV3(i, pulseSamples);
              if (((rawSlot < pulses) && (rawSlot !== curSlot))) {
                var slot = rawSlot;
                curSlot = slot;
                var slotStart = (slot * pulseSamples);
                var isOpenStrum = (((((strumMask) >>> 0) >>> (slot)) & 1) === 1);
                var isBridgeChug = (((((chugMask) >>> 0) >>> (slot)) & 1) === 1);
                var isDownbeat = (slot === 0);
                var isAccentSlot = ((slot === 0) || (slot === cleanZero(Math.trunc((pulses) / 2))));
                var strokeVel10 = (isDownbeat ? 1000 : (isAccentSlot ? 860 : (((slot & 1) === 0) ? 770 : 660)));
                if (((bodyMode === 2) || (bodyMode === 3))) {
                  var pickIdx = ((slot + ((((slot) >>> 0) >>> (2)) & 1)) % nV);
                  strOnset[pickIdx] = slotStart;
                  strVel10[pickIdx] = ((strIsOctCourse[pickIdx] === 1) ? ((((strokeVel10 * 640)) | 0) >> (10)) : strokeVel10);
                  strBeta10[pickIdx] = clampInt((baseBeta + ((strFreqs[pickIdx] > 3000) ? 16 : 0)), 24, 240);
                  strGain14[pickIdx] = (16384 - Math.max(3, truncDivV3((dLenL[pickIdx] * 16384), openTau)));
                  pickEnv20 = ((bodyMode === 2) ? 420000 : 220000);
                  if (((slot === 0) && (nV > 1))) {
                    strOnset[0] = slotStart;
                    strVel10[0] = 960;
                    strBeta10[0] = baseBeta;
                    strGain14[0] = (16384 - Math.max(3, truncDivV3((dLenL[0] * 16384), openTau)));
                    thumpEnv20 = 260000;
                  }
                } else if (isOpenStrum) {
                  if (((((bodyMode === 0) && (!isDownbeat)) && (!isAccentSlot)) && (nV > 1))) {
                    var pickArpIdx = (1 + ((slot + ((((slot) >>> 0) >>> (1)) & 1)) % Math.max(1, (nV - 1))));
                    strOnset[pickArpIdx] = slotStart;
                    var arpVel = ((((strokeVel10 * ((strIsOctCourse[pickArpIdx] === 1) ? 560 : 780))) | 0) >> (10));
                    strVel10[pickArpIdx] = arpVel;
                    var arpDamp = ((strFreqs[pickArpIdx] > 3200) ? 26 : ((strFreqs[pickArpIdx] > 2200) ? 14 : 4));
                    strBeta10[pickArpIdx] = clampInt(((baseBeta + arpDamp) - ((jangle === 1) ? 10 : 0)), 48, 290);
                    strGain14[pickArpIdx] = (16384 - Math.max(4, truncDivV3((dLenL[pickArpIdx] * 16384), openTau)));
                    pickEnv20 = 150000;
                  } else {
                    var isUpStrum = ((slot & 1) === 1);
                    var startStrIdx = ((((isUpStrum || (!isDownbeat)) && (bodyMode === 0)) && (nV > 2)) ? 1 : (((isUpStrum && (!isAccentSlot)) && (nV > 2)) ? 1 : 0));
                    var activeSpan = Math.max(1, ((nV - 1) - startStrIdx));
                    for (var sOpen = startStrIdx; sOpen < nV; sOpen++) {
                      var relIdx = (sOpen - startStrIdx);
                      var orderIdx = (isUpStrum ? (activeSpan - relIdx) : relIdx);
                      strOnset[sOpen] = (slotStart + (orderIdx * (isUpStrum ? cleanZero(Math.trunc(((rakeBase * 3)) / 4)) : rakeBase)));
                      var courseScale = ((strIsOctCourse[sOpen] === 1) ? 600 : (isUpStrum ? (780 + truncDivV3((relIdx * 180), activeSpan)) : (1024 - truncDivV3((relIdx * 140), activeSpan))));
                      strVel10[sOpen] = ((((strokeVel10 * courseScale)) | 0) >> (10));
                      var hiDamp = ((strFreqs[sOpen] > 3200) ? 26 : ((strFreqs[sOpen] > 2200) ? 14 : 0));
                      strBeta10[sOpen] = clampInt(((baseBeta + hiDamp) - ((jangle === 1) ? 12 : 0)), 48, 290);
                      strGain14[sOpen] = (16384 - Math.max(4, truncDivV3((dLenL[sOpen] * 16384), openTau)));
                    }
                    pickEnv20 = (isDownbeat ? 300000 : (isUpStrum ? 160000 : 210000));
                  }
                } else if (isBridgeChug) {
                  var nChugStr = Math.min(3, nV);
                  for (var sChg = 0; sChg < nChugStr; sChg++) {
                    strOnset[sChg] = (slotStart + (sChg * 170));
                    strVel10[sChg] = ((((strokeVel10 * 840)) | 0) >> (10));
                    strBeta10[sChg] = 212;
                    strGain14[sChg] = (16384 - Math.max(8, cleanZero(Math.trunc(((dLenL[sChg] * 16384)) / 6800))));
                  }
                  pickEnv20 = 420000;
                  thumpEnv20 = 480000;
                }
              }
              var sumL = 0;
              var sumR = 0;
              for (var v = 0; v < nV; v++) {
                if ((i === strOnset[v])) {
                  rng = prngPort.stepFwd(rng);
                  var ampPluck = ((((960 * strVel10[v])) | 0) >> (10));
                  var pRatioV = clampInt((pluckRatioBase + ((v & 1) * 18)), 108, 340);
                  exciteDispersivePluckRingInto(ringsL[v], wPtrL[v], dLenL[v], pRatioV, ampPluck, smoothPasses, texGain, (rng ^ (((v * 40503)) >>> 0)));
                  if (ringsR) {
                    exciteDispersivePluckRingInto(ringsR[v], wPtrR[v], dLenR[v], clampInt((pRatioV + 16), 108, 360), ampPluck, smoothPasses, texGain, (rng ^ ((((v + 7) * 65537)) >>> 0)));
                  }
                  strActive[v] = 1;
                }
                if ((strActive[v] === 1)) {
                  var strAge = Math.max(0, (i - strOnset[v]));
                  var rArrL = ringsL[v];
                  var wpL = wPtrL[v];
                  var dlL = dLenL[v];
                  var rMidL = (((wpL - dlL) + RING_LEN) & RING_MASK);
                  var rPrevL = ((rMidL + 1) & RING_MASK);
                  var rNextL = (((rMidL - 1) + RING_LEN) & RING_MASK);
                  var betaV = clampInt((strBeta10[v] + Math.min(136, cleanZero(Math.trunc((strAge) / 32)))), 48, 340);
                  var brL = (((((betaV * (rArrL[rPrevL] + rArrL[rNextL])) + ((1024 - (2 * betaV)) * rArrL[rMidL]))) | 0) >> (10));
                  var apOutL = (apPrevInL[v] + ((((apCoeffL[v] * (brL - apPrevOutL[v]))) | 0) >> (10)));
                  apPrevInL[v] = brL;
                  apPrevOutL[v] = apOutL;
                  var fbL = cleanZero(Math.trunc(((apOutL * strGain14[v])) / 16384));
                  rArrL[wpL] = fbL;
                  wPtrL[v] = ((wpL + 1) & RING_MASK);
                  var sigVL = apOutL;
                  if ((((bodyMode === 3) && ((i - strOnset[v]) >= 0)) && ((i - strOnset[v]) < 7200))) {
                    var rOctL = (((wpL - Math.max(4, cleanZero(Math.trunc((dlL) / 2)))) + RING_LEN) & RING_MASK);
                    sigVL = (((((apOutL * 840) + (rArrL[rOctL] * 184))) | 0) >> (10));
                  }
                  var sigVR = sigVL;
                  if (ringsR) {
                    var rArrR = ringsR[v];
                    var wpR = wPtrR[v];
                    var dlR = dLenR[v];
                    var rMidR = (((wpR - dlR) + RING_LEN) & RING_MASK);
                    var rPrevR = ((rMidR + 1) & RING_MASK);
                    var rNextR = (((rMidR - 1) + RING_LEN) & RING_MASK);
                    var brR = (((((betaV * (rArrR[rPrevR] + rArrR[rNextR])) + ((1024 - (2 * betaV)) * rArrR[rMidR]))) | 0) >> (10));
                    var apOutR = (apPrevInR[v] + ((((apCoeffR[v] * (brR - apPrevOutR[v]))) | 0) >> (10)));
                    apPrevInR[v] = brR;
                    apPrevOutR[v] = apOutR;
                    rArrR[wpR] = cleanZero(Math.trunc(((apOutR * strGain14[v])) / 16384));
                    wPtrR[v] = ((wpR + 1) & RING_MASK);
                    sigVR = apOutR;
                  }
                  sumL += ((((sigVL * panL[v])) | 0) >> (10));
                  sumR += ((((sigVR * panR[v])) | 0) >> (10));
                }
              }
              var normDiv = (1024 + ((nV - 1) * 340));
              var wireL = truncDivV3((sumL * 1024), normDiv);
              var wireR = truncDivV3((sumR * 1024), normDiv);
              var pickOut = 0;
              if ((pickEnv20 > 2048)) {
                rng = prngPort.stepFwd(rng);
                var pNoise = ((prngPort.ops.mixU32(rng) & 1023) - 512);
                stepSvfQ10(pNoise, pickSvf, ((bodyMode === 3) ? 210 : 330), 480);
                var pGain = ((bodyMode === 2) ? 140 : ((bodyMode === 3) ? 75 : ((jangle >= 1) ? 155 : 120)));
                pickOut = ((((((((pickSvf.bp * (((pickEnv20) | 0) >> (10)))) | 0) >> (10)) * pGain)) | 0) >> (10));
                pickEnv20 = Math.max(0, (pickEnv20 - Math.max(1, cleanZero(Math.trunc((pickEnv20) / 180)))));
              }
              if ((thumpEnv20 > 2048)) {
                thumpEnv20 = 0;
              }
              var monoBodyIn = ((((wireL + wireR)) | 0) >> (1));
              var firBodyOut = stepBodyFir128Q14(monoBodyIn, bodyFirRing, bodyFirPtr);
              bodyFirPtr = firBodyOut[1];
              stepSvfQ10(monoBodyIn, helmSvf, 14, 460);
              stepSvfQ10(monoBodyIn, plateSvf, 29, 480);
              var svfRes = (((((helmSvf.bp * ((bodyMode === 1) ? 210 : 165)) + (plateSvf.bp * 145))) | 0) >> (10));
              var bodyCore = (svfRes + ((((firBodyOut[0] * 380)) | 0) >> (10)));
              var bodyL = bodyCore;
              var bodyR = bodyCore;
              if ((haasTapR > 0)) {
                bodyHaasL[haasPtr] = bodyCore;
                bodyHaasR[haasPtr] = (bodyCore - svfRes);
                bodyL = bodyHaasL[(((haasPtr - haasTapL) + 64) & 63)];
                bodyR = (svfRes + bodyHaasR[(((haasPtr - haasTapR) + 64) & 63)]);
                haasPtr = ((haasPtr + 1) & 63);
              }
              var rawMixL = ((wireL + bodyL) + pickOut);
              var rawMixR = ((wireR + bodyR) + pickOut);
              woodLpL += (((((rawMixL - woodLpL) * 380)) | 0) >> (10));
              woodLpR += (((((rawMixR - woodLpR) * 380)) | 0) >> (10));
              var mixInL = cleanZero(Math.trunc((((woodLpL * 5858) + (rawMixL * 4142))) / 10000));
              var mixInR = cleanZero(Math.trunc((((woodLpR * 5858) + (rawMixR * 4142))) / 10000));
              if ((airMode === 2)) {
                tapeLpL += (((((mixInL - tapeLpL) * 440)) | 0) >> (10));
                tapeLpR += (((((mixInR - tapeLpR) * 440)) | 0) >> (10));
                mixInL = tapeLpL;
                mixInR = tapeLpR;
              }
              var dcL = stepDcBlockQ18(mixInL, dcAccL);
              var dcR = stepDcBlockQ18(mixInR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var outL = clampInt(cleanZero(Math.trunc((((((((dcL[0] * endEnv10)) | 0) >> (10)) * 5600) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((((((dcR[0] * endEnv10)) | 0) >> (10)) * 5600) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderFeltNoirPianoInt24(freqTenthsArr, durationMsIn, yxCodeIn, gainBpsIn, seedU32In) {
            /* @dqf:L1020 [= MESH] */
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 100, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9800);
            var RING_LEN = 1024;
            var RING_MASK = 1023;
            var rings = [];
            var dLens = new Int32Array(nIn);
            var apCoeffs = new Int32Array(nIn);
            var apPrevIn = new Int32Array(nIn);
            var apPrevOut = new Int32Array(nIn);
            var wPtrs = new Int32Array(nIn);
            var onset = new Int32Array(nIn);
            var strActive = new Int32Array(nIn);
            var loopGain14 = new Int32Array(nIn);
            var panL = new Int32Array(nIn);
            var panR = new Int32Array(nIn);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 918273645)) >>> 0);
            var feltTau = ((cfg.micWoodAir === 2) ? 98000 : 84000);
            for (var vi = 0; vi < nIn; vi++) {
              var fT = Math.max(650, cleanZero(Math.trunc((freqTenthsArr[vi] || 2200))));
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while ((fT > 5600)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              var perQ10 = clampInt(truncDivV3((((SAMPLE_RATE * 10) * 1024) + cleanZero(Math.trunc((fT) / 2))), fT), 8192, 800000);
              var dInt = clampInt(cleanZero(Math.trunc(((perQ10 - 512)) / 1024)), 7, 790);
              var delta10 = clampInt((perQ10 - (dInt * 1024)), 512, 1535);
              dLens[vi] = dInt;
              apCoeffs[vi] = truncDivV3(((1024 - delta10) * 1024), (1024 + delta10));
              rings.push(new Int32Array(RING_LEN));
              loopGain14[vi] = (16384 - Math.max(3, truncDivV3((dInt * 16384), feltTau)));
              onset[vi] = (vi * 540);
              var spreadMag = ((vi === 0) ? 0 : (44 + (cleanZero(Math.trunc(((vi + 1)) / 2)) * 26)));
              var spread = (((vi & 1) === 1) ? spreadMag : (-spreadMag));
              panL[vi] = (768 - spread);
              panR[vi] = (768 + spread);
            }
            var feltHammerEnv20 = 1048576;
            var feltSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var feltSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var dcAccL = 0;
            var dcAccR = 0;
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 32)) / 1000)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var sumL = 0;
              var sumR = 0;
              for (var v = 0; v < nIn; v++) {
                if ((i === onset[v])) {
                  rng = prngPort.stepFwd(rng);
                  exciteDispersivePluckRingInto(rings[v], wPtrs[v], dLens[v], 180, 980, 2, 16, (rng ^ (((v * 32771)) >>> 0)));
                  strActive[v] = 1;
                }
                if ((strActive[v] === 1)) {
                  var age = (i - onset[v]);
                  var atk = ((age < 640) ? cleanZero(Math.trunc(((age * 1024)) / 640)) : 1024);
                  var rArr = rings[v];
                  var wp = wPtrs[v];
                  var dl = dLens[v];
                  var rMid = (((wp - dl) + RING_LEN) & RING_MASK);
                  var rPrev = ((rMid + 1) & RING_MASK);
                  var rNext = (((rMid - 1) + RING_LEN) & RING_MASK);
                  var br = (((((148 * (rArr[rPrev] + rArr[rNext])) + (728 * rArr[rMid]))) | 0) >> (10));
                  var apOut = (apPrevIn[v] + ((((apCoeffs[v] * (br - apPrevOut[v]))) | 0) >> (10)));
                  apPrevIn[v] = br;
                  apPrevOut[v] = apOut;
                  rArr[wp] = cleanZero(Math.trunc(((apOut * loopGain14[v])) / 16384));
                  wPtrs[v] = ((wp + 1) & RING_MASK);
                  var sV = ((((apOut * atk)) | 0) >> (10));
                  sumL += ((((sV * panL[v])) | 0) >> (10));
                  sumR += ((((sV * panR[v])) | 0) >> (10));
                }
              }
              var normDiv = (1024 + ((nIn - 1) * 380));
              var rawL = truncDivV3((sumL * 1024), normDiv);
              var rawR = truncDivV3((sumR * 1024), normDiv);
              var feltCut = (76 + (((((((feltHammerEnv20) | 0) >> (10)) * 48)) | 0) >> (10)));
              stepSvfQ10(rawL, feltSvfL, feltCut, 540);
              stepSvfQ10(rawR, feltSvfR, (feltCut + 2), 540);
              feltHammerEnv20 = Math.max(0, (feltHammerEnv20 - Math.max(1, cleanZero(Math.trunc((feltHammerEnv20) / 6800)))));
              var dcL = stepDcBlockQ18(feltSvfL.lp, dcAccL);
              var dcR = stepDcBlockQ18(feltSvfR.lp, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var outL = clampInt(cleanZero(Math.trunc((((((((dcL[0] * endEnv10)) | 0) >> (10)) * 6200) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((((((dcR[0] * endEnv10)) | 0) >> (10)) * 6200) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderMoshpitChugBarInt24(rootTenthsIn, durationMsIn, pulsesIn, yxCodeIn, gainBpsIn, seedU32In) {
            /* @dqf:L1125 [= MESH] */
            var durMs = clampInt((durationMsIn || 800), 80, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var rootT = Math.max(650, cleanZero(Math.trunc((rootTenthsIn || 1470))));
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((rootT > 2200)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              rootT = cleanZero(Math.trunc((rootT) / 2));
            }
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while ((rootT < 730)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              rootT = (rootT * 2);
            }
            var fifthT = cleanZero(Math.trunc(((rootT * 3)) / 2));
            var octT = (rootT * 2);
            var incs = [Math.max(16, truncDivV3((rootT * 16777216), (SAMPLE_RATE * 10))), Math.max(16, truncDivV3((fifthT * 16777216), (SAMPLE_RATE * 10))), Math.max(16, truncDivV3((octT * 16777216), (SAMPLE_RATE * 10)))];
            var pulses = clampInt((pulsesIn || 8), 2, 16);
            var pulseSamples = Math.max(384, truncDivV3(nSamples, pulses));
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var moshTbl = YX_CACHE.waves[4];
            var mix = prngPort.ops.mixU32(((((seedU32In || 2654435769)) >>> 0) ^ 741852963));
            var hitMask = ((1 | (((1) | 0) << (1))) | (((1) | 0) << (3)));
            if ((pulses >= 6)) {
              hitMask = (hitMask | ((((1) | 0) << (4)) | (((1) | 0) << (5))));
            }
            if (((pulses >= 8) && ((mix & 1) === 1))) {
              hitMask = (hitMask | (((1) | 0) << (6)));
            }
            var phL = Int32Array.from([(mix & 16777215), ((mix * 3) & 16777215), ((mix * 7) & 16777215)]);
            var phR = Int32Array.from([((((mix) >>> 0) >>> (3)) & 16777215), (((((mix) >>> 0) >>> (2)) * 5) & 16777215), (((((mix) >>> 0) >>> (1)) * 11) & 16777215)]);
            var preLpL = 0;
            var preLpR = 0;
            var thSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var thSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var biteSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var biteSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var cab1L = 0;
            var cab2L = 0;
            var cab1R = 0;
            var cab2R = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var env20 = 0;
            var curSlot = (-1);
            var slotAge = 0;
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = Math.min((pulses - 1), truncDivV3(i, pulseSamples));
              if ((slot !== curSlot)) {
                curSlot = slot;
                slotAge = 0;
                env20 = ((((((hitMask) >>> 0) >>> (slot)) & 1) === 1) ? 1048576 : 0);
              } else {
                slotAge += 1;
              }
              var gateCut = Math.min((pulseSamples - 48), cleanZero(Math.trunc(((SAMPLE_RATE * 72)) / 1000)));
              if ((slotAge > gateCut)) {
                env20 = Math.max(0, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 180)))));
              } else {
                env20 = Math.max(0, (env20 - Math.max(1, cleanZero(Math.trunc((env20) / 2600)))));
              }
              if ((env20 <= 512)) {
                pcmL[i] = 0;
                pcmR[i] = 0;
                continue;
              }
              var atk10 = ((slotAge < 48) ? cleanZero(Math.trunc(((slotAge * 1024)) / 48)) : 1024);
              var env10 = (((((((env20) | 0) >> (10)) * atk10)) | 0) >> (10));
              var sL = 0;
              var sR = 0;
              for (var c = 0; c < 3; c++) {
                var incC = incs[c];
                var incR = (incC + Math.max(1, (((incC) >>> 0) >>> (9))));
                var pL = ((((phL[c]) >>> 0) >>> (10)) & 16383);
                var pR = ((((phR[c]) >>> 0) >>> (10)) & 16383);
                var iL = (((pL) >>> 0) >>> (6));
                var fL = (pL & 63);
                var iR = (((pR) >>> 0) >>> (6));
                var fR = (pR & 63);
                sL += (moshTbl[iL] + cleanZero(Math.trunc((((moshTbl[((iL + 1) & 255)] - moshTbl[iL]) * fL)) / 64)));
                sR += (moshTbl[iR] + cleanZero(Math.trunc((((moshTbl[((iR + 1) & 255)] - moshTbl[iR]) * fR)) / 64)));
                phL[c] = ((phL[c] + incC) & 16777215);
                phR[c] = ((phR[c] + incR) & 16777215);
              }
              var inL = cleanZero(Math.trunc(((sL * 1024)) / 1860));
              var inR = cleanZero(Math.trunc(((sR * 1024)) / 1860));
              preLpL += ((((inL - preLpL)) | 0) >> (5));
              preLpR += ((((inR - preLpR)) | 0) >> (5));
              var tightL = (inL - ((((preLpL * 840)) | 0) >> (10)));
              var tightR = (inR - ((((preLpR * 840)) | 0) >> (10)));
              var drvL = (cleanZero(Math.trunc(((tightL * 11200)) / 1024)) + 72);
              var drvR = (cleanZero(Math.trunc(((tightR * 11200)) / 1024)) - 72);
              var clipL = truncDivV3((drvL * 1480), (680 + Math.abs(drvL)));
              var clipR = truncDivV3((drvR * 1480), (680 + Math.abs(drvR)));
              stepSvfQ10(clipL, thSvfL, 16, 400);
              stepSvfQ10(clipR, thSvfR, 17, 400);
              stepSvfQ10(clipL, biteSvfL, 268, 440);
              stepSvfQ10(clipR, biteSvfR, 276, 440);
              var cabInL = (clipL + (((((thSvfL.bp * 560) + (biteSvfL.bp * 420))) | 0) >> (10)));
              var cabInR = (clipR + (((((thSvfR.bp * 560) + (biteSvfR.bp * 420))) | 0) >> (10)));
              cab1L += (((((cabInL - cab1L) * 430)) | 0) >> (10));
              cab2L += (((((cab1L - cab2L) * 430)) | 0) >> (10));
              cab1R += (((((cabInR - cab1R) * 430)) | 0) >> (10));
              cab2R += (((((cab1R - cab2R) * 430)) | 0) >> (10));
              var dcL = stepDcBlockQ18(cab2L, dcAccL);
              var dcR = stepDcBlockQ18(cab2R, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var gatedL = ((((dcL[0] * env10)) | 0) >> (10));
              var gatedR = ((((dcR[0] * env10)) | 0) >> (10));
              var outL = clampInt(cleanZero(Math.trunc((((gatedL * 6800) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc((((gatedR * 6800) * gainBps)) / 10000)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeYx12OrHex(codeOrHex) {
            /* @dqf:L1247 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeYx12(codeOrHex);
          }
          YX_CACHE.waves = [buildStringWaveTable256(0, prngPort.ops), buildStringWaveTable256(1, prngPort.ops), buildStringWaveTable256(2, prngPort.ops), buildStringWaveTable256(3, prngPort.ops), buildStringWaveTable256(4, prngPort.ops)];
          function verifyCompiledBrick() {
            for (var c = YX1_BASE; c < YX1_LIMIT; c++) {
              var dec = decodeYx12(c);
              if (!((!((dec.code !== c) || (encodeYx12(dec) !== c))))) return false;
            }
            var refCode = encodeYx12(YX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("YX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("RedJon DylanKidd OrlaSecret EnigmaBeats chuggyopen5ths wildflowers nylon noir moshpit");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["redjon", "dylankidd", "orlasecret", "enigmabeats"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var chugCode = encodeYx12(YX_PRESETS_6[1].spec);
            var cueA = planBarUnpluggedCue(refCode, { "barIdx": 1, "secKind": "intro", "loud": false, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarUnpluggedCue(refCode, { "barIdx": 1, "secKind": "intro", "loud": false, "pulses": 8 }, cur);
              if (((cueB.strumPatternMask !== cueA.strumPatternMask) || (cueB.rakeJitterIdx !== cueA.rakeJitterIdx))) {
                diverged = true;
              }
            }
            var pcmAc = renderAcousticCueInt24([1470, 2205, 2940], 240, chugCode, null, 7800, s0);
            var pcmNoir = renderFeltNoirPianoInt24([1470, 1838, 2205], 240, refCode, 7400, s1);
            var pcmMosh = renderMoshpitChugBarInt24(1470, 240, 4, chugCode, 7800, s0);
            if (!((!(((!pcmAc) || (pcmAc.peak <= 50000)) || (pcmAc.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmNoir) || (pcmNoir.peak <= 50000)) || (pcmNoir.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmMosh) || (pcmMosh.peak <= 50000)) || (pcmMosh.peak > INT24_MAX))))) return false;
            var gridCue = { "pulses": 4, "pulseMs": 120, "strumPatternMask": 5, "chugPatternMask": 0, "acousticBody": 1, "jangleAndCourse": 1, "micWoodAir": 0 };
            var pcmGridExact = renderAcousticCueInt24([1470, 2205, 2940], 480, chugCode, gridCue, 7800, s0);
            var pcmGridTail = renderAcousticCueInt24([1470, 2205, 2940], 640, chugCode, gridCue, 7800, s0);
            var beat3Sample = (2 * cleanZero(Math.trunc(((SAMPLE_RATE * 120)) / 1000)));
            if (!((!(pcmGridExact.pcmL[(beat3Sample + 64)] !== pcmGridTail.pcmL[(beat3Sample + 64)])))) return false;
            var stereoCue = planBarUnpluggedCue(refCode, { "barIdx": 0, "secKind": "intro", "loud": false, "pulses": 8 }, s0);
            stereoCue.pulseMs = 240;
            var pcmSitka = renderAcousticCueInt24([1320, 1980, 2640, 3300], 1920, refCode, stereoCue, 7800, s0);
            var absSumL = 0;
            var absSumR = 0;
            for (var siBal = 0; siBal < pcmSitka.pcmL.length; siBal += 4) {
              absSumL += Math.abs(pcmSitka.pcmL[siBal]);
              absSumR += Math.abs(pcmSitka.pcmR[siBal]);
            }
            if (!(((absSumL > 0) && (absSumR > 0)))) return false;
            if (!((((absSumR * 100) >= (absSumL * 82)) && ((absSumL * 100) >= (absSumR * 82))))) return false;
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            YX1_BASE: YX1_BASE,
            YX1_SPAN: YX1_SPAN,
            YX_PRESETS_6: YX_PRESETS_6,
            encodeYx12: encodeYx12,
            decodeYx12: decodeYx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarUnpluggedCue: planBarUnpluggedCue,
            renderAcousticCueInt24: renderAcousticCueInt24,
            renderFeltNoirPianoInt24: renderFeltNoirPianoInt24,
            renderMoshpitChugBarInt24: renderMoshpitChugBarInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeYx12,
            decode: decodeYx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_acoustic_unplugged);
    })();

    return DQF;
  }

  install_music_acoustic_unplugged._dqfInstallId = "install_music_acoustic_unplugged";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_acoustic_unplugged);
  }
  if (root && root.DQF) {
    root.DQF.install_music_acoustic_unplugged = install_music_acoustic_unplugged;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_acoustic_unplugged: install_music_acoustic_unplugged };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
