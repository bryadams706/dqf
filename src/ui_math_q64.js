/* @dqf-generated-from src/dqf/ui_math_q64.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/ui_math_q64.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/ui_math_q64.cart.dqf
 * Bricks (1): dqf.ui_math_q64
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_ui_math_q64(DQF) {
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
        id: "dqf.ui_math_q64",
        kind: "stepper",
        requires: [],
        optional: ["dqf.fourier_synth"],
        pins: { in: "angle_u8", out: "angle_u8" },
        doc: {
          summary: "Pure 0-deg 256-step quarter-wave integer sine/cosine rotor (HELIX_SIN_Q64), 3D orbit projector, discrete spring stepper, integer fuzzy scorer, 32-harmonic wave analyzer, and RFC-4180 CSV/TSV formatter.",
          in: "0..255 discrete angle tick",
          out: "90 deg stepped discrete angle ((ang +/- 64) & 255) & scale-1024 integer projection",
          rosettaRef: ["KERNEL", "L01", "S25", "S27", "S36", "S38"],
          guards: ["Keep 100% free of DOM, Canvas, window, and EXTERN_HOST syscalls so Web Workers, Node, and AN-01..03 load pure Q64 geometry with zero browser globals.", "Keep HELIX_SIN_Q64 65-entry quarter-wave table 0-LSB identical to [S25]/[S36] Q1024 cardinal anchors.", "Enforce strict RangeError port gates on stepFwd/stepRev outside [0..255] (CLASS-39)."]
        },
        datum: function () { return 0; },
        create: function (ports) {
          var _optRef_fsOpt = null;
          function _getOpt_fsOpt() {
            if (_optRef_fsOpt !== null) return _optRef_fsOpt;
            _optRef_fsOpt = ports.optional("dqf.fourier_synth");
            return _optRef_fsOpt;
          }
          var fsOpt = {
            get: _getOpt_fsOpt,
            get ops() { var p = _getOpt_fsOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fsOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fsOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fsOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fsOpt(); return p ? p.stepRev : null; }
          };
          var HELIX_SIN_Q64 = new Int32Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          function stepAngleFwd(ang) {
            /* @dqf:L43 [+ TORQUE] */
            var a = assertSafeNonNegZeroInt(ang, "dqf.ui_math_q64.stepFwd");
            if (((a < 0) || (a > 255))) {
              throw new RangeError((("dqf.ui_math_q64.stepFwd: angle " + String(a)) + " outside [0..255] (CLASS-39)."));
            }
            return ((a + 64) & 255);
          }
          function stepAngleRev(ang) {
            /* @dqf:L53 [+ TORQUE] */
            var a = assertSafeNonNegZeroInt(ang, "dqf.ui_math_q64.stepRev");
            if (((a < 0) || (a > 255))) {
              throw new RangeError((("dqf.ui_math_q64.stepRev: angle " + String(a)) + " outside [0..255] (CLASS-39)."));
            }
            return ((a - 64) & 255);
          }
          function sin256(step) {
            /* @dqf:L63 [= MESH] */
            var idx = ((cleanZero(Math.trunc(step))) & 255);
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
          function cos256(step) {
            /* @dqf:L75 [= MESH] */
            return sin256((cleanZero(Math.trunc(step)) + 64));
          }
          function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
            /* @dqf:L81 [= MESH] */
            var cyaw = cos256(yaw256);
            var syaw = sin256(yaw256);
            var cp = cos256(pitch256);
            var sp = sin256(pitch256);
            var rx = cleanZero(Math.trunc((((xQ * cyaw) - (yQ * syaw))) / 1024));
            var ry = cleanZero(Math.trunc((((xQ * syaw) + (yQ * cyaw))) / 1024));
            var rz = cleanZero(Math.trunc((((ry * sp) + (zQ * cp))) / 1024));
            var depth = cleanZero(Math.trunc((((ry * cp) - (zQ * sp))) / 1024));
            return [cleanZero((cx + rx)), cleanZero((cy - rz)), depth];
          }
          function stepSpringRecoil(posPx, velPx) {
            /* @dqf:L95 [? DAMPER] */
            if ((posPx <= 0)) {
              return [0, 0];
            }
            var accel = (-Math.max(2, cleanZero(Math.trunc(((posPx * 22)) / 100))));
            var nextVel = cleanZero(Math.trunc((((velPx + accel) * 72)) / 100));
            var nextPos = (posPx + nextVel);
            if ((nextPos <= 1)) {
              return [0, 0];
            }
            return [cleanZero(nextPos), cleanZero(nextVel)];
          }
          function fmtPctFromBps(bps) {
            /* @dqf:L106 [- DIVERGE] */
            var b = cleanZero(Math.trunc(bps));
            var whole = cleanZero(Math.trunc((b) / 100));
            var frac = Math.abs((b % 100));
            return (((String(whole) + ".") + String(frac).padStart(2, "0")) + "%");
          }
          function escapeCsvCell(val) {
            /* @dqf:L115 [= MESH] */
            var s = (((val === undefined) || (val === null)) ? "" : String(val));
            if (((((s.indexOf(",") !== (-1)) || (s.indexOf("\"") !== (-1))) || (s.indexOf("\n") !== (-1))) || (s.indexOf("\r") !== (-1)))) {
              return (("\"" + s.split("\"").join("\"\"")) + "\"");
            }
            return s;
          }
          function escapeTsvCell(val) {
            /* @dqf:L125 [= MESH] */
            var s = (((val === undefined) || (val === null)) ? "" : String(val));
            return s.replace(new RegExp("[\\t\\r\\n]+", "g"), " ").trim();
          }
          function formatDelimitedTable(headers, rows, sep) {
            /* @dqf:L132 [= MESH] */
            var isTsv = (sep === "\t");
            var delim = (isTsv ? "\t" : ",");
            var eol = (isTsv ? "\n" : "\r\n");
            var lines = [];
            if ((Array.isArray(headers) && (headers.length > 0))) {
              var hCells = [];
              for (var h = 0; h < headers.length; h++) {
                hCells.push((isTsv ? escapeTsvCell(headers[h]) : escapeCsvCell(headers[h])));
              }
              lines.push(hCells.join(delim));
            }
            var list = (Array.isArray(rows) ? rows : []);
            for (var r = 0; r < list.length; r++) {
              var row = (list[r] || []);
              var rCells = [];
              for (var c = 0; c < row.length; c++) {
                rCells.push((isTsv ? escapeTsvCell(row[c]) : escapeCsvCell(row[c])));
              }
              lines.push(rCells.join(delim));
            }
            return lines.join(eol);
          }
          function scoreFuzzyInt(queryRaw, targetRaw) {
            /* @dqf:L158 [= MESH] */
            var q = String((queryRaw || "")).trim().toLowerCase();
            var t = String((targetRaw || "")).trim().toLowerCase();
            if ((!q)) {
              return 1;
            }
            if ((!t)) {
              return 0;
            }
            if ((t === q)) {
              return 1000;
            }
            if ((t.indexOf(q) === 0)) {
              return (700 - Math.min(120, (t.length - q.length)));
            }
            var subIdx = t.indexOf(q);
            if ((subIdx > 0)) {
              var prevCh = t.charAt((subIdx - 1));
              var boundary = (((((((prevCh === " ") || (prevCh === "#")) || (prevCh === ":")) || (prevCh === "/")) || (prevCh === "-")) || (prevCh === "_")) ? 90 : 0);
              return ((420 + boundary) - Math.min(120, (subIdx * 3)));
            }
            var qi = 0;
            var score = 80;
            var streak = 0;
            var firstHit = (-1);
            var lastHit = (-1);
            for (var ti = 0; ti < t.length; ti++) {
              if ((qi >= q.length)) {
                break;
              }
              if ((t.charAt(ti) === q.charAt(qi))) {
                if ((firstHit < 0)) {
                  firstHit = ti;
                }
                if ((lastHit === (ti - 1))) {
                  streak += 1;
                  score += (18 * Math.min(4, streak));
                } else {
                  streak = 0;
                }
                if ((ti === 0)) {
                  score += 24;
                } else {
                  var pv = t.charAt((ti - 1));
                  if ((((((pv === " ") || (pv === "#")) || (pv === ":")) || (pv === "-")) || (pv === "_"))) {
                    score += 20;
                  }
                }
                lastHit = ti;
                qi += 1;
              }
            }
            if ((qi < q.length)) {
              return 0;
            }
            var span = ((lastHit - firstHit) + 1);
            return Math.max(10, (score - (Math.max(0, (span - q.length)) * 2)));
          }
          function padPin2(rawPin) {
            /* @dqf:L207 [= MESH] */
            var clean = String((rawPin || "")).trim();
            if ((clean.indexOf("#") === 0)) {
              clean = clean.slice(1).trim();
            }
            var num = parseInt(clean, 10);
            if ((Number.isNaN(num) || (num < 0))) {
              return "";
            }
            return ((num < 10) ? ("0" + String(num)) : String(num));
          }
          function pinZoneFromNum(num) {
            /* @dqf:L219 [= MESH] */
            if ((num < 20)) {
              return 0;
            }
            if ((num < 40)) {
              return 1;
            }
            if ((num < 60)) {
              return 2;
            }
            return 3;
          }
          function sin16384UiQ10(ph14In) {
            /* @dqf:L228 [= MESH] */
            var p = (ph14In & 16383);
            var quad = (((p) >>> 0) >>> (12));
            var rem = (p & 4095);
            var idx = (((quad === 1) || (quad === 3)) ? (4096 - rem) : rem);
            var i0 = (((idx) >>> 0) >>> (6));
            var frac = (idx & 63);
            var v0 = HELIX_SIN_Q64[i0];
            var v1 = HELIX_SIN_Q64[((i0 < 64) ? (i0 + 1) : 64)];
            var mag = (v0 + cleanZero(Math.trunc((((v1 - v0) * frac)) / 64)));
            return ((mag === 0) ? 0 : ((quad >= 2) ? cleanZero((-mag)) : cleanZero(mag)));
          }
          function isqrt53Ui(nIn) {
            /* @dqf:L243 [= MESH] */
            var n = cleanZero(Math.trunc((Number(nIn) || 0)));
            if ((n <= 0)) {
              return 0;
            }
            if ((n < 4)) {
              return 1;
            }
            var x = 1;
            var tmp = n;
            var _wbCap_1 = 32, _wbCnt_1 = 0;
            while ((tmp >= 4)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.ui_math_q64: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              tmp = cleanZero(Math.trunc((tmp) / 4));
              x = (x * 2);
            }
            for (var iter = 0; iter < 12; iter++) {
              var nx = cleanZero(Math.trunc(((x + truncDivV3(n, x))) / 2));
              if ((nx >= x)) {
                if (((x * x) > n)) {
                  x -= 1;
                } else if ((((x + 1) * (x + 1)) <= n)) {
                  x += 1;
                }
                return cleanZero(x);
              }
              x = nx;
            }
            return cleanZero(x);
          }
          function analyzeWaveHarmonics32(pcm, optHintFreqTenths, optSampleRate) {
            /* @dqf:L270 [= MESH] */
            var sr = Math.max(8000, cleanZero(Math.trunc((optSampleRate || 48000))));
            if ((((sr === 48000) && fsOpt.ops) && ((typeof (fsOpt.ops.analyzeSingleCycleAndHarmonics32)) === "function"))) {
              return fsOpt.ops.analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths);
            }
            var n = (pcm ? pcm.length : 0);
            var emptyHarm = new Int32Array(32);
            if ((n < 256)) {
              return { "periodSamples": 256, "estFreqHzTenths": cleanZero(Math.trunc(((sr * 10)) / 256)), "zeroCrossIdx": 0, "twoCycleWave": new Int32Array(512), "harm32Permil": emptyHarm, "h2ToH1Permil": 0, "evenBps": 5000, "oddBps": 5000 };
            }
            var winStart = Math.min(cleanZero(Math.trunc((n) / 4)), 4800);
            var winEnd = Math.min((n - 512), (winStart + 28000));
            if ((winEnd <= (winStart + 256))) {
              winStart = cleanZero(Math.trunc((n) / 8));
              winEnd = Math.max((winStart + 128), (n - 64));
            }
            var hintT = ((optHintFreqTenths > 0) ? Math.max(320, Math.min(12000, cleanZero(Math.trunc(optHintFreqTenths)))) : 0);
            var minLag = ((hintT > 0) ? Math.max(24, Math.min(1500, truncDivV3(((sr * 10) * 82), (hintT * 100)))) : 64);
            var maxLag = ((hintT > 0) ? Math.max((minLag + 8), Math.min(1600, truncDivV3(((sr * 10) * 122), (hintT * 100)))) : 920);
            maxLag = Math.min(maxLag, Math.max((minLag + 4), cleanZero(Math.trunc(((n - winStart)) / 3))));
            var bestLag = ((hintT > 0) ? Math.max(32, Math.min(1400, truncDivV3(((sr * 10) + cleanZero(Math.trunc((hintT) / 2))), hintT))) : 256);
            var bestDiff = 9007199254740991;
            var probeCount = 80;
            var probeSpan = Math.max(128, Math.min(4096, ((winEnd - winStart) - maxLag)));
            var probeStep = Math.max(1, truncDivV3(probeSpan, probeCount));
            for (var lag = minLag; lag <= maxLag; lag++) {
              var diffAcc = 0;
              for (var p = 0; p < probeCount; p++) {
                var sIdx = (winStart + (p * probeStep));
                if (((sIdx + lag) >= n)) {
                  break;
                }
                var dv = (pcm[sIdx] - pcm[(sIdx + lag)]);
                diffAcc += ((dv < 0) ? (-dv) : dv);
              }
              var weighted = (diffAcc + cleanZero(Math.trunc(((diffAcc * lag)) / 8192)));
              if ((weighted < bestDiff)) {
                bestDiff = weighted;
                bestLag = lag;
              }
            }
            var zcIdx = winStart;
            var bestSlope = (-1);
            var searchLim = Math.min(((n - (bestLag * 2)) - 4), (winStart + (bestLag * 4)));
            for (var i = Math.max(1, winStart); i < searchLim; i++) {
              if (((pcm[(i - 1)] <= 0) && (pcm[i] > 0))) {
                var slope = (pcm[i] - pcm[(i - 1)]);
                if ((slope > bestSlope)) {
                  bestSlope = slope;
                  zcIdx = i;
                }
              }
            }
            var twoLen = Math.min((n - zcIdx), (bestLag * 2));
            var twoCycle = new Int32Array(Math.max(16, twoLen));
            for (var c = 0; c < twoLen; c++) {
              twoCycle[c] = pcm[(zcIdx + c)];
            }
            var dftLen = Math.max(16, twoLen);
            var mags = new Int32Array(32);
            var h1Mag = 1;
            var evenEnergy = 0;
            var oddEnergy = 0;
            for (var h = 1; h <= 32; h++) {
              var kBin = (h * 2);
              var re = 0;
              var im = 0;
              for (var s = 0; s < dftLen; s++) {
                var ang14 = (truncDivV3(((s * kBin) * 16384), dftLen) & 16383);
                var sv = cleanZero(Math.trunc((twoCycle[s]) / 256));
                re += (sv * sin16384UiQ10(((ang14 + 4096) & 16383)));
                im += (sv * sin16384UiQ10(ang14));
              }
              var reS = truncDivV3(re, dftLen);
              var imS = truncDivV3(im, dftLen);
              var magSq = ((reS * reS) + (imS * imS));
              var mag = isqrt53Ui(magSq);
              mags[(h - 1)] = mag;
              if ((h === 1)) {
                h1Mag = Math.max(1, mag);
              }
              var eTerm = cleanZero(Math.trunc((magSq) / 64));
              if (((h & 1) === 0)) {
                evenEnergy += eTerm;
              } else {
                oddEnergy += eTerm;
              }
            }
            var harmPermil = new Int32Array(32);
            var maxMag = 1;
            for (var m = 0; m < 32; m++) {
              if ((mags[m] > maxMag)) {
                maxMag = mags[m];
              }
            }
            for (var q = 0; q < 32; q++) {
              harmPermil[q] = Math.min(1000, truncDivV3(((mags[q] * 1000) + cleanZero(Math.trunc((maxMag) / 2))), maxMag));
            }
            var totEO = Math.max(1, (evenEnergy + oddEnergy));
            var evenBps = Math.min(10000, truncDivV3(((evenEnergy * 10000) + cleanZero(Math.trunc((totEO) / 2))), totEO));
            return { "periodSamples": bestLag, "estFreqHzTenths": truncDivV3(((sr * 10) + cleanZero(Math.trunc((bestLag) / 2))), bestLag), "zeroCrossIdx": zcIdx, "twoCycleWave": twoCycle, "harm32Permil": harmPermil, "h2ToH1Permil": truncDivV3(((mags[1] * 1000) + cleanZero(Math.trunc((h1Mag) / 2))), h1Mag), "evenBps": evenBps, "oddBps": cleanZero((10000 - evenBps)) };
          }
          function verifyCompiledBrick() {
            for (var ang = 0; ang < 256; ang++) {
              if (!((stepAngleRev(stepAngleFwd(ang)) === ang))) return false;
            }
            var bad = 0;
            try {
              stepAngleFwd((-1));
            } catch (e1) {
              if ((e1 instanceof RangeError)) {
                bad += 1;
              }
            }
            try {
              stepAngleRev(256);
            } catch (e2) {
              if ((e2 instanceof RangeError)) {
                bad += 1;
              }
            }
            try {
              stepAngleFwd((-1 * 0));
            } catch (e3) {
              if ((e3 instanceof RangeError)) {
                bad += 1;
              }
            }
            try {
              stepAngleRev(NaN);
            } catch (e4) {
              if ((e4 instanceof RangeError)) {
                bad += 1;
              }
            }
            if (!((bad === 4))) return false;
            if (!(((((sin256(0) === 0) && (sin256(64) === 1024)) && (sin256(128) === 0)) && (sin256(192) === (-1024))))) return false;
            if (!((((cos256(0) === 1024) && (cos256(64) === 0)) && (cos256(128) === (-1024))))) return false;
            if (!(((((sin16384UiQ10(0) === 0) && (sin16384UiQ10(4096) === 1024)) && (sin16384UiQ10(8192) === 0)) && (sin16384UiQ10(12288) === (-1024))))) return false;
            var p3 = project3D(1024, 0, 0, 0, 0, 100, 50);
            if (!((((p3[0] === 1124) && (p3[1] === 50)) && (p3[2] === 0)))) return false;
            var pos = 180;
            var vel = 0;
            var guard = 0;
            var _wbCap_2 = 48, _wbCnt_2 = 0;
            while (((pos > 0) && (guard < 40))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.ui_math_q64: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var sp = stepSpringRecoil(pos, vel);
              pos = sp[0];
              vel = sp[1];
              guard += 1;
            }
            if (!(((pos === 0) && (vel === 0)))) return false;
            if (!((fmtPctFromBps(4142) === "41.42%"))) return false;
            var csv = formatDelimitedTable(["Id", "Expr"], [["R_A", "a, \"b\""]], ",");
            if (!((csv === "Id,Expr\r\nR_A,\"a, \"\"b\"\"\""))) return false;
            var tsv = formatDelimitedTable(["Id", "Note"], [["R_A", "line1\tline2\nline3"]], "\t");
            if (!((tsv === "Id\tNote\nR_A\tline1 line2 line3"))) return false;
            if (!((scoreFuzzyInt("elec", "Skin: Electrical") > scoreFuzzyInt("elec", "Verify All Bricks")))) return false;
            if (!(((scoreFuzzyInt("#21", "#21 Source Text") >= 500) && (scoreFuzzyInt("zzz", "Source Text") === 0)))) return false;
            if (!((((((padPin2("#7") === "07") && (pinZoneFromNum(7) === 0)) && (pinZoneFromNum(22) === 1)) && (pinZoneFromNum(44) === 2)) && (pinZoneFromNum(64) === 3)))) return false;
            if (!(((isqrt53Ui(1048576) === 1024) && (isqrt53Ui(81) === 9)))) return false;
            var wave = new Int32Array(4096);
            for (var wi = 0; wi < 4096; wi++) {
              var ph1 = (((wi * 4)) & 255);
              var ph2 = (((wi * 8)) & 255);
              wave[wi] = ((sin256(ph1) * 1000) + (sin256(ph2) * 500));
            }
            var ana = analyzeWaveHarmonics32(wave, 7500, 16000);
            if (!((((ana.periodSamples > 0) && (ana.harm32Permil.length === 32)) && ((ana.evenBps + ana.oddBps) === 10000)))) return false;
            return true;
          }
          var _opsObj = {
            HELIX_SIN_Q64: HELIX_SIN_Q64,
            stepAngleFwd: stepAngleFwd,
            stepAngleRev: stepAngleRev,
            sin256: sin256,
            cos256: cos256,
            project3D: project3D,
            stepSpringRecoil: stepSpringRecoil,
            fmtPctFromBps: fmtPctFromBps,
            escapeCsvCell: escapeCsvCell,
            escapeTsvCell: escapeTsvCell,
            formatDelimitedTable: formatDelimitedTable,
            scoreFuzzyInt: scoreFuzzyInt,
            padPin2: padPin2,
            pinZoneFromNum: pinZoneFromNum,
            sin16384UiQ10: sin16384UiQ10,
            isqrt53Ui: isqrt53Ui,
            analyzeWaveHarmonics32: analyzeWaveHarmonics32
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepAngleFwd,
            stepRev: stepAngleRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_ui_math_q64);
    })();

    return DQF;
  }

  install_ui_math_q64._dqfInstallId = "install_ui_math_q64";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_ui_math_q64);
  }
  if (root && root.DQF) {
    root.DQF.install_ui_math_q64 = install_ui_math_q64;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_ui_math_q64: install_ui_math_q64 };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
