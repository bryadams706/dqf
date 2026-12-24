/* ============================================================================
 * @dqf/kinematic-twin (src/kinematic_twin.js) — Brick 4D (ARC-02 / ARC-03)
 * 3-Rung Progressive 0xD8-B Riddle Stepper & Two-Axis Kinematic Story Twin
 * Matcher (dqf.kinematic_twin, KT1 45056..49151, 4,096 States, 32/32 Heal):
 *   1. Bijective 12-bit KT1 Descriptor: [circuit3 | vessel2 | cast2 | term2 | genre3]
 *   2. Exact Reversible 4-Stage Clue Ladder (stepFwd / stepRev, CLASS-21):
 *        Rung 1: Pure Bare (-7,5)% Prose (Hard Mode)
 *        Rung 2: Era / Year + Genre Skin
 *        Rung 3: Cast Shape + @*7 (15,8) Non-Title Tactile Prop Clue
 *        Rung 4: Title Reveal + Same-Vibe & Fresh-Setting Kinematic Twins
 *   3. Two-Axis Pure-Integer Twin Scorer (0..10000 bps):
 *        "same_vibe"  -> Locks (-7,5)% collision spine + (2,-1)\ genre/era affinity
 *        "fresh_skin" -> Locks (-7,5)% collision spine while flipping genre skin
 *   4. Rule-11 Zero-Trademark Core Catalog: 12 Public-Domain Literary Classics
 *      embedded in 0-deg core; external 180-deg app/CSV catalogs pass cleanly
 *      via optCatalog with zero mutable brick state.
 *
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..22 & ESSENCE-01 compliant.
 * ============================================================================ */
