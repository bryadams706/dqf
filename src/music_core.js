/* @dqf-generated-from src/dqf/music_core.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_core.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_core.cart.dqf
 * Bricks (1): dqf.music_core
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_core(DQF) {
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
        id: "dqf.music_core",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        pins: { in: "pitch_ratio_pair", out: "cents_tenths_int" },
        doc: {
          summary: "Shared zero-closure integer DSP tables, 14-step binary-log2 cents, zero-deadband Q18 DC blocker, Rosetta [S17] 239-step Ammann/Weyl stepper, [L10_EXT_QUAD4] 4-beat panner, [L12_EXT_4BAND] saturation router & Universal XX1 heal/probe helpers.",
          in: "[num, den] integer pitch ratio or 24-bit PCM seam buffers",
          out: "Integer tenths-of-a-cent (0..12000) or normalized XX1 / PCM seam receipt",
          rosettaRef: ["KERNEL", "L01", "L02", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S17", "S20"],
          guards: ["Exact 239-step Ammann-Beenker Word_239 ((1,1)^7 == (239, 169): 169 L-hits + 70 S-rests) and Weyl(-1,1) == (985*k + 408) % 2378.", "Zero-deadband stepDcBlockQ18 settles arbitrary constant integer offsets to 0 at #@(0,0) with zero <=255 truncation freeze.", "Zero emojis (CLASS-09) and zero float literals across all shared probe and receipt formatters."]
        },
        datum: function () { return [1, 1]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var weylPort = ports["dqf.prng_weyl"];
          var INT24_MAX = 8388607;
          var HELIX_SIN_QUAD65 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var HELIX_SIN_Q64 = new Int16Array([0]);
          var AMMANN_239 = new Uint8Array([1]);
          var QUAD4_TARGETS = [-1, 0, 1, 0];
          var HEX16_DIGITS = "0123456789ABCDEF";
          function buildHelixSin256(dummy) {
            /* @dqf:L50 [= MESH] */
            var out = new Int16Array(256);
            for (var qi = 0; qi < 256; qi++) {
              var qIdx = (((qi) >>> 0) >>> (6));
              var qRem = (qi & 63);
              var lk = (((qIdx === 1) || (qIdx === 3)) ? (64 - qRem) : qRem);
              var mag = HELIX_SIN_QUAD65[lk];
              out[qi] = ((qIdx >= 2) ? (-mag) : mag);
            }
            return out;
          }
          function buildAmmann239Table(dummy) {
            /* @dqf:L64 [= MESH] */
            var seq = [1];
            for (var iter = 0; iter < 6; iter++) {
              var nxt = [];
              for (var i = 0; i < seq.length; i++) {
                if ((seq[i] === 1)) {
                  nxt.push(1, 0, 1);
                } else {
                  nxt.push(1);
                }
              }
              seq = nxt;
            }
            return Uint8Array.from(seq);
          }
          function sin256Q10(stepIn) {
            /* @dqf:L82 [= MESH] */
            return HELIX_SIN_Q64[(stepIn & 255)];
          }
          function cos256Q10(stepIn) {
            /* @dqf:L88 [= MESH] */
            return HELIX_SIN_Q64[((stepIn + 64) & 255)];
          }
          function sin16384Q10(ph14In) {
            /* @dqf:L94 [= MESH] */
            var p = (ph14In & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256Q10(idx);
            var s1 = sin256Q10(((idx + 1) & 255));
            return cleanZero((s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64))));
          }
          function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In, optClampAbs) {
            /* @dqf:L105 [? DAMPER] */
            var lim = ((optClampAbs > 0) ? cleanZero(Math.trunc(optClampAbs)) : 4096);
            var sig = cleanZero(Math.trunc((sigIn || 0)));
            var fQ10 = clampIntV3((fQ10In || 128), 8, 420);
            var qQ10 = clampIntV3((qQ10In || 340), 220, 900);
            var bp0 = cleanZero(Math.trunc((stObj.bp || 0)));
            var lp0 = cleanZero(Math.trunc((stObj.lp || 0)));
            var hp = ((sig - lp0) - cleanZero(Math.trunc(((qQ10 * bp0)) / 1024)));
            var bp1 = clampIntV3((bp0 + cleanZero(Math.trunc(((fQ10 * hp)) / 1024))), (-lim), lim);
            var lp1 = clampIntV3((lp0 + cleanZero(Math.trunc(((fQ10 * bp1)) / 1024))), (-lim), lim);
            stObj.hp = cleanZero(hp);
            stObj.bp = cleanZero(bp1);
            stObj.lp = cleanZero(lp1);
            return stObj;
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L123 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc((aIn || 0))));
            var b = Math.abs(cleanZero(Math.trunc((bIn || 0))));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.music_core: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return ((a > 0) ? a : 1);
          }
          function foldOctaveRatio(numIn, denIn) {
            /* @dqf:L136 [% LEVER] */
            var n = Math.max(1, Math.abs(cleanZero(Math.trunc((numIn || 1)))));
            var d = Math.max(1, Math.abs(cleanZero(Math.trunc((denIn || 1)))));
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((n < d)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.music_core: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              n = (n * 2);
            }
            var _wbCap_3 = 64, _wbCnt_3 = 0;
            while ((n >= (d * 2))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.music_core: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              d = (d * 2);
            }
            var g = gcdInt(n, d);
            return [truncDivV3(n, g), truncDivV3(d, g)];
          }
          function hzTenthsToTickRatio(freqTenthsIn, sampleRateIn) {
            /* @dqf:L151 [| interface] */
            var sr = ((sampleRateIn === undefined) ? 48000 : sampleRateIn);
            var fT = ((freqTenthsIn === undefined) ? 4400 : freqTenthsIn);
            if (((!isSafeIntV3(fT)) || (!isSafeIntV3(sr)))) {
              throw new RangeError("dqf.music_core.hzTenthsToTickRatio: freqTenths and sampleRate must be exact safe non-(-0) integers (CLASS-39).");
            }
            if (((sr < 8000) || (sr > 192000))) {
              throw new RangeError((("dqf.music_core.hzTenthsToTickRatio: sampleRate=" + sr) + " out of [8000..192000] (CLASS-39)."));
            }
            var nyqGuardTenths = ((sr * 5) - 200);
            if (((fT < 10) || (fT > nyqGuardTenths))) {
              throw new RangeError((((("dqf.music_core.hzTenthsToTickRatio: freqTenths=" + fT) + " out of [10..") + nyqGuardTenths) + "] (CLASS-39)."));
            }
            var den = (sr * 10);
            var g = gcdInt(fT, den);
            return { "frameTag": "ROTOR_RATIO_CMD", "ratioNum": truncDivV3(fT, g), "ratioDen": truncDivV3(den, g) };
          }
          function hzToTickRatio(freqHzIn, sampleRateIn) {
            /* @dqf:L175 [| interface] */
            var sr = ((sampleRateIn === undefined) ? 48000 : sampleRateIn);
            var hz = ((freqHzIn === undefined) ? 440 : freqHzIn);
            if ((!isSafeIntV3(hz))) {
              throw new RangeError("dqf.music_core.hzToTickRatio: freqHz must be an exact safe non-(-0) integer (CLASS-39).");
            }
            return hzTenthsToTickRatio((hz * 10), sr);
          }
          function centsTenthsFromRatio(numIn, denIn) {
            /* @dqf:L186 [% LEVER] */
            var n = Math.max(1, Math.abs(cleanZero(Math.trunc((numIn || 1)))));
            var d = Math.max(1, Math.abs(cleanZero(Math.trunc((denIn || 1)))));
            var octs = 0;
            var _wbCap_4 = 64, _wbCnt_4 = 0;
            while ((n < d)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.music_core: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              n = (n * 2);
              octs -= 1;
            }
            var _wbCap_5 = 64, _wbCnt_5 = 0;
            while ((n >= (d * 2))) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.music_core: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              d = (d * 2);
              octs += 1;
            }
            var x = truncDivV3((n * 65536), d);
            var frac = 0;
            for (var step = 0; step < 14; step++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              frac = (frac * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                frac = (frac | 1);
              }
            }
            var inOct = cleanZero(Math.trunc((((frac * 12000) + 8192)) / 16384));
            return cleanZero(((octs * 12000) + inOct));
          }
          function circCentsDist(cA, cB) {
            /* @dqf:L214 [= MESH] */
            var mA = cleanZero((((cleanZero(Math.trunc((cA || 0)))) % 12000) + 12000) % 12000);
            var mB = cleanZero((((cleanZero(Math.trunc((cB || 0)))) % 12000) + 12000) % 12000);
            var diff = Math.abs((mA - mB));
            return ((diff > 6000) ? (12000 - diff) : diff);
          }
          function hasHarshSemitoneRub(cA, cB) {
            /* @dqf:L223 [= MESH] */
            var d = circCentsDist(cA, cB);
            return ((d >= 160) && (d <= 1380));
          }
          function stepDcBlockQ18(sigIn, accQ18In) {
            /* @dqf:L230 [? DAMPER] */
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
          function stepEnvQ20(env20In, tauSamplesIn) {
            /* @dqf:L245 [? DAMPER] */
            var e = Math.max(0, cleanZero(Math.trunc((env20In || 0))));
            if ((e === 0)) {
              return 0;
            }
            var tau = Math.max(1, cleanZero(Math.trunc((tauSamplesIn || 1024))));
            var d = Math.max(1, truncDivV3(e, tau));
            return ((e > d) ? cleanZero((e - d)) : 0);
          }
          function stepBridgeFir3SymQ10(rMinus1, r0, rPlus1, beta10In) {
            /* @dqf:L257 [? DAMPER] */
            var b = clampIntV3(beta10In, 0, 384);
            var cW = (1024 - (b * 2));
            return cleanZero(cleanZero(Math.trunc((((b * (cleanZero(Math.trunc((rMinus1 || 0))) + cleanZero(Math.trunc((rPlus1 || 0))))) + (cW * cleanZero(Math.trunc((r0 || 0)))))) / 1024)));
          }
          function thiranCoeffQ10(deltaQ10In) {
            /* @dqf:L265 [= MESH] */
            var d = clampIntV3(deltaQ10In, 128, 1920);
            return cleanZero(truncDivV3(((1024 - d) * 1024), (1024 + d)));
          }
          function stepThiranAllpassQ10(brIn, prevBrIn, prevApIn, thCoeff10In) {
            /* @dqf:L272 [= MESH] */
            var br = cleanZero(Math.trunc((brIn || 0)));
            var pBr = cleanZero(Math.trunc((prevBrIn || 0)));
            var pAp = cleanZero(Math.trunc((prevApIn || 0)));
            var th = cleanZero(Math.trunc((thCoeff10In || 0)));
            return cleanZero((pBr + cleanZero(Math.trunc(((th * (br - pAp))) / 1024))));
          }
          function rosenbergGlottalQ10(phase256In, openQuotient256In) {
            /* @dqf:L282 [= MESH] */
            var p = (phase256In & 255);
            var oq = clampIntV3(((openQuotient256In === undefined) ? 154 : openQuotient256In), 64, 224);
            var rq = Math.max(16, Math.min((255 - oq), cleanZero(Math.trunc((oq) / 3))));
            if ((p < oq)) {
              var u10 = truncDivV3((p * 1024), oq);
              var u2 = cleanZero(Math.trunc(((u10 * u10)) / 1024));
              var u3 = cleanZero(Math.trunc(((u2 * u10)) / 1024));
              return clampIntV3(((3 * u2) - (2 * u3)), (-1024), 1024);
            }
            if ((p < (oq + rq))) {
              var r10 = truncDivV3(((p - oq) * 1024), rq);
              var rem = (1024 - r10);
              return cleanZero((-cleanZero(Math.trunc(((rem * rem)) / 1024))));
            }
            return 0;
          }
          function buildRosenbergTable256(openQuotient256In) {
            /* @dqf:L302 [= MESH] */
            var raw = new Int32Array(256);
            var out = new Int32Array(256);
            var sum = 0;
            for (var i = 0; i < 256; i++) {
              var v = rosenbergGlottalQ10(i, openQuotient256In);
              raw[i] = v;
              sum += v;
            }
            var mean = cleanZero(Math.trunc((sum) / 256));
            var sum2 = 0;
            for (var k = 0; k < 256; k++) {
              out[k] = clampIntV3((raw[k] - mean), (-1024), 1024);
              sum2 += out[k];
            }
            var mean2 = cleanZero(Math.trunc((sum2) / 256));
            if ((mean2 !== 0)) {
              for (var j = 0; j < 256; j++) {
                out[j] = clampIntV3((out[j] - mean2), (-1024), 1024);
              }
            }
            return out;
          }
          function stepWeyl2378(stepK) {
            /* @dqf:L328 [+ TORQUE] */
            var k = Math.max(0, cleanZero(Math.trunc((stepK || 0))));
            return cleanZero((((985 * (k % 2378)) + 408) % 2378));
          }
          function stepWeyl2378Rev(stepKNext) {
            /* @dqf:L335 [+ TORQUE] */
            var kn = cleanZero((((cleanZero(Math.trunc((stepKNext || 0)))) % 2378) + 2378) % 2378);
            return cleanZero((((985 * kn) + 2) % 2378));
          }
          function stepWeyl239(stepK) {
            /* @dqf:L342 [= MESH] */
            return cleanZero(cleanZero(Math.trunc(((stepWeyl2378(stepK) * 239)) / 2378)));
          }
          function quad4PanFromPhase(phraseIdxIn, barLoadBpsIn) {
            /* @dqf:L348 [= MESH] */
            var load = cleanZero(Math.trunc(((barLoadBpsIn === undefined) ? 2600 : barLoadBpsIn)));
            if ((load >= 4142)) {
              return 0;
            }
            var p = ((cleanZero(Math.trunc((phraseIdxIn || 0)))) & 3);
            return QUAD4_TARGETS[p];
          }
          function evalL12PreloadBand(loadBpsIn) {
            /* @dqf:L359 [= MESH] */
            var bps = Math.max(0, cleanZero(Math.trunc((loadBpsIn || 0))));
            if ((bps < 2426)) {
              return 0;
            }
            if ((bps < 3431)) {
              return 1;
            }
            if ((bps < 4142)) {
              return 2;
            }
            return 3;
          }
          function crc16CcittXor(word16In, xorMask16In) {
            /* @dqf:L375 [= MESH] */
            var w = (word16In & 65535);
            var crc = 65535;
            var bytes = [((((w) >>> 0) >>> (8)) & 255), (w & 255)];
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
            return ((crc ^ (xorMask16In & 65535)) & 65535);
          }
          function byteToHex2(v) {
            /* @dqf:L394 [= MESH] */
            var b = (v & 255);
            return (HEX16_DIGITS.charAt((((b) >>> 0) >>> (4))) + HEX16_DIGITS.charAt((b & 15)));
          }
          function packXx1Hex(prefix3, word16In, xorMask16In) {
            /* @dqf:L401 [= MESH] */
            var w = (word16In & 65535);
            var tag = crc16CcittXor(w, xorMask16In);
            return ((((String((prefix3 || "XX1")).toUpperCase() + byteToHex2(((((w) >>> 0) >>> (8)) & 255))) + byteToHex2((w & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function normalizeHealReceipt(rawReceipt, fallbackCode, decodeFn, packFn) {
            /* @dqf:L413 [| interface] */
            var r = (rawReceipt || Object.create(null));
            var isOk = ((r.ok !== undefined) ? Boolean(r.ok) : ((r.valid !== undefined) ? Boolean(r.valid) : ((typeof (r.code)) === "number")));
            var code = (((typeof (r.code)) === "number") ? cleanZero(Math.trunc(r.code)) : cleanZero(Math.trunc((fallbackCode || 0))));
            var hb = (((typeof (r.healedBit)) === "number") ? cleanZero(Math.trunc(r.healedBit)) : (((typeof (r.flippedBit)) === "number") ? cleanZero(Math.trunc(r.flippedBit)) : (-1)));
            var specObj = ((r.spec || r.decoded) || ((isOk && ((typeof (decodeFn)) === "function")) ? decodeFn(code) : { "code": code }));
            if (((specObj && ((typeof (specObj)) === "object")) && (specObj.code === undefined))) {
              specObj.code = code;
            }
            var hexStr = ((((typeof (r.hex)) === "string") && (r.hex.length >= 11)) ? r.hex : (((typeof (packFn)) === "function") ? packFn(code) : ""));
            return { "ok": isOk, "valid": (isOk ? 1 : 0), "healed": Boolean((isOk && (r.healed || (hb >= 0)))), "healedBit": (isOk ? hb : (-1)), "flippedBit": (isOk ? hb : (-1)), "code": code, "spec": specObj, "decoded": specObj, "hex": hexStr };
          }
          function probePcmSeamInt24(pcmL, pcmR, optStageId) {
            /* @dqf:L442 [| interface] */
            var stageId = String((optStageId || "pcm_stage"));
            if (((((!pcmL) || (!pcmR)) || (pcmL.length === 0)) || (pcmL.length !== pcmR.length))) {
              return { "stageId": stageId, "ok": false, "frames": 0, "peak": 0, "zeroStartOk": false, "safeIntOk": false, "clippedSamples": 0, "dcMeanAbs": 0, "status": "FAULT: EMPTY_OR_MISMATCHED_BUFFER" };
            }
            var n = pcmL.length;
            var peak = 0;
            var safeIntOk = true;
            var clipped = 0;
            var sumL = 0;
            var sumR = 0;
            var tailStart = ((n >= 1024) ? cleanZero(Math.trunc((n) / 2)) : 0);
            var tailLen = Math.max(1, (n - tailStart));
            for (var i = 0; i < n; i++) {
              var vL = pcmL[i];
              var vR = pcmR[i];
              if (((!isSafeIntV3(vL)) || (!isSafeIntV3(vR)))) {
                safeIntOk = false;
                break;
              }
              var aL = Math.abs(vL);
              var aR = Math.abs(vR);
              if ((aL > peak)) {
                peak = aL;
              }
              if ((aR > peak)) {
                peak = aR;
              }
              if (((aL > INT24_MAX) || (aR > INT24_MAX))) {
                clipped += 1;
              }
              if ((i >= tailStart)) {
                sumL += vL;
                sumR += vR;
              }
            }
            var zeroStartOk = ((pcmL[0] === 0) && (pcmR[0] === 0));
            var dcMeanAbs = Math.max(Math.abs(truncDivV3(sumL, tailLen)), Math.abs(truncDivV3(sumR, tailLen)));
            var dcMax = 420000;
            var ok = Boolean(((((safeIntOk && (clipped === 0)) && (peak > 0)) && (peak <= INT24_MAX)) && (dcMeanAbs < dcMax)));
            var status = ((!safeIntOk) ? "FAULT: NON_INTEGER_SAMPLE" : ((clipped > 0) ? (("FAULT: INT24_OVERFLOW (" + clipped) + ")") : ((peak === 0) ? "WARN: SILENT_ZERO_DROP" : ((dcMeanAbs >= dcMax) ? (("FAULT: EXCESS_DC_OFFSET (" + dcMeanAbs) + ")") : ((("PASS: peak=" + peak) + " dc=") + dcMeanAbs)))));
            return { "stageId": stageId, "ok": ok, "frames": n, "peak": cleanZero(peak), "zeroStartOk": zeroStartOk, "safeIntOk": safeIntOk, "clippedSamples": clipped, "dcMeanAbs": cleanZero(dcMeanAbs), "status": status };
          }
          function encodeRatioPair(ratioPair) {
            /* @dqf:L516 [= MESH] */
            var r = (Array.isArray(ratioPair) ? ratioPair : [1, 1]);
            return centsTenthsFromRatio(r[0], r[1]);
          }
          function decodeCentsTenths(centsIn) {
            /* @dqf:L523 [= MESH] */
            var c = clampIntV3(centsIn, 0, 12000);
            return { "code": c, "centsTenths": c };
          }
          HELIX_SIN_Q64 = buildHelixSin256(0);
          AMMANN_239 = buildAmmann239Table(0);
          function verifyCompiledBrick() {
            if (!((((((HELIX_SIN_Q64[0] === 0) && (HELIX_SIN_Q64[15] === 369)) && (HELIX_SIN_Q64[56] === 1004)) && (HELIX_SIN_Q64[64] === 1024)) && (HELIX_SIN_Q64[192] === (-1024))))) return false;
            var hiDc = stepDcBlockQ18(12000000, (-700000000));
            if (!((hiDc[1] > (-700000000)))) return false;
            if (!(((centsTenthsFromRatio(3, 2) === 7020) && (centsTenthsFromRatio(2, 1) === 12000)))) return false;
            var r440 = hzTenthsToTickRatio(4400, 48000);
            if (!((((r440.frameTag === "ROTOR_RATIO_CMD") && (r440.ratioNum === 11)) && (r440.ratioDen === 1200)))) return false;
            var r1000 = hzToTickRatio(1000, 48000);
            if (!(((r1000.ratioNum === 1) && (r1000.ratioDen === 48)))) return false;
            if (!((AMMANN_239.length === 239))) return false;
            for (var wk = 0; wk < 2378; wk += 37) {
              if (!((stepWeyl2378Rev(stepWeyl2378(wk)) === wk))) return false;
            }
            var ones = 0;
            for (var i = 0; i < 239; i++) {
              ones += AMMANN_239[i];
            }
            if (!((ones === 169))) return false;
            if (!(((stepWeyl2378(0) === 408) && (stepWeyl2378(1) === 1393)))) return false;
            var acc = 0;
            var out = 120;
            for (var n = 0; n < 16384; n++) {
              var st = stepDcBlockQ18(120, acc);
              out = st[0];
              acc = st[1];
            }
            if (!((out === 0))) return false;
            if (!(((((quad4PanFromPhase(0, 2400) === (-1)) && (quad4PanFromPhase(1, 2400) === 0)) && (quad4PanFromPhase(2, 2400) === 1)) && (quad4PanFromPhase(2, 4142) === 0)))) return false;
            if (!(((((evalL12PreloadBand(0) === 0) && (evalL12PreloadBand(2600) === 1)) && (evalL12PreloadBand(3500) === 2)) && (evalL12PreloadBand(4142) === 3)))) return false;
            var pL = Int32Array.from([0, 12000, (-12000), 4000]);
            var pR = Int32Array.from([0, (-11000), 11000, (-3500)]);
            var pr = probePcmSeamInt24(pL, pR, "self_test");
            if (!(((stepEnvQ20(1048576, 48000) === 1048555) && (stepEnvQ20(1, 48000) === 0)))) return false;
            if (!((stepBridgeFir3SymQ10(1000, 1000, 1000, 82) === 1000))) return false;
            if (!(((thiranCoeffQ10(1024) === 0) && (stepThiranAllpassQ10(500, 420, 420, 0) === 420)))) return false;
            var rosTbl = buildRosenbergTable256(154);
            var rosSum = 0;
            var rosPeak = 0;
            for (var ri = 0; ri < 256; ri++) {
              rosSum += rosTbl[ri];
              if ((Math.abs(rosTbl[ri]) > rosPeak)) {
                rosPeak = Math.abs(rosTbl[ri]);
              }
            }
            if (!(((Math.abs(rosSum) <= 256) && (rosPeak >= 400)))) return false;
            if (!(((pr.ok && pr.zeroStartOk) && (pr.peak === 12000)))) return false;
            return true;
          }
          var _opsObj = {
            INT24_MAX: INT24_MAX,
            HELIX_SIN_QUAD65: HELIX_SIN_QUAD65,
            HELIX_SIN_Q64: HELIX_SIN_Q64,
            AMMANN_239: AMMANN_239,
            sin256Q10: sin256Q10,
            cos256Q10: cos256Q10,
            sin16384Q10: sin16384Q10,
            stepSvfQ10: stepSvfQ10,
            foldOctaveRatio: foldOctaveRatio,
            hzTenthsToTickRatio: hzTenthsToTickRatio,
            hzToTickRatio: hzToTickRatio,
            centsTenthsFromRatio: centsTenthsFromRatio,
            circCentsDist: circCentsDist,
            hasHarshSemitoneRub: hasHarshSemitoneRub,
            stepDcBlockQ18: stepDcBlockQ18,
            stepEnvQ20: stepEnvQ20,
            stepBridgeFir3SymQ10: stepBridgeFir3SymQ10,
            thiranCoeffQ10: thiranCoeffQ10,
            stepThiranAllpassQ10: stepThiranAllpassQ10,
            rosenbergGlottalQ10: rosenbergGlottalQ10,
            buildRosenbergTable256: buildRosenbergTable256,
            stepWeyl2378: stepWeyl2378,
            stepWeyl2378Rev: stepWeyl2378Rev,
            stepWeyl239: stepWeyl239,
            quad4PanFromPhase: quad4PanFromPhase,
            evalL12PreloadBand: evalL12PreloadBand,
            crc16CcittXor: crc16CcittXor,
            packXx1Hex: packXx1Hex,
            normalizeHealReceipt: normalizeHealReceipt,
            probePcmSeamInt24: probePcmSeamInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeRatioPair,
            decode: decodeCentsTenths,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_core);
    })();

    return DQF;
  }

  install_music_core._dqfInstallId = "install_music_core";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_core);
  }
  if (root && root.DQF) {
    root.DQF.install_music_core = install_music_core;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_core: install_music_core };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
