/* @dqf-generated-from src/dqf/music_fx_rack.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_fx_rack.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_fx_rack.cart.dqf
 * Bricks (1): dqf.fx_rack
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_fx_rack(DQF) {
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
        id: "dqf.fx_rack",
        kind: "codec",
        requires: ["dqf.dsp_filter"],
        legacyAlias: "fxRack",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit (2048-state) zero-float Studio FX Rack: 90-deg Quadrature Dimension Chorus, Band-Passed & Chord-Quenched Z[sqrt(2)] Stereo Delay, [S44]+[S26]+[S41] Stateless Sum-Conserving Z^4 Householder Plate & Gated Room, 256-Sample 32x16 Block-Slope Brickwall Limiter & 32-bit FX1 Chiral16 patch healer.",
          in: "{ chorusMode: 0..3, delaySubdiv: 0..7, delayMix: 0..3, limiterMode: 0..3, routing: 0..3 }",
          out: "14-bit descriptor (8192..10239), self-healing FX1 hex seal & 48 kHz int24 stereo DSP processors",
          rosettaRef: ["KERNEL", "L01", "S17", "S20", "S23", "S26", "S41", "S44"],
          patch: {"prefix": "FX1", "base": 8192, "span": 2048, "fields": [["chorusMode", 2], ["delaySubdiv", 3], ["delayMix", 2], ["limiterMode", 2], ["routing", 2]]},
          guards: ["Preserve 512-slot (32x16) block-slope lookahead (LOOK = 256, HOLD = 680) so sub-bass crests never flat-top (CLASS-04).", "Use integer division by 1024 rather than 32-bit signed shifts on full-scale int24 (up to 8,388,607) delay/room accumulators (CLASS-01)."]
        },
        uiSpec: {"socketKind": "pcm_insert_int24", "title": "FX1 Studio Chorus, Delay & 256-Smp Limiter", "patchPrefix": "FX1", "controls": [{"key": "chorusMode", "label": "Clean Chorus", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Off"], [1, "1: Studio Dimension"], [2, "2: Wide 90-deg Quad"], [3, "3: Lush Dream"]]}, {"key": "delaySubdiv", "label": "Z[sqrt(2)] Delay", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 5}, {"key": "delayMix", "label": "Delay Wet", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "limiterMode", "label": "256-Smp Limiter", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 2}, {"key": "routing", "label": "Bus Routing", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}]},
        datum: function () { return {"chorusMode": 1, "delaySubdiv": 5, "delayMix": 1, "limiterMode": 2, "routing": 1}; },
        create: function (ports) {
          var dspPort = ports["dqf.dsp_filter"];
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var ROSETTA_S26_COMB40 = [3374, 1394];
          var ROSETTA_S26_COMB120 = [2892, 1201];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LOOK = 256;
          var S26_PLATE_CAVITIES_4 = [226, 416, 626, 761];
          var S44_DELTA_4 = [1, 1, 0, 0];
          var HELIX_SIN_Q64 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var FX_DELAY_RATIOS_8 = [[0, 1], [17, 48], [3, 4], [1, 1], [17, 12], [3, 2], [7, 4], [2, 1]];
          var FX_PRESETS_6 = [{"id": "studio_pocket", "title": "Studio Pocket (Dim Chorus Keys + 3:2 Ducked Delay + Punch Limiter)", "chorusMode": 1, "delaySubdiv": 5, "delayMix": 1, "limiterMode": 2, "routing": 1}, {"id": "silver_solo", "title": "17:12 Silver Solo (Tri-Chorus + Silver Cross-Echo + Punch Limiter)", "chorusMode": 2, "delaySubdiv": 4, "delayMix": 2, "limiterMode": 2, "routing": 1}, {"id": "lush_cathedral", "title": "Lush Suitcase Cathedral (Swirl Chorus + 7:4 Wide Echo + Glue)", "chorusMode": 3, "delaySubdiv": 6, "delayMix": 3, "limiterMode": 2, "routing": 2}, {"id": "tight_slap_arena", "title": "24:17 Rock Slap & Arena Wall (Subtle Chorus + Slap + Wall Limiter)", "chorusMode": 1, "delaySubdiv": 1, "delayMix": 1, "limiterMode": 3, "routing": 0}, {"id": "transparent_master", "title": "Transparent Master Only (Dry Bus + 256-Sample Lookahead Ceiling)", "chorusMode": 0, "delaySubdiv": 0, "delayMix": 0, "limiterMode": 1, "routing": 0}, {"id": "bypass_fx", "title": "Bypass All FX (Legacy Peak Normalization)", "chorusMode": 0, "delaySubdiv": 0, "delayMix": 0, "limiterMode": 0, "routing": 0}];
          var FX1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "chorusMode": 1, "delaySubdiv": 1, "delayMix": 1, "limiterMode": 1, "routing": 1};
          function sin256Fx(step) {
            /* @dqf:L114 [= MESH] */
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
          function sin16384Fx(phase14) {
            /* @dqf:L126 [= MESH] */
            var p = (phase14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256Fx(idx);
            var s1 = sin256Fx((idx + 1));
            return (s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64)));
          }
          function gcdIntFx(aIn, bIn) {
            /* @dqf:L137 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return ((a === 0) ? 1 : a);
          }
          function foldOctaveRatioFx(numIn, denIn) {
            /* @dqf:L150 [= MESH] */
            var num = Math.abs(cleanZero(Math.trunc(numIn)));
            var den = Math.abs(cleanZero(Math.trunc(denIn)));
            if (((num === 0) || (den === 0))) {
              return [0, 1];
            }
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((num < den)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              num = (num * 2);
            }
            var _wbCap_3 = 64, _wbCnt_3 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              den = (den * 2);
            }
            var g = gcdIntFx(num, den);
            return [truncDivV3(num, g), truncDivV3(den, g)];
          }
          function centsTenthsFromRatioFx(numIn, denIn) {
            /* @dqf:L162 [= MESH] */
            var f = foldOctaveRatioFx(numIn, denIn);
            if (((f[0] === 0) || (f[0] === f[1]))) {
              return 0;
            }
            var x = truncDivV3((f[0] * 65536), f[1]);
            var bits = 0;
            for (var i = 0; i < 14; i++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              bits = (bits * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                bits = (bits + 1);
              }
            }
            return cleanZero(Math.trunc((((bits * 12000) + 8192)) / 16384));
          }
          function checkFxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L180 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("FX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.fx_rack.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeFx12(spec) {
            /* @dqf:L193 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "FX1.encode");
              if (((cNum < 8192) || (cNum >= 10240))) {
                throw new RangeError(("dqf.fx_rack.encode: invalid descriptor " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((((((8192 | 1) | (((5) | 0) << (2))) | (((1) | 0) << (5))) | (((2) | 0) << (7))) | (((1) | 0) << (9))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.fx_rack.encode: expected FX1 spec object or integer code");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(FX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.fx_rack.encode: unknown FX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(spec, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(spec.code, "FX1.encode.code");
              if (((cOnly < 8192) || (cOnly >= 10240))) {
                throw new RangeError(("dqf.fx_rack.encode: invalid descriptor " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var ch = checkFxFieldInt(spec, "chorusMode", 1, 3);
            var ds = checkFxFieldInt(spec, "delaySubdiv", 5, 7);
            var dm = checkFxFieldInt(spec, "delayMix", 1, 3);
            var lm = checkFxFieldInt(spec, "limiterMode", 2, 3);
            var rt = checkFxFieldInt(spec, "routing", 1, 3);
            return cleanZero((((((8192 | ch) | (((ds) | 0) << (2))) | (((dm) | 0) << (5))) | (((lm) | 0) << (7))) | (((rt) | 0) << (9))));
          }
          function decodeFx12(codeIn) {
            /* @dqf:L230 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "FX1.decode");
            if (((w < 8192) || (w >= 10240))) {
              throw new RangeError(("dqf.fx_rack: invalid descriptor " + w));
            }
            return { "code": w, "chorusMode": (w & 3), "delaySubdiv": ((((w) >>> 0) >>> (2)) & 7), "delayMix": ((((w) >>> 0) >>> (5)) & 3), "limiterMode": ((((w) >>> 0) >>> (7)) & 3), "routing": ((((w) >>> 0) >>> (9)) & 3) };
          }
          function crc16Fx1(b0, b1) {
            /* @dqf:L247 [= MESH] */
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
          function byteToHex2Fx(v) {
            /* @dqf:L265 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyFx(s) {
            /* @dqf:L272 [= MESH] */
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
            /* @dqf:L285 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeFx12(codeOrSpec) : encodeFx12(codeOrSpec));
            decodeFx12(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Fx1(b0, b1);
            return (((("FX1" + byteToHex2Fx(b0)) + byteToHex2Fx(b1)) + byteToHex2Fx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Fx((tag & 255)));
          }
          function validFxBytes4(b) {
            /* @dqf:L300 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 8192) || (wChk >= 10240))) {
              return false;
            }
            return (crc16Fx1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L310 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("FX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "FX1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.fx_rack: foreign prefix on FX1 wire.");
              }
            }
            var clean = stripHexOnlyFx(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.fx_rack: expected 8 hex digits after FX1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!validFxBytes4(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if (validFxBytes4(buf)) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.fx_rack: unrecoverable >1-bit FX1 fault.");
              }
            }
            var wOk = ((((buf[0]) | 0) << (8)) | buf[1]);
            var decFx = decodeFx12(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decFx, "decoded": decFx, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(wOk) };
          }
          function decodeFxPrimary(codeOrHex) {
            /* @dqf:L365 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeFx12(codeOrHex);
          }
          function processChorusStereoInt24(bufL, bufR, chorusModeIn, optBypassMap) {
            /* @dqf:L374 [= MESH] */
            var mode = clampIntV3(cleanZero(Math.trunc((chorusModeIn || 0))), 0, 3);
            var n = (bufL ? bufL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var hasBypass = Boolean((optBypassMap && (optBypassMap.length > 0)));
            var ringL = new Int32Array(2048);
            var ringR = new Int32Array(2048);
            var wPtr = 0;
            var lfoPh24 = 0;
            var lfoInc = ((mode === 1) ? 184 : ((mode === 2) ? 228 : 268));
            var depthQ6 = ((mode === 1) ? (6 * 64) : ((mode === 2) ? (10 * 64) : (15 * 64)));
            var wetQ10 = ((mode === 1) ? 176 : ((mode === 2) ? 244 : 312));
            var lpWetL = 0;
            var lpWetR = 0;
            var lpCut = ((mode === 3) ? 340 : 430);
            var baseLQ6 = (288 * 64);
            var baseRQ6 = (376 * 64);
            var choEnv10 = ((hasBypass && optBypassMap[0]) ? 0 : 1024);
            for (var i = 0; i < n; i++) {
              var inL = (bufL[i] || 0);
              var inR = (bufR[i] || 0);
              ringL[wPtr] = inL;
              ringR[wPtr] = inR;
              var bypassHere = (hasBypass && Boolean(optBypassMap[Math.min((optBypassMap.length - 1), (((i) >>> 0) >>> (6)))]));
              if (bypassHere) {
                if ((choEnv10 > 0)) {
                  choEnv10 = Math.max(0, (choEnv10 - 1));
                }
              } else {
                if (((choEnv10 < 1024) && ((i & 1) === 0))) {
                  choEnv10 = (choEnv10 + 1);
                }
              }
              if ((choEnv10 !== 0)) {
                var p14 = ((((lfoPh24) >>> 0) >>> (10)) & 16383);
                var sSin = sin16384Fx(p14);
                var sCos = sin16384Fx(((p14 + 4096) & 16383));
                var modLQ6 = floorDivPow2V3((sSin * depthQ6), 1024);
                var modRQ6 = floorDivPow2V3((sCos * depthQ6), 1024);
                var offL1 = (baseLQ6 + modLQ6);
                var dL1 = (((offL1 - (offL1 & 63)) / 64) || 0);
                var fL1 = (offL1 & 63);
                var a0L = ringL[(((wPtr - dL1) + 2048) & 2047)];
                var a1L = ringL[((((wPtr - dL1) - 1) + 2048) & 2047)];
                var tapL = (a0L + cleanZero(Math.trunc((((a1L - a0L) * fL1)) / 64)));
                var offR1 = (baseRQ6 + modRQ6);
                var dR1 = (((offR1 - (offR1 & 63)) / 64) || 0);
                var fR1 = (offR1 & 63);
                var a0R = ringR[(((wPtr - dR1) + 2048) & 2047)];
                var a1R = ringR[((((wPtr - dR1) - 1) + 2048) & 2047)];
                var tapR = (a0R + cleanZero(Math.trunc((((a1R - a0R) * fR1)) / 64)));
                if ((mode >= 2)) {
                  var offL2 = (baseRQ6 - modLQ6);
                  var dL2 = (((offL2 - (offL2 & 63)) / 64) || 0);
                  var fL2 = (offL2 & 63);
                  var b0L = ringL[(((wPtr - dL2) + 2048) & 2047)];
                  var b1L = ringL[((((wPtr - dL2) - 1) + 2048) & 2047)];
                  var tapL2 = (b0L + cleanZero(Math.trunc((((b1L - b0L) * fL2)) / 64)));
                  var offR2 = (baseLQ6 - modRQ6);
                  var dR2 = (((offR2 - (offR2 & 63)) / 64) || 0);
                  var fR2 = (offR2 & 63);
                  var b0R = ringR[(((wPtr - dR2) + 2048) & 2047)];
                  var b1R = ringR[((((wPtr - dR2) - 1) + 2048) & 2047)];
                  var tapR2 = (b0R + cleanZero(Math.trunc((((b1R - b0R) * fR2)) / 64)));
                  tapL = floorShr1((tapL + tapL2));
                  tapR = floorShr1((tapR + tapR2));
                }
                lpWetL = (lpWetL + cleanZero(Math.trunc((((tapL - lpWetL) * lpCut)) / 1024)));
                lpWetR = (lpWetR + cleanZero(Math.trunc((((tapR - lpWetR) * lpCut)) / 1024)));
                var dimL = (lpWetL - (((lpWetR - (lpWetR & 3)) / 4) || 0));
                var dimR = (lpWetR - (((lpWetL - (lpWetL & 3)) / 4) || 0));
                var effWet = floorDivPow2V3((wetQ10 * choEnv10), 1024);
                var effDry = (1024 - (((effWet - (effWet & 3)) / 4) || 0));
                bufL[i] = cleanZero(Math.trunc((((inL * effDry) + (dimL * effWet))) / 1024));
                bufR[i] = cleanZero(Math.trunc((((inR * effDry) + (dimR * effWet))) / 1024));
              }
              wPtr = ((wPtr + 1) & 2047);
              lfoPh24 = ((lfoPh24 + lfoInc) & 16777215);
            }
            return true;
          }
          function processPhaserStereoInt24(bufL, bufR, phaserModeIn, optGateMap) {
            /* @dqf:L454 [= MESH] */
            var mode = clampIntV3(cleanZero(Math.trunc((phaserModeIn || 0))), 0, 3);
            var n = (bufL ? bufL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var dspOps = dspPort.ops;
            var hasGate = Boolean((optGateMap && (optGateMap.length > 0)));
            var stages = ((mode === 1) ? 4 : 6);
            var lfoInc = ((mode === 1) ? 136 : ((mode === 2) ? 172 : 118));
            var fbQ10 = ((mode === 1) ? 104 : ((mode === 2) ? 148 : 132));
            var wetQ10 = ((mode === 1) ? 176 : ((mode === 2) ? 220 : 244));
            var stXL = new Int32Array(6);
            var stYL = new Int32Array(6);
            var stXR = new Int32Array(6);
            var stYR = new Int32Array(6);
            var fbL = 0;
            var fbR = 0;
            var dcFbL = 0;
            var dcFbR = 0;
            var lfoPh24 = 0;
            var aLQ14 = 13200;
            var aRQ14 = 12100;
            var gateEnv10 = (hasGate ? (optGateMap[0] ? 1024 : 0) : 1024);
            for (var i = 0; i < n; i++) {
              var wantOpen = (hasGate ? Boolean(optGateMap[Math.min((optGateMap.length - 1), (((i) >>> 0) >>> (6)))]) : true);
              if (wantOpen) {
                if (((gateEnv10 < 1024) && ((i & 1) === 0))) {
                  gateEnv10 = (gateEnv10 + 1);
                }
              } else {
                if ((gateEnv10 > 0)) {
                  gateEnv10 = Math.max(0, (gateEnv10 - 2));
                }
              }
              if (((i & 15) === 0)) {
                var p14 = ((((lfoPh24) >>> 0) >>> (10)) & 16383);
                var uL10 = floorShr1((sin16384Fx(p14) + 1024));
                var uR10 = floorShr1((sin16384Fx(((p14 + 4096) & 16383)) + 1024));
                var sqL10 = floorDivPow2V3((uL10 * uL10), 1024);
                var sqR10 = floorDivPow2V3((uR10 * uR10), 1024);
                aLQ14 = (14480 - cleanZero(Math.trunc(((sqL10 * 4280)) / 1024)));
                aRQ14 = (14480 - cleanZero(Math.trunc(((sqR10 * 4280)) / 1024)));
              }
              var inL = (bufL[i] || 0);
              var inR = (bufR[i] || 0);
              var effFb10 = floorDivPow2V3((fbQ10 * gateEnv10), 1024);
              var xL = clampIntV3((inL + cleanZero(Math.trunc(((fbL * effFb10)) / 1024))), (-14000000), 14000000);
              var xR = clampIntV3((inR + cleanZero(Math.trunc(((fbR * effFb10)) / 1024))), (-14000000), 14000000);
              for (var s = 0; s < stages; s++) {
                var yL = (cleanZero(Math.trunc((((stYL[s] - xL) * aLQ14)) / 16384)) + stXL[s]);
                stXL[s] = xL;
                stYL[s] = yL;
                xL = yL;
                var yR = (cleanZero(Math.trunc((((stYR[s] - xR) * aRQ14)) / 16384)) + stXR[s]);
                stXR[s] = xR;
                stYR[s] = yR;
                xR = yR;
              }
              var dcL = dspOps.stepDcBlockQ18(xL, dcFbL);
              var dcR = dspOps.stepDcBlockQ18(xR, dcFbR);
              dcFbL = dcL[1];
              dcFbR = dcR[1];
              fbL = dcL[0];
              fbR = dcR[0];
              if ((gateEnv10 > 0)) {
                var effWet = floorDivPow2V3((wetQ10 * gateEnv10), 1024);
                var effDry = (1024 - cleanZero(Math.trunc(((effWet * 380)) / 1024)));
                bufL[i] = cleanZero(Math.trunc((((inL * effDry) + (fbL * effWet))) / 1024));
                bufR[i] = cleanZero(Math.trunc((((inR * effDry) + (fbR * effWet))) / 1024));
              }
              lfoPh24 = ((lfoPh24 + lfoInc) & 16777215);
            }
            return true;
          }
          function circCentsDistFx(a, b) {
            /* @dqf:L526 [= MESH] */
            var d = (Math.abs((cleanZero(Math.trunc(a)) - cleanZero(Math.trunc(b)))) % 12000);
            return ((d > 6000) ? (12000 - d) : d);
          }
          function isConsonantIntervalTenths(d) {
            /* @dqf:L533 [= MESH] */
            return (((d <= 360) || ((d >= 2620) && (d <= 4260))) || ((d >= 4680) && (d <= 5320)));
          }
          function chordStageToCentsArrayFx(chStage) {
            /* @dqf:L539 [= MESH] */
            var cs = (chStage || { "rootNum": 1, "rootDen": 1, "minor": false });
            var rNum = (cs.rootNum || 1);
            var rDen = (cs.rootDen || 1);
            var ivs = ((Array.isArray(cs.intervals) && (cs.intervals.length > 0)) ? cs.intervals : (cs.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]));
            var out = new Int32Array(ivs.length);
            for (var k = 0; k < ivs.length; k++) {
              out[k] = centsTenthsFromRatioFx((rNum * ivs[k][0]), (rDen * ivs[k][1]));
            }
            return out;
          }
          function buildDelayHarmonicMap(totalSamplesIn, noteSpansIn, chordSpansIn) {
            /* @dqf:L555 [= MESH] */
            var tot = Math.max(1, cleanZero(Math.trunc((totalSamplesIn || 1))));
            var fShift = 8;
            var nFrames = ((((tot) >>> 0) >>> (fShift)) + 2);
            var leadCents = new Int16Array(nFrames);
            var leadHarmCents = new Int16Array(nFrames);
            var feedAllow = new Uint8Array(nFrames);
            var chordIdx = new Int16Array(nFrames);
            for (var f = 0; f < nFrames; f++) {
              leadCents[f] = (-1);
              leadHarmCents[f] = (-1);
            }
            var baseMaj3 = new Int32Array(3);
            baseMaj3[0] = 0;
            baseMaj3[1] = 3863;
            baseMaj3[2] = 7020;
            var chordTonesList = [baseMaj3];
            if (Array.isArray(chordSpansIn)) {
              for (var ci = 0; ci < chordSpansIn.length; ci++) {
                var cs = chordSpansIn[ci];
                if (cs) {
                  var cSlot = chordTonesList.length;
                  chordTonesList.push(chordStageToCentsArrayFx(cs.chordStage));
                  var cf0 = Math.max(0, (((cleanZero(Math.trunc((cs.startSample || 0)))) >>> 0) >>> (fShift)));
                  var cf1 = Math.min((nFrames - 1), Math.max(cf0, (((Math.max(0, cleanZero(Math.trunc(((cs.endSample || 0) - 1))))) >>> 0) >>> (fShift))));
                  for (var cf = cf0; cf <= cf1; cf++) {
                    chordIdx[cf] = cSlot;
                  }
                }
              }
            }
            if (Array.isArray(noteSpansIn)) {
              for (var ni = 0; ni < noteSpansIn.length; ni++) {
                var ns = noteSpansIn[ni];
                if (ns) {
                  var nf0 = Math.max(0, (((cleanZero(Math.trunc((ns.startSample || 0)))) >>> 0) >>> (fShift)));
                  var nf1 = Math.min((nFrames - 1), Math.max(nf0, (((Math.max(0, cleanZero(Math.trunc(((ns.endSample || 0) - 1))))) >>> 0) >>> (fShift))));
                  var pVal = (ns.chugLock ? (-2) : (((cleanZero(Math.trunc((ns.centsTenths || 0))) % 12000) + 12000) % 12000));
                  var allowFeedBit = (((!ns.chugLock) && (!ns.skipFeed)) ? 1 : 0);
                  var hVal = ((((ns.harmCentsTenths !== undefined) && (ns.harmCentsTenths >= 0)) && (!ns.chugLock)) ? (((cleanZero(Math.trunc(ns.harmCentsTenths)) % 12000) + 12000) % 12000) : (-1));
                  for (var nf = nf0; nf <= nf1; nf++) {
                    leadCents[nf] = pVal;
                    feedAllow[nf] = allowFeedBit;
                    if ((hVal >= 0)) {
                      leadHarmCents[nf] = hVal;
                    }
                  }
                }
              }
            }
            return { "frameShift": fShift, "leadCents": leadCents, "leadHarmCents": leadHarmCents, "feedAllow": feedAllow, "chordIdx": chordIdx, "chordTonesList": chordTonesList };
          }
          function evalEchoConsonanceGate10(echoPitch, curLead, curLeadHarm, curChordTones) {
            /* @dqf:L617 [= MESH] */
            if (((echoPitch < 0) || (curLead === (-2)))) {
              return 0;
            }
            var isChordMember = false;
            if (curChordTones) {
              for (var m = 0; m < curChordTones.length; m++) {
                if ((circCentsDistFx(echoPitch, curChordTones[m]) <= 220)) {
                  isChordMember = true;
                }
              }
              if ((!isChordMember)) {
                for (var t = 0; t < curChordTones.length; t++) {
                  var dc = circCentsDistFx(echoPitch, curChordTones[t]);
                  if ((((dc >= 550) && (dc <= 1550)) || (dc >= 5550))) {
                    return 0;
                  }
                }
              }
            }
            if ((curLead < 0)) {
              return (isChordMember ? 1024 : 760);
            }
            var dLead = circCentsDistFx(echoPitch, curLead);
            if ((((dLead >= 550) && (dLead <= 1550)) || (dLead >= 5550))) {
              return 0;
            }
            if ((curLeadHarm >= 0)) {
              var dHarm = circCentsDistFx(echoPitch, curLeadHarm);
              if ((((dHarm >= 550) && (dHarm <= 1550)) || (dHarm >= 5550))) {
                return 0;
              }
            }
            return ((dLead <= 360) ? 520 : 700);
          }
          function processDelayStereoInt24(bufL, bufR, subdivIdxIn, mixIdxIn, pulseSamplesIn, optChordChangeSamples, optHarmonicMap) {
            /* @dqf:L647 [= MESH] */
            var subdiv = clampIntV3(cleanZero(Math.trunc((subdivIdxIn || 0))), 0, 7);
            var n = (bufL ? bufL.length : 0);
            if (((subdiv === 0) || (n === 0))) {
              return false;
            }
            var dspOps = dspPort.ops;
            var mixIdx = clampIntV3(((mixIdxIn === undefined) ? 1 : cleanZero(Math.trunc(mixIdxIn))), 0, 3);
            var pulseS = Math.max(1200, cleanZero(Math.trunc((pulseSamplesIn || 12000))));
            var rat = (FX_DELAY_RATIOS_8[subdiv] || [3, 2]);
            var dlyL = clampIntV3(truncDivV3((pulseS * rat[0]), rat[1]), 960, 96000);
            var dlyR = clampIntV3((dlyL + 23), 983, 96023);
            var ringL = new Int32Array(dlyL);
            var ringR = new Int32Array(dlyR);
            var hMap = (((optHarmonicMap && optHarmonicMap.leadCents) && optHarmonicMap.chordTonesList) ? optHarmonicMap : null);
            var pitchRingL = (hMap ? new Int16Array(dlyL) : null);
            var pitchRingR = (hMap ? new Int16Array(dlyR) : null);
            if (pitchRingL) {
              for (var piL = 0; piL < dlyL; piL++) {
                pitchRingL[piL] = (-1);
              }
              for (var piR = 0; piR < dlyR; piR++) {
                pitchRingR[piR] = (-1);
              }
            }
            var ptrL = 0;
            var ptrR = 0;
            var fbBps = ((mixIdx === 0) ? 1650 : ((mixIdx === 1) ? 2350 : ((mixIdx === 2) ? 3150 : 3950)));
            var wetBps = ((mixIdx === 0) ? 950 : ((mixIdx === 1) ? 1450 : ((mixIdx === 2) ? 2100 : 2850)));
            var cutQ10 = ((mixIdx === 0) ? 248 : ((mixIdx === 1) ? 216 : ((mixIdx === 2) ? 188 : 164)));
            var chList = ((optChordChangeSamples && (optChordChangeSamples.length > 0)) ? optChordChangeSamples : null);
            var chLen = (chList ? chList.length : 0);
            var chPtr = 0;
            var lpL = 0;
            var lpR = 0;
            var hpLpL = 0;
            var hpLpR = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var envIn = 0;
            var feedGate10 = (hMap ? 0 : 1024);
            var targetFeed10 = 1024;
            var wetGateL10 = (hMap ? 0 : 1024);
            var targetWetL10 = 1024;
            var wetGateR10 = (hMap ? 0 : 1024);
            var targetWetR10 = 1024;
            var curLeadNow = (-1);
            var curLeadHarmNow = (-1);
            var lastActivePitch = (-1);
            var curChordNow = (hMap ? hMap.chordTonesList[0] : null);
            var fMaxIdx = (hMap ? (hMap.leadCents.length - 1) : 0);
            var fShift = (hMap ? hMap.frameShift : 8);
            for (var i = 0; i < n; i++) {
              var dryL = (bufL[i] || 0);
              var dryR = (bufR[i] || 0);
              var magIn = Math.max(Math.abs(dryL), Math.abs(dryR));
              if ((magIn > envIn)) {
                envIn = (envIn + cleanZero(Math.trunc(((magIn - envIn)) / 16)));
              } else {
                envIn = (envIn - cleanZero(Math.trunc((envIn) / 16384)));
              }
              var rawEchoR = ringL[ptrL];
              var rawEchoL = ringR[ptrR];
              var echoPitchForR = (pitchRingL ? pitchRingL[ptrL] : (-1));
              var echoPitchForL = (pitchRingR ? pitchRingR[ptrR] : (-1));
              lpR = (lpR + cleanZero(Math.trunc((((rawEchoR - lpR) * cutQ10)) / 1024)));
              lpL = (lpL + cleanZero(Math.trunc((((rawEchoL - lpL) * cutQ10)) / 1024)));
              hpLpR = (hpLpR + cleanZero(Math.trunc((((lpR - hpLpR) * 54)) / 1024)));
              hpLpL = (hpLpL + cleanZero(Math.trunc((((lpL - hpLpL) * 54)) / 1024)));
              var bandEchoR = (lpR - hpLpR);
              var bandEchoL = (lpL - hpLpL);
              var dcOutR = dspOps.stepDcBlockQ18(bandEchoR, dcAccR);
              var dcOutL = dspOps.stepDcBlockQ18(bandEchoL, dcAccL);
              dcAccR = dcOutR[1];
              dcAccL = dcOutL[1];
              var cleanEchoR = dcOutR[0];
              var cleanEchoL = dcOutL[0];
              if (hMap) {
                if (((i & 31) === 0)) {
                  var fIdx = (((i) >>> 0) >>> (fShift));
                  if ((fIdx > fMaxIdx)) {
                    fIdx = fMaxIdx;
                  }
                  curLeadNow = hMap.leadCents[fIdx];
                  curLeadHarmNow = hMap.leadHarmCents[fIdx];
                  curChordNow = hMap.chordTonesList[hMap.chordIdx[fIdx]];
                  var allowNow = ((!hMap.feedAllow) || (hMap.feedAllow[fIdx] === 1));
                  if (((curLeadNow >= 0) && allowNow)) {
                    lastActivePitch = curLeadNow;
                  } else {
                    if (((curLeadNow === (-2)) || (envIn < 24000))) {
                      lastActivePitch = (-1);
                    }
                  }
                  targetFeed10 = (((curLeadNow === (-2)) || ((curLeadNow >= 0) && (!allowNow))) ? 0 : ((curLeadNow < 0) ? 0 : 1024));
                }
                targetWetR10 = evalEchoConsonanceGate10(echoPitchForR, curLeadNow, curLeadHarmNow, curChordNow);
                targetWetL10 = evalEchoConsonanceGate10(echoPitchForL, curLeadNow, curLeadHarmNow, curChordNow);
                if ((feedGate10 < targetFeed10)) {
                  feedGate10 = Math.min(targetFeed10, (feedGate10 + 8));
                } else {
                  if ((feedGate10 > targetFeed10)) {
                    feedGate10 = Math.max(targetFeed10, (feedGate10 - 6));
                  }
                }
                if ((wetGateR10 < targetWetR10)) {
                  wetGateR10 = Math.min(targetWetR10, (wetGateR10 + 8));
                } else {
                  if ((wetGateR10 > targetWetR10)) {
                    wetGateR10 = Math.max(targetWetR10, (wetGateR10 - 5));
                  }
                }
                if ((wetGateL10 < targetWetL10)) {
                  wetGateL10 = Math.min(targetWetL10, (wetGateL10 + 8));
                } else {
                  if ((wetGateL10 > targetWetL10)) {
                    wetGateL10 = Math.max(targetWetL10, (wetGateL10 - 5));
                  }
                }
              }
              var effWetBps = wetBps;
              var inFeedScale10 = 1024;
              if ((envIn > 120000)) {
                effWetBps = Math.max(cleanZero(Math.trunc(((wetBps * 22)) / 100)), truncDivV3((wetBps * 520000), (400000 + envIn)));
                inFeedScale10 = Math.max(480, truncDivV3((1024 * 720000), (560000 + envIn)));
              }
              var effFbBps = fbBps;
              if (chList) {
                var _wbCap_4 = 512, _wbCnt_4 = 0;
                while ((((chPtr + 1) < chLen) && (i > (chList[chPtr] + 1400)))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  chPtr = (chPtr + 1);
                }
                var chSamp = chList[chPtr];
                if (((i >= (chSamp - 256)) && (i <= (chSamp + 1400)))) {
                  effFbBps = cleanZero(Math.trunc(((fbBps * 35)) / 100));
                  if ((!hMap)) {
                    effWetBps = cleanZero(Math.trunc(((effWetBps * 45)) / 100));
                  }
                }
              }
              var effInScale10 = cleanZero(Math.trunc(((inFeedScale10 * feedGate10)) / 1024));
              var monoSeed = cleanZero(Math.trunc(((cleanZero(Math.trunc((((dryL * 640) + (dryR * 384))) / 1024)) * effInScale10)) / 1024));
              var rSeed = cleanZero(Math.trunc(((cleanZero(Math.trunc(((dryR * 300)) / 1024)) * effInScale10)) / 1024));
              var effFbL = cleanZero(Math.trunc(((effFbBps * wetGateL10)) / 1024));
              var effFbR = cleanZero(Math.trunc(((effFbBps * wetGateR10)) / 1024));
              var recircL = cleanZero(Math.trunc(((cleanEchoL * effFbL)) / 10000));
              var recircR = cleanZero(Math.trunc(((cleanZero(Math.trunc(((cleanEchoR * effFbR)) / 10000)) * 88)) / 100));
              if (pitchRingL) {
                if ((((Math.abs(monoSeed) >= Math.abs(recircL)) && (Math.abs(monoSeed) > 8000)) && (lastActivePitch >= 0))) {
                  pitchRingL[ptrL] = lastActivePitch;
                } else {
                  if ((((Math.abs(recircL) > 6000) && (echoPitchForL >= 0)) && (wetGateL10 > 96))) {
                    pitchRingL[ptrL] = echoPitchForL;
                  } else {
                    pitchRingL[ptrL] = (-1);
                  }
                }
                if ((((Math.abs(rSeed) >= Math.abs(recircR)) && (Math.abs(rSeed) > 8000)) && (lastActivePitch >= 0))) {
                  pitchRingR[ptrR] = lastActivePitch;
                } else {
                  if ((((Math.abs(recircR) > 6000) && (echoPitchForR >= 0)) && (wetGateR10 > 96))) {
                    pitchRingR[ptrR] = echoPitchForR;
                  } else {
                    pitchRingR[ptrR] = (-1);
                  }
                }
              }
              ringL[ptrL] = clampIntV3((monoSeed + recircL), (-16000000), 16000000);
              ringR[ptrR] = clampIntV3((rSeed + recircR), (-16000000), 16000000);
              ptrL = (ptrL + 1);
              if ((ptrL === dlyL)) {
                ptrL = 0;
              }
              ptrR = (ptrR + 1);
              if ((ptrR === dlyR)) {
                ptrR = 0;
              }
              var wetOutL = cleanZero(Math.trunc(((effWetBps * wetGateL10)) / 1024));
              var wetOutR = cleanZero(Math.trunc(((effWetBps * wetGateR10)) / 1024));
              bufL[i] = (dryL + cleanZero(Math.trunc(((cleanEchoL * wetOutL)) / 10000)));
              bufR[i] = (dryR + cleanZero(Math.trunc(((cleanEchoR * wetOutR)) / 10000)));
            }
            return true;
          }
          function measureBlockPeak92(mixL, mixR) {
            /* @dqf:L820 [= MESH] */
            var n = mixL.length;
            var rawPeak = 0;
            var blocks = [];
            for (var b0 = 0; b0 < n; b0 += 1024) {
              var bEnd = Math.min(n, (b0 + 1024));
              var bp = 0;
              for (var i = b0; i < bEnd; i++) {
                var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
                if ((m > bp)) {
                  bp = m;
                }
              }
              if ((bp > rawPeak)) {
                rawPeak = bp;
              }
              if ((bp > 65536)) {
                blocks.push(bp);
              }
            }
            if ((blocks.length === 0)) {
              return [rawPeak, Math.max(1, rawPeak)];
            }
            (blocks).sort(function (a, b) { return (a - b); });
            var idx92 = Math.min((blocks.length - 1), cleanZero(Math.trunc((((blocks.length - 1) * 92)) / 100)));
            return [rawPeak, Math.max(1, blocks[idx92])];
          }
          function gain14ToGrTenthsDb(minGain14) {
            /* @dqf:L844 [= MESH] */
            var g = clampIntV3(cleanZero(Math.trunc((minGain14 || 16384))), 1024, 16384);
            if ((g >= 16384)) {
              return 0;
            }
            var x = truncDivV3((16384 * 65536), g);
            var bits = 0;
            var _wbCap_5 = 32, _wbCnt_5 = 0;
            while ((x >= 131072)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              x = cleanZero(Math.trunc((x) / 2));
              bits = (bits + 16384);
            }
            var fracBits = 0;
            for (var i = 0; i < 14; i++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              fracBits = (fracBits * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                fracBits = (fracBits + 1);
              }
            }
            return cleanZero(cleanZero(Math.trunc(((((bits + fracBits) * 60) + 8192)) / 16384)));
          }
          function limitMasterBusInt24(mixL, mixR, gainBps, limiterModeIn) {
            /* @dqf:L867 [= MESH] */
            var mode = clampIntV3(((limiterModeIn === undefined) ? 2 : cleanZero(Math.trunc(limiterModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if ((n === 0)) {
              return { "peak": 0, "minGain14": 16384, "grTenthsDb": 0 };
            }
            if ((mode === 0)) {
              var legPeak = dspPort.ops.finalizeMasterBusInt24(mixL, mixR, gainBps);
              return { "peak": legPeak, "minGain14": 16384, "grTenthsDb": 0 };
            }
            var gBps = clampIntV3(cleanZero(Math.trunc((gainBps || 7800))), 500, 9900);
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var pkInfo = measureBlockPeak92(mixL, mixR);
            var rawPeak = pkInfo[0];
            var bodyPeak = pkInfo[1];
            if ((rawPeak === 0)) {
              return { "peak": 0, "minGain14": 16384, "grTenthsDb": 0 };
            }
            var bodyMul = ((mode === 1) ? 1040 : ((mode === 2) ? 1140 : 1280));
            var maxGrMul = ((mode === 1) ? 1450 : ((mode === 2) ? 1720 : 2050));
            var crestPermil = truncDivV3((rawPeak * 1000), Math.max(1, bodyPeak));
            var effBodyMul = ((crestPermil < 1350) ? (1000 + cleanZero(Math.trunc((((bodyMul - 1000) * Math.max(0, (crestPermil - 1050)))) / 300))) : bodyMul);
            var wantGain14 = truncDivV3((cleanZero(Math.trunc(((targetPeak * effBodyMul)) / 1000)) * 16384), bodyPeak);
            var capGain14 = truncDivV3((cleanZero(Math.trunc(((targetPeak * maxGrMul)) / 1000)) * 16384), rawPeak);
            var floorGain14 = Math.max(1, truncDivV3((targetPeak * 16384), rawPeak));
            var preGain14 = Math.min(262144, Math.max(floorGain14, Math.min(wantGain14, capGain14)));
            var HOLD_SAMPLES = 680;
            var dlyL = new Int32Array(512);
            var dlyR = new Int32Array(512);
            var ringReq = new Int32Array(512);
            var bMin = new Int32Array(32);
            for (var k = 0; k < 512; k++) {
              ringReq[k] = 16384;
            }
            for (var b = 0; b < 32; b++) {
              bMin[b] = 16384;
            }
            var gain14 = 16384;
            var holdLeft = 0;
            var minGainSeen = 16384;
            var outPeak = 0;
            var totalSteps = (n + LOOK);
            for (var t = 0; t < totalSteps; t++) {
              var xL = 0;
              var xR = 0;
              var req14 = 16384;
              if ((t < n)) {
                xL = cleanZero(Math.trunc(((mixL[t] * preGain14)) / 16384));
                xR = cleanZero(Math.trunc(((mixR[t] * preGain14)) / 16384));
                var mag = Math.max(Math.abs(xL), Math.abs(xR));
                req14 = ((mag > targetPeak) ? Math.max(256, truncDivV3((targetPeak * 16384), mag)) : 16384);
              }
              var wIdx = (t & 511);
              dlyL[wIdx] = xL;
              dlyR[wIdx] = xR;
              ringReq[wIdx] = req14;
              var bIn = ((((t) >>> 0) >>> (4)) & 31);
              if ((((t & 15) === 0) || (req14 < bMin[bIn]))) {
                bMin[bIn] = req14;
              }
              var outIdx = (t - LOOK);
              var s0 = ((outIdx > 0) ? outIdx : 0);
              var frontEnd = Math.min(t, (s0 | 15));
              var winMin14 = 16384;
              var maxStepDn = 0;
              for (var f = s0; f <= frontEnd; f++) {
                var rf = ringReq[(f & 511)];
                if ((rf < winMin14)) {
                  winMin14 = rf;
                }
                if ((rf < gain14)) {
                  var remF = Math.max(1, ((f - outIdx) + 1));
                  var stF = truncDivV3((((gain14 - rf) + remF) - 1), remF);
                  if ((stF > maxStepDn)) {
                    maxStepDn = stF;
                  }
                }
              }
              for (var blk = (frontEnd + 1); blk <= t; blk += 16) {
                var rb = bMin[((((blk) >>> 0) >>> (4)) & 31)];
                if ((rb < winMin14)) {
                  winMin14 = rb;
                }
                if ((rb < gain14)) {
                  var remB = Math.max(1, ((blk - outIdx) + 1));
                  var stB = truncDivV3((((gain14 - rb) + remB) - 1), remB);
                  if ((stB > maxStepDn)) {
                    maxStepDn = stB;
                  }
                }
              }
              if ((maxStepDn > 0)) {
                gain14 = Math.max(winMin14, (gain14 - maxStepDn));
                holdLeft = HOLD_SAMPLES;
              } else {
                if (((winMin14 <= (gain14 + 32)) && (gain14 < 16384))) {
                  holdLeft = HOLD_SAMPLES;
                } else {
                  if ((holdLeft > 0)) {
                    holdLeft = (holdLeft - 1);
                  } else {
                    if ((gain14 < 16384)) {
                      var relDiv = ((mode === 3) ? 2048 : 4096);
                      var stepUp = Math.max(1, floorDivPow2V3((16384 - gain14), relDiv));
                      gain14 = Math.min(winMin14, Math.min(16384, (gain14 + stepUp)));
                    }
                  }
                }
              }
              if ((outIdx >= 0)) {
                var rIdx = (outIdx & 511);
                var oldReq = ringReq[rIdx];
                var eff14 = ((gain14 <= oldReq) ? gain14 : oldReq);
                if ((eff14 < minGainSeen)) {
                  minGainSeen = eff14;
                }
                var yL = clampIntV3(cleanZero(Math.trunc(((dlyL[rIdx] * eff14)) / 16384)), (-targetPeak), targetPeak);
                var yR = clampIntV3(cleanZero(Math.trunc(((dlyR[rIdx] * eff14)) / 16384)), (-targetPeak), targetPeak);
                mixL[outIdx] = yL;
                mixR[outIdx] = yR;
                var ym = Math.max(Math.abs(yL), Math.abs(yR));
                if ((ym > outPeak)) {
                  outPeak = ym;
                }
              }
            }
            return { "peak": cleanZero(outPeak), "minGain14": cleanZero(minGainSeen), "grTenthsDb": gain14ToGrTenthsDb(minGainSeen) };
          }
          function stepHouseholder4InvInto(vec4, rotPhaseIn) {
            /* @dqf:L986 [= MESH] */
            var t = (cleanZero(Math.trunc((rotPhaseIn || 0))) & 3);
            var d0 = cleanZero(Math.trunc((vec4[0] || 0)));
            var d1 = cleanZero(Math.trunc((vec4[1] || 0)));
            var d2 = cleanZero(Math.trunc((vec4[2] || 0)));
            var d3 = cleanZero(Math.trunc((vec4[3] || 0)));
            var s = (((d0 + d1) + d2) + d3);
            vec4[0] = cleanZero((floorShr1((s + S44_DELTA_4[(t & 3)])) - d0));
            vec4[1] = cleanZero((floorShr1((s + S44_DELTA_4[((t + 1) & 3)])) - d1));
            vec4[2] = cleanZero((floorShr1((s + S44_DELTA_4[((t + 2) & 3)])) - d2));
            vec4[3] = cleanZero((floorShr1((s + S44_DELTA_4[((t + 3) & 3)])) - d3));
            return vec4;
          }
          function stepParabolicWeylFwdInto(kv2) {
            /* @dqf:L1002 [= MESH] */
            var kNext = (((cleanZero(Math.trunc((kv2[0] || 0))) + cleanZero(Math.trunc((kv2[1] || 0)))) + 409) % ROSETTA_S17_MOD);
            var vNext = ((cleanZero(Math.trunc((kv2[1] || 0))) + 409) % ROSETTA_S17_MOD);
            kv2[0] = cleanZero(kNext);
            kv2[1] = cleanZero(vNext);
            return kv2;
          }
          function stepParabolicWeylRevInto(kv2) {
            /* @dqf:L1012 [= MESH] */
            var kCur = cleanZero(Math.trunc((kv2[0] || 0)));
            var vCur = cleanZero(Math.trunc((kv2[1] || 0)));
            var kPrev = euclidModV3((kCur - vCur), ROSETTA_S17_MOD);
            var vPrev = euclidModV3((vCur - 409), ROSETTA_S17_MOD);
            kv2[0] = cleanZero(kPrev);
            kv2[1] = cleanZero(vPrev);
            return kv2;
          }
          function processHouseholderPlateInt24(bufL, bufR, wetBpsIn, optGatedMode) {
            /* @dqf:L1024 [= MESH] */
            var wet = clampIntV3(((wetBpsIn === undefined) ? 1450 : cleanZero(Math.trunc(wetBpsIn))), 0, 4000);
            var n = (bufL ? bufL.length : 0);
            if (((wet === 0) || (n === 0))) {
              return false;
            }
            var isGated = Boolean((optGatedMode && (cleanZero(Math.trunc(optGatedMode)) > 0)));
            var ring0 = new Int32Array(4096);
            var ring1 = new Int32Array(4096);
            var ring2 = new Int32Array(4096);
            var ring3 = new Int32Array(4096);
            var d0Len = (S26_PLATE_CAVITIES_4[0] * 3);
            var d1Len = (S26_PLATE_CAVITIES_4[1] * 3);
            var d2Len = (S26_PLATE_CAVITIES_4[2] * 3);
            var d3Len = (S26_PLATE_CAVITIES_4[3] * 3);
            var wPtr = 0;
            var hpLpL = 0;
            var hpLpR = 0;
            var damp4 = new Int32Array(4);
            var hVec4 = new Int32Array(4);
            var kv2 = [17, 29];
            var wordIdx = 0;
            var gateEnv10 = (isGated ? 0 : 1024);
            var gateHold = 0;
            var decayPermil = (isGated ? 760 : 812);
            for (var i = 0; i < n; i++) {
              var dL = (bufL[i] || 0);
              var dR = (bufR[i] || 0);
              hpLpL = (hpLpL + cleanZero(Math.trunc((((dL - hpLpL) * 29)) / 1024)));
              hpLpR = (hpLpR + cleanZero(Math.trunc((((dR - hpLpR) * 29)) / 1024)));
              var inHpL = (dL - hpLpL);
              var inHpR = (dR - hpLpR);
              if (isGated) {
                var pkDry = Math.max(Math.abs(inHpL), Math.abs(inHpR));
                if ((pkDry > 96000)) {
                  gateEnv10 = Math.min(1024, (gateEnv10 + 64));
                  gateHold = 5400;
                } else {
                  if ((gateHold > 0)) {
                    gateHold = (gateHold - 1);
                  } else {
                    if ((gateEnv10 > 0)) {
                      gateEnv10 = Math.max(0, (gateEnv10 - 3));
                    }
                  }
                }
              }
              stepParabolicWeylFwdInto(kv2);
              wordIdx = ((wordIdx + 1) % ROSETTA_S17_WORD_LEN);
              var modA = truncDivV3((kv2[0] * 6), ROSETTA_S17_MOD);
              var modB = truncDivV3((((kv2[1] + (wordIdx * 9)) % ROSETTA_S17_MOD) * 6), ROSETTA_S17_MOD);
              var r0 = ring0[((((wPtr - d0Len) - modA) + 4096) & 4095)];
              var r1 = ring1[((((wPtr - d1Len) - modB) + 4096) & 4095)];
              var r2 = ring2[((((wPtr - d2Len) - (5 - modA)) + 4096) & 4095)];
              var r3 = ring3[((((wPtr - d3Len) - (5 - modB)) + 4096) & 4095)];
              damp4[0] = cleanZero(Math.trunc((((damp4[0] * 620) + (r0 * 404))) / 1024));
              damp4[1] = cleanZero(Math.trunc((((damp4[1] * 620) + (r1 * 404))) / 1024));
              damp4[2] = cleanZero(Math.trunc((((damp4[2] * 620) + (r2 * 404))) / 1024));
              damp4[3] = cleanZero(Math.trunc((((damp4[3] * 620) + (r3 * 404))) / 1024));
              hVec4[0] = damp4[0];
              hVec4[1] = damp4[1];
              hVec4[2] = damp4[2];
              hVec4[3] = damp4[3];
              stepHouseholder4InvInto(hVec4, (i & 3));
              var injL = cleanZero(Math.trunc((inHpL) / 2));
              var injR = cleanZero(Math.trunc((inHpR) / 2));
              ring0[wPtr] = clampIntV3((cleanZero(Math.trunc(((hVec4[0] * decayPermil)) / 1000)) + injL), (-16000000), 16000000);
              ring1[wPtr] = clampIntV3((cleanZero(Math.trunc(((hVec4[1] * decayPermil)) / 1000)) + injR), (-16000000), 16000000);
              ring2[wPtr] = clampIntV3((cleanZero(Math.trunc(((hVec4[2] * decayPermil)) / 1000)) - injL), (-16000000), 16000000);
              ring3[wPtr] = clampIntV3((cleanZero(Math.trunc(((hVec4[3] * decayPermil)) / 1000)) - injR), (-16000000), 16000000);
              var wetOutL = cleanZero(Math.trunc((((((hVec4[0] * 5858) + (hVec4[2] * 2426)) - (hVec4[1] * 1005)) - (hVec4[3] * 711))) / 10000));
              var wetOutR = cleanZero(Math.trunc((((((hVec4[1] * 5858) + (hVec4[3] * 2426)) - (hVec4[0] * 1005)) - (hVec4[2] * 711))) / 10000));
              var effWet = (isGated ? cleanZero(Math.trunc(((wet * gateEnv10)) / 1024)) : wet);
              bufL[i] = (dL + cleanZero(Math.trunc(((wetOutL * effWet)) / 10000)));
              bufR[i] = (dR + cleanZero(Math.trunc(((wetOutR * effWet)) / 10000)));
              wPtr = ((wPtr + 1) & 4095);
            }
            return true;
          }
          function processRoomStereoInt24(bufL, bufR, wetBpsIn, optPlateMode) {
            /* @dqf:L1110 [= MESH] */
            if ((optPlateMode && (cleanZero(Math.trunc(optPlateMode)) >= 1))) {
              return processHouseholderPlateInt24(bufL, bufR, wetBpsIn, ((cleanZero(Math.trunc(optPlateMode)) >= 2) ? 1 : 0));
            }
            var wet = clampIntV3(((wetBpsIn === undefined) ? 1450 : cleanZero(Math.trunc(wetBpsIn))), 0, 4000);
            var n = (bufL ? bufL.length : 0);
            if (((wet === 0) || (n === 0))) {
              return false;
            }
            var ringL = new Int32Array(2048);
            var ringR = new Int32Array(2048);
            var wPtr = 0;
            var hpLpL = 0;
            var hpLpR = 0;
            var dampL = 0;
            var dampR = 0;
            for (var i = 0; i < n; i++) {
              var dL = (bufL[i] || 0);
              var dR = (bufR[i] || 0);
              hpLpL = (hpLpL + cleanZero(Math.trunc((((dL - hpLpL) * 29)) / 1024)));
              hpLpR = (hpLpR + cleanZero(Math.trunc((((dR - hpLpR) * 29)) / 1024)));
              ringL[wPtr] = (dL - hpLpL);
              ringR[wPtr] = (dR - hpLpR);
              var t1L = ringL[(((wPtr - 1153) + 2048) & 2047)];
              var t2R = ringR[(((wPtr - 1697) + 2048) & 2047)];
              var t3L = ringL[(((wPtr - 1993) + 2048) & 2047)];
              var t4R = ringR[(((wPtr - 1399) + 2048) & 2047)];
              var erL = cleanZero(Math.trunc((((((t1L * 5858) + (t2R * 2426)) - (t3L * 1005)) - (t4R * 711))) / 10000));
              var erR = cleanZero(Math.trunc((((((t4R * 5858) + (t3L * 2426)) - (t1L * 1005)) - (t2R * 711))) / 10000));
              dampL = cleanZero(Math.trunc((((dampL * 680) + (erL * 344))) / 1024));
              dampR = cleanZero(Math.trunc((((dampR * 680) + (erR * 344))) / 1024));
              bufL[i] = (dL + cleanZero(Math.trunc(((dampL * wet)) / 10000)));
              bufR[i] = (dR + cleanZero(Math.trunc(((dampR * wet)) / 10000)));
              wPtr = ((wPtr + 1) & 2047);
            }
            return true;
          }
          function processStudioConsoleEqAndTapeInt24(mixL, mixR, consoleModeIn) {
            /* @dqf:L1148 [= MESH] */
            var mode = clampIntV3(((consoleModeIn === undefined) ? 0 : cleanZero(Math.trunc(consoleModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var pkInfo = measureBlockPeak92(mixL, mixR);
            if ((pkInfo[0] === 0)) {
              return false;
            }
            var lowMidW = ((mode === 1) ? 1012 : ((mode === 2) ? 1028 : 1038));
            var upMidW = ((mode === 1) ? 1028 : ((mode === 2) ? 1042 : 1056));
            var airW = ((mode === 1) ? 1024 : ((mode === 2) ? 1034 : 1046));
            var ultraW = ((mode === 1) ? 520 : 410);
            var lp1L = 0;
            var lp2L = 0;
            var lp3L = 0;
            var lp4L = 0;
            var prevTpL = 0;
            var dcLpL = 0;
            var lp1R = 0;
            var lp2R = 0;
            var lp3R = 0;
            var lp4R = 0;
            var prevTpR = 0;
            var dcLpR = 0;
            var bodyRef = Math.max(250000, pkInfo[1]);
            var tapeKnee = Math.max(600000, cleanZero(Math.trunc(((bodyRef * ((mode === 1) ? 2200 : ((mode === 2) ? 1650 : 1350)))) / 1000)));
            var tapeNumScale = (tapeKnee + cleanZero(Math.trunc(((bodyRef * 940)) / 1000)));
            var tapeEnv = 0;
            for (var i = 0; i < n; i++) {
              var xL = (mixL[i] || 0);
              var xR = (mixR[i] || 0);
              lp1L = (lp1L + cleanZero(Math.trunc((((xL - lp1L) * 24)) / 1024)));
              lp2L = (lp2L + cleanZero(Math.trunc((((xL - lp2L) * 96)) / 1024)));
              lp3L = (lp3L + cleanZero(Math.trunc((((xL - lp3L) * 365)) / 1024)));
              lp4L = (lp4L + cleanZero(Math.trunc((((xL - lp4L) * 680)) / 1024)));
              lp1R = (lp1R + cleanZero(Math.trunc((((xR - lp1R) * 24)) / 1024)));
              lp2R = (lp2R + cleanZero(Math.trunc((((xR - lp2R) * 96)) / 1024)));
              lp3R = (lp3R + cleanZero(Math.trunc((((xR - lp3R) * 365)) / 1024)));
              lp4R = (lp4R + cleanZero(Math.trunc((((xR - lp4R) * 680)) / 1024)));
              var lmL = (lp2L - lp1L);
              var umL = (lp3L - lp2L);
              var arL = (lp4L - lp3L);
              var usL = (xL - lp4L);
              var lmR = (lp2R - lp1R);
              var umR = (lp3R - lp2R);
              var arR = (lp4R - lp3R);
              var usR = (xR - lp4R);
              var eqL = (lp1L + cleanZero(Math.trunc((((((lmL * lowMidW) + (umL * upMidW)) + (arL * airW)) + (usL * ultraW))) / 1024)));
              var eqR = (lp1R + cleanZero(Math.trunc((((((lmR * lowMidW) + (umR * upMidW)) + (arR * airW)) + (usR * ultraW))) / 1024)));
              var magEq = Math.max(Math.abs(eqL), Math.abs(eqR));
              if ((magEq > tapeEnv)) {
                tapeEnv = (tapeEnv + Math.max(1, cleanZero(Math.trunc(((magEq - tapeEnv)) / 16))));
              } else {
                if ((tapeEnv > 0)) {
                  tapeEnv = Math.max(0, (tapeEnv - Math.max(1, cleanZero(Math.trunc((tapeEnv) / 256)))));
                }
              }
              var tapeGain14 = clampIntV3(truncDivV3((tapeNumScale * 16384), (tapeKnee + tapeEnv)), 2048, 26624);
              var tpL = cleanZero(Math.trunc(((eqL * tapeGain14)) / 16384));
              var tpR = cleanZero(Math.trunc(((eqR * tapeGain14)) / 16384));
              var hdOutL = cleanZero(Math.trunc(((tpL + prevTpL)) / 2));
              var hdOutR = cleanZero(Math.trunc(((tpR + prevTpR)) / 2));
              prevTpL = tpL;
              prevTpR = tpR;
              var diffDcL = (hdOutL - dcLpL);
              var stepDcL = cleanZero(Math.trunc((diffDcL) / 1024));
              if (((stepDcL === 0) && (diffDcL !== 0))) {
                stepDcL = ((diffDcL > 0) ? 1 : (-1));
              }
              dcLpL = (dcLpL + stepDcL);
              var diffDcR = (hdOutR - dcLpR);
              var stepDcR = cleanZero(Math.trunc((diffDcR) / 1024));
              if (((stepDcR === 0) && (diffDcR !== 0))) {
                stepDcR = ((diffDcR > 0) ? 1 : (-1));
              }
              dcLpR = (dcLpR + stepDcR);
              mixL[i] = (hdOutL - dcLpL);
              mixR[i] = (hdOutR - dcLpR);
            }
            return true;
          }
          function processBusCompressorStereoInt24(mixL, mixR, compModeIn) {
            /* @dqf:L1226 [= MESH] */
            var mode = clampIntV3(((compModeIn === undefined) ? 0 : cleanZero(Math.trunc(compModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return { "minGain14": 16384, "grTenthsDb": 0 };
            }
            var pkInfo = measureBlockPeak92(mixL, mixR);
            var rawPeak = pkInfo[0];
            var bodyPeak = pkInfo[1];
            if ((rawPeak === 0)) {
              return { "minGain14": 16384, "grTenthsDb": 0 };
            }
            var slopePermil = ((mode === 1) ? 500 : ((mode === 2) ? 680 : 800));
            var threshPermil = ((mode === 1) ? 540 : ((mode === 2) ? 460 : 380));
            var atkDiv = ((mode === 1) ? 1280 : ((mode === 2) ? 1024 : 640));
            var relDiv = ((mode === 1) ? 5600 : ((mode === 2) ? 4800 : 3600));
            var makeupPermil = ((mode === 1) ? 1050 : ((mode === 2) ? 1090 : 1140));
            var thresh = Math.max(120000, cleanZero(Math.trunc(((bodyPeak * threshPermil)) / 1000)));
            var scLpL = 0;
            var scLpR = 0;
            var envDet = 0;
            var gain14 = 16384;
            var minGainSeen = 16384;
            for (var i = 0; i < n; i++) {
              var inL = (mixL[i] || 0);
              var inR = (mixR[i] || 0);
              scLpL = (scLpL + cleanZero(Math.trunc((((inL - scLpL) * 18)) / 1024)));
              scLpR = (scLpR + cleanZero(Math.trunc((((inR - scLpR) * 18)) / 1024)));
              var det = Math.max(Math.abs((inL - scLpL)), Math.abs((inR - scLpR)));
              if ((det > envDet)) {
                envDet = (envDet + Math.max(1, truncDivV3((det - envDet), atkDiv)));
              } else {
                if ((envDet > 0)) {
                  envDet = Math.max(0, (envDet - Math.max(1, truncDivV3(envDet, relDiv))));
                }
              }
              var wantGain14 = 16384;
              if ((envDet > thresh)) {
                var over = (envDet - thresh);
                var targetOut = (thresh + cleanZero(Math.trunc(((over * (1000 - slopePermil))) / 1000)));
                wantGain14 = clampIntV3(truncDivV3((targetOut * 16384), envDet), 5400, 16384);
              }
              if ((wantGain14 !== gain14)) {
                var dG = (wantGain14 - gain14);
                var stepG = cleanZero(Math.trunc((dG) / 64));
                if ((stepG === 0)) {
                  stepG = ((dG > 0) ? 1 : (-1));
                }
                gain14 = (gain14 + stepG);
              }
              if ((gain14 < minGainSeen)) {
                minGainSeen = gain14;
              }
              var effGain14 = cleanZero(Math.trunc(((gain14 * makeupPermil)) / 1000));
              mixL[i] = cleanZero(Math.trunc(((inL * effGain14)) / 16384));
              mixR[i] = cleanZero(Math.trunc(((inR * effGain14)) / 16384));
            }
            return { "minGain14": cleanZero(minGainSeen), "grTenthsDb": gain14ToGrTenthsDb(minGainSeen) };
          }
          function applyInsertChainInt24(pcmL, pcmR, fxCodeIn, pulseSamplesIn, gainBpsIn, optPhaserMode, optCompMode) {
            /* @dqf:L1284 [= MESH] */
            var cfg = decodeFx12((fxCodeIn || 8869));
            var phMode = clampIntV3(cleanZero(Math.trunc((optPhaserMode || 0))), 0, 3);
            var outL = pcmL;
            var outR = pcmR;
            if ((cfg.delaySubdiv > 0)) {
              var extraS = Math.min(48000, Math.max(12000, cleanZero(Math.trunc(((pulseSamplesIn || 11000) * 2)))));
              outL = new Int32Array((pcmL.length + extraS));
              outR = new Int32Array((pcmR.length + extraS));
              for (var cpI = 0; cpI < pcmL.length; cpI++) {
                outL[cpI] = pcmL[cpI];
                outR[cpI] = pcmR[cpI];
              }
            }
            if ((phMode > 0)) {
              processPhaserStereoInt24(outL, outR, phMode);
            }
            if ((cfg.chorusMode > 0)) {
              processChorusStereoInt24(outL, outR, cfg.chorusMode);
            }
            if ((cfg.delaySubdiv > 0)) {
              processDelayStereoInt24(outL, outR, cfg.delaySubdiv, cfg.delayMix, (pulseSamplesIn || 11000));
            }
            if ((cfg.limiterMode > 0)) {
              processRoomStereoInt24(outL, outR, 1200);
            }
            if ((optCompMode && (optCompMode > 0))) {
              processBusCompressorStereoInt24(outL, outR, optCompMode);
            }
            var lim = limitMasterBusInt24(outL, outR, (gainBpsIn || 7800), cfg.limiterMode);
            return { "pcmL": outL, "pcmR": outR, "peak": lim.peak, "grTenthsDb": lim.grTenthsDb };
          }
          function createLiveBusState(optRefBodyPeak) {
            /* @dqf:L1309 [= MESH] */
            var limReq = new Int32Array(512);
            var limBMin = new Int32Array(32);
            for (var k = 0; k < 512; k++) {
              limReq[k] = 16384;
            }
            for (var b = 0; b < 32; b++) {
              limBMin[b] = 16384;
            }
            var stemG = new Int32Array(8);
            for (var sg = 0; sg < 8; sg++) {
              stemG[sg] = 16384;
            }
            return { "refBodyPeak": Math.max(400000, cleanZero(Math.trunc((optRefBodyPeak || 2600000)))), "roomRingL": new Int32Array(2048), "roomRingR": new Int32Array(2048), "roomPtr": 0, "roomHpLpL": 0, "roomHpLpR": 0, "roomDampL": 0, "roomDampR": 0, "plateRing0": new Int32Array(4096), "plateRing1": new Int32Array(4096), "plateRing2": new Int32Array(4096), "plateRing3": new Int32Array(4096), "platePtr": 0, "plateRot": 0, "plateDamp4": new Int32Array(4), "plateVec4": new Int32Array(4), "plateKv2": [17, 29], "plateWordIdx": 0, "plateGate10": 1024, "plateHold": 0, "prevRoomWet": (-1), "lp1L": 0, "lp2L": 0, "lp3L": 0, "lp4L": 0, "prevTpL": 0, "dcLpL": 0, "lp1R": 0, "lp2R": 0, "lp3R": 0, "lp4R": 0, "prevTpR": 0, "dcLpR": 0, "tapeEnv": 0, "scLpL": 0, "scLpR": 0, "envDet": 0, "compGain14": 16384, "limDlyL": new Int32Array(512), "limDlyR": new Int32Array(512), "limReq": limReq, "limBMin": limBMin, "limStep": 0, "limGain14": 16384, "limHold": 0, "stemGain14": stemG };
          }
          function stepBusSlabInt24(busSt, preRoomL, preRoomR, bassSlabL, bassSlabR, liveOpts) {
            /* @dqf:L1353 [= MESH] */
            var st = (busSt || createLiveBusState());
            var n = (preRoomL ? preRoomL.length : 0);
            var outL = new Int32Array(n);
            var outR = new Int32Array(n);
            if ((n === 0)) {
              return { "pcmL": outL, "pcmR": outR, "peak": 0, "grTenthsDb": 0 };
            }
            var o = (liveOpts || {});
            var targRoomWet = clampIntV3(((o.roomWetBps === undefined) ? 1450 : cleanZero(Math.trunc(o.roomWetBps))), 0, 4000);
            var plateModeLive = clampIntV3(((o.roomPlateMode === undefined) ? 0 : cleanZero(Math.trunc(o.roomPlateMode))), 0, 2);
            var prevRoomWet = ((st.prevRoomWet < 0) ? targRoomWet : st.prevRoomWet);
            st.prevRoomWet = targRoomWet;
            var mode = clampIntV3(((o.busCompMode === undefined) ? 2 : cleanZero(Math.trunc(o.busCompMode))), 0, 3);
            var limMode = clampIntV3(((o.limiterMode === undefined) ? 2 : cleanZero(Math.trunc(o.limiterMode))), 0, 3);
            var gBps = clampIntV3(cleanZero(Math.trunc((o.gainBps || 7800))), 1000, 9800);
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var bodyRef = st.refBodyPeak;
            var lowMidW = ((mode === 1) ? 1012 : ((mode === 2) ? 1028 : 1038));
            var upMidW = ((mode === 1) ? 1028 : ((mode === 2) ? 1042 : 1056));
            var airW = ((mode === 1) ? 1024 : ((mode === 2) ? 1034 : 1046));
            var ultraW = ((mode === 1) ? 520 : 410);
            var tapeKnee = Math.max(600000, cleanZero(Math.trunc(((bodyRef * ((mode === 1) ? 2200 : ((mode === 2) ? 1650 : 1350)))) / 1000)));
            var tapeNumScale = (tapeKnee + cleanZero(Math.trunc(((bodyRef * 940)) / 1000)));
            var slopePermil = ((mode === 1) ? 500 : ((mode === 2) ? 680 : 800));
            var threshPermil = ((mode === 1) ? 540 : ((mode === 2) ? 460 : 380));
            var atkDiv = ((mode === 1) ? 1280 : ((mode === 2) ? 1024 : 640));
            var relDiv = ((mode === 1) ? 5600 : ((mode === 2) ? 4800 : 3600));
            var makeupPermil = ((mode === 1) ? 1050 : ((mode === 2) ? 1090 : 1140));
            var thresh = Math.max(120000, cleanZero(Math.trunc(((bodyRef * threshPermil)) / 1000)));
            var rampLen = Math.min(n, 384);
            var minComp14 = 16384;
            var minLim14 = 16384;
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var dL = (preRoomL[i] || 0);
              var dR = ((preRoomR && (preRoomR.length === n)) ? (preRoomR[i] || 0) : dL);
              var curWet = (((i < rampLen) && (prevRoomWet !== targRoomWet)) ? (prevRoomWet + truncDivV3(((targRoomWet - prevRoomWet) * i), rampLen)) : targRoomWet);
              st.roomHpLpL = (st.roomHpLpL + cleanZero(Math.trunc((((dL - st.roomHpLpL) * 29)) / 1024)));
              st.roomHpLpR = (st.roomHpLpR + cleanZero(Math.trunc((((dR - st.roomHpLpR) * 29)) / 1024)));
              var inHpLiveL = (dL - st.roomHpLpL);
              var inHpLiveR = (dR - st.roomHpLpR);
              var roomOutL = 0;
              var roomOutR = 0;
              if ((plateModeLive >= 1)) {
                var pPtr = st.platePtr;
                var isGatedLive = (plateModeLive >= 2);
                if (isGatedLive) {
                  var pkDryLive = Math.max(Math.abs(inHpLiveL), Math.abs(inHpLiveR));
                  if ((pkDryLive > 96000)) {
                    st.plateGate10 = Math.min(1024, (st.plateGate10 + 64));
                    st.plateHold = 5400;
                  } else {
                    if ((st.plateHold > 0)) {
                      st.plateHold = (st.plateHold - 1);
                    } else {
                      if ((st.plateGate10 > 0)) {
                        st.plateGate10 = Math.max(0, (st.plateGate10 - 3));
                      }
                    }
                  }
                }
                stepParabolicWeylFwdInto(st.plateKv2);
                st.plateWordIdx = ((st.plateWordIdx + 1) % ROSETTA_S17_WORD_LEN);
                var mLA = truncDivV3((st.plateKv2[0] * 6), ROSETTA_S17_MOD);
                var mLB = truncDivV3((((st.plateKv2[1] + (st.plateWordIdx * 9)) % ROSETTA_S17_MOD) * 6), ROSETTA_S17_MOD);
                var pr0 = st.plateRing0[((((pPtr - 678) - mLA) + 4096) & 4095)];
                var pr1 = st.plateRing1[((((pPtr - 1248) - mLB) + 4096) & 4095)];
                var pr2 = st.plateRing2[((((pPtr - 1878) - (5 - mLA)) + 4096) & 4095)];
                var pr3 = st.plateRing3[((((pPtr - 2283) - (5 - mLB)) + 4096) & 4095)];
                st.plateDamp4[0] = cleanZero(Math.trunc((((st.plateDamp4[0] * 620) + (pr0 * 404))) / 1024));
                st.plateDamp4[1] = cleanZero(Math.trunc((((st.plateDamp4[1] * 620) + (pr1 * 404))) / 1024));
                st.plateDamp4[2] = cleanZero(Math.trunc((((st.plateDamp4[2] * 620) + (pr2 * 404))) / 1024));
                st.plateDamp4[3] = cleanZero(Math.trunc((((st.plateDamp4[3] * 620) + (pr3 * 404))) / 1024));
                st.plateVec4[0] = st.plateDamp4[0];
                st.plateVec4[1] = st.plateDamp4[1];
                st.plateVec4[2] = st.plateDamp4[2];
                st.plateVec4[3] = st.plateDamp4[3];
                stepHouseholder4InvInto(st.plateVec4, st.plateRot);
                st.plateRot = ((st.plateRot + 1) & 3);
                var decLive = (isGatedLive ? 760 : 812);
                var pInjL = cleanZero(Math.trunc((inHpLiveL) / 2));
                var pInjR = cleanZero(Math.trunc((inHpLiveR) / 2));
                st.plateRing0[pPtr] = clampIntV3((cleanZero(Math.trunc(((st.plateVec4[0] * decLive)) / 1000)) + pInjL), (-16000000), 16000000);
                st.plateRing1[pPtr] = clampIntV3((cleanZero(Math.trunc(((st.plateVec4[1] * decLive)) / 1000)) + pInjR), (-16000000), 16000000);
                st.plateRing2[pPtr] = clampIntV3((cleanZero(Math.trunc(((st.plateVec4[2] * decLive)) / 1000)) - pInjL), (-16000000), 16000000);
                st.plateRing3[pPtr] = clampIntV3((cleanZero(Math.trunc(((st.plateVec4[3] * decLive)) / 1000)) - pInjR), (-16000000), 16000000);
                st.platePtr = ((pPtr + 1) & 4095);
                var pOutL = cleanZero(Math.trunc((((((st.plateVec4[0] * 5858) + (st.plateVec4[2] * 2426)) - (st.plateVec4[1] * 1005)) - (st.plateVec4[3] * 711))) / 10000));
                var pOutR = cleanZero(Math.trunc((((((st.plateVec4[1] * 5858) + (st.plateVec4[3] * 2426)) - (st.plateVec4[0] * 1005)) - (st.plateVec4[2] * 711))) / 10000));
                var gMult = (isGatedLive ? st.plateGate10 : 1024);
                roomOutL = cleanZero(Math.trunc(((pOutL * gMult)) / 1024));
                roomOutR = cleanZero(Math.trunc(((pOutR * gMult)) / 1024));
              } else {
                var wPtr = st.roomPtr;
                st.roomRingL[wPtr] = inHpLiveL;
                st.roomRingR[wPtr] = inHpLiveR;
                var t1L = st.roomRingL[(((wPtr - 1153) + 2048) & 2047)];
                var t2R = st.roomRingR[(((wPtr - 1697) + 2048) & 2047)];
                var t3L = st.roomRingL[(((wPtr - 1993) + 2048) & 2047)];
                var t4R = st.roomRingR[(((wPtr - 1399) + 2048) & 2047)];
                var erL = cleanZero(Math.trunc((((((t1L * 5858) + (t2R * 2426)) - (t3L * 1005)) - (t4R * 711))) / 10000));
                var erR = cleanZero(Math.trunc((((((t4R * 5858) + (t3L * 2426)) - (t1L * 1005)) - (t2R * 711))) / 10000));
                st.roomDampL = cleanZero(Math.trunc((((st.roomDampL * 680) + (erL * 344))) / 1024));
                st.roomDampR = cleanZero(Math.trunc((((st.roomDampR * 680) + (erR * 344))) / 1024));
                st.roomPtr = ((wPtr + 1) & 2047);
                roomOutL = st.roomDampL;
                roomOutR = st.roomDampR;
              }
              var xL = ((dL + ((curWet > 0) ? cleanZero(Math.trunc(((roomOutL * curWet)) / 10000)) : 0)) + (bassSlabL ? (bassSlabL[i] || 0) : 0));
              var xR = ((dR + ((curWet > 0) ? cleanZero(Math.trunc(((roomOutR * curWet)) / 10000)) : 0)) + (bassSlabR ? (bassSlabR[i] || 0) : 0));
              if ((mode > 0)) {
                st.lp1L = (st.lp1L + cleanZero(Math.trunc((((xL - st.lp1L) * 24)) / 1024)));
                st.lp2L = (st.lp2L + cleanZero(Math.trunc((((xL - st.lp2L) * 96)) / 1024)));
                st.lp3L = (st.lp3L + cleanZero(Math.trunc((((xL - st.lp3L) * 365)) / 1024)));
                st.lp4L = (st.lp4L + cleanZero(Math.trunc((((xL - st.lp4L) * 680)) / 1024)));
                st.lp1R = (st.lp1R + cleanZero(Math.trunc((((xR - st.lp1R) * 24)) / 1024)));
                st.lp2R = (st.lp2R + cleanZero(Math.trunc((((xR - st.lp2R) * 96)) / 1024)));
                st.lp3R = (st.lp3R + cleanZero(Math.trunc((((xR - st.lp3R) * 365)) / 1024)));
                st.lp4R = (st.lp4R + cleanZero(Math.trunc((((xR - st.lp4R) * 680)) / 1024)));
                var eqL = (st.lp1L + cleanZero(Math.trunc(((((((st.lp2L - st.lp1L) * lowMidW) + ((st.lp3L - st.lp2L) * upMidW)) + ((st.lp4L - st.lp3L) * airW)) + ((xL - st.lp4L) * ultraW))) / 1024)));
                var eqR = (st.lp1R + cleanZero(Math.trunc(((((((st.lp2R - st.lp1R) * lowMidW) + ((st.lp3R - st.lp2R) * upMidW)) + ((st.lp4R - st.lp3R) * airW)) + ((xR - st.lp4R) * ultraW))) / 1024)));
                var magEq = Math.max(Math.abs(eqL), Math.abs(eqR));
                if ((magEq > st.tapeEnv)) {
                  st.tapeEnv = (st.tapeEnv + Math.max(1, cleanZero(Math.trunc(((magEq - st.tapeEnv)) / 16))));
                } else {
                  if ((st.tapeEnv > 0)) {
                    st.tapeEnv = Math.max(0, (st.tapeEnv - Math.max(1, cleanZero(Math.trunc((st.tapeEnv) / 256)))));
                  }
                }
                var tapeGain14 = clampIntV3(truncDivV3((tapeNumScale * 16384), (tapeKnee + st.tapeEnv)), 2048, 26624);
                var tpL = cleanZero(Math.trunc(((eqL * tapeGain14)) / 16384));
                var tpR = cleanZero(Math.trunc(((eqR * tapeGain14)) / 16384));
                var hdOutL = cleanZero(Math.trunc(((tpL + st.prevTpL)) / 2));
                var hdOutR = cleanZero(Math.trunc(((tpR + st.prevTpR)) / 2));
                st.prevTpL = tpL;
                st.prevTpR = tpR;
                var diffDcSL = (hdOutL - st.dcLpL);
                var stepDcSL = cleanZero(Math.trunc((diffDcSL) / 1024));
                if (((stepDcSL === 0) && (diffDcSL !== 0))) {
                  stepDcSL = ((diffDcSL > 0) ? 1 : (-1));
                }
                st.dcLpL = (st.dcLpL + stepDcSL);
                var diffDcSR = (hdOutR - st.dcLpR);
                var stepDcSR = cleanZero(Math.trunc((diffDcSR) / 1024));
                if (((stepDcSR === 0) && (diffDcSR !== 0))) {
                  stepDcSR = ((diffDcSR > 0) ? 1 : (-1));
                }
                st.dcLpR = (st.dcLpR + stepDcSR);
                xL = (hdOutL - st.dcLpL);
                xR = (hdOutR - st.dcLpR);
                st.scLpL = (st.scLpL + cleanZero(Math.trunc((((xL - st.scLpL) * 18)) / 1024)));
                st.scLpR = (st.scLpR + cleanZero(Math.trunc((((xR - st.scLpR) * 18)) / 1024)));
                var det = Math.max(Math.abs((xL - st.scLpL)), Math.abs((xR - st.scLpR)));
                if ((det > st.envDet)) {
                  st.envDet = (st.envDet + Math.max(1, truncDivV3((det - st.envDet), atkDiv)));
                } else {
                  if ((st.envDet > 0)) {
                    st.envDet = Math.max(0, (st.envDet - Math.max(1, truncDivV3(st.envDet, relDiv))));
                  }
                }
                var wantComp14 = 16384;
                if ((st.envDet > thresh)) {
                  var over = (st.envDet - thresh);
                  var targetOut = (thresh + cleanZero(Math.trunc(((over * (1000 - slopePermil))) / 1000)));
                  wantComp14 = clampIntV3(truncDivV3((targetOut * 16384), st.envDet), 5400, 16384);
                }
                if ((wantComp14 !== st.compGain14)) {
                  var dG = (wantComp14 - st.compGain14);
                  var stepG = cleanZero(Math.trunc((dG) / 64));
                  if ((stepG === 0)) {
                    stepG = ((dG > 0) ? 1 : (-1));
                  }
                  st.compGain14 = (st.compGain14 + stepG);
                }
                if ((st.compGain14 < minComp14)) {
                  minComp14 = st.compGain14;
                }
                var effComp14 = cleanZero(Math.trunc(((st.compGain14 * makeupPermil)) / 1000));
                xL = cleanZero(Math.trunc(((xL * effComp14)) / 16384));
                xR = cleanZero(Math.trunc(((xR * effComp14)) / 16384));
              }
              if ((limMode === 0)) {
                var y0L = clampIntV3(xL, (-INT24_MAX), INT24_MAX);
                var y0R = clampIntV3(xR, (-INT24_MAX), INT24_MAX);
                outL[i] = y0L;
                outR[i] = y0R;
                var m0 = Math.max(Math.abs(y0L), Math.abs(y0R));
                if ((m0 > outPeak)) {
                  outPeak = m0;
                }
              } else {
                var tStep = st.limStep;
                var magL = Math.max(Math.abs(xL), Math.abs(xR));
                var req14 = ((magL > targetPeak) ? Math.max(256, truncDivV3((targetPeak * 16384), magL)) : 16384);
                var wIdx = (tStep & 511);
                var outIdx = (tStep - 256);
                var rIdx = (outIdx & 511);
                var outSmpL = ((outIdx >= 0) ? st.limDlyL[rIdx] : 0);
                var outSmpR = ((outIdx >= 0) ? st.limDlyR[rIdx] : 0);
                var oldReq = ((outIdx >= 0) ? st.limReq[rIdx] : 16384);
                st.limDlyL[wIdx] = xL;
                st.limDlyR[wIdx] = xR;
                st.limReq[wIdx] = req14;
                var bIn = ((((tStep) >>> 0) >>> (4)) & 31);
                if ((((tStep & 15) === 0) || (req14 < st.limBMin[bIn]))) {
                  st.limBMin[bIn] = req14;
                }
                st.limStep = (tStep + 1);
                var s0 = ((outIdx > 0) ? outIdx : 0);
                var frontEnd = Math.min(tStep, (s0 | 15));
                var winMin14 = 16384;
                var maxStepDn = 0;
                for (var f = s0; f <= frontEnd; f++) {
                  var rf = st.limReq[(f & 511)];
                  if ((rf < winMin14)) {
                    winMin14 = rf;
                  }
                  if ((rf < st.limGain14)) {
                    var remF = Math.max(1, ((f - outIdx) + 1));
                    var stF = truncDivV3((((st.limGain14 - rf) + remF) - 1), remF);
                    if ((stF > maxStepDn)) {
                      maxStepDn = stF;
                    }
                  }
                }
                for (var blk = (frontEnd + 1); blk <= tStep; blk += 16) {
                  var rb = st.limBMin[((((blk) >>> 0) >>> (4)) & 31)];
                  if ((rb < winMin14)) {
                    winMin14 = rb;
                  }
                  if ((rb < st.limGain14)) {
                    var remB = Math.max(1, ((blk - outIdx) + 1));
                    var stB = truncDivV3((((st.limGain14 - rb) + remB) - 1), remB);
                    if ((stB > maxStepDn)) {
                      maxStepDn = stB;
                    }
                  }
                }
                if ((maxStepDn > 0)) {
                  st.limGain14 = Math.max(winMin14, (st.limGain14 - maxStepDn));
                  st.limHold = 680;
                } else {
                  if (((winMin14 <= (st.limGain14 + 32)) && (st.limGain14 < 16384))) {
                    st.limHold = 680;
                  } else {
                    if ((st.limHold > 0)) {
                      st.limHold = (st.limHold - 1);
                    } else {
                      if ((st.limGain14 < 16384)) {
                        var stepUpL = Math.max(1, floorDivPow2V3((16384 - st.limGain14), 2048));
                        st.limGain14 = Math.min(winMin14, Math.min(16384, (st.limGain14 + stepUpL)));
                      }
                    }
                  }
                }
                if ((outIdx >= 0)) {
                  var effLim14 = ((st.limGain14 <= oldReq) ? st.limGain14 : oldReq);
                  if ((effLim14 < minLim14)) {
                    minLim14 = effLim14;
                  }
                  var yL = clampIntV3(cleanZero(Math.trunc(((outSmpL * effLim14)) / 16384)), (-targetPeak), targetPeak);
                  var yR = clampIntV3(cleanZero(Math.trunc(((outSmpR * effLim14)) / 16384)), (-targetPeak), targetPeak);
                  outL[i] = yL;
                  outR[i] = yR;
                  var ym = Math.max(Math.abs(yL), Math.abs(yR));
                  if ((ym > outPeak)) {
                    outPeak = ym;
                  }
                }
              }
            }
            var totGr = Math.min(120, (gain14ToGrTenthsDb(minComp14) + gain14ToGrTenthsDb(minLim14)));
            return { "pcmL": outL, "pcmR": outR, "peak": cleanZero(outPeak), "grTenthsDb": cleanZero(totGr) };
          }
          function getPresetById(id) {
            /* @dqf:L1612 [= MESH] */
            for (var i = 0; i < FX_PRESETS_6.length; i++) {
              if ((FX_PRESETS_6[i].id === id)) {
                return FX_PRESETS_6[i];
              }
            }
            return FX_PRESETS_6[0];
          }
          function verifyCompiledBrick() {
            var count = 0;
            for (var ch = 0; ch < 4; ch++) {
              for (var ds = 0; ds < 8; ds++) {
                for (var dm = 0; dm < 4; dm++) {
                  for (var lm = 0; lm < 4; lm++) {
                    for (var rt = 0; rt < 4; rt++) {
                      var c = encodeFx12({ "chorusMode": ch, "delaySubdiv": ds, "delayMix": dm, "limiterMode": lm, "routing": rt });
                      var d = decodeFx12(c);
                      if (!(((((((d.code === c) && (d.chorusMode === ch)) && (d.delaySubdiv === ds)) && (d.delayMix === dm)) && (d.limiterMode === lm)) && (d.routing === rt)))) return false;
                      count = (count + 1);
                    }
                  }
                }
              }
            }
            if (!((count === 2048))) return false;
            var fxHex = packPatchHex(FX_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = (parseInt(fxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("FX1" + byteToHex2Fx(mut[0])) + byteToHex2Fx(mut[1])) + byteToHex2Fx(mut[2])) + byteToHex2Fx(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!(((healed.healedBit === bit) && (healed.hex === fxHex)))) return false;
            }
            var zL = new Int32Array(256);
            var zR = new Int32Array(256);
            processPhaserStereoInt24(zL, zR, 2);
            processChorusStereoInt24(zL, zR, 2);
            processDelayStereoInt24(zL, zR, 5, 2, 1200);
            processRoomStereoInt24(zL, zR, 1450);
            processHouseholderPlateInt24(zL, zR, 1450, 0);
            processHouseholderPlateInt24(zL, zR, 1450, 1);
            if (!((processStudioConsoleEqAndTapeInt24(zL, zR, 2) === false))) return false;
            var zComp = processBusCompressorStereoInt24(zL, zR, 2);
            if (!(((zComp.minGain14 === 16384) && (zComp.grTenthsDb === 0)))) return false;
            var zLim = limitMasterBusInt24(zL, zR, 7800, 2);
            if (!((zLim.peak === 0))) return false;
            for (var zi = 0; zi < 256; zi++) {
              if (!(((zL[zi] === 0) && (zR[zi] === 0)))) return false;
            }
            var hZero = [0, 0, 0, 0];
            stepHouseholder4InvInto(hZero, 0);
            if (!(((((hZero[0] === 0) && (hZero[1] === 0)) && (hZero[2] === 0)) && (hZero[3] === 0)))) return false;
            var testVecs = [[120000, (-45000), 31000, (-16000)], [120001, (-45000), 31000, (-16000)], [(-777777), 333333, (-111111), 55554]];
            for (var tvi = 0; tvi < testVecs.length; tvi++) {
              var tv = testVecs[tvi];
              var sumOrig = (((tv[0] + tv[1]) + tv[2]) + tv[3]);
              for (var rotT = 0; rotT < 4; rotT++) {
                var work4 = [tv[0], tv[1], tv[2], tv[3]];
                stepHouseholder4InvInto(work4, rotT);
                if (!(((((work4[0] + work4[1]) + work4[2]) + work4[3]) === sumOrig))) return false;
                stepHouseholder4InvInto(work4, rotT);
                if (!(((((work4[0] === tv[0]) && (work4[1] === tv[1])) && (work4[2] === tv[2])) && (work4[3] === tv[3])))) return false;
              }
            }
            var kv0 = [17, 29];
            var kvCur = [17, 29];
            for (var pwF = 0; pwF < 512; pwF++) {
              stepParabolicWeylFwdInto(kvCur);
            }
            if (!(((kvCur[0] !== kv0[0]) || (kvCur[1] !== kv0[1])))) return false;
            for (var pwR = 0; pwR < 512; pwR++) {
              stepParabolicWeylRevInto(kvCur);
            }
            if (!(((kvCur[0] === kv0[0]) && (kvCur[1] === kv0[1])))) return false;
            var plImpL = new Int32Array(3200);
            var plImpR = new Int32Array(3200);
            plImpL[0] = 2400000;
            plImpR[0] = (-1800000);
            processRoomStereoInt24(plImpL, plImpR, 1800, 1);
            var tailEnergy = 0;
            for (var teI = 700; teI < 3200; teI++) {
              tailEnergy = ((tailEnergy + Math.abs(plImpL[teI])) + Math.abs(plImpR[teI]));
            }
            if (!((tailEnergy > 100000))) return false;
            var nyqL = new Int32Array(2048);
            var nyqR = new Int32Array(2048);
            for (var ni = 0; ni < 2048; ni++) {
              var bodySig = ((sin16384Fx(((ni * 68) & 16383)) * 1800) + (sin16384Fx(((ni * 410) & 16383)) * 1200));
              var nyqBurst = (((ni >= 512) && (ni < 640)) ? ((((ni & 1) === 0) ? 1 : (-1)) * 5800000) : 0);
              nyqL[ni] = (bodySig + nyqBurst);
              nyqR[ni] = (bodySig - nyqBurst);
            }
            processStudioConsoleEqAndTapeInt24(nyqL, nyqR, 2);
            limitMasterBusInt24(nyqL, nyqR, 7800, 2);
            var maxConStep = 0;
            var maxNyqInterior = 0;
            for (var ns = 1; ns < 2048; ns++) {
              var dCon = Math.max(Math.abs((nyqL[ns] - nyqL[(ns - 1)])), Math.abs((nyqR[ns] - nyqR[(ns - 1)])));
              if ((dCon > maxConStep)) {
                maxConStep = dCon;
              }
              if ((((ns >= 518) && (ns < 634)) && (dCon > maxNyqInterior))) {
                maxNyqInterior = dCon;
              }
            }
            if (!(((maxConStep <= 6600000) && (maxNyqInterior <= 2200000)))) return false;
            var targetCeil = cleanZero(Math.trunc(((INT24_MAX * 7800)) / 10000));
            var buf2L = new Int32Array(4096);
            var buf2R = new Int32Array(4096);
            var subAmp = cleanZero(Math.trunc(((targetCeil * 135)) / 100));
            var spikeAmp = cleanZero(Math.trunc(((targetCeil * 210)) / 100));
            for (var s2 = 0; s2 < 4096; s2++) {
              var ph73 = (truncDivV3(((s2 * 73) * 16384), SAMPLE_RATE) & 16383);
              var v73 = cleanZero(Math.trunc(((sin16384Fx(ph73) * subAmp)) / 1024));
              if ((s2 === 1659)) {
                v73 = spikeAmp;
              }
              buf2L[s2] = v73;
              buf2R[s2] = v73;
            }
            var res2 = limitMasterBusInt24(buf2L, buf2R, 7800, 2);
            if (!((((res2.peak > 0) && (res2.peak <= targetCeil)) && (res2.minGain14 < 16384)))) return false;
            var pinnedRun = 0;
            var maxPinnedRun = 0;
            for (var c2 = 0; c2 < 4096; c2++) {
              if (!(((Math.abs(buf2L[c2]) <= targetCeil) && (Math.abs(buf2R[c2]) <= targetCeil)))) return false;
              if ((Math.abs(buf2L[c2]) === targetCeil)) {
                pinnedRun = (pinnedRun + 1);
                if ((pinnedRun > maxPinnedRun)) {
                  maxPinnedRun = pinnedRun;
                }
              } else {
                pinnedRun = 0;
              }
            }
            if (!((maxPinnedRun <= 2))) return false;
            var slFullL = new Int32Array(4800);
            var slFullR = new Int32Array(4800);
            var slBasFullL = new Int32Array(4800);
            var slBasFullR = new Int32Array(4800);
            var slAL = new Int32Array(2400);
            var slAR = new Int32Array(2400);
            var slBasAL = new Int32Array(2400);
            var slBasAR = new Int32Array(2400);
            var slBL = new Int32Array(2400);
            var slBR = new Int32Array(2400);
            var slBasBL = new Int32Array(2400);
            var slBasBR = new Int32Array(2400);
            for (var msI = 0; msI < 4800; msI++) {
              slFullL[msI] = (sin16384Fx(((msI * 230) & 16383)) * 1700);
              slFullR[msI] = (sin16384Fx(((msI * 340) & 16383)) * 1650);
              slBasFullL[msI] = (sin16384Fx(((msI * 54) & 16383)) * 1400);
              slBasFullR[msI] = slBasFullL[msI];
              if ((msI < 2400)) {
                slAL[msI] = slFullL[msI];
                slAR[msI] = slFullR[msI];
                slBasAL[msI] = slBasFullL[msI];
                slBasAR[msI] = slBasFullR[msI];
              } else {
                slBL[(msI - 2400)] = slFullL[msI];
                slBR[(msI - 2400)] = slFullR[msI];
                slBasBL[(msI - 2400)] = slBasFullL[msI];
                slBasBR[(msI - 2400)] = slBasFullR[msI];
              }
            }
            var liveOptsChk = { "roomWetBps": 1450, "busCompMode": 2, "limiterMode": 2, "gainBps": 7800 };
            var bsOne = createLiveBusState(2400000);
            var onePass = stepBusSlabInt24(bsOne, slFullL, slFullR, slBasFullL, slBasFullR, liveOptsChk);
            var bsTwo = createLiveBusState(2400000);
            var pA = stepBusSlabInt24(bsTwo, slAL, slAR, slBasAL, slBasAR, liveOptsChk);
            var pB = stepBusSlabInt24(bsTwo, slBL, slBR, slBasBL, slBasBR, liveOptsChk);
            for (var msK = 0; msK < 2400; msK++) {
              if (!(((pA.pcmL[msK] === onePass.pcmL[msK]) && (pA.pcmR[msK] === onePass.pcmR[msK])))) return false;
              if (!(((pB.pcmL[msK] === onePass.pcmL[(2400 + msK)]) && (pB.pcmR[msK] === onePass.pcmR[(2400 + msK)])))) return false;
            }
            var dcTailL = new Int32Array(12000);
            var dcTailR = new Int32Array(12000);
            for (var dtI = 0; dtI < 400; dtI++) {
              dcTailL[dtI] = (1800000 + (sin16384Fx(((dtI * 190) & 16383)) * 900));
              dcTailR[dtI] = ((-1400000) + (sin16384Fx(((dtI * 270) & 16383)) * 850));
            }
            processStudioConsoleEqAndTapeInt24(dcTailL, dcTailR, 2);
            if (!(((dcTailL[11999] === 0) && (dcTailR[11999] === 0)))) return false;
            var dom7Chord = [0, 3863, 7020, 9688];
            for (var d7i = 0; d7i < dom7Chord.length; d7i++) {
              if (!((evalEchoConsonanceGate10(dom7Chord[d7i], (-1), (-1), dom7Chord) === 1024))) return false;
            }
            if (!((evalEchoConsonanceGate10(1117, (-1), (-1), dom7Chord) === 0))) return false;
            var badCode = false;
            try {
              encodeFx12(10240);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeFxPrimary((-1 * 0));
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
            S26_PLATE_CAVITIES_4: S26_PLATE_CAVITIES_4,
            FX_DELAY_RATIOS_8: FX_DELAY_RATIOS_8,
            FX_PRESETS_6: FX_PRESETS_6,
            encodeFx12: encodeFx12,
            decodeFx12: decodeFx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            processChorusStereoInt24: processChorusStereoInt24,
            processPhaserStereoInt24: processPhaserStereoInt24,
            isConsonantIntervalTenths: isConsonantIntervalTenths,
            buildDelayHarmonicMap: buildDelayHarmonicMap,
            processDelayStereoInt24: processDelayStereoInt24,
            limitMasterBusInt24: limitMasterBusInt24,
            stepHouseholder4InvInto: stepHouseholder4InvInto,
            stepParabolicWeylFwdInto: stepParabolicWeylFwdInto,
            stepParabolicWeylRevInto: stepParabolicWeylRevInto,
            processHouseholderPlateInt24: processHouseholderPlateInt24,
            processRoomStereoInt24: processRoomStereoInt24,
            processStudioConsoleEqAndTapeInt24: processStudioConsoleEqAndTapeInt24,
            processBusCompressorStereoInt24: processBusCompressorStereoInt24,
            applyInsertChainInt24: applyInsertChainInt24,
            createLiveBusState: createLiveBusState,
            stepBusSlabInt24: stepBusSlabInt24,
            getPresetById: getPresetById
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeFx12,
            decode: decodeFxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_fx_rack);
    })();

    return DQF;
  }

  install_music_fx_rack._dqfInstallId = "install_music_fx_rack";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_fx_rack);
  }
  if (root && root.DQF) {
    root.DQF.install_music_fx_rack = install_music_fx_rack;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_fx_rack: install_music_fx_rack };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