(function initDqfKinematicTwinModule(root) {
  "use strict";

  function install_kinematic_twin(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_kinematic_twin requires DQF.defineBrick.");
    }

    var CEIL_SQ53 = 94906265;
    var KT1_BASE = 45056;
    var KT1_SPAN = 4096;
    var KT1_LIMIT = 49152;

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    function popcount8(x) {
      var m = x & 255;
      var c = 0;
      while (m !== 0) {
        m &= (m - 1);
        c++;
      }
      return c;
    }

    // 16-bit reflected CRC (^ 58731 domain separator for KT1, 32/32 1-bit distinct syndromes)
    function crc16Kt1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 58731) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    DQF.defineBrick({
      id: "dqf.kinematic_twin",
      legacyAlias: "kinematicTwin",
      requires: ["z2.p0_quadrature"],
      optional: ["dqf.bare_prose", "dqf.variation_gravity"],
      doc: {
        title: "12-Bit Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story Twin Matcher (KT1)",
        summary: "Bijective 12-bit KT1 Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story/Movie Twin Matcher (45056..49151) with 32/32 1-bit Chiral16 self-healing, Rule-11 trademark-free Public-Domain Classics core index, and external optCatalog support.",
        in: "12-bit KT1 spec {circuit, vessel, castFlag, terminal, genreIdx} or reversible riddle ladder state {rung, clampedTicks, targetIdx, axisCode}",
        out: "Progressive Rung 1..4 clue cards, ranked Same-Vibe / Fresh-Skin twin matches & 32-bit KT1 patch hex",
        specRef: "PROC-02",
        rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23", "S38"],
        patch: {
          prefix: "KT1",
          base: 45056,
          span: 4096,
          fields: [
            ["circuit", 3],
            ["vessel", 2],
            ["castFlag", 2],
            ["terminal", 2],
            ["genreIdx", 3]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.",
          "Echo code: c on decodeKt12 (CLASS-17), maintain 4096-state bijection across [45056..49151], and repair all 32/32 MSB-first 1-bit KT1 flips.",
          "Preserve exact stepRev(stepFwd(x)) === x bijection via clampedTicks residual (CLASS-21) and withhold title/proper names on Rungs 1..3 (ESSENCE-01)."
        ]
      },
      uiSpec: {
        socketKind: "prose_shaper",
        controls: [
          { key: "circuit", label: "L02 Circuit", kind: "select", min: 0, max: 7, def: 2, options: ["P0: Drain", "P1: +Snap0", "P2: +Snap1", "P3: -Snap0", "P4: -Snap1", "P5: (3,-2)% Pilot", "P6: (-1,1) Clamp", "P7: #@(0,0)"] },
          { key: "vessel", label: "Spatial Vessel", kind: "select", min: 0, max: 3, def: 3, options: ["A: Chamber", "B: Corridor", "C: Chokepoint", "D: Open Frontier"] },
          { key: "castFlag", label: "Cast Topology", kind: "select", min: 0, max: 3, def: 1, options: ["0: Lone Lead", "1: Bonded Pair", "2: Tight Crew", "3: Rival Sides"] },
          { key: "terminal", label: "L12 Terminal", kind: "select", min: 0, max: 3, def: 1, options: ["T0: Return Peace", "T1: Resonant Lock", "T2: Charged Standoff", "T3: Clean Cutover"] },
          { key: "genreIdx", label: "Genre Skin", kind: "select", min: 0, max: 7, def: 1, options: ["0: Comedy", "1: Comedy-Drama", "2: Action / Thriller", "3: Sci-Fi / Horror", "4: Adventure / Heist", "5: Drama", "6: Mystery / Crime", "7: Rivalry / Martial"] }
        ]
      },
      datum: function () {
        return {
          circuit: 2,
          vessel: 3,
          castFlag: 1,
          terminal: 1,
          genreIdx: 1
        };
      },
      create: function () {
        var CIRCUIT_CODES = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
        var VESSEL_CODES = ["A", "B", "C", "D"];
        var VESSEL_LABELS = [
          "Enclosed Structure / Room",
          "Corridor / Transit Channel",
          "Guarded Chokepoint / Line",
          "Open Frontier / Wide Country"
        ];
        var CAST_LABELS = [
          "Lone Lead",
          "Closely Bonded Pair",
          "Tight-Knit Crew",
          "Rival Factions"
        ];
        var TERMINAL_CODES = ["T0", "T1", "T2", "T3"];
        var WIKIPEDIA_BASE_URL = "https://en.wikipedia.org/wiki/";
        var CC_BY_SA_LICENSE_LABEL = "CC BY-SA 4.0";
        var CC_BY_SA_LICENSE_URL = "https://creativecommons.org/licenses/by-sa/4.0/";

        function deriveWikiSlug(slugOrTitle) {
          var raw = String(slugOrTitle || "").trim();
          if (!raw) return "";
          if (/^https?:\/\/[a-z]+\.wikipedia\.org\/wiki\//i.test(raw)) {
            raw = raw.replace(/^https?:\/\/[a-z]+\.wikipedia\.org\/wiki\//i, "");
          }
          return raw.replace(/\s+/g, "_").replace(/[#?].*$/, "");
        }
        var GENRE_LABELS = [
          "Comedy",
          "Comedy-Drama",
          "Action / Thriller",
          "Sci-Fi / Horror",
          "Adventure / Heist",
          "Drama",
          "Mystery / Crime",
          "Martial-Arts / Rivalry"
        ];

        // 3 + 2 + 2 + 2 + 3 == 12 bits -> exact 4,096-state bijection [45056..49151]
        function encodeKt12(specIn) {
          if (typeof specIn === "number" && specIn >= KT1_BASE && specIn < KT1_LIMIT) {
            return Math.trunc(specIn);
          }
          var s = specIn || {};
          var cir = clampInt(s.circuit, 0, 7);
          var ves = clampInt(s.vessel, 0, 3);
          var cst = clampInt(s.castFlag, 0, 3);
          var trm = clampInt(s.terminal, 0, 3);
          var gen = clampInt(s.genreIdx, 0, 7);
          var off12 = (cir & 7) |
                      ((ves & 3) << 3) |
                      ((cst & 3) << 5) |
                      ((trm & 3) << 7) |
                      ((gen & 7) << 9);
          return KT1_BASE + off12;
        }

        function decodeKt12(codeIn) {
          var c = Math.trunc(codeIn);
          if (c < KT1_BASE || c >= KT1_LIMIT || c > CEIL_SQ53) {
            throw new RangeError("KT1 descriptor out of [45056..49151] range: " + c);
          }
          var off = c - KT1_BASE;
          var cir = off & 7;
          var ves = (off >>> 3) & 3;
          var cst = (off >>> 5) & 3;
          var trm = (off >>> 7) & 3;
          var gen = (off >>> 9) & 7;
          return {
            code: c,
            circuit: cir,
            vessel: ves,
            castFlag: cst,
            terminal: trm,
            genreIdx: gen,
            circuitCode: CIRCUIT_CODES[cir],
            vesselCode: VESSEL_CODES[ves],
            terminalCode: TERMINAL_CODES[trm],
            genreLabel: GENRE_LABELS[gen],
            castLabel: CAST_LABELS[cst],
            vesselLabel: VESSEL_LABELS[ves]
          };
        }

        function packKt1Hex(codeOrSpec) {
          var c = (typeof codeOrSpec === "object" && codeOrSpec !== null)
            ? encodeKt12(codeOrSpec)
            : Math.trunc(codeOrSpec);
          if (c < KT1_BASE || c >= KT1_LIMIT) {
            throw new RangeError("packKt1Hex expects code in [45056..49151].");
          }
          var tag = crc16Kt1(c);
          return "KT1" +
            byteToHex2((c >>> 8) & 255) +
            byteToHex2(c & 255) +
            byteToHex2((tag >>> 8) & 255) +
            byteToHex2(tag & 255);
        }

        function healKt1Hex(patchStr) {
          var clean = String(patchStr || "").trim().replace(/^KT1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            var dKt0 = decodeKt12(KT1_BASE);
            return { ok: false, valid: 0, healed: false, code: KT1_BASE, spec: dKt0, decoded: dKt0, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) {
            buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) & 255;
          }
          function checkBuf(b) {
            var w = ((b[0] << 8) | b[1]) & 65535;
            var t = ((b[2] << 8) | b[3]) & 65535;
            return w >= KT1_BASE && w < KT1_LIMIT && crc16Kt1(w) === t;
          }
          var healedBit = -1;
          if (!checkBuf(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = bit >>> 3;
              var mask = 1 << (7 - (bit & 7));
              buf[byteIdx] ^= mask;
              if (checkBuf(buf)) {
                healedBit = bit;
                break;
              }
              buf[byteIdx] ^= mask;
            }
            if (healedBit < 0) {
              var dKtF = decodeKt12(KT1_BASE);
              return { ok: false, valid: 0, healed: false, code: KT1_BASE, spec: dKtF, decoded: dKtF, healedBit: -1, flippedBit: -1, hex: "" };
            }
          }
          var validCode = ((buf[0] << 8) | buf[1]) & 65535;
          var dKtOk = decodeKt12(validCode);
          return {
            ok: true,
            valid: 1,
            healed: healedBit >= 0,
            code: validCode,
            spec: dKtOk,
            decoded: dKtOk,
            healedBit: healedBit,
            flippedBit: healedBit,
            hex: packKt1Hex(validCode)
          };
        }

        function makeSeedEntry(id, title, year, spec, topoMask, motions, dcBond, dcStrain, propHint, wikiSlug) {
          var code12 = encodeKt12(spec);
          var slug = deriveWikiSlug(wikiSlug || title);
          return {
            id: id,
            title: title,
            year: year,
            ktCode12: code12,
            ktHex: packKt1Hex(code12),
            topoMask: topoMask,
            motions: motions,
            dcBond: dcBond,
            dcStrain: dcStrain,
            propHint: propHint,
            wikiSlug: slug
          };
        }

        // Rule-11 Zero-Trademark Public-Domain Literary Classics Core Index (12 works)
        var SEED_CATALOG = Object.freeze([
          makeSeedEntry("three_men_boat_1889", "Three Men in a Boat", 1889,
            { circuit: 6, vessel: 0, castFlag: 1, terminal: 2, genreIdx: 0 },
            44, [18, 17, 9, 2], 44, 66, "canvas cabin tarpaulin & stubborn tin-opener", "Three_Men_in_a_Boat"),
          makeSeedEntry("war_worlds_1898", "The War of the Worlds", 1898,
            { circuit: 6, vessel: 0, castFlag: 1, terminal: 2, genreIdx: 3 },
            44, [18, 17, 9, 2], 46, 74, "collapsed scullery wall & heat-ray cylinder", "The_War_of_the_Worlds"),
          makeSeedEntry("eighty_days_1872", "Around the World in Eighty Days", 1872,
            { circuit: 2, vessel: 3, castFlag: 1, terminal: 1, genreIdx: 1 },
            34, [3, 15, 18], 60, 38, "carpetbag bankroll & club reform wall-clock", "Around_the_World_in_Eighty_Days"),
          makeSeedEntry("don_quixote_1605", "Don Quixote", 1605,
            { circuit: 2, vessel: 3, castFlag: 1, terminal: 1, genreIdx: 1 },
            34, [3, 9, 15], 58, 42, "dented barber-basin helm & windmill sail", "Don_Quixote"),
          makeSeedEntry("robin_hood_1883", "The Merry Adventures of Robin Hood", 1883,
            { circuit: 4, vessel: 2, castFlag: 3, terminal: 2, genreIdx: 7 },
            28, [17, 2, 3], 30, 62, "quarterstaff footbridge & split yew arrow", "The_Merry_Adventures_of_Robin_Hood"),
          makeSeedEntry("scarlet_pimpernel_1905", "The Scarlet Pimpernel", 1905,
            { circuit: 1, vessel: 0, castFlag: 0, terminal: 1, genreIdx: 2 },
            13, [6, 7, 17], 36, 72, "wax signet blossom & disguised barricade cart", "The_Scarlet_Pimpernel"),
          makeSeedEntry("importance_earnest_1895", "The Importance of Being Earnest", 1895,
            { circuit: 1, vessel: 0, castFlag: 1, terminal: 1, genreIdx: 0 },
            33, [6, 11, 15], 52, 36, "station cloakroom handbag & cucumber-sandwich tray", "The_Importance_of_Being_Earnest"),
          makeSeedEntry("treasure_island_1883", "Treasure Island", 1883,
            { circuit: 2, vessel: 3, castFlag: 2, terminal: 2, genreIdx: 4 },
            22, [6, 3, 18], 26, 68, "oilskin sea-chest map & stockade blockhouse", "Treasure_Island"),
          makeSeedEntry("hound_baskervilles_1902", "The Hound of the Baskervilles", 1902,
            { circuit: 3, vessel: 1, castFlag: 1, terminal: 1, genreIdx: 6 },
            19, [6, 11, 7], 34, 70, "missing hotel boot & mire stepping-stones", "The_Hound_of_the_Baskervilles"),
          makeSeedEntry("monte_cristo_1844", "The Count of Monte Cristo", 1844,
            { circuit: 5, vessel: 0, castFlag: 1, terminal: 3, genreIdx: 5 },
            193, [14, 6, 16], 54, 60, "chiseled flagstone mortar & weighted canvas sack", "The_Count_of_Monte_Cristo"),
          makeSeedEntry("christmas_carol_1843", "A Christmas Carol", 1843,
            { circuit: 5, vessel: 0, castFlag: 0, terminal: 1, genreIdx: 5 },
            96, [5, 12, 15], 50, 40, "forged ledger chain & brass bedpost bell", "A_Christmas_Carol"),
          makeSeedEntry("twenty_thousand_1870", "Twenty Thousand Leagues Under the Sea", 1870,
            { circuit: 6, vessel: 0, castFlag: 2, terminal: 2, genreIdx: 3 },
            133, [4, 17, 16], 20, 84, "iron observation shutter & maelstrom skiff hatch", "Twenty_Thousand_Leagues_Under_the_Sea")
        ]);

        function parseCatalogRows(rows) {
          var out = [];
          if (!Array.isArray(rows)) return out;
          for (var i = 0; i < rows.length; i++) {
            var r = rows[i];
            if (!r || !r.id || !r.title) continue;
            var healed = r.ktHex ? healKt1Hex(r.ktHex) : { ok: false };
            var code12 = healed.ok
              ? healed.code
              : (typeof r.ktCode12 === "number" && r.ktCode12 >= KT1_BASE && r.ktCode12 < KT1_LIMIT
                ? Math.trunc(r.ktCode12)
                : encodeKt12(r));
            out.push({
              id: String(r.id),
              title: String(r.title),
              year: Math.trunc(r.year || 1900),
              ktCode12: code12,
              ktHex: packKt1Hex(code12),
              topoMask: Math.trunc(r.topoMask || 2),
              motions: Array.isArray(r.motions) ? r.motions.slice(0, 6) : [3, 15],
              dcBond: Math.trunc(r.dcBond === undefined ? 40 : r.dcBond),
              dcStrain: Math.trunc(r.dcStrain === undefined ? 50 : r.dcStrain),
              propHint: String(r.propHint || "shared anchor prop"),
              wikiSlug: deriveWikiSlug(r.wikiSlug !== undefined ? r.wikiSlug : r.title)
            });
          }
          return out;
        }

        function resolveCatalog(optCatalog) {
          if (Array.isArray(optCatalog) && optCatalog.length > 0) {
            return parseCatalogRows(optCatalog);
          }
          return SEED_CATALOG;
        }

        function motionOverlapCount(aArr, bArr) {
          if (!Array.isArray(aArr) || !Array.isArray(bArr)) return 0;
          var hits = 0;
          for (var i = 0; i < aArr.length; i++) {
            if (bArr.indexOf(aArr[i]) >= 0) hits++;
          }
          return hits;
        }

        // Pure-integer 0..10000 bps similarity scorer along Same-Vibe or Fresh-Skin axis
        function scoreTwinPairBps(queryRec, candRec, axisMode) {
          var qCode = (typeof queryRec.ktCode12 === "number" && queryRec.ktCode12 >= KT1_BASE && queryRec.ktCode12 < KT1_LIMIT)
            ? Math.trunc(queryRec.ktCode12)
            : encodeKt12(queryRec);
          var cCode = (typeof candRec.ktCode12 === "number" && candRec.ktCode12 >= KT1_BASE && candRec.ktCode12 < KT1_LIMIT)
            ? Math.trunc(candRec.ktCode12)
            : encodeKt12(candRec);
          var qDec = decodeKt12(qCode);
          var cDec = decodeKt12(cCode);

          // 1. Bare (-7,5)% Kinematic Collision Spine (up to 7,600 bps)
          var kinBps = 0;
          if (qDec.circuit === cDec.circuit) kinBps += 1800;
          else if (Math.abs(qDec.circuit - cDec.circuit) === 1) kinBps += 700;

          if (qDec.vessel === cDec.vessel) kinBps += 1500;
          if (qDec.castFlag === cDec.castFlag) kinBps += 1400;
          if (qDec.terminal === cDec.terminal) kinBps += 1300;

          var topoOverlap = popcount8((queryRec.topoMask || 0) & (candRec.topoMask || 0));
          kinBps += Math.min(900, topoOverlap * 450);

          var verbHits = motionOverlapCount(queryRec.motions, candRec.motions);
          kinBps += Math.min(900, verbHits * 300);

          // S20 2-channel trajectory proximity penalty
          var dBond = Math.abs(Math.trunc(queryRec.dcBond === undefined ? 40 : queryRec.dcBond) - Math.trunc(candRec.dcBond === undefined ? 40 : candRec.dcBond));
          var dStrain = Math.abs(Math.trunc(queryRec.dcStrain === undefined ? 50 : queryRec.dcStrain) - Math.trunc(candRec.dcStrain === undefined ? 50 : candRec.dcStrain));
          var s20Penalty = Math.min(1400, (dBond + dStrain) * 12);
          kinBps = Math.max(200, kinBps - s20Penalty);

          // 2. Domain Skin (2,-1)\ Axis: reward match in "same_vibe", reward flip in "fresh_skin"
          var sameGenre = (qDec.genreIdx === cDec.genreIdx);
          var yrGap = Math.abs(Math.trunc(queryRec.year || 1900) - Math.trunc(candRec.year || 1900));
          var skinBps = 0;
          if (axisMode === "fresh_skin") {
            skinBps = sameGenre ? -1800 : 2200;
          } else {
            skinBps = sameGenre ? 1900 : 300;
            if (yrGap <= 15) skinBps += 500;
          }

          return clampInt(kinBps + skinBps, 0, 10000);
        }

        function rankTwins(queryOrId, axisModeIn, limitIn, optCatalog) {
          var cat = resolveCatalog(optCatalog);
          var mode = axisModeIn === "fresh_skin" ? "fresh_skin" : "same_vibe";
          var lim = clampInt(limitIn || 3, 1, 24);
          var query = null;
          if (typeof queryOrId === "string") {
            for (var i = 0; i < cat.length; i++) {
              if (cat[i].id === queryOrId) {
                query = cat[i];
                break;
              }
            }
          } else if (queryOrId && typeof queryOrId === "object") {
            query = queryOrId;
          }
          if (!query) query = cat[0];

          var out = [];
          for (var c = 0; c < cat.length; c++) {
            var item = cat[c];
            if (query.id && item.id === query.id) continue;
            var bps = scoreTwinPairBps(query, item, mode);
            var dec = decodeKt12(item.ktCode12);
            out.push({
              id: item.id,
              title: item.title,
              year: item.year,
              genreLabel: dec.genreLabel,
              ktHex: item.ktHex,
              propHint: item.propHint,
              topologyTag: "[" + dec.circuitCode + " | Vessel " + dec.vesselCode + " | " + dec.terminalCode + "]",
              matchBps: bps
            });
          }
          out.sort(function (a, b) {
            if (b.matchBps !== a.matchBps) return b.matchBps - a.matchBps;
            return a.id < b.id ? -1 : 1;
          });
          return out.slice(0, lim);
        }

        // Convert live Tab-1 encodeTextToRosetta / bare_prose telemetry into a KT1 query record
        function fingerprintFromPassage(txObj, optMeta) {
          var tx = txObj || {};
          var meta = optMeta || {};
          var bp = tx.bareProse || {};
          var cirIdx = Math.max(0, CIRCUIT_CODES.indexOf(String(bp.circuit || meta.circuitCode || "P2")));
          var vesIdx = Math.max(0, VESSEL_CODES.indexOf(String(bp.vessel || meta.vesselCode || "D")));
          var trmIdx = Math.max(0, TERMINAL_CODES.indexOf(String(bp.terminal || meta.terminalCode || "T1")));
          var cstIdx = clampInt(bp.castFlag !== undefined ? bp.castFlag : (meta.castFlag || 0), 0, 3);
          var genIdx = clampInt(meta.genreIdx || 0, 0, 7);
          var ktCode12 = encodeKt12({
            circuit: cirIdx,
            vessel: vesIdx,
            castFlag: cstIdx,
            terminal: trmIdx,
            genreIdx: genIdx
          });
          return {
            id: String(meta.id || "live_passage"),
            title: String(meta.title || "Encoded Source Passage"),
            year: Math.trunc(meta.year || 1994),
            ktCode12: ktCode12,
            ktHex: packKt1Hex(ktCode12),
            topoMask: Math.trunc(bp.topoMask !== undefined ? bp.topoMask : (meta.topoMask || 2)),
            motions: Array.isArray(bp.motionCodes) && bp.motionCodes.length > 0 ? bp.motionCodes.slice(0, 5) : [3, 15, 18],
            dcBond: Math.trunc(bp.dcBondCenti !== undefined ? bp.dcBondCenti : 40),
            dcStrain: Math.trunc(bp.dcStrainCenti !== undefined ? bp.dcStrainCenti : 50),
            propHint: String(bp.propHint || meta.propHint || "peeled tactile anchor"),
            bareText: String(bp.text || tx.bareText || ""),
            wikiSlug: deriveWikiSlug(meta.wikiSlug || meta.wikiUrl || "")
          };
        }

        // Exact Reversible 4-Rung Clue Stepper (CLASS-21: stepRev(stepFwd(x)) === x across all states)
        function stepClueFwd(stateIn) {
          var st = stateIn || { rung: 1, clampedTicks: 0, targetIdx: 0, axisCode: 0 };
          var cur = clampInt(st.rung === undefined ? 1 : st.rung, 1, 4);
          var clamped = Math.trunc(st.clampedTicks || 0);
          var nextRung = cur;
          var nextClamped = clamped;
          if (clamped < 0) {
            nextClamped = cleanZero(clamped + 1);
          } else if (cur < 4) {
            nextRung = cur + 1;
          } else {
            nextClamped = cleanZero(clamped + 1);
          }
          var out = {
            rung: nextRung,
            clampedTicks: nextClamped,
            targetIdx: cleanZero(Math.trunc(st.targetIdx || 0)),
            axisCode: cleanZero(Math.trunc(st.axisCode || 0))
          };
          if (st.targetId !== undefined) out.targetId = String(st.targetId);
          if (st.axisMode !== undefined) out.axisMode = String(st.axisMode);
          return out;
        }

        function stepClueRev(stateIn) {
          var st = stateIn || { rung: 1, clampedTicks: 0, targetIdx: 0, axisCode: 0 };
          var cur = clampInt(st.rung === undefined ? 1 : st.rung, 1, 4);
          var clamped = Math.trunc(st.clampedTicks || 0);
          var prevRung = cur;
          var prevClamped = clamped;
          if (clamped > 0) {
            prevClamped = cleanZero(clamped - 1);
          } else if (cur > 1) {
            prevRung = cur - 1;
          } else {
            prevClamped = cleanZero(clamped - 1);
          }
          var out = {
            rung: prevRung,
            clampedTicks: prevClamped,
            targetIdx: cleanZero(Math.trunc(st.targetIdx || 0)),
            axisCode: cleanZero(Math.trunc(st.axisCode || 0))
          };
          if (st.targetId !== undefined) out.targetId = String(st.targetId);
          if (st.axisMode !== undefined) out.axisMode = String(st.axisMode);
          return out;
        }

        function buildClueCard(entryIn, rungIn, optBareProse, optCatalog) {
          var cat = resolveCatalog(optCatalog);
          var ent = entryIn || cat[0];
          var rung = clampInt(rungIn || 1, 1, 4);
          var code12 = (typeof ent.ktCode12 === "number" && ent.ktCode12 >= KT1_BASE && ent.ktCode12 < KT1_LIMIT)
            ? Math.trunc(ent.ktCode12)
            : encodeKt12(ent);
          var dec = decodeKt12(code12);
          var yr = Math.trunc(ent.year || 1900);
          var decade = Math.trunc(yr / 10) * 10;
          var slug = deriveWikiSlug(ent.wikiSlug !== undefined ? ent.wikiSlug : (ent.id && ent.id.indexOf("live_") === 0 ? "" : ent.title));
          var allowReveal = rung >= 4;
          var attrib = allowReveal
            ? {
                revealed: 1,
                articleTitle: slug ? String(ent.title || slug.replace(/_/g, " ")) : "Wikipedia Reference",
                articleUrl: slug ? (WIKIPEDIA_BASE_URL + slug) : "https://en.wikipedia.org/wiki/Main_Page",
                hasExactSlug: slug ? 1 : 0,
                creditText: "Source plot summary adapted from Wikipedia contributors",
                licenseLabel: CC_BY_SA_LICENSE_LABEL,
                licenseUrl: CC_BY_SA_LICENSE_URL
              }
            : {
                revealed: 0,
                articleTitle: "",
                articleUrl: "",
                hasExactSlug: 0,
                creditText: "Wikipedia attribution locked until Rung 4 reveal (spoiler-guarded)",
                licenseLabel: CC_BY_SA_LICENSE_LABEL,
                licenseUrl: CC_BY_SA_LICENSE_URL
              };
          return {
            rung: rung,
            ktHex: packKt1Hex(code12),
            topologyBadge: "[" + dec.circuitCode + " | Vessel " + dec.vesselCode + " | " + dec.terminalCode + "]",
            clue1BareProse: String(optBareProse || ent.bareText || (dec.vesselLabel + " • " + dec.castLabel)),
            clue2EraGenre: rung >= 2 ? (yr + " " + dec.genreLabel + " (" + decade + "s)") : "Locked (Step to Rung 2)",
            clue3CastAndProp: rung >= 3 ? (dec.castLabel + " • @*7 Prop: " + String(ent.propHint || "shared anchor prop")) : "Locked (Step to Rung 3)",
            revealedTitle: allowReveal ? (ent.title + " (" + yr + ")") : "Hidden Until Rung 4",
            sourceAttribution: attrib,
            sameVibeTwins: allowReveal ? rankTwins(ent, "same_vibe", 3, cat) : [],
            freshSkinTwins: allowReveal ? rankTwins(ent, "fresh_skin", 3, cat) : []
          };
        }

        // ROS-05 Chat / SMS Plain-Text Formatter (zero spoilers above card.rung, clean blank-line paragraphs)
        function formatRiddleShareText(cardIn, modeIn) {
          var card = cardIn || {};
          var rung = clampInt(card.rung || 1, 1, 4);
          var mode = String(modeIn || "full");
          if (mode === "clue1") {
            return "Story Riddle — Clue 1 (Plot Mechanics):\n" + String(card.clue1BareProse || "") + "\n\nCan you guess the movie or story?";
          }
          if (mode === "clue2") {
            if (rung < 2) return "";
            return "Story Riddle — Clue 2 (Era & Genre):\n" + String(card.clue2EraGenre || "");
          }
          if (mode === "clue3") {
            if (rung < 3) return "";
            return "Story Riddle — Clue 3 (Cast & Key Prop):\n" + String(card.clue3CastAndProp || "");
          }
          var unlockedCnt = Math.min(3, rung);
          var blocks = [];
          blocks.push(rung >= 4
            ? ("Story Riddle + Answer (" + String(card.ktHex || "KT1") + "):")
            : ("Guess the Movie / Story (" + unlockedCnt + " of 3 Clues):"));
          blocks.push("Clue 1 (Plot Mechanics): " + String(card.clue1BareProse || ""));
          if (rung >= 2) blocks.push("Clue 2 (Era & Genre): " + String(card.clue2EraGenre || ""));
          if (rung >= 3) blocks.push("Clue 3 (Cast & Key Prop): " + String(card.clue3CastAndProp || ""));
          if (rung >= 4) {
            blocks.push("Answer: " + String(card.revealedTitle || ""));
            var att = card.sourceAttribution;
            if (att && att.revealed === 1 && att.articleUrl) {
              blocks.push("Source: " + att.articleUrl + " (Wikipedia contributors, " + att.licenseLabel + ")");
            }
          } else {
            blocks.push(rung < 3
              ? ("Reply with your guess — or ask for Clue " + (rung + 1) + "!")
              : "Final clue unlocked — reply with your guess!");
          }
          return blocks.join("\n\n");
        }

        function verifyKinematicTwin() {
          // 1. Exhaustive 4,096 / 4,096 bijection & CLASS-17 .code parity across [45056..49151]
          for (var c = KT1_BASE; c < KT1_LIMIT; c++) {
            var dec = decodeKt12(c);
            if (dec.code !== c || encodeKt12(dec) !== c) return false;
          }
          // 2. Exhaustive 32 / 32 MSB-first 1-bit Chiral16 KT1 self-healing
          var refCode = SEED_CATALOG[0].ktCode12;
          var refHex = packKt1Hex(refCode);
          var raw4 = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(raw4);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var badHex = "KT1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
            var healed = healKt1Hex(badHex);
            if (!healed.ok || healed.code !== refCode || healed.healedBit !== bit || healed.hex !== refHex) {
              return false;
            }
          }
          // 3. Exact CLASS-21 reversible 4-rung clue stepper (including boundary clamp at Rung 4 & Rung 1)
          var s1 = { rung: 1, clampedTicks: 0, targetIdx: 0, axisCode: 1 };
          var cur = s1;
          for (var f = 0; f < 6; f++) cur = stepClueFwd(cur);
          if (cur.rung !== 4 || cur.clampedTicks !== 3) return false;
          for (var b = 0; b < 6; b++) cur = stepClueRev(cur);
          if (JSON.stringify(cur) !== JSON.stringify(s1)) return false;

          // Spoiler fence on Rungs 1..3 + ROS-05 chat/SMS copy & ROS-06 post-reveal Wikipedia CC BY-SA 4.0 attribution
          var card1 = buildClueCard(SEED_CATALOG[0], 1, "Bare prose sample.");
          if (formatRiddleShareText(card1, "clue2") !== "" || formatRiddleShareText(card1, "clue3") !== "") return false;
          if (formatRiddleShareText(card1, "clue1").indexOf("Bare prose sample.") < 0) return false;
          var card3 = buildClueCard(SEED_CATALOG[0], 3, "Bare prose sample.");
          if (card3.revealedTitle.indexOf("Three Men") >= 0) return false;
          if (!card3.sourceAttribution || card3.sourceAttribution.revealed !== 0 || card3.sourceAttribution.articleUrl !== "") return false;
          var share3 = formatRiddleShareText(card3, "full");
          if (share3.indexOf("Three Men") >= 0 || share3.indexOf("Clue 3") < 0) return false;
          var card4 = buildClueCard(SEED_CATALOG[0], 4, "Bare prose sample.");
          if (card4.revealedTitle.indexOf("Three Men") < 0) return false;
          if (!card4.sourceAttribution || card4.sourceAttribution.revealed !== 1 || card4.sourceAttribution.articleUrl.indexOf("Three_Men_in_a_Boat") < 0 || card4.sourceAttribution.licenseUrl.indexOf("by-sa/4.0") < 0) return false;
          var share4 = formatRiddleShareText(card4, "full");
          if (share4.indexOf("Answer: Three Men in a Boat (1889)") < 0 || share4.indexOf("Wikipedia contributors, CC BY-SA 4.0") < 0) return false;

          // 4. Cross-genre Twin check: Three Men in a Boat (Comedy) -> The War of the Worlds (Sci-Fi/Horror) on "fresh_skin"
          var freshTwins = rankTwins("three_men_boat_1889", "fresh_skin", 3);
          if (!freshTwins.length || freshTwins[0].id !== "war_worlds_1898") return false;

          // 5. Same-vibe Twin check: Around the World in Eighty Days -> Don Quixote on "same_vibe"
          var vibeTwins = rankTwins("eighty_days_1872", "same_vibe", 3);
          return Boolean(vibeTwins.length && vibeTwins[0].id === "don_quixote_1605");
        }

        return {
          encode: encodeKt12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return healKt1Hex(codeOrHex).decoded;
            return decodeKt12(codeOrHex);
          },
          stepFwd: stepClueFwd,
          stepRev: stepClueRev,
          ops: {
            KT1_BASE: KT1_BASE,
            KT1_SPAN: KT1_SPAN,
            GENRE_LABELS: GENRE_LABELS,
            CAST_LABELS: CAST_LABELS,
            VESSEL_LABELS: VESSEL_LABELS,
            SEED_CATALOG: SEED_CATALOG,
            encodeKt12: encodeKt12,
            decodeKt12: decodeKt12,
            packKt1Hex: packKt1Hex,
            healKt1Hex: healKt1Hex,
            packPatchHex: packKt1Hex,
            unpackAndHealPatchHex: healKt1Hex,
            parseCatalogRows: parseCatalogRows,
            scoreTwinPairBps: scoreTwinPairBps,
            fingerprintFromPassage: fingerprintFromPassage,
            rankTwins: rankTwins,
            buildClueCard: buildClueCard,
            deriveWikiSlug: deriveWikiSlug,
            formatRiddleShareText: formatRiddleShareText,
            WIKIPEDIA_BASE_URL: WIKIPEDIA_BASE_URL,
            CC_BY_SA_LICENSE_LABEL: CC_BY_SA_LICENSE_LABEL,
            CC_BY_SA_LICENSE_URL: CC_BY_SA_LICENSE_URL
          },
          verify: verifyKinematicTwin
        };
      }
    }, install_kinematic_twin);
    return DQF;
  }

  install_kinematic_twin._dqfInstallId = "install_kinematic_twin";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_kinematic_twin);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_kinematic_twin(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_kinematic_twin = install_kinematic_twin;
  }
  if (typeof module === "object" && module && module.exports) {
    module.exports = { install_kinematic_twin: install_kinematic_twin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
