/* @dqf-generated-from src/dqf/music_harmony_solo.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_harmony_solo.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_harmony_solo.cart.dqf
 * Bricks (1): dqf.harmony_solo
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_harmony_solo(DQF) {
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
        id: "dqf.harmony_solo",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_core"],
        legacyAlias: "harmonySolo",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit HX1 Overdub Layer Brick (65536..69631) + Shared S20 BarOccupancyGrid Arbiter: governs Channel 6 twin-lead harmonies (6:5/5:4 3rds, 4:3 4ths, 6ths, 2:1 shimmer), <2800 bps rest-gap call-and-response licks, Verse-2 12th-fret bell harmonics/volume swells, and L02 Psi_d Bridge solos.",
          in: "12-bit HX1 spec {harmonyRole, harmonyInterval, soloStyle, earCandyMode, stereoPlacement, blendLevel} or {plan, hxCode12, ixProfile}",
          out: "11-char HX1 Chiral16 patch hex (32/32 1-bit heal), read-only S20 BarOccupancyGrid, and Channel 6 overdub events",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
          title: "12-Bit Twin-Lead, Counter-Hook, Swell/Chime & L02 Bridge Solo Cartridge (HX1)",
          patch: {"prefix": "HX1", "base": 65536, "span": 4096, "fields": [["harmonyRole", 2], ["harmonyInterval", 2], ["soloStyle", 2], ["earCandyMode", 2], ["stereoPlacement", 2], ["blendLevel", 2]]},
          guards: ["Include code: w in decodeHx12 output (CLASS-17) and heal 32/32 MSB-first 1-bit flips across HX1 wire words.", "Gate call-and-response answer licks strictly to resting pulses when S20 barLoadBps < 2800 and mute overdubs above 4142 bps or inside stopTimeDrop vacuums.", "Reject any HX1 note or nodal bell harmonic sitting 160..1380 cent-tenths (16..138c) from active chord tones or simultaneous Ch 1 notes (CLASS-12 / CLASS-23)."]
        },
        uiSpec: {"socketKind": "music_shaper", "controls": [{"key": "harmonyRole", "label": "HX1 Layer Role", "bits": 2, "min": 0, "max": 3, "def": 2, "options": ["0: Off (Single Lead)", "1: Twin + Bridge Solo", "2: Call/Resp + Twin + Solo", "3: Full Dual Showcase"]}, {"key": "harmonyInterval", "label": "Twin Interval", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Diatonic 3rds (6:5/5:4)", "1: Parallel 4ths (4:3)", "2: Diatonic 6ths (8:5/5:3)", "3: 2:1 Octave Shimmer"]}, {"key": "soloStyle", "label": "Bridge Solo Engine", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Singing Melodic Arch", "1: L02 Psi_d + Double-Stops", "2: Blues Bends + Pinch", "3: Ammann-239 Shred"]}, {"key": "earCandyMode", "label": "Turnaround Candy", "bits": 2, "min": 0, "max": 3, "def": 3, "options": ["0: Off (Pure Pick)", "1: 12th-Fret Bell Chimes", "2: Volume-Pedal Swells", "3: Hybrid Bells + Swells"]}, {"key": "stereoPlacement", "label": "Ch 6 Pan Stage", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Opposite Ch 1 Lead", "1: Center-Mid Pocket", "2: Alternating L<->R", "3: Wide Haas Solo"]}, {"key": "blendLevel", "label": "Ch 6 Blend Trim", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Tucked Glue (72%)", "1: Balanced Twin (92%)", "2: Forward Dual (110%)", "3: Spotlight Solo (128%)"]}]},
        datum: function () { return {"harmonyRole": 2, "harmonyInterval": 0, "soloStyle": 1, "earCandyMode": 3, "stereoPlacement": 0, "blendLevel": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var l02Port = ports["dqf.l02_tape"];
          var s20Port = ports["dqf.s20_damper"];
          var corePort = ports["dqf.music_core"];
          var HX1_BASE = 65536;
          var HX1_SPAN = 4096;
          var HX1_LIMIT = 69632;
          var HX1_WIRE_TAG = 4096;
          var BLEND_PCT_4 = [72, 92, 110, 128];
          var CANON_SCALE_RATIOS_7 = [[1, 1], [9, 8], [6, 5], [5, 4], [4, 3], [3, 2], [8, 5], [5, 3], [16, 9], [9, 5]];
          var HX_PRESETS_6 = [{"id": "studio_twin_and_solo", "title": "Studio Twin-Lead, Verse-2 Answers & L02 Bridge Solo (Default)", "spec": {"harmonyRole": 2, "harmonyInterval": 0, "soloStyle": 1, "earCandyMode": 3, "stereoPlacement": 0, "blendLevel": 1}}, {"id": "seattle_fourth_sludge", "title": "90s Grunge / Sludge 4:3 Parallel 4ths, Bell Chimes & Bend Solo", "spec": {"harmonyRole": 2, "harmonyInterval": 1, "soloStyle": 2, "earCandyMode": 1, "stereoPlacement": 0, "blendLevel": 2}}, {"id": "maiden_arena_thirds", "title": "Arena Dual-Guitar 6:5 / 5:4 Twin 3rds & Ammann Metric Solo", "spec": {"harmonyRole": 3, "harmonyInterval": 0, "soloStyle": 3, "earCandyMode": 0, "stereoPlacement": 0, "blendLevel": 2}}, {"id": "postrock_swell_chimes", "title": "Atmospheric Volume-Pedal Swells, 12th-Fret Harmonics & Octave Shimmer", "spec": {"harmonyRole": 2, "harmonyInterval": 3, "soloStyle": 0, "earCandyMode": 3, "stereoPlacement": 2, "blendLevel": 1}}, {"id": "blues_double_stop_spotlight", "title": "6ths Chorus Harmony + Spotlight Oblique Double-Stop Bridge Solo", "spec": {"harmonyRole": 1, "harmonyInterval": 2, "soloStyle": 2, "earCandyMode": 0, "stereoPlacement": 1, "blendLevel": 3}}, {"id": "bypass_hx1_off", "title": "Off \u2014 Single Lead Guitar Only (Bypass HX1 Channel 6 Layer)", "spec": {"harmonyRole": 0, "harmonyInterval": 0, "soloStyle": 0, "earCandyMode": 0, "stereoPlacement": 0, "blendLevel": 1}}];
          function clampInt(v, lo, hi) {
            /* @dqf:L127 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L133 [= MESH] */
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
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatioLocal(numIn, denIn) {
            /* @dqf:L151 [= MESH] */
            var n = Math.max(1, Math.abs(cleanZero(Math.trunc((numIn || 1)))));
            var d = Math.max(1, Math.abs(cleanZero(Math.trunc((denIn || 1)))));
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while (((n < d) && (n < 268435456))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              n = (n * 2);
            }
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while (((n >= (2 * d)) && (d < 268435456))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              d = (d * 2);
            }
            var g = gcdInt(n, d);
            return [Math.max(1, truncDivV3(n, g)), Math.max(1, truncDivV3(d, g))];
          }
          function approxCentsTenthsRatio(numIn, denIn) {
            /* @dqf:L165 [= MESH] */
            var folded = foldOctaveRatioLocal(numIn, denIn);
            var n = folded[0];
            var d = folded[1];
            if ((n === d)) {
              return 0;
            }
            var bits12 = 0;
            var curN = n;
            var curD = d;
            for (var b = 11; b >= 0; b--) {
              var _wbCap_4 = 1048576, _wbCnt_4 = 0;
              while (((curN > 46340) || (curD > 46340))) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                curN = Math.max(1, (((curN) >>> 0) >>> (1)));
                curD = Math.max(1, (((curD) >>> 0) >>> (1)));
              }
              var sqN = (curN * curN);
              var sqD = (curD * curD);
              if ((sqN >= (2 * sqD))) {
                bits12 = (bits12 | (((1) | 0) << (b)));
                curN = sqN;
                curD = (2 * sqD);
              } else {
                curN = sqN;
                curD = sqD;
              }
              var g = gcdInt(curN, curD);
              if ((g > 1)) {
                curN = truncDivV3(curN, g);
                curD = truncDivV3(curD, g);
              }
            }
            return clampInt(cleanZero(Math.trunc((((bits12 * 12000) + 2048)) / 4096)), 0, 11999);
          }
          function circDistTenths(cA, cB) {
            /* @dqf:L200 [= MESH] */
            var diff = (Math.abs((cleanZero(Math.trunc((cA || 0))) - cleanZero(Math.trunc((cB || 0))))) % 12000);
            return ((diff > 6000) ? (12000 - diff) : diff);
          }
          function crc16Hx1(word16) {
            /* @dqf:L206 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 46741) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L220 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8UpperHx(s) {
            /* @dqf:L226 [= MESH] */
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
          function hasBannedTokenHx(txt, list) {
            /* @dqf:L240 [= MESH] */
            var low = String((txt || "")).toLowerCase();
            for (var i = 0; i < list.length; i++) {
              if ((low.indexOf(list[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L251 [= MESH] */
            var r = unpackPatchHex(rawStr);
            var isOk = Boolean((r && r.valid));
            return { "ok": isOk, "valid": (isOk ? 1 : 0), "healed": Boolean((isOk && r.healed)), "code": r.code, "spec": r.spec, "decoded": r.spec, "healedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "flippedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function decodeHx12OrHex(codeOrHex) {
            /* @dqf:L258 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeHx12(codeOrHex);
          }
          function normalizeSpec(specIn) {
            /* @dqf:L266 [= MESH] */
            var s = (specIn || {});
            return { "harmonyRole": clampInt(((s.harmonyRole === undefined) ? 2 : s.harmonyRole), 0, 3), "harmonyInterval": clampInt(((s.harmonyInterval === undefined) ? 0 : s.harmonyInterval), 0, 3), "soloStyle": clampInt(((s.soloStyle === undefined) ? 1 : s.soloStyle), 0, 3), "earCandyMode": clampInt(((s.earCandyMode === undefined) ? 3 : s.earCandyMode), 0, 3), "stereoPlacement": clampInt(((s.stereoPlacement === undefined) ? 0 : s.stereoPlacement), 0, 3), "blendLevel": clampInt(((s.blendLevel === undefined) ? 1 : s.blendLevel), 0, 3) };
          }
          function encodeHx12(specIn) {
            /* @dqf:L272 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = cleanZero(Math.trunc(specIn));
              if (((cNum < HX1_BASE) || (cNum >= HX1_LIMIT))) {
                throw new RangeError((("dqf.harmony_solo: out-of-keyway HX1 code " + specIn) + " (expected 65536..69631)"));
              }
              return cNum;
            }
            var s = normalizeSpec(specIn);
            var idx12 = (((((((s.harmonyRole & 3) | ((((s.harmonyInterval & 3)) | 0) << (2))) | ((((s.soloStyle & 3)) | 0) << (4))) | ((((s.earCandyMode & 3)) | 0) << (6))) | ((((s.stereoPlacement & 3)) | 0) << (8))) | ((((s.blendLevel & 3)) | 0) << (10))) & 4095);
            return (HX1_BASE + idx12);
          }
          function decodeHx12(codeIn) {
            /* @dqf:L286 [= MESH] */
            var raw = cleanZero(Math.trunc(((codeIn === undefined) ? (HX1_BASE + 1234) : codeIn)));
            if (((codeIn !== undefined) && (((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn))) || (raw < HX1_BASE)) || (raw >= HX1_LIMIT)))) {
              throw new RangeError((("dqf.harmony_solo: out-of-keyway HX1 code " + codeIn) + " (expected 65536..69631)"));
            }
            var idx12 = (raw - HX1_BASE);
            var w = (HX1_BASE + idx12);
            var harmonyRole = (idx12 & 3);
            var harmonyInterval = ((((idx12) >>> 0) >>> (2)) & 3);
            var soloStyle = ((((idx12) >>> 0) >>> (4)) & 3);
            var earCandyMode = ((((idx12) >>> 0) >>> (6)) & 3);
            var stereoPlacement = ((((idx12) >>> 0) >>> (8)) & 3);
            var blendLevel = ((((idx12) >>> 0) >>> (10)) & 3);
            return { "code": w, "harmonyRole": harmonyRole, "harmonyInterval": harmonyInterval, "soloStyle": soloStyle, "earCandyMode": earCandyMode, "stereoPlacement": stereoPlacement, "blendLevel": blendLevel, "blendPct": BLEND_PCT_4[blendLevel], "panSign": ((stereoPlacement === 1) ? 0 : (-1)) };
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L303 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeHx12(specOrCode) : encodeHx12((specOrCode || {})));
            var idx12 = ((code - HX1_BASE) & 4095);
            var word16 = (HX1_WIRE_TAG | idx12);
            var tag16 = crc16Hx1(word16);
            return (((("HX1" + byteToHex2(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2((word16 & 255))) + byteToHex2(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L312 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "HX1")) || (!isHex8UpperHx(s.slice(3))))) {
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeHx12({}), "spec": normalizeSpec({}) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === HX1_WIRE_TAG) && (crc16Hx1(w0) === c0))) {
              var exactCode = (HX1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeHx12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === HX1_WIRE_TAG) && (crc16Hx1(candW) === candC))) {
                var healedCode = (HX1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeHx12(healedCode) };
              }
            }
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeHx12({}), "spec": normalizeSpec({}) };
          }
          function getPresetById(presetId) {
            /* @dqf:L343 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < HX_PRESETS_6.length; i++) {
              if ((HX_PRESETS_6[i].id === want)) {
                return HX_PRESETS_6[i];
              }
            }
            return HX_PRESETS_6[0];
          }
          function buildChordCentsList(chordStage) {
            /* @dqf:L354 [= MESH] */
            var ch = (chordStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] });
            var rN = Math.max(1, cleanZero(Math.trunc((ch.rootNum || 1))));
            var rD = Math.max(1, cleanZero(Math.trunc((ch.rootDen || 1))));
            var ivs = ((Array.isArray(ch.intervals) && (ch.intervals.length > 0)) ? ch.intervals : [[1, 1], (ch.minor ? [6, 5] : [5, 4]), [3, 2]]);
            var out = [];
            for (var i = 0; i < ivs.length; i++) {
              var iv = ivs[i];
              var c = approxCentsTenthsRatio((rN * Math.max(1, cleanZero(Math.trunc((iv[0] || 1))))), (rD * Math.max(1, cleanZero(Math.trunc((iv[1] || 1))))));
              out.push(c);
            }
            return out;
          }
          function ratioClashesWithChordOrLead(candRatio, chordCents, leadCentsOpt, requireNonUnisonLead) {
            /* @dqf:L369 [= MESH] */
            var candC = approxCentsTenthsRatio(candRatio[0], candRatio[1]);
            for (var i = 0; i < chordCents.length; i++) {
              var d = circDistTenths(candC, chordCents[i]);
              if (((d >= 160) && (d <= 1400))) {
                return true;
              }
            }
            if (((leadCentsOpt !== undefined) && (leadCentsOpt >= 0))) {
              var dLead = circDistTenths(candC, leadCentsOpt);
              if (((dLead >= 150) && (dLead <= 1400))) {
                return true;
              }
              if ((requireNonUnisonLead && (dLead < 150))) {
                return true;
              }
            }
            return false;
          }
          function compileBarOccupancyGrid(planIn) {
            /* @dqf:L390 [= MESH] */
            var plan = (planIn || {});
            var phrases = (Array.isArray(plan.phrases) ? plan.phrases : []);
            var events = (Array.isArray(plan.events) ? plan.events : []);
            var defaultBarLen = Math.max(4, Math.min(16, cleanZero(Math.trunc((plan.barLen || 8)))));
            var bars = [];
            for (var p = 0; p < phrases.length; p++) {
              var ph = (phrases[p] || {});
              var bLen = Math.max(4, Math.min(16, cleanZero(Math.trunc((ph.pulses || defaultBarLen)))));
              var stopDrop = Math.max(0, Math.min(bLen, cleanZero(Math.trunc((ph.stopTimeDrop || 0)))));
              var vacMask = ((stopDrop > 0) ? (((((((1) | 0) << (stopDrop)) - 1)) | 0) << ((bLen - stopDrop))) : 0);
              var fillSpan = (ph.isSectionEndBar ? Math.min(4, Math.max(2, cleanZero(Math.trunc((bLen) / 2)))) : (ph.isFillBar ? 1 : 0));
              var drumFillMask = ((fillSpan > 0) ? (((((((1) | 0) << (fillSpan)) - 1)) | 0) << ((bLen - fillSpan))) : 0);
              var mask8 = ((ph.stemMask8 !== undefined) ? (ph.stemMask8 & 255) : ((((ph.stemMask4 === undefined) ? 15 : ph.stemMask4) & 15) | 240));
              bars.push({ "barIdx": p, "secKind": String((ph.secKind || "verse1")), "loud": (ph.loud ? 1 : 0), "stemMask8": mask8, "startPulse": Math.max(0, cleanZero(Math.trunc((ph.startPulse || (p * bLen))))), "pulses": bLen, "stopTimeDrop": stopDrop, "isFillBar": (ph.isFillBar ? 1 : 0), "isSectionEndBar": (ph.isSectionEndBar ? 1 : 0), "chordStage": (ph.chordStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] }), "chordChangesNextBar": 0, "leadOnsetMask": 0, "leadBusyMask": 0, "leadNoteCount": 0, "leadPalmCount": 0, "drumFillMask": (drumFillMask | vacMask), "restMask": 0, "restCount": 0, "chordCents": buildChordCentsList(ph.chordStage), "leadCentsByPulse": new Int32Array(bLen), "rawLoadBps": 0, "s20Dc": [0, 0], "barLoadBps": 0, "allowAnswerLick": 0, "allowTwinHarmony": 0, "sustainedPadOnly": 0, "overdubMuted": 0 });
              for (var li = 0; li < bLen; li++) {
                bars[p].leadCentsByPulse[li] = (-1);
              }
            }
            var bp = 0;
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while (((bp + 1) < bars.length)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var cA = bars[bp].chordStage;
              var cB = bars[(bp + 1)].chordStage;
              if ((((cA.rootNum !== cB.rootNum) || (cA.rootDen !== cB.rootDen)) || (Boolean(cA.minor) !== Boolean(cB.minor)))) {
                bars[bp].chordChangesNextBar = 1;
              }
              bp += 1;
            }
            for (var ei = 0; ei < events.length; ei++) {
              var ev = events[ei];
              if (((!ev) || (ev.kind !== "riff_note"))) {
                continue;
              }
              if ((ev.overdubChannel && (ev.overdubChannel !== 1))) {
                continue;
              }
              if ((ev.role === "verse_g2_dyad_answer")) {
                continue;
              }
              var pIdx = ((ev.phraseIdx !== undefined) ? cleanZero(Math.trunc(ev.phraseIdx)) : (-1));
              if (((pIdx < 0) || (pIdx >= bars.length))) {
                continue;
              }
              var bObj = bars[pIdx];
              var relP = clampInt(((ev.relPulse !== undefined) ? ev.relPulse : (ev.pulse - bObj.startPulse)), 0, (bObj.pulses - 1));
              var durP = clampInt((ev.durPulses || 1), 1, (bObj.pulses - relP));
              bObj.leadOnsetMask = (bObj.leadOnsetMask | (((1) | 0) << (relP)));
              bObj.leadNoteCount += 1;
              if (ev.palm) {
                bObj.leadPalmCount += 1;
              }
              var rPair = (Array.isArray(ev.ratio) ? ev.ratio : [1, 1]);
              var cTenths = approxCentsTenthsRatio(rPair[0], rPair[1]);
              for (var dp = 0; dp < durP; dp++) {
                var slot = (relP + dp);
                if ((slot < bObj.pulses)) {
                  bObj.leadBusyMask = (bObj.leadBusyMask | (((1) | 0) << (slot)));
                  bObj.leadCentsByPulse[slot] = cTenths;
                }
              }
            }
            var ampRing8 = [];
            var totalLoad = 0;
            var maxLoad = 0;
            var s20Ops = s20Port.ops;
            for (var k = 0; k < bars.length; k++) {
              var bar = bars[k];
              var fullMask = ((((1) | 0) << (bar.pulses)) - 1);
              var blocked = ((bar.leadBusyMask | bar.drumFillMask) & fullMask);
              bar.restMask = ((blocked ^ (-1)) & fullMask);
              var rCnt = 0;
              var busyCnt = 0;
              for (var q = 0; q < bar.pulses; q++) {
                if ((((((bar.restMask) >>> 0) >>> (q)) & 1) === 1)) {
                  rCnt += 1;
                }
                if ((((((bar.leadBusyMask) >>> 0) >>> (q)) & 1) === 1)) {
                  busyCnt += 1;
                }
              }
              bar.restCount = rCnt;
              var baseSecBps = (bar.loud ? 1560 : ((((bar.secKind === "intro") || (bar.secKind === "breakdown")) || (bar.secKind === "outro")) ? 680 : 940));
              var noteBps = (truncDivV3((busyCnt * 1720), Math.max(1, bar.pulses)) + (bar.leadNoteCount * 95));
              var fillBps = (bar.isSectionEndBar ? 440 : (bar.isFillBar ? 180 : 0));
              bar.rawLoadBps = clampInt(((baseSecBps + noteBps) + fillBps), 0, 5200);
              var amp10 = clampInt(cleanZero(Math.trunc(((bar.rawLoadBps * 10)) / 4142)), 0, 13);
              ampRing8.push(amp10);
              if ((ampRing8.length > 8)) {
                ampRing8.shift();
              }
              var s20Dc = s20Ops.dqf8TickDcZ2(ampRing8);
              bar.s20Dc = [s20Dc[0], s20Dc[1]];
              var s20Centi = ((z2Port.ops.cmpZ2(s20Dc[0], s20Dc[1], 0, 0) > 0) ? Math.max(0, s20Ops.dcZ2ToCenti(s20Dc[0], s20Dc[1])) : 0);
              var s20Scaled = clampInt(cleanZero(Math.trunc(((s20Centi * 4142)) / 100)), 0, 5200);
              bar.barLoadBps = clampInt(cleanZero(Math.trunc((((bar.rawLoadBps * 65) + (s20Scaled * 35))) / 100)), 0, 5200);
              bar.l12Band = corePort.ops.evalL12PreloadBand(bar.barLoadBps);
              totalLoad += bar.barLoadBps;
              if ((bar.barLoadBps > maxLoad)) {
                maxLoad = bar.barLoadBps;
              }
              var hasStopVacuum = (bar.stopTimeDrop > 0);
              bar.overdubMuted = ((hasStopVacuum || (bar.barLoadBps > 4142)) ? 1 : 0);
              bar.sustainedPadOnly = (((!bar.overdubMuted) && (bar.barLoadBps >= 3600)) ? 1 : 0);
              bar.allowTwinHarmony = (((!bar.overdubMuted) && (bar.barLoadBps <= 4142)) ? 1 : 0);
              bar.allowAnswerLick = (((((!bar.overdubMuted) && (!bar.isSectionEndBar)) && (bar.barLoadBps < 2800)) && (bar.restCount >= 2)) ? 1 : 0);
            }
            return { "barCount": bars.length, "avgLoadBps": ((bars.length > 0) ? truncDivV3(totalLoad, bars.length) : 0), "maxLoadBps": maxLoad, "ceilingBps": 4142, "answerCeilingBps": 2800, "bars": bars };
          }
          function selectHarmonyRatioForBar(hxCfg, chordStage, pulseIdx) {
            /* @dqf:L500 [= MESH] */
            var isMinor = Boolean((chordStage && chordStage.minor));
            var mode = hxCfg.harmonyInterval;
            if ((mode === 1)) {
              return [4, 3];
            }
            if ((mode === 2)) {
              return (isMinor ? [8, 5] : [5, 3]);
            }
            if ((mode === 3)) {
              return (((pulseIdx & 2) === 0) ? [2, 1] : [3, 2]);
            }
            return (isMinor ? [6, 5] : [5, 4]);
          }
          function pickConsonantChordToneRatio(chordStage, chordCents, leadCentsOpt, choiceIdx, requireNonUnison) {
            /* @dqf:L516 [= MESH] */
            var ch = (chordStage || { "rootNum": 1, "rootDen": 1, "minor": false });
            var rN = Math.max(1, cleanZero(Math.trunc((ch.rootNum || 1))));
            var rD = Math.max(1, cleanZero(Math.trunc((ch.rootDen || 1))));
            var relPool = (ch.minor ? [[1, 1], [3, 2], [6, 5], [9, 8], [4, 3], [8, 5]] : [[1, 1], [3, 2], [5, 4], [9, 8], [4, 3], [5, 3]]);
            var n = relPool.length;
            var start = (Math.abs(cleanZero(Math.trunc((choiceIdx || 0)))) % n);
            for (var i = 0; i < n; i++) {
              var rel = relPool[((start + i) % n)];
              var homeR = foldOctaveRatioLocal((rN * rel[0]), (rD * rel[1]));
              if ((!ratioClashesWithChordOrLead(homeR, chordCents, leadCentsOpt, requireNonUnison))) {
                return homeR;
              }
            }
            return foldOctaveRatioLocal(rN, rD);
          }
          function buildBridgeSoloEventsForBar(bar, ph, hxCfg, barInBridge, bridgeBarCount, seedU32) {
            /* @dqf:L534 [= MESH] */
            var out = [];
            var bLen = bar.pulses;
            var chSt = bar.chordStage;
            var rN = Math.max(1, cleanZero(Math.trunc((chSt.rootNum || 1))));
            var rD = Math.max(1, cleanZero(Math.trunc((chSt.rootDen || 1))));
            var seedPair = (Array.isArray(ph.seed) ? [cleanZero(Math.trunc((ph.seed[0] || 7))), cleanZero(Math.trunc((ph.seed[1] || 5)))] : [17, 12]);
            if (((seedPair[0] === 0) && (seedPair[1] === 0))) {
              seedPair = [17, 12];
            }
            var tape = l02Port.encode(seedPair);
            var full = ((l02Port.ops && ((typeof (l02Port.ops.decodeFull)) === "function")) ? l02Port.ops.decodeFull(tape) : null);
            var traj = (((full && Array.isArray(full.trajectory)) && (full.trajectory.length > 0)) ? full.trajectory : [seedPair]);
            var panMode = hxCfg.stereoPlacement;
            var soloPan = ((panMode === 1) ? 0 : ((panMode === 0) ? (-1) : (((barInBridge & 1) === 0) ? (-1) : 1)));
            var soloGain = clampInt(cleanZero(Math.trunc(((32 * hxCfg.blendPct)) / 100)), 18, 42);
            var isFinalBridgeBar = ((barInBridge + 1) >= bridgeBarCount);
            var orderedLadder = (chSt.minor ? [[1, 1], [6, 5], [4, 3], [3, 2], [8, 5]] : [[1, 1], [9, 8], [5, 4], [3, 2], [5, 3]]);
            var ladderLen = orderedLadder.length;
            var degPos = ((barInBridge + (seedU32 & 3)) % ladderLen);
            var activeLimit = (((!isFinalBridgeBar) && ((barInBridge & 1) === 1)) ? Math.max(4, (bLen - 1)) : ((bar.stopTimeDrop > 0) ? (bLen - bar.stopTimeDrop) : bLen));
            var cursor = 0;
            var stepIdx = 0;
            var prevHomeRatio = foldOctaveRatioLocal((rN * 9), (rD * 8));
            var _wbCap_6 = 1048576, _wbCnt_6 = 0;
            while ((cursor < activeLimit)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var rem = (activeLimit - cursor);
              var durP = 2;
              if ((hxCfg.soloStyle === 3)) {
                var amBit = prngPort.ops.AMMANN_239[((((bar.barIdx * 13) + cursor) + (seedU32 & 63)) % 239)];
                durP = ((((amBit === 1) && (rem >= 2)) && ((cursor & 1) === 0)) ? Math.min(rem, 3) : 1);
              } else if (((cursor === 0) && (rem >= 4))) {
                durP = (((barInBridge & 1) === 0) ? 2 : 3);
              } else if (((rem >= 3) && ((stepIdx === 1) || isFinalBridgeBar))) {
                durP = Math.min(rem, ((isFinalBridgeBar && (rem <= 4)) ? rem : 3));
              } else {
                durP = Math.min(2, rem);
              }
              var tStep = traj[(stepIdx % traj.length)];
              var dirSign = (((((cleanZero(Math.trunc((tStep[0] || 1))) + stepIdx) + barInBridge) & 2) === 0) ? 1 : (-1));
              if (isFinalBridgeBar) {
                dirSign = 1;
              }
              degPos = (((degPos + dirSign) + ladderLen) % ladderLen);
              var candRel = orderedLadder[degPos];
              var targetRatio = foldOctaveRatioLocal((rN * candRel[0]), (rD * candRel[1]));
              if (ratioClashesWithChordOrLead(targetRatio, bar.chordCents, (-1), false)) {
                targetRatio = pickConsonantChordToneRatio(chSt, bar.chordCents, (-1), degPos, false);
              }
              var prevRatio = prevHomeRatio;
              if ((ratioClashesWithChordOrLead(prevRatio, bar.chordCents, (-1), false) || ((prevRatio[0] === targetRatio[0]) && (prevRatio[1] === targetRatio[1])))) {
                var prevDeg = (((degPos - 1) + ladderLen) % ladderLen);
                prevRatio = foldOctaveRatioLocal((rN * orderedLadder[prevDeg][0]), (rD * orderedLadder[prevDeg][1]));
                if (ratioClashesWithChordOrLead(prevRatio, bar.chordCents, (-1), false)) {
                  prevRatio = targetRatio;
                }
              }
              prevHomeRatio = targetRatio;
              var useDoubleStop = Boolean(((((hxCfg.soloStyle === 2) && (durP >= 3)) && isFinalBridgeBar) && ((cursor + durP) >= activeLimit)));
              var usePinch = Boolean((((((hxCfg.soloStyle === 2) && (durP >= 2)) && isFinalBridgeBar) && (cursor === 0)) && (!useDoubleStop)));
              var useSlide = Boolean(((durP >= 2) && ((useDoubleStop || (stepIdx === 0)) || ((stepIdx & 1) === 1))));
              var soloOctMul = ((isFinalBridgeBar && ((cursor + durP) >= activeLimit)) ? 2 : 1);
              out.push({ "kind": "riff_note", "overdubChannel": 6, "role": "hx_bridge_solo", "mvt": ph.mvt, "secKind": bar.secKind, "loud": true, "stemMask4": ph.stemMask4, "stemMask8": (bar.stemMask8 | 32), "phraseIdx": bar.barIdx, "pulse": (bar.startPulse + cursor), "relPulse": cursor, "durPulses": durP, "ratio": targetRatio, "graceFromRatio": (useSlide ? prevRatio : null), "transitionSlide": useSlide, "obliquePedalBend": useDoubleStop, "pinchHarmonic": usePinch, "hxVibrato": (durP >= 2), "hxPanSign": ((panMode === 2) ? (((stepIdx & 1) === 0) ? (-1) : 1) : soloPan), "hxGainPct": soloGain, "hxHaasWide": (panMode === 3), "octaveMul": soloOctMul, "gate": 2, "palm": false, "pair": seedPair, "chordStage": chSt, "nextChordStage": (ph.nextChordStage || chSt), "chordChangesNextBar": Boolean(bar.chordChangesNextBar) });
              cursor += durP;
              stepIdx += 1;
            }
            return out;
          }
          function planHarmonySoloLayer(planIn, hxCode12In, optIxProfile) {
            /* @dqf:L603 [= MESH] */
            var plan = (planIn || {});
            var hxCfg = decodeHx12(hxCode12In);
            var grid = compileBarOccupancyGrid(plan);
            if ((((hxCfg.harmonyRole === 0) || (!Array.isArray(plan.phrases))) || (!Array.isArray(plan.events)))) {
              return { "active": 0, "hxCode12": hxCfg.code, "patchHex": packPatchHex(hxCfg.code), "grid": grid, "addedEvents": [], "twinTaggedCount": 0, "soloBarCount": 0, "answerBarCount": 0, "earCandyCount": 0 };
            }
            var ixProf = (optIxProfile || {});
            var hookLvl = ((ixProf.melodyHookLevel !== undefined) ? clampInt(ixProf.melodyHookLevel, 0, 3) : 2);
            var harmBias = ((ixProf.harmBias !== undefined) ? clampInt(ixProf.harmBias, (-24), 24) : 0);
            var seedU32 = ((cleanZero(Math.trunc((plan.generatorSeedU32 || 2654435769)))) >>> 0);
            var secRunIdx = new Int32Array(grid.bars.length);
            var bridgeTotalBars = 0;
            var curSec = "";
            var runCounter = 0;
            for (var bi = 0; bi < grid.bars.length; bi++) {
              var sk = grid.bars[bi].secKind;
              if ((sk !== curSec)) {
                curSec = sk;
                runCounter = 0;
              } else {
                runCounter += 1;
              }
              secRunIdx[bi] = runCounter;
              if (((sk === "bridge") || (sk === "climax"))) {
                bridgeTotalBars += 1;
              }
            }
            var soloBridgeBarMap = new Uint8Array(grid.bars.length);
            var addedEvents = [];
            var soloBarCount = 0;
            var answerBarCount = 0;
            var earCandyCount = 0;
            var bridgeSeen = 0;
            for (var b = 0; b < grid.bars.length; b++) {
              var bar = grid.bars[b];
              var ph = (plan.phrases[b] || {});
              var skHere = bar.secKind;
              var barInSec = secRunIdx[b];
              var ch6Allowed = ((((bar.stemMask8 & 32) !== 0) || (skHere === "bridge")) || (skHere === "climax"));
              if (bar.overdubMuted) {
                continue;
              }
              if ((((skHere === "bridge") || (skHere === "climax")) && ch6Allowed)) {
                var soloEvs = buildBridgeSoloEventsForBar(bar, ph, hxCfg, bridgeSeen, Math.max(1, bridgeTotalBars), seedU32);
                if ((soloEvs.length > 0)) {
                  soloBridgeBarMap[b] = 1;
                  soloBarCount += 1;
                  for (var sei = 0; sei < soloEvs.length; sei++) {
                    addedEvents.push(soloEvs[sei]);
                  }
                }
                bridgeSeen += 1;
                continue;
              }
              if (((skHere === "intro") || (skHere === "verse1"))) {
                continue;
              }
              if (((!ch6Allowed) && (hxCfg.harmonyRole < 3))) {
                continue;
              }
              var isQuietDynamicSec = (((skHere === "verse2") || (skHere === "prechorus")) || (skHere === "breakdown"));
              var isTurnaroundSlot = (((barInSec & 3) === 3) || ((skHere === "breakdown") && ((barInSec & 1) === 0)));
              if ((((((hxCfg.earCandyMode > 0) && isQuietDynamicSec) && isTurnaroundSlot) && (!bar.isSectionEndBar)) && (bar.barLoadBps <= 3800))) {
                var useBellHere = ((hxCfg.earCandyMode === 1) ? true : ((hxCfg.earCandyMode === 2) ? false : ((bar.barIdx & 1) === 0)));
                var candyPulse = (useBellHere ? Math.max(0, (bar.pulses - 2)) : 0);
                var candyDurP = (useBellHere ? Math.min(2, (bar.pulses - candyPulse)) : Math.min(4, bar.pulses));
                var rN0 = Math.max(1, cleanZero(Math.trunc((bar.chordStage.rootNum || 1))));
                var rD0 = Math.max(1, cleanZero(Math.trunc((bar.chordStage.rootDen || 1))));
                var fifthCand = foldOctaveRatioLocal((rN0 * 3), (rD0 * 2));
                var allowFifthNode = (!ratioClashesWithChordOrLead(fifthCand, bar.chordCents, (-1), false));
                addedEvents.push({ "kind": "hx_ear_candy", "candyKind": (useBellHere ? "bell_harm" : "amb_swell"), "overdubChannel": 6, "mvt": ph.mvt, "secKind": skHere, "loud": false, "stemMask8": (bar.stemMask8 | 32), "phraseIdx": b, "pulse": (bar.startPulse + candyPulse), "relPulse": candyPulse, "durPulses": candyDurP, "allowFifthNode": (allowFifthNode ? 1 : 0), "chordStage": bar.chordStage, "chordChangesNextBar": Boolean(bar.chordChangesNextBar), "hxPanSign": ((hxCfg.stereoPlacement === 1) ? 0 : corePort.ops.quad4PanFromPhase(b, bar.barLoadBps)), "hxGainPct": clampInt(cleanZero(Math.trunc((((useBellHere ? 25 : 22) * hxCfg.blendPct)) / 100)), 12, 34) });
                earCandyCount += 1;
              }
              var effAnswerCeil = clampInt(((2800 + (harmBias * 15)) + ((hookLvl - 2) * 140)), 2200, 3200);
              var canAnswerHere = ((((((hxCfg.harmonyRole >= 2) && (!bar.isSectionEndBar)) && (bar.barLoadBps < effAnswerCeil)) && (bar.restCount >= 2)) && (((skHere === "verse2") || (skHere === "prechorus")) || ((hxCfg.harmonyRole === 3) && (bar.loud === 1)))) && (hookLvl >= 1));
              if ((canAnswerHere && (((barInSec & 1) === 1) || (hxCfg.harmonyRole === 3)))) {
                var halfBar = cleanZero(Math.trunc((bar.pulses) / 2));
                var ansPulses = [];
                for (var rp = halfBar; rp < bar.pulses; rp++) {
                  if ((((((bar.restMask) >>> 0) >>> (rp)) & 1) === 1)) {
                    ansPulses.push(rp);
                    if ((ansPulses.length >= 2)) {
                      break;
                    }
                  }
                }
                if ((ansPulses.length === 0)) {
                  for (var rp0 = 1; rp0 < halfBar; rp0++) {
                    if ((((((bar.restMask) >>> 0) >>> (rp0)) & 1) === 1)) {
                      ansPulses.push(rp0);
                      if ((ansPulses.length >= 2)) {
                        break;
                      }
                    }
                  }
                }
                if ((ansPulses.length > 0)) {
                  for (var ai = 0; ai < ansPulses.length; ai++) {
                    var aPulse = ansPulses[ai];
                    var nextIsContig = (((ai + 1) < ansPulses.length) && (ansPulses[(ai + 1)] === (aPulse + 1)));
                    var aDur = ((((ai === (ansPulses.length - 1)) && ((aPulse + 2) <= bar.pulses)) && (((((bar.restMask) >>> 0) >>> ((aPulse + 1))) & 1) === 1)) ? 2 : 1);
                    var aRatio = pickConsonantChordToneRatio(bar.chordStage, bar.chordCents, bar.leadCentsByPulse[aPulse], ((b + ai) + 1), true);
                    addedEvents.push({ "kind": "riff_note", "overdubChannel": 6, "role": "hx_answer_lick", "mvt": ph.mvt, "secKind": skHere, "loud": Boolean(bar.loud), "stemMask4": ph.stemMask4, "stemMask8": (bar.stemMask8 | 32), "phraseIdx": b, "pulse": (bar.startPulse + aPulse), "relPulse": aPulse, "durPulses": aDur, "ratio": aRatio, "hxVibrato": (aDur >= 2), "hxPanSign": ((hxCfg.stereoPlacement === 1) ? 0 : corePort.ops.quad4PanFromPhase((b + ai), bar.barLoadBps)), "hxGainPct": clampInt(cleanZero(Math.trunc(((24 * hxCfg.blendPct)) / 100)), 14, 32), "hxHaasWide": (hxCfg.stereoPlacement === 3), "octaveMul": 1, "gate": 1, "palm": false, "pair": (ph.seed || [7, 5]), "chordStage": bar.chordStage, "nextChordStage": (ph.nextChordStage || bar.chordStage), "chordChangesNextBar": Boolean(bar.chordChangesNextBar) });
                    if (((aDur >= 2) && nextIsContig)) {
                      break;
                    }
                  }
                  answerBarCount += 1;
                }
              }
            }
            var hasLaterChorusInSong = false;
            for (var hci = 0; hci < grid.bars.length; hci++) {
              var hSk = grid.bars[hci].secKind;
              if ((((hSk === "chorus2") || (hSk === "chorus3")) || (hSk === "climax"))) {
                hasLaterChorusInSong = true;
                break;
              }
            }
            var twinTaggedCount = 0;
            var nextEvents = [];
            for (var ei2 = 0; ei2 < plan.events.length; ei2++) {
              var ev2 = plan.events[ei2];
              if (((!ev2) || (ev2.kind !== "riff_note"))) {
                nextEvents.push(ev2);
                continue;
              }
              var pIdx2 = ((ev2.phraseIdx !== undefined) ? cleanZero(Math.trunc(ev2.phraseIdx)) : (-1));
              var bar2 = (((pIdx2 >= 0) && (pIdx2 < grid.bars.length)) ? grid.bars[pIdx2] : null);
              var isCh1Note = (((!ev2.overdubChannel) || (ev2.overdubChannel === 1)) && (ev2.role !== "verse_g2_dyad_answer"));
              if (((isCh1Note && bar2) && (soloBridgeBarMap[pIdx2] === 1))) {
                var relHere = cleanZero(Math.trunc((ev2.relPulse || 0)));
                var midBeat = cleanZero(Math.trunc((bar2.pulses) / 2));
                if (((relHere === 0) || (relHere === midBeat))) {
                  var chR2 = bar2.chordStage;
                  ev2.palm = true;
                  ev2.durPulses = 1;
                  ev2.dur12 = 12;
                  ev2.off12 = 0;
                  ev2.ch1TuckGainPct = 17;
                  ev2.ratio = foldOctaveRatioLocal((chR2.rootNum || 1), (chR2.rootDen || 1));
                  ev2.harmonyRatio = null;
                  nextEvents.push(ev2);
                }
                continue;
              }
              var isChorusSec = ((((ev2.secKind === "chorus1") || (ev2.secKind === "chorus2")) || (ev2.secKind === "chorus3")) || (ev2.secKind === "climax"));
              var isShowcaseTwinSec = ((hxCfg.harmonyRole === 3) && ((ev2.secKind === "outro") || ((ev2.secKind === "prechorus") && ev2.isSectionEndBar)));
              if ((((((isCh1Note && (!ev2.palm)) && bar2) && (bar2.allowTwinHarmony === 1)) && ((bar2.stemMask8 & 32) !== 0)) && (isChorusSec || isShowcaseTwinSec))) {
                var relP2 = cleanZero(Math.trunc((ev2.relPulse || 0)));
                var barRun2 = (secRunIdx[pIdx2] || 0);
                var isLaterChorus = (((ev2.secKind === "chorus2") || (ev2.secKind === "chorus3")) || (ev2.secKind === "climax"));
                var allowThisChorus = ((isLaterChorus || isShowcaseTwinSec) || ((!hasLaterChorusInSong) && (barRun2 >= 1)));
                if (((hxCfg.harmonyRole < 3) && (!allowThisChorus))) {
                  ev2.harmonyRatio = null;
                } else {
                  var qualifyTwin = ((hxCfg.harmonyRole === 3) ? (((ev2.durPulses || 1) >= 2) || (relP2 === 0)) : (((ev2.durPulses || 1) >= 2) || ((relP2 === 0) && ((barRun2 >= 1) || (!hasLaterChorusInSong)))));
                  if (qualifyTwin) {
                    ev2.harmonyRatio = selectHarmonyRatioForBar(hxCfg, bar2.chordStage, relP2);
                    ev2.hxPanSign = ((hxCfg.stereoPlacement === 1) ? 0 : ((hxCfg.stereoPlacement === 2) ? (((relP2 & 2) === 0) ? (-1) : 1) : (-1)));
                    ev2.hxGainPct = clampInt(cleanZero(Math.trunc(((16 * hxCfg.blendPct)) / 100)), 10, 24);
                    ev2.hxHaasWide = (hxCfg.stereoPlacement === 3);
                    twinTaggedCount += 1;
                  } else if ((hxCfg.harmonyRole < 3)) {
                    ev2.harmonyRatio = null;
                  }
                }
              }
              nextEvents.push(ev2);
            }
            for (var ae = 0; ae < addedEvents.length; ae++) {
              nextEvents.push(addedEvents[ae]);
            }
            for (var nsi = 1; nsi < nextEvents.length; nsi++) {
              var curEv = nextEvents[nsi];
              var rCur = ((curEv.kind === "chord_pad") ? 0 : ((curEv.kind === "hx_ear_candy") ? 1 : 2));
              var nsj = (nsi - 1);
              var _wbCap_7 = 1048576, _wbCnt_7 = 0;
              while ((nsj >= 0)) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.harmony_solo: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                var prevEv = nextEvents[nsj];
                var rPrev = ((prevEv.kind === "chord_pad") ? 0 : ((prevEv.kind === "hx_ear_candy") ? 1 : 2));
                if (((prevEv.pulse > curEv.pulse) || ((prevEv.pulse === curEv.pulse) && (rPrev > rCur)))) {
                  nextEvents[(nsj + 1)] = prevEv;
                  nsj -= 1;
                } else {
                  break;
                }
              }
              nextEvents[(nsj + 1)] = curEv;
            }
            plan.events = nextEvents;
            plan.hxCode12 = hxCfg.code;
            var barsSummary = [];
            for (var bsi = 0; bsi < grid.bars.length; bsi++) {
              var gb = grid.bars[bsi];
              barsSummary.push({ "barIdx": gb.barIdx, "loadBps": gb.barLoadBps, "s20Dc": gb.s20Dc, "l12Band": gb.l12Band });
            }
            plan.occupancyGrid = { "barCount": grid.barCount, "avgLoadBps": grid.avgLoadBps, "maxLoadBps": grid.maxLoadBps, "ceilingBps": 4142, "twinTaggedCount": twinTaggedCount, "soloBarCount": soloBarCount, "answerBarCount": answerBarCount, "earCandyCount": earCandyCount, "bars": barsSummary };
            return { "active": 1, "hxCode12": hxCfg.code, "patchHex": packPatchHex(hxCfg.code), "grid": grid, "addedEvents": addedEvents, "twinTaggedCount": twinTaggedCount, "soloBarCount": soloBarCount, "answerBarCount": answerBarCount, "earCandyCount": earCandyCount };
          }
          function verifyCompiledBrick() {
            for (var s = 0; s < HX1_SPAN; s += 19) {
              var code = (HX1_BASE + s);
              var dec = decodeHx12(code);
              if (!((!((dec.code !== code) || (encodeHx12(dec) !== code))))) return false;
            }
            if (!((!(decodeHx12((HX1_LIMIT - 1)).code !== (HX1_LIMIT - 1))))) return false;
            var probes = [HX1_BASE, (HX1_BASE + 1386), (HX1_LIMIT - 1)];
            for (var pi = 0; pi < probes.length; pi++) {
              var pCode = probes[pi];
              var hx = packPatchHex(pCode);
              if (!((!((hx.length !== 11) || (hx.slice(0, 3) !== "HX1"))))) return false;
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
                var badHex = (((("HX1" + byteToHex2(raw4[0])) + byteToHex2(raw4[1])) + byteToHex2(raw4[2])) + byteToHex2(raw4[3]));
                raw4[bi] = (raw4[bi] ^ m);
                var healed = unpackPatchHex(badHex);
                if (!((!((((!healed.valid) || (healed.healed !== 1)) || (healed.flippedBit !== bit)) || (healed.code !== pCode))))) return false;
              }
            }
            var bannedTokens = ["metallica", "nirvana", "alice in chains", "smashing pumpkins", "linkin park", "iron maiden", "soundgarden", "tool", "nickelback"];
            for (var pr = 0; pr < HX_PRESETS_6.length; pr++) {
              var pObj = HX_PRESETS_6[pr];
              if (!((!(hasBannedTokenHx(pObj.id, bannedTokens) || hasBannedTokenHx(pObj.title, bannedTokens))))) return false;
            }
            var mockPlan = { "barLen": 8, "generatorSeedU32": 2654435769, "phrases": [{ "idx": 1, "mvt": 0, "secKind": "verse1", "loud": false, "stemMask8": 15, "startPulse": 0, "pulses": 8, "seed": [7, 5], "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 2, "mvt": 0, "secKind": "verse2", "loud": false, "stemMask8": 47, "startPulse": 8, "pulses": 8, "seed": [7, 5], "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 3, "mvt": 0, "secKind": "verse2", "loud": false, "stemMask8": 47, "startPulse": 16, "pulses": 8, "seed": [17, 12], "chordStage": { "rootNum": 4, "rootDen": 3, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 4, "mvt": 0, "secKind": "prechorus", "loud": false, "stemMask8": 63, "startPulse": 24, "pulses": 8, "stopTimeDrop": 2, "seed": [3, 2], "chordStage": { "rootNum": 3, "rootDen": 2, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 5, "mvt": 1, "secKind": "chorus1", "loud": true, "stemMask8": 191, "startPulse": 32, "pulses": 8, "seed": [17, 12], "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 6, "mvt": 2, "secKind": "bridge", "loud": true, "stemMask8": 63, "startPulse": 40, "pulses": 8, "seed": [24, 17], "chordStage": { "rootNum": 6, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 7, "mvt": 1, "secKind": "chorus2", "loud": true, "stemMask8": 191, "startPulse": 48, "pulses": 8, "seed": [17, 12], "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }], "events": [{ "kind": "riff_note", "phraseIdx": 0, "secKind": "verse1", "pulse": 0, "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "palm": false }, { "kind": "riff_note", "phraseIdx": 1, "secKind": "verse2", "pulse": 8, "relPulse": 0, "durPulses": 2, "ratio": [8, 5], "palm": false }, { "kind": "riff_note", "phraseIdx": 2, "secKind": "verse2", "pulse": 16, "relPulse": 0, "durPulses": 2, "ratio": [4, 3], "palm": false }, { "kind": "riff_note", "phraseIdx": 3, "secKind": "prechorus", "pulse": 24, "relPulse": 0, "durPulses": 2, "ratio": [3, 2], "palm": true }, { "kind": "riff_note", "phraseIdx": 4, "secKind": "chorus1", "pulse": 32, "relPulse": 0, "durPulses": 2, "ratio": [3, 2], "palm": false }, { "kind": "riff_note", "phraseIdx": 5, "secKind": "bridge", "pulse": 40, "relPulse": 0, "durPulses": 1, "ratio": [6, 5], "palm": false }, { "kind": "riff_note", "phraseIdx": 5, "secKind": "bridge", "pulse": 42, "relPulse": 2, "durPulses": 1, "ratio": [3, 2], "palm": false }, { "kind": "riff_note", "phraseIdx": 6, "secKind": "chorus2", "pulse": 48, "relPulse": 0, "durPulses": 2, "ratio": [3, 2], "palm": false }] };
            var defaultHxCode = encodeHx12(HX_PRESETS_6[0].spec);
            var res = planHarmonySoloLayer(mockPlan, defaultHxCode, { "melodyHookLevel": 2, "harmBias": 0 });
            if (!((!((((!res.active) || (res.twinTaggedCount < 1)) || (res.soloBarCount !== 1)) || (res.answerBarCount < 1))))) return false;
            for (var me = 0; me < mockPlan.events.length; me++) {
              var evM = mockPlan.events[me];
              if (!((!((evM.overdubChannel === 6) && ((evM.phraseIdx === 0) || (evM.phraseIdx === 3)))))) return false;
            }
            return true;
          }
          var _opsObj = {
            HX1_BASE: HX1_BASE,
            HX1_SPAN: HX1_SPAN,
            HX_PRESETS_6: HX_PRESETS_6,
            approxCentsTenthsRatio: approxCentsTenthsRatio,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            normalizeSpec: normalizeSpec,
            encodeHx12: encodeHx12,
            decodeHx12: decodeHx12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            getPresetById: getPresetById,
            compileBarOccupancyGrid: compileBarOccupancyGrid,
            selectHarmonyRatioForBar: selectHarmonyRatioForBar,
            planHarmonySoloLayer: planHarmonySoloLayer
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeHx12,
            decode: decodeHx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_harmony_solo);
    })();

    return DQF;
  }

  install_music_harmony_solo._dqfInstallId = "install_music_harmony_solo";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_harmony_solo);
  }
  if (root && root.DQF) {
    root.DQF.install_music_harmony_solo = install_music_harmony_solo;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_harmony_solo: install_music_harmony_solo };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
