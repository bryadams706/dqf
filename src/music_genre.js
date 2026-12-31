/* @dqf-generated-from src/dqf/music_genre.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_genre.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_genre.cart.dqf
 * Bricks (2): dqf.genre_cartridge, dqf.riff_album
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_genre(DQF) {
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
        id: "dqf.genre_cartridge",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_lattice", "dqf.gravity_cartridge"],
        legacyAlias: "genreCartridge",
        pins: { in: "genre_spec", out: "genre_code29" },
        doc: {
          summary: "Bijective 29-bit Int32 genre, 18-bit scale sieve, amp/voicing profile, 3+1 stencil & L02 L_rad / Iso-L_rad riff groove compiler.",
          in: "{ scaleMask18, voicingMode, ampProfile, drumGroove, flairLevel }",
          out: "29-bit signed Int32 cartridge descriptor (1..536870911)",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20"],
          guards: ["Always force tonic bit 0 (mask18 | 1) in 18-bit scale masks and keep 29-bit descriptor strictly positive <= 536870911."]
        },
        datum: function () { return {"scaleMask18": 36001, "voicingMode": 2, "ampProfile": 1, "drumGroove": 0, "flairLevel": 2}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var s20Port = ports["dqf.s20_damper"];
          var mPort = ports["dqf.music_lattice"];
          var gravPort = ports["dqf.gravity_cartridge"];
          var SCALE_LIBRARY_9 = [{"id": "grunge_blues6", "mask18": 36001, "title": "90s Grunge / Blues-6 (1, b3, 4, b5, 5, b7)"}, {"id": "minor_pent5", "mask18": 34977, "title": "Minor Pentatonic (1, b3, 4, 5, b7 \u2022 Utonal Dual)"}, {"id": "aic_phrygian", "mask18": 40099, "title": "Dark Phrygian Sludge (1, b2, b3, 4, b5, 5, b6, b7)"}, {"id": "major_pent5", "mask18": 10313, "title": "Major Pentatonic (1, 2, 3, 5, 6 \u2022 Otonal Bright)"}, {"id": "aeolian7", "mask18": 39081, "title": "Natural Minor / Aeolian (7-Note)"}, {"id": "dorian7", "mask18": 43177, "title": "Dorian Groove (1, 2, b3, 4, 5, 6, b7)"}, {"id": "delta_blues7", "mask18": 19697, "title": "7-Limit Delta Blues (7:6, 5:4 Curl, 7:4)"}, {"id": "ionian_maj7", "mask18": 75977, "title": "Just Major / Ionian (7-Note)"}, {"id": "raw_lattice18", "mask18": 262143, "title": "Unfiltered 18-Interval Z[sqrt(2)] Lattice"}, {"id": "keystone_overtone7", "mask18": 18777, "title": "8-Keystone Overtone Drum (1, 9:8, 7:6, 5:4, 11:8, 3:2, 7:4)"}, {"id": "pell_silver_axis", "mask18": 20105, "title": "Pell \u221a2 Dual-Axis Mirror (1, 9:8, 4:3, 24:17, 17:12, 3:2, 7:4)"}];
          var GENRE_LIBRARY_9 = [{"id": "grunge_seattle", "title": "90s Grunge: Seattle Quiet/Loud (Drop-D)", "tonicHz": 147, "defaultBpm": 118, "progId": "grunge_teen_spirit", "scaleId": "grunge_blues6", "scaleMask18": 36001, "voicingMode": 2, "ampProfile": 1, "drumGroove": 0, "flairLevel": 2, "defaultPocket8": 181}, {"id": "grunge_sludge", "title": "90s Grunge: Dark Phrygian Sludge (Drop-D)", "tonicHz": 147, "defaultBpm": 98, "progId": "grunge_sludge_aic", "scaleId": "aic_phrygian", "scaleMask18": 40099, "voicingMode": 1, "ampProfile": 2, "drumGroove": 1, "flairLevel": 2, "defaultPocket8": 153}, {"id": "grunge_odd7", "title": "90s Grunge: 7/8 Aksak Riff (Drop-D)", "tonicHz": 147, "defaultBpm": 132, "progId": "grunge_black_hole", "scaleId": "minor_pent5", "scaleMask18": 34977, "voicingMode": 1, "ampProfile": 2, "drumGroove": 3, "flairLevel": 2, "defaultPocket8": 109}, {"id": "alt_indie90s", "title": "90s Alt-Rock / Indie Octave Hook (E3)", "tonicHz": 165, "defaultBpm": 126, "progId": "grunge_heart_box", "scaleId": "major_pent5", "scaleMask18": 10313, "voicingMode": 2, "ampProfile": 1, "drumGroove": 0, "flairLevel": 2, "defaultPocket8": 182}, {"id": "chicago_blues", "title": "7-Limit Electric Blues Shuffle (E3)", "tonicHz": 165, "defaultBpm": 112, "progId": "septimal_blues", "scaleId": "delta_blues7", "scaleMask18": 19697, "voicingMode": 3, "ampProfile": 3, "drumGroove": 2, "flairLevel": 2, "defaultPocket8": 213}, {"id": "modal_funk_jazz", "title": "Modal Dorian & Quartal Groove (A3)", "tonicHz": 220, "defaultBpm": 116, "progId": "soul_turnaround", "scaleId": "dorian7", "scaleMask18": 43177, "voicingMode": 4, "ampProfile": 3, "drumGroove": 4, "flairLevel": 2, "defaultPocket8": 173}, {"id": "chip_arcade", "title": "8-Bit NES / Chiptune Hero (C4)", "tonicHz": 264, "defaultBpm": 150, "progId": "aeolian_anthem", "scaleId": "minor_pent5", "scaleMask18": 34977, "voicingMode": 0, "ampProfile": 4, "drumGroove": 0, "flairLevel": 3, "defaultPocket8": 219}, {"id": "synth_outrun", "title": "80s Dark Synthwave / Outrun (A3)", "tonicHz": 220, "defaultBpm": 122, "progId": "synth_outrun_prog", "scaleId": "aeolian7", "scaleMask18": 39081, "voicingMode": 0, "ampProfile": 5, "drumGroove": 5, "flairLevel": 2, "defaultPocket8": 235}, {"id": "dqf_orbital_ji", "title": "Classic DQF Microtonal Orbital JI (C4)", "tonicHz": 264, "defaultBpm": 138, "progId": "aeolian_anthem", "scaleId": "raw_lattice18", "scaleMask18": 262143, "voicingMode": 0, "ampProfile": 0, "drumGroove": 3, "flairLevel": 1, "defaultPocket8": 181}, {"id": "pumpkins_dream", "title": "Smashing Pumpkins: Siamese Dream Wall (Eb3)", "tonicHz": 156, "defaultBpm": 128, "progId": "pumpkins_cherub", "scaleId": "dorian7", "scaleMask18": 43177, "voicingMode": 5, "ampProfile": 6, "drumGroove": 0, "flairLevel": 2, "defaultPocket8": 182}, {"id": "apc_duplex12", "title": "A Perfect Circle: 12/8 Ping-Pong Duplex (C#3)", "tonicHz": 139, "defaultBpm": 136, "progId": "apc_judith", "scaleId": "aeolian7", "scaleMask18": 39081, "voicingMode": 5, "ampProfile": 7, "drumGroove": 6, "flairLevel": 2, "defaultPocket8": 153}, {"id": "staind_baritone", "title": "Staind / 90s Unplugged: Pedal-Drone Baritone (A2)", "tonicHz": 110, "defaultBpm": 104, "progId": "staind_awhile", "scaleId": "aeolian7", "scaleMask18": 39081, "voicingMode": 6, "ampProfile": 1, "drumGroove": 7, "flairLevel": 2, "defaultPocket8": 169}, {"id": "dqf_silver_pell", "title": "DQF Original: Silver-Pell Quadrature Odyssey (D3)", "tonicHz": 147, "defaultBpm": 122, "progId": "apc_judith", "scaleId": "dorian7", "scaleMask18": 43209, "voicingMode": 5, "ampProfile": 1, "drumGroove": 4, "flairLevel": 3, "defaultPocket8": 173}];
          var GENRE_LIBRARY_7 = [];
          var POCKETS_12 = [[1, 0, 1, 1, 0, 1, 1, 0], [1, 1, 0, 1, 0, 1, 1, 0], [1, 0, 0, 1, 1, 0, 1, 0], [1, 0, 1, 0, 1, 1, 0, 1], [1, 0, 0, 1, 0, 0, 1, 0], [1, 0, 0, 1, 0, 1, 0, 0], [1, 0, 1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 1, 0, 0, 1], [1, 1, 0, 0, 1, 0, 1, 0], [1, 0, 1, 1, 0, 0, 1, 0], [1, 0, 1, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 0, 1, 1]];
          var TURN_TAILS_4 = [[1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0]];
          var GENRE_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "tonicHz": 1, "defaultBpm": 1, "progId": 1, "scaleId": 1, "scaleMask18": 1, "voicingMode": 1, "ampProfile": 1, "drumGroove": 1, "flairLevel": 1, "defaultPocket8": 1};
          function checkGenreFieldInt(s, key, defVal, minVal, maxVal) {
            /* @dqf:L166 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("genre." + key));
            if (((n < minVal) || (n > maxVal))) {
              throw new RangeError((((((((("dqf.genre_cartridge.encode: " + key) + "=") + n) + " outside [") + minVal) + "..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeCartridge29(spec) {
            /* @dqf:L179 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "genre.encode");
              if (((cNum < 1) || (cNum > 536870911))) {
                throw new RangeError(("dqf.genre_cartridge.encode: expected 1..536870911, got " + cNum));
              }
              return cleanZero((cNum | 1));
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((36001 | (((2) | 0) << (27))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.genre_cartridge.encode: expected genre spec object or 29-bit integer");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(GENRE_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.genre_cartridge.encode: unknown genre field '" + ks[ki]) + "'"));
              }
            }
            var mask18 = ((checkGenreFieldInt(spec, "scaleMask18", 36001, 1, 262143) & 262143) | 1);
            var vMode = checkGenreFieldInt(spec, "voicingMode", 0, 0, 7);
            var aProf = checkGenreFieldInt(spec, "ampProfile", 0, 0, 7);
            var dGrv = checkGenreFieldInt(spec, "drumGroove", 0, 0, 7);
            var flair = checkGenreFieldInt(spec, "flairLevel", 2, 0, 3);
            return cleanZero(((((mask18 | (((vMode) | 0) << (18))) | (((aProf) | 0) << (21))) | (((dGrv) | 0) << (24))) | (((flair) | 0) << (27))));
          }
          function decodeCartridge29(codeIn) {
            /* @dqf:L209 [= MESH] */
            var w = ((codeIn === undefined) ? 36001 : assertSafeNonNegZeroInt(codeIn, "genre.decode"));
            if (((w < 1) || (w > 536870911))) {
              throw new RangeError(("dqf.genre_cartridge.decode: expected 1..536870911, got " + w));
            }
            return { "code": w, "scaleMask18": ((w & 262143) | 1), "voicingMode": ((((w) >>> 0) >>> (18)) & 7), "ampProfile": ((((w) >>> 0) >>> (21)) & 7), "drumGroove": ((((w) >>> 0) >>> (24)) & 7), "flairLevel": ((((w) >>> 0) >>> (27)) & 3) };
          }
          function extractScaleDegrees(mask18In) {
            /* @dqf:L226 [= MESH] */
            var mOps = mPort.ops;
            var mask = ((cleanZero(Math.trunc((mask18In || 36001))) & 262143) | 1);
            var degs = [];
            for (var i = 0; i < 17; i++) {
              if ((((((mask) >>> 0) >>> (i)) & 1) !== 0)) {
                var c = mOps.CANONICAL_18[i];
                degs.push({ "latIdx": i, "name": c.name, "pair": [c.pair[0], c.pair[1]], "ratio": [c.ratio[0], c.ratio[1]], "centsTenths": mOps.centsTenthsFromRatio(c.ratio[0], c.ratio[1]) });
              }
            }
            return degs;
          }
          function quantizePairToScale(pair, mask18In) {
            /* @dqf:L247 [= MESH] */
            var mOps = mPort.ops;
            var mask = ((cleanZero(Math.trunc((mask18In || 36001))) & 262143) | 1);
            var raw = mOps.pairToRatioInfo(pair[0], pair[1]);
            if ((raw.isRest || (mask === 262143))) {
              return { "num": raw.num, "den": raw.den, "centsTenths": raw.centsTenths, "degIdx": 0 };
            }
            var degs = extractScaleDegrees(mask);
            var best = degs[0];
            var bestIdx = 0;
            var bestDiff = 99999;
            for (var i = 0; i < degs.length; i++) {
              var df = Math.abs((degs[i].centsTenths - raw.centsTenths));
              if ((df < bestDiff)) {
                bestDiff = df;
                best = degs[i];
                bestIdx = i;
              }
            }
            return { "num": best.ratio[0], "den": best.ratio[1], "centsTenths": best.centsTenths, "degIdx": bestIdx };
          }
          function findIsoLradTwinSeed(seedPair) {
            /* @dqf:L271 [= MESH] */
            var mOps = mPort.ops;
            var l02Ops = l02Port.ops;
            var a0 = cleanZero(Math.trunc(((seedPair && seedPair[0]) || 24)));
            var b0 = cleanZero(Math.trunc(((seedPair && seedPair[1]) || 17)));
            if (((a0 === 0) && (b0 === 0))) {
              a0 = 24;
              b0 = 17;
            }
            var orb = mOps.encodeOrbit53(a0, b0);
            var cT = clampIntV3((orb.crcV2 || 2), 1, 5);
            var dT = clampIntV3((orb.dSnap || 2), 1, 4);
            var census = l02Ops.expandPreimages(cT, dT);
            var pool = ((census.basalWindow && (census.basalWindow.length >= 2)) ? census.basalWindow : (census.orderedCone || [[12, 2], [23, 5]]));
            if ((pool.length === 0)) {
              return [(b0 || 5), (a0 || 7)];
            }
            var leadFirstIsSwap = Boolean(((orb.ops && (orb.ops.length > 0)) && (orb.ops[0] === 0)));
            var absA = Math.abs(a0);
            var absB = Math.abs(b0);
            var fallback = null;
            var startIdx = (((absA * 7) + (absB * 3)) % pool.length);
            for (var i = 0; i < pool.length; i++) {
              var cand = pool[((startIdx + i) % pool.length)];
              if ((!((cand[0] === absA) && (cand[1] === absB)))) {
                if ((!fallback)) {
                  fallback = cand;
                }
                var cOrb = mOps.encodeOrbit53(cand[0], cand[1]);
                var candFirstSwap = Boolean(((cOrb.ops && (cOrb.ops.length > 0)) && (cOrb.ops[0] === 0)));
                if ((candFirstSwap !== leadFirstIsSwap)) {
                  return [((a0 < 0) ? (-cand[0]) : cand[0]), ((b0 < 0) ? (-cand[1]) : cand[1])];
                }
              }
            }
            var pick = (fallback || pool[0]);
            return [((a0 < 0) ? (-pick[0]) : pick[0]), ((b0 < 0) ? (-pick[1]) : pick[1])];
          }
          function buildOrbitGateMaskForBar(seedPair, activePulsesIn, fullBarLenIn, reverseExpansion) {
            /* @dqf:L312 [= MESH] */
            var mOps = mPort.ops;
            var activePulses = clampIntV3(cleanZero(Math.trunc((activePulsesIn || 8))), 2, 16);
            var fullBarLen = clampIntV3(cleanZero(Math.trunc((fullBarLenIn || activePulses))), activePulses, 16);
            var sa = cleanZero(Math.trunc(((seedPair && seedPair[0]) || 24)));
            var sb = cleanZero(Math.trunc(((seedPair && seedPair[1]) || 17)));
            if (((sa === 0) && (sb === 0))) {
              sa = 24;
              sb = 17;
            }
            var orb = mOps.encodeOrbit53(sa, sb);
            var rawSt = (((orb && Array.isArray(orb.states)) && (orb.states.length > 0)) ? orb.states : [{ "pair": [3, 2], "op": 1 }, { "pair": [0, 0], "op": 7 }]);
            var nonZero = [];
            for (var i = 0; i < rawSt.length; i++) {
              var st = rawSt[i];
              if ((!((st.pair[0] === 0) && (st.pair[1] === 0)))) {
                nonZero.push({ "pair": [st.pair[0], st.pair[1]], "op": st.op, "pw": mOps.gatePulseWeight(st.op, true), "isDatumZero": false });
              }
            }
            if ((nonZero.length === 0)) {
              nonZero.push({ "pair": [3, 2], "op": 1, "pw": 2, "isDatumZero": false });
            }
            var cycle = [];
            var accBack = 2;
            for (var stepBack = 0; stepBack < nonZero.length; stepBack++) {
              var r = ((nonZero.length - 1) - stepBack);
              if ((accBack < (activePulses + 2))) {
                cycle.unshift(nonZero[r]);
                accBack = (accBack + nonZero[r].pw);
              }
            }
            cycle.push({ "pair": [0, 0], "op": 7, "pw": 2, "isDatumZero": true });
            if (reverseExpansion) {
              var revC = [];
              for (var stepRevI = 0; stepRevI < cycle.length; stepRevI++) {
                revC.push(cycle[((cycle.length - 1) - stepRevI)]);
              }
              cycle = revC;
            }
            var hitMask = [];
            for (var z = 0; z < fullBarLen; z++) {
              hitMask.push(0);
            }
            var accentMask16 = 0;
            var p0ChugMask16 = 0;
            var steps = [];
            var tCur = 0;
            var idxC = 0;
            var _wbCap_1 = 48, _wbCnt_1 = 0;
            while (((tCur < activePulses) && (idxC < 32))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.genre_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var item = cycle[(idxC % cycle.length)];
              idxC = (idxC + 1);
              var rem = (activePulses - tCur);
              var dur = Math.max(1, Math.min(((item.isDatumZero && (rem === 3)) ? 3 : item.pw), rem));
              hitMask[tCur] = 1;
              if (((item.op === 0) && (dur === 1))) {
                p0ChugMask16 = (p0ChugMask16 | (((1) | 0) << (tCur)));
              } else {
                accentMask16 = (accentMask16 | (((1) | 0) << (tCur)));
              }
              steps.push({ "relPulse": tCur, "durPulses": dur, "op": item.op, "pair": [item.pair[0], item.pair[1]], "isDatumZero": item.isDatumZero });
              tCur = (tCur + dur);
            }
            return { "hitMask": hitMask, "accentMask16": cleanZero(accentMask16), "p0ChugMask16": cleanZero(p0ChugMask16), "steps": steps, "lRad": orb.lRad };
          }
          function applyDottedQ12MicroTimingGenre(noteList, bLen, bCycle, fillFlag, gCfg, baseA, baseB) {
            /* @dqf:L397 [= MESH] */
            for (var i = 0; i < noteList.length; i++) {
              var n = noteList[i];
              var initOff12 = ((n.off12 !== undefined) ? cleanZero(Math.trunc(n.off12)) : (n.subHalf ? 6 : 0));
              var initDur12 = ((n.dur12 !== undefined) ? cleanZero(Math.trunc(n.dur12)) : Math.max(3, ((n.durPulses * 12) - initOff12)));
              n.off12 = initOff12;
              n.dur12 = initDur12;
            }
            if (((fillFlag || (gCfg.flairLevel < 1)) || (bLen < 6))) {
              return 0;
            }
            var dottedMask = 0;
            var k = 0;
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while (((k + 1) < noteList.length)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.genre_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var a = noteList[k];
              var b = noteList[(k + 1)];
              if (((((((a.off12 === 0) && (a.durPulses === 1)) && (b.relPulse === (a.relPulse + 1))) && (b.durPulses === 1)) && (!b.palm)) && (!b.anticipateNext))) {
                var wantDot8 = Boolean(((((b.off12 === 6) || ((a.relPulse === 0) && (((bCycle + Math.abs(baseA)) & 1) === 0))) || ((a.relPulse === 4) && (((bCycle + Math.abs(baseB)) & 1) === 1))) || ((a.relPulse === 2) && (bCycle === 2))));
                if (wantDot8) {
                  var useSnap32 = Boolean(((((gCfg.flairLevel >= 2) && (bCycle === 2)) && (a.relPulse === 2)) && (!a.palm)));
                  if (useSnap32) {
                    a.dur12 = 18;
                    b.off12 = 9;
                    b.dur12 = 3;
                    b.subHalf = 1;
                    b.dottedRole = "snap_32nd";
                  } else {
                    a.dur12 = 18;
                    b.off12 = 6;
                    b.dur12 = 6;
                    b.subHalf = 1;
                    a.dottedRole = "dotted_8th";
                    b.dottedRole = "pickup_16th";
                  }
                  dottedMask = (dottedMask | (((1) | 0) << (a.relPulse)));
                  k = (k + 2);
                } else {
                  k = (k + 1);
                }
              } else {
                k = (k + 1);
              }
            }
            return cleanZero(dottedMask);
          }
          function buildRiffBarNotes(seedPair, code29, barInCycle, sectionKind, optPocketMask8, optNextRootRatio, optBarLen, optGravityCode16, optChStage, optGrooveMode) {
            /* @dqf:L450 [= MESH] */
            var mOps = mPort.ops;
            var s20Ops = s20Port.ops;
            var gravOps = gravPort.ops;
            var cfg = decodeCartridge29(((code29 === undefined) ? 36001 : code29));
            var degs = extractScaleDegrees(cfg.scaleMask18);
            var nDeg = Math.max(1, degs.length);
            var barLen = (((optBarLen && (optBarLen >= 5)) && (optBarLen <= 16)) ? cleanZero(Math.trunc(optBarLen)) : ((cfg.drumGroove === 6) ? 12 : ((cfg.drumGroove === 3) ? 7 : 8)));
            var baseA = cleanZero(Math.trunc(((seedPair && seedPair[0]) || 7)));
            var baseB = cleanZero(Math.trunc(((seedPair && seedPair[1]) || 5)));
            var gravCode16 = (((((typeof (optGravityCode16)) === "number") && (optGravityCode16 > 131072)) && (optGravityCode16 < 196608)) ? cleanZero(Math.trunc(optGravityCode16)) : 0);
            var grooveMode = String((optGrooveMode || "stencil_pocket"));
            var useL02Groove = (((grooveMode === "l02_hybrid") || (grooveMode === "iso_lrad_counter")) || (grooveMode === "l02_raw_walk"));
            var effSeed = ((barInCycle === 2) ? [(baseA + (2 * baseB)), (baseA + baseB)] : ((barInCycle === 1) ? [baseA, (-baseB)] : [baseA, baseB]));
            var syr = mOps.encodeOrbit53((effSeed[0] || 7), (effSeed[1] || 5));
            var hitArr = [];
            var pMask = (cleanZero(Math.trunc((optPocketMask8 || 0))) & 255);
            if ((barLen === 12)) {
              hitArr = [1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1];
              if ((pMask > 0)) {
                for (var b12 = 0; b12 < 8; b12++) {
                  hitArr[b12] = ((((pMask) >>> 0) >>> (b12)) & 1);
                }
              }
            } else {
              if ((barLen === 10)) {
                hitArr = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0];
                if ((pMask > 0)) {
                  for (var b10 = 0; b10 < 10; b10++) {
                    if ((((b10 === 0) || (b10 === 3)) || (b10 === 6))) {
                      hitArr[b10] = 1;
                    } else {
                      hitArr[b10] = ((((pMask) >>> 0) >>> ((b10 & 7))) & 1);
                    }
                  }
                }
              } else {
                if ((barLen === 6)) {
                  hitArr = [1, 0, 1, 1, 0, 1];
                  if ((pMask > 0)) {
                    for (var b6 = 0; b6 < 6; b6++) {
                      hitArr[b6] = (((b6 === 0) || (b6 === 3)) ? 1 : ((((pMask) >>> 0) >>> (b6)) & 1));
                    }
                  }
                } else {
                  if ((pMask > 0)) {
                    hitArr = [];
                    for (var b = 0; b < barLen; b++) {
                      hitArr.push(((((pMask) >>> 0) >>> ((b & 7))) & 1));
                    }
                  } else {
                    if ((barLen === 7)) {
                      hitArr = [1, 0, 1, 1, 0, 1, 1];
                    } else {
                      var pIdx12 = (((baseA === 7) && (baseB === 5)) ? ((Math.abs(baseA) + Math.abs(baseB)) & 3) : ((((Math.abs(baseA) * 3) + (Math.abs(baseB) * 5)) + barInCycle) % POCKETS_12.length));
                      hitArr = POCKETS_12[pIdx12].slice(0);
                    }
                  }
                }
              }
            }
            var watchdog = s20Ops.phaseWatchdog135(barInCycle, 0, 0, 0);
            var isFillBar = Boolean(watchdog.tripped);
            var isChorusSec = ((((sectionKind === "chorus1") || (sectionKind === "chorus2")) || (sectionKind === "chorus3")) || (sectionKind === "climax"));
            var isVerseSec = ((sectionKind === "verse1") || (sectionKind === "verse2"));
            var gravField = ((gravCode16 > 0) ? gravOps.resolveActiveField(gravCode16, sectionKind, isChorusSec) : null);
            var activeTransMode = (gravField ? gravField.transitionMode : 0);
            if ((isFillBar && (activeTransMode === 2))) {
              hitArr = gravOps.getAmmannHemiolaMask(barLen);
            } else {
              if ((isFillBar && (cfg.flairLevel >= 1))) {
                var tailPat = TURN_TAILS_4[((Math.abs(baseA) + Math.abs(baseB)) & 3)];
                var fStart = Math.max(0, (barLen - Math.min(4, (barLen - 2))));
                hitArr[0] = 1;
                if ((((barLen >= 6) && (hitArr[2] === 0)) && (hitArr[3] === 0))) {
                  hitArr[2] = 1;
                }
                for (var f = fStart; f < barLen; f++) {
                  hitArr[f] = tailPat[((f - fStart) & 3)];
                }
                var cntFillHits = 0;
                for (var cfh = 0; cfh < barLen; cfh++) {
                  if ((hitArr[cfh] !== 0)) {
                    cntFillHits = (cntFillHits + 1);
                  }
                }
                for (var stepPad = 0; stepPad < barLen; stepPad++) {
                  var padF = ((barLen - 1) - stepPad);
                  if (((cntFillHits < 4) && (hitArr[padF] === 0))) {
                    hitArr[padF] = 1;
                    cntFillHits = (cntFillHits + 1);
                  }
                }
              } else {
                if (((barInCycle === 1) && (barLen >= 6))) {
                  hitArr[(barLen - 1)] = 0;
                  if ((barLen >= 7)) {
                    hitArr[(barLen - 2)] = 0;
                  }
                  if ((hitArr[0] === 0)) {
                    hitArr[0] = 1;
                  }
                } else {
                  if (((isVerseSec && (barInCycle === 0)) && (barLen >= 7))) {
                    hitArr[(barLen - 1)] = 0;
                  } else {
                    if (((isChorusSec && (!isFillBar)) && (barLen >= 6))) {
                      hitArr[0] = 1;
                      if ((barLen >= 8)) {
                        hitArr[1] = 0;
                        if ((((hitArr[4] === 1) && (hitArr[5] === 1)) && (hitArr[6] === 1))) {
                          hitArr[5] = 0;
                        }
                      }
                      if ((((barInCycle === 0) || (barInCycle === 2)) && (barLen >= 7))) {
                        hitArr[(barLen - 2)] = 0;
                        hitArr[(barLen - 1)] = 1;
                      }
                    }
                  }
                }
              }
            }
            if ((gravField && ((!isFillBar) || (activeTransMode === 2)))) {
              hitArr = gravOps.biasRhythmPocket(hitArr, gravField, barInCycle, barLen, isFillBar, baseA, baseB);
            }
            var lastHitT = 0;
            for (var lh = 0; lh < barLen; lh++) {
              if ((hitArr[lh] !== 0)) {
                lastHitT = lh;
              }
            }
            var openTensionDeg = ((nDeg > 1) ? 1 : 0);
            var bestFifthDiff = 99999;
            for (var d5 = 0; d5 < nDeg; d5++) {
              var df5 = Math.abs((degs[d5].centsTenths - 7020));
              if ((df5 < bestFifthDiff)) {
                bestFifthDiff = df5;
                openTensionDeg = d5;
              }
            }
            var chorusHookStartDeg = ((nDeg >= 3) ? Math.min((nDeg - 1), 2) : openTensionDeg);
            var turnaroundDeg = ((nDeg > 1) ? (nDeg - 1) : 0);
            if (((Array.isArray(optNextRootRatio) && (optNextRootRatio.length === 2)) && (optNextRootRatio[1] > 0))) {
              var nxtFold = mOps.foldOctaveRatio(optNextRootRatio[0], optNextRootRatio[1]);
              var nxtCents = mOps.centsTenthsFromRatio(nxtFold[0], nxtFold[1]);
              var bestTurnDiff = 99999;
              for (var dt = 0; dt < nDeg; dt++) {
                var rawDist = Math.abs((degs[dt].centsTenths - nxtCents));
                var circDist = Math.min(rawDist, (12000 - rawDist));
                var score = Math.abs((circDist - 1800));
                if (((circDist > 400) && (score < bestTurnDiff))) {
                  bestTurnDiff = score;
                  turnaroundDeg = dt;
                }
              }
            }
            var notes = [];
            if ((useL02Groove && (!(isFillBar && (activeTransMode === 2))))) {
              var isRevPsi = (barInCycle === 1);
              var activeP = (((isRevPsi && (barLen >= 7)) && (!isFillBar)) ? (barLen - 1) : barLen);
              var leadGate = buildOrbitGateMaskForBar(effSeed, activeP, barLen, isRevPsi);
              var twinSeed = ((grooveMode === "iso_lrad_counter") ? findIsoLradTwinSeed(effSeed) : [effSeed[0], effSeed[1]]);
              var rhyGate = ((grooveMode === "iso_lrad_counter") ? buildOrbitGateMaskForBar(twinSeed, barLen, barLen, (!isRevPsi)) : leadGate);
              var hasSusWellL02 = Boolean((gravField && (((gravField.pullA10 > 0) && (((gravField.wellA === 1) || (gravField.wellA === 3)) || (gravField.wellA === 7))) || ((gravField.pullB10 > 0) && (((gravField.wellB === 1) || (gravField.wellB === 3)) || (gravField.wellB === 7))))));
              var hasPushWellL02 = Boolean((gravField && (((gravField.pullA10 >= 512) && (gravField.wellA === 6)) || (((gravField.pullB10 >= 512) && (gravField.wellB === 6)) && (gravField.mode === "parallel")))));
              var prevL02Deg = (isChorusSec ? chorusHookStartDeg : 0);
              for (var gsI = 0; gsI < leadGate.steps.length; gsI++) {
                var gs = leadGate.steps[gsI];
                var isLastGs = (gsI === (leadGate.steps.length - 1));
                var propL02Deg = 0;
                if ((isFillBar && isLastGs)) {
                  propL02Deg = (((activeTransMode === 1) && (nDeg > 2)) ? (nDeg - 1) : turnaroundDeg);
                } else {
                  if (gs.isDatumZero) {
                    propL02Deg = ((((barInCycle === 0) && (grooveMode !== "l02_raw_walk")) && (nDeg > 2)) ? openTensionDeg : ((isChorusSec && (gs.relPulse === 0)) ? chorusHookStartDeg : 0));
                  } else {
                    propL02Deg = quantizePairToScale(gs.pair, cfg.scaleMask18).degIdx;
                    if (((((grooveMode !== "l02_raw_walk") && (gsI > 0)) && (propL02Deg === prevL02Deg)) && (nDeg > 2))) {
                      var nudge = ((((gs.op === 0) || (gs.op === 1)) || (gs.op === 3)) ? 1 : (-1));
                      propL02Deg = ((((propL02Deg + nudge) % nDeg) + nDeg) % nDeg);
                    }
                  }
                }
                if ((((gravField && (gravField.mode !== "neutral")) && (!((isFillBar && isLastGs) && (activeTransMode === 1)))) && (!((grooveMode === "l02_raw_walk") && gs.isDatumZero)))) {
                  propL02Deg = gravOps.pullScaleDegreeStep(degs, propL02Deg, prevL02Deg, gs.relPulse, barLen, barInCycle, optChStage, gravField);
                }
                prevL02Deg = propL02Deg;
                var chosenL02 = degs[propL02Deg];
                if ((((cfg.scaleMask18 !== 40099) && (chosenL02.ratio[0] === 17)) && (chosenL02.ratio[1] === 12))) {
                  propL02Deg = Math.min((nDeg - 1), (propL02Deg + 1));
                  chosenL02 = degs[propL02Deg];
                }
                var isRockChugL02 = (((cfg.ampProfile === 1) || (cfg.ampProfile === 2)) || (cfg.ampProfile === 6));
                var isPalmL02 = Boolean((((((((((!isFillBar) && (grooveMode !== "l02_raw_walk")) && (!isChorusSec)) && (!hasSusWellL02)) && isRockChugL02) && (gs.op === 0)) && (gs.durPulses === 1)) && (gs.relPulse > 0)) && ((gs.relPulse & 1) === 1)));
                if (isPalmL02) {
                  chosenL02 = degs[0];
                }
                var isAccelLaunchL02 = Boolean(((isFillBar && (activeTransMode === 3)) && isLastGs));
                var octL02 = 1;
                if ((!isPalmL02)) {
                  if ((isAccelLaunchL02 && (sectionKind !== "intro"))) {
                    octL02 = 2;
                  } else {
                    if ((((((barInCycle === 2) && (gs.op >= 1)) && (gs.op <= 4)) && (gsI === 1)) && (sectionKind !== "intro"))) {
                      octL02 = 2;
                    } else {
                      if (((((cfg.ampProfile === 4) && (gs.op >= 1)) && (gs.op <= 4)) && ((barInCycle === 2) || isChorusSec))) {
                        octL02 = 2;
                      }
                    }
                  }
                }
                var harmL02 = null;
                if ((((!isPalmL02) && (cfg.flairLevel >= 2)) && ((sectionKind === "chorus2") || (((cfg.voicingMode === 1) && (sectionKind === "chorus1")) && (gs.durPulses >= 2))))) {
                  var hDegL02 = (degs[((propL02Deg + 2) % nDeg)] || chosenL02);
                  var hfL02 = mOps.foldOctaveRatio((hDegL02.ratio[0] * chosenL02.ratio[1]), (hDegL02.ratio[1] * chosenL02.ratio[0]));
                  harmL02 = (((hfL02[0] === 1) && (hfL02[1] === 1)) ? [2, 1] : hfL02);
                }
                var roleL02 = (isAccelLaunchL02 ? "l01_accel_slide" : ((isFillBar && (gs.relPulse >= (barLen - 4))) ? "tick3_fill" : (isPalmL02 ? "gate1_chug" : ((octL02 > 1) ? "pell_arch_peak" : (gs.isDatumZero ? "p7_datum_lock" : ((gs.op === 0) ? "p0_swap_1p" : "p_snap_2p"))))));
                var graceDegL02 = Math.max(0, (propL02Deg - 1));
                if ((((cfg.scaleMask18 !== 40099) && (degs[graceDegL02].ratio[0] === 17)) && (degs[graceDegL02].ratio[1] === 12))) {
                  graceDegL02 = Math.max(0, (graceDegL02 - 1));
                }
                notes.push({ "relPulse": gs.relPulse, "durPulses": gs.durPulses, "ratio": [chosenL02.ratio[0], chosenL02.ratio[1]], "octaveMul": octL02, "role": roleL02, "gate": ((gs.op === 0) ? 1 : (gs.isDatumZero ? 0 : 2)), "l02Op": gs.op, "palm": isPalmL02, "transitionSlide": isAccelLaunchL02, "anticipateNext": Boolean(((((!isFillBar) && (hasPushWellL02 || (isChorusSec && ((barInCycle === 0) || (barInCycle === 2))))) && ((gs.relPulse + gs.durPulses) >= barLen)) && (gs.durPulses === 1))), "graceFromRatio": (isAccelLaunchL02 ? [degs[graceDegL02].ratio[0], degs[graceDegL02].ratio[1]] : ((((((((!isFillBar) && (cfg.flairLevel >= 1)) && (gs.op >= 1)) && (gs.op <= 4)) && (gs.durPulses >= 2)) && (propL02Deg > 0)) && (gsI === 0)) ? [degs[graceDegL02].ratio[0], degs[graceDegL02].ratio[1]] : null)), "harmonyRatio": harmL02 });
              }
              var dotMaskL02 = applyDottedQ12MicroTimingGenre(notes, barLen, barInCycle, isFillBar, cfg, baseA, baseB);
              return { "barLen": barLen, "isFillBar": isFillBar, "transitionMode": activeTransMode, "grooveMode": grooveMode, "twinSeed": twinSeed, "l02AccentMask": rhyGate.accentMask16, "l02ChugMask": rhyGate.p0ChugMask16, "dottedBounceMask": dotMaskL02, "hitMask": leadGate.hitMask, "notes": notes };
            }
            var startDegByBar = (isChorusSec ? [chorusHookStartDeg, Math.min((nDeg - 1), Math.max(1, openTensionDeg)), Math.min((nDeg - 1), Math.max(chorusHookStartDeg, (nDeg - 2))), Math.min((nDeg - 1), Math.max(1, (chorusHookStartDeg - 1)))] : [0, Math.min((nDeg - 1), Math.max(1, cleanZero(Math.trunc((nDeg) / 2)))), Math.min((nDeg - 1), Math.max(1, Math.min((nDeg - 2), (openTensionDeg + 1)))), Math.min((nDeg - 1), Math.max(0, openTensionDeg))]);
            var curDeg = (startDegByBar[(barInCycle & 3)] || 0);
            var prevChosenDeg = curDeg;
            var hitOrdinal = 0;
            for (var t = 0; t < barLen; t++) {
              var l2 = hitArr[(((t - 2) + barLen) % barLen)];
              var l1 = hitArr[(((t - 1) + barLen) % barLen)];
              var r1 = hitArr[((t + 1) % barLen)];
              var r2 = hitArr[((t + 2) % barLen)];
              var st16 = s20Ops.classifyStencil16(l2, l1, r1, r2);
              if ((hitArr[t] === 0)) {
                if ((((sectionKind === "verse2") && (cfg.flairLevel >= 2)) && ((t === 1) || (t === 4)))) {
                  var wcSub = (s20Ops.WC_COMP[st16.subtype] || 44);
                  var wcDeg = degs[((t + (wcSub & 3)) % nDeg)];
                  notes.push({ "relPulse": t, "durPulses": 1, "ratio": [wcDeg.ratio[0], wcDeg.ratio[1]], "octaveMul": 2, "role": "wc_octave", "gate": st16.gate, "palm": false, "graceFromRatio": null, "harmonyRatio": null });
                }
              } else {
                var opLen = Math.max(1, (syr.ops.length - 1));
                var op = syr.ops[((t + barInCycle) % opLen)];
                var stMod = Math.max(1, ((syr.states ? syr.states.length : 1) - 1));
                var stPair = ((syr.states && syr.states[((hitOrdinal + barInCycle) % stMod)]) ? syr.states[((hitOrdinal + barInCycle) % stMod)].pair : effSeed);
                var qStateDeg = quantizePairToScale(stPair, cfg.scaleMask18).degIdx;
                if ((hitOrdinal === 0)) {
                  curDeg = (startDegByBar[(barInCycle & 3)] || 0);
                } else {
                  if (((isFillBar && (cfg.flairLevel >= 1)) && (t >= (barLen - 4)))) {
                    if ((t === lastHitT)) {
                      curDeg = (((activeTransMode === 1) && (nDeg > 2)) ? (nDeg - 1) : turnaroundDeg);
                    } else {
                      var remSteps = (lastHitT - t);
                      curDeg = ((((turnaroundDeg + ((baseB >= 0) ? remSteps : (-remSteps))) % nDeg) + nDeg) % nDeg);
                    }
                  } else {
                    if ((((barInCycle === 0) && (t === lastHitT)) && (nDeg > 2))) {
                      curDeg = openTensionDeg;
                    } else {
                      var stepDelta = ((op === 0) ? 1 : ((op === 1) ? 2 : ((op === 2) ? (-2) : ((op === 3) ? 1 : (-1)))));
                      if ((((hitOrdinal & 1) === 1) && (qStateDeg !== curDeg))) {
                        curDeg = qStateDeg;
                      } else {
                        curDeg = ((((curDeg + stepDelta) % nDeg) + nDeg) % nDeg);
                      }
                    }
                  }
                }
                if (((gravField && (gravField.mode !== "neutral")) && (!((isFillBar && (t === lastHitT)) && (activeTransMode === 1))))) {
                  curDeg = gravOps.pullScaleDegreeStep(degs, curDeg, prevChosenDeg, t, barLen, barInCycle, optChStage, gravField);
                }
                prevChosenDeg = curDeg;
                hitOrdinal = (hitOrdinal + 1);
                var chosen = degs[curDeg];
                var nextGap = 1;
                var _wbCap_3 = 8, _wbCnt_3 = 0;
                while ((((nextGap < 3) && ((t + nextGap) < barLen)) && (hitArr[(t + nextGap)] === 0))) {
                  if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.genre_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                  nextGap = (nextGap + 1);
                }
                var hasSustainWell = Boolean((gravField && (((gravField.pullA10 > 0) && (((gravField.wellA === 1) || (gravField.wellA === 3)) || (gravField.wellA === 7))) || ((gravField.pullB10 > 0) && (((gravField.wellB === 1) || (gravField.wellB === 3)) || (gravField.wellB === 7))))));
                var hasPushWell = Boolean((gravField && (((gravField.pullA10 >= 512) && (gravField.wellA === 6)) || (((gravField.pullB10 >= 512) && (gravField.wellB === 6)) && (gravField.mode === "parallel")))));
                var durP = ((isFillBar && (activeTransMode === 2)) ? Math.min(2, nextGap) : (((!isFillBar) && (nextGap > 1)) ? nextGap : 1));
                if ((((cfg.scaleMask18 !== 40099) && (chosen.ratio[0] === 17)) && (chosen.ratio[1] === 12))) {
                  curDeg = Math.min((nDeg - 1), (curDeg + 1));
                  chosen = degs[curDeg];
                }
                var octMul = 1;
                var isPalm = false;
                var isAccelSlideLaunch = Boolean(((isFillBar && (activeTransMode === 3)) && (t === lastHitT)));
                var roleTag = ((isFillBar && (activeTransMode === 2)) ? "ammann_shear" : (isAccelSlideLaunch ? "l01_accel_slide" : ((isFillBar && (t >= (barLen - 4))) ? "tick3_fill" : ((barInCycle === 2) ? "pell_arch" : (isChorusSec ? "chorus_hook" : "riff_anchor")))));
                if (((!isFillBar) && (cfg.flairLevel >= 1))) {
                  var isRockChugGenre = (((cfg.ampProfile === 1) || (cfg.ampProfile === 2)) || (cfg.ampProfile === 6));
                  if (((((((!isChorusSec) && (!hasSustainWell)) && ((st16.gate === 1) || ((((t & 1) === 1) && (r1 === 1)) && (durP === 1)))) && (t > 0)) && (barInCycle !== 2)) && isRockChugGenre)) {
                    isPalm = true;
                    chosen = degs[0];
                    durP = 1;
                    roleTag = "gate1_chug";
                  } else {
                    if ((((barInCycle === 2) && (hitOrdinal === 2)) && (sectionKind !== "intro"))) {
                      octMul = 2;
                      roleTag = "pell_arch_peak";
                    } else {
                      if (((st16.gate === 2) && ((((barInCycle === 2) || (sectionKind === "chorus2")) || (sectionKind === "bridge")) || (cfg.ampProfile === 4)))) {
                        octMul = 2;
                        roleTag = "gate2_octave";
                      } else {
                        if (((st16.gate === 4) && (cfg.flairLevel >= 3))) {
                          octMul = 2;
                          roleTag = "gate4_pinch";
                        }
                      }
                    }
                  }
                } else {
                  if ((isAccelSlideLaunch && (sectionKind !== "intro"))) {
                    octMul = 2;
                  }
                }
                var harmRat = null;
                if ((((!isPalm) && (cfg.flairLevel >= 2)) && ((sectionKind === "chorus2") || (((cfg.voicingMode === 1) && (sectionKind === "chorus1")) && (durP >= 2))))) {
                  var hDeg = (degs[((curDeg + 2) % nDeg)] || chosen);
                  var hfRel = mOps.foldOctaveRatio((hDeg.ratio[0] * chosen.ratio[1]), (hDeg.ratio[1] * chosen.ratio[0]));
                  harmRat = (((hfRel[0] === 1) && (hfRel[1] === 1)) ? [2, 1] : hfRel);
                }
                var useSubHalf16 = Boolean((((((((((!isFillBar) && (!isPalm)) && (cfg.flairLevel >= 1)) && (durP === 1)) && (t > 0)) && (t < (barLen - 1))) && (r1 === 1)) && (l1 === 0)) && ((((t + barInCycle) + Math.abs(baseA)) & 3) === 1)));
                var graceDegSt = Math.max(0, (curDeg - 1));
                if ((((cfg.scaleMask18 !== 40099) && (degs[graceDegSt].ratio[0] === 17)) && (degs[graceDegSt].ratio[1] === 12))) {
                  graceDegSt = Math.max(0, (graceDegSt - 1));
                }
                notes.push({ "relPulse": t, "durPulses": durP, "subHalf": (useSubHalf16 ? 1 : 0), "ratio": [chosen.ratio[0], chosen.ratio[1]], "octaveMul": octMul, "role": roleTag, "gate": st16.gate, "palm": isPalm, "transitionSlide": isAccelSlideLaunch, "anticipateNext": Boolean((((!isFillBar) && ((hasPushWell || (isChorusSec && ((barInCycle === 0) || (barInCycle === 2)))) || (barInCycle === 1))) && (t === (barLen - 1)))), "graceFromRatio": (isAccelSlideLaunch ? [degs[graceDegSt].ratio[0], degs[graceDegSt].ratio[1]] : (((((!isFillBar) && (cfg.flairLevel >= 1)) && (st16.gate === 3)) && (curDeg > 0)) ? [degs[graceDegSt].ratio[0], degs[graceDegSt].ratio[1]] : null)), "harmonyRatio": harmRat });
              }
            }
            var dotMask = applyDottedQ12MicroTimingGenre(notes, barLen, barInCycle, isFillBar, cfg, baseA, baseB);
            return { "barLen": barLen, "isFillBar": isFillBar, "transitionMode": activeTransMode, "dottedBounceMask": dotMask, "hitMask": hitArr, "notes": notes };
          }
          function getGenreById(id) {
            /* @dqf:L919 [= MESH] */
            for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
              if ((GENRE_LIBRARY_9[i].id === id)) {
                return GENRE_LIBRARY_9[i];
              }
            }
            return GENRE_LIBRARY_9[0];
          }
          function getScaleById(id) {
            /* @dqf:L930 [= MESH] */
            for (var i = 0; i < SCALE_LIBRARY_9.length; i++) {
              if ((SCALE_LIBRARY_9[i].id === id)) {
                return SCALE_LIBRARY_9[i];
              }
            }
            return SCALE_LIBRARY_9[0];
          }
          GENRE_LIBRARY_7 = GENRE_LIBRARY_9;
          function verifyCompiledBrick() {
            for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
              var g = GENRE_LIBRARY_9[i];
              var code = encodeCartridge29(g);
              var dec = decodeCartridge29(code);
              if (!(((((((code > 0) && (dec.scaleMask18 === g.scaleMask18)) && (dec.voicingMode === g.voicingMode)) && (dec.ampProfile === g.ampProfile)) && (dec.drumGroove === g.drumGroove)) && (dec.flairLevel === g.flairLevel)))) return false;
            }
            var q = quantizePairToScale([24, 17], 36001);
            if (!(((q.num === 17) && (q.den === 12)))) return false;
            var gCode0 = encodeCartridge29(GENRE_LIBRARY_9[0]);
            var uniqRats = {};
            var uniqCnt = 0;
            for (var bc = 0; bc < 4; bc++) {
              var bTest = buildRiffBarNotes([7, 5], gCode0, bc, "verse1", 181, [4, 3]);
              if ((bc === 1)) {
                if (!(((bTest.hitMask[(bTest.barLen - 1)] === 0) && (bTest.hitMask[(bTest.barLen - 2)] === 0)))) return false;
              }
              for (var ni = 0; ni < bTest.notes.length; ni++) {
                var rk = ((bTest.notes[ni].ratio[0] + ":") + bTest.notes[ni].ratio[1]);
                if ((!Object.prototype.hasOwnProperty.call(uniqRats, rk))) {
                  uniqRats[rk] = 1;
                  uniqCnt = (uniqCnt + 1);
                }
              }
            }
            if (!((uniqCnt >= 4))) return false;
            var bar4 = buildRiffBarNotes([7, 5], gCode0, 3, "chorus2", 181, [1, 1]);
            var twin24 = findIsoLradTwinSeed([24, 17]);
            var fwdGateChk = buildOrbitGateMaskForBar(twin24, 8, 8, false);
            var revGateChk = buildOrbitGateMaskForBar(twin24, 8, 8, true);
            var l02Bar = buildRiffBarNotes([24, 17], gCode0, 0, "verse1", 181, [4, 3], 8, 0, null, "iso_lrad_counter");
            if (!((((l02Bar.l02AccentMask === revGateChk.accentMask16) && revGateChk.steps[0].isDatumZero) && (!fwdGateChk.steps[0].isDatumZero)))) return false;
            var l02Rev = buildRiffBarNotes([24, 17], gCode0, 1, "verse1", 181, [4, 3], 8, 0, null, "l02_hybrid");
            if (!(((((l02Bar.notes.length > 0) && (l02Rev.notes.length > 0)) && (l02Bar.l02AccentMask > 0)) && Array.isArray(twin24)))) return false;
            for (var li = 0; li < l02Bar.notes.length; li++) {
              if (!(((l02Bar.notes[li].relPulse + l02Bar.notes[li].durPulses) <= 8))) return false;
            }
            if (!(((bar4.isFillBar === true) && (bar4.notes.length >= 4)))) return false;
            var badNegZ = false;
            try {
              decodeCartridge29((-1 * 0));
            } catch (e1) {
              badNegZ = (e1 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            return true;
          }
          var _opsObj = {
            SCALE_LIBRARY_9: SCALE_LIBRARY_9,
            GENRE_LIBRARY_9: GENRE_LIBRARY_9,
            GENRE_LIBRARY_7: GENRE_LIBRARY_7,
            encodeCartridge29: encodeCartridge29,
            decodeCartridge29: decodeCartridge29,
            extractScaleDegrees: extractScaleDegrees,
            quantizePairToScale: quantizePairToScale,
            findIsoLradTwinSeed: findIsoLradTwinSeed,
            buildOrbitGateMaskForBar: buildOrbitGateMaskForBar,
            buildRiffBarNotes: buildRiffBarNotes,
            getGenreById: getGenreById,
            getScaleById: getScaleById
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCartridge29,
            decode: decodeCartridge29,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_genre);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.riff_album",
        kind: "codec",
        requires: ["dqf.genre_cartridge"],
        optional: ["wire.radix5_48"],
        legacyAlias: "riffAlbum",
        pins: { in: "album_tracks", out: "album_csv" },
        doc: {
          summary: "Self-healing RFC-4180 Riff-Bank & Album Playlist CSV SISO codec sealing every song row with a 1-bit self-healing Chiral16 / 0xR5 tag.",
          in: "Array of { title, genreCode29, riffSeed: [a,b], progSeed: [a,b], pocketMask8, bpm } ditty tracks",
          out: "RFC-4180 CSV string with per-row 64-bit Chiral16 self-healing seal (heals any 1-bit row corruption on decode)",
          rosettaRef: ["KERNEL", "S23"],
          guards: ["Zero regex quote literals in CSV escaping (CLASS-03) so browser stripJsCommentsAndStrings quote parity never inverts."]
        },
        datum: function () { return []; },
        create: function (ports) {
          var genrePort = ports["dqf.genre_cartridge"];
          var _optRef_r5Port = null;
          function _getOpt_r5Port() {
            if (_optRef_r5Port !== null) return _optRef_r5Port;
            _optRef_r5Port = ports.optional("wire.radix5_48");
            return _optRef_r5Port;
          }
          var r5Port = {
            get: _getOpt_r5Port,
            get ops() { var p = _getOpt_r5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Port(); return p ? p.stepRev : null; }
          };
          function crc16ChiralRow10(bytes) {
            /* @dqf:L1012 [= MESH] */
            var crc = 65535;
            for (var i = 0; i < 10; i++) {
              crc = (crc ^ ((((bytes[i] & 255)) | 0) << (8)));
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
          function byteToHex2Alb(v) {
            /* @dqf:L1029 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyAlb(s) {
            /* @dqf:L1036 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function signS8Alb(u8) {
            /* @dqf:L1049 [= MESH] */
            var v = (u8 & 255);
            return ((v >= 128) ? (v - 256) : v);
          }
          function packRowSeal(trk) {
            /* @dqf:L1056 [= MESH] */
            var code29 = (((cleanZero(Math.trunc((trk.genreCode29 || 0))) & 536870911)) >>> 0);
            var rA = (clampIntV3(cleanZero(Math.trunc((trk.riffSeed ? trk.riffSeed[0] : 7))), (-127), 127) & 255);
            var rB = (clampIntV3(cleanZero(Math.trunc((trk.riffSeed ? trk.riffSeed[1] : 5))), (-127), 127) & 255);
            var pA = (clampIntV3(cleanZero(Math.trunc((trk.progSeed ? trk.progSeed[0] : (-27)))), (-127), 127) & 255);
            var pB = (clampIntV3(cleanZero(Math.trunc((trk.progSeed ? trk.progSeed[1] : (-17)))), (-127), 127) & 255);
            var pMask = (cleanZero(Math.trunc(((trk.pocketMask8 === undefined) ? 181 : trk.pocketMask8))) & 255);
            var bpmOff = clampIntV3(cleanZero(Math.trunc(((trk.bpm || 118) - 40))), 0, 2047);
            var out = new Uint8Array(12);
            out[0] = (((((code29) >>> 0) >>> (24)) & 31) | (((((((bpmOff) >>> 0) >>> (8)) & 7)) | 0) << (5)));
            out[1] = ((((code29) >>> 0) >>> (16)) & 255);
            out[2] = ((((code29) >>> 0) >>> (8)) & 255);
            out[3] = (code29 & 255);
            out[4] = rA;
            out[5] = rB;
            out[6] = pA;
            out[7] = pB;
            out[8] = pMask;
            out[9] = (bpmOff & 255);
            var tag = crc16ChiralRow10(out);
            out[10] = ((((tag) >>> 0) >>> (8)) & 255);
            out[11] = (tag & 255);
            var hex = "RA1";
            for (var i = 0; i < 12; i++) {
              hex = (hex + byteToHex2Alb(out[i]));
            }
            return hex;
          }
          function unpackAndHealRowSeal(hexIn) {
            /* @dqf:L1087 [= MESH] */
            if (((typeof (hexIn)) !== "string")) {
              throw new TypeError("dqf.riff_album: expected string row seal");
            }
            var up = hexIn.trim().toUpperCase();
            if ((up.slice(0, 3) === "RA1")) {
              up = up.slice(3);
            }
            var clean = stripHexOnlyAlb(up);
            if ((clean.length !== 24)) {
              throw new RangeError("dqf.riff_album: expected 24 hex digits after RA1.");
            }
            var buf = new Uint8Array(12);
            for (var i = 0; i < 12; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((crc16ChiralRow10(buf) !== (((((buf[10]) | 0) << (8)) | buf[11]) & 65535))) {
              for (var bit = 0; bit < 96; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if ((crc16ChiralRow10(buf) === (((((buf[10]) | 0) << (8)) | buf[11]) & 65535))) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.riff_album: unrecoverable >1-bit row fault.");
              }
            }
            var code29 = (((((((((buf[0]) | 0) << (24)) | (((buf[1]) | 0) << (16))) | (((buf[2]) | 0) << (8))) | buf[3])) >>> 0) & 536870911);
            var bpmHi = ((((buf[0]) >>> 0) >>> (5)) & 7);
            return { "genreCode29": code29, "riffSeed": [cleanZero(signS8Alb(buf[4])), cleanZero(signS8Alb(buf[5]))], "progSeed": [cleanZero(signS8Alb(buf[6])), cleanZero(signS8Alb(buf[7]))], "pocketMask8": (buf[8] & 255), "bpm": (40 + ((((bpmHi) | 0) << (8)) | (buf[9] & 255))), "healedBit": healedBit };
          }
          function csvEscapeFieldAlb(val) {
            /* @dqf:L1133 [= MESH] */
            var s = String((((val === undefined) || (val === null)) ? "" : val));
            var needQ = false;
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((cc === 34) || (cc === 44)) || (cc === 13)) || (cc === 10))) {
                needQ = true;
              }
            }
            if (needQ) {
              return (("\"" + s.split("\"").join("\"\"")) + "\"");
            }
            return s;
          }
          function parseCsvLineAlb(line) {
            /* @dqf:L1150 [= MESH] */
            var cols = [];
            var cur = "";
            var inQuotes = false;
            var i = 0;
            var _wbCap_1 = 4096, _wbCnt_1 = 0;
            while ((i < line.length)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.riff_album: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var ch = line.charAt(i);
              if (inQuotes) {
                if ((ch === "\"")) {
                  if ((((i + 1) < line.length) && (line.charAt((i + 1)) === "\""))) {
                    cur = (cur + "\"");
                    i = (i + 2);
                  } else {
                    inQuotes = false;
                    i = (i + 1);
                  }
                } else {
                  cur = (cur + ch);
                  i = (i + 1);
                }
              } else {
                if ((ch === "\"")) {
                  inQuotes = true;
                } else {
                  if ((ch === ",")) {
                    cols.push(cur);
                    cur = "";
                  } else {
                    cur = (cur + ch);
                  }
                }
                i = (i + 1);
              }
            }
            cols.push(cur);
            return cols;
          }
          function encodeAlbumCsv(tracksIn) {
            /* @dqf:L1190 [= MESH] */
            if ((!Array.isArray(tracksIn))) {
              throw new TypeError("dqf.riff_album.encode: expected tracks array");
            }
            var lines = ["track_num,title,bpm,riff_a,riff_b,prog_a,prog_b,pocket_mask8,genre_hex,r5_riff_wire,seal_ra1"];
            for (var i = 0; i < tracksIn.length; i++) {
              var t = (tracksIn[i] || {});
              var rA = clampIntV3(cleanZero(Math.trunc((t.riffSeed ? t.riffSeed[0] : 7))), (-127), 127);
              var rB = clampIntV3(cleanZero(Math.trunc((t.riffSeed ? t.riffSeed[1] : 5))), (-127), 127);
              var pA = clampIntV3(cleanZero(Math.trunc((t.progSeed ? t.progSeed[0] : (-27)))), (-127), 127);
              var pB = clampIntV3(cleanZero(Math.trunc((t.progSeed ? t.progSeed[1] : (-17)))), (-127), 127);
              var code29 = (((cleanZero(Math.trunc((t.genreCode29 || 0))) & 536870911)) >>> 0);
              var pMask = (cleanZero(Math.trunc(((t.pocketMask8 === undefined) ? 181 : t.pocketMask8))) & 255);
              var bpm = clampIntV3(cleanZero(Math.trunc((t.bpm || 118))), 40, 800);
              var r5Hex = ((r5Port && ((typeof (r5Port.encode)) === "function")) ? r5Port.encode([rA, rB]) : "");
              var seal = packRowSeal({ "genreCode29": code29, "riffSeed": [rA, rB], "progSeed": [pA, pB], "pocketMask8": pMask, "bpm": bpm });
              var rowParts = [String((i + 1)), csvEscapeFieldAlb((t.title || ("Track " + (i + 1)))), String(bpm), String(rA), String(rB), String(pA), String(pB), String(pMask), ("0x" + code29.toString(16).toUpperCase()), r5Hex, seal];
              lines.push(rowParts.join(","));
            }
            return lines.join("\n");
          }
          function decodeAlbumCsv(csvText) {
            /* @dqf:L1221 [= MESH] */
            if (((typeof (csvText)) !== "string")) {
              throw new TypeError("dqf.riff_album.decode: expected CSV string");
            }
            var rawLines = csvText.split(String.fromCharCode(13)).join("").split("\n");
            var out = [];
            for (var i = 0; i < rawLines.length; i++) {
              var ln = rawLines[i].trim();
              if (((ln !== "") && (!((i === 0) && (ln.indexOf("seal_ra1") >= 0))))) {
                var cols = parseCsvLineAlb(ln);
                if ((cols.length >= 11)) {
                  var healed = unpackAndHealRowSeal(cols[10]);
                  out.push({ "title": (cols[1] || ("Track " + (out.length + 1))), "bpm": healed.bpm, "riffSeed": healed.riffSeed, "progSeed": healed.progSeed, "pocketMask8": healed.pocketMask8, "genreCode29": healed.genreCode29, "healedBit": healed.healedBit });
                }
              }
            }
            return out;
          }
          function verifyCompiledBrick() {
            var genreOps = genrePort.ops;
            var g0 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
            var g1 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[4]);
            var album = [{ "title": "Seattle Rain, Pt 1", "bpm": 118, "genreCode29": g0, "riffSeed": [7, 5], "progSeed": [(-27), (-17)], "pocketMask8": 181 }, { "title": "Siamese Octave \"Wall\"", "bpm": 800, "genreCode29": g1, "riffSeed": [9, 8], "progSeed": [(-56), (-50)], "pocketMask8": 182 }];
            var csv = encodeAlbumCsv(album);
            var lines = csv.split("\n");
            var cols2 = parseCsvLineAlb(lines[2]);
            var seal2 = cols2[10];
            var flippedByte = byteToHex2Alb((parseInt(seal2.slice(5, 7), 16) ^ 4));
            cols2[10] = ((seal2.slice(0, 5) + flippedByte) + seal2.slice(7));
            var escCols = [];
            for (var ci = 0; ci < cols2.length; ci++) {
              escCols.push(csvEscapeFieldAlb(cols2[ci]));
            }
            lines[2] = escCols.join(",");
            var dec = decodeAlbumCsv(lines.join("\n"));
            if (!((((dec.length === 2) && (dec[0].healedBit === (-1))) && (dec[1].healedBit >= 0)))) return false;
            if (!((((dec[1].title === "Siamese Octave \"Wall\"") && (dec[1].bpm === 800)) && (dec[1].progSeed[0] === (-56))))) return false;
            if (!(((dec[0].genreCode29 === g0) && (dec[1].genreCode29 === g1)))) return false;
            return true;
          }
          var _opsObj = {
            packRowSeal: packRowSeal,
            unpackAndHealRowSeal: unpackAndHealRowSeal,
            encodeAlbumCsv: encodeAlbumCsv,
            decodeAlbumCsv: decodeAlbumCsv
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeAlbumCsv,
            decode: decodeAlbumCsv,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_genre);
    })();

    return DQF;
  }

  install_music_genre._dqfInstallId = "install_music_genre";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_genre);
  }
  if (root && root.DQF) {
    root.DQF.install_music_genre = install_music_genre;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_genre: install_music_genre };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
