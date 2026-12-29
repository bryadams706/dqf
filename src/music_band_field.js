/* @dqf-generated-from src/dqf/music_band_field.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_band_field.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_band_field.cart.dqf
 * Bricks (2): dqf.orbital_band_field, dqf.macro_song_form
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_band_field(DQF) {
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
        id: "dqf.orbital_band_field",
        kind: "duplex",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl"],
        legacyAlias: "orbitalBandField",
        pins: { in: "band_bar_frame", out: "band_bar_frame" },
        doc: {
          summary: "Unified Z[sqrt(2)] Song Tension Orbit (L_rad) & L01 4-Tap Band Counterpoint Field ([5858, 2426, 1005, 711] bps): couples Drums/SVT, Guitar 1 Left, Galois-Conjugate Guitar 2 Right, Chorus Crash-Riding, 3-Stage Band Outro, and Chord-Consonance Phaser Gating.",
          in: "Z[sqrt(2)] seed coordinate [a, b] or compiled song phrase list + chord stages",
          out: "Coupled per-bar L_rad orbital field, Guitar 2 Right counterpoint events, unison outro stabs, and 64-frame phaser consonance gate map",
          rosettaRef: ["KERNEL", "L01", "L02", "L12"],
          specRef: "PROC-02",
          guards: ["Conserve exact L01 4-tap band unity budget: 5858 + 2426 + 1005 + 711 === 10000 bps.", "Enforce CLASS-12 zero-semitone-rub check across all Guitar 2 Right conjugate voicings.", "Gate phaser wet mix strictly to 0 across dissonant intervals and 1-pulse palm-chug runs."]
        },
        datum: function () { return [24, 17]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var CEIL_SQ53 = 94906265;
          var L01_BAND_UNITY_4 = [5858, 2426, 1005, 711];
          var OUTRO_ARCHETYPES_6 = ["unison_ritard_stabs", "riff_breakdown_choke", "quiet_clean_deconstruct", "double_time_drum_flurry", "descending_cadence_walk", "pedal_drone_fade"];
          var OUTRO_ARCHETYPES_9 = ["chamber_cello_fade", "organ_tube_letring", "quiet_clean_deconstruct", "riff_breakdown_choke", "descending_cadence_walk", "bass_groove_stripdown", "pedal_drone_fade", "double_time_drum_flurry", "unison_ritard_stabs"];
          var INTRO_ARCHETYPES_6 = ["lone_motif_flam_slam", "clean_strum_hat_pocket", "picked_bass_hat_build", "clean_palm_pluck_pickup", "octave_dyad_halftime_drop", "cold_open_riff_hook"];
          function gcdInt(aIn, bIn) {
            /* @dqf:L27 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.orbital_band_field: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatio(numIn, denIn) {
            /* @dqf:L39 [= MESH] */
            var num = Math.abs(cleanZero(Math.trunc(numIn)));
            var den = Math.abs(cleanZero(Math.trunc(denIn)));
            if (((num === 0) || (den === 0))) {
              return [0, 1];
            }
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((num < den)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.orbital_band_field: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              num = (num * 2);
            }
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.orbital_band_field: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              den = (den * 2);
            }
            var g = gcdInt(num, den);
            return [truncDivV3(num, g), truncDivV3(den, g)];
          }
          function centsTenthsFromRatio(numIn, denIn) {
            /* @dqf:L56 [= MESH] */
            var f = foldOctaveRatio(numIn, denIn);
            if (((f[0] === 0) || (f[0] === f[1]))) {
              return 0;
            }
            var x = truncDivV3((f[0] * 65536), f[1]);
            var bits = 0;
            for (var k = 0; k < 14; k++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              bits = (((bits) | 0) << (1));
              if ((x >= 131072)) {
                x = (((x) | 0) >> (1));
                bits = (bits | 1);
              }
            }
            return cleanZero(Math.trunc((((bits * 12000) + 8192)) / 16384));
          }
          function circCentsDist(a, b) {
            /* @dqf:L75 [= MESH] */
            var d = (Math.abs((cleanZero(Math.trunc(a)) - cleanZero(Math.trunc(b)))) % 12000);
            return ((d > 6000) ? (12000 - d) : d);
          }
          function isConsonantIntervalTenths(d) {
            /* @dqf:L81 [= MESH] */
            return (((d <= 360) || ((d >= 2620) && (d <= 4260))) || ((d >= 4680) && (d <= 5320)));
          }
          function hasHarshSemitoneRub(candTenths, refTenthsArr) {
            /* @dqf:L86 [= MESH] */
            if ((!Array.isArray(refTenthsArr))) {
              return false;
            }
            for (var i = 0; i < refTenthsArr.length; i++) {
              var rF = refTenthsArr[i];
              if (((!rF) || (rF <= 0))) {
                continue;
              }
              var ct = centsTenthsFromRatio(candTenths, rF);
              var dist = (Math.abs(ct) % 12000);
              if ((dist > 6000)) {
                dist = (12000 - dist);
              }
              if (((dist >= 150) && (dist <= 1350))) {
                return true;
              }
            }
            return false;
          }
          function hashAsciiSaltU32(strIn) {
            /* @dqf:L108 [= MESH] */
            var s = String((strIn || ""));
            var h = 2166136261;
            for (var i = 0; i < s.length; i++) {
              h = ((Math.imul((h ^ s.charCodeAt(i)), 16777619)) >>> 0);
            }
            return ((h) >>> 0);
          }
          function getOutroWalkdownPulses(barLenIn, timeSigIn) {
            /* @dqf:L118 [= MESH] */
            var len = Math.max(4, cleanZero(Math.trunc((barLenIn || 8))));
            var ts = String((timeSigIn || "4_4"));
            if (((ts === "12_8") && (len >= 12))) {
              return [0, 3, 6, 9];
            }
            if (((ts === "5_4") && (len >= 10))) {
              return [0, 3, 6, 8];
            }
            if (((ts === "7_8") && (len >= 7))) {
              return [0, 2, 4, 6];
            }
            if ((((ts === "6_8") || (ts === "3_4")) && (len >= 6))) {
              return [0, 2, 4];
            }
            if ((len >= 8)) {
              return [0, 2, 4, 6];
            }
            return [0, Math.max(1, cleanZero(Math.trunc((len) / 2)))];
          }
          function getOutroChugChokePulses(barLenIn) {
            /* @dqf:L140 [= MESH] */
            var len = Math.max(4, cleanZero(Math.trunc((barLenIn || 8))));
            if ((len >= 10)) {
              return { "chugs": [0, 1, 3, 4, 6], "chokePulse": 8 };
            }
            if ((len >= 8)) {
              return { "chugs": [0, 1, 3, 4], "chokePulse": 6 };
            }
            if ((len >= 6)) {
              return { "chugs": [0, 1, 3], "chokePulse": 4 };
            }
            return { "chugs": [0, 1], "chokePulse": Math.max(2, (len - 2)) };
          }
          function clampFieldPair(pairIn) {
            /* @dqf:L155 [= MESH] */
            var a = cleanZero(Math.trunc(((pairIn && pairIn[0]) || 24)));
            var b = cleanZero(Math.trunc(((pairIn && pairIn[1]) || 17)));
            if (((a === 0) && (b === 0))) {
              return [0, 0];
            }
            a = Math.max((-4096), Math.min(4096, a));
            b = Math.max((-2896), Math.min(2896, b));
            if ((Math.abs(a) === Math.abs(b))) {
              a = ((a >= 0) ? (a + 1) : (a - 1));
            }
            return [cleanZero(a), cleanZero(b)];
          }
          function stepTensionContract(pairIn) {
            /* @dqf:L170 [= MESH] */
            var p = clampFieldPair(pairIn);
            if (((p[0] === 0) && (p[1] === 0))) {
              return [0, 0];
            }
            var st = l02Port.stepFwd(p);
            if (((st && Array.isArray(st.next)) && (st.next.length >= 2))) {
              var nxA = (((typeof (st.next[0])) === "number") ? st.next[0] : st.next[0].toNumber());
              var nxB = (((typeof (st.next[1])) === "number") ? st.next[1] : st.next[1].toNumber());
              return [cleanZero(cleanZero(Math.trunc(nxA))), cleanZero(cleanZero(Math.trunc(nxB)))];
            }
            return [0, 0];
          }
          function stepTensionClimb(pairIn) {
            /* @dqf:L185 [= MESH] */
            var p = clampFieldPair(pairIn);
            if (((p[0] === 0) && (p[1] === 0))) {
              return [3, 2];
            }
            var climbed = z2Port.ops.mul(p, [1, 1]);
            if (((Math.abs(climbed[0]) > 2048) || (Math.abs(climbed[1]) > 1448))) {
              return clampFieldPair([(cleanZero(Math.trunc((climbed[0]) / 2)) || 17), (cleanZero(Math.trunc((climbed[1]) / 2)) || 12)]);
            }
            return clampFieldPair(climbed);
          }
          function getOutroUnisonStabPulses(barLenIn, timeSigIn) {
            /* @dqf:L198 [= MESH] */
            var len = Math.max(4, cleanZero(Math.trunc((barLenIn || 8))));
            var ts = String((timeSigIn || "4_4"));
            if (((ts === "12_8") && (len >= 12))) {
              return [0, 3, 6, 9];
            }
            if (((ts === "5_4") && (len >= 10))) {
              return [0, 3, 6, 8];
            }
            if (((ts === "7_8") && (len >= 7))) {
              return [0, 3, 5];
            }
            if ((((ts === "6_8") || (ts === "3_4")) && (len >= 6))) {
              return [0, 2, 4];
            }
            if ((len >= 8)) {
              return [0, 3, 6];
            }
            return [0, Math.max(1, cleanZero(Math.trunc((len) / 2)))];
          }
          function compileSongTensionOrbit(phrasesIn, seedPairIn, genreIdIn, cyEnergyIn, optSeedU32, optSongForm) {
            /* @dqf:L220 [= MESH] */
            var phrases = (Array.isArray(phrasesIn) ? phrasesIn : []);
            var gid = String((genreIdIn || "grunge_seattle"));
            var cyEnergy = Math.max(0, Math.min(3, cleanZero(Math.trunc(((cyEnergyIn === undefined) ? 2 : cyEnergyIn)))));
            var seedU32 = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            var seedHash = ((seedU32 > 0) ? prngPort.ops.mixU32(seedU32) : 0);
            var baseSeedPair = clampFieldPair((seedPairIn || [17, 12]));
            if (((baseSeedPair[0] === 0) && (baseSeedPair[1] === 0))) {
              baseSeedPair = [17, 12];
            }
            var curPair = [baseSeedPair[0], baseSeedPair[1]];
            var outroArchetype = "unison_ritard_stabs";
            var introArchetype = "lone_motif_flam_slam";
            if ((seedU32 > 0)) {
              var formSalt = hashAsciiSaltU32(((String((optSongForm || "")) + ":") + gid));
              var pairSalt = ((((Math.abs(baseSeedPair[0]) * 131) + (Math.abs(baseSeedPair[1]) * 17))) >>> 0);
              var archMix = prngPort.ops.mixU32(((((seedHash ^ formSalt) ^ pairSalt)) >>> 0));
              outroArchetype = OUTRO_ARCHETYPES_9[(archMix % OUTRO_ARCHETYPES_9.length)];
              var introMix = prngPort.ops.mixU32((((archMix ^ 2246822519)) >>> 0));
              introArchetype = INTRO_ARCHETYPES_6[(introMix % INTRO_ARCHETYPES_6.length)];
            }
            var isRockCrashGenre = Boolean((((gid !== "synth_outrun") && (gid !== "chip_arcade")) && (gid !== "modal_funk_jazz")));
            var barsOut = [];
            var secLocalIdx = 0;
            var prevSecKind = "";
            var introBarCount = 0;
            var outroStartIdx = (-1);
            var outroBarCount = 0;
            for (var oi = 0; oi < phrases.length; oi++) {
              if ((!phrases[oi])) {
                continue;
              }
              if ((((phrases[oi].secKind === "intro") && (outroStartIdx < 0)) && (oi < 6))) {
                introBarCount += 1;
              }
              if ((phrases[oi].secKind === "outro")) {
                if ((outroStartIdx < 0)) {
                  outroStartIdx = oi;
                }
                outroBarCount += 1;
              }
            }
            for (var i = 0; i < phrases.length; i++) {
              var ph = (phrases[i] || {});
              var sec = String((ph.secKind || "verse1"));
              if ((sec !== prevSecKind)) {
                secLocalIdx = 0;
                prevSecKind = sec;
              } else {
                secLocalIdx += 1;
              }
              var isLoud = Boolean(ph.loud);
              var barLen = Math.max(4, cleanZero(Math.trunc((ph.pulses || 8))));
              if ((sec === "intro")) {
                if (isLoud) {
                  curPair = ((secLocalIdx === 0) ? stepTensionClimb(baseSeedPair) : z2Port.ops.conj(curPair));
                } else if ((seedU32 > 0)) {
                  curPair = ((secLocalIdx === 0) ? stepTensionContract(baseSeedPair) : z2Port.ops.conj(baseSeedPair));
                  if (((curPair[0] === 0) && (curPair[1] === 0))) {
                    curPair = [3, 2];
                  }
                } else {
                  curPair = ((secLocalIdx === 0) ? [3, 2] : [7, (-5)]);
                }
              } else if ((((sec === "verse1") || (sec === "verse2")) || (sec === "breakdown"))) {
                if (((secLocalIdx & 1) === 1)) {
                  curPair = z2Port.ops.conj(curPair);
                } else if ((Math.abs(curPair[0]) > 48)) {
                  curPair = stepTensionContract(curPair);
                }
                if (((curPair[0] === 0) && (curPair[1] === 0))) {
                  curPair = [7, 5];
                }
              } else if ((sec === "prechorus")) {
                curPair = stepTensionClimb(curPair);
              } else if (((((sec.indexOf("chorus") === 0) || (sec === "postchorus")) || (sec === "climax")) || (sec === "bridge"))) {
                if ((secLocalIdx === 0)) {
                  curPair = (isLoud ? stepTensionClimb(curPair) : z2Port.ops.conj(curPair));
                } else if (((secLocalIdx & 1) === 1)) {
                  curPair = z2Port.ops.conj(curPair);
                }
              } else if ((sec === "outro")) {
                curPair = stepTensionContract(curPair);
              }
              var tr = (((curPair[0] === 0) && (curPair[1] === 0)) ? { "crcV2": 0, "dSnap": 0, "lRad": 0 } : l02Port.ops.encodeFull(curPair[0], curPair[1], false));
              var lRad = Math.max(0, cleanZero(Math.trunc((tr.lRad || 0))));
              var baseLoad = ((sec === "intro") ? 1850 : ((sec === "breakdown") ? 1950 : (((sec === "verse1") || (sec === "verse2")) ? 2350 : ((sec === "prechorus") ? 3250 : ((sec === "outro") ? 2950 : 3650)))));
              var preloadBps = Math.min(4142, (baseLoad + Math.min(680, (lRad * 42))));
              var introStage = "none";
              var introStemMask4 = (-1);
              var introStemMask8 = (-1);
              if (((sec === "intro") && (seedU32 > 0))) {
                var isSecondHalfIntro = ((introBarCount >= 2) && (secLocalIdx >= cleanZero(Math.trunc((introBarCount) / 2))));
                var isLastIntroBar = ((introBarCount >= 1) && (secLocalIdx === (introBarCount - 1)));
                introStage = introArchetype;
                if ((introArchetype === "lone_motif_flam_slam")) {
                  introStemMask4 = 11;
                } else if (((introArchetype === "clean_strum_hat_pocket") || (introArchetype === "cello_noir_swell"))) {
                  introStemMask4 = (isSecondHalfIntro ? 14 : 10);
                } else if ((introArchetype === "picked_bass_hat_build")) {
                  introStemMask4 = (isSecondHalfIntro ? 15 : 12);
                } else if ((introArchetype === "clean_palm_pluck_pickup")) {
                  introStemMask4 = (isSecondHalfIntro ? 14 : 10);
                } else if ((introArchetype === "octave_dyad_halftime_drop")) {
                  introStemMask4 = (isSecondHalfIntro ? 15 : 11);
                } else {
                  introStemMask4 = 15;
                }
                introStemMask8 = (((introStemMask4 & 15) | ((introStemMask4 & 2) ? 16 : 0)) | (((introStemMask4 === 15) && isLoud) ? 32 : 0));
              }
              var outroStage = "none";
              var outroStabs = null;
              if ((sec === "outro")) {
                var isFinalOutroBar = (i === ((outroStartIdx + outroBarCount) - 1));
                if ((outroArchetype === "riff_breakdown_choke")) {
                  outroStage = (isFinalOutroBar ? "riff_breakdown_choke" : "syncopated_chug_tag");
                  if (isFinalOutroBar) {
                    var chkSpec = getOutroChugChokePulses(barLen);
                    outroStabs = chkSpec.chugs.concat([chkSpec.chokePulse]);
                  }
                } else if ((outroArchetype === "quiet_clean_deconstruct")) {
                  outroStage = "quiet_clean_deconstruct";
                } else if ((outroArchetype === "chamber_cello_fade")) {
                  outroStage = (isFinalOutroBar ? "chamber_cello_fade" : "quiet_clean_deconstruct");
                } else if ((outroArchetype === "organ_tube_letring")) {
                  outroStage = "organ_tube_letring";
                } else if ((outroArchetype === "bass_groove_stripdown")) {
                  outroStage = "bass_groove_stripdown";
                } else if ((outroArchetype === "double_time_drum_flurry")) {
                  outroStage = (isFinalOutroBar ? "double_time_drum_flurry" : "double_time_blitz");
                } else if ((outroArchetype === "descending_cadence_walk")) {
                  outroStage = (isFinalOutroBar ? "descending_cadence_walk" : "halftime_crash_tag");
                  if (isFinalOutroBar) {
                    outroStabs = getOutroWalkdownPulses(barLen, (ph.timeSig || "4_4"));
                  }
                } else if ((outroArchetype === "pedal_drone_fade")) {
                  outroStage = "pedal_drone_fade";
                } else if (isFinalOutroBar) {
                  outroStage = "unison_ritard_stabs";
                  outroStabs = getOutroUnisonStabPulses(barLen, (ph.timeSig || "4_4"));
                } else {
                  outroStage = "halftime_crash_tag";
                }
              }
              var introG2EntryBar = ((seedU32 > 0) ? ((((seedHash) >>> 0) >>> (4)) % 3) : 1);
              var guitar2Mode = "off";
              if (((outroStage === "unison_ritard_stabs") || (outroStage === "descending_cadence_walk"))) {
                guitar2Mode = "unison_ritard_stabs";
              } else if ((((outroStage === "quiet_clean_deconstruct") || (outroStage === "chamber_cello_fade")) || (outroStage === "bass_groove_stripdown"))) {
                guitar2Mode = (isFinalOutroBar ? "off" : "conjugate_answer");
              } else if (((outroStage === "pedal_drone_fade") || (outroStage === "organ_tube_letring"))) {
                guitar2Mode = "conjugate_answer";
              } else if ((((isLoud || (outroStage === "halftime_crash_tag")) || (outroStage === "double_time_blitz")) || (outroStage === "double_time_drum_flurry"))) {
                guitar2Mode = "stereo_double_wall";
              } else if ((sec === "intro")) {
                guitar2Mode = ((secLocalIdx >= introG2EntryBar) ? "conjugate_answer" : "off");
              } else if ((((((sec === "verse1") || (sec === "verse2")) || (sec === "prechorus")) || (sec === "postchorus")) || (sec === "breakdown"))) {
                guitar2Mode = "conjugate_answer";
              }
              var crashRideMode = "none";
              if ((isRockCrashGenre && (cyEnergy >= 1))) {
                if ((outroStage === "halftime_crash_tag")) {
                  crashRideMode = "quarter_wash";
                } else if ((outroStage === "double_time_blitz")) {
                  crashRideMode = "eighth_roar";
                } else if (((((((outroStage === "quiet_clean_deconstruct") || (outroStage === "chamber_cello_fade")) || (outroStage === "organ_tube_letring")) || (outroStage === "bass_groove_stripdown")) || (outroStage === "pedal_drone_fade")) || (outroStage === "riff_breakdown_choke"))) {
                  crashRideMode = "none";
                } else if (((((sec === "chorus2") || (sec === "chorus3")) || (sec === "climax")) || (((sec === "postchorus") && isLoud) && (cyEnergy >= 2)))) {
                  crashRideMode = ((cyEnergy >= 3) ? "eighth_roar" : "quarter_wash");
                } else if ((((sec === "chorus1") && (cyEnergy >= 2)) && ((((gid === "grunge_seattle") || (gid === "pumpkins_dream")) || (gid === "grunge_sludge")) || (gid === "staind_baritone")))) {
                  crashRideMode = "quarter_wash";
                }
              }
              var bypassKeysLfoChorus = Boolean((((!isLoud) && ((((sec === "intro") || (sec === "verse1")) || (sec === "verse2")) || (sec === "breakdown"))) || (outroStage === "quiet_clean_deconstruct")));
              var phaserSectionEligible = Boolean(((((((sec === "intro") || (sec === "breakdown")) || (outroStage === "quiet_clean_deconstruct")) || (outroStage === "pedal_drone_fade")) || ((sec === "bridge") && ((secLocalIdx & 1) === 0))) || ((sec === "verse2") && ((secLocalIdx & 3) === 1))));
              barsOut.push({ "barIdx": i, "secKind": sec, "secLocalIdx": secLocalIdx, "pair": [curPair[0], curPair[1]], "lRad": lRad, "preloadBps": preloadBps, "unity4Bps": L01_BAND_UNITY_4, "guitar2Mode": guitar2Mode, "crashRideMode": crashRideMode, "introArchetype": introArchetype, "introStage": introStage, "introStemMask4": introStemMask4, "introStemMask8": introStemMask8, "outroArchetype": outroArchetype, "outroStage": outroStage, "outroStabPulses": outroStabs, "bypassKeysLfoChorus": bypassKeysLfoChorus, "phaserSectionEligible": phaserSectionEligible });
            }
            return barsOut;
          }
          function buildGuitar2CounterpointEvents(optsIn) {
            /* @dqf:L401 [= MESH] */
            var o = (optsIn || {});
            var mode = String((o.guitar2Mode || "off"));
            if ((mode === "off")) {
              return [];
            }
            var durPulses = Math.max(2, cleanZero(Math.trunc((o.durPulses || 8))));
            var pulseMs = Math.max(40, cleanZero(Math.trunc((o.pulseMs || 240))));
            var tonicT = Math.max(320, cleanZero(Math.trunc((o.tonicTenths || 1470))));
            var vl = (o.vlPad || { "bassTenths": tonicT, "voiceTenths": [cleanZero(Math.trunc(((tonicT * 3)) / 2)), (tonicT * 2), cleanZero(Math.trunc(((tonicT * 5)) / 2))] });
            var ch = (o.chordStage || { "rootNum": 1, "rootDen": 1, "minor": true });
            var gtrRootT = Math.max(360, cleanZero(Math.trunc((vl.bassTenths || tonicT))));
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((gtrRootT < 1050)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.orbital_band_field: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              gtrRootT = (gtrRootT * 2);
            }
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while ((gtrRootT > 2600)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.orbital_band_field: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              gtrRootT = cleanZero(Math.trunc((gtrRootT) / 2));
            }
            var fifthT = cleanZero(Math.trunc(((gtrRootT * 3)) / 2));
            var octRootT = (gtrRootT * 2);
            var thirdNum = (ch.minor ? 6 : 5);
            var thirdDen = (ch.minor ? 5 : 4);
            var octThirdT = truncDivV3((octRootT * thirdNum), thirdDen);
            var octFifthT = (fifthT * 2);
            var add9T = cleanZero(Math.trunc(((octRootT * 9)) / 8));
            var chordRef = [gtrRootT, truncDivV3((gtrRootT * thirdNum), thirdDen), fifthT, octRootT];
            if (Array.isArray(vl.voiceTenths)) {
              for (var vi = 0; vi < vl.voiceTenths.length; vi++) {
                chordRef.push(vl.voiceTenths[vi]);
              }
            }
            var topColorT = ((!hasHarshSemitoneRub(octThirdT, chordRef)) ? octThirdT : octFifthT);
            var shimmer9T = ((!hasHarshSemitoneRub(add9T, chordRef)) ? add9T : topColorT);
            var upperWallVoices = [fifthT, octRootT, topColorT];
            var evs = [];
            if ((mode === "unison_ritard_stabs")) {
              var stabs = ((Array.isArray(o.outroStabPulses) && (o.outroStabPulses.length > 0)) ? o.outroStabPulses : getOutroUnisonStabPulses(durPulses, (o.timeSig || "4_4")));
              for (var si = 0; si < stabs.length; si++) {
                var sp = stabs[si];
                if ((sp >= durPulses)) {
                  continue;
                }
                var nextSp = (((si + 1) < stabs.length) ? stabs[(si + 1)] : durPulses);
                var holdS = Math.max(1, Math.min(2, (nextSp - sp)));
                evs.push({ "relPulse": sp, "sampleOffset": 360, "voices": upperWallVoices, "durMs": ((holdS * pulseMs) + 48), "velQ10": 960, "gainPct": 42, "pan": 1, "pickAngle": (-1), "pickupMode": 0, "isClean": false });
              }
              return evs;
            }
            if ((mode === "stereo_double_wall")) {
              var subStyle = String((o.subStyle || "wall_sustain"));
              if ((subStyle === "wall_sustain")) {
                evs.push({ "relPulse": 0, "sampleOffset": 528, "voices": upperWallVoices, "durMs": ((durPulses * pulseMs) + Math.max(0, cleanZero(Math.trunc((o.tailMs || 0))))), "velQ10": 915, "gainPct": 38, "pan": 1, "pickAngle": (-1), "pickupMode": 0, "isClean": false });
                return evs;
              }
              var stepStride = ((durPulses >= 6) ? 2 : 1);
              for (var cp = 0; cp < durPulses; cp += stepStride) {
                var isStrong = ((cp === 0) || (cp === cleanZero(Math.trunc((durPulses) / 2))));
                var useVoices = (isStrong ? upperWallVoices : [fifthT, octRootT]);
                evs.push({ "relPulse": cp, "sampleOffset": (496 + ((cp & 1) * 64)), "voices": useVoices, "durMs": ((Math.min((durPulses - cp), stepStride) * pulseMs) + 24), "velQ10": (isStrong ? 900 : 810), "gainPct": (isStrong ? 36 : 29), "pan": 1, "pickAngle": (((cp & 1) === 0) ? (-1) : 1), "pickupMode": 0, "isClean": false });
              }
              return evs;
            }
            var ansPulses = ((durPulses >= 8) ? [2, 6] : ((durPulses >= 6) ? [2, 4] : [cleanZero(Math.trunc((durPulses) / 2))]));
            var barSeed = cleanZero(Math.trunc((o.barIdx || 0)));
            var barPreload = cleanZero(Math.trunc(((o.preloadBps === undefined) ? 2400 : o.preloadBps)));
            var quad4Tbl = [1, 0, (-1), 0];
            for (var ai = 0; ai < ansPulses.length; ai++) {
              var ap = ansPulses[ai];
              if ((ap >= durPulses)) {
                continue;
              }
              var remA = (durPulses - ap);
              var nextAp = (((ai + 1) < ansPulses.length) ? ansPulses[(ai + 1)] : durPulses);
              var holdA = Math.max(1, Math.min(remA, (nextAp - ap)));
              var pickChoice = (prngPort.ops.weyl2378((1399 + (barSeed * 37)), ai) & 1);
              var ansVoices = (((ai === (ansPulses.length - 1)) && (pickChoice === 1)) ? [octRootT, shimmer9T] : [fifthT, topColorT]);
              var ansPan = ((barPreload >= 4142) ? 0 : quad4Tbl[((((barSeed + ai) % 4) + 4) % 4)]);
              evs.push({ "relPulse": ap, "sampleOffset": 384, "voices": ansVoices, "durMs": Math.max(90, ((holdA * pulseMs) - 10)), "velQ10": ((ai === 0) ? 780 : 730), "gainPct": 26, "pan": ansPan, "pickAngle": (-1), "pickupMode": 2, "isClean": true });
            }
            return evs;
          }
          function buildPhaserConsonanceGateMap(totalSamplesIn, noteSpansIn, chordSpansIn, orbitBarsIn, phrasesIn, pulseSamplesIn) {
            /* @dqf:L484 [= MESH] */
            var tot = Math.max(1, cleanZero(Math.trunc((totalSamplesIn || 1))));
            var nBlocks = Math.max(1, cleanZero(Math.trunc(((tot + 63)) / 64)));
            var gate = new Uint8Array(nBlocks);
            var notes = (Array.isArray(noteSpansIn) ? noteSpansIn : []);
            var chords = (Array.isArray(chordSpansIn) ? chordSpansIn : []);
            var orbitBars = (Array.isArray(orbitBarsIn) ? orbitBarsIn : []);
            var phrases = (Array.isArray(phrasesIn) ? phrasesIn : []);
            var pulseS = Math.max(256, cleanZero(Math.trunc((pulseSamplesIn || 9600))));
            if (((orbitBars.length > 0) && (phrases.length === orbitBars.length))) {
              for (var bi = 0; bi < orbitBars.length; bi++) {
                if (((!orbitBars[bi]) || (!orbitBars[bi].phaserSectionEligible))) {
                  continue;
                }
                var ph = phrases[bi];
                var b0 = Math.max(0, cleanZero(Math.trunc(((ph.startPulse * pulseS)) / 64)));
                var b1 = Math.min(nBlocks, cleanZero(Math.trunc(((((ph.startPulse + ph.pulses) * pulseS) + 63)) / 64)));
                for (var b = b0; b < b1; b++) {
                  gate[b] = 1;
                }
              }
            } else {
              gate.fill(1);
            }
            var chTables = [];
            for (var c = 0; c < chords.length; c++) {
              var cs = (chords[c].chordStage || { "rootNum": 1, "rootDen": 1, "minor": false });
              var rNum = (cs.rootNum || 1);
              var rDen = (cs.rootDen || 1);
              var ivs = ((Array.isArray(cs.intervals) && (cs.intervals.length > 0)) ? cs.intervals : (cs.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]));
              var cArr = new Int32Array(ivs.length);
              var selfConsonant = true;
              for (var k = 0; k < ivs.length; k++) {
                cArr[k] = centsTenthsFromRatio((rNum * ivs[k][0]), (rDen * ivs[k][1]));
                for (var prevK = 0; prevK < k; prevK++) {
                  if ((!isConsonantIntervalTenths(circCentsDist(cArr[k], cArr[prevK])))) {
                    selfConsonant = false;
                  }
                }
              }
              chTables.push({ "b0": Math.max(0, cleanZero(Math.trunc(((chords[c].startSample || 0)) / 64))), "b1": Math.min(nBlocks, cleanZero(Math.trunc((((chords[c].endSample || 0) + 63)) / 64))), "cents": cArr, "selfConsonant": selfConsonant });
            }
            for (var ci = 0; ci < chTables.length; ci++) {
              if ((!chTables[ci].selfConsonant)) {
                for (var cb = chTables[ci].b0; cb < chTables[ci].b1; cb++) {
                  gate[cb] = 0;
                }
              }
            }
            for (var ni = 0; ni < notes.length; ni++) {
              var ns = notes[ni];
              var nb0 = Math.max(0, cleanZero(Math.trunc(((ns.startSample || 0)) / 64)));
              var nb1 = Math.min(nBlocks, cleanZero(Math.trunc((((ns.endSample || 0) + 63)) / 64)));
              if (ns.chugLock) {
                for (var kChug = nb0; kChug < nb1; kChug++) {
                  gate[kChug] = 0;
                }
                continue;
              }
              var nc = cleanZero(Math.trunc((ns.centsTenths || 0)));
              var hc = ((ns.harmCentsTenths !== undefined) ? cleanZero(Math.trunc(ns.harmCentsTenths)) : (-1));
              for (var cj = 0; cj < chTables.length; cj++) {
                var ct = chTables[cj];
                var ov0 = Math.max(nb0, ct.b0);
                var ov1 = Math.min(nb1, ct.b1);
                if ((ov0 >= ov1)) {
                  continue;
                }
                var allConsonant = true;
                for (var ti = 0; ti < ct.cents.length; ti++) {
                  if ((!isConsonantIntervalTenths(circCentsDist(nc, ct.cents[ti])))) {
                    allConsonant = false;
                    break;
                  }
                  if (((hc >= 0) && (!isConsonantIntervalTenths(circCentsDist(hc, ct.cents[ti]))))) {
                    allConsonant = false;
                    break;
                  }
                }
                if ((!allConsonant)) {
                  for (var kb = ov0; kb < ov1; kb++) {
                    gate[kb] = 0;
                  }
                }
              }
            }
            return gate;
          }
          function stepFieldFwd(pairIn) {
            /* @dqf:L574 [= MESH] */
            var rawA = cleanZero(cleanZero(Math.trunc((((pairIn && pairIn[0]) !== undefined) ? pairIn[0] : 24))));
            var rawB = cleanZero(cleanZero(Math.trunc((((pairIn && pairIn[1]) !== undefined) ? pairIn[1] : 17))));
            var p = clampFieldPair([rawA, rawB]);
            var fw = l02Port.stepFwd(p);
            return { "op": fw.op, "next": [cleanZero(cleanZero(Math.trunc(fw.next[0]))), cleanZero(cleanZero(Math.trunc(fw.next[1])))], "receipt": { "dA": cleanZero((rawA - p[0])), "dB": cleanZero((rawB - p[1])) } };
          }
          function stepFieldRev(bundleOrPair) {
            /* @dqf:L583 [= MESH] */
            if (((((bundleOrPair && ((typeof (bundleOrPair)) === "object")) && (!Array.isArray(bundleOrPair))) && ((typeof (bundleOrPair.op)) === "number")) && Array.isArray(bundleOrPair.next))) {
              var rv = l02Port.stepRev(bundleOrPair.op, bundleOrPair.next);
              var rc = (bundleOrPair.receipt || { "dA": 0, "dB": 0 });
              return [cleanZero((cleanZero(Math.trunc(rv.prev[0])) + cleanZero(Math.trunc((rc.dA || 0))))), cleanZero((cleanZero(Math.trunc(rv.prev[1])) + cleanZero(Math.trunc((rc.dB || 0)))))];
            }
            return stepTensionClimb(bundleOrPair);
          }
          function encodeBandFieldPair(pair) {
            /* @dqf:L593 [= MESH] */
            var p = clampFieldPair(pair);
            return l02Port.ops.encodeFull(p[0], p[1], false).ops;
          }
          function decodeBandFieldOps(opsArr) {
            /* @dqf:L599 [= MESH] */
            return l02Port.ops.decodeFull((Array.isArray(opsArr) ? opsArr : [7])).pair;
          }
          function verifyCompiledBrick() {
            if (!((!((((L01_BAND_UNITY_4[0] + L01_BAND_UNITY_4[1]) + L01_BAND_UNITY_4[2]) + L01_BAND_UNITY_4[3]) !== 10000)))) return false;
            if (!((!(OUTRO_ARCHETYPES_6.length !== 6)))) return false;
            var mockPhrases = [{ "secKind": "intro", "loud": false, "pulses": 8, "startPulse": 0 }, { "secKind": "intro", "loud": false, "pulses": 8, "startPulse": 8 }, { "secKind": "verse1", "loud": false, "pulses": 8, "startPulse": 16 }, { "secKind": "prechorus", "loud": false, "pulses": 8, "startPulse": 24 }, { "secKind": "chorus2", "loud": true, "pulses": 8, "startPulse": 32 }, { "secKind": "outro", "loud": true, "pulses": 8, "startPulse": 40 }, { "secKind": "outro", "loud": true, "pulses": 8, "startPulse": 48 }];
            var orb = compileSongTensionOrbit(mockPhrases, [17, 12], "grunge_seattle", 2);
            if (!((!(orb.length !== 7)))) return false;
            if (!((!(((orb[0].guitar2Mode !== "off") || (orb[1].guitar2Mode !== "conjugate_answer")) || (!orb[0].bypassKeysLfoChorus))))) return false;
            if (!((!((orb[4].guitar2Mode !== "stereo_double_wall") || (orb[4].crashRideMode === "none"))))) return false;
            if (!((!((orb[5].outroStage !== "halftime_crash_tag") || (orb[6].outroStage !== "unison_ritard_stabs"))))) return false;
            var seenOutros = Object.create(null);
            var uniqOutroCount = 0;
            var oSeed = 2654435769;
            for (var oi = 0; oi < 18; oi++) {
              oSeed = prngPort.ops.mixU32((((oSeed + 2654435769)) >>> 0));
              var sOrb = compileSongTensionOrbit(mockPhrases, [(7 + oi), 5], "grunge_seattle", 2, oSeed, "postgrunge_hook");
              var arch = (sOrb[6] && sOrb[6].outroArchetype);
              if ((arch && (!seenOutros[arch]))) {
                seenOutros[arch] = 1;
                uniqOutroCount += 1;
              }
            }
            if (!((!(uniqOutroCount < 4)))) return false;
            var g2Clean = buildGuitar2CounterpointEvents({ "guitar2Mode": "conjugate_answer", "durPulses": 8, "pulseMs": 240, "tonicTenths": 1470, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true } });
            if (!((!((g2Clean.length < 1) || (g2Clean[0].pan !== 1))))) return false;
            var gMap = buildPhaserConsonanceGateMap(19200, [{ "startSample": 0, "endSample": 9600, "centsTenths": 7020, "chugLock": false }, { "startSample": 9600, "endSample": 19200, "centsTenths": 1117, "chugLock": false }], [{ "startSample": 0, "endSample": 19200, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }], [{ "phaserSectionEligible": true }, { "phaserSectionEligible": true }], [{ "startPulse": 0, "pulses": 1 }, { "startPulse": 1, "pulses": 1 }], 9600);
            if (!(((((gMap[10] === 1) && (gMap[200] === 0)) && (JSON.stringify(stepFieldRev(stepFieldFwd([24, (-17)]))) === JSON.stringify([24, (-17)]))) && (JSON.stringify(stepFieldRev(stepFieldFwd([5000, (-3100)]))) === JSON.stringify([5000, (-3100)]))))) return false;
            return true;
          }
          var _opsObj = {
            L01_BAND_UNITY_4: L01_BAND_UNITY_4,
            OUTRO_ARCHETYPES_6: OUTRO_ARCHETYPES_6,
            OUTRO_ARCHETYPES_9: OUTRO_ARCHETYPES_9,
            INTRO_ARCHETYPES_6: INTRO_ARCHETYPES_6,
            isConsonantIntervalTenths: isConsonantIntervalTenths,
            hasHarshSemitoneRub: hasHarshSemitoneRub,
            getOutroWalkdownPulses: getOutroWalkdownPulses,
            getOutroChugChokePulses: getOutroChugChokePulses,
            stepTensionContract: stepTensionContract,
            stepTensionClimb: stepTensionClimb,
            getOutroUnisonStabPulses: getOutroUnisonStabPulses,
            compileSongTensionOrbit: compileSongTensionOrbit,
            buildGuitar2CounterpointEvents: buildGuitar2CounterpointEvents,
            buildPhaserConsonanceGateMap: buildPhaserConsonanceGateMap
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeBandFieldPair,
            decode: decodeBandFieldOps,
            stepFwd: stepFieldFwd,
            stepRev: stepFieldRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_band_field);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.macro_song_form",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl"],
        legacyAlias: "macroSongForm",
        pins: { in: "macro_form_spec", out: "macro_form_bars" },
        doc: {
          summary: "14-Archetype Macro-Form & Algebraic Harmonic-Rhythm Compiler: replaces 1-to-1 genre form pinning, identical Verse/Chorus chords, and static 1-chord/bar loops with Weyl-seeded rock/grunge/post-grunge/alt-metal architectures, Galois/Subdominant/Fifth chorus pivots, 2-bar brooding pedal verses, and split-bar turnarounds.",
          in: "{ formId, genreId, genreCfg, totalBars, barLen, baseProgSeed, bridgeMode, seedU32 }",
          out: "Whole-bar-quantized section plan + per-section Z[sqrt(2)] progression seed & synchronized bar/split-bar chord schedule",
          rosettaRef: ["KERNEL", "L01", "L02", "L12"],
          specRef: "HRV-FORM-20261222-ALT-POSTGRUNGE-MACRO-ARCH",
          guards: ["Conserve exact L01 whole-bar section sums: sum(sec.bars) === totalBars and sum(sec.pulses) === totalBars * barLen across all 14 forms.", "Synchronize split-bar turnaround chord changes across lead and rhythm stems on exact half-bar pulse boundaries (CLASS-12)."]
        },
        datum: function () { return [14, 4]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var MACRO_FORMS_14 = [{"id": "quiet_loud", "shortTitle": "Quiet/Loud", "title": "90s Quiet/Loud Dynamic (Grunge / Alt)", "slots": [{"kind": "intro", "baseLabel": "Intro Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1 (Clean Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Chorus 1 (Fuzz)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Chorus 2 (+4ths)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Quiet Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 14, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "tease_slam", "shortTitle": "Tease->Slam", "title": "Lone Guitar Tease -> Full-Band Riff Slam (Pumpkins / Papa Roach / TDG)", "slots": [{"kind": "intro", "baseLabel": "Lone Guitar Tease", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "intro", "baseLabel": "Full-Band Riff Slam", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Chug Pre-Chorus", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Main-Riff Hook Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Whisper Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Cathedral Climax", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Unison Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "postgrunge_hook", "shortTitle": "Riff-Tag Hook", "title": "Arena Cold-Open Riff + Post-Chorus Tag (Nickelback / Daughtry / Shinedown)", "slots": [{"kind": "intro", "baseLabel": "Cold-Open Riff Hook", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Tight Pocket Verse", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Marching Ramp + Vac", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Stadium Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Post-Chorus Riff Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 (+Gtr Fills)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Stadium Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Fall-and-Rise Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Breathless Half-Drop", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Hook Payoff", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Riff Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "nu_hybrid_drop", "shortTitle": "Motif->ChugDrop", "title": "Clean Motif -> Wall Drop -> Heavy Chug Breakdown (Linkin Park / TDG)", "slots": [{"kind": "intro", "baseLabel": "Clean Ostinato Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Bass+Hat Groove V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Octave Tension Ramp", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Drop-Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Syncopated Groove V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Drop-Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Heavy Chug Breakdown", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#e11d48"}, {"kind": "breakdown", "baseLabel": "Lone Motif Breather", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 2, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Full Climax Release", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Tight Cut & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "baritone_trio", "shortTitle": "Pedal->CliffWall", "title": "2-Bar Brooding Pedal -> Sudden Cliff Chorus (Chevelle / Staind / Stone Sour)", "slots": [{"kind": "intro", "baseLabel": "Baritone Pedal Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 6, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "2-Bar Brooding V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Sudden Cliff Wall 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "2-Bar Tension V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Delayed Chug Climb", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus2", "baseLabel": "Seismic Wall 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Trio Syncopated Lock", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Octave Apex Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Baritone Stomp & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "sludge_doom_harmony", "shortTitle": "BassDrone->4ths", "title": "SVT Bass Drone -> Parallel 4th/3rd Harmony Stomp (Alice In Chains / Cornell)", "slots": [{"kind": "intro", "baseLabel": "SVT Bass + Drum Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 12, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Phrygian Drone V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Upper-Register Ascent", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Dual-Harmony Stomp 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Heavy Riff Interlude", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 18, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Chromatic Creep V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Dual-Harmony Stomp 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Modal Odd-Accent Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Doom Cathedral Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Half-Time Ring & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "funk_alt_dynamic", "shortTitle": "GhostPocket->Alt", "title": "Ghost-Pocket Groove Verse -> Wide Alt Chorus (Incubus / STP)", "slots": [{"kind": "intro", "baseLabel": "Sus/Mediant Riff", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Ghost-Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Clean Swell Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Soaring Wide Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Groove Turnaround", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0d9488"}, {"kind": "verse2", "baseLabel": "Interlocking Riff V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wide Harmony Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Stripped Clean Pocket", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "bridge", "baseLabel": "Mediant Solo Climb", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Full Catharsis Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Cadence Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "pop_modern", "shortTitle": "Verse-Pre-Chorus", "title": "Modern Verse / Pre-Chorus / Chorus", "slots": [{"kind": "intro", "baseLabel": "Intro Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Chorus 1 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Final Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "chorus_first", "shortTitle": "Chorus-First", "title": "Cold-Open Hook / Punk Anthem", "slots": [{"kind": "chorus1", "baseLabel": "Cold-Open Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse1", "baseLabel": "Verse 1 (Strum/Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Slam", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "Lead Solo Break", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 16, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Double Hook Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "blues_12bar", "shortTitle": "12-Bar Blues", "title": "12-Bar I-IV-V7 Blues Shuffle", "slots": [{"kind": "intro", "baseLabel": "Turnaround Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "12-Bar Call Blues", "mvt": 0, "loud": false, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "12-Bar Shuffle", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "12-Bar Lead Solo", "mvt": 2, "loud": true, "weightBars": 12, "minTotal": 28, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "12-Bar Shout Chorus", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 52, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "V7->IV7->I7 Tag", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "build_drop", "shortTitle": "Build->Drop", "title": "Electronic / Synthwave Build -> Drop", "slots": [{"kind": "intro", "baseLabel": "Pulse & Arp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Four-on-Floor Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 1", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 11, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Full Synth Drop 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "breakdown", "baseLabel": "Pad & Lead Breather", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 16, "stemMask4": 3, "color": "#475569"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 2", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 11, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Climax Drop 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Pulse Fade & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 7, "color": "#059669"}]}, {"id": "aaba_32", "shortTitle": "32-Bar AABA", "title": "Classic 32-Bar A-A-B-A Songbook / Funk", "slots": [{"kind": "intro", "baseLabel": "Vamp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "A1 Pocket Head", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "A2 Head Variation", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "B Galois Bridge", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "A3 Full Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Coda Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "arcade_loop", "shortTitle": "Stage Loop", "title": "Chiptune / Boss Stage Loop (A-A'-B-C)", "slots": [{"kind": "intro", "baseLabel": "Stage Fanfare", "mvt": 0, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Theme A Hero", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Theme A' (+8va)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "Trio B Modulation", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#d97706"}, {"kind": "climax", "baseLabel": "Boss Rush C", "mvt": 3, "loud": true, "weightBars": 4, "minTotal": 18, "stemMask4": 15, "color": "#e11d48"}, {"kind": "chorus2", "baseLabel": "Hero Theme Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Victory Cadence", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "post_arch", "shortTitle": "Crescendo Arch", "title": "Post-Rock / Baritone Linear Crescendo Arch", "slots": [{"kind": "intro", "baseLabel": "Lone Keys / Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 2, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "+SVT Bass Enters", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 6, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "+Drum 505 Pocket", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 14, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "+Clean Lead Lift", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "climax", "baseLabel": "Full Wall Climax 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "chorus2", "baseLabel": "Octave Climax 2", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Lone Decay & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 3, "color": "#059669"}]}];
          function floorHalfInt(x) {
            /* @dqf:L1985 [= MESH] */
            return floorShr1(cleanZero(Math.trunc(x)));
          }
          function clampProgSeedZ2(pairIn) {
            /* @dqf:L1990 [= MESH] */
            var a = cleanZero(Math.trunc(((pairIn && pairIn[0]) || (-27))));
            var b = cleanZero(Math.trunc(((pairIn && pairIn[1]) || (-17))));
            if (((a === 0) && (b === 0))) {
              return [3, 2];
            }
            var guard = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((((Math.abs(a) > 160) || (Math.abs(b) > 120)) && (guard < 8))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.macro_song_form: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if ((((a & 1) === 0) && (a !== 0))) {
                var hA = floorHalfInt(a);
                a = b;
                b = hA;
              } else {
                var nxt = (((a * b) >= 0) ? z2Port.ops.mul([a, b], [3, (-2)]) : z2Port.ops.mul([a, b], [3, 2]));
                if (((Math.abs(nxt[0]) >= Math.abs(a)) && (Math.abs(nxt[1]) >= Math.abs(b)))) {
                  a = (floorHalfInt(a) || 3);
                  b = (floorHalfInt(b) || 2);
                } else {
                  a = nxt[0];
                  b = nxt[1];
                }
              }
              guard += 1;
            }
            if (((a === 0) && (b === 0))) {
              return [3, 2];
            }
            return [cleanZero(a), cleanZero(b)];
          }
          function deriveSectionStemMask8(kindIn, loudIn, mask4In) {
            /* @dqf:L2021 [= MESH] */
            var m4 = (cleanZero(Math.trunc(((mask4In === undefined) ? 15 : mask4In))) & 15);
            var k = String((kindIn || "verse1"));
            var loud = Boolean(loudIn);
            var hasRhy = ((m4 & 2) !== 0);
            var hasLead = ((m4 & 1) !== 0);
            var hi = 0;
            if (((k === "intro") || (k === "breakdown"))) {
              if (loud) {
                hi = ((hasRhy ? 16 : 0) | (hasLead ? 32 : 0));
              } else {
                hi = (hasRhy ? 16 : 0);
              }
            } else if ((k === "verse1")) {
              hi = ((hasRhy ? 16 : 0) | 64);
            } else if ((k === "verse2")) {
              hi = (((hasRhy ? 16 : 0) | (hasLead ? 32 : 0)) | 64);
            } else if ((k === "prechorus")) {
              hi = ((((hasRhy ? 16 : 0) | (hasLead ? 32 : 0)) | 64) | 128);
            } else if ((k === "outro")) {
              hi = (loud ? (((hasRhy ? 16 : 0) | (hasLead ? 32 : 0)) | 128) : (hasRhy ? 16 : 0));
            } else {
              hi = ((((hasRhy ? 16 : 0) | (hasLead ? 32 : 0)) | 64) | 128);
            }
            return cleanZero((m4 | hi));
          }
          function getMacroFormById(formId) {
            /* @dqf:L2049 [= MESH] */
            for (var i = 0; i < MACRO_FORMS_14.length; i++) {
              if ((MACRO_FORMS_14[i].id === formId)) {
                return MACRO_FORMS_14[i];
              }
            }
            return MACRO_FORMS_14[0];
          }
          function getCompatibleFormPool(genreId, genreCfg) {
            /* @dqf:L2059 [= MESH] */
            var gid = String((genreId || ""));
            if ((gid === "chicago_blues")) {
              return ["blues_12bar", "aaba_32", "funk_alt_dynamic"];
            }
            if ((gid === "synth_outrun")) {
              return ["build_drop", "nu_hybrid_drop", "chorus_first", "pop_modern"];
            }
            if ((gid === "modal_funk_jazz")) {
              return ["aaba_32", "funk_alt_dynamic", "pop_modern"];
            }
            if ((gid === "chip_arcade")) {
              return ["arcade_loop", "chorus_first", "build_drop"];
            }
            if ((gid === "grunge_odd7")) {
              return ["arcade_loop", "sludge_doom_harmony", "baritone_trio", "tease_slam"];
            }
            if ((gid === "staind_baritone")) {
              return ["post_arch", "baritone_trio", "postgrunge_hook", "nu_hybrid_drop", "sludge_doom_harmony"];
            }
            if ((gid === "apc_duplex12")) {
              return ["post_arch", "baritone_trio", "sludge_doom_harmony", "nu_hybrid_drop"];
            }
            if ((gid === "alt_indie90s")) {
              return ["pop_modern", "funk_alt_dynamic", "postgrunge_hook", "tease_slam", "quiet_loud"];
            }
            if ((gid === "pumpkins_dream")) {
              return ["quiet_loud", "tease_slam", "post_arch", "postgrunge_hook", "funk_alt_dynamic"];
            }
            if ((gid === "dqf_silver_pell")) {
              return ["post_arch", "quiet_loud", "tease_slam", "postgrunge_hook", "baritone_trio"];
            }
            if ((gid === "grunge_sludge")) {
              return ["quiet_loud", "sludge_doom_harmony", "baritone_trio", "tease_slam", "nu_hybrid_drop"];
            }
            if ((gid === "punk_skate")) {
              return ["chorus_first", "postgrunge_hook", "tease_slam", "quiet_loud"];
            }
            if ((gid === "grunge_seattle")) {
              return ["quiet_loud", "tease_slam", "postgrunge_hook", "sludge_doom_harmony", "funk_alt_dynamic", "baritone_trio"];
            }
            if (genreCfg) {
              if (((genreCfg.voicingMode === 3) || (genreCfg.drumGroove === 2))) {
                return ["blues_12bar", "funk_alt_dynamic"];
              }
              if (((genreCfg.ampProfile === 5) || (genreCfg.drumGroove === 5))) {
                return ["build_drop", "nu_hybrid_drop"];
              }
              if (((genreCfg.voicingMode === 4) || (genreCfg.drumGroove === 4))) {
                return ["aaba_32", "funk_alt_dynamic"];
              }
              if (((genreCfg.ampProfile === 4) || (genreCfg.drumGroove === 3))) {
                return ["arcade_loop", "sludge_doom_harmony"];
              }
              if (((genreCfg.voicingMode === 6) || (genreCfg.drumGroove === 6))) {
                return ["post_arch", "baritone_trio", "postgrunge_hook"];
              }
              if ((genreCfg.voicingMode === 5)) {
                return ["pop_modern", "funk_alt_dynamic", "postgrunge_hook"];
              }
            }
            return ["quiet_loud", "tease_slam", "postgrunge_hook", "baritone_trio", "funk_alt_dynamic"];
          }
          function resolveAutoMacroForm(genreId, genreCfg, optSeedU32) {
            /* @dqf:L2124 [= MESH] */
            var pool = getCompatibleFormPool(genreId, genreCfg);
            var sU32 = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            if (((sU32 === 0) || (sU32 === 2654435769))) {
              return pool[0];
            }
            var h = prngPort.ops.mixU32((((sU32 ^ 2246822519)) >>> 0));
            return pool[(h % pool.length)];
          }
          function buildMacroFormSectionsInBars(formId, totalBarsIn, barLenIn, optSeedU32) {
            /* @dqf:L2135 [= MESH] */
            var totalBars = Math.max(4, cleanZero(Math.trunc((totalBarsIn || 12))));
            var barLen = Math.max(4, cleanZero(Math.trunc((barLenIn || 8))));
            var sU32 = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            var sHash = ((sU32 > 0) ? prngPort.ops.mixU32((((sU32 ^ 3266489917)) >>> 0)) : 0);
            var form = getMacroFormById(formId);
            var outSecs = [];
            if (((form.id === "blues_12bar") && (totalBars >= 16))) {
              var rawBlues = [];
              if ((totalBars >= 28)) {
                var introB = 2;
                var outroB = 2;
                var rem12 = ((totalBars - introB) - outroB);
                var nCh12 = Math.max(2, cleanZero(Math.trunc((rem12) / 12)));
                var extra12 = (rem12 - (nCh12 * 12));
                if ((extra12 >= 2)) {
                  introB += 2;
                  extra12 -= 2;
                }
                rawBlues.push({ "kind": "intro", "baseLabel": "Turnaround Intro", "mvt": 0, "loud": false, "bars": introB, "stemMask4": 15, "color": "#0369a1" });
                var chDefs = [{ "kind": "verse1", "baseLabel": "12-Bar Call Blues", "mvt": 0, "loud": false, "color": "#0284c7" }, { "kind": "chorus1", "baseLabel": "12-Bar Shuffle", "mvt": 1, "loud": true, "color": "#7c3aed" }, { "kind": "bridge", "baseLabel": "12-Bar Lead Solo", "mvt": 2, "loud": true, "color": "#d97706" }, { "kind": "chorus2", "baseLabel": "12-Bar Shout Chorus", "mvt": 1, "loud": true, "color": "#9333ea" }];
                for (var c12 = 0; c12 < nCh12; c12++) {
                  var cd = chDefs[(c12 % chDefs.length)];
                  rawBlues.push({ "kind": cd.kind, "baseLabel": cd.baseLabel, "mvt": cd.mvt, "loud": cd.loud, "bars": 12, "stemMask4": 15, "color": cd.color });
                }
                if ((extra12 >= 4)) {
                  rawBlues.push({ "kind": "bridge", "baseLabel": "Turnaround Solo", "mvt": 2, "loud": true, "bars": extra12, "stemMask4": 15, "color": "#e11d48" });
                  extra12 = 0;
                }
                rawBlues.push({ "kind": "outro", "baseLabel": "V7->IV7->I7 Tag", "mvt": 3, "loud": true, "bars": (outroB + extra12), "stemMask4": 15, "color": "#059669" });
              } else {
                var remLow = (totalBars - 12);
                var vLow = Math.max(2, (remLow - 2));
                var oLow = (remLow - vLow);
                rawBlues.push({ "kind": "verse1", "baseLabel": "Blues Call Turn", "mvt": 0, "loud": false, "bars": vLow, "stemMask4": 15, "color": "#0284c7" });
                rawBlues.push({ "kind": "chorus1", "baseLabel": "12-Bar Shuffle", "mvt": 1, "loud": true, "bars": 12, "stemMask4": 15, "color": "#7c3aed" });
                rawBlues.push({ "kind": "outro", "baseLabel": "V7->IV7->I7 Tag", "mvt": 3, "loud": true, "bars": oLow, "stemMask4": 15, "color": "#059669" });
              }
              for (var bi = 0; bi < rawBlues.length; bi++) {
                var rb = rawBlues[bi];
                var rbMask8 = deriveSectionStemMask8(rb.kind, rb.loud, rb.stemMask4);
                outSecs.push({ "secIdx": bi, "mvt": rb.mvt, "kind": rb.kind, "loud": rb.loud, "bars": rb.bars, "pulses": (rb.bars * barLen), "stemMask4": rb.stemMask4, "stemMask8": rbMask8, "label": (((bi + 1) + ". ") + rb.baseLabel), "color": rb.color });
              }
              return outSecs;
            }
            var activeSlots = [];
            for (var s = 0; s < form.slots.length; s++) {
              if ((totalBars >= form.slots[s].minTotal)) {
                activeSlots.push(form.slots[s]);
              }
            }
            if ((activeSlots.length < 4)) {
              activeSlots = form.slots.slice(0, Math.min(4, form.slots.length));
            }
            if ((activeSlots.length > totalBars)) {
              activeSlots = [activeSlots[0], activeSlots[Math.min(1, (activeSlots.length - 1))], activeSlots[Math.min(2, (activeSlots.length - 1))], activeSlots[(activeSlots.length - 1)]];
            }
            var nSlots = activeSlots.length;
            var barsArr = new Int32Array(nSlots);
            var wSum = 0;
            for (var w = 0; w < nSlots; w++) {
              wSum += activeSlots[w].weightBars;
            }
            var barSum = 0;
            for (var a = 0; a < nSlots; a++) {
              var rawB = Math.max(1, truncDivV3((totalBars * activeSlots[a].weightBars), Math.max(1, wSum)));
              if ((((totalBars >= wSum) && (rawB > 2)) && ((rawB & 1) === 1))) {
                rawB -= 1;
              }
              barsArr[a] = rawB;
              barSum += rawB;
            }
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((barSum > totalBars)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.macro_song_form: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var maxIdx = (-1);
              var maxB = 1;
              for (var d = 0; d < nSlots; d++) {
                if ((barsArr[d] > maxB)) {
                  maxB = barsArr[d];
                  maxIdx = d;
                }
              }
              if ((maxIdx < 0)) {
                break;
              }
              barsArr[maxIdx] -= 1;
              barSum -= 1;
            }
            var prioOrder = [];
            for (var p = 0; p < nSlots; p++) {
              var kd = activeSlots[p].kind;
              if (((((kd.indexOf("chorus") === 0) || (kd.indexOf("verse") === 0)) || (kd === "climax")) || (kd === "bridge"))) {
                prioOrder.push(p);
              }
            }
            if ((!prioOrder.length)) {
              for (var pf = 0; pf < nSlots; pf++) {
                prioOrder.push(pf);
              }
            }
            if ((totalBars >= 36)) {
              for (var io = 0; io < nSlots; io++) {
                var ioKind = activeSlots[io].kind;
                if (((((ioKind === "intro") || (ioKind === "outro")) && (barsArr[io] < 4)) && ((totalBars - barSum) >= (4 - barsArr[io])))) {
                  var needIo = (4 - barsArr[io]);
                  barsArr[io] += needIo;
                  barSum += needIo;
                }
              }
            }
            var rr = 0;
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while ((barSum < totalBars)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.macro_song_form: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var targetSlot = prioOrder[(rr % prioOrder.length)];
              var stepAdd = ((((totalBars - barSum) >= 2) && (totalBars >= (nSlots * 2))) ? 2 : 1);
              barsArr[targetSlot] += stepAdd;
              barSum += stepAdd;
              rr += 1;
            }
            var INTRO_MASKS_4 = [3, 6, 12, 14];
            for (var fIdx = 0; fIdx < nSlots; fIdx++) {
              var sl = activeSlots[fIdx];
              var sb = barsArr[fIdx];
              var effMask = sl.stemMask4;
              if ((((((sU32 > 0) && (fIdx === 0)) && (sl.kind === "intro")) && (!sl.loud)) && ((form.id === "quiet_loud") || (form.id === "pop_modern")))) {
                effMask = INTRO_MASKS_4[((((sHash) >>> 0) >>> (6)) & 3)];
              }
              var effMask8 = ((sl.stemMask8 !== undefined) ? ((sl.stemMask8 & 240) | (effMask & 15)) : deriveSectionStemMask8(sl.kind, sl.loud, effMask));
              outSecs.push({ "secIdx": fIdx, "mvt": sl.mvt, "kind": sl.kind, "loud": sl.loud, "bars": sb, "pulses": (sb * barLen), "stemMask4": effMask, "stemMask8": effMask8, "label": (((fIdx + 1) + ". ") + sl.baseLabel), "color": sl.color });
            }
            return outSecs;
          }
          function resolveSectionHarmonyPlan(baseProgSeedIn, secKindIn, isLoudIn, formIdIn, secBarsIn, bridgeModeIn, optSeedU32) {
            /* @dqf:L2267 [= MESH] */
            var baseP = clampProgSeedZ2(baseProgSeedIn);
            var secK = String((secKindIn || "verse1"));
            var isLoud = Boolean(isLoudIn);
            var formId = String((formIdIn || "quiet_loud"));
            var secBars = Math.max(1, cleanZero(Math.trunc((secBarsIn || 4))));
            var brMode = String((bridgeModeIn || "l01_unity"));
            var sU32 = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            var h = ((sU32 > 0) ? prngPort.ops.mixU32((((sU32 ^ 668265263)) >>> 0)) : 0);
            var chorusPivotMode = 0;
            if ((brMode === "galois_flip")) {
              chorusPivotMode = 1;
            } else if ((brMode === "rho_invert")) {
              chorusPivotMode = 2;
            } else if ((brMode === "pell_climb")) {
              chorusPivotMode = 3;
            } else if ((sU32 > 0)) {
              var r4 = (h & 3);
              chorusPivotMode = ((r4 === 0) ? 1 : ((r4 === 1) ? 2 : ((r4 === 2) ? 3 : 0)));
            }
            var outSeed = [baseP[0], baseP[1]];
            var pivotTag = "home";
            if (((secK === "bridge") || (secK === "climax"))) {
              var climbed = clampProgSeedZ2(z2Port.ops.mul(baseP, [1, 1]));
              if (((Math.abs(climbed[0]) > 48) || (Math.abs(climbed[1]) > 36))) {
                climbed = clampProgSeedZ2([(floorHalfInt(climbed[0]) || 17), (floorHalfInt(climbed[1]) || 12)]);
              }
              outSeed = climbed;
              pivotTag = "pell_bridge";
            } else if ((secK === "prechorus")) {
              var preP = ((brMode === "pell_climb") ? z2Port.ops.mul(baseP, [3, (-2)]) : z2Port.ops.mul(baseP, [0, 1]));
              outSeed = clampProgSeedZ2(preP);
              pivotTag = "pre_lift";
            } else if ((isLoud && (((secK.indexOf("chorus") === 0) || (secK === "postchorus")) || ((secK === "intro") && (formId === "postgrunge_hook"))))) {
              if ((chorusPivotMode === 1)) {
                var cj = z2Port.ops.conj(baseP);
                if ((cj[1] === 0)) {
                  cj = z2Port.ops.mul(baseP, [0, 1]);
                }
                outSeed = clampProgSeedZ2(cj);
                pivotTag = "galois_chorus";
              } else if ((chorusPivotMode === 2)) {
                outSeed = clampProgSeedZ2(z2Port.ops.mul(baseP, [0, 1]));
                pivotTag = "subdom_chorus";
              } else if ((chorusPivotMode === 3)) {
                outSeed = clampProgSeedZ2(z2Port.ops.mul(baseP, [3, (-2)]));
                pivotTag = "fifth_chorus";
              } else {
                outSeed = [baseP[0], baseP[1]];
                pivotTag = "pedal_accel_chorus";
              }
            }
            var hrMode = "driving_1bar";
            var isVerseLike = ((((secK === "verse1") || (secK === "verse2")) || (secK === "breakdown")) || ((secK === "intro") && (!isLoud)));
            if ((formId === "blues_12bar")) {
              hrMode = "driving_1bar";
            } else if ((isVerseLike && (secBars >= 4))) {
              if (((formId === "baritone_trio") || (formId === "sludge_doom_harmony"))) {
                hrMode = (((sU32 > 0) && (((((h) >>> 0) >>> (5)) & 3) === 3)) ? "pedal_drone_3_1" : "slow_2bar");
              } else if ((formId === "nu_hybrid_drop")) {
                hrMode = ((((((h) >>> 0) >>> (5)) & 1) === 0) ? "slow_2bar" : "asymmetric_1_1_2");
              } else if (((chorusPivotMode === 0) && (sU32 > 0))) {
                hrMode = "slow_2bar";
              } else if ((sU32 > 0)) {
                var hrRoll = ((((h) >>> 0) >>> (7)) & 7);
                if (((hrRoll === 1) || (hrRoll === 2))) {
                  hrMode = "slow_2bar";
                } else if ((hrRoll === 3)) {
                  hrMode = "asymmetric_1_1_2";
                } else if ((hrRoll === 4)) {
                  hrMode = "pedal_drone_3_1";
                }
              }
            } else if ((((isLoud && (secBars >= 4)) && (sU32 > 0)) && (((((h) >>> 0) >>> (11)) & 7) === 5))) {
              hrMode = "asymmetric_1_1_2";
            }
            var allowSplitTurnaround = Boolean(((formId !== "blues_12bar") && (((secK === "prechorus") || (formId === "funk_alt_dynamic")) || (((sU32 > 0) && (((((h) >>> 0) >>> (14)) & 3) === 1)) && (secK.indexOf("verse") === 0)))));
            return { "progSeed": outSeed, "pivotTag": pivotTag, "harmonicRhythmMode": hrMode, "allowSplitTurnaround": allowSplitTurnaround };
          }
          function resolveBarChordIndex(hrMode, barIdx, nChords) {
            /* @dqf:L2348 [= MESH] */
            var n = Math.max(1, cleanZero(Math.trunc((nChords || 1))));
            var b = Math.max(0, cleanZero(Math.trunc((barIdx || 0))));
            if ((hrMode === "slow_2bar")) {
              return (cleanZero(Math.trunc((b) / 2)) % n);
            }
            if ((hrMode === "pedal_drone_3_1")) {
              return (((b & 3) < 3) ? 0 : (1 % n));
            }
            if ((hrMode === "asymmetric_1_1_2")) {
              var m4 = (b & 3);
              return ((m4 === 0) ? 0 : ((m4 === 1) ? (1 % n) : (2 % n)));
            }
            return (b % n);
          }
          function pickSectionBarChordPair(secChordsIn, localBarIdxIn, secBarsIn, hrModeIn, allowSplitIn, barLenIn) {
            /* @dqf:L2365 [= MESH] */
            var chs = ((Array.isArray(secChordsIn) && (secChordsIn.length > 0)) ? secChordsIn : [{ "rootNum": 1, "rootDen": 1, "minor": true, "roman": "i", "label": "i (1:1)", "intervals": [[1, 1], [6, 5], [3, 2]] }]);
            var n = chs.length;
            var bIdx = Math.max(0, cleanZero(Math.trunc((localBarIdxIn || 0))));
            var secBars = Math.max(1, cleanZero(Math.trunc((secBarsIn || 4))));
            var barLen = Math.max(4, cleanZero(Math.trunc((barLenIn || 8))));
            var hrMode = String((hrModeIn || "driving_1bar"));
            var curIdx = resolveBarChordIndex(hrMode, bIdx, n);
            var nxtIdx = resolveBarChordIndex(hrMode, (bIdx + 1), n);
            var primary = (chs[curIdx] || chs[0]);
            var nextCh = (chs[nxtIdx] || chs[0]);
            var splitCh = null;
            var isTurnBar = ((bIdx === (secBars - 1)) || ((bIdx & 3) === 3));
            if (((((allowSplitIn && isTurnBar) && (n >= 3)) && (barLen >= 6)) && ((barLen & 1) === 0))) {
              var candSplit = chs[((curIdx + 1) % n)];
              if ((candSplit && ((candSplit.rootNum !== primary.rootNum) || (candSplit.rootDen !== primary.rootDen)))) {
                splitCh = candSplit;
              }
            }
            return { "primary": primary, "split": splitCh, "next": nextCh };
          }
          function encodeMacroSongForm(formIdxOrSpec) {
            /* @dqf:L2388 [= MESH] */
            if (((formIdxOrSpec && ((typeof (formIdxOrSpec)) === "object")) && (!Array.isArray(formIdxOrSpec)))) {
              var fId = String((formIdxOrSpec.formId || "tease_slam"));
              var gId = String((formIdxOrSpec.genreId || "grunge_seattle"));
              var tBars = ((formIdxOrSpec.totalBars === undefined) ? 16 : formIdxOrSpec.totalBars);
              var bLen = ((formIdxOrSpec.barLen === undefined) ? 8 : formIdxOrSpec.barLen);
              var sU32 = ((formIdxOrSpec.seedU32 === undefined) ? 2654435769 : ((formIdxOrSpec.seedU32) >>> 0));
              if (((((((!isSafeIntV3(tBars)) || (tBars < 4)) || (tBars > 2048)) || (!isSafeIntV3(bLen))) || (bLen < 4)) || (bLen > 64))) {
                throw new RangeError("dqf.macro_song_form: totalBars/barLen out of domain (CLASS-39).");
              }
              var baseSeed = ((Array.isArray(formIdxOrSpec.baseProgSeed) && (formIdxOrSpec.baseProgSeed.length >= 2)) ? [cleanZero(Math.trunc((formIdxOrSpec.baseProgSeed[0] || 0))), cleanZero(Math.trunc((formIdxOrSpec.baseProgSeed[1] || 0)))] : [(-56), (-50)]);
              return { "formId": getMacroFormById(fId).id, "genreId": gId, "totalBars": tBars, "barLen": bLen, "baseProgSeed": baseSeed, "seedU32": sU32, "sections": buildMacroFormSectionsInBars(fId, tBars, bLen, sU32) };
            }
            if ((((((typeof (formIdxOrSpec)) !== "number") || (!isSafeIntV3(formIdxOrSpec))) || (formIdxOrSpec < 0)) || (formIdxOrSpec >= MACRO_FORMS_14.length))) {
              throw new RangeError((("dqf.macro_song_form: formIdx must be an integer in [0.." + (MACRO_FORMS_14.length - 1)) + "] (CLASS-39)."));
            }
            return MACRO_FORMS_14[formIdxOrSpec].id;
          }
          function decodeMacroSongForm(formIdOrPlan) {
            /* @dqf:L2408 [= MESH] */
            if (((formIdOrPlan && ((typeof (formIdOrPlan)) === "object")) && (!Array.isArray(formIdOrPlan)))) {
              return { "formId": String((formIdOrPlan.formId || "tease_slam")), "genreId": String((formIdOrPlan.genreId || "grunge_seattle")), "totalBars": Math.max(4, cleanZero(Math.trunc((formIdOrPlan.totalBars || 16)))), "barLen": Math.max(4, cleanZero(Math.trunc((formIdOrPlan.barLen || 8)))), "baseProgSeed": ((Array.isArray(formIdOrPlan.baseProgSeed) && (formIdOrPlan.baseProgSeed.length >= 2)) ? [cleanZero(Math.trunc((formIdOrPlan.baseProgSeed[0] || 0))), cleanZero(Math.trunc((formIdOrPlan.baseProgSeed[1] || 0)))] : [(-56), (-50)]), "seedU32": ((cleanZero(Math.trunc(((formIdOrPlan.seedU32 === undefined) ? 2654435769 : formIdOrPlan.seedU32)))) >>> 0) };
            }
            var f = getMacroFormById(formIdOrPlan);
            for (var i = 0; i < MACRO_FORMS_14.length; i++) {
              if ((MACRO_FORMS_14[i].id === f.id)) {
                return i;
              }
            }
            return 0;
          }
          function verifyCompiledBrick() {
            if (!((!(MACRO_FORMS_14.length !== 14)))) return false;
            var barCounts = [4, 6, 12, 24, 48];
            for (var fi = 0; fi < MACRO_FORMS_14.length; fi++) {
              var fid = MACRO_FORMS_14[fi].id;
              var fSlots = MACRO_FORMS_14[fi].slots;
              for (var fsi = 0; fsi < fSlots.length; fsi++) {
                if (!((!((((fSlots[fsi].kind === "verse1") || (fSlots[fsi].kind === "verse2")) && (!fSlots[fsi].loud)) && ((fSlots[fsi].stemMask4 & 2) === 0))))) return false;
              }
              for (var bi = 0; bi < barCounts.length; bi++) {
                var tb = barCounts[bi];
                var secs = buildMacroFormSectionsInBars(fid, tb, 8, (2654435769 + (fi * 17)));
                var sumB = 0;
                var sumP = 0;
                for (var s = 0; s < secs.length; s++) {
                  if (!((!((secs[s].bars < 1) || (secs[s].pulses !== (secs[s].bars * 8)))))) return false;
                  if (!((!(((((typeof (secs[s].stemMask8)) !== "number") || ((secs[s].stemMask8 & 15) !== secs[s].stemMask4)) || (secs[s].stemMask8 < 0)) || (secs[s].stemMask8 > 255))))) return false;
                  sumB += secs[s].bars;
                  sumP += secs[s].pulses;
                }
                if (!((!((sumB !== tb) || (sumP !== (tb * 8)))))) return false;
              }
            }
            var seenForms = Object.create(null);
            var uniqForms = 0;
            var curS = 2654435769;
            for (var k = 0; k < 16; k++) {
              curS = prngPort.ops.mixU32((((curS + 2654435769)) >>> 0));
              var autoF = resolveAutoMacroForm("grunge_seattle", null, curS);
              if ((!seenForms[autoF])) {
                seenForms[autoF] = 1;
                uniqForms += 1;
              }
            }
            if (!((!(uniqForms < 4)))) return false;
            var vPlan = resolveSectionHarmonyPlan([(-27), (-17)], "verse1", false, "baritone_trio", 8, "l01_unity", 1513922103);
            var cPlan = resolveSectionHarmonyPlan([(-27), (-17)], "chorus1", true, "baritone_trio", 8, "l01_unity", 1513922103);
            var seedChanged = ((vPlan.progSeed[0] !== cPlan.progSeed[0]) || (vPlan.progSeed[1] !== cPlan.progSeed[1]));
            var rhythmChanged = (vPlan.harmonicRhythmMode !== cPlan.harmonicRhythmMode);
            if (!((seedChanged || rhythmChanged))) return false;
            return true;
          }
          var _opsObj = {
            MACRO_FORMS_14: MACRO_FORMS_14,
            deriveSectionStemMask8: deriveSectionStemMask8,
            getMacroFormById: getMacroFormById,
            getCompatibleFormPool: getCompatibleFormPool,
            resolveAutoMacroForm: resolveAutoMacroForm,
            buildMacroFormSectionsInBars: buildMacroFormSectionsInBars,
            resolveSectionHarmonyPlan: resolveSectionHarmonyPlan,
            pickSectionBarChordPair: pickSectionBarChordPair
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeMacroSongForm,
            decode: decodeMacroSongForm,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_band_field);
    })();

    return DQF;
  }

  install_music_band_field._dqfInstallId = "install_music_band_field";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_band_field);
  }
  if (root && root.DQF) {
    root.DQF.install_music_band_field = install_music_band_field;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_band_field: install_music_band_field };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
