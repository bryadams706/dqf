/* @dqf-generated-from src/dqf/music_lead_vocal.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_lead_vocal.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_lead_vocal.cart.dqf
 * Bricks (1): dqf.lead_vocal
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_lead_vocal(DQF) {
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
        id: "dqf.lead_vocal",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_core", "dqf.fourier_synth", "dqf.harmony_solo"],
        legacyAlias: "leadVocal",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit LV1 Lead Vocal Synth Brick (69632..73727): drives Channel 7 syllable phrasing from Tab 3 Rosetta 15-opcode Noun/Verb streams or WX1 hooks with 18..34 ms Weyl consonant bursts, Rosenberg glottal / Talkbox mouth-tube 5-vowel SVF formants + 2950 Hz singer's cut, mandatory 2-bar breathing rests (coupling LX1 Chorus echoes), and -2 dB (812/1024) 1.1..2.9 kHz guitar pocket carving.",
          in: "12-bit LV1 spec {leadRole, vocalCharacter, prosodySource, articulation, breathPhrasing, mixPresence} or {plan, lvCode12, occupancyGrid}",
          out: "11-char LV1 Chiral16 patch hex (32/32 1-bit heal), Channel 7 syllable events + breathing bar masks, and 48 kHz signed int24 stereo vocal PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
          title: "12-Bit Rosetta Prosody Lead Vocal, Talkbox & 2-Bar Breathing Cartridge (LV1)",
          patch: {"prefix": "LV1", "base": 69632, "span": 4096, "fields": [["leadRole", 2], ["vocalCharacter", 2], ["prosodySource", 2], ["articulation", 2], ["breathPhrasing", 2], ["mixPresence", 2]]},
          guards: ["Default leadRole=0 (Off) on pure instrumental band datum (CLASS-24), echo code: w in decodeLv12 (CLASS-17), and heal 32/32 MSB-first 1-bit flips.", "Drive prosody strictly from integer 15-opcode tokens and Z[sqrt(2)] ratios with zero raw lyric strings or artist names (ESSENCE-01).", "Stage all Q10 products pairwise (CLASS-01), use Q20 envelopes (CLASS-02), fold vocal tessitura strictly by 2:1 octaves (CLASS-23), and enforce mandatory breathing rests + stopTimeDrop silence."]
        },
        uiSpec: {"socketKind": "music_shaper", "controls": [{"key": "leadRole", "label": "LV1 Lead Vocal Role", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Off (Pure Band Default)", "1: Chorus Lead Hook", "2: Verse + Chorus Singer", "3: Full Prosody Showcase"]}, {"key": "vocalCharacter", "label": "Voice / Tube Timbre", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Warm Alt-Rock Chest", "1: Gritty Arena Belt", "2: Rock Talkbox Tube", "3: Ethereal Dream Breath"]}, {"key": "prosodySource", "label": "Prosody Driver", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Auto (Rosetta -> WX1)", "1: Rosetta 15-Op Noun/Verb", "2: WX1 Winning Hook", "3: Pentatonic Syncopation"]}, {"key": "articulation", "label": "Consonants & Scoop", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Smooth Legato Vowels", "1: Plosive/Nasal + 5Hz Vib", "2: -35c Scoop + Consonants", "3: Staccato Syllables"]}, {"key": "breathPhrasing", "label": "Breathing Cadence", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: 2-Bar Phrase + 2p Breath", "1: 4-Bar Anthem Arch", "2: Half-Bar Call/Response", "3: Belted Climax Hold"]}, {"key": "mixPresence", "label": "Ch 7 Presence & Carve", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Tucked Blend (76%)", "1: Balanced Pocket (96%)", "2: Forward Lead (114%)", "3: Spotlight + Carve (130%)"]}]},
        datum: function () { return {"leadRole": 0, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var l02Port = ports["dqf.l02_tape"];
          var s20Port = ports["dqf.s20_damper"];
          var corePort = ports["dqf.music_core"];
          var fsPort = ports["dqf.fourier_synth"];
          var hxPort = ports["dqf.harmony_solo"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LV1_BASE = 69632;
          var LV1_SPAN = 4096;
          var LV1_LIMIT = 73728;
          var LV1_WIRE_TAG = 8192;
          var PRESENCE_PCT_4 = [76, 96, 114, 130];
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var VOWEL_SVF_5 = [[100, 166, 350, 290], [65, 118, 322, 420], [76, 232, 346, 310], [49, 105, 304, 480], [42, 284, 374, 340]];
          var LV_PRESETS_6 = [{"id": "pure_instrumental_off", "title": "Off \u2014 Pure Instrumental Guitar Band (Default)", "spec": {"leadRole": 0, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}}, {"id": "alt_rock_rosetta_singer", "title": "Warm Alt-Rock Lead Singer (Verse + Chorus Prosody, 2-Bar Breathing & Guitar Carve)", "spec": {"leadRole": 2, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}}, {"id": "arena_belted_chorus_lead", "title": "Belted Arena Rock Chorus Lead (+2950 Hz Singer's Cut, -35c Scoop & LX1 Echoes)", "spec": {"leadRole": 1, "vocalCharacter": 1, "prosodySource": 2, "articulation": 2, "breathPhrasing": 0, "mixPresence": 2}}, {"id": "rock_talkbox_tube_hook", "title": "Rock Talkbox Mouth-Tube Lead (Articulated Vowel Formant Tube Driver)", "spec": {"leadRole": 2, "vocalCharacter": 2, "prosodySource": 0, "articulation": 1, "breathPhrasing": 2, "mixPresence": 2}}, {"id": "dream_ethereal_duet", "title": "Ethereal Dream-Rock Breath Vocal (Aspirated Glottal Vowel Glides)", "spec": {"leadRole": 2, "vocalCharacter": 3, "prosodySource": 0, "articulation": 0, "breathPhrasing": 1, "mixPresence": 1}}, {"id": "staccato_prosody_showcase", "title": "Rosetta 15-Op Syllable Prosody & Call-and-Response Showcase", "spec": {"leadRole": 3, "vocalCharacter": 1, "prosodySource": 1, "articulation": 3, "breathPhrasing": 2, "mixPresence": 3}}];
          var LV_CACHE = {"rosenberg": null, "carriers": null};
          function clampInt(v, lo, hi) {
            /* @dqf:L203 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L209 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc((aIn || 1))));
            var b = Math.abs(cleanZero(Math.trunc((bIn || 1))));
            if ((a === 0)) {
              return (b || 1);
            }
            if ((b === 0)) {
              return (a || 1);
            }
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatioLocal(numIn, denIn) {
            /* @dqf:L227 [= MESH] */
            var n = Math.max(1, Math.abs(cleanZero(Math.trunc((numIn || 1)))));
            var d = Math.max(1, Math.abs(cleanZero(Math.trunc((denIn || 1)))));
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while (((n < d) && (n < 268435456))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              n = (n * 2);
            }
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while (((n >= (2 * d)) && (d < 268435456))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              d = (d * 2);
            }
            var g = gcdInt(n, d);
            return [Math.max(1, truncDivV3(n, g)), Math.max(1, truncDivV3(d, g))];
          }
          function sin256Q10(idx256) {
            /* @dqf:L241 [= MESH] */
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
            /* @dqf:L258 [= MESH] */
            var p = (ph14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var y0 = sin256Q10(idx);
            var y1 = sin256Q10(((idx + 1) & 255));
            return cleanZero((y0 + cleanZero(Math.trunc((((y1 - y0) * frac)) / 64))));
          }
          function stepSvfInt24Phi(sigIn, stObj, fQ10In, qQ10In, phiCarryFn, remArr, remBase) {
            /* @dqf:L268 [= MESH] */
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampInt((fQ10In || 128), 8, 420);
            var qQ10 = clampInt((qQ10In || 320), 220, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var qDamp = phiCarryFn((qQ10 * bp0), 1024, remArr, remBase);
            var hp = ((sig - lp0) - qDamp);
            var bp1 = clampInt((bp0 + phiCarryFn((fQ10 * hp), 1024, remArr, (remBase + 1))), (-6800000), 6800000);
            var lp1 = clampInt((lp0 + phiCarryFn((fQ10 * bp1), 1024, remArr, (remBase + 2))), (-6800000), 6800000);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function stepDcBlockQ18(sigIn, accQ18In) {
            /* @dqf:L285 [= MESH] */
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
          function crc16Lv1(word16) {
            /* @dqf:L299 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 52891) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L313 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function createCarrierTable256(vocalChar) {
            /* @dqf:L319 [= MESH] */
            var vc = clampInt(vocalChar, 0, 3);
            var tbl = new Int32Array(256);
            var raw = new Int32Array(256);
            var sumDC = 0;
            var w1 = ((vc === 3) ? 680 : ((vc === 0) ? 540 : 420));
            var w2 = ((vc === 3) ? 340 : ((vc === 2) ? 410 : 390));
            var w3 = ((vc === 3) ? 160 : ((vc === 2) ? 360 : 310));
            var w4 = ((vc === 3) ? 72 : ((vc === 2) ? 300 : 240));
            var w5 = ((vc === 3) ? 28 : ((vc === 2) ? 250 : 185));
            var w6 = ((vc === 3) ? 12 : ((vc === 2) ? 205 : 135));
            var w7 = ((vc === 3) ? 4 : ((vc === 2) ? 165 : 96));
            var w8 = ((vc === 3) ? 0 : ((vc === 2) ? 130 : 68));
            var w9 = ((vc === 2) ? 98 : ((vc === 1) ? 46 : 16));
            var w10 = ((vc === 2) ? 72 : ((vc === 1) ? 30 : 8));
            var norm = ((vc === 3) ? 1160 : ((vc === 2) ? 1620 : 1440));
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = truncDivV3(((((((((((sin16384Q10(p) * w1) + (sin16384Q10(((p * 2) & 16383)) * w2)) + (sin16384Q10(((p * 3) & 16383)) * w3)) + (sin16384Q10(((p * 4) & 16383)) * w4)) + (sin16384Q10(((p * 5) & 16383)) * w5)) + (sin16384Q10(((p * 6) & 16383)) * w6)) + (sin16384Q10(((p * 7) & 16383)) * w7)) + (sin16384Q10(((p * 8) & 16383)) * w8)) + (sin16384Q10(((p * 9) & 16383)) * w9)) + (sin16384Q10(((p * 10) & 16383)) * w10)), norm);
              raw[m] = sig;
              sumDC += sig;
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampInt((raw[k] - meanDC), (-1024), 1024);
            }
            return tbl;
          }
          function isHex8UpperLv(s) {
            /* @dqf:L349 [= MESH] */
            if (((!s) || (s.length !== 8))) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              if ((!(((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))))) {
                return false;
              }
            }
            return true;
          }
          function hasBannedTokenLv(txt, list) {
            /* @dqf:L363 [= MESH] */
            var low = String((txt || "")).toLowerCase();
            for (var i = 0; i < list.length; i++) {
              if ((low.indexOf(list[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function decodeLv12OrHex(codeOrHex) {
            /* @dqf:L374 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeLv12(codeOrHex);
          }
          function normalizeSpec(specIn) {
            /* @dqf:L382 [= MESH] */
            var s = (specIn || {});
            return { "leadRole": clampInt(((s.leadRole === undefined) ? 0 : s.leadRole), 0, 3), "vocalCharacter": clampInt(((s.vocalCharacter === undefined) ? 0 : s.vocalCharacter), 0, 3), "prosodySource": clampInt(((s.prosodySource === undefined) ? 0 : s.prosodySource), 0, 3), "articulation": clampInt(((s.articulation === undefined) ? 1 : s.articulation), 0, 3), "breathPhrasing": clampInt(((s.breathPhrasing === undefined) ? 0 : s.breathPhrasing), 0, 3), "mixPresence": clampInt(((s.mixPresence === undefined) ? 1 : s.mixPresence), 0, 3) };
          }
          function encodeLv12(specIn) {
            /* @dqf:L388 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = cleanZero(Math.trunc(specIn));
              if (((cNum < LV1_BASE) || (cNum >= LV1_LIMIT))) {
                throw new RangeError((("dqf.lead_vocal: out-of-keyway LV1 code " + specIn) + " (expected 69632..73727)"));
              }
              return cNum;
            }
            var s = normalizeSpec(specIn);
            var idx12 = (((((((s.leadRole & 3) | ((((s.vocalCharacter & 3)) | 0) << (2))) | ((((s.prosodySource & 3)) | 0) << (4))) | ((((s.articulation & 3)) | 0) << (6))) | ((((s.breathPhrasing & 3)) | 0) << (8))) | ((((s.mixPresence & 3)) | 0) << (10))) & 4095);
            return (LV1_BASE + idx12);
          }
          function decodeLv12(codeIn) {
            /* @dqf:L402 [= MESH] */
            var raw = cleanZero(Math.trunc(((codeIn === undefined) ? (LV1_BASE + 1088) : codeIn)));
            if (((codeIn !== undefined) && (((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn))) || (raw < LV1_BASE)) || (raw >= LV1_LIMIT)))) {
              throw new RangeError((("dqf.lead_vocal: out-of-keyway LV1 code " + codeIn) + " (expected 69632..73727)"));
            }
            var idx12 = (raw - LV1_BASE);
            var w = (LV1_BASE + idx12);
            var leadRole = (idx12 & 3);
            var vocalCharacter = ((((idx12) >>> 0) >>> (2)) & 3);
            var prosodySource = ((((idx12) >>> 0) >>> (4)) & 3);
            var articulation = ((((idx12) >>> 0) >>> (6)) & 3);
            var breathPhrasing = ((((idx12) >>> 0) >>> (8)) & 3);
            var mixPresence = ((((idx12) >>> 0) >>> (10)) & 3);
            return { "code": w, "leadRole": leadRole, "vocalCharacter": vocalCharacter, "prosodySource": prosodySource, "articulation": articulation, "breathPhrasing": breathPhrasing, "mixPresence": mixPresence, "presencePct": PRESENCE_PCT_4[mixPresence], "carveQ10": ((mixPresence === 3) ? 768 : 812) };
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L419 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeLv12(specOrCode) : encodeLv12((specOrCode || {})));
            var idx12 = ((code - LV1_BASE) & 4095);
            var word16 = (LV1_WIRE_TAG | idx12);
            var tag16 = crc16Lv1(word16);
            return (((("LV1" + byteToHex2(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2((word16 & 255))) + byteToHex2(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L428 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "LV1")) || (!isHex8UpperLv(s.slice(3))))) {
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeLv12({}), "spec": normalizeSpec({}) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === LV1_WIRE_TAG) && (crc16Lv1(w0) === c0))) {
              var exactCode = (LV1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeLv12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === LV1_WIRE_TAG) && (crc16Lv1(candW) === candC))) {
                var healedCode = (LV1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeLv12(healedCode) };
              }
            }
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeLv12({}), "spec": normalizeSpec({}) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L459 [= MESH] */
            var r = unpackPatchHex(rawStr);
            var isOk = Boolean((r && r.valid));
            return { "ok": isOk, "valid": (isOk ? 1 : 0), "healed": Boolean((isOk && r.healed)), "code": r.code, "spec": r.spec, "decoded": r.spec, "healedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "flippedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function getPresetById(presetId) {
            /* @dqf:L466 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < LV_PRESETS_6.length; i++) {
              if ((LV_PRESETS_6[i].id === want)) {
                return LV_PRESETS_6[i];
              }
            }
            return LV_PRESETS_6[0];
          }
          function circDistTenths(cA, cB) {
            /* @dqf:L477 [= MESH] */
            var diff = (Math.abs((cleanZero(Math.trunc((cA || 0))) - cleanZero(Math.trunc((cB || 0))))) % 12000);
            return ((diff > 6000) ? (12000 - diff) : diff);
          }
          function pickVocalChordSafeRatio(candRatio, chordStage, chordCents, stepChoice) {
            /* @dqf:L483 [= MESH] */
            var ch = (chordStage || { "rootNum": 1, "rootDen": 1, "minor": false });
            var rN = Math.max(1, cleanZero(Math.trunc((ch.rootNum || 1))));
            var rD = Math.max(1, cleanZero(Math.trunc((ch.rootDen || 1))));
            if ((Array.isArray(candRatio) && (candRatio.length >= 2))) {
              var foldedC = foldOctaveRatioLocal(candRatio[0], candRatio[1]);
              var cTenths = hxPort.ops.approxCentsTenthsRatio(foldedC[0], foldedC[1]);
              var clash = false;
              for (var ci = 0; ci < chordCents.length; ci++) {
                var d = circDistTenths(cTenths, chordCents[ci]);
                if (((d >= 160) && (d <= 1380))) {
                  clash = true;
                  break;
                }
              }
              if ((!clash)) {
                return foldedC;
              }
            }
            var pool = (ch.minor ? [[1, 1], [6, 5], [3, 2], [9, 8], [4, 3]] : [[1, 1], [5, 4], [3, 2], [9, 8], [5, 3]]);
            var idx = (Math.abs(cleanZero(Math.trunc((stepChoice || 0)))) % pool.length);
            for (var k = 0; k < pool.length; k++) {
              var rel = pool[((idx + k) % pool.length)];
              var home = foldOctaveRatioLocal((rN * rel[0]), (rD * rel[1]));
              var hC = hxPort.ops.approxCentsTenthsRatio(home[0], home[1]);
              var bad = false;
              for (var j = 0; j < chordCents.length; j++) {
                var dj = circDistTenths(hC, chordCents[j]);
                if (((dj >= 160) && (dj <= 1380))) {
                  bad = true;
                  break;
                }
              }
              if ((!bad)) {
                return home;
              }
            }
            return foldOctaveRatioLocal(rN, rD);
          }
          function planLeadVocalLayer(planIn, lvCode12In, optIxProfile) {
            /* @dqf:L524 [= MESH] */
            var plan = (planIn || {});
            var lvCfg = decodeLv12(lvCode12In);
            var grid = hxPort.ops.compileBarOccupancyGrid(plan);
            var barCount = grid.bars.length;
            var activeBarMask = new Uint8Array(barCount);
            var breathingTailMask = new Uint8Array(barCount);
            if ((((lvCfg.leadRole === 0) || (!Array.isArray(plan.phrases))) || (!Array.isArray(plan.events)))) {
              return { "active": 0, "lvCode12": lvCfg.code, "patchHex": packPatchHex(lvCfg.code), "syllableCount": 0, "activeBars": 0, "breathingBars": 0, "carveQ10": 1024, "activeBarMask": activeBarMask, "breathingTailMask": breathingTailMask };
            }
            var ixProf = (optIxProfile || {});
            var voxBias = ((ixProf.voxBias !== undefined) ? clampInt(ixProf.voxBias, (-24), 24) : 0);
            var lyricTokens = ((Array.isArray(plan.lyricTokens) && (plan.lyricTokens.length >= 2)) ? plan.lyricTokens : null);
            var useRosettaTokens = Boolean((lyricTokens && ((lvCfg.prosodySource === 0) || (lvCfg.prosodySource === 1))));
            var seedU32 = ((cleanZero(Math.trunc((plan.generatorSeedU32 || 2654435769)))) >>> 0);
            var hasBridgeSolo = new Uint8Array(barCount);
            var ch1HooksByBar = [];
            for (var z = 0; z < barCount; z++) {
              ch1HooksByBar.push([]);
            }
            for (var e0 = 0; e0 < plan.events.length; e0++) {
              var ev0 = plan.events[e0];
              if (((!ev0) || (ev0.kind !== "riff_note"))) {
                continue;
              }
              var bp0 = ((ev0.phraseIdx !== undefined) ? cleanZero(Math.trunc(ev0.phraseIdx)) : (-1));
              if (((bp0 < 0) || (bp0 >= barCount))) {
                continue;
              }
              if ((ev0.role === "hx_bridge_solo")) {
                hasBridgeSolo[bp0] = 1;
              } else if ((((!ev0.overdubChannel) || (ev0.overdubChannel === 1)) && (!ev0.palm))) {
                ch1HooksByBar[bp0].push(ev0);
              }
            }
            var tokCursor = 0;
            var curSec = "";
            var barInSec = 0;
            var addedSyllables = [];
            var activeBarsCnt = 0;
            var breathingBarsCnt = 0;
            for (var b = 0; b < barCount; b++) {
              var bar = grid.bars[b];
              var ph = (plan.phrases[b] || {});
              var sk = bar.secKind;
              if ((sk !== curSec)) {
                curSec = sk;
                barInSec = 0;
              } else {
                barInSec += 1;
              }
              if (((bar.stopTimeDrop > 0) || (hasBridgeSolo[b] === 1))) {
                continue;
              }
              if ((sk === "intro")) {
                continue;
              }
              if (((sk === "bridge") && (lvCfg.leadRole < 3))) {
                continue;
              }
              if (((sk === "outro") && (lvCfg.leadRole < 3))) {
                continue;
              }
              var isChorus = ((((sk === "chorus1") || (sk === "chorus2")) || (sk === "chorus3")) || (sk === "climax"));
              var isVerseOrPre = ((((sk === "verse1") || (sk === "verse2")) || (sk === "prechorus")) || (sk === "breakdown"));
              var roleAllows = ((lvCfg.leadRole === 1) ? isChorus : ((lvCfg.leadRole === 2) ? (isChorus || isVerseOrPre) : true));
              if ((!roleAllows)) {
                continue;
              }
              if (((((bar.stemMask8 & 64) === 0) && (!isChorus)) && (lvCfg.leadRole < 2))) {
                continue;
              }
              var bLen = bar.pulses;
              var takesBreathTail = false;
              if ((lvCfg.breathPhrasing === 0)) {
                takesBreathTail = ((barInSec & 1) === 1);
              } else if ((lvCfg.breathPhrasing === 1)) {
                takesBreathTail = ((barInSec & 3) === 3);
              } else if ((lvCfg.breathPhrasing === 2)) {
                takesBreathTail = true;
              } else {
                takesBreathTail = (((barInSec & 3) === 3) && (!isChorus));
              }
              var breathRestPulses = (takesBreathTail ? ((lvCfg.breathPhrasing === 2) ? Math.max(2, (cleanZero(Math.trunc((bLen) / 2)) - 1)) : 2) : (bar.isSectionEndBar ? 1 : 0));
              var singLimit = Math.max(2, (bLen - breathRestPulses));
              if (takesBreathTail) {
                breathingTailMask[b] = 1;
                breathingBarsCnt += 1;
              }
              var hooksHere = ch1HooksByBar[b];
              var pCursor = ((((isVerseOrPre && ((barInSec & 1) === 0)) && (lvCfg.prosodySource === 3)) && (bLen >= 6)) ? 1 : 0);
              var sylInBar = 0;
              var barMix = prngPort.ops.mixU32((((seedU32 ^ ((b + 1) * 2246822519))) >>> 0));
              var _wbCap_4 = 1048576, _wbCnt_4 = 0;
              while ((pCursor < singLimit)) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                var rem = (singLimit - pCursor);
                var tok = (useRosettaTokens ? lyricTokens[(tokCursor % lyricTokens.length)] : null);
                if (tok) {
                  tokCursor += 1;
                }
                var isNoun = (tok ? ((tok.kind === "noun") || ((tok.op >= 1) && (tok.op <= 10))) : ((sylInBar & 1) === 0));
                var opNum = (tok ? clampInt((tok.op || 1), 1, 15) : (((((barMix) >>> 0) >>> (((sylInBar * 3) & 15))) & 7) + 1));
                var durP = ((lvCfg.articulation === 3) ? 1 : (isNoun ? Math.min(rem, (((isChorus && (pCursor === 0)) && (rem >= 3)) ? 3 : Math.min(2, rem))) : Math.min(rem, (((rem >= 3) && ((opNum & 1) === 0)) ? 2 : 1))));
                if (((voxBias < (-8)) && (durP < rem))) {
                  durP = Math.min(rem, (durP + 1));
                }
                var candRatio = null;
                if (((tok && Array.isArray(tok.ratio)) && (lvCfg.prosodySource !== 2))) {
                  var chR = bar.chordStage;
                  candRatio = foldOctaveRatioLocal(((chR.rootNum || 1) * tok.ratio[0]), ((chR.rootDen || 1) * tok.ratio[1]));
                } else if (((hooksHere.length > 0) && (lvCfg.prosodySource !== 3))) {
                  var hk = hooksHere[(sylInBar % hooksHere.length)];
                  candRatio = hk.ratio;
                }
                var safeRatio = pickVocalChordSafeRatio(candRatio, bar.chordStage, bar.chordCents, ((opNum + sylInBar) + b));
                var vowelIdx = (isChorus ? ((opNum + sylInBar) % 3) : (((opNum + b) + sylInBar) % 5));
                var nextVowelIdx = (((durP >= 2) && (((lvCfg.vocalCharacter === 2) || (lvCfg.vocalCharacter === 3)) || (!isNoun))) ? ((vowelIdx + 1) % 5) : vowelIdx);
                var consKind = 0;
                if ((lvCfg.articulation >= 1)) {
                  if ((((pCursor === 0) || (!isNoun)) || (lvCfg.articulation === 3))) {
                    consKind = ((((opNum + sylInBar) & 1) === 0) ? 1 : 2);
                  }
                }
                var hasIntakeBreath = Boolean(((sylInBar === 0) && ((barInSec === 0) || ((b > 0) && (breathingTailMask[(b - 1)] === 1)))));
                var useScoop = Boolean((((lvCfg.articulation === 2) || (((!isNoun) && (lvCfg.articulation >= 1)) && (durP >= 2))) && ((sylInBar === 0) || isChorus)));
                addedSyllables.push({ "kind": "lv_vocal_note", "overdubChannel": 7, "mvt": ph.mvt, "secKind": sk, "loud": Boolean(isChorus), "stemMask8": (bar.stemMask8 | 64), "phraseIdx": b, "pulse": (bar.startPulse + pCursor), "relPulse": pCursor, "durPulses": durP, "ratio": safeRatio, "vowelIdx": vowelIdx, "nextVowelIdx": nextVowelIdx, "consKind": consKind, "scoopOn": (useScoop ? 1 : 0), "intakeBreath": (hasIntakeBreath ? 1 : 0), "chordStage": bar.chordStage, "chordChangesNextBar": Boolean(bar.chordChangesNextBar), "lvGainPct": clampInt(cleanZero(Math.trunc((((isChorus ? 42 : 36) * lvCfg.presencePct)) / 100)), 20, 62) });
                sylInBar += 1;
                pCursor += durP;
                if (((((!isChorus) && (lvCfg.articulation === 3)) && ((pCursor + 1) < singLimit)) && ((sylInBar & 1) === 1))) {
                  pCursor += 1;
                }
              }
              if ((sylInBar > 0)) {
                activeBarMask[b] = 1;
                activeBarsCnt += 1;
              }
            }
            for (var sIdx = 0; sIdx < addedSyllables.length; sIdx++) {
              plan.events.push(addedSyllables[sIdx]);
            }
            for (var esi = 1; esi < plan.events.length; esi++) {
              var curEv = plan.events[esi];
              var rCur = ((curEv.kind === "chord_pad") ? 0 : ((curEv.kind === "hx_ear_candy") ? 1 : 2));
              var esj = (esi - 1);
              var _wbCap_5 = 1048576, _wbCnt_5 = 0;
              while ((esj >= 0)) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                var prevEv = plan.events[esj];
                var rPrev = ((prevEv.kind === "chord_pad") ? 0 : ((prevEv.kind === "hx_ear_candy") ? 1 : 2));
                if (((prevEv.pulse > curEv.pulse) || ((prevEv.pulse === curEv.pulse) && (rPrev > rCur)))) {
                  plan.events[(esj + 1)] = prevEv;
                  esj -= 1;
                } else {
                  break;
                }
              }
              plan.events[(esj + 1)] = curEv;
            }
            var activeBarList = [];
            var breathBarList = [];
            for (var bi2 = 0; bi2 < barCount; bi2++) {
              if (activeBarMask[bi2]) {
                activeBarList.push(bi2);
              }
              if (breathingTailMask[bi2]) {
                breathBarList.push(bi2);
              }
            }
            plan.lvCode12 = lvCfg.code;
            plan.leadVocalPlan = { "active": ((activeBarsCnt > 0) ? 1 : 0), "lvCode12": lvCfg.code, "syllableCount": addedSyllables.length, "activeBars": activeBarsCnt, "breathingBars": breathingBarsCnt, "carveQ10": lvCfg.carveQ10, "activeBarIndices": activeBarList, "breathingBarIndices": breathBarList };
            return { "active": ((activeBarsCnt > 0) ? 1 : 0), "lvCode12": lvCfg.code, "patchHex": packPatchHex(lvCfg.code), "syllableCount": addedSyllables.length, "activeBars": activeBarsCnt, "breathingBars": breathingBarsCnt, "carveQ10": lvCfg.carveQ10, "activeBarMask": activeBarMask, "breathingTailMask": breathingTailMask };
          }
          function renderLeadVocalSyllableInt24(sylSpec, pulseMsIn, lvCode12In, tonicHzIn, gainBpsIn, seedU32In) {
            /* @dqf:L695 [= MESH] */
            var lvCfg = decodeLv12(lvCode12In);
            var syl = (sylSpec || {});
            var pulseMs = clampInt((pulseMsIn || 240), 35, 1500);
            var durP = clampInt((syl.durPulses || 1), 1, 16);
            var isStaccato = (lvCfg.articulation === 3);
            var noteMs = clampInt((cleanZero(Math.trunc((((durP * pulseMs) * (isStaccato ? 76 : 96))) / 100)) + (syl.intakeBreath ? 24 : 0)), 55, 6000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * noteMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            if ((lvCfg.leadRole === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var tonicT = (clampInt((tonicHzIn || 147), 55, 880) * 10);
            var rat = (Array.isArray(syl.ratio) ? syl.ratio : [1, 1]);
            var freqT = Math.max(320, truncDivV3((tonicT * Math.max(1, cleanZero(Math.trunc((rat[0] || 1))))), Math.max(1, cleanZero(Math.trunc((rat[1] || 1))))));
            var loTess = ((lvCfg.vocalCharacter === 1) ? 2200 : 1850);
            var hiTess = ((lvCfg.vocalCharacter === 1) ? 6600 : 5800);
            var _wbCap_6 = 1048576, _wbCnt_6 = 0;
            while ((freqT < loTess)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              freqT = (freqT * 2);
            }
            var _wbCap_7 = 1048576, _wbCnt_7 = 0;
            while ((freqT > hiTess)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              freqT = cleanZero(Math.trunc((freqT) / 2));
            }
            var glotEntry = fsPort.ops.getVocalGlottalWave2048(lvCfg.vocalCharacter);
            var tSize = glotEntry.tableSize;
            var tMask = (tSize - 1);
            var wrapMod20 = (tSize * 1048576);
            var baseStep20 = Math.max(1024, truncDivV3(((freqT * wrapMod20) + 240000), (SAMPLE_RATE * 10)));
            var nasalInc = Math.max(16, truncDivV3((2800 * 16777216), (SAMPLE_RATE * 10)));
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var intakeSamples = (syl.intakeBreath ? cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000)) : 0);
            var consKind = clampInt((syl.consKind || 0), 0, 2);
            var consSamples = ((consKind === 1) ? cleanZero(Math.trunc(((SAMPLE_RATE * 22)) / 1000)) : ((consKind === 2) ? cleanZero(Math.trunc(((SAMPLE_RATE * 30)) / 1000)) : 0));
            var vowelStart = Math.min(cleanZero(Math.trunc((nSamples) / 3)), (intakeSamples + cleanZero(Math.trunc((consSamples) / 2))));
            var scoopSamples = (syl.scoopOn ? cleanZero(Math.trunc(((SAMPLE_RATE * 44)) / 1000)) : 0);
            var vibDelay = cleanZero(Math.trunc(((SAMPLE_RATE * 175)) / 1000));
            var vibRamp = cleanZero(Math.trunc(((SAMPLE_RATE * 140)) / 1000));
            var atkSamples = Math.max(96, cleanZero(Math.trunc(((SAMPLE_RATE * ((lvCfg.vocalCharacter === 3) ? 38 : 18))) / 1000)));
            var relSamples = Math.max(192, cleanZero(Math.trunc(((SAMPLE_RATE * (isStaccato ? 28 : 42))) / 1000)));
            var vA = VOWEL_SVF_5[clampInt((syl.vowelIdx || 0), 0, 4)];
            var vB = VOWEL_SVF_5[clampInt(((syl.nextVowelIdx === undefined) ? (syl.vowelIdx || 0) : syl.nextVowelIdx), 0, 4)];
            var svf1L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf2L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf3L = { "bp": 0, "lp": 0, "hp": 0 };
            var svf1R = { "bp": 0, "lp": 0, "hp": 0 };
            var svf2R = { "bp": 0, "lp": 0, "hp": 0 };
            var svf3R = { "bp": 0, "lp": 0, "hp": 0 };
            var singSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var singSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var consSvf = { "bp": 0, "lp": 0, "hp": 0 };
            var remSvf = new Int32Array(30);
            var dcAccL = 0;
            var dcAccR = 0;
            var rng = (((((((seedU32In || 2654435769)) >>> 0) ^ (((lvCfg.code * 40503)) >>> 0)) ^ (freqT * 193))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var phMain20 = ((prngPort.ops.mixU32(rng) & tMask) * 1048576);
            var phDouble20 = ((phMain20 + (512 * 1048576)) % wrapMod20);
            var phNasal = 0;
            var env20 = 1048576;
            var glotBodyEnv20 = 1048576;
            var tauSustain = Math.max(4800, (nSamples * 2));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              rng = prngPort.stepFwd(rng);
              var nMix = prngPort.ops.mixU32(rng);
              var white24 = (((nMix & 4095) - 2048) * 512);
              var intakeSig24 = 0;
              if ((i < intakeSamples)) {
                stepSvfInt24Phi(white24, consSvf, 260, 440, fsPort.ops.phiCarryDivInto, remSvf, 24);
                var inWin = ((i < (((intakeSamples) | 0) >> (1))) ? truncDivV3((i * 1024), Math.max(1, (((intakeSamples) | 0) >> (1)))) : truncDivV3(((intakeSamples - i) * 1024), Math.max(1, (((intakeSamples) | 0) >> (1)))));
                intakeSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((consSvf.bp * inWin)) / 1024)) * 165)) / 1024));
              }
              var consSig24 = 0;
              var cAge = (i - intakeSamples);
              if ((((consKind > 0) && (cAge >= 0)) && (cAge < consSamples))) {
                var cEnv = truncDivV3(((consSamples - cAge) * 1024), Math.max(1, consSamples));
                if ((consKind === 1)) {
                  stepSvfInt24Phi(white24, consSvf, 392, 340, fsPort.ops.phiCarryDivInto, remSvf, 24);
                  consSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((consSvf.bp + cleanZero(Math.trunc((consSvf.hp) / 2))) * cEnv)) / 1024)) * 240)) / 1024));
                } else {
                  var pNas = ((((phNasal) >>> 0) >>> (10)) & 16383);
                  phNasal = ((phNasal + nasalInc) & 16777215);
                  consSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((sin16384Q10(pNas) * 2048) * cEnv)) / 1024)) * 310)) / 1024));
                }
              }
              var vAge = (i - vowelStart);
              var vowL24 = 0;
              var vowR24 = 0;
              if ((vAge >= 0)) {
                var pitchDeltaQ15 = 0;
                if (((scoopSamples > 0) && (vAge < scoopSamples))) {
                  pitchDeltaQ15 -= truncDivV3((660 * (scoopSamples - vAge)), scoopSamples);
                }
                if (((vAge > vibDelay) && (lvCfg.articulation !== 3))) {
                  var vbAge = (vAge - vibDelay);
                  var vbDepth = ((vbAge < vibRamp) ? truncDivV3((vbAge * 185), vibRamp) : 185);
                  var vbIdx = (truncDivV3((vbAge * 1331), SAMPLE_RATE) & 255);
                  pitchDeltaQ15 += ((((sin256Q10(vbIdx) * vbDepth)) | 0) >> (10));
                }
                var curStep20 = (baseStep20 + cleanZero(Math.trunc(((baseStep20 * pitchDeltaQ15)) / 32768)));
                var dblStep20 = (curStep20 + Math.max(1, cleanZero(Math.trunc((curStep20) / 1024))));
                var idxM = (cleanZero(Math.trunc((phMain20) / 1048576)) & tMask);
                var fracM = (cleanZero(Math.trunc((phMain20) / 1024)) & 1023);
                var idxD = (cleanZero(Math.trunc((phDouble20) / 1048576)) & tMask);
                var fracD = (cleanZero(Math.trunc((phDouble20) / 1024)) & 1023);
                var gAtkM = fsPort.ops.readHermiteWaveInt24(glotEntry.attackWave, tMask, idxM, fracM);
                var gBodM = fsPort.ops.readHermiteWaveInt24(glotEntry.bodyWave, tMask, idxM, fracM);
                var gMix10 = (((glotBodyEnv20) >>> 0) >>> (10));
                var sM24 = (gBodM + cleanZero(Math.trunc((((gAtkM - gBodM) * gMix10)) / 1024)));
                var sD24 = fsPort.ops.readHermiteWaveInt24(glotEntry.bodyWave, tMask, idxD, fracD);
                if ((glotBodyEnv20 > 1024)) {
                  glotBodyEnv20 -= Math.max(1, cleanZero(Math.trunc((glotBodyEnv20) / 8400)));
                }
                phMain20 += curStep20;
                if ((phMain20 >= wrapMod20)) {
                  phMain20 = (phMain20 % wrapMod20);
                }
                phDouble20 += dblStep20;
                if ((phDouble20 >= wrapMod20)) {
                  phDouble20 = (phDouble20 % wrapMod20);
                }
                var breathAir24 = ((lvCfg.vocalCharacter === 3) ? cleanZero(Math.trunc(((white24 * 125)) / 1024)) : cleanZero(Math.trunc(((white24 * 24)) / 1024)));
                var srcL24 = (cleanZero(Math.trunc((((sM24 * 790) + (sD24 * 234))) / 1024)) + breathAir24);
                var srcR24 = (cleanZero(Math.trunc((((sM24 * 750) + (sD24 * 274))) / 1024)) - cleanZero(Math.trunc((breathAir24) / 2)));
                if (((lvCfg.vocalCharacter === 1) || (lvCfg.vocalCharacter === 2))) {
                  srcL24 = truncDivV3((srcL24 * 2900000), (2100000 + Math.abs(srcL24)));
                  srcR24 = truncDivV3((srcR24 * 2900000), (2100000 + Math.abs(srcR24)));
                }
                var morphQ10 = Math.min(1024, truncDivV3((vAge * 1024), Math.max(1, (nSamples - vowelStart))));
                var f1 = (vA[0] + (((((vB[0] - vA[0]) * morphQ10)) | 0) >> (10)));
                var f2 = (vA[1] + (((((vB[1] - vA[1]) * morphQ10)) | 0) >> (10)));
                var f3 = (vA[2] + (((((vB[2] - vA[2]) * morphQ10)) | 0) >> (10)));
                var gChest = (vA[3] + (((((vB[3] - vA[3]) * morphQ10)) | 0) >> (10)));
                var qForm = ((lvCfg.vocalCharacter === 2) ? 245 : 315);
                stepSvfInt24Phi(srcL24, svf1L, f1, qForm, fsPort.ops.phiCarryDivInto, remSvf, 0);
                stepSvfInt24Phi(srcL24, svf2L, f2, qForm, fsPort.ops.phiCarryDivInto, remSvf, 3);
                stepSvfInt24Phi(srcL24, svf3L, f3, 335, fsPort.ops.phiCarryDivInto, remSvf, 6);
                stepSvfInt24Phi(srcL24, singSvfL, 378, 295, fsPort.ops.phiCarryDivInto, remSvf, 9);
                stepSvfInt24Phi(srcR24, svf1R, Math.min(410, (f1 + 2)), qForm, fsPort.ops.phiCarryDivInto, remSvf, 12);
                stepSvfInt24Phi(srcR24, svf2R, Math.max(20, (f2 - 3)), qForm, fsPort.ops.phiCarryDivInto, remSvf, 15);
                stepSvfInt24Phi(srcR24, svf3R, Math.min(410, (f3 + 2)), 335, fsPort.ops.phiCarryDivInto, remSvf, 18);
                stepSvfInt24Phi(srcR24, singSvfR, 378, 295, fsPort.ops.phiCarryDivInto, remSvf, 21);
                var gSing = ((lvCfg.vocalCharacter === 1) ? 370 : ((lvCfg.vocalCharacter === 2) ? 330 : 240));
                var rawVL24 = cleanZero(Math.trunc(((((((svf1L.lp * gChest) + (svf1L.bp * 610)) + (svf2L.bp * 490)) + (svf3L.bp * 270)) + (singSvfL.bp * gSing))) / 1024));
                var rawVR24 = cleanZero(Math.trunc(((((((svf1R.lp * gChest) + (svf1R.bp * 610)) + (svf2R.bp * 490)) + (svf3R.bp * 270)) + (singSvfR.bp * gSing))) / 1024));
                env20 = Math.max(327680, (env20 - Math.max(1, truncDivV3(env20, tauSustain))));
                var atk10 = ((vAge < atkSamples) ? truncDivV3((vAge * 1024), atkSamples) : 1024);
                var sus10 = ((((atk10 * (((env20) >>> 0) >>> (10)))) | 0) >> (10));
                vowL24 = cleanZero(Math.trunc(((rawVL24 * sus10)) / 1024));
                vowR24 = cleanZero(Math.trunc(((rawVR24 * sus10)) / 1024));
              }
              var sumL24 = ((vowL24 + consSig24) + intakeSig24);
              var sumR24 = ((vowR24 + consSig24) + intakeSig24);
              var dcL = stepDcBlockQ18(sumL24, dcAccL);
              var dcR = stepDcBlockQ18(sumR24, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), relSamples) : 1024);
              var softL24 = truncDivV3((dcL[0] * 4800000), (2600000 + Math.abs(dcL[0])));
              var softR24 = truncDivV3((dcR[0] * 4800000), (2600000 + Math.abs(dcR[0])));
              var endL24 = cleanZero(Math.trunc(((softL24 * rel10)) / 1024));
              var endR24 = cleanZero(Math.trunc(((softR24 * rel10)) / 1024));
              var outL = clampInt(fsPort.ops.phiCarryDivInto((endL24 * gainBps), 10000, remSvf, 27), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(fsPort.ops.phiCarryDivInto((endR24 * gainBps), 10000, remSvf, 28), (-INT24_MAX), INT24_MAX);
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
          function applyVocalPocketCarveToRangeInt24(bufL, bufR, startSample, endSample, carveQ10In) {
            /* @dqf:L875 [= MESH] */
            if (((!bufL) || (!bufR))) {
              return;
            }
            var carveQ10 = clampInt(((carveQ10In === undefined) ? 812 : carveQ10In), 640, 1024);
            var dipWeightQ10 = (1024 - carveQ10);
            if ((dipWeightQ10 <= 0)) {
              return;
            }
            var s0 = Math.max(0, cleanZero(Math.trunc((startSample || 0))));
            var s1 = Math.min(bufL.length, Math.min(bufR.length, cleanZero(Math.trunc((endSample || 0)))));
            if ((s1 <= s0)) {
              return;
            }
            var bpL = 0;
            var lpL = 0;
            var bpR = 0;
            var lpR = 0;
            var fadeLen = Math.min(384, Math.max(1, ((((s1 - s0)) | 0) >> (2))));
            for (var i = s0; i < s1; i++) {
              var xL = bufL[i];
              var xR = bufR[i];
              var bp0L = bpL;
              var bp0R = bpR;
              var hpL = ((xL - lpL) - bp0L);
              bpL = (bp0L + ((((242 * hpL)) | 0) >> (10)));
              lpL = (lpL + ((((242 * bpL)) | 0) >> (10)));
              var hpR = ((xR - lpR) - bp0R);
              bpR = (bp0R + ((((242 * hpR)) | 0) >> (10)));
              lpR = (lpR + ((((242 * bpR)) | 0) >> (10)));
              var win10 = 1024;
              if (((i - s0) < fadeLen)) {
                win10 = truncDivV3(((i - s0) * 1024), fadeLen);
              } else if (((s1 - i) < fadeLen)) {
                win10 = truncDivV3(((s1 - i) * 1024), fadeLen);
              }
              var effDip = ((((dipWeightQ10 * win10)) | 0) >> (10));
              bufL[i] = (xL - ((((bp0L * effDip)) | 0) >> (10)));
              bufR[i] = (xR - ((((bp0R * effDip)) | 0) >> (10)));
            }
          }
          LV_CACHE.rosenberg = (((typeof (corePort.ops.buildRosenbergTable256)) === "function") ? corePort.ops.buildRosenbergTable256(154) : null);
          LV_CACHE.carriers = [createCarrierTable256(0), createCarrierTable256(1), createCarrierTable256(2), createCarrierTable256(3)];
          function verifyCompiledBrick() {
            if (!((!(LV_PRESETS_6[0].spec.leadRole !== 0)))) return false;
            for (var s = 0; s < LV1_SPAN; s += 19) {
              var code = (LV1_BASE + s);
              var dec = decodeLv12(code);
              if (!((!((dec.code !== code) || (encodeLv12(dec) !== code))))) return false;
            }
            if (!((!(decodeLv12((LV1_LIMIT - 1)).code !== (LV1_LIMIT - 1))))) return false;
            var probes = [LV1_BASE, (LV1_BASE + 1674), (LV1_LIMIT - 1)];
            for (var pi = 0; pi < probes.length; pi++) {
              var pCode = probes[pi];
              var hx = packPatchHex(pCode);
              if (!((!((hx.length !== 11) || (hx.slice(0, 3) !== "LV1"))))) return false;
              var clean = unpackPatchHex(hx);
              if (!((!(((!clean.valid) || (clean.healed !== 0)) || (clean.code !== pCode))))) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) {
                raw4[b] = parseInt(hx.slice((3 + (b * 2)), (5 + (b * 2))), 16);
              }
              for (var bit = 0; bit < 32; bit++) {
                var bi = (((bit) >>> 0) >>> (3));
                var m = (((1) | 0) << ((7 - (bit & 7))));
                raw4[bi] = (raw4[bi] ^ m);
                var badHex = (((("LV1" + byteToHex2(raw4[0])) + byteToHex2(raw4[1])) + byteToHex2(raw4[2])) + byteToHex2(raw4[3]));
                raw4[bi] = (raw4[bi] ^ m);
                var healed = unpackPatchHex(badHex);
                if (!((!((((!healed.valid) || (healed.healed !== 1)) || (healed.flippedBit !== bit)) || (healed.code !== pCode))))) return false;
              }
            }
            var bannedTokens = ["metallica", "nirvana", "alice in chains", "smashing pumpkins", "linkin park", "chris cornell", "soundgarden", "bon jovi", "frampton"];
            for (var pr = 0; pr < LV_PRESETS_6.length; pr++) {
              if (!((!(hasBannedTokenLv(LV_PRESETS_6[pr].id, bannedTokens) || hasBannedTokenLv(LV_PRESETS_6[pr].title, bannedTokens))))) return false;
            }
            var mockPlan = { "barLen": 8, "generatorSeedU32": 2654435769, "lyricTokens": [{ "op": 3, "kind": "noun", "ratio": [1, 1] }, { "op": 12, "kind": "verb", "ratio": [3, 2] }, { "op": 6, "kind": "noun", "ratio": [6, 5] }, { "op": 14, "kind": "verb", "ratio": [9, 8] }], "phrases": [{ "idx": 1, "mvt": 0, "secKind": "verse1", "loud": false, "stemMask8": 79, "startPulse": 0, "pulses": 8, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 2, "mvt": 0, "secKind": "verse1", "loud": false, "stemMask8": 79, "startPulse": 8, "pulses": 8, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 3, "mvt": 0, "secKind": "prechorus", "loud": false, "stemMask8": 127, "startPulse": 16, "pulses": 8, "stopTimeDrop": 2, "chordStage": { "rootNum": 3, "rootDen": 2, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 4, "mvt": 1, "secKind": "chorus1", "loud": true, "stemMask8": 255, "startPulse": 24, "pulses": 8, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 5, "mvt": 1, "secKind": "chorus1", "loud": true, "stemMask8": 255, "startPulse": 32, "pulses": 8, "chordStage": { "rootNum": 4, "rootDen": 3, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }], "events": [] };
            var singerCode = encodeLv12(LV_PRESETS_6[1].spec);
            var planned = planLeadVocalLayer(mockPlan, singerCode, { "voxBias": 0 });
            if (!((!(((!planned.active) || (planned.syllableCount < 6)) || (planned.breathingBars < 2))))) return false;
            for (var me = 0; me < mockPlan.events.length; me++) {
              var ev = mockPlan.events[me];
              if (!((!(ev.phraseIdx === 2)))) return false;
              if (!((!((ev.phraseIdx === 1) && ((ev.relPulse + ev.durPulses) > 6))))) return false;
            }
            var pcm = renderLeadVocalSyllableInt24(mockPlan.events[0], 200, singerCode, 147, 7800, 2654435769);
            if (!((!(((!pcm) || (pcm.peak <= 50000)) || (pcm.peak > INT24_MAX))))) return false;
            var testL = new Int32Array(2400);
            var testR = new Int32Array(2400);
            var beforeE = 0;
            var afterE = 0;
            for (var ti = 0; ti < 2400; ti++) {
              var s1800 = (sin256Q10(((ti * 10) & 255)) * 4000);
              testL[ti] = s1800;
              testR[ti] = s1800;
              if (((ti >= 600) && (ti < 1800))) {
                beforeE += Math.abs(s1800);
              }
            }
            applyVocalPocketCarveToRangeInt24(testL, testR, 0, 2400, 812);
            for (var tj = 600; tj < 1800; tj++) {
              afterE += Math.abs(testL[tj]);
            }
            if (!((!(afterE >= beforeE)))) return false;
            return true;
          }
          var _opsObj = {
            LV1_BASE: LV1_BASE,
            LV1_SPAN: LV1_SPAN,
            LV_PRESETS_6: LV_PRESETS_6,
            normalizeSpec: normalizeSpec,
            encodeLv12: encodeLv12,
            decodeLv12: decodeLv12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            planLeadVocalLayer: planLeadVocalLayer,
            renderLeadVocalSyllableInt24: renderLeadVocalSyllableInt24,
            applyVocalPocketCarveToRangeInt24: applyVocalPocketCarveToRangeInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeLv12,
            decode: decodeLv12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_lead_vocal);
    })();

    return DQF;
  }

  install_music_lead_vocal._dqfInstallId = "install_music_lead_vocal";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lead_vocal);
  }
  if (root && root.DQF) {
    root.DQF.install_music_lead_vocal = install_music_lead_vocal;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lead_vocal: install_music_lead_vocal };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
