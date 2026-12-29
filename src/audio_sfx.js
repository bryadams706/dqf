/* @dqf-generated-from src/dqf/audio_sfx.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/audio_sfx.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/audio_sfx.cart.dqf
 * Bricks (2): dqf.sfx_cartridge, dqf.ambient_loop
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_audio_sfx(DQF) {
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
        id: "dqf.sfx_cartridge",
        kind: "codec",
        requires: [],
        optional: ["host.pcm_int24", "dqf.prng_weyl"],
        legacyAlias: "sfx",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 10-bit (1024-state) zero-float 48 kHz stereo int24 UI, Board-Game & Timer SFX cartridge with SX1 Chiral16 1-bit self-healing patch codes.",
          in: "{ cueId (or cueIdx 0..15), tonicIdx: 0..7, gainIdx: 0..7 } or 11-bit code (2048..3071)",
          out: "{ pcmL: Int32Array, pcmR: Int32Array, peak, cueId, code11 } & 1-call cached host.pcm_int24 playback",
          rosettaRef: ["KERNEL", "L01", "S20"],
          title: "11-Bit Tactile UI, Board-Game & Timer SFX Cartridge (SX1)",
          l1: "Synthesizes zero-float 48 kHz stereo UI, chess, and wellness cues bounded by {{s20_fir}} and 32x16 lookahead limiting.",
          eq: "code11 = 2048 | cueIdx | (tonicIdx << 4) | (gainIdx << 7)",
          l3: "Seals 1,024 cue/tonic/gain states into SX1 {{ecc_chiral16}} patch strings with 32/32 single-bit self-healing.",
          patch: {"prefix": "SX1", "base": 2048, "span": 1024, "fields": [["cueIdx", 4], ["tonicIdx", 3], ["gainIdx", 3]]},
          guards: ["Keep HELIX_SIN_Q64 identical across bricks (Gate 1), preserve 32x16 block-slope limiter parity (CLASS-04), and keep pcmL[0] === 0."]
        },
        uiSpec: {"socketKind": "audio_fx_shaper", "title": "SX1 Tactile Audio Cue Cartridge", "patchPrefix": "SX1", "controls": [{"key": "cueIdx", "label": "SFX Cue", "kind": "select", "offset": 0, "def": 1, "options": [[0, "Rosewood Tick"], [1, "Rhodes 1:1->3:2 Confirm"], [2, "Chiral16 4:5:6 Heal"], [3, "Tick-3 Guard Thud"], [4, "9:8->3:2 View Glide"], [5, "Staunton Piece Settle"]]}, {"key": "tonicIdx", "label": "Tonic Register", "kind": "range", "offset": 1, "min": 0, "max": 7, "def": 3}, {"key": "gainIdx", "label": "Output Level", "kind": "range", "offset": 2, "min": 0, "max": 7, "def": 5}]},
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var _optRef_pcmPort = null;
          function _getOpt_pcmPort() {
            if (_optRef_pcmPort !== null) return _optRef_pcmPort;
            _optRef_pcmPort = ports.optional("host.pcm_int24");
            return _optRef_pcmPort;
          }
          var pcmPort = {
            get: _getOpt_pcmPort,
            get ops() { var p = _getOpt_pcmPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_pcmPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_pcmPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_pcmPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_pcmPort(); return p ? p.stepRev : null; }
          };
          var _optRef_weylPort = null;
          function _getOpt_weylPort() {
            if (_optRef_weylPort !== null) return _optRef_weylPort;
            _optRef_weylPort = ports.optional("dqf.prng_weyl");
            return _optRef_weylPort;
          }
          var weylPort = {
            get: _getOpt_weylPort,
            get ops() { var p = _getOpt_weylPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_weylPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_weylPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_weylPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_weylPort(); return p ? p.stepRev : null; }
          };
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var HELIX_SIN_Q64 = new Int32Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var TONIC_TENTHS_8 = [2200, 2475, 2640, 2970, 3300, 3520, 3960, 4400];
          var GAIN_BPS_8 = [2800, 3800, 4800, 5800, 6800, 7600, 8400, 9200];
          var CUE_LIBRARY_16 = [{"idx": 0, "id": "ui_tick", "group": "ui", "title": "Tactile Rosewood Tick", "durMs": 24}, {"idx": 1, "id": "ui_confirm", "group": "ui", "title": "Rhodes 1:1->3:2 Confirm", "durMs": 175}, {"idx": 2, "id": "wire_heal", "group": "ui", "title": "Chiral16 4:5:6 Wire Heal", "durMs": 230}, {"idx": 3, "id": "fault_thud", "group": "ui", "title": "Tick-3 135-deg Guard Thud", "durMs": 145}, {"idx": 4, "id": "tab_glide", "group": "ui", "title": "9:8->3:2 View Glide", "durMs": 120}, {"idx": 5, "id": "chess_move", "group": "chess", "title": "Staunton Piece Settle", "durMs": 72}, {"idx": 6, "id": "chess_capture", "group": "chess", "title": "Dual-Piece Capture Snap", "durMs": 95}, {"idx": 7, "id": "chess_castle", "group": "chess", "title": "King+Rook Castle Knock", "durMs": 175}, {"idx": 8, "id": "chess_check", "group": "chess", "title": "3:2->2:1 Bronze Check Bell", "durMs": 195}, {"idx": 9, "id": "chess_victory", "group": "chess", "title": "4:5:6:8 Checkmate Fanfare", "durMs": 490}, {"idx": 10, "id": "chess_defeat", "group": "chess", "title": "15:12:10 Minor Cadence", "durMs": 420}, {"idx": 11, "id": "timer_count", "group": "wellness", "title": "Woodblock Countdown Tick", "durMs": 54}, {"idx": 12, "id": "timer_rest", "group": "wellness", "title": "5:4->1:1 Warm Rest Exhale", "durMs": 260}, {"idx": 13, "id": "timer_complete", "group": "wellness", "title": "4-Step Workout Complete", "durMs": 520}, {"idx": 14, "id": "level_up", "group": "wellness", "title": "Pell (1,1)->(17,12) Climb", "durMs": 360}, {"idx": 15, "id": "coin_pin", "group": "ui", "title": "7:4 Keystone Bell Ping", "durMs": 190}];
          var HEX16_DIGITS = "0123456789ABCDEF";
          var CUE_CACHE = {"map": {}, "keys": []};
          function sin256(step) {
            /* @dqf:L93 [= MESH] */
            var idx = (((cleanZero(Math.trunc(step))) & 255) & 255);
            var q = (((idx) >>> 0) >>> (6));
            var r = (idx & 63);
            if ((q === 0)) {
              return HELIX_SIN_Q64[r];
            }
            if ((q === 1)) {
              return HELIX_SIN_Q64[(64 - r)];
            }
            if ((q === 2)) {
              return (-HELIX_SIN_Q64[r]);
            }
            return (-HELIX_SIN_Q64[(64 - r)]);
          }
          function sin16384(phase14) {
            /* @dqf:L111 [= MESH] */
            var p = (phase14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256(idx);
            var s1 = sin256((idx + 1));
            return (s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64)));
          }
          function stepXorshift32(u32In) {
            /* @dqf:L122 [+ TORQUE] */
            var x = (((u32In) >>> 0) || 2463534242);
            x = (((x ^ (((x) | 0) << (13)))) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (17)))) >>> 0);
            x = (((x ^ (((x) | 0) << (5)))) >>> 0);
            return ((x) >>> 0);
          }
          function computeSfxTag16(u16Payload) {
            /* @dqf:L132 [= MESH] */
            var w = (u16Payload & 65535);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var crc = 32897;
            var bytes = [83, 88, b0, b1];
            for (var i = 0; i < 4; i++) {
              crc = (crc ^ (((bytes[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            var fermat = ((((w * 257) + 19601) % 65537) & 65535);
            return ((crc ^ fermat) & 65535);
          }
          function byteToHex2(bIn) {
            /* @dqf:L154 [= MESH] */
            var b = (bIn & 255);
            return (HEX16_DIGITS.charAt((((b) >>> 0) >>> (4))) + HEX16_DIGITS.charAt((b & 15)));
          }
          function isHex8Ascii(s) {
            /* @dqf:L161 [= MESH] */
            if ((s.length !== 8)) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var c = s.charCodeAt(i);
              var ok = (((c >= 48) && (c <= 57)) || ((c >= 65) && (c <= 70)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function limitStereoInt24(mixL, mixR, gainBpsIn) {
            /* @dqf:L177 [? DAMPER] */
            var n = (mixL ? mixL.length : 0);
            if ((n === 0)) {
              return 0;
            }
            var gBps = clampIntV3((gainBpsIn || 7600), 500, 9800);
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var rawPeak = 0;
            for (var i = 0; i < n; i++) {
              var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
              if ((m > rawPeak)) {
                rawPeak = m;
              }
            }
            if ((rawPeak === 0)) {
              return 0;
            }
            if ((rawPeak <= targetPeak)) {
              return cleanZero(rawPeak);
            }
            var LOOK = 256;
            var HOLD = 680;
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
            var outPeak = 0;
            var total = (n + LOOK);
            for (var t = 0; t < total; t++) {
              var xL = 0;
              var xR = 0;
              var req14 = 16384;
              if ((t < n)) {
                xL = mixL[t];
                xR = mixR[t];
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
                holdLeft = HOLD;
              } else if (((winMin14 <= (gain14 + 32)) && (gain14 < 16384))) {
                holdLeft = HOLD;
              } else if ((holdLeft > 0)) {
                holdLeft -= 1;
              } else if ((gain14 < 16384)) {
                var stepUp = Math.max(1, floorDivPow2V3((16384 - gain14), 2048));
                gain14 = Math.min(winMin14, Math.min(16384, (gain14 + stepUp)));
              }
              if ((outIdx >= 0)) {
                var rIdx = (outIdx & 511);
                var oldReq = ringReq[rIdx];
                var eff14 = ((gain14 <= oldReq) ? gain14 : oldReq);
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
            return cleanZero(outPeak);
          }
          function mixHarmonicNoteInt24(mixL, mixR, startSample, durMs, freqTenths, ampInt24, timbre, panDir) {
            /* @dqf:L292 [= MESH] */
            var nTotal = mixL.length;
            if ((startSample >= nTotal)) {
              return 0;
            }
            var frames = Math.max(64, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var endS = Math.min(nTotal, (startSample + frames));
            var count = (endS - startSample);
            var inc24 = Math.max(16, truncDivV3((freqTenths * 16777216), (SAMPLE_RATE * 10)));
            var ph1 = 0;
            var ph2 = 0;
            var ph3 = 0;
            var phBell = 0;
            var envBody14 = 16384;
            var envTine14 = 16384;
            var bodyMul14 = ((timbre === "bell") ? 16372 : ((timbre === "pluck") ? 16358 : 16375));
            var tineMul14 = ((timbre === "bell") ? 16340 : 16295);
            var haasL = ((panDir > 0) ? 14 : 0);
            var haasR = ((panDir < 0) ? 14 : 0);
            var gL10 = ((panDir > 0) ? 840 : 1024);
            var gR10 = ((panDir < 0) ? 840 : 1024);
            for (var i = 0; i < count; i++) {
              var atk10 = ((i < 24) ? cleanZero(Math.trunc(((i * 1024)) / 24)) : 1024);
              var rel10 = (((count - i) < 160) ? cleanZero(Math.trunc((((count - i) * 1024)) / 160)) : 1024);
              var win10 = floorDivPow2V3((atk10 * rel10), 1024);
              ph1 = ((ph1 + inc24) & 16777215);
              ph2 = ((ph2 + (inc24 * 2)) & 16777215);
              ph3 = ((ph3 + (inc24 * 3)) & 16777215);
              phBell = ((phBell + (inc24 * 7)) & 16777215);
              var s1 = sin16384(((((ph1) >>> 0) >>> (10)) & 16383));
              var s2 = sin16384(((((ph2) >>> 0) >>> (10)) & 16383));
              var s3 = sin16384(((((ph3) >>> 0) >>> (10)) & 16383));
              var sB = sin16384(((((phBell) >>> 0) >>> (10)) & 16383));
              var eBody10 = (((envBody14 - (envBody14 & 15)) / 16) || 0);
              var eTine10 = (((envTine14 - (envTine14 & 15)) / 16) || 0);
              var rawQ10 = 0;
              if ((timbre === "piano")) {
                var bodyPart = floorDivPow2V3((floorDivPow2V3((((s1 * 640) + (s2 * 250)) + (s3 * 110)), 1024) * eBody10), 1024);
                var tinePart = floorDivPow2V3((floorDivPow2V3((sB * 180), 1024) * eTine10), 1024);
                rawQ10 = (bodyPart + tinePart);
              } else if ((timbre === "bell")) {
                var s175 = sin16384((floorDivPow2V3((ph1 * 7), 4096) & 16383));
                var bodyPartB = floorDivPow2V3((floorDivPow2V3(((s1 * 560) + (s175 * 420)), 1024) * eBody10), 1024);
                var tinePartB = floorDivPow2V3((floorDivPow2V3((sB * 240), 1024) * eTine10), 1024);
                rawQ10 = (bodyPartB + tinePartB);
              } else if ((timbre === "pluck")) {
                var bodyPartP = floorDivPow2V3((floorDivPow2V3((((s1 * 520) + (s2 * 340)) + (s3 * 180)), 1024) * eBody10), 1024);
                var tinePartP = floorDivPow2V3((floorDivPow2V3((s3 * 220), 1024) * eTine10), 1024);
                rawQ10 = (bodyPartP + tinePartP);
              } else {
                var fmPhase = (((((ph1) >>> 0) >>> (10)) + floorDivPow2V3((s2 * eTine10), 2048)) & 16383);
                var reed = sin16384(fmPhase);
                var bodyPartR = floorDivPow2V3((floorDivPow2V3(((reed * 720) + (s2 * 190)), 1024) * eBody10), 1024);
                var tinePartR = floorDivPow2V3((floorDivPow2V3((sB * 150), 1024) * eTine10), 1024);
                rawQ10 = (bodyPartR + tinePartR);
              }
              var sample24 = cleanZero(Math.trunc(((floorDivPow2V3((rawQ10 * win10), 1024) * ampInt24)) / 1024));
              var idxL = ((startSample + i) + haasL);
              var idxR = ((startSample + i) + haasR);
              if ((idxL < nTotal)) {
                mixL[idxL] += floorDivPow2V3((sample24 * gL10), 1024);
              }
              if ((idxR < nTotal)) {
                mixR[idxR] += floorDivPow2V3((sample24 * gR10), 1024);
              }
              envBody14 = floorDivPow2V3((envBody14 * bodyMul14), 16384);
              envTine14 = floorDivPow2V3((envTine14 * tineMul14), 16384);
            }
            return count;
          }
          function mixWoodKnockInt24(mixL, mixR, startSample, durMs, pitchHz, snapQ10, ampInt24, rngSeed) {
            /* @dqf:L365 [= MESH] */
            var nTotal = mixL.length;
            if ((startSample >= nTotal)) {
              return 0;
            }
            var frames = Math.max(48, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var endS = Math.min(nTotal, (startSample + frames));
            var count = (endS - startSample);
            var ph24 = 0;
            var bp = 0;
            var lp = 0;
            var feltLp = 0;
            var envSnap14 = 16384;
            var envBody14 = 16384;
            var rng = (((rngSeed) >>> 0) || 1513922103);
            var svfFQ10 = clampIntV3(cleanZero(Math.trunc(((pitchHz * 64)) / 180)), 48, 360);
            for (var i = 0; i < count; i++) {
              var atk10 = ((i < 20) ? cleanZero(Math.trunc(((i * 1024)) / 20)) : 1024);
              var rel10 = (((count - i) < 96) ? cleanZero(Math.trunc((((count - i) * 1024)) / 96)) : 1024);
              rng = stepXorshift32(rng);
              var whiteQ10 = (((((rng) >>> 0) >>> (9)) & 2047) - 1024);
              var hp = ((whiteQ10 - lp) - floorDivPow2V3((340 * bp), 1024));
              bp = clampIntV3((bp + floorDivPow2V3((svfFQ10 * hp), 1024)), (-1536), 1536);
              lp = clampIntV3((lp + floorDivPow2V3((svfFQ10 * bp), 1024)), (-1536), 1536);
              feltLp = (feltLp + floorDivPow2V3((140 * (lp - feltLp)), 1024));
              var eSnap10 = (((envSnap14 - (envSnap14 & 15)) / 16) || 0);
              var eBody10 = (((envBody14 - (envBody14 & 15)) / 16) || 0);
              var fNow = (pitchHz + floorDivPow2V3((pitchHz * eSnap10), 1024));
              ph24 = ((ph24 + truncDivV3((fNow * 16777216), SAMPLE_RATE)) & 16777215);
              var bodySin = sin16384(((((ph24) >>> 0) >>> (10)) & 16383));
              var mode2Sin = sin16384(((((ph24) >>> 0) >>> (9)) & 16383));
              var woodModal = floorDivPow2V3((floorDivPow2V3(((bodySin * 620) + (mode2Sin * 260)), 1024) * eBody10), 1024);
              var malletClick = floorDivPow2V3((floorDivPow2V3(((feltLp * 640) + (bp * snapQ10)), 1024) * eSnap10), 1024);
              var rawQ10 = floorDivPow2V3((floorDivPow2V3(((woodModal + malletClick) * atk10), 1024) * rel10), 1024);
              var sample24 = cleanZero(Math.trunc(((rawQ10 * ampInt24)) / 1024));
              mixL[(startSample + i)] += sample24;
              mixR[(startSample + i)] += sample24;
              envSnap14 = floorDivPow2V3((envSnap14 * 16120), 16384);
              envBody14 = floorDivPow2V3((envBody14 * 16292), 16384);
            }
            return count;
          }
          function resolveCueIdx(idOrIdx) {
            /* @dqf:L410 [= MESH] */
            if (((typeof (idOrIdx)) === "number")) {
              return clampIntV3(idOrIdx, 0, 15);
            }
            var s = String((idOrIdx || "ui_tick")).trim().toLowerCase();
            for (var i = 0; i < CUE_LIBRARY_16.length; i++) {
              if ((CUE_LIBRARY_16[i].id === s)) {
                return i;
              }
            }
            return 0;
          }
          function encodeSfx11(specIn) {
            /* @dqf:L425 [| interface] */
            if (((((typeof (specIn)) === "number") && (specIn >= 2048)) && (specIn < 3072))) {
              return cleanZero(cleanZero(Math.trunc(specIn)));
            }
            var s = ((((typeof (specIn)) === "string") || ((typeof (specIn)) === "number")) ? { "cueId": specIn } : (specIn || Object.create(null)));
            var cIdx = ((s.cueIdx !== undefined) ? clampIntV3(s.cueIdx, 0, 15) : resolveCueIdx(s.cueId));
            var tIdx = clampIntV3(((s.tonicIdx !== undefined) ? s.tonicIdx : 2), 0, 7);
            var gIdx = clampIntV3(((s.gainIdx !== undefined) ? s.gainIdx : 5), 0, 7);
            return cleanZero((((2048 | cIdx) | (((tIdx) | 0) << (4))) | (((gIdx) | 0) << (7))));
          }
          function decodeSfx11(codeIn) {
            /* @dqf:L440 [| interface] */
            var w = cleanZero(Math.trunc((codeIn || 0)));
            if (((w < 2048) || (w >= 3072))) {
              throw new RangeError(("dqf.sfx_cartridge: invalid 11-bit descriptor " + w));
            }
            var cIdx = (w & 15);
            var tIdx = ((((w) >>> 0) >>> (4)) & 7);
            var gIdx = ((((w) >>> 0) >>> (7)) & 7);
            return { "code": w, "cueIdx": cIdx, "cueId": CUE_LIBRARY_16[cIdx].id, "title": CUE_LIBRARY_16[cIdx].title, "tonicIdx": tIdx, "tonicTenths": TONIC_TENTHS_8[tIdx], "gainIdx": gIdx, "gainBps": GAIN_BPS_8[gIdx] };
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L462 [= MESH] */
            var code11 = (((((typeof (specOrCode)) === "number") && (specOrCode >= 2048)) && (specOrCode < 3072)) ? cleanZero(Math.trunc(specOrCode)) : encodeSfx11(specOrCode));
            var tag16 = computeSfxTag16(code11);
            return (((("SX1" + byteToHex2(((((code11) >>> 0) >>> (8)) & 255))) + byteToHex2((code11 & 255))) + byteToHex2(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2((tag16 & 255)));
          }
          function trySfxBytes(arr) {
            /* @dqf:L476 [= MESH] */
            var code = (((((arr[0]) | 0) << (8)) | arr[1]) & 65535);
            var tag = (((((arr[2]) | 0) << (8)) | arr[3]) & 65535);
            if ((((code >= 2048) && (code < 3072)) && (computeSfxTag16(code) === tag))) {
              return code;
            }
            return (-1);
          }
          function unpackAndHealPatchHex(hexIn) {
            /* @dqf:L487 [| interface] */
            var raw = String((hexIn || "")).trim().toUpperCase();
            if ((((raw.length !== 11) || (raw.slice(0, 3) !== "SX1")) || (!isHex8Ascii(raw.slice(3))))) {
              throw new Error("dqf.sfx_cartridge: expected 11-char SX1xxxxxxxx hex code.");
            }
            var bytes = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              bytes[i] = parseInt(raw.slice((3 + (i * 2)), (5 + (i * 2))), 16);
            }
            var direct = trySfxBytes(bytes);
            if ((direct >= 0)) {
              var decD = decodeSfx11(direct);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": direct, "code11": direct, "spec": decD, "decoded": decD, "hex": packPatchHex(direct) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(4);
              for (var bi = 0; bi < 4; bi++) {
                mut[bi] = bytes[bi];
              }
              var byteOff = (((bit) >>> 0) >>> (3));
              mut[byteOff] = (mut[byteOff] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var healed = trySfxBytes(mut);
              if ((healed >= 0)) {
                var decH = decodeSfx11(healed);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": healed, "code11": healed, "spec": decH, "decoded": decH, "hex": packPatchHex(healed) };
              }
            }
            throw new Error(("dqf.sfx_cartridge: uncorrectable multi-bit fault in " + raw));
          }
          function decodeSfxOrHex(codeOrHex) {
            /* @dqf:L541 [| interface] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeSfx11(codeOrHex);
          }
          function msToSamples(ms) {
            /* @dqf:L550 [= MESH] */
            return cleanZero(Math.trunc(((SAMPLE_RATE * ms)) / 1000));
          }
          function renderCueInt24(cueOrSpec, optOverrides) {
            /* @dqf:L556 [| interface] */
            var code11 = 0;
            if (((((typeof (cueOrSpec)) === "number") && (cueOrSpec >= 2048)) && (cueOrSpec < 3072))) {
              code11 = cleanZero(Math.trunc(cueOrSpec));
            } else if (optOverrides) {
              code11 = encodeSfx11({ "cueId": ((cueOrSpec && (cueOrSpec.cueId !== undefined)) ? cueOrSpec.cueId : cueOrSpec), "tonicIdx": ((optOverrides.tonicIdx !== undefined) ? optOverrides.tonicIdx : (cueOrSpec && cueOrSpec.tonicIdx)), "gainIdx": ((optOverrides.gainIdx !== undefined) ? optOverrides.gainIdx : (cueOrSpec && cueOrSpec.gainIdx)) });
            } else {
              code11 = encodeSfx11(cueOrSpec);
            }
            if (Object.prototype.hasOwnProperty.call(CUE_CACHE.map, code11)) {
              return CUE_CACHE.map[code11];
            }
            var dec = decodeSfx11(code11);
            var meta = CUE_LIBRARY_16[dec.cueIdx];
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * meta.durMs)) / 1000)));
            var mixL = new Int32Array(nSamples);
            var mixR = new Int32Array(nSamples);
            var f0 = (dec.tonicTenths * 2);
            if ((dec.cueIdx === 0)) {
              mixWoodKnockInt24(mixL, mixR, 0, 22, 640, 240, 4800000, 1779033703);
            } else if ((dec.cueIdx === 1)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 130, f0, 4200000, "rhodes", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(48), 125, cleanZero(Math.trunc(((f0 * 3)) / 2)), 4600000, "rhodes", 1);
            } else if ((dec.cueIdx === 2)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 150, f0, 3800000, "bell", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(42), 150, cleanZero(Math.trunc(((f0 * 5)) / 4)), 4000000, "bell", 0);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(84), 145, cleanZero(Math.trunc(((f0 * 3)) / 2)), 4400000, "bell", 1);
            } else if ((dec.cueIdx === 3)) {
              mixWoodKnockInt24(mixL, mixR, 0, 75, 135, 140, 5200000, 3144134277);
              mixHarmonicNoteInt24(mixL, mixR, 0, 135, cleanZero(Math.trunc(((dec.tonicTenths * 16)) / 15)), 3400000, "rhodes", 0);
            } else if ((dec.cueIdx === 4)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 80, cleanZero(Math.trunc(((f0 * 9)) / 8)), 3400000, "pluck", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(32), 85, cleanZero(Math.trunc(((f0 * 3)) / 2)), 3800000, "pluck", 1);
            } else if ((dec.cueIdx === 5)) {
              mixWoodKnockInt24(mixL, mixR, 0, 68, 210, 220, 5600000, 1013904242);
            } else if ((dec.cueIdx === 6)) {
              mixWoodKnockInt24(mixL, mixR, 0, 42, 420, 380, 5200000, 2773480762);
              mixWoodKnockInt24(mixL, mixR, msToSamples(14), 78, 165, 240, 6000000, 1359893119);
            } else if ((dec.cueIdx === 7)) {
              mixWoodKnockInt24(mixL, mixR, 0, 64, 198, 210, 5400000, 1013904242);
              mixWoodKnockInt24(mixL, mixR, msToSamples(82), 68, 236, 250, 5600000, 2600822924);
            } else if ((dec.cueIdx === 8)) {
              mixWoodKnockInt24(mixL, mixR, 0, 45, 310, 260, 3600000, 1779033703);
              mixHarmonicNoteInt24(mixL, mixR, 0, 140, cleanZero(Math.trunc(((f0 * 3)) / 2)), 4200000, "bell", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(46), 145, (f0 * 2), 4600000, "bell", 1);
            } else if ((dec.cueIdx === 9)) {
              var cBase = dec.tonicTenths;
              mixHarmonicNoteInt24(mixL, mixR, 0, 440, cBase, 3800000, "piano", 0);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(55), 410, cleanZero(Math.trunc(((cBase * 5)) / 4)), 3800000, "rhodes", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(110), 370, cleanZero(Math.trunc(((cBase * 3)) / 2)), 4100000, "rhodes", 1);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(165), 320, (cBase * 2), 4600000, "piano", 0);
            } else if ((dec.cueIdx === 10)) {
              var mBase = dec.tonicTenths;
              mixHarmonicNoteInt24(mixL, mixR, 0, 240, cleanZero(Math.trunc(((mBase * 3)) / 2)), 3600000, "rhodes", 1);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(95), 260, cleanZero(Math.trunc(((mBase * 6)) / 5)), 3800000, "rhodes", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(190), 225, mBase, 4200000, "piano", 0);
            } else if ((dec.cueIdx === 11)) {
              mixWoodKnockInt24(mixL, mixR, 0, 46, 520, 180, 4600000, 950546653);
              mixHarmonicNoteInt24(mixL, mixR, 0, 48, 8800, 2600000, "pluck", 0);
            } else if ((dec.cueIdx === 12)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 170, cleanZero(Math.trunc(((f0 * 5)) / 4)), 3800000, "rhodes", 1);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(80), 175, f0, 4000000, "rhodes", (-1));
            } else if ((dec.cueIdx === 13)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 360, f0, 3600000, "rhodes", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(75), 340, cleanZero(Math.trunc(((f0 * 5)) / 4)), 3800000, "rhodes", 1);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(150), 310, cleanZero(Math.trunc(((f0 * 3)) / 2)), 4000000, "rhodes", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(225), 290, (f0 * 2), 4500000, "bell", 1);
            } else if ((dec.cueIdx === 14)) {
              mixHarmonicNoteInt24(mixL, mixR, 0, 180, f0, 3500000, "pluck", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(55), 180, cleanZero(Math.trunc(((f0 * 7)) / 5)), 3700000, "pluck", 1);
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(110), 180, cleanZero(Math.trunc(((f0 * 3)) / 2)), 3900000, "bell", (-1));
              mixHarmonicNoteInt24(mixL, mixR, msToSamples(165), 190, (f0 * 2), 4300000, "bell", 1);
            } else {
              mixHarmonicNoteInt24(mixL, mixR, 0, 185, cleanZero(Math.trunc(((f0 * 7)) / 4)), 4400000, "bell", 0);
            }
            var pk = limitStereoInt24(mixL, mixR, dec.gainBps);
            var built = { "code11": code11, "cueId": dec.cueId, "title": dec.title, "sampleRate": SAMPLE_RATE, "pcmL": mixL, "pcmR": mixR, "peak": pk };
            if ((CUE_CACHE.keys.length >= 32)) {
              var oldK = CUE_CACHE.keys.shift();
              (delete (CUE_CACHE.map)[oldK]);
            }
            CUE_CACHE.keys.push(code11);
            CUE_CACHE.map[code11] = built;
            return built;
          }
          function playCue(cueOrSpec, optOverrides) {
            /* @dqf:L656 [| interface] */
            var pcmOps = pcmPort.ops;
            var rendered = renderCueInt24(cueOrSpec, optOverrides);
            if (((!pcmOps) || ((typeof (pcmOps.playInt24)) !== "function"))) {
              return { "played": false, "cueId": rendered.cueId, "peak": rendered.peak };
            }
            var ok = pcmOps.playInt24(rendered.pcmL, rendered.pcmR, SAMPLE_RATE);
            return { "played": Boolean(ok), "cueId": rendered.cueId, "peak": rendered.peak, "code11": rendered.code11 };
          }
          function stopAll(dummy) {
            /* @dqf:L668 [| interface] */
            var pcmOps = pcmPort.ops;
            if ((pcmOps && ((typeof (pcmOps.stopAll)) === "function"))) {
              return pcmOps.stopAll();
            }
            return false;
          }
          function verifyCompiledBrick() {
            var total = 0;
            for (var c = 0; c < 16; c++) {
              for (var t = 0; t < 8; t++) {
                for (var g = 0; g < 8; g++) {
                  var w = encodeSfx11({ "cueIdx": c, "tonicIdx": t, "gainIdx": g });
                  var d = decodeSfx11(w);
                  if (!((((d.cueIdx === c) && (d.tonicIdx === t)) && (d.gainIdx === g)))) return false;
                  total += 1;
                }
              }
            }
            if (!((total === 1024))) return false;
            var sxHex = packPatchHex({ "cueId": "chess_victory", "tonicIdx": 2, "gainIdx": 5 });
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = parseInt(sxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(4);
              for (var mj = 0; mj < 4; mj++) {
                mut[mj] = raw[mj];
              }
              var bo = (((bit) >>> 0) >>> (3));
              mut[bo] = (mut[bo] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("SX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!(((healed.healedBit === bit) && (healed.hex === sxHex)))) return false;
            }
            for (var k = 0; k < 16; k++) {
              var ren = renderCueInt24({ "cueIdx": k, "tonicIdx": 2, "gainIdx": 5 });
              if (!(((((ren.pcmL.length > 0) && (ren.pcmL[0] === 0)) && (ren.peak > 500000)) && (ren.peak < INT24_MAX)))) return false;
            }
            return true;
          }
          var _opsObj = {
            SAMPLE_RATE: SAMPLE_RATE,
            INT24_MAX: INT24_MAX,
            TONIC_TENTHS_8: TONIC_TENTHS_8,
            GAIN_BPS_8: GAIN_BPS_8,
            CUE_LIBRARY_16: CUE_LIBRARY_16,
            limitStereoInt24: limitStereoInt24,
            mixHarmonicNoteInt24: mixHarmonicNoteInt24,
            mixWoodKnockInt24: mixWoodKnockInt24,
            encodeSfx11: encodeSfx11,
            decodeSfx11: decodeSfx11,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            renderCueInt24: renderCueInt24,
            playCue: playCue,
            stopAll: stopAll
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeSfx11,
            decode: decodeSfxOrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_audio_sfx);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.ambient_loop",
        kind: "codec",
        requires: ["dqf.sfx_cartridge"],
        optional: ["host.pcm_int24"],
        legacyAlias: "ambient",
        pins: { in: "ambient_spec", out: "ambient_code" },
        doc: {
          summary: "Bijective 7-bit (128-state) zero-storage generative Just-Intonation background music loop cartridge for games, timers & studios.",
          in: "{ moodId (or moodIdx 0..3), tempoIdx: 0..3, tonicIdx: 0..3, pulseOn: bool } or 8-bit code (256..383)",
          out: "Seamless zero-crossing 4-bar 48 kHz stereo int24 ambient loop & repeatable timer/AudioBuffer transport",
          rosettaRef: ["KERNEL", "L01", "S20"],
          guards: ["Ensure loop boundaries cross fade to 0 at sample 0 and n-1 and clear active loop timers inside cartridge destroy/teardown."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var sfxPort = ports["dqf.sfx_cartridge"];
          var _optRef_pcmPort = null;
          function _getOpt_pcmPort() {
            if (_optRef_pcmPort !== null) return _optRef_pcmPort;
            _optRef_pcmPort = ports.optional("host.pcm_int24");
            return _optRef_pcmPort;
          }
          var pcmPort = {
            get: _getOpt_pcmPort,
            get ops() { var p = _getOpt_pcmPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_pcmPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_pcmPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_pcmPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_pcmPort(); return p ? p.stepRev : null; }
          };
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var MOOD_LIBRARY_4 = [{"idx": 0, "id": "calm_focus", "title": "Calm Focus (Rhodes I-vi-IV-V)", "timbre": "rhodes", "chords": [[1, 1, 5, 4, 3, 2], [5, 6, 1, 1, 5, 4], [4, 3, 5, 3, 2, 1], [3, 2, 15, 8, 9, 4]]}, {"idx": 1, "id": "zen_garden", "title": "Zen Garden (L01 Pentatonic Pluck)", "timbre": "pluck", "chords": [[1, 1, 9, 8, 3, 2], [5, 4, 3, 2, 5, 3], [4, 3, 3, 2, 2, 1], [3, 2, 5, 3, 9, 4]]}, {"idx": 2, "id": "tactical_pulse", "title": "Tactical Pulse (Chess / Solver i-bVI-bIII-bVII)", "timbre": "rhodes", "chords": [[1, 1, 6, 5, 3, 2], [4, 5, 1, 1, 6, 5], [6, 5, 3, 2, 9, 5], [9, 10, 9, 8, 27, 20]]}, {"idx": 3, "id": "orbital_drift", "title": "Orbital Drift (Septimal 7:4 Keystone Bell)", "timbre": "bell", "chords": [[1, 1, 7, 6, 3, 2], [4, 3, 3, 2, 7, 4], [3, 2, 7, 4, 9, 4], [7, 6, 7, 5, 7, 4]]}];
          var LOOP_STEP_MS_4 = [340, 280, 230, 190];
          var LOOP_TONICS_4 = [1980, 2200, 2640, 2970];
          var LOOP_STATE = {"active": false};
          function resolveMoodIdx(idOrIdx) {
            /* @dqf:L776 [= MESH] */
            if (((typeof (idOrIdx)) === "number")) {
              return clampIntV3(idOrIdx, 0, 3);
            }
            var s = String((idOrIdx || "calm_focus")).trim().toLowerCase();
            for (var i = 0; i < MOOD_LIBRARY_4.length; i++) {
              if ((MOOD_LIBRARY_4[i].id === s)) {
                return i;
              }
            }
            return 0;
          }
          function encodeAmbient8(specIn) {
            /* @dqf:L791 [| interface] */
            if (((((typeof (specIn)) === "number") && (specIn >= 256)) && (specIn < 384))) {
              return cleanZero(cleanZero(Math.trunc(specIn)));
            }
            var s = ((((typeof (specIn)) === "string") || ((typeof (specIn)) === "number")) ? { "moodId": specIn } : (specIn || Object.create(null)));
            var mIdx = ((s.moodIdx !== undefined) ? clampIntV3(s.moodIdx, 0, 3) : resolveMoodIdx(s.moodId));
            var tpIdx = clampIntV3(((s.tempoIdx !== undefined) ? s.tempoIdx : 1), 0, 3);
            var tnIdx = clampIntV3(((s.tonicIdx !== undefined) ? s.tonicIdx : 2), 0, 3);
            var pulse = (s.pulseOn ? 1 : 0);
            return cleanZero(((((256 | mIdx) | (((tpIdx) | 0) << (2))) | (((tnIdx) | 0) << (4))) | (((pulse) | 0) << (6))));
          }
          function decodeAmbient8(codeIn) {
            /* @dqf:L807 [| interface] */
            var w = cleanZero(Math.trunc((codeIn || 0)));
            if (((w < 256) || (w >= 384))) {
              throw new RangeError(("dqf.ambient_loop: invalid 8-bit descriptor " + w));
            }
            var mIdx = (w & 3);
            var tpIdx = ((((w) >>> 0) >>> (2)) & 3);
            var tnIdx = ((((w) >>> 0) >>> (4)) & 3);
            var pulse = (((((w) >>> 0) >>> (6)) & 1) === 1);
            return { "moodIdx": mIdx, "moodId": MOOD_LIBRARY_4[mIdx].id, "title": MOOD_LIBRARY_4[mIdx].title, "tempoIdx": tpIdx, "stepMs": LOOP_STEP_MS_4[tpIdx], "tonicIdx": tnIdx, "tonicTenths": LOOP_TONICS_4[tnIdx], "pulseOn": pulse };
          }
          function renderLoopInt24(moodOrSpec, optBars) {
            /* @dqf:L830 [| interface] */
            var sfxOps = sfxPort.ops;
            var code8 = (((((typeof (moodOrSpec)) === "number") && (moodOrSpec >= 256)) && (moodOrSpec < 384)) ? cleanZero(Math.trunc(moodOrSpec)) : encodeAmbient8(moodOrSpec));
            var dec = decodeAmbient8(code8);
            var mood = MOOD_LIBRARY_4[dec.moodIdx];
            var bars = clampIntV3((optBars || 4), 1, 8);
            var stepsPerBar = 4;
            var totalSteps = (bars * stepsPerBar);
            var durMs = (totalSteps * dec.stepMs);
            var totalSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var stepSamples = cleanZero(Math.trunc(((SAMPLE_RATE * dec.stepMs)) / 1000));
            var mixL = new Int32Array(totalSamples);
            var mixR = new Int32Array(totalSamples);
            for (var b = 0; b < bars; b++) {
              var ch = mood.chords[(b & 3)];
              var barStart = ((b * stepsPerBar) * stepSamples);
              var fRoot = truncDivV3((dec.tonicTenths * ch[0]), ch[1]);
              var fThird = truncDivV3((dec.tonicTenths * ch[2]), ch[3]);
              var fFifth = truncDivV3((dec.tonicTenths * ch[4]), ch[5]);
              sfxOps.mixHarmonicNoteInt24(mixL, mixR, barStart, (dec.stepMs * 4), fRoot, 2400000, mood.timbre, 0);
              sfxOps.mixHarmonicNoteInt24(mixL, mixR, (barStart + stepSamples), (dec.stepMs * 3), fThird, 2100000, mood.timbre, (-1));
              sfxOps.mixHarmonicNoteInt24(mixL, mixR, (barStart + (stepSamples * 2)), (dec.stepMs * 2), fFifth, 2200000, mood.timbre, 1);
              sfxOps.mixHarmonicNoteInt24(mixL, mixR, (barStart + (stepSamples * 3)), dec.stepMs, (fThird * 2), 1700000, mood.timbre, 0);
              if ((dec.pulseOn || (dec.moodIdx === 2))) {
                sfxOps.mixWoodKnockInt24(mixL, mixR, barStart, 38, 170, 140, 2100000, (1513922103 + (b * 73)));
                sfxOps.mixWoodKnockInt24(mixL, mixR, (barStart + (stepSamples * 2)), 28, 380, 170, 1500000, (2654435769 + (b * 37)));
              }
            }
            var fadeN = Math.min(192, cleanZero(Math.trunc((totalSamples) / 8)));
            for (var f = 0; f < fadeN; f++) {
              var w10 = truncDivV3((f * 1024), fadeN);
              mixL[f] = floorDivPow2V3((mixL[f] * w10), 1024);
              mixR[f] = floorDivPow2V3((mixR[f] * w10), 1024);
              var eIdx = ((totalSamples - 1) - f);
              mixL[eIdx] = floorDivPow2V3((mixL[eIdx] * w10), 1024);
              mixR[eIdx] = floorDivPow2V3((mixR[eIdx] * w10), 1024);
            }
            var pk = sfxOps.limitStereoInt24(mixL, mixR, 5800);
            return { "code8": code8, "moodId": dec.moodId, "title": dec.title, "durMs": durMs, "sampleRate": SAMPLE_RATE, "pcmL": mixL, "pcmR": mixR, "peak": pk };
          }
          function stopLoop(dummy) {
            /* @dqf:L884 [| interface] */
            LOOP_STATE.active = false;
            var pcmOps = pcmPort.ops;
            if ((pcmOps && ((typeof (pcmOps.stopAll)) === "function"))) {
              pcmOps.stopAll();
            }
            return true;
          }
          function playLoop(moodOrSpec, optRepeat) {
            /* @dqf:L895 [| interface] */
            stopLoop(0);
            var pcmOps = pcmPort.ops;
            var clip = renderLoopInt24(moodOrSpec, 4);
            if (((!pcmOps) || ((typeof (pcmOps.playInt24)) !== "function"))) {
              return { "playing": false, "moodId": clip.moodId, "durMs": clip.durMs };
            }
            var repeatOn = Boolean(optRepeat);
            LOOP_STATE.active = repeatOn;
            var started = pcmOps.playInt24(clip.pcmL, clip.pcmR, SAMPLE_RATE, null, repeatOn);
            if ((!started)) {
              LOOP_STATE.active = false;
              return { "playing": false, "moodId": clip.moodId, "durMs": clip.durMs };
            }
            return { "playing": true, "moodId": clip.moodId, "title": clip.title, "durMs": clip.durMs, "repeat": repeatOn };
          }
          function isPlaying(dummy) {
            /* @dqf:L914 [= MESH] */
            return Boolean(LOOP_STATE.active);
          }
          function verifyCompiledBrick() {
            var count = 0;
            for (var m = 0; m < 4; m++) {
              for (var tp = 0; tp < 4; tp++) {
                for (var tn = 0; tn < 4; tn++) {
                  for (var p = 0; p < 2; p++) {
                    var c = encodeAmbient8({ "moodIdx": m, "tempoIdx": tp, "tonicIdx": tn, "pulseOn": (p === 1) });
                    var d = decodeAmbient8(c);
                    if (!(((((d.moodIdx === m) && (d.tempoIdx === tp)) && (d.tonicIdx === tn)) && (d.pulseOn === (p === 1))))) return false;
                    count += 1;
                  }
                }
              }
            }
            if (!((count === 128))) return false;
            var lp = renderLoopInt24({ "moodId": "tactical_pulse", "tempoIdx": 2, "pulseOn": true }, 2);
            if (!((((lp.pcmL.length > 0) && (lp.pcmL[0] === 0)) && (lp.pcmL[(lp.pcmL.length - 1)] === 0)))) return false;
            if (!(((lp.peak > 500000) && (lp.peak < INT24_MAX)))) return false;
            return true;
          }
          var _opsObj = {
            MOOD_LIBRARY_4: MOOD_LIBRARY_4,
            encodeAmbient8: encodeAmbient8,
            decodeAmbient8: decodeAmbient8,
            renderLoopInt24: renderLoopInt24,
            stopLoop: stopLoop,
            playLoop: playLoop,
            isPlaying: isPlaying
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeAmbient8,
            decode: decodeAmbient8,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_audio_sfx);
    })();

    return DQF;
  }

  install_audio_sfx._dqfInstallId = "install_audio_sfx";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_audio_sfx);
  }
  if (root && root.DQF) {
    root.DQF.install_audio_sfx = install_audio_sfx;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_audio_sfx: install_audio_sfx };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
