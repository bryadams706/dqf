/* @dqf-generated-from src/dqf/kinematic_twin.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/kinematic_twin.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/kinematic_twin.cart.dqf
 * Bricks (1): dqf.kinematic_twin
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_kinematic_twin(DQF) {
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
        id: "dqf.kinematic_twin",
        kind: "duplex",
        requires: ["z2.p0_quadrature"],
        optional: ["dqf.bare_prose", "dqf.variation_gravity"],
        legacyAlias: "kinematicTwin",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit KT1 Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story/Movie Twin Matcher (45056..49151) with 32/32 1-bit Chiral16 self-healing, Rule-11 trademark-free Public-Domain Classics core index, and external optCatalog support.",
          in: "12-bit KT1 spec {circuit, vessel, castFlag, terminal, genreIdx} or reversible riddle ladder state {rung, clampedTicks, targetIdx, axisCode}",
          out: "Progressive Rung 1..4 clue cards, ranked Same-Vibe / Fresh-Skin twin matches & 32-bit KT1 patch hex",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23", "S38", "S47", "S49"],
          title: "12-Bit Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story Twin Matcher (KT1)",
          specRef: "PROC-02",
          patch: {"prefix": "KT1", "base": 45056, "span": 4096, "fields": [["circuit", 3], ["vessel", 2], ["castFlag", 2], ["terminal", 2], ["genreIdx", 3]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeKt12 (CLASS-17), maintain 4096-state bijection across [45056..49151], and repair all 32/32 MSB-first 1-bit KT1 flips.", "Preserve exact stepRev(stepFwd(x)) === x bijection via clampedTicks residual (CLASS-21) and withhold title/proper names on Rungs 1..3 (ESSENCE-01)."]
        },
        uiSpec: {"socketKind": "prose_shaper", "controls": [{"key": "circuit", "label": "L02 Circuit", "kind": "select", "min": 0, "max": 7, "def": 2, "options": ["P0: Drain", "P1: +Snap0", "P2: +Snap1", "P3: -Snap0", "P4: -Snap1", "P5: (3,-2)% Pilot", "P6: (-1,1) Clamp", "P7: #@(0,0)"]}, {"key": "vessel", "label": "Spatial Vessel", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["A: Chamber", "B: Corridor", "C: Chokepoint", "D: Open Frontier"]}, {"key": "castFlag", "label": "Cast Topology", "kind": "select", "min": 0, "max": 3, "def": 1, "options": ["0: Lone Lead", "1: Bonded Pair", "2: Tight Crew", "3: Rival Sides"]}, {"key": "terminal", "label": "L12 Terminal", "kind": "select", "min": 0, "max": 3, "def": 1, "options": ["T0: Return Peace", "T1: Resonant Lock", "T2: Charged Standoff", "T3: Clean Cutover"]}, {"key": "genreIdx", "label": "Genre Skin", "kind": "select", "min": 0, "max": 7, "def": 1, "options": ["0: Comedy", "1: Comedy-Drama", "2: Action / Thriller", "3: Sci-Fi / Horror", "4: Adventure / Heist", "5: Drama", "6: Mystery / Crime", "7: Rivalry / Martial"]}]},
        datum: function () { return {"circuit": 2, "vessel": 3, "castFlag": 1, "terminal": 1, "genreIdx": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var _optRef_bareProsePort = null;
          function _getOpt_bareProsePort() {
            if (_optRef_bareProsePort !== null) return _optRef_bareProsePort;
            _optRef_bareProsePort = ports.optional("dqf.bare_prose");
            return _optRef_bareProsePort;
          }
          var bareProsePort = {
            get: _getOpt_bareProsePort,
            get ops() { var p = _getOpt_bareProsePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_bareProsePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_bareProsePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_bareProsePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_bareProsePort(); return p ? p.stepRev : null; }
          };
          var _optRef_vxPort = null;
          function _getOpt_vxPort() {
            if (_optRef_vxPort !== null) return _optRef_vxPort;
            _optRef_vxPort = ports.optional("dqf.variation_gravity");
            return _optRef_vxPort;
          }
          var vxPort = {
            get: _getOpt_vxPort,
            get ops() { var p = _getOpt_vxPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_vxPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_vxPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_vxPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_vxPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_S47_CEIL4_53 = 562;
          function rosettaEllipticSim2Bps(a1In, b1In, a2In, b2In) {
            var a1 = Math.trunc(a1In || 0), b1 = Math.trunc(b1In || 0);
            var a2 = Math.trunc(a2In || 0), b2 = Math.trunc(b2In || 0);
            if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return 0;
            while ((a1 % 2 === 0) && (b1 % 2 === 0)) { a1 = a1 / 2; b1 = b1 / 2; }
            while ((a2 % 2 === 0) && (b2 % 2 === 0)) { a2 = a2 / 2; b2 = b2 / 2; }
            while (Math.abs(a1) > 562 || Math.abs(b1) > 562) { a1 = floorShr1(a1); b1 = floorShr1(b1); }
            while (Math.abs(a2) > 562 || Math.abs(b2) > 562) { a2 = floorShr1(a2); b2 = floorShr1(b2); }
            var e1 = a1 * a1 + 2 * b1 * b1;
            var e2 = a2 * a2 + 2 * b2 * b2;
            if (e1 <= 0 || e2 <= 0) return 0;
            var ep = a1 * a2 + 2 * b1 * b2;
            return cleanZero(Math.floor((10000 * ep * ep) / (e1 * e2)));
          }
          function rosettaV2Int53(xIn) {
            var ax = Math.abs(Math.trunc(xIn));
            var lo = ax | 0;
            if (lo !== 0) return 31 - Math.clz32(lo & -lo);
            var hi = Math.trunc(ax / 4294967296) | 0;
            return 32 + (31 - Math.clz32(hi & -hi));
          }
          function rosettaLeadP0(aIn, bIn) {
            var a = Math.trunc(aIn || 0), b = Math.trunc(bIn || 0);
            if (a === 0 && b === 0) return 0;
            if (a === 0) return cleanZero(2 * rosettaV2Int53(b) + 1);
            if (b === 0) return cleanZero(2 * rosettaV2Int53(a));
            var va = 2 * rosettaV2Int53(a);
            var vb = 2 * rosettaV2Int53(b) + 1;
            return cleanZero(va < vb ? va : vb);
          }
          var CEIL_SQ53 = 94906265;
          var KT1_BASE = 45056;
          var KT1_SPAN = 4096;
          var KT1_LIMIT = 49152;
          var CIRCUIT_CODES = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
          var VESSEL_CODES = ["A", "B", "C", "D"];
          var TERMINAL_CODES = ["T0", "T1", "T2", "T3"];
          var VESSEL_LABELS = ["Enclosed Structure / Room", "Corridor / Transit Channel", "Guarded Chokepoint / Line", "Open Frontier / Wide Country"];
          var CAST_LABELS = ["Lone Lead", "Closely Bonded Pair", "Tight-Knit Crew", "Rival Factions"];
          var GENRE_LABELS = ["Comedy", "Comedy-Drama", "Action / Thriller", "Sci-Fi / Horror", "Adventure / Heist", "Drama", "Mystery / Crime", "Martial-Arts / Rivalry"];
          var WIKIPEDIA_BASE_URL = "https://en.wikipedia.org/wiki/";
          var CC_BY_SA_LICENSE_LABEL = "CC BY-SA 4.0";
          var CC_BY_SA_LICENSE_URL = "https://creativecommons.org/licenses/by-sa/4.0/";
          var KT1_ALLOWED_KEYS = {"code": 1, "__brickId": 1, "circuit": 1, "vessel": 1, "castFlag": 1, "terminal": 1, "genreIdx": 1, "circuitCode": 1, "vesselCode": 1, "terminalCode": 1, "genreLabel": 1, "castLabel": 1, "vesselLabel": 1};
          var KT_BOND_MOTION_MASK = 221699;
          var KT_SEVER_MOTION_MASK = 43032;
          var SEED_CATALOG = [{"id": "three_men_boat_1889", "title": "Three Men in a Boat", "year": 1889, "ktCode12": 45350, "ktHex": "KT1B12641B0", "topoMask": 44, "motions": [18, 17, 9, 2], "dcBond": 44, "dcStrain": 66, "propHint": "canvas cabin tarpaulin & stubborn tin-opener", "wikiSlug": "Three_Men_in_a_Boat"}, {"id": "war_worlds_1898", "title": "The War of the Worlds", "year": 1898, "ktCode12": 46886, "ktHex": "KT1B7264330", "topoMask": 44, "motions": [18, 17, 9, 2], "dcBond": 46, "dcStrain": 74, "propHint": "collapsed scullery wall & heat-ray cylinder", "wikiSlug": "The_War_of_the_Worlds"}, {"id": "eighty_days_1872", "title": "Around the World in Eighty Days", "year": 1872, "ktCode12": 45754, "ktHex": "KT1B2BA4099", "topoMask": 34, "motions": [3, 15, 18], "dcBond": 60, "dcStrain": 38, "propHint": "carpetbag bankroll & club reform wall-clock", "wikiSlug": "Around_the_World_in_Eighty_Days"}, {"id": "don_quixote_1605", "title": "Don Quixote", "year": 1605, "ktCode12": 45754, "ktHex": "KT1B2BA4099", "topoMask": 34, "motions": [3, 9, 15], "dcBond": 58, "dcStrain": 42, "propHint": "dented barber-basin helm & windmill sail", "wikiSlug": "Don_Quixote"}, {"id": "robin_hood_1883", "title": "The Merry Adventures of Robin Hood", "year": 1883, "ktCode12": 49012, "ktHex": "KT1BF74E50C", "topoMask": 28, "motions": [17, 2, 3], "dcBond": 30, "dcStrain": 62, "propHint": "quarterstaff footbridge & split yew arrow", "wikiSlug": "The_Merry_Adventures_of_Robin_Hood"}, {"id": "scarlet_pimpernel_1905", "title": "The Scarlet Pimpernel", "year": 1905, "ktCode12": 46209, "ktHex": "KT1B481720A", "topoMask": 13, "motions": [6, 7, 17], "dcBond": 36, "dcStrain": 72, "propHint": "wax signet blossom & disguised barricade cart", "wikiSlug": "The_Scarlet_Pimpernel"}, {"id": "importance_earnest_1895", "title": "The Importance of Being Earnest", "year": 1895, "ktCode12": 45217, "ktHex": "KT1B0A17112", "topoMask": 33, "motions": [6, 11, 15], "dcBond": 52, "dcStrain": 36, "propHint": "station cloakroom handbag & cucumber-sandwich tray", "wikiSlug": "The_Importance_of_Being_Earnest"}, {"id": "treasure_island_1883", "title": "Treasure Island", "year": 1883, "ktCode12": 47450, "ktHex": "KT1B95A4791", "topoMask": 22, "motions": [6, 3, 18], "dcBond": 26, "dcStrain": 68, "propHint": "oilskin sea-chest map & stockade blockhouse", "wikiSlug": "Treasure_Island"}, {"id": "hound_baskervilles_1902", "title": "The Hound of the Baskervilles", "year": 1902, "ktCode12": 48299, "ktHex": "KT1BCABD414", "topoMask": 19, "motions": [6, 11, 7], "dcBond": 34, "dcStrain": 70, "propHint": "missing hotel boot & mire stepping-stones", "wikiSlug": "The_Hound_of_the_Baskervilles"}, {"id": "monte_cristo_1844", "title": "The Count of Monte Cristo", "year": 1844, "ktCode12": 48037, "ktHex": "KT1BBA57651", "topoMask": 193, "motions": [14, 6, 16], "dcBond": 54, "dcStrain": 60, "propHint": "chiseled flagstone mortar & weighted canvas sack", "wikiSlug": "The_Count_of_Monte_Cristo"}, {"id": "christmas_carol_1843", "title": "A Christmas Carol", "year": 1843, "ktCode12": 47749, "ktHex": "KT1BA857689", "topoMask": 96, "motions": [5, 12, 15], "dcBond": 50, "dcStrain": 40, "propHint": "forged ledger chain & brass bedpost bell", "wikiSlug": "A_Christmas_Carol"}, {"id": "twenty_thousand_1870", "title": "Twenty Thousand Leagues Under the Sea", "year": 1870, "ktCode12": 46918, "ktHex": "KT1B7464318", "topoMask": 133, "motions": [4, 17, 16], "dcBond": 20, "dcStrain": 84, "propHint": "iron observation shutter & maelstrom skiff hatch", "wikiSlug": "Twenty_Thousand_Leagues_Under_the_Sea"}];
          function clampInt(v, lo, hi) {
            /* @dqf:L270 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function popcount8(x) {
            /* @dqf:L276 [= MESH] */
            var m = (x & 255);
            var c = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              m = (m & (m - 1));
              c += 1;
            }
            return c;
          }
          function crc16Kt1(word16) {
            /* @dqf:L287 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 58731) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L301 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function extractCleanPatchHex8Kt(patchStr, pfxUpper) {
            /* @dqf:L307 [= MESH] */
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
          function deriveWikiSlug(slugOrTitle) {
            /* @dqf:L323 [= MESH] */
            var raw = String((slugOrTitle || "")).trim();
            if ((!raw)) {
              return "";
            }
            var low = raw.toLowerCase();
            var wIdx = low.indexOf(".wikipedia.org/wiki/");
            if ((((low.indexOf("http://") === 0) || (low.indexOf("https://") === 0)) && (wIdx > 0))) {
              raw = raw.slice((wIdx + 20));
            }
            var cutHash = raw.indexOf("#");
            if ((cutHash >= 0)) {
              raw = raw.slice(0, cutHash);
            }
            var cutQ = raw.indexOf("?");
            if ((cutQ >= 0)) {
              raw = raw.slice(0, cutQ);
            }
            var out = "";
            var inSpace = false;
            for (var i = 0; i < raw.length; i++) {
              var cc = raw.charCodeAt(i);
              if ((cc <= 32)) {
                if ((!inSpace)) {
                  out += "_";
                  inSpace = true;
                }
              } else {
                out += raw.charAt(i);
                inSpace = false;
              }
            }
            return out;
          }
          function checkKtFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L359 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("KT1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.kinematic_twin.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return cleanZero(n);
          }
          function encodeKt12(specIn) {
            /* @dqf:L371 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "KT1.encode");
              if (((cNum < KT1_BASE) || (cNum >= KT1_LIMIT))) {
                throw new RangeError((("dqf.kinematic_twin.encode: out-of-keyway KT1 code " + specIn) + " (expected 45056..49151)"));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return 46234;
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.kinematic_twin.encode: expected KT1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(KT1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.kinematic_twin.encode: unknown KT1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "KT1.encode.code");
              if (((cOnly < KT1_BASE) || (cOnly >= KT1_LIMIT))) {
                throw new RangeError(("dqf.kinematic_twin.encode: out-of-keyway KT1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var cir = checkKtFieldInt(specIn, "circuit", 2, 7);
            var ves = checkKtFieldInt(specIn, "vessel", 3, 3);
            var cst = checkKtFieldInt(specIn, "castFlag", 1, 3);
            var trm = checkKtFieldInt(specIn, "terminal", 1, 3);
            var gen = checkKtFieldInt(specIn, "genreIdx", 1, 7);
            var off12 = (((((cir & 7) | ((((ves & 3)) | 0) << (3))) | ((((cst & 3)) | 0) << (5))) | ((((trm & 3)) | 0) << (7))) | ((((gen & 7)) | 0) << (9)));
            return cleanZero((KT1_BASE + off12));
          }
          function encodeKtFromRow(rIn) {
            /* @dqf:L408 [= MESH] */
            var r = (rIn || {});
            return encodeKt12({ "circuit": clampInt(r.circuit, 0, 7), "vessel": clampInt(r.vessel, 0, 3), "castFlag": clampInt(r.castFlag, 0, 3), "terminal": clampInt(r.terminal, 0, 3), "genreIdx": clampInt(r.genreIdx, 0, 7) });
          }
          function decodeKt12(codeIn) {
            /* @dqf:L420 [= MESH] */
            var c = assertSafeNonNegZeroInt(codeIn, "KT1.decode");
            if ((((c < KT1_BASE) || (c >= KT1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("KT1 descriptor out of [45056..49151] range: " + c));
            }
            var off = (c - KT1_BASE);
            var cir = (off & 7);
            var ves = ((((off) >>> 0) >>> (3)) & 3);
            var cst = ((((off) >>> 0) >>> (5)) & 3);
            var trm = ((((off) >>> 0) >>> (7)) & 3);
            var gen = ((((off) >>> 0) >>> (9)) & 7);
            return { "code": c, "circuit": cir, "vessel": ves, "castFlag": cst, "terminal": trm, "genreIdx": gen, "circuitCode": CIRCUIT_CODES[cir], "vesselCode": VESSEL_CODES[ves], "terminalCode": TERMINAL_CODES[trm], "genreLabel": GENRE_LABELS[gen], "castLabel": CAST_LABELS[cst], "vesselLabel": VESSEL_LABELS[ves] };
          }
          function packKt1Hex(codeOrSpec) {
            /* @dqf:L435 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeKt12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < KT1_BASE) || (c >= KT1_LIMIT))) {
              throw new RangeError("packKt1Hex expects code in [45056..49151].");
            }
            var tag = crc16Kt1(c);
            return (((("KT1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function healKt1Hex__checkBuf(_ctx_healKt1Hex, b) {
            /* @dqf:L445 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= KT1_BASE) && (w < KT1_LIMIT)) && (crc16Kt1(w) === t));
          }
          function healKt1Hex(patchStr) {
            /* @dqf:L452 [= MESH] */
            if (((typeof (patchStr)) !== "string")) {
              throw new TypeError("KT1.healKt1Hex: expected string patch wire (CLASS-39).");
            }
            var _ctx_healKt1Hex = {};
            var clean = extractCleanPatchHex8Kt(patchStr, "KT1");
            if ((clean.length !== 8)) {
              var dKt0 = decodeKt12(KT1_BASE);
              return { "ok": false, "valid": 0, "healed": false, "code": KT1_BASE, "spec": dKt0, "decoded": dKt0, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!healKt1Hex__checkBuf(_ctx_healKt1Hex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var byteIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[byteIdx] = (buf[byteIdx] ^ mask);
                if (healKt1Hex__checkBuf(_ctx_healKt1Hex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[byteIdx] = (buf[byteIdx] ^ mask);
              }
              if ((healedBit < 0)) {
                var dKtF = decodeKt12(KT1_BASE);
                return { "ok": false, "valid": 0, "healed": false, "code": KT1_BASE, "spec": dKtF, "decoded": dKtF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
              }
            }
            var validCode = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var dKtOk = decodeKt12(validCode);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": validCode, "spec": dKtOk, "decoded": dKtOk, "healedBit": healedBit, "flippedBit": healedBit, "hex": packKt1Hex(validCode) };
          }
          function makeSeedEntry(id, title, year, spec, topoMask, motions, dcBond, dcStrain, propHint, wikiSlug) {
            /* @dqf:L489 [= MESH] */
            var code12 = encodeKt12(spec);
            var slug = deriveWikiSlug((wikiSlug || title));
            return { "id": id, "title": title, "year": year, "ktCode12": code12, "ktHex": packKt1Hex(code12), "topoMask": topoMask, "motions": motions, "dcBond": dcBond, "dcStrain": dcStrain, "propHint": propHint, "wikiSlug": slug };
          }
          function parseCatalogRows(rows) {
            /* @dqf:L496 [= MESH] */
            var out = [];
            if ((!Array.isArray(rows))) {
              return out;
            }
            for (var i = 0; i < rows.length; i++) {
              var r = rows[i];
              if ((((!r) || (!r.id)) || (!r.title))) {
                continue;
              }
              var healed = (r.ktHex ? healKt1Hex(r.ktHex) : { "ok": false });
              var code12 = (healed.ok ? healed.code : (((((typeof (r.ktCode12)) === "number") && (r.ktCode12 >= KT1_BASE)) && (r.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(r.ktCode12)) : encodeKtFromRow(r)));
              out.push({ "id": String(r.id), "title": String(r.title), "year": cleanZero(Math.trunc((r.year || 1900))), "ktCode12": code12, "ktHex": packKt1Hex(code12), "topoMask": cleanZero(Math.trunc((r.topoMask || 2))), "motions": (Array.isArray(r.motions) ? r.motions.slice(0, 6) : [3, 15]), "dcBond": cleanZero(Math.trunc(((r.dcBond === undefined) ? 40 : r.dcBond))), "dcStrain": cleanZero(Math.trunc(((r.dcStrain === undefined) ? 50 : r.dcStrain))), "propHint": String((r.propHint || "shared anchor prop")), "wikiSlug": deriveWikiSlug(((r.wikiSlug !== undefined) ? r.wikiSlug : r.title)) });
            }
            return out;
          }
          function resolveCatalog(optCatalog) {
            /* @dqf:L514 [= MESH] */
            if ((Array.isArray(optCatalog) && (optCatalog.length > 0))) {
              return parseCatalogRows(optCatalog);
            }
            return SEED_CATALOG;
          }
          function motionBitmask18(arr) {
            /* @dqf:L522 [= MESH] */
            if ((!Array.isArray(arr))) {
              return 0;
            }
            var mask = 0;
            for (var i = 0; i < arr.length; i++) {
              var mv = cleanZero(Math.trunc((arr[i] || 0)));
              if (((mv >= 1) && (mv <= 18))) {
                mask = (mask | (((1) | 0) << ((mv - 1))));
              }
            }
            return mask;
          }
          function popcount32Kt(xIn) {
            /* @dqf:L537 [= MESH] */
            var m = (xIn & 262143);
            var c = 0;
            var _wbCap_2 = 32, _wbCnt_2 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              m = (m & (m - 1));
              c = (c + 1);
            }
            return c;
          }
          function motionArcPolarity(arr) {
            /* @dqf:L548 [= MESH] */
            if (((!Array.isArray(arr)) || (arr.length === 0))) {
              return 0;
            }
            var firstV = clampInt(arr[0], 1, 18);
            var lastV = clampInt(arr[(arr.length - 1)], 1, 18);
            var firstBit = (((1) | 0) << ((firstV - 1)));
            var lastBit = (((1) | 0) << ((lastV - 1)));
            var openPol = (((KT_BOND_MOTION_MASK & firstBit) !== 0) ? 1 : (((KT_SEVER_MOTION_MASK & firstBit) !== 0) ? (-1) : 0));
            var closePol = (((KT_BOND_MOTION_MASK & lastBit) !== 0) ? 1 : (((KT_SEVER_MOTION_MASK & lastBit) !== 0) ? (-1) : 0));
            return cleanZero((closePol - openPol));
          }
          function motionOverlapCount(aArr, bArr) {
            /* @dqf:L562 [= MESH] */
            return popcount32Kt((motionBitmask18(aArr) & motionBitmask18(bArr)));
          }
          function ellipticSim2Bps(a1In, b1In, a2In, b2In) {
            /* @dqf:L567 [= MESH] */
            var a1 = assertSafeNonNegZeroInt(a1In, "dqf.kinematic_twin.ellipticSim2Bps.a1");
            var b1 = assertSafeNonNegZeroInt(b1In, "dqf.kinematic_twin.ellipticSim2Bps.b1");
            var a2 = assertSafeNonNegZeroInt(a2In, "dqf.kinematic_twin.ellipticSim2Bps.a2");
            var b2 = assertSafeNonNegZeroInt(b2In, "dqf.kinematic_twin.ellipticSim2Bps.b2");
            if (((((Math.abs(a1) > CEIL_SQ53) || (Math.abs(b1) > CEIL_SQ53)) || (Math.abs(a2) > CEIL_SQ53)) || (Math.abs(b2) > CEIL_SQ53))) {
              throw new RangeError("dqf.kinematic_twin.ellipticSim2Bps: vector component exceeds 53-bit square ceiling 94,906,265.");
            }
            return rosettaEllipticSim2Bps(a1, b1, a2, b2);
          }
          function twinTensionSim2Bps(queryRec, candRec) {
            /* @dqf:L579 [= MESH] */
            var qA = cleanZero(Math.trunc(((queryRec && (queryRec.dcStrain !== undefined)) ? queryRec.dcStrain : 50)));
            var qB = cleanZero(Math.trunc(((queryRec && (queryRec.dcBond !== undefined)) ? queryRec.dcBond : 40)));
            var cA = cleanZero(Math.trunc(((candRec && (candRec.dcStrain !== undefined)) ? candRec.dcStrain : 50)));
            var cB = cleanZero(Math.trunc(((candRec && (candRec.dcBond !== undefined)) ? candRec.dcBond : 40)));
            return rosettaEllipticSim2Bps(qA, qB, cA, cB);
          }
          function scoreTwinPairBps(queryRec, candRec, axisMode) {
            /* @dqf:L588 [= MESH] */
            var qCode = (((((typeof (queryRec.ktCode12)) === "number") && (queryRec.ktCode12 >= KT1_BASE)) && (queryRec.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(queryRec.ktCode12)) : encodeKtFromRow(queryRec));
            var cCode = (((((typeof (candRec.ktCode12)) === "number") && (candRec.ktCode12 >= KT1_BASE)) && (candRec.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(candRec.ktCode12)) : encodeKtFromRow(candRec));
            var qDec = decodeKt12(qCode);
            var cDec = decodeKt12(cCode);
            var kinBps = 0;
            if ((qDec.circuit === cDec.circuit)) {
              kinBps += 1800;
            } else if ((Math.abs((qDec.circuit - cDec.circuit)) === 1)) {
              kinBps += 700;
            }
            if ((qDec.vessel === cDec.vessel)) {
              kinBps += 1500;
            }
            if ((qDec.castFlag === cDec.castFlag)) {
              kinBps += 1400;
            }
            if ((qDec.terminal === cDec.terminal)) {
              kinBps += 1300;
            }
            var topoOverlap = popcount8(((queryRec.topoMask || 0) & (candRec.topoMask || 0)));
            kinBps += Math.min(900, (topoOverlap * 450));
            var verbHits = motionOverlapCount(queryRec.motions, candRec.motions);
            kinBps += Math.min(600, (verbHits * 200));
            var qPol = motionArcPolarity(queryRec.motions);
            var cPol = motionArcPolarity(candRec.motions);
            if ((qPol === cPol)) {
              kinBps += 300;
            } else if ((((qPol > 0) && (cPol < 0)) || ((qPol < 0) && (cPol > 0)))) {
              kinBps -= 300;
            }
            var ellBps = twinTensionSim2Bps(queryRec, candRec);
            kinBps += cleanZero(Math.trunc(((ellBps * 300)) / 10000));
            var dBond = Math.abs((cleanZero(Math.trunc(((queryRec.dcBond === undefined) ? 40 : queryRec.dcBond))) - cleanZero(Math.trunc(((candRec.dcBond === undefined) ? 40 : candRec.dcBond)))));
            var dStrain = Math.abs((cleanZero(Math.trunc(((queryRec.dcStrain === undefined) ? 50 : queryRec.dcStrain))) - cleanZero(Math.trunc(((candRec.dcStrain === undefined) ? 50 : candRec.dcStrain)))));
            var s20Penalty = Math.min(1400, ((dBond + dStrain) * 12));
            kinBps = Math.max(200, (kinBps - s20Penalty));
            var sameGenre = (qDec.genreIdx === cDec.genreIdx);
            var yrGap = Math.abs((cleanZero(Math.trunc((queryRec.year || 1900))) - cleanZero(Math.trunc((candRec.year || 1900)))));
            var skinBps = 0;
            if ((axisMode === "fresh_skin")) {
              skinBps = (sameGenre ? (-1800) : 2200);
            } else {
              skinBps = (sameGenre ? 1900 : 300);
              if ((yrGap <= 15)) {
                skinBps += 500;
              }
            }
            return clampInt((kinBps + skinBps), 0, 10000);
          }
          function rankTwins(queryOrId, axisModeIn, limitIn, optCatalog) {
            /* @dqf:L640 [= MESH] */
            var cat = resolveCatalog(optCatalog);
            var mode = ((axisModeIn === "fresh_skin") ? "fresh_skin" : "same_vibe");
            var lim = clampInt((limitIn || 3), 1, 24);
            var query = null;
            if (((typeof (queryOrId)) === "string")) {
              for (var i = 0; i < cat.length; i++) {
                if ((cat[i].id === queryOrId)) {
                  query = cat[i];
                  break;
                }
              }
            } else if ((queryOrId && ((typeof (queryOrId)) === "object"))) {
              query = queryOrId;
            }
            if ((!query)) {
              query = cat[0];
            }
            var out = [];
            for (var c = 0; c < cat.length; c++) {
              var item = cat[c];
              if ((query.id && (item.id === query.id))) {
                continue;
              }
              var bps = scoreTwinPairBps(query, item, mode);
              var ellBps = twinTensionSim2Bps(query, item);
              var dec = decodeKt12(item.ktCode12);
              out.push({ "id": item.id, "title": item.title, "year": item.year, "genreLabel": dec.genreLabel, "ktHex": item.ktHex, "propHint": item.propHint, "topologyTag": (((((("[" + dec.circuitCode) + " | Vessel ") + dec.vesselCode) + " | ") + dec.terminalCode) + "]"), "matchBps": bps, "ellipticTensionBps": ellBps });
            }
            for (var si = 1; si < out.length; si++) {
              var curItem = out[si];
              var sj = (si - 1);
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while (((sj >= 0) && ((out[sj].matchBps < curItem.matchBps) || ((out[sj].matchBps === curItem.matchBps) && (out[sj].id > curItem.id))))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                out[(sj + 1)] = out[sj];
                sj -= 1;
              }
              out[(sj + 1)] = curItem;
            }
            return out.slice(0, lim);
          }
          function fingerprintFromPassage(txObj, optMeta) {
            /* @dqf:L682 [= MESH] */
            var tx = (txObj || {});
            var meta = (optMeta || {});
            var bp = (tx.bareProse || {});
            var cirIdx = Math.max(0, CIRCUIT_CODES.indexOf(String(((bp.circuit || meta.circuitCode) || "P2"))));
            var vesIdx = Math.max(0, VESSEL_CODES.indexOf(String(((bp.vessel || meta.vesselCode) || "D"))));
            var trmIdx = Math.max(0, TERMINAL_CODES.indexOf(String(((bp.terminal || meta.terminalCode) || "T1"))));
            var cstIdx = clampInt(((bp.castFlag !== undefined) ? bp.castFlag : (meta.castFlag || 0)), 0, 3);
            var genIdx = clampInt((meta.genreIdx || 0), 0, 7);
            var ktCode12 = encodeKt12({ "circuit": cirIdx, "vessel": vesIdx, "castFlag": cstIdx, "terminal": trmIdx, "genreIdx": genIdx });
            return { "id": String((meta.id || "live_passage")), "title": String((meta.title || "Encoded Source Passage")), "year": cleanZero(Math.trunc((meta.year || 1994))), "ktCode12": ktCode12, "ktHex": packKt1Hex(ktCode12), "topoMask": cleanZero(Math.trunc(((bp.topoMask !== undefined) ? bp.topoMask : (meta.topoMask || 2)))), "motions": ((Array.isArray(bp.motionCodes) && (bp.motionCodes.length > 0)) ? bp.motionCodes.slice(0, 5) : [3, 15, 18]), "dcBond": cleanZero(Math.trunc(((bp.dcBondCenti !== undefined) ? bp.dcBondCenti : 40))), "dcStrain": cleanZero(Math.trunc(((bp.dcStrainCenti !== undefined) ? bp.dcStrainCenti : 50))), "propHint": String(((bp.propHint || meta.propHint) || "peeled tactile anchor")), "bareText": String(((bp.text || tx.bareText) || "")), "wikiSlug": deriveWikiSlug(((meta.wikiSlug || meta.wikiUrl) || "")) };
          }
          function stepClueFwd(stateIn) {
            /* @dqf:L696 [= MESH] */
            var st = (stateIn || { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 0 });
            var cur = clampInt(((st.rung === undefined) ? 1 : st.rung), 1, 4);
            var clamped = cleanZero(Math.trunc((st.clampedTicks || 0)));
            var nextRung = cur;
            var nextClamped = clamped;
            if ((clamped < 0)) {
              nextClamped = cleanZero((clamped + 1));
            } else if ((cur < 4)) {
              nextRung = (cur + 1);
            } else {
              nextClamped = cleanZero((clamped + 1));
            }
            var out = { "rung": nextRung, "clampedTicks": nextClamped, "targetIdx": cleanZero(cleanZero(Math.trunc((st.targetIdx || 0)))), "axisCode": cleanZero(cleanZero(Math.trunc((st.axisCode || 0)))) };
            if ((st.targetId !== undefined)) {
              out.targetId = String(st.targetId);
            }
            if ((st.axisMode !== undefined)) {
              out.axisMode = String(st.axisMode);
            }
            return out;
          }
          function stepClueRev(stateIn) {
            /* @dqf:L720 [= MESH] */
            var st = (stateIn || { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 0 });
            var cur = clampInt(((st.rung === undefined) ? 1 : st.rung), 1, 4);
            var clamped = cleanZero(Math.trunc((st.clampedTicks || 0)));
            var prevRung = cur;
            var prevClamped = clamped;
            if ((clamped > 0)) {
              prevClamped = cleanZero((clamped - 1));
            } else if ((cur > 1)) {
              prevRung = (cur - 1);
            } else {
              prevClamped = cleanZero((clamped - 1));
            }
            var out = { "rung": prevRung, "clampedTicks": prevClamped, "targetIdx": cleanZero(cleanZero(Math.trunc((st.targetIdx || 0)))), "axisCode": cleanZero(cleanZero(Math.trunc((st.axisCode || 0)))) };
            if ((st.targetId !== undefined)) {
              out.targetId = String(st.targetId);
            }
            if ((st.axisMode !== undefined)) {
              out.axisMode = String(st.axisMode);
            }
            return out;
          }
          function buildClueCard(entryIn, rungIn, optBareProse, optCatalog) {
            /* @dqf:L744 [= MESH] */
            var cat = resolveCatalog(optCatalog);
            var ent = (entryIn || cat[0]);
            var rung = clampInt((rungIn || 1), 1, 4);
            var code12 = (((((typeof (ent.ktCode12)) === "number") && (ent.ktCode12 >= KT1_BASE)) && (ent.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(ent.ktCode12)) : encodeKtFromRow(ent));
            var dec = decodeKt12(code12);
            var yr = cleanZero(Math.trunc((ent.year || 1900)));
            var decade = (cleanZero(Math.trunc((yr) / 10)) * 10);
            var slug = deriveWikiSlug(((ent.wikiSlug !== undefined) ? ent.wikiSlug : ((ent.id && (ent.id.indexOf("live_") === 0)) ? "" : ent.title)));
            var allowReveal = (rung >= 4);
            var attrib = (allowReveal ? { "revealed": 1, "articleTitle": (slug ? String((ent.title || slug.split("_").join(" "))) : "Wikipedia Reference"), "articleUrl": (slug ? (WIKIPEDIA_BASE_URL + slug) : "https://en.wikipedia.org/wiki/Main_Page"), "hasExactSlug": (slug ? 1 : 0), "creditText": "Source plot summary adapted from Wikipedia contributors", "licenseLabel": CC_BY_SA_LICENSE_LABEL, "licenseUrl": CC_BY_SA_LICENSE_URL } : { "revealed": 0, "articleTitle": "", "articleUrl": "", "hasExactSlug": 0, "creditText": "Wikipedia attribution locked until Rung 4 reveal (spoiler-guarded)", "licenseLabel": CC_BY_SA_LICENSE_LABEL, "licenseUrl": CC_BY_SA_LICENSE_URL });
            return { "rung": rung, "ktHex": packKt1Hex(code12), "topologyBadge": (((((("[" + dec.circuitCode) + " | Vessel ") + dec.vesselCode) + " | ") + dec.terminalCode) + "]"), "clue1BareProse": String(((optBareProse || ent.bareText) || ((dec.vesselLabel + " \u2022 ") + dec.castLabel))), "clue2EraGenre": ((rung >= 2) ? (((((yr + " ") + dec.genreLabel) + " (") + decade) + "s)") : "Locked (Step to Rung 2)"), "clue3CastAndProp": ((rung >= 3) ? ((dec.castLabel + " \u2022 @*7 Prop: ") + String((ent.propHint || "shared anchor prop"))) : "Locked (Step to Rung 3)"), "revealedTitle": (allowReveal ? (((ent.title + " (") + yr) + ")") : "Hidden Until Rung 4"), "sourceAttribution": attrib, "sameVibeTwins": (allowReveal ? rankTwins(ent, "same_vibe", 3, cat) : []), "freshSkinTwins": (allowReveal ? rankTwins(ent, "fresh_skin", 3, cat) : []) };
          }
          function formatRiddleShareText(cardIn, modeIn) {
            /* @dqf:L759 [= MESH] */
            var card = (cardIn || {});
            var rung = clampInt((card.rung || 1), 1, 4);
            var mode = String((modeIn || "full"));
            if ((mode === "clue1")) {
              return (("Story Riddle \u2014 Clue 1 (Plot Mechanics):\n" + String((card.clue1BareProse || ""))) + "\n\nCan you guess the movie or story?");
            }
            if ((mode === "clue2")) {
              if ((rung < 2)) {
                return "";
              }
              return ("Story Riddle \u2014 Clue 2 (Era & Genre):\n" + String((card.clue2EraGenre || "")));
            }
            if ((mode === "clue3")) {
              if ((rung < 3)) {
                return "";
              }
              return ("Story Riddle \u2014 Clue 3 (Cast & Key Prop):\n" + String((card.clue3CastAndProp || "")));
            }
            var unlockedCnt = Math.min(3, rung);
            var blocks = [];
            blocks.push(((rung >= 4) ? (("Story Riddle + Answer (" + String((card.ktHex || "KT1"))) + "):") : (("Guess the Movie / Story (" + unlockedCnt) + " of 3 Clues):")));
            blocks.push(("Clue 1 (Plot Mechanics): " + String((card.clue1BareProse || ""))));
            if ((rung >= 2)) {
              blocks.push(("Clue 2 (Era & Genre): " + String((card.clue2EraGenre || ""))));
            }
            if ((rung >= 3)) {
              blocks.push(("Clue 3 (Cast & Key Prop): " + String((card.clue3CastAndProp || ""))));
            }
            if ((rung >= 4)) {
              blocks.push(("Answer: " + String((card.revealedTitle || ""))));
              var att = card.sourceAttribution;
              if (((att && (att.revealed === 1)) && att.articleUrl)) {
                blocks.push((((("Source: " + att.articleUrl) + " (Wikipedia contributors, ") + att.licenseLabel) + ")"));
              }
            } else {
              blocks.push(((rung < 3) ? (("Reply with your guess \u2014 or ask for Clue " + (rung + 1)) + "!") : "Final clue unlocked \u2014 reply with your guess!"));
            }
            return blocks.join("\n\n");
          }
          function decodeKt12OrHex(codeOrHex) {
            /* @dqf:L801 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              var h = healKt1Hex(codeOrHex);
              if ((!h.ok)) {
                throw new RangeError(("Invalid KT1 patch hex: " + codeOrHex));
              }
              return h.decoded;
            }
            return decodeKt12(codeOrHex);
          }
          function verifyCompiledBrick() {
            for (var c = KT1_BASE; c < KT1_LIMIT; c++) {
              var dec = decodeKt12(c);
              if (!((!((dec.code !== c) || (encodeKt12(dec) !== c))))) return false;
            }
            var refCode = SEED_CATALOG[0].ktCode12;
            var refHex = packKt1Hex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("KT1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = healKt1Hex(badHex);
              if (!((!((((!healed.ok) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var s1 = { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 1 };
            var cur = s1;
            for (var f = 0; f < 6; f++) {
              cur = stepClueFwd(cur);
            }
            if (!((!((cur.rung !== 4) || (cur.clampedTicks !== 3))))) return false;
            for (var b = 0; b < 6; b++) {
              cur = stepClueRev(cur);
            }
            if (!((!(JSON.stringify(cur) !== JSON.stringify(s1))))) return false;
            var card1 = buildClueCard(SEED_CATALOG[0], 1, "Bare prose sample.");
            if (!((!((formatRiddleShareText(card1, "clue2") !== "") || (formatRiddleShareText(card1, "clue3") !== ""))))) return false;
            if (!((!(formatRiddleShareText(card1, "clue1").indexOf("Bare prose sample.") < 0)))) return false;
            var card3 = buildClueCard(SEED_CATALOG[0], 3, "Bare prose sample.");
            if (!((!(card3.revealedTitle.indexOf("Three Men") >= 0)))) return false;
            if (!((!(((!card3.sourceAttribution) || (card3.sourceAttribution.revealed !== 0)) || (card3.sourceAttribution.articleUrl !== ""))))) return false;
            var share3 = formatRiddleShareText(card3, "full");
            if (!((!((share3.indexOf("Three Men") >= 0) || (share3.indexOf("Clue 3") < 0))))) return false;
            var card4 = buildClueCard(SEED_CATALOG[0], 4, "Bare prose sample.");
            if (!((!(card4.revealedTitle.indexOf("Three Men") < 0)))) return false;
            if (!((!((((!card4.sourceAttribution) || (card4.sourceAttribution.revealed !== 1)) || (card4.sourceAttribution.articleUrl.indexOf("Three_Men_in_a_Boat") < 0)) || (card4.sourceAttribution.licenseUrl.indexOf("by-sa/4.0") < 0))))) return false;
            var share4 = formatRiddleShareText(card4, "full");
            if (!((!((share4.indexOf("Answer: Three Men in a Boat (1889)") < 0) || (share4.indexOf("Wikipedia contributors, CC BY-SA 4.0") < 0))))) return false;
            var freshTwins = rankTwins("three_men_boat_1889", "fresh_skin", 3);
            if (!((!((!freshTwins.length) || (freshTwins[0].id !== "war_worlds_1898"))))) return false;
            var vibeTwins = rankTwins("eighty_days_1872", "same_vibe", 3);
            if (!(Boolean((vibeTwins.length && (vibeTwins[0].id === "don_quixote_1605"))))) return false;
            if (!(((vibeTwins[0].ellipticTensionBps > 9800) && (vibeTwins[0].ellipticTensionBps <= 10000)))) return false;
            if (!((((ellipticSim2Bps(99, 70, 239, 169) === 9999) && (ellipticSim2Bps(17, 12, 34, 24) === 10000)) && (ellipticSim2Bps(17, 12, (-24), 17) === 0)))) return false;
            if (!((ellipticSim2Bps(54794158, 38745320, 54794158, 38745320) === 10000))) return false;
            var blockedSim = false;
            try {
              ellipticSim2Bps(94906266, 1, 1, 1);
            } catch (eSim) {
              blockedSim = (eSim instanceof RangeError);
            }
            if (!(blockedSim)) return false;
            var recDup = { "ktCode12": 46234, "topoMask": 34, "motions": [3, 3, 3], "dcBond": 50, "dcStrain": 50 };
            var recOne = { "ktCode12": 46234, "topoMask": 34, "motions": [3], "dcBond": 50, "dcStrain": 50 };
            if (!((scoreTwinPairBps(recDup, recOne, "same_vibe") === scoreTwinPairBps(recOne, recDup, "same_vibe")))) return false;
            var arcTragic = { "ktCode12": 46234, "topoMask": 34, "motions": [1, 17, 16], "dcBond": 40, "dcStrain": 70 };
            var arcTragic2 = { "ktCode12": 46234, "topoMask": 34, "motions": [2, 17, 16], "dcBond": 40, "dcStrain": 70 };
            var arcRedeem = { "ktCode12": 46234, "topoMask": 34, "motions": [16, 17, 1], "dcBond": 40, "dcStrain": 70 };
            if (!((scoreTwinPairBps(arcTragic, arcTragic2, "same_vibe") > scoreTwinPairBps(arcTragic, arcRedeem, "same_vibe")))) return false;
            var badKtRange = false;
            try {
              encodeKt12(49152);
            } catch (ek1) {
              badKtRange = (ek1 instanceof RangeError);
            }
            if (!(badKtRange)) return false;
            var badKtKey = false;
            try {
              encodeKt12({ "foreignField": 1 });
            } catch (ek2) {
              badKtKey = (ek2 instanceof TypeError);
            }
            if (!(badKtKey)) return false;
            return true;
          }
          var _opsObj = {
            KT1_BASE: KT1_BASE,
            KT1_SPAN: KT1_SPAN,
            VESSEL_LABELS: VESSEL_LABELS,
            CAST_LABELS: CAST_LABELS,
            GENRE_LABELS: GENRE_LABELS,
            WIKIPEDIA_BASE_URL: WIKIPEDIA_BASE_URL,
            CC_BY_SA_LICENSE_LABEL: CC_BY_SA_LICENSE_LABEL,
            CC_BY_SA_LICENSE_URL: CC_BY_SA_LICENSE_URL,
            SEED_CATALOG: SEED_CATALOG,
            deriveWikiSlug: deriveWikiSlug,
            encodeKt12: encodeKt12,
            decodeKt12: decodeKt12,
            packKt1Hex: packKt1Hex,
            healKt1Hex: healKt1Hex,
            parseCatalogRows: parseCatalogRows,
            ellipticSim2Bps: ellipticSim2Bps,
            twinTensionSim2Bps: twinTensionSim2Bps,
            scoreTwinPairBps: scoreTwinPairBps,
            rankTwins: rankTwins,
            fingerprintFromPassage: fingerprintFromPassage,
            buildClueCard: buildClueCard,
            formatRiddleShareText: formatRiddleShareText,
            packPatchHex: packKt1Hex,
            unpackAndHealPatchHex: healKt1Hex
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeKt12,
            decode: decodeKt12OrHex,
            stepFwd: stepClueFwd,
            stepRev: stepClueRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_kinematic_twin);
    })();

    return DQF;
  }

  install_kinematic_twin._dqfInstallId = "install_kinematic_twin";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_kinematic_twin);
  }
  if (root && root.DQF) {
    root.DQF.install_kinematic_twin = install_kinematic_twin;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_kinematic_twin: install_kinematic_twin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
