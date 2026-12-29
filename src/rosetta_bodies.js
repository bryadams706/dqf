/* @dqf-generated-from src/dqf/rosetta_bodies.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/rosetta_bodies.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/rosetta_bodies.cart.dqf
 * Bricks (4): dqf.poly_string_deck, dqf.vocal_tract_l2, dqf.drum_shell_snare_l2, dqf.bronze_cymbal_l2
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_rosetta_bodies(DQF) {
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
        id: "dqf.poly_string_deck",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.base_string"],
        pins: { in: "poly_string_cmd", out: "poly_string_bus" },
        doc: {
          summary: "Layer-2A linear 1..12-voice polyphonic string, chord & 12-string course summer with exact isqrt53 L2 energy pre-scaling, 7..12 ms strum rake, and [S33] alternating Rail A/B polarization (nonlinearCount == 0).",
          in: "POLY_STRING_CMD { frameTag: 'POLY_STRING_CMD', rootFreqTenths, chordId: 0..5, voiceFreqsTenths, nSamples, sampleRate, rakeSamples, strumDir, voicingMode, pluckNode, dampingSlope, attackSamples, pickAirGainQ10, gainQ10, saltU32 }",
          out: "POLY_STRING_BUS { frameTag: 'POLY_STRING_BUS', railA, railB, voiceCount, rootFreqTenths, sampleRate, rakeSamples, l2ScaleQ14, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "L12", "S20", "S21", "S31", "S33", "S36", "S38"],
          guards: ["Pre-scale k active string voices linearly by isqrt53 L2 norm (1 / sqrt(k)) or [KERNEL] L01 [5858, 2426, 1005, 711] bps unity weights with 0 nonlinear clipping (nonlinearCount === 0).", "Stagger voice onsets by rakeSamples and alternate [S33] CISS Rail B stroke polarity across strings so dense 6..12-voice chords stay articulate and mono-compatible.", "Reject Layer-3 amp-drive, cabinet, room, or vowel keys at ingress via DQF.assertFrameContract (CLASS-35)."]
        },
        datum: function () { return {"frameTag": "POLY_STRING_CMD", "rootFreqTenths": 824, "chordId": 1, "nSamples": 4096, "sampleRate": 48000, "rakeSamples": 384, "strumDir": 1, "voicingMode": 0, "pluckNode": 5, "dampingSlope": 1, "attackSamples": 24, "pickAirGainQ10": 280, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var stringPort = ports["dqf.base_string"];
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5400000;
          var L01_CHORD_BPS = [5858, 2426, 1005, 711];
          var CHORD_PRESETS = [[[1, 1], [3, 2], [2, 1]], [[1, 1], [3, 2], [2, 1], [9, 4], [3, 1], [4, 1]], [[1, 1], [5, 4], [3, 2], [2, 1]], [[1, 1], [6, 5], [3, 2], [2, 1]], [[1, 1], [2, 1], [3, 2], [3, 1], [2, 1], [2404, 1201]], [[1, 1], [3, 2], [2, 1], [5, 2]]];
          var SCHEMA_POLY_CMD = {"rootFreqTenths": {"kind": "int", "min": 200, "max": 24000}, "chordId": {"kind": "int", "min": 0, "max": 5}, "voiceFreqsTenths": {"kind": "intVec", "minLen": 1, "maxLen": 12, "elemMin": 200, "elemMax": 806400}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "rakeSamples": {"kind": "int", "min": 0, "max": 24000}, "strumDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "voicingMode": {"kind": "int", "min": 0, "max": 1}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "attackSamples": {"kind": "int", "min": 1, "max": 48000}, "pickAirGainQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_POLY_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "voiceCount": {"kind": "int", "min": 0, "max": 12}, "rootFreqTenths": {"kind": "int", "min": 200, "max": 24000}, "chordId": {"kind": "int", "min": 0, "max": 5}, "voiceFreqsTenths": {"kind": "intVec", "minLen": 1, "maxLen": 12, "elemMin": 200, "elemMax": 806400}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "rakeSamples": {"kind": "int", "min": 0, "max": 24000}, "strumDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "voicingMode": {"kind": "int", "min": 0, "max": 1}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "attackSamples": {"kind": "int", "min": 1, "max": 48000}, "pickAirGainQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "l2ScaleQ14": {"kind": "int", "min": 1, "max": 16384}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L103 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L117 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function measureWindowHfSlopeBps(buf, startIdxIn, endIdxIn) {
            /* @dqf:L150 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var sumDiff = 0;
            var sumAbs = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var cur = cleanZero(Math.trunc((buf[i] || 0)));
              var prev = cleanZero(Math.trunc((buf[(i - 1)] || 0)));
              sumDiff += Math.abs((cur - prev));
              sumAbs += Math.abs(cur);
            }
            if ((sumAbs <= 0)) {
              return 0;
            }
            return cleanZero(truncDivV3((sumDiff * 10000), sumAbs));
          }
          function toZ2RailBus(bodyBus, optWidthQ10) {
            /* @dqf:L170 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 560 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((bodyBus && bodyBus.railA) ? bodyBus.railA : new Int32Array(0));
            var srcB = ((bodyBus && bodyBus.railB) ? bodyBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function resolveVoiceFreqsTenths(rootFT, chordId, explicitList, sr) {
            /* @dqf:L187 [= MESH] */
            var maxFT = cleanZero(Math.trunc(((sr * 42)) / 10));
            var out = [];
            if ((Array.isArray(explicitList) && (explicitList.length > 0))) {
              var lim = Math.min(12, explicitList.length);
              for (var i = 0; i < lim; i++) {
                out.push(clampIntV3(explicitList[i], 200, maxFT));
              }
              return out;
            }
            var preset = CHORD_PRESETS[clampIntV3(chordId, 0, (CHORD_PRESETS.length - 1))];
            for (var k = 0; k < preset.length; k++) {
              var ratio = preset[k];
              out.push(clampIntV3(truncDivV3((rootFT * ratio[0]), ratio[1]), 200, maxFT));
            }
            return out;
          }
          function renderPolyStringDeck(cmdIn) {
            assertOrbitalPort("dqf.poly_string_deck", cmdIn, "POLY_STRING_CMD", SCHEMA_POLY_CMD);
            /* @dqf:L207 [| interface] */
            var z2Ops = z2Port.ops;
            var stringOps = stringPort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var rootFT = ((cmdIn.rootFreqTenths === undefined) ? 824 : cmdIn.rootFreqTenths);
            var chordId = ((cmdIn.chordId === undefined) ? 1 : cmdIn.chordId);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var rakeSamples = ((cmdIn.rakeSamples === undefined) ? 384 : cmdIn.rakeSamples);
            var strumDir = ((cmdIn.strumDir === undefined) ? 1 : cmdIn.strumDir);
            var voicingMode = ((cmdIn.voicingMode === undefined) ? 0 : cmdIn.voicingMode);
            var pluckNode = ((cmdIn.pluckNode === undefined) ? 5 : cmdIn.pluckNode);
            var defSlope = ((chordId === 4) ? 2 : ((chordId === 5) ? 3 : 1));
            var dampingSlope = ((cmdIn.dampingSlope === undefined) ? defSlope : cmdIn.dampingSlope);
            var defAtkSmp = ((chordId === 5) ? 2880 : 24);
            var attackSamples = ((cmdIn.attackSamples === undefined) ? defAtkSmp : cmdIn.attackSamples);
            var pickAir = ((cmdIn.pickAirGainQ10 === undefined) ? 280 : cmdIn.pickAirGainQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var hasExplicitFreqs = (Array.isArray(cmdIn.voiceFreqsTenths) && (cmdIn.voiceFreqsTenths.length > 0));
            var freqs = resolveVoiceFreqsTenths(rootFT, chordId, cmdIn.voiceFreqsTenths, sr);
            var kVoices = freqs.length;
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if (((n === 0) || (kVoices === 0))) {
              var emptyBus = { "frameTag": "POLY_STRING_BUS", "railA": railA, "railB": railB, "voiceCount": kVoices, "rootFreqTenths": rootFT, "chordId": chordId, "sampleRate": sr, "rakeSamples": rakeSamples, "strumDir": strumDir, "voicingMode": voicingMode, "pluckNode": pluckNode, "dampingSlope": dampingSlope, "attackSamples": attackSamples, "pickAirGainQ10": pickAir, "gainQ10": gainQ10, "saltU32": saltU32, "l2ScaleQ14": ONE_Q14, "peakInt24": 0, "nonlinearCount": 0 };
              if (hasExplicitFreqs) {
                emptyBus.voiceFreqsTenths = freqs.slice();
              }
              return emptyBus;
            }
            var sqrtK10 = Math.max(ONE_Q10, z2Ops.isqrt53((kVoices * ONE_Q20)));
            var l2ScaleQ14 = clampIntV3(truncDivV3((ONE_Q14 * ONE_Q10), sqrtK10), 2048, ONE_Q14);
            for (var v = 0; v < kVoices; v++) {
              var orderIdx = ((strumDir === 1) ? v : ((kVoices - 1) - v));
              var onsetIdx = (orderIdx * rakeSamples);
              if ((onsetIdx >= n)) {
                continue;
              }
              var remSamples = (n - onsetIdx);
              var voiceStroke = ((((v & 1) === 0) ? 1 : (-1)) * strumDir);
              var voiceNode = clampIntV3((pluckNode + ((v % 3) - 1)), 2, 9);
              var vBus = stringOps.renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": freqs[v], "nSamples": remSamples, "sampleRate": sr, "pluckNode": voiceNode, "dampingSlope": dampingSlope, "attackSamples": attackSamples, "pickAirGainQ10": pickAir, "cissStrokeDir": voiceStroke, "gainQ10": ONE_Q10, "saltU32": (((saltU32 + (v * 7919))) >>> 0) });
              var voiceWeightQ14 = l2ScaleQ14;
              if ((voicingMode === 1)) {
                var bps = ((v < 4) ? L01_CHORD_BPS[v] : 600);
                voiceWeightQ14 = clampIntV3(cleanZero(Math.trunc(((ONE_Q14 * bps)) / 6400)), 1536, ONE_Q14);
              }
              var panSign = (((v & 1) === 0) ? 1 : (-1));
              var panMagQ10 = ((v === 0) ? 256 : Math.min(ONE_Q10, (420 + (v * 96))));
              var vA = vBus.railA;
              var vB = vBus.railB;
              for (var i = 0; i < remSamples; i++) {
                var dst = (onsetIdx + i);
                var sa = truncDivV3((vA[i] * voiceWeightQ14), ONE_Q14);
                var sb = (truncDivV3((truncDivV3((vB[i] * voiceWeightQ14), ONE_Q14) * panMagQ10), ONE_Q10) + (panSign * cleanZero(Math.trunc(((sa * (panMagQ10 - 256))) / 2048))));
                railA[dst] = cleanZero((railA[dst] + sa));
                railB[dst] = cleanZero((railB[dst] + sb));
              }
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var outBus = { "frameTag": "POLY_STRING_BUS", "railA": railA, "railB": railB, "voiceCount": kVoices, "rootFreqTenths": rootFT, "chordId": chordId, "sampleRate": sr, "rakeSamples": rakeSamples, "strumDir": strumDir, "voicingMode": voicingMode, "pluckNode": pluckNode, "dampingSlope": dampingSlope, "attackSamples": attackSamples, "pickAirGainQ10": pickAir, "gainQ10": gainQ10, "saltU32": saltU32, "l2ScaleQ14": l2ScaleQ14, "peakInt24": peak, "nonlinearCount": 0 };
            if (hasExplicitFreqs) {
              outBus.voiceFreqsTenths = freqs.slice();
            }
            return outBus;
          }
          function decodePolyStringDeck(busIn) {
            assertOrbitalPort("dqf.poly_string_deck", busIn, "POLY_STRING_BUS", SCHEMA_POLY_BUS);
            /* @dqf:L330 [| interface] */
            var n = busIn.railA.length;
            var outCmd = { "frameTag": "POLY_STRING_CMD", "rootFreqTenths": ((busIn.rootFreqTenths === undefined) ? 824 : busIn.rootFreqTenths), "chordId": ((busIn.chordId === undefined) ? 1 : busIn.chordId), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "rakeSamples": ((busIn.rakeSamples === undefined) ? 384 : busIn.rakeSamples), "strumDir": ((busIn.strumDir === undefined) ? 1 : busIn.strumDir), "voicingMode": ((busIn.voicingMode === undefined) ? 0 : busIn.voicingMode), "pluckNode": ((busIn.pluckNode === undefined) ? 5 : busIn.pluckNode), "dampingSlope": ((busIn.dampingSlope === undefined) ? 1 : busIn.dampingSlope), "attackSamples": ((busIn.attackSamples === undefined) ? 24 : busIn.attackSamples), "pickAirGainQ10": ((busIn.pickAirGainQ10 === undefined) ? 280 : busIn.pickAirGainQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
            if ((Array.isArray(busIn.voiceFreqsTenths) && (busIn.voiceFreqsTenths.length > 0))) {
              outCmd.voiceFreqsTenths = busIn.voiceFreqsTenths.slice();
            }
            return outCmd;
          }
          function verifyCompiledBrick() {
            var chord = renderPolyStringDeck({ "frameTag": "POLY_STRING_CMD", "rootFreqTenths": 824, "chordId": 1, "nSamples": 4800, "sampleRate": 48000, "rakeSamples": 336, "strumDir": 1, "voicingMode": 0 });
            if (!(((((chord.nonlinearCount === 0) && (chord.voiceCount === 6)) && (chord.peakInt24 > 1000000)) && (chord.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((chord.l2ScaleQ14 >= 6600) && (chord.l2ScaleQ14 <= 6760)))) return false;
            var hfPreRake = measureWindowHfSlopeBps(chord.railA, 160, 320);
            var hfPostRake = measureWindowHfSlopeBps(chord.railA, 1700, 2100);
            if (!((hfPostRake > hfPreRake))) return false;
            var decChord = decodePolyStringDeck(chord);
            if (!((((decChord.rootFreqTenths === 824) && (decChord.rakeSamples === 336)) && (decChord.chordId === 1)))) return false;
            var blocked = false;
            try {
              renderPolyStringDeck({ "frameTag": "POLY_STRING_CMD", "rootFreqTenths": 824, "l12DriveBand": 2 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderPolyStringDeck({ "frameTag": "POLY_STRING_CMD", "rootFreqTenths": 824, "chordId": 99 });
            } catch (ePoly) {
              blockedRange = (ePoly instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            CHORD_PRESETS: CHORD_PRESETS,
            toZ2RailBus: toZ2RailBus,
            renderPolyStringDeck: renderPolyStringDeck
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderPolyStringDeck,
            decode: decodePolyStringDeck,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_bodies);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.vocal_tract_l2",
        kind: "codec",
        requires: ["dqf.base_glottis", "dqf.osc_rotor"],
        pins: { in: "vocal_tract_cmd", out: "vocal_voice_bus" },
        doc: {
          summary: "Layer-2B linear human vocal tract cavity: shapes dqf.base_glottis through a 4-formant Q14 all-pole lowpass acoustic tube (lp1..lp4 with 53-bit Euclidean remainder carry), openGateQ10 tracheal F1 coupling, front-vowel palatal horn lift, S-curve diphthong morph, and 2920 Hz epilarynx Singer's Formant (nonlinearCount == 0).",
          in: "VOCAL_TRACT_CMD { frameTag: 'VOCAL_TRACT_CMD', glottalBus, freqTenths, nSamples, sampleRate, vowelStart: 0..5, vowelEnd: 0..5, morphStartBps, morphEndBps, singerRingQ10, scoopCents, tremorDepthCents, breathGainQ10, gainQ10 }",
          out: "VOCAL_VOICE_BUS { frameTag: 'VOCAL_VOICE_BUS', railA, railB, freqTenths, sampleRate, vowelStart, vowelEnd, earlyHfBps, lateHfBps, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "L12", "S17", "S19", "S20", "S36", "S38"],
          guards: ["Preserve 0 dB chest-fundamental DC continuity through the 4-formant all-pole lowpass tube (lp1->lp2->lp3->lp4) paired with sample-rate-scaled spherical-baffle lip radiation ((lp4 - prevLp4) * lipRadScale) and higher-pole palatal F2/F3 restoration (CLASS-50).", "Derive all formant SVF coefficients strictly via dqf.osc_rotor (0 Math.sin) and preserve 0-click closed-glottis onset (railA[0] === 0).", "Reject guitar, drum, or nonlinear amp keys at ingress via DQF.assertFrameContract (CLASS-35)."]
        },
        datum: function () { return {"frameTag": "VOCAL_TRACT_CMD", "freqTenths": 2200, "nSamples": 4096, "sampleRate": 48000, "vowelStart": 0, "vowelEnd": 2, "morphStartBps": 2400, "morphEndBps": 4800, "singerRingQ10": 540, "scoopCents": -28, "tremorDepthCents": 10, "breathGainQ10": 180, "gainQ10": 1024}; },
        create: function (ports) {
          var glottisPort = ports["dqf.base_glottis"];
          var oscPort = ports["dqf.osc_rotor"];
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5400000;
          var VOWEL_FORMANTS_6 = [[730, 1090, 2440, 3400, 80, 110, 170], [530, 1840, 2480, 3450, 70, 130, 175], [270, 2290, 3010, 3650, 65, 150, 210], [570, 840, 2410, 3300, 75, 100, 170], [300, 870, 2240, 3250, 65, 100, 165], [660, 1720, 2410, 3420, 75, 125, 175]];
          var SCHEMA_TRACT_CMD = {"glottalBus": {"kind": "frame"}, "freqTenths": {"kind": "int", "min": 400, "max": 14000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "vowelStart": {"kind": "int", "min": 0, "max": 5}, "vowelEnd": {"kind": "int", "min": 0, "max": 5}, "morphStartBps": {"kind": "int", "min": 0, "max": 9500}, "morphEndBps": {"kind": "int", "min": 100, "max": 10000}, "singerRingQ10": {"kind": "int", "min": 0, "max": 1536}, "scoopCents": {"kind": "int", "min": -400, "max": 400}, "tremorDepthCents": {"kind": "int", "min": 0, "max": 80}, "breathGainQ10": {"kind": "int", "min": 0, "max": 1024}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}};
          var SCHEMA_TRACT_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "freqTenths": {"kind": "int", "min": 400, "max": 14000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "vowelStart": {"kind": "int", "min": 0, "max": 5}, "vowelEnd": {"kind": "int", "min": 0, "max": 5}, "morphStartBps": {"kind": "int", "min": 0, "max": 9500}, "morphEndBps": {"kind": "int", "min": 100, "max": 10000}, "singerRingQ10": {"kind": "int", "min": 0, "max": 1536}, "scoopCents": {"kind": "int", "min": -400, "max": 400}, "tremorDepthCents": {"kind": "int", "min": 0, "max": 80}, "breathGainQ10": {"kind": "int", "min": 0, "max": 1024}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "earlyHfBps": {"kind": "int", "min": 0, "max": 40000}, "lateHfBps": {"kind": "int", "min": 0, "max": 40000}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L481 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L495 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function measureWindowHfSlopeBps(buf, startIdxIn, endIdxIn) {
            /* @dqf:L528 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var sumDiff = 0;
            var sumAbs = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var cur = cleanZero(Math.trunc((buf[i] || 0)));
              var prev = cleanZero(Math.trunc((buf[(i - 1)] || 0)));
              sumDiff += Math.abs((cur - prev));
              sumAbs += Math.abs(cur);
            }
            if ((sumAbs <= 0)) {
              return 0;
            }
            return cleanZero(truncDivV3((sumDiff * 10000), sumAbs));
          }
          function toZ2RailBus(bodyBus, optWidthQ10) {
            /* @dqf:L548 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 560 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((bodyBus && bodyBus.railA) ? bodyBus.railA : new Int32Array(0));
            var srcB = ((bodyBus && bodyBus.railB) ? bodyBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function svfFreqQ14FromHz(oscOps, freqHzIn, sampleRateIn) {
            /* @dqf:L565 [= MESH] */
            var sr = clampIntV3(sampleRateIn, 8000, 192000);
            var maxHz = cleanZero(Math.trunc(((sr * 38)) / 100));
            var hz = clampIntV3(freqHzIn, 40, maxHz);
            var tuned = oscOps.tuneRotor(hz, sr);
            return clampIntV3(truncDivV3((tuned.wQ24 + 512), ONE_Q10), 48, 12640);
          }
          function dampQ14FromBwHz(freqHzIn, bwHzIn) {
            /* @dqf:L575 [= MESH] */
            return clampIntV3(truncDivV3((bwHzIn * ONE_Q14), Math.max(120, freqHzIn)), 560, 8192);
          }
          function stepAllPoleTubeQ14Into(sigIn, st4, fQ14, dampQ14) {
            /* @dqf:L581 [? DAMPER] */
            var bp0 = st4[0];
            var lp0 = st4[1];
            var hp = ((sigIn - lp0) - truncDivV3((dampQ14 * bp0), ONE_Q14));
            var accBp = ((fQ14 * hp) + st4[2]);
            var dBp = floorDivPow2V3(accBp, ONE_Q14);
            st4[2] = cleanZero((accBp - (dBp * ONE_Q14)));
            var bp1 = cleanZero((bp0 + dBp));
            var accLp = ((fQ14 * bp1) + st4[3]);
            var dLp = floorDivPow2V3(accLp, ONE_Q14);
            st4[3] = cleanZero((accLp - (dLp * ONE_Q14)));
            var lp1 = cleanZero((lp0 + dLp));
            st4[0] = bp1;
            st4[1] = lp1;
            return lp1;
          }
          function stepBandpassQ14Into(sigIn, st4, fQ14, dampQ14) {
            /* @dqf:L600 [? DAMPER] */
            stepAllPoleTubeQ14Into(sigIn, st4, fQ14, dampQ14);
            return st4[0];
          }
          function renderVocalTractL2(cmdIn) {
            assertOrbitalPort("dqf.vocal_tract_l2", cmdIn, "VOCAL_TRACT_CMD", SCHEMA_TRACT_CMD);
            /* @dqf:L607 [| interface] */
            var glottisOps = glottisPort.ops;
            var oscOps = oscPort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var vStart = ((cmdIn.vowelStart === undefined) ? 0 : cmdIn.vowelStart);
            var vEnd = ((cmdIn.vowelEnd === undefined) ? vStart : cmdIn.vowelEnd);
            var mStartBps = ((cmdIn.morphStartBps === undefined) ? 2400 : cmdIn.morphStartBps);
            var mEndBps = ((cmdIn.morphEndBps === undefined) ? 4800 : cmdIn.morphEndBps);
            if ((mEndBps < (mStartBps + 100))) {
              throw new RangeError((("SISO Orbital Port Gate at 'dqf.vocal_tract_l2': morphEndBps=" + mEndBps) + " must be >= morphStartBps + 100 (CLASS-39)."));
            }
            var singerRingQ10 = ((cmdIn.singerRingQ10 === undefined) ? 540 : cmdIn.singerRingQ10);
            var scoopCents = ((cmdIn.scoopCents === undefined) ? (-28) : cleanZero(cmdIn.scoopCents));
            var tremorDepthCents = ((cmdIn.tremorDepthCents === undefined) ? 10 : cmdIn.tremorDepthCents);
            var breathGainQ10 = ((cmdIn.breathGainQ10 === undefined) ? 180 : cmdIn.breathGainQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var gBus = cmdIn.glottalBus;
            if ((!gBus)) {
              gBus = glottisOps.renderBaseGlottis({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": ((cmdIn.freqTenths === undefined) ? 2200 : cmdIn.freqTenths), "nSamples": ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples), "sampleRate": sr, "scoopCents": scoopCents, "tremorDepthCents": tremorDepthCents, "pressedQ10": 680, "breathGainQ10": breathGainQ10, "attackSamples": 640, "gainQ10": ONE_Q10 });
            } else {
              DQF.assertFrameContract("dqf.vocal_tract_l2", gBus, "GLOTTAL_SOURCE_BUS", ["railA", "railB", "openGateQ10", "freqTenths", "sampleRate", "scoopCents", "tremorDepthCents", "pressedQ10", "breathGainQ10", "attackSamples", "gainQ10", "saltU32", "openRatioBps", "closedRatioBps", "onsetJumpAbs", "peakInt24", "nonlinearCount"]);
            }
            var srcA = gBus.railA;
            var srcB = gBus.railB;
            var n = (srcA ? srcA.length : 0);
            var fT = clampIntV3((gBus.freqTenths || 2200), 400, 14000);
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if ((n === 0)) {
              return { "frameTag": "VOCAL_VOICE_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "vowelStart": vStart, "vowelEnd": vEnd, "morphStartBps": mStartBps, "morphEndBps": mEndBps, "singerRingQ10": singerRingQ10, "scoopCents": scoopCents, "tremorDepthCents": tremorDepthCents, "breathGainQ10": breathGainQ10, "gainQ10": gainQ10, "earlyHfBps": 0, "lateHfBps": 0, "peakInt24": 0, "nonlinearCount": 0 };
            }
            var vf0 = VOWEL_FORMANTS_6[vStart];
            var vf1 = VOWEL_FORMANTS_6[vEnd];
            var openGate = gBus.openGateQ10;
            var fSingerQ14 = svfFreqQ14FromHz(oscOps, 2920, sr);
            var cas1 = [0, 0, 0, 0];
            var cas2 = [0, 0, 0, 0];
            var cas3 = [0, 0, 0, 0];
            var cas4 = [0, 0, 0, 0];
            var pal2 = [0, 0, 0, 0];
            var pal3 = [0, 0, 0, 0];
            var singA = [0, 0, 0, 0];
            var singB = [0, 0, 0, 0];
            var hz2Cur = vf0[1];
            var f1Q14 = svfFreqQ14FromHz(oscOps, vf0[0], sr);
            var f2Q14 = svfFreqQ14FromHz(oscOps, vf0[1], sr);
            var f3Q14 = svfFreqQ14FromHz(oscOps, vf0[2], sr);
            var f4Q14 = svfFreqQ14FromHz(oscOps, vf0[3], sr);
            var d1Q14 = dampQ14FromBwHz(vf0[0], vf0[4]);
            var d2Q14 = dampQ14FromBwHz(vf0[1], vf0[5]);
            var d3Q14 = dampQ14FromBwHz(vf0[2], vf0[6]);
            var d4Q14 = dampQ14FromBwHz(vf0[3], 260);
            var frontOpen10 = clampIntV3(cleanZero(Math.trunc((((hz2Cur - 800) * ONE_Q10)) / 1500)), 0, ONE_Q10);
            var lipRadScale = clampIntV3(cleanZero(Math.trunc((((sr * 18) + 24000)) / 48000)), 3, 72);
            var glotDiffScale = clampIntV3(cleanZero(Math.trunc((((sr * 14) + 24000)) / 48000)), 2, 56);
            var prevGinA = 0;
            var prevGinB = 0;
            var prevLp4 = 0;
            for (var i = 0; i < n; i++) {
              if ((((i & 31) === 0) && (vStart !== vEnd))) {
                var posBps = truncDivV3((i * 10000), n);
                var u10 = ((posBps <= mStartBps) ? 0 : ((posBps >= mEndBps) ? ONE_Q10 : truncDivV3(((posBps - mStartBps) * ONE_Q10), (mEndBps - mStartBps))));
                var alphaQ10 = cleanZero(Math.trunc((((u10 * u10) * (3072 - (2 * u10)))) / 1048576));
                var hz1 = (vf0[0] + truncDivV3(((vf1[0] - vf0[0]) * alphaQ10), ONE_Q10));
                hz2Cur = (vf0[1] + truncDivV3(((vf1[1] - vf0[1]) * alphaQ10), ONE_Q10));
                var hz3 = (vf0[2] + truncDivV3(((vf1[2] - vf0[2]) * alphaQ10), ONE_Q10));
                var hz4 = (vf0[3] + truncDivV3(((vf1[3] - vf0[3]) * alphaQ10), ONE_Q10));
                var bw1 = (vf0[4] + truncDivV3(((vf1[4] - vf0[4]) * alphaQ10), ONE_Q10));
                var bw2 = (vf0[5] + truncDivV3(((vf1[5] - vf0[5]) * alphaQ10), ONE_Q10));
                var bw3 = (vf0[6] + truncDivV3(((vf1[6] - vf0[6]) * alphaQ10), ONE_Q10));
                f1Q14 = svfFreqQ14FromHz(oscOps, hz1, sr);
                f2Q14 = svfFreqQ14FromHz(oscOps, hz2Cur, sr);
                f3Q14 = svfFreqQ14FromHz(oscOps, hz3, sr);
                f4Q14 = svfFreqQ14FromHz(oscOps, hz4, sr);
                d1Q14 = dampQ14FromBwHz(hz1, bw1);
                d2Q14 = dampQ14FromBwHz(hz2Cur, bw2);
                d3Q14 = dampQ14FromBwHz(hz3, bw3);
                d4Q14 = dampQ14FromBwHz(hz4, 260);
                frontOpen10 = clampIntV3(cleanZero(Math.trunc((((hz2Cur - 800) * ONE_Q10)) / 1500)), 0, ONE_Q10);
              }
              var gInA = cleanZero(Math.trunc((srcA[i]) / 4));
              var gInB = cleanZero(Math.trunc((srcB[i]) / 4));
              var radGlotA = ((gInA - prevGinA) * glotDiffScale);
              var radGlotB = ((gInB - prevGinB) * glotDiffScale);
              prevGinA = gInA;
              prevGinB = gInB;
              var gate10 = ((openGate && (i < openGate.length)) ? openGate[i] : 0);
              var d1Eff14 = clampIntV3((d1Q14 + truncDivV3((gate10 * 1100), ONE_Q10)), 960, 9600);
              var lp1 = stepAllPoleTubeQ14Into(gInA, cas1, f1Q14, d1Eff14);
              var lp2 = stepAllPoleTubeQ14Into(lp1, cas2, f2Q14, d2Q14);
              var lp3 = stepAllPoleTubeQ14Into(lp2, cas3, f3Q14, d3Q14);
              var lp4 = stepAllPoleTubeQ14Into(lp3, cas4, f4Q14, d4Q14);
              var tubeRadA = (truncDivV3((lp4 * 420), ONE_Q10) + ((lp4 - prevLp4) * lipRadScale));
              prevLp4 = lp4;
              var p2 = stepBandpassQ14Into(radGlotA, pal2, f2Q14, clampIntV3((d2Q14 + 380), 900, 8192));
              var p3 = stepBandpassQ14Into(radGlotA, pal3, f3Q14, clampIntV3((d3Q14 + 480), 1100, 8192));
              var hpc3Weight10 = (180 + cleanZero(Math.trunc((frontOpen10) / 2)));
              var palPresence = truncDivV3(((truncDivV3((p2 * frontOpen10), ONE_Q10) * 560) - (truncDivV3((p3 * hpc3Weight10), ONE_Q10) * 340)), ONE_Q10);
              var sRingA = stepBandpassQ14Into(radGlotA, singA, fSingerQ14, 2600);
              var sRingB = stepBandpassQ14Into(radGlotB, singB, fSingerQ14, 2600);
              var tractA = ((tubeRadA + palPresence) + truncDivV3((sRingA * singerRingQ10), (ONE_Q10 * 4)));
              var tractB = ((cleanZero(Math.trunc(((lp2 - lp4)) / 4)) + cleanZero(Math.trunc((palPresence) / 3))) + truncDivV3((sRingB * singerRingQ10), (ONE_Q10 * 4)));
              railA[i] = cleanZero(tractA);
              railB[i] = cleanZero(tractB);
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var earlyHf = measureWindowHfSlopeBps(railA, Math.min((n - 1), 240), Math.min(n, cleanZero(Math.trunc((n) / 4))));
            var lateHf = measureWindowHfSlopeBps(railA, Math.min((n - 1), cleanZero(Math.trunc(((n * 3)) / 4))), n);
            return { "frameTag": "VOCAL_VOICE_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "vowelStart": vStart, "vowelEnd": vEnd, "morphStartBps": mStartBps, "morphEndBps": mEndBps, "singerRingQ10": singerRingQ10, "scoopCents": scoopCents, "tremorDepthCents": tremorDepthCents, "breathGainQ10": breathGainQ10, "gainQ10": gainQ10, "earlyHfBps": earlyHf, "lateHfBps": lateHf, "peakInt24": peak, "nonlinearCount": 0 };
          }
          function decodeVocalTractL2(busIn) {
            assertOrbitalPort("dqf.vocal_tract_l2", busIn, "VOCAL_VOICE_BUS", SCHEMA_TRACT_BUS);
            /* @dqf:L781 [| interface] */
            var n = busIn.railA.length;
            return { "frameTag": "VOCAL_TRACT_CMD", "freqTenths": ((busIn.freqTenths === undefined) ? 2200 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "vowelStart": ((busIn.vowelStart === undefined) ? 0 : busIn.vowelStart), "vowelEnd": ((busIn.vowelEnd === undefined) ? 2 : busIn.vowelEnd), "morphStartBps": ((busIn.morphStartBps === undefined) ? 2400 : busIn.morphStartBps), "morphEndBps": ((busIn.morphEndBps === undefined) ? 4800 : busIn.morphEndBps), "singerRingQ10": ((busIn.singerRingQ10 === undefined) ? 540 : busIn.singerRingQ10), "scoopCents": ((busIn.scoopCents === undefined) ? (-28) : busIn.scoopCents), "tremorDepthCents": ((busIn.tremorDepthCents === undefined) ? 10 : busIn.tremorDepthCents), "breathGainQ10": ((busIn.breathGainQ10 === undefined) ? 180 : busIn.breathGainQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10) };
          }
          function verifyCompiledBrick() {
            var diph = renderVocalTractL2({ "frameTag": "VOCAL_TRACT_CMD", "freqTenths": 2200, "nSamples": 7200, "sampleRate": 48000, "vowelStart": 4, "vowelEnd": 2, "morphStartBps": 1800, "morphEndBps": 7500, "singerRingQ10": 540 });
            if (!((((diph.nonlinearCount === 0) && (diph.peakInt24 > 1000000)) && (diph.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!((diph.railA[0] === 0))) return false;
            if (!(((diph.earlyHfBps > 340) && (diph.earlyHfBps < 900)))) return false;
            if (!((diph.lateHfBps >= (diph.earlyHfBps + 180)))) return false;
            var decDiph = decodeVocalTractL2(diph);
            if (!((((decDiph.vowelEnd === 2) && (decDiph.morphStartBps === 1800)) && (decDiph.morphEndBps === 7500)))) return false;
            var blocked = false;
            try {
              renderVocalTractL2({ "frameTag": "VOCAL_TRACT_CMD", "freqTenths": 2200, "l12DriveBand": 2 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderVocalTractL2({ "frameTag": "VOCAL_TRACT_CMD", "freqTenths": 2200, "vowelStart": 9 });
            } catch (eTr) {
              blockedRange = (eTr instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            VOWEL_FORMANTS_6: VOWEL_FORMANTS_6,
            toZ2RailBus: toZ2RailBus,
            renderVocalTractL2: renderVocalTractL2
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderVocalTractL2,
            decode: decodeVocalTractL2,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_bodies);
    })();

    (function registerCartridgeScope_2() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.drum_shell_snare_l2",
        kind: "codec",
        requires: ["dqf.base_membrane", "dqf.sub_transient_air", "dqf.osc_rotor", "dqf.music_core"],
        pins: { in: "drum_shell_cmd", out: "drum_kit_voice_bus" },
        doc: {
          summary: "Layer-2C linear acoustic drum shell & snare-bed assembly coupling dqf.base_membrane to [S34] 1775:702 wood cylinder resonance, 1150 Hz hickory rimshot, and sympathetic dual-band (2200 + 6600 Hz) bottom snare wires driven by head excursion (nonlinearCount == 0).",
          in: "DRUM_SHELL_CMD { frameTag: 'DRUM_SHELL_CMD', drumKind: 0..2, freqTenths, nSamples, sampleRate, wireMixQ10, rimshotQ10, shellDepthQ10, gainQ10, saltU32 }",
          out: "DRUM_KIT_VOICE_BUS { frameTag: 'DRUM_KIT_VOICE_BUS', railA, railB, drumKind, freqTenths, sampleRate, shellFreqHz, wireHfBps, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S17", "S19", "S20", "S34", "S36", "S38"],
          guards: ["Modulate dual-band (2200 Hz + 6600 Hz) bottom snare wires sympathetically by instantaneous resonant drumhead excursion rather than firing uncoupled static noise.", "Tune birch shell cylinder mode from exact [S34] 1775:702 ratio and rimshot hoop transient at 1150 Hz via dqf.osc_rotor.", "Keep Layer-2 drum assembly strictly linear (nonlinearCount === 0); reject guitar/vowel/amp keys at ingress."]
        },
        datum: function () { return {"frameTag": "DRUM_SHELL_CMD", "drumKind": 1, "freqTenths": 1850, "nSamples": 4096, "sampleRate": 48000, "wireMixQ10": 680, "rimshotQ10": 520, "shellDepthQ10": 640, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var memPort = ports["dqf.base_membrane"];
          var subAirPort = ports["dqf.sub_transient_air"];
          var oscPort = ports["dqf.osc_rotor"];
          var corePort = ports["dqf.music_core"];
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5400000;
          var SCHEMA_DRUM_CMD = {"drumKind": {"kind": "int", "min": 0, "max": 2}, "freqTenths": {"kind": "int", "min": 280, "max": 6000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "wireMixQ10": {"kind": "int", "min": 0, "max": 1536}, "rimshotQ10": {"kind": "int", "min": 0, "max": 1536}, "shellDepthQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_DRUM_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "drumKind": {"kind": "int", "min": 0, "max": 2}, "freqTenths": {"kind": "int", "min": 280, "max": 6000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "wireMixQ10": {"kind": "int", "min": 0, "max": 1536}, "rimshotQ10": {"kind": "int", "min": 0, "max": 1536}, "shellDepthQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "shellFreqHz": {"kind": "int", "min": 80, "max": 4200}, "wireHfBps": {"kind": "int", "min": 0, "max": 40000}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L912 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L926 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function measureWindowHfSlopeBps(buf, startIdxIn, endIdxIn) {
            /* @dqf:L959 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var sumDiff = 0;
            var sumAbs = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var cur = cleanZero(Math.trunc((buf[i] || 0)));
              var prev = cleanZero(Math.trunc((buf[(i - 1)] || 0)));
              sumDiff += Math.abs((cur - prev));
              sumAbs += Math.abs(cur);
            }
            if ((sumAbs <= 0)) {
              return 0;
            }
            return cleanZero(truncDivV3((sumDiff * 10000), sumAbs));
          }
          function toZ2RailBus(bodyBus, optWidthQ10) {
            /* @dqf:L979 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 560 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((bodyBus && bodyBus.railA) ? bodyBus.railA : new Int32Array(0));
            var srcB = ((bodyBus && bodyBus.railB) ? bodyBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function svfFreqQ10FromHz(oscOps, freqHzIn, sampleRateIn) {
            /* @dqf:L996 [= MESH] */
            var sr = clampIntV3(sampleRateIn, 8000, 192000);
            var maxHz = cleanZero(Math.trunc(((sr * 38)) / 100));
            var hz = clampIntV3(freqHzIn, 40, maxHz);
            var tuned = oscOps.tuneRotor(hz, sr);
            return clampIntV3(truncDivV3((tuned.wQ24 + 8192), ONE_Q14), 6, 790);
          }
          function stepLinearResonatorQ10Into(sigIn, st2, fQ10, dampQ10) {
            /* @dqf:L1006 [? DAMPER] */
            var bp0 = st2[0];
            var lp0 = st2[1];
            var hp = ((sigIn - lp0) - truncDivV3((dampQ10 * bp0), ONE_Q10));
            var bp1 = (bp0 + truncDivV3((fQ10 * hp), ONE_Q10));
            var lp1 = (lp0 + truncDivV3((fQ10 * bp1), ONE_Q10));
            st2[0] = cleanZero(bp1);
            st2[1] = cleanZero(lp1);
            return bp1;
          }
          function renderDrumShellSnareL2(cmdIn) {
            assertOrbitalPort("dqf.drum_shell_snare_l2", cmdIn, "DRUM_SHELL_CMD", SCHEMA_DRUM_CMD);
            /* @dqf:L1019 [| interface] */
            var memOps = memPort.ops;
            var subAir = subAirPort.ops;
            var oscOps = oscPort.ops;
            var coreOps = corePort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var drumKind = ((cmdIn.drumKind === undefined) ? 1 : cmdIn.drumKind);
            var defFT = ((drumKind === 0) ? 580 : ((drumKind === 1) ? 1850 : 1120));
            var fT = ((cmdIn.freqTenths === undefined) ? defFT : cmdIn.freqTenths);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var defWire = ((drumKind === 1) ? 680 : 0);
            var wireMixQ10 = ((cmdIn.wireMixQ10 === undefined) ? defWire : cmdIn.wireMixQ10);
            var defRim = ((drumKind === 1) ? 520 : 160);
            var rimshotQ10 = ((cmdIn.rimshotQ10 === undefined) ? defRim : cmdIn.rimshotQ10);
            var shellDepthQ10 = ((cmdIn.shellDepthQ10 === undefined) ? 640 : cmdIn.shellDepthQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            var shellFreqHz = clampIntV3(truncDivV3((fT * 1775), (702 * 10)), 80, 4200);
            if ((n === 0)) {
              return { "frameTag": "DRUM_KIT_VOICE_BUS", "railA": railA, "railB": railB, "drumKind": drumKind, "freqTenths": fT, "sampleRate": sr, "wireMixQ10": wireMixQ10, "rimshotQ10": rimshotQ10, "shellDepthQ10": shellDepthQ10, "gainQ10": gainQ10, "saltU32": saltU32, "shellFreqHz": shellFreqHz, "wireHfBps": 0, "peakInt24": 0, "nonlinearCount": 0 };
            }
            var batterBus = memOps.renderBaseMembrane({ "frameTag": "BASE_MEMBRANE_CMD", "freqTenths": fT, "nSamples": n, "sampleRate": sr, "pitchDropRatioQ10": ((drumKind === 0) ? 1850 : ((drumKind === 1) ? 680 : 1100)), "pitchDropTau": ((drumKind === 0) ? 820 : 540), "attackTau": ((drumKind === 1) ? 1300 : 1100), "sustainTau": ((drumKind === 0) ? 7800 : ((drumKind === 1) ? 4400 : 11000)), "overtoneGainQ10": ((drumKind === 0) ? 220 : 560), "stickGainQ10": ((drumKind === 0) ? 420 : 620), "strikePosQ10": ((drumKind === 1) ? 620 : 420), "gainQ10": ONE_Q10, "saltU32": saltU32 });
            var wireAir = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 2, "gainQ10": ONE_Q10, "saltU32": (((saltU32 ^ 314159265)) >>> 0) });
            var fShellQ10 = svfFreqQ10FromHz(oscOps, shellFreqHz, sr);
            var fRimQ10 = svfFreqQ10FromHz(oscOps, 1150, sr);
            var fWireLoQ10 = svfFreqQ10FromHz(oscOps, 2200, sr);
            var fWireHiQ10 = svfFreqQ10FromHz(oscOps, 6600, sr);
            var shellSt = [0, 0];
            var rimSt = [0, 0];
            var wireLoSt = [0, 0];
            var wireHiSt = [0, 0];
            var rimEnv20 = ONE_Q20;
            var wireEnv20 = ONE_Q20;
            var wireTau = Math.max(1200, cleanZero(Math.trunc((sr) / 8)));
            var rimTau = Math.max(240, cleanZero(Math.trunc((sr) / 85)));
            for (var i = 0; i < n; i++) {
              var headA = batterBus.railA[i];
              var headB = batterBus.railB[i];
              var scaledHead = cleanZero(Math.trunc((headA) / 4));
              var shellBp = stepLinearResonatorQ10Into(scaledHead, shellSt, fShellQ10, 180);
              var shellSig = truncDivV3(((shellBp * shellDepthQ10) * 2), ONE_Q10);
              var rimSig = 0;
              if (((rimshotQ10 > 0) && (rimEnv20 > 1024))) {
                var rimBp = stepLinearResonatorQ10Into(scaledHead, rimSt, fRimQ10, 130);
                rimSig = truncDivV3(((truncDivV3((rimBp * rimEnv20), ONE_Q20) * rimshotQ10) * 3), ONE_Q10);
                rimEnv20 = coreOps.stepEnvQ20(rimEnv20, rimTau);
              }
              var wireSigA = 0;
              var wireSigB = 0;
              if (((wireMixQ10 > 0) && (wireEnv20 > 512))) {
                var rawTurbulence = wireAir.rail[i];
                var wLo = stepLinearResonatorQ10Into(rawTurbulence, wireLoSt, fWireLoQ10, 320);
                var wHi = stepLinearResonatorQ10Into(rawTurbulence, wireHiSt, fWireHiQ10, 380);
                var excursionQ10 = clampIntV3((380 + truncDivV3((Math.abs(headA) * 980), NOMINAL_PEAK_24)), 0, 1360);
                var bedGainQ14 = truncDivV3((truncDivV3((wireEnv20 * excursionQ10), ONE_Q10) * wireMixQ10), (ONE_Q10 * 16));
                var dualWire = truncDivV3(((wLo * 620) + (wHi * 680)), ONE_Q10);
                wireSigA = truncDivV3((dualWire * bedGainQ14), ONE_Q14);
                wireSigB = truncDivV3(((wHi - wLo) * bedGainQ14), ONE_Q14);
                wireEnv20 = coreOps.stepEnvQ20(wireEnv20, wireTau);
              }
              railA[i] = cleanZero((((headA + shellSig) + rimSig) + wireSigA));
              railB[i] = cleanZero((((headB - cleanZero(Math.trunc((shellSig) / 2))) + cleanZero(Math.trunc((rimSig) / 2))) + wireSigB));
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var wireHf = measureWindowHfSlopeBps(railA, Math.min((n - 1), 240), Math.min(n, 2400));
            return { "frameTag": "DRUM_KIT_VOICE_BUS", "railA": railA, "railB": railB, "drumKind": drumKind, "freqTenths": fT, "sampleRate": sr, "wireMixQ10": wireMixQ10, "rimshotQ10": rimshotQ10, "shellDepthQ10": shellDepthQ10, "gainQ10": gainQ10, "saltU32": saltU32, "shellFreqHz": shellFreqHz, "wireHfBps": wireHf, "peakInt24": peak, "nonlinearCount": 0 };
          }
          function decodeDrumShellSnareL2(busIn) {
            assertOrbitalPort("dqf.drum_shell_snare_l2", busIn, "DRUM_KIT_VOICE_BUS", SCHEMA_DRUM_BUS);
            /* @dqf:L1144 [| interface] */
            var n = busIn.railA.length;
            var dk = ((busIn.drumKind === undefined) ? 1 : busIn.drumKind);
            return { "frameTag": "DRUM_SHELL_CMD", "drumKind": dk, "freqTenths": ((busIn.freqTenths === undefined) ? 1850 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "wireMixQ10": ((busIn.wireMixQ10 === undefined) ? ((dk === 1) ? 680 : 0) : busIn.wireMixQ10), "rimshotQ10": ((busIn.rimshotQ10 === undefined) ? ((dk === 1) ? 520 : 160) : busIn.rimshotQ10), "shellDepthQ10": ((busIn.shellDepthQ10 === undefined) ? 640 : busIn.shellDepthQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
          }
          function verifyCompiledBrick() {
            var dryTom = renderDrumShellSnareL2({ "frameTag": "DRUM_SHELL_CMD", "drumKind": 1, "freqTenths": 1850, "nSamples": 4800, "wireMixQ10": 0, "rimshotQ10": 256 });
            var crispSnare = renderDrumShellSnareL2({ "frameTag": "DRUM_SHELL_CMD", "drumKind": 1, "freqTenths": 1850, "nSamples": 4800, "wireMixQ10": 820, "rimshotQ10": 520 });
            if (!((((crispSnare.nonlinearCount === 0) && (crispSnare.peakInt24 > 1000000)) && (crispSnare.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((crispSnare.wireHfBps * 2) > (dryTom.wireHfBps * 3)))) return false;
            var decSnare = decodeDrumShellSnareL2(crispSnare);
            if (!(((decSnare.drumKind === 1) && (decSnare.wireMixQ10 === 820)))) return false;
            var blocked = false;
            try {
              renderDrumShellSnareL2({ "frameTag": "DRUM_SHELL_CMD", "drumKind": 1, "vowelStart": 0 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderDrumShellSnareL2({ "frameTag": "DRUM_SHELL_CMD", "drumKind": 7 });
            } catch (eDr) {
              blockedRange = (eDr instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            toZ2RailBus: toZ2RailBus,
            renderDrumShellSnareL2: renderDrumShellSnareL2
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderDrumShellSnareL2,
            decode: decodeDrumShellSnareL2,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_bodies);
    })();

    (function registerCartridgeScope_3() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.bronze_cymbal_l2",
        kind: "codec",
        requires: ["dqf.base_plate", "dqf.music_core"],
        pins: { in: "bronze_cymbal_cmd", out: "cymbal_voice_bus" },
        doc: {
          summary: "Layer-2D linear B20 bronze cymbal & hi-hat pair assembly: couples dual/single dqf.base_plate [S26] dispersive cavities for tight closed hi-hat chick, half-open slosh sizzle, 21-inch ride bell/wash, and 18-inch crash whip swell (nonlinearCount == 0).",
          in: "BRONZE_CYMBAL_CMD { frameTag: 'BRONZE_CYMBAL_CMD', articKind: 0..3, freqTenths, nSamples, sampleRate, chokeTau, sizzleQ10, bellPingQ10, gainQ10, saltU32 }",
          out: "CYMBAL_VOICE_BUS { frameTag: 'CYMBAL_VOICE_BUS', railA, railB, articKind, freqTenths, sampleRate, maxLagCorrPermil, tailMaxAbs, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"],
          guards: ["Couple top (sizeQ10=820) and heavier bottom (sizeQ10=910) [S26] bronze plates linearly for hi-hat pair articulations with 0 waveshaping (nonlinearCount === 0).", "Maintain CLASS-11 whistle-free dispersion (maxLagCorrPermil <= 450) across closed hat, slosh hat, ride, and crash voices.", "Reject guitar, vowel, or amp-drive keys at ingress via DQF.assertFrameContract (CLASS-35)."]
        },
        datum: function () { return {"frameTag": "BRONZE_CYMBAL_CMD", "articKind": 2, "freqTenths": 4860, "nSamples": 4096, "sampleRate": 48000, "chokeTau": 2200, "sizzleQ10": 512, "bellPingQ10": 680, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var platePort = ports["dqf.base_plate"];
          var corePort = ports["dqf.music_core"];
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5400000;
          var SCHEMA_CYMBAL_CMD = {"articKind": {"kind": "int", "min": 0, "max": 3}, "freqTenths": {"kind": "int", "min": 1600, "max": 16000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "chokeTau": {"kind": "int", "min": 240, "max": 240000}, "sizzleQ10": {"kind": "int", "min": 0, "max": 1536}, "bellPingQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "sizeQ10": {"kind": "int", "min": 512, "max": 1536}, "swellSamples": {"kind": "int", "min": 1, "max": 24000}, "airDarkenQ10": {"kind": "int", "min": 0, "max": 900}, "clutchSample": {"kind": "int", "min": 0, "max": 960000}, "skipAutocorr": {"kind": "int", "min": 0, "max": 1}};
          var SCHEMA_CYMBAL_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "articKind": {"kind": "int", "min": 0, "max": 3}, "freqTenths": {"kind": "int", "min": 1600, "max": 16000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "chokeTau": {"kind": "int", "min": 240, "max": 240000}, "sizzleQ10": {"kind": "int", "min": 0, "max": 1536}, "bellPingQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "sizeQ10": {"kind": "int", "min": 512, "max": 1536}, "swellSamples": {"kind": "int", "min": 1, "max": 24000}, "airDarkenQ10": {"kind": "int", "min": 0, "max": 900}, "clutchSample": {"kind": "int", "min": 0, "max": 960000}, "skipAutocorr": {"kind": "int", "min": 0, "max": 1}, "maxLagCorrPermil": {"kind": "int", "min": 0, "max": 1000}, "tailMaxAbs": {"kind": "int", "min": 0, "max": 8388607}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L1284 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L1298 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function toZ2RailBus(bodyBus, optWidthQ10) {
            /* @dqf:L1331 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 560 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((bodyBus && bodyBus.railA) ? bodyBus.railA : new Int32Array(0));
            var srcB = ((bodyBus && bodyBus.railB) ? bodyBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function renderBronzeCymbalL2(cmdIn) {
            assertOrbitalPort("dqf.bronze_cymbal_l2", cmdIn, "BRONZE_CYMBAL_CMD", SCHEMA_CYMBAL_CMD);
            /* @dqf:L1348 [| interface] */
            var plateOps = platePort.ops;
            var coreOps = corePort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var articKind = ((cmdIn.articKind === undefined) ? 2 : cmdIn.articKind);
            var defFT = ((articKind <= 1) ? 6400 : ((articKind === 2) ? 4860 : 4120));
            var fT = ((cmdIn.freqTenths === undefined) ? defFT : cmdIn.freqTenths);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var defChokeTau = ((articKind === 0) ? 1500 : ((articKind === 1) ? 11000 : 42000));
            var chokeTau = ((cmdIn.chokeTau === undefined) ? defChokeTau : cmdIn.chokeTau);
            var sizzleQ10 = ((cmdIn.sizzleQ10 === undefined) ? 512 : cmdIn.sizzleQ10);
            var defBell = ((articKind === 2) ? 560 : ((articKind === 3) ? 340 : 280));
            var bellPingQ10 = ((cmdIn.bellPingQ10 === undefined) ? defBell : cmdIn.bellPingQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var defTopSize = ((articKind <= 1) ? 820 : ((articKind === 2) ? 1140 : 1024));
            var topSize = ((cmdIn.sizeQ10 === undefined) ? defTopSize : cmdIn.sizeQ10);
            var defSwell = ((articKind === 3) ? Math.min(480, Math.max(16, cleanZero(Math.trunc((sr) / 110)))) : 8);
            var swellSamples = ((cmdIn.swellSamples === undefined) ? defSwell : cmdIn.swellSamples);
            var airDarkenQ10 = ((cmdIn.airDarkenQ10 === undefined) ? 0 : cmdIn.airDarkenQ10);
            var clutchSample = ((cmdIn.clutchSample === undefined) ? 0 : cmdIn.clutchSample);
            var skipAutocorr = ((cmdIn.skipAutocorr === undefined) ? 0 : cmdIn.skipAutocorr);
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if ((n === 0)) {
              var emptyBus = { "frameTag": "CYMBAL_VOICE_BUS", "railA": railA, "railB": railB, "articKind": articKind, "freqTenths": fT, "sampleRate": sr, "chokeTau": chokeTau, "sizzleQ10": sizzleQ10, "bellPingQ10": bellPingQ10, "gainQ10": gainQ10, "saltU32": saltU32, "maxLagCorrPermil": 0, "tailMaxAbs": 0, "peakInt24": 0, "nonlinearCount": 0 };
              if ((cmdIn.sizeQ10 !== undefined)) {
                emptyBus.sizeQ10 = topSize;
              }
              if ((cmdIn.swellSamples !== undefined)) {
                emptyBus.swellSamples = swellSamples;
              }
              if ((cmdIn.airDarkenQ10 !== undefined)) {
                emptyBus.airDarkenQ10 = airDarkenQ10;
              }
              if ((cmdIn.clutchSample !== undefined)) {
                emptyBus.clutchSample = clutchSample;
              }
              if ((cmdIn.skipAutocorr !== undefined)) {
                emptyBus.skipAutocorr = skipAutocorr;
              }
              return emptyBus;
            }
            var topDecay = ((articKind === 0) ? 15400 : ((articKind === 1) ? 16120 : ((articKind === 2) ? 16310 : 16290)));
            var topPlateCmd = { "frameTag": "BASE_PLATE_CMD", "freqTenths": fT, "nSamples": n, "sampleRate": sr, "sizeQ10": topSize, "decayQ14": topDecay, "stiffnessQ10": ((articKind === 2) ? 560 : 612), "bellGainQ10": bellPingQ10, "stickGainQ10": ((articKind === 3) ? 920 : 720), "gainQ10": ONE_Q10, "saltU32": saltU32 };
            if ((skipAutocorr === 1)) {
              topPlateCmd.skipAutocorr = 1;
            }
            var topPlate = plateOps.renderBasePlate(topPlateCmd);
            var botPlate = null;
            if ((articKind <= 1)) {
              var botSize = ((cmdIn.sizeQ10 === undefined) ? 910 : clampIntV3(cleanZero(Math.trunc(((topSize * 910)) / 820)), 512, 1536));
              var botPlateCmd = { "frameTag": "BASE_PLATE_CMD", "freqTenths": cleanZero(Math.trunc(((fT * 17)) / 16)), "nSamples": n, "sampleRate": sr, "sizeQ10": botSize, "decayQ14": (topDecay - 120), "stiffnessQ10": 580, "bellGainQ10": 220, "stickGainQ10": 640, "gainQ10": ONE_Q10, "saltU32": (((saltU32 ^ 271828183)) >>> 0) };
              if ((skipAutocorr === 1)) {
                botPlateCmd.skipAutocorr = 1;
              }
              botPlate = plateOps.renderBasePlate(botPlateCmd);
            }
            var env20 = ONE_Q20;
            var hpLpA = 0;
            var hpLpB = 0;
            var darkLpA = 0;
            var darkLpB = 0;
            var hpAlphaQ10 = ((articKind <= 1) ? 140 : 48);
            for (var i = 0; i < n; i++) {
              var rawA = topPlate.railA[i];
              var rawB = topPlate.railB[i];
              if (botPlate) {
                rawA = (rawA - truncDivV3((botPlate.railA[i] * sizzleQ10), (ONE_Q10 * 2)));
                rawB = (rawB + truncDivV3((botPlate.railB[i] * sizzleQ10), (ONE_Q10 * 2)));
              }
              hpLpA = (hpLpA + truncDivV3(((rawA - hpLpA) * hpAlphaQ10), ONE_Q10));
              hpLpB = (hpLpB + truncDivV3(((rawB - hpLpB) * hpAlphaQ10), ONE_Q10));
              var airA = (rawA - hpLpA);
              var airB = (rawB - hpLpB);
              if ((airDarkenQ10 > 0)) {
                var darkCut10 = clampIntV3((ONE_Q10 - truncDivV3((airDarkenQ10 * (ONE_Q20 - env20)), ONE_Q20)), 96, ONE_Q10);
                darkLpA = (darkLpA + truncDivV3(((airA - darkLpA) * darkCut10), ONE_Q10));
                darkLpB = (darkLpB + truncDivV3(((airB - darkLpB) * darkCut10), ONE_Q10));
                airA = darkLpA;
                airB = darkLpB;
              }
              var ramp14 = (((swellSamples > 1) && (i < swellSamples)) ? truncDivV3(((i + 1) * ONE_Q14), swellSamples) : ONE_Q14);
              var shapedA = truncDivV3((truncDivV3((airA * env20), ONE_Q20) * ramp14), ONE_Q14);
              var shapedB = truncDivV3((truncDivV3((airB * env20), ONE_Q20) * ramp14), ONE_Q14);
              railA[i] = cleanZero(shapedA);
              railB[i] = cleanZero(shapedB);
              var effTau = (((clutchSample > 0) && (i >= clutchSample)) ? Math.min(chokeTau, 680) : chokeTau);
              env20 = coreOps.stepEnvQ20(env20, effTau);
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var tailStart = Math.max(0, (n - 512));
            var tailMax = measurePeakAbs(railA.subarray(tailStart, n));
            var outCymBus = { "frameTag": "CYMBAL_VOICE_BUS", "railA": railA, "railB": railB, "articKind": articKind, "freqTenths": fT, "sampleRate": sr, "chokeTau": chokeTau, "sizzleQ10": sizzleQ10, "bellPingQ10": bellPingQ10, "gainQ10": gainQ10, "saltU32": saltU32, "maxLagCorrPermil": topPlate.maxLagCorrPermil, "tailMaxAbs": tailMax, "peakInt24": peak, "nonlinearCount": 0 };
            if ((cmdIn.sizeQ10 !== undefined)) {
              outCymBus.sizeQ10 = topSize;
            }
            if ((cmdIn.swellSamples !== undefined)) {
              outCymBus.swellSamples = swellSamples;
            }
            if ((cmdIn.airDarkenQ10 !== undefined)) {
              outCymBus.airDarkenQ10 = airDarkenQ10;
            }
            if ((cmdIn.clutchSample !== undefined)) {
              outCymBus.clutchSample = clutchSample;
            }
            if ((cmdIn.skipAutocorr !== undefined)) {
              outCymBus.skipAutocorr = skipAutocorr;
            }
            return outCymBus;
          }
          function decodeBronzeCymbalL2(busIn) {
            assertOrbitalPort("dqf.bronze_cymbal_l2", busIn, "CYMBAL_VOICE_BUS", SCHEMA_CYMBAL_BUS);
            /* @dqf:L1501 [| interface] */
            var n = busIn.railA.length;
            var outCymCmd = { "frameTag": "BRONZE_CYMBAL_CMD", "articKind": ((busIn.articKind === undefined) ? 2 : busIn.articKind), "freqTenths": ((busIn.freqTenths === undefined) ? 4860 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "chokeTau": ((busIn.chokeTau === undefined) ? 2200 : busIn.chokeTau), "sizzleQ10": ((busIn.sizzleQ10 === undefined) ? 512 : busIn.sizzleQ10), "bellPingQ10": ((busIn.bellPingQ10 === undefined) ? 680 : busIn.bellPingQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
            if ((busIn.sizeQ10 !== undefined)) {
              outCymCmd.sizeQ10 = busIn.sizeQ10;
            }
            if ((busIn.swellSamples !== undefined)) {
              outCymCmd.swellSamples = busIn.swellSamples;
            }
            if ((busIn.airDarkenQ10 !== undefined)) {
              outCymCmd.airDarkenQ10 = busIn.airDarkenQ10;
            }
            if ((busIn.clutchSample !== undefined)) {
              outCymCmd.clutchSample = busIn.clutchSample;
            }
            if ((busIn.skipAutocorr !== undefined)) {
              outCymCmd.skipAutocorr = busIn.skipAutocorr;
            }
            return outCymCmd;
          }
          function verifyCompiledBrick() {
            var closedHat = renderBronzeCymbalL2({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 0, "nSamples": 12000, "chokeTau": 1100 });
            var ride = renderBronzeCymbalL2({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 2, "nSamples": 12000 });
            if (!(((closedHat.nonlinearCount === 0) && (ride.nonlinearCount === 0)))) return false;
            if (!(((closedHat.peakInt24 > 1000000) && (ride.peakInt24 > 1000000)))) return false;
            if (!(((((closedHat.tailMaxAbs * 20) < ride.tailMaxAbs) && (closedHat.maxLagCorrPermil <= 450)) && (ride.maxLagCorrPermil <= 450)))) return false;
            if (!(((decodeBronzeCymbalL2(closedHat).chokeTau === 1100) && (decodeBronzeCymbalL2(ride).articKind === 2)))) return false;
            var optProbe = renderBronzeCymbalL2({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 1, "nSamples": 4096, "sizeQ10": 1280, "swellSamples": 640, "airDarkenQ10": 360, "clutchSample": 2400, "skipAutocorr": 1 });
            var optDec = decodeBronzeCymbalL2(optProbe);
            if (!(((((((optProbe.nonlinearCount === 0) && (optDec.sizeQ10 === 1280)) && (optDec.swellSamples === 640)) && (optDec.airDarkenQ10 === 360)) && (optDec.clutchSample === 2400)) && (optDec.skipAutocorr === 1)))) return false;
            var blocked = false;
            try {
              renderBronzeCymbalL2({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 2, "l12DriveBand": 1 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderBronzeCymbalL2({ "frameTag": "BRONZE_CYMBAL_CMD", "articKind": 8 });
            } catch (eCym) {
              blockedRange = (eCym instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            toZ2RailBus: toZ2RailBus,
            renderBronzeCymbalL2: renderBronzeCymbalL2
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderBronzeCymbalL2,
            decode: decodeBronzeCymbalL2,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_bodies);
    })();

    return DQF;
  }

  install_rosetta_bodies._dqfInstallId = "install_rosetta_bodies";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_bodies);
  }
  if (root && root.DQF) {
    root.DQF.install_rosetta_bodies = install_rosetta_bodies;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_bodies: install_rosetta_bodies };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
