/* ============================================================================
 * @dqf/bare-prose (src/bare_prose.js) — Brick 4B
 * Deterministic Bare (-7,5)% Kinematic Prose Synthesizer, Exclusion Fence,
 * DQF-3 Hard-Banned Token Scrubber & Bijective Topology Tuple Codec.
 * Zero-Closure Factory (Worker-safe). Works in both 53-bit and ZInt builds.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfBareProseModule(root) {
  "use strict";

  function install_bare_prose(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    var CIRCUITS = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
    var VESSELS = ["A", "B", "C", "D"];
    var TERMINALS = ["T0", "T1", "T2", "T3"];

    // 18 Canonical Physical Motion Verbs (1-indexed codes 1..18, 5 bits each)
    var MOTION_VERBS = [
      "",
      "anchor",   // 1
      "brace",    // 2
      "press",    // 3
      "block",    // 4
      "clamp",    // 5
      "slip",     // 6
      "bypass",   // 7
      "nudge",    // 8
      "pivot",    // 9
      "place",    // 10
      "uncover",  // 11
      "yield",    // 12
      "vent",     // 13
      "settle",   // 14
      "align",    // 15
      "decouple", // 16
      "shield",   // 17
      "retain"    // 18
    ];

    var VERB_NAME_TO_CODE = Object.create(null);
    for (var vi = 1; vi < MOTION_VERBS.length; vi++) {
      VERB_NAME_TO_CODE[MOTION_VERBS[vi]] = vi;
    }

    // Z[sqrt(2)] generators for Fermat-65537 phase-rotor witness on verb codes
    var VERB_GENS = [
      [1, 0],
      [17, 12], [12, 8], [15, 8], [12, 8], [8, 6], [4, 3],
      [6, 4],   [3, -2], [6, 4],  [17, 12],[8, 6], [-7, 5],
      [-4, 3],  [3, 2],  [3, 2],  [-7, 5], [-4, 3],[17, 12]
    ];

    // DQF-3 Hard-Banned Tokens -> Safe Bare Kinematic Replacements
    var BANNED_MAP = {
      "wanted": "press",
      "feared": "brace",
      "wedge": "slip",
      "wedged": "clamp",
      "manifold": "chamber",
      "relief": "vent",
      "click": "latch",
      "clicked": "unlatch",
      "hiss": "vent",
      "hissed": "vent",
      "wait": "settle"
    };

    // Common sentence-initial words that are NOT proper names
    var COMMON_STARTERS = {
      "a":1,"an":1,"the":1,"this":1,"that":1,"these":1,"those":1,"my":1,"our":1,"your":1,"his":1,"her":1,"its":1,"their":1,
      "i":1,"we":1,"you":1,"he":1,"she":1,"they":1,"it":1,"one":1,"two":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,
      "all":1,"both":1,"each":1,"every":1,"neither":1,"nor":1,"no":1,"none":1,"nobody":1,"nothing":1,"someone":1,"everyone":1,
      "if":1,"when":1,"whenever":1,"while":1,"although":1,"though":1,"unless":1,"until":1,"before":1,"after":1,"once":1,"since":1,
      "during":1,"inside":1,"within":1,"outside":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"without":1,"from":1,"into":1,
      "onto":1,"across":1,"through":1,"under":1,"beneath":1,"over":1,"between":1,"around":1,"against":1,"toward":1,"towards":1,
      "instead":1,"rather":1,"using":1,"facing":1,"stopping":1,"injecting":1,"validate":1,"verify":1,"open":1,"close":1,"build":1,
      "can":1,"could":1,"will":1,"would":1,"shall":1,"should":1,"may":1,"might":1,"must":1,"do":1,"does":1,"did":1,"is":1,"are":1,
      "what":1,"how":1,"why":1,"where":1,"who":1,"which":1,"hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"please":1,
      "okay":1,"yes":1,"maybe":1,"good":1,"great":1,"quiet":1,"single":1,"raw":1,"prior":1,"automated":1,"incoming":1
    };

    var PHATIC_SET = {
      "hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"thank":1,"please":1,
      "okay":1,"ok":1,"yes":1,"yeah":1,"sure":1,"cheers":1,"bye":1,"goodbye":1,"morning":1,"evening":1
    };

    // Map source verb stems & Rosetta verb sub-roles -> 18 Physical Motion Verbs
    var STEM_TO_MOTION = {
      "anchor":"anchor","pin":"anchor","mount":"anchor","install":"anchor","station":"anchor","ground":"anchor",
      "keep":"retain","kept":"retain","retain":"retain","remember":"retain","know":"retain","knew":"retain","store":"retain","preserve":"retain","save":"retain",
      "brace":"brace","hold":"brace","held":"brace","grip":"brace","clutch":"brace","guard":"brace","validate":"brace","verify":"brace","check":"brace","audit":"brace","inspect":"brace","monitor":"brace","watch":"brace",
      "press":"press","push":"press","drive":"press","drove":"press","force":"press","pound":"press","hammer":"press","bark":"press","demand":"press","need":"press",
      "execute":"press","run":"press","ran":"press","strike":"press","struck":"press","hit":"press","fire":"press","shoot":"press","launch":"press",
      "climb":"press","rise":"press","rose":"press","escalate":"press","exceed":"press","inject":"press","declare":"press","speak":"press","spoke":"press","deliver":"press",
      "block":"block","refuse":"block","deny":"block","reject":"block","bar":"block","fortify":"block","halt":"block","stop":"block","stall":"block",
      "clamp":"clamp","beset":"clamp","surround":"clamp","hem":"clamp","siege":"clamp","corner":"clamp","lock":"clamp","jam":"clamp","trap":"clamp","seal":"clamp","freeze":"clamp","froze":"clamp","compress":"clamp","pack":"clamp",
      "slip":"slip","slide":"slip","slid":"slip","thread":"slip","weave":"slip","wove":"slip","duck":"slip","sneak":"slip","sample":"slip","probe":"slip",
      "bypass":"bypass","route":"bypass","skirt":"bypass","circumvent":"bypass","forward":"bypass","transmit":"bypass","send":"bypass","sent":"bypass","switch":"bypass","sort":"bypass",
      "nudge":"nudge","tap":"nudge","test":"nudge","apply":"nudge","use":"nudge","trigger":"nudge","actuate":"nudge","seek":"nudge","want":"press",
      "pivot":"pivot","turn":"pivot","steer":"pivot","rotate":"pivot","swing":"pivot","swung":"pivot","twist":"pivot","redirect":"pivot","shift":"pivot","step":"pivot","walk":"pivot","move":"pivot","cross":"pivot","detour":"pivot",
      "translate":"pivot","transduce":"pivot","convert":"pivot","build":"place","built":"place","create":"place","make":"place","made":"place","construct":"place","write":"place","wrote":"place","written":"place",
      "place":"place","set":"place","put":"place","lay":"place","laid":"place","stage":"place","deploy":"place","hand":"place","pass":"place","give":"place","gave":"place","offer":"place",
      "uncover":"uncover","expose":"uncover","reveal":"uncover","admit":"uncover","confess":"uncover","open":"uncover","unlock":"uncover","unlatch":"uncover","pry":"uncover","pried":"uncover","loosen":"uncover","release":"uncover","free":"uncover","clear":"uncover","fix":"uncover","heal":"uncover","repair":"uncover","decode":"uncover","unpack":"uncover","parse":"uncover",
      "yield":"yield","lower":"yield","drop":"yield","soften":"yield","concede":"yield","relent":"yield","cut":"yield","reduce":"yield","fall":"yield","fell":"yield","sink":"yield","sank":"yield",
      "vent":"vent","bleed":"vent","bled":"vent","drain":"vent","shed":"vent","strip":"vent","scrub":"vent","prune":"vent","peel":"vent","flush":"vent","exit":"vent","escape":"vent","collapse":"vent",
      "settle":"settle","pause":"settle","rest":"settle","wait":"settle","accept":"settle","calm":"settle","queue":"settle","buffer":"settle","absorb":"settle",
      "align":"align","mesh":"align","blend":"align","mix":"align","fuse":"align","merge":"align","couple":"align","join":"align","combine":"align","unite":"align","bind":"align","bound":"align","link":"align","match":"align","sync":"align","synchronize":"align","exchange":"align","trade":"align","share":"align","agree":"align","nod":"align","codraft":"align","co-draft":"align","collaborate":"align","assemble":"align","compile":"align","encode":"align","map":"align","lead":"align","led":"align",
      "decouple":"decouple","quit":"decouple","leave":"decouple","left":"decouple","depart":"decouple","part":"decouple","split":"decouple","separate":"decouple","isolate":"decouple","sever":"decouple","destroy":"decouple","close":"decouple","shut":"decouple","slam":"decouple",
      "shield":"shield","protect":"shield","cushion":"shield","cover":"shield","shepherd":"shield"
    };

    var VESSEL_PHRASE = {
      A: { lead: "Within a contained station", mid: "the bounded workspace", noun: "closed container" },
      B: { lead: "At a selective threshold gate", mid: "the guarded boundary pass", noun: "selective threshold" },
      C: { lead: "Inside a narrowing pressure margin", mid: "the converging load envelope", noun: "converging margin" },
      D: { lead: "Across an open boundary channel", mid: "the shared transit lane", noun: "open boundary field" }
    };

    var MOTION_INFINITIVE = {
      "anchor": "anchor a persistent foothold",
      "retain": "retain quiet custodial leverage",
      "brace": "brace against incoming load",
      "press": "press forward along the primary axis",
      "block": "block direct frontal passage",
      "clamp": "clamp inward across the boundary",
      "slip": "slip an oblique probe beneath the guard",
      "bypass": "bypass the congested frontal lane",
      "nudge": "nudge a compact fulcrum point",
      "pivot": "pivot sideways onto an orthogonal rail",
      "place": "place a tangible fixture into position",
      "uncover": "uncover a concealed release path",
      "yield": "yield rigid counter-pressure",
      "vent": "vent excess accumulated load",
      "settle": "settle deferred motion into steady rhythm",
      "align": "align separate streams into phase lock",
      "decouple": "decouple the outgrown attachment cleanly",
      "shield": "shield the exposed channel from cross-shear"
    };

    function stripEdgePunct(s) {
      return String(s || "").replace(/^[^A-Za-z0-9$]+|[^A-Za-z0-9'\u2019-]+$/g, "");
    }

    function stemTokenLower(rawWord) {
      var w = stripEdgePunct(rawWord).replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "").toLowerCase();
      if (!w) return "";
      if (STEM_TO_MOTION[w]) return w;
      if (w.length > 4 && w.slice(-3) === "ing") {
        var b1 = w.slice(0, -3);
        if (STEM_TO_MOTION[b1]) return b1;
        if (STEM_TO_MOTION[b1 + "e"]) return b1 + "e";
        if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && STEM_TO_MOTION[b1.slice(0, -1)]) {
          return b1.slice(0, -1);
        }
      }
      if (w.length > 4 && w.slice(-2) === "ed") {
        var b2 = w.slice(0, -2);
        if (STEM_TO_MOTION[b2]) return b2;
        if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
        if (b2.slice(-1) === "i" && STEM_TO_MOTION[b2.slice(0, -1) + "y"]) return b2.slice(0, -1) + "y";
        if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && STEM_TO_MOTION[b2.slice(0, -1)]) {
          return b2.slice(0, -1);
        }
      }
      if (w.length > 4 && w.slice(-2) === "es") {
        if (STEM_TO_MOTION[w.slice(0, -2)]) return w.slice(0, -2);
        if (w.slice(-3) === "ies" && STEM_TO_MOTION[w.slice(0, -3) + "y"]) return w.slice(0, -3) + "y";
      }
      if (w.length > 3 && w.slice(-1) === "s" && w.slice(-2) !== "ss") {
        if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
      }
      return w;
    }

    function scrubBannedProse(text) {
      var out = String(text || "");
      var keys = Object.keys(BANNED_MAP);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var rx = new RegExp("\\b" + k + "\\b", "gi");
        out = out.replace(rx, function (m) {
          var rep = BANNED_MAP[k];
          if (m.charAt(0) === m.charAt(0).toUpperCase()) {
            return rep.charAt(0).toUpperCase() + rep.slice(1);
          }
          return rep;
        });
      }
      out = out.replace(/\b(?:zero|one\s+hundred\s+(?:and\s+)?eighty|0|180)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "head-on");
      out = out.replace(/\b(?:forty-five|ninety|one\s+hundred\s+(?:and\s+)?thirty-five|\d+)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "sideways");
      out = out.replace(/\(\s*-?\d+\s*,\s*-?\d+\s*\)/g, "");
      out = out.replace(/\s{2,}/g, " ").trim();
      return out;
    }

    function collectExclusionFence(rawText, nouns) {
      var fence = [];
      var seen = Object.create(null);
      function pushFence(tok) {
        var clean = stripEdgePunct(tok).replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "");
        if (!clean || clean.length < 2) return;
        var key = clean.toLowerCase();
        if (seen[key]) return;
        seen[key] = 1;
        fence.push(clean);
      }

      var rawWords = String(rawText || "").trim() ? String(rawText || "").trim().split(/\s+/) : [];
      var atStart = true;
      for (var i = 0; i < rawWords.length; i++) {
        var orig = rawWords[i];
        var endsSent = /[.!?:;][\x22\x27\u201D\u2019)\]]*$/.test(orig);
        var quotesLead = /^[\x22\x27\u201C\u2018(]/.test(orig);
        var clean = stripEdgePunct(orig);
        var stem = clean.replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "");
        var lw = stem.toLowerCase();
        if (!stem) {
          if (endsSent) atStart = true;
          continue;
        }
        var isPoss = /(?:'s|\u2019s|s'|s\u2019)$/i.test(clean);
        var hasDigitOrSym = /[0-9$%]/.test(orig);
        var isAllCapsAcronym = /^[A-Z0-9-]{2,}$/.test(stem);
        var isMidCap = (!atStart && !quotesLead && /^[A-Z]/.test(stem));
        var isUncommonStartCap = ((atStart || quotesLead) && /^[A-Z]/.test(stem) && !COMMON_STARTERS[lw] && !STEM_TO_MOTION[stemTokenLower(stem)]);
        if (BANNED_MAP[lw] || hasDigitOrSym || isAllCapsAcronym || isMidCap || isPoss || isUncommonStartCap) {
          pushFence(stem);
        }
        atStart = endsSent;
      }

      var nList = Array.isArray(nouns) ? nouns : [];
      for (var ni = 0; ni < nList.length; ni++) {
        var parts = String(nList[ni].src || "").split(/\s+/);
        for (var pi = 0; pi < parts.length; pi++) {
          var pw = parts[pi];
          var plw = pw.toLowerCase();
          if (pw.length >= 4 && !COMMON_STARTERS[plw] && !PHATIC_SET[plw]) pushFence(pw);
        }
      }
      return fence;
    }

    function mapVerbToMotion(vEntry) {
      var stem = stemTokenLower(vEntry.src || "");
      if (stem && STEM_TO_MOTION[stem]) return STEM_TO_MOTION[stem];
      var role = String(vEntry.role || "").toLowerCase();
      var roleParts = role.split("_");
      for (var i = roleParts.length - 1; i >= 0; i--) {
        if (STEM_TO_MOTION[roleParts[i]]) return STEM_TO_MOTION[roleParts[i]];
      }
      var sym = vEntry.sym || "";
      if (sym === "=") return "align";
      if (sym === "+") return "pivot";
      if (sym === "%") return "nudge";
      if (sym === "?") return "brace";
      if (sym === "-") return "vent";
      return "pivot";
    }

    // ---- Bijective SISO Topology Codec: { tier, circuit, vessel, terminal, verbCodes } <-> [a, b] ----
    function normalizeSpec(spec) {
      var s = spec || {};
      var tier = Math.max(0, Math.min(2, Math.trunc(s.tier || 0)));
      var cIdx = typeof s.circuit === "number" ? (s.circuit & 7) : Math.max(0, CIRCUITS.indexOf(String(s.circuit || "P0")));
      var vIdx = typeof s.vessel === "number" ? (s.vessel & 3) : Math.max(0, VESSELS.indexOf(String(s.vessel || "A")));
      var tIdx = typeof s.terminal === "number" ? (s.terminal & 3) : Math.max(0, TERMINALS.indexOf(String(s.terminal || "T0")));
      var rawCodes = Array.isArray(s.verbCodes) ? s.verbCodes : [];
      var maxVerbs = DQF.zint ? 16 : 8;
      var codes = [];
      for (var i = 0; i < rawCodes.length && codes.length < maxVerbs; i++) {
        var item = rawCodes[i];
        var c = typeof item === "string" ? (VERB_NAME_TO_CODE[item] || 0) : Math.trunc(item || 0);
        if (c >= 1 && c <= 18) codes.push(c);
      }
      return {
        tier: tier,
        circuitIdx: cIdx,
        vesselIdx: vIdx,
        terminalIdx: tIdx,
        circuit: CIRCUITS[cIdx],
        vessel: VESSELS[vIdx],
        terminal: TERMINALS[tIdx],
        verbCodes: codes,
        verbNames: codes.map(function (id) { return MOTION_VERBS[id]; })
      };
    }

    function stepRotor65537(rA, rB, g0, g1) {
      var nA = (((rA * g0 + 2 * rB * g1) % 65537) + 65537) % 65537;
      var nB = (((rA * g1 + rB * g0) % 65537) + 65537) % 65537;
      return [cleanZero(nA), cleanZero(nB)];
    }

    function encodeTopologySpec(specIn) {
      var ns = normalizeSpec(specIn);
      var hdr9 = ((ns.tier & 3) << 7) | ((ns.circuitIdx & 7) << 4) | ((ns.vesselIdx & 3) << 2) | (ns.terminalIdx & 3);
      var rA = 1, rB = 0;
      var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (ns.circuitIdx + 1) * 2 + ns.vesselIdx);
      rA = hStep[0]; rB = hStep[1];

      for (var i = 0; i < ns.verbCodes.length; i++) {
        var vc = ns.verbCodes[i];
        var gv = VERB_GENS[vc];
        var st = stepRotor65537(rA, rB, gv[0], gv[1]);
        rA = st[0]; rB = st[1];
      }
      var bNum = cleanZero(rA * 257 + rB);

      if (DQF.zint) {
        var Z = DQF.zint;
        var acc = Z.Z1.shl(9).add(Z.fromNum(hdr9));
        for (var j = 0; j < ns.verbCodes.length; j++) {
          acc = acc.shl(5).add(Z.fromNum(ns.verbCodes[j]));
        }
        var aZ = acc.shl(1).add(Z.Z1);
        return [aZ, Z.fromNum(bNum)];
      }

      // Pure 53-bit fallback (<= 8 verbs: 1 + 9 + 40 + 1 = 51 bits <= 53 bits)
      var acc53 = 512 + hdr9;
      for (var k = 0; k < ns.verbCodes.length; k++) {
        acc53 = acc53 * 32 + ns.verbCodes[k];
      }
      var a53 = acc53 * 2 + 1;
      return [cleanZero(a53), bNum];
    }

    function decodeTopologyPair(pair) {
      if (!Array.isArray(pair) || pair.length < 2) throw new Error("Invalid bare_prose register pair.");
      var codesRev = [];
      var hdr9 = 0;
      var bNum = 0;

      if (DQF.zint) {
        var Z = DQF.zint;
        var a = Z.from(pair[0]), b = Z.from(pair[1]);
        if (!a.isOdd() || a.lt(Z.fromNum(1025))) throw new Error("Invalid bare_prose sentinel in aTrack.");
        bNum = b.toNumber();
        var cur = a.shr(1);
        while (cur.ge(Z.fromNum(1024))) {
          var vCode = cur.low32() & 31;
          if (vCode < 1 || vCode > 18) throw new Error("Out-of-range motion verb code " + vCode + " in bare_prose.");
          codesRev.push(vCode);
          cur = cur.shr(5);
        }
        if (cur.lt(Z.fromNum(512)) || cur.ge(Z.fromNum(1024))) throw new Error("Corrupted 9-bit bare_prose header sentinel.");
        hdr9 = cur.low32() & 511;
      } else {
        var aN = Math.trunc(pair[0]), bN = Math.trunc(pair[1]);
        if ((aN % 2) === 0 || aN < 1025) throw new Error("Invalid 53-bit bare_prose sentinel.");
        bNum = bN;
        var cur53 = Math.trunc((aN - 1) / 2);
        while (cur53 >= 1024) {
          var vc53 = cur53 % 32;
          if (vc53 < 1 || vc53 > 18) throw new Error("Out-of-range 53-bit motion verb code.");
          codesRev.push(vc53);
          cur53 = Math.trunc(cur53 / 32);
        }
        if (cur53 < 512 || cur53 >= 1024) throw new Error("Corrupted 53-bit bare_prose header sentinel.");
        hdr9 = cur53 - 512;
      }

      codesRev.reverse();
      var tier = (hdr9 >>> 7) & 3;
      var cIdx = (hdr9 >>> 4) & 7;
      var vIdx = (hdr9 >>> 2) & 3;
      var tIdx = hdr9 & 3;
      if (tier > 2) throw new Error("Invalid bare_prose tier " + tier);

      var rA = 1, rB = 0;
      var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (cIdx + 1) * 2 + vIdx);
      rA = hStep[0]; rB = hStep[1];
      for (var i = 0; i < codesRev.length; i++) {
        var gv = VERB_GENS[codesRev[i]];
        var st = stepRotor65537(rA, rB, gv[0], gv[1]);
        rA = st[0]; rB = st[1];
      }
      if (cleanZero(rA * 257 + rB) !== bNum) {
        throw new Error("Fermat-65537 phase-rotor mismatch in bare_prose decode.");
      }

      return {
        tier: tier,
        circuit: CIRCUITS[cIdx],
        vessel: VESSELS[vIdx],
        terminal: TERMINALS[tIdx],
        verbCodes: codesRev
      };
    }

    function verbNamesForCodes(codes) {
      var list = Array.isArray(codes) ? codes : [];
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var c = Math.trunc(list[i] || 0);
        if (c >= 1 && c < MOTION_VERBS.length) out.push(MOTION_VERBS[c]);
      }
      return out;
    }

    // ---- Deterministic Clause-Aware Bare (-7,5)% Kinematic Prose Composer ----
    function synthesizeFromRosetta(inputCtx) {
      var ctx = inputCtx || {};
      if (typeof inputCtx === "string") {
        if (DQF.wire && typeof DQF.wire.encodeTextToRosetta === "function") {
          ctx = DQF.wire.encodeTextToRosetta(inputCtx, "kinematic_uleb");
        } else {
          ctx = { rawText: inputCtx, wordCount: inputCtx.trim() ? inputCtx.trim().split(/\s+/).length : 0, nouns: [], verbs: [] };
        }
      }

      var rawText = String(ctx.rawText || "").trim();
      var wordCount = typeof ctx.wordCount === "number" ? ctx.wordCount : (rawText ? rawText.split(/\s+/).length : 0);
      var nouns = Array.isArray(ctx.nouns) ? ctx.nouns : [];
      var verbs = Array.isArray(ctx.verbs) ? ctx.verbs : [];
      var exclusionFence = collectExclusionFence(rawText, nouns);

      // Extract active (non-negation/non-query speech-marker) motion verbs in order
      var motionVerbs = [];
      var motionCodes = [];
      for (var i = 0; i < verbs.length; i++) {
        var ve = verbs[i];
        var roleStr = String(ve.role || "");
        if (roleStr === "negate_diverge" || roleStr === "without_diverge" || roleStr.indexOf("query_") === 0) continue;
        var mv = mapVerbToMotion(ve);
        var mc = VERB_NAME_TO_CODE[mv] || 9;
        if (motionVerbs.indexOf(mv) === -1) {
          motionVerbs.push(mv);
          motionCodes.push(mc);
        }
      }

      // Inspect noun classes & structural markers
      var symCounts = Object.create(null);
      var hasSpeechWedge = false, hasToolWedge = false, hasShearSpectrum = false, hasOrderLattice = false, hasTargetAnchor = false;
      for (var ni = 0; ni < nouns.length; ni++) {
        var nn = nouns[ni];
        var sym = nn.sym || "@";
        symCounts[sym] = (symCounts[sym] || 0) + 1;
        var nr = String(nn.role || "");
        if (nr === "speech_wedge") hasSpeechWedge = true;
        else if (nr === "tool_wedge" || nr === "adapter_wedge" || nr === "oblique_wedge") hasToolWedge = true;
        if (nr === "shear_spectrum") hasShearSpectrum = true;
        if (nr === "order_lattice") hasOrderLattice = true;
        if (nr === "target_anchor") hasTargetAnchor = true;
      }

      var hasNotBecauseBut = /not\s+because[\s\S]+but\s+because/i.test(rawText);
      var hasContrast = hasNotBecauseBut || /\b(?:instead\s+of|rather\s+than|neither|without)\b/i.test(rawText);
      var hasIfWhen = /\b(?:if|when|whenever|unless|provided)\b/i.test(rawText);
      var hasBefore = /\bbefore\b/i.test(rawText);
      var hasWhile = /\b(?:while|meaningles|meanwhile|as)\b/i.test(rawText);
      var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(rawText);

      // Proportional Tiering (Tier 0 / Tier 1 / Tier 2)
      var tier = 2;
      if (!rawText || (wordCount <= 6 && motionVerbs.length === 0)) {
        tier = 0;
      } else if (wordCount <= 14 && motionVerbs.length <= 2 && !/[;:!]/.test(rawText) && !hasNotBecauseBut) {
        tier = 1;
      }

      // Vessel A..D Classification
      var vessel = "A";
      if ((symCounts["^"] || 0) > 0 && (motionVerbs.indexOf("clamp") !== -1 || motionVerbs.indexOf("press") !== -1 || hasShearSpectrum)) {
        vessel = ((symCounts["|"] || 0) >= 2 && hasIfWhen) ? "B" : "C";
      } else if ((symCounts["|"] || 0) > 0 && (hasBefore || hasIfWhen || motionVerbs.indexOf("block") !== -1 || motionVerbs.indexOf("bypass") !== -1 || motionVerbs.indexOf("slip") !== -1)) {
        vessel = "B";
      } else if ((symCounts[">"] || 0) > 0 || ((symCounts["_"] || 0) > 0 && /\b(?:across|channel|track|strait|open|network)\b/i.test(rawText))) {
        vessel = "D";
      }

      // Circuit P0..P7 & Terminal T0..T3 Classification
      var circuit = "P0";
      var terminal = "T1";

      if (tier === 0) {
        circuit = "P0"; vessel = "A"; terminal = "T0";
      } else if (motionVerbs.indexOf("decouple") !== -1) {
        circuit = "P5";
        terminal = "T3";
      } else if (hasNotBecauseBut) {
        circuit = "P3";
        terminal = "T2";
      } else if (hasSpeechWedge && (symCounts["^"] || 0) > 0 && motionVerbs.indexOf("clamp") !== -1) {
        circuit = "P6";
        terminal = "T2";
      } else if (hasWhile && motionVerbs.indexOf("align") !== -1 && motionVerbs.indexOf("pivot") !== -1) {
        circuit = "P4";
        terminal = motionVerbs.indexOf("shield") !== -1 ? "T2" : "T1";
      } else if ((hasToolWedge || motionVerbs.indexOf("slip") !== -1 || motionVerbs.indexOf("bypass") !== -1) && ((symCounts["|"] || 0) > 0 || (symCounts["~"] || 0) > 0)) {
        circuit = "P1";
        terminal = motionVerbs.indexOf("vent") !== -1 ? "T0" : "T1";
      } else if (hasIfWhen && (motionVerbs.indexOf("vent") !== -1 || motionVerbs.indexOf("yield") !== -1)) {
        circuit = "P2";
        terminal = "T0";
      } else if (hasContrast && (motionVerbs.indexOf("uncover") !== -1 || motionVerbs.indexOf("brace") !== -1)) {
        circuit = "P3";
        terminal = motionVerbs.indexOf("align") !== -1 ? "T1" : "T2";
      } else if (hasWhile || (motionVerbs.indexOf("align") !== -1 && (motionVerbs.indexOf("pivot") !== -1 || motionVerbs.indexOf("shield") !== -1 || motionVerbs.indexOf("press") !== -1))) {
        circuit = "P4";
        terminal = motionVerbs.indexOf("shield") !== -1 ? "T2" : "T1";
      } else if (motionVerbs.indexOf("clamp") !== -1 || motionVerbs.indexOf("block") !== -1) {
        circuit = "P6";
        terminal = (motionVerbs.indexOf("yield") !== -1 || motionVerbs.indexOf("uncover") !== -1) ? "T1" : "T2";
      } else if (motionVerbs.length >= 2) {
        circuit = "P7";
        terminal = motionVerbs.indexOf("vent") !== -1 ? "T0" : "T1";
      } else {
        circuit = "P0";
        terminal = motionVerbs.indexOf("vent") !== -1 ? "T0" : "T1";
      }

      var prose = "";
      var vp = VESSEL_PHRASE[vessel];

      if (tier === 0) {
        prose = rawText
          ? "An unloaded opening signal registers across a quiet baseline without introducing frontal resistance or contested preload, settling immediately back to neutral equilibrium."
          : "No active collision vector is loaded; the baseline field rests at quiet zero-preload equilibrium.";
      } else if (tier === 1) {
        var mv0 = motionVerbs[0] || "pivot";
        var mv1 = motionVerbs[1] || "";
        if (isQuestion) {
          prose = vp.lead + ", a directed inquiry probes whether active agencies can " + (MOTION_INFINITIVE[mv0] || (mv0 + " across the threshold")) + (mv1 ? (" and " + (MOTION_INFINITIVE[mv1] || mv1)) : "") + " before committing permanent state.";
        } else if (mv1) {
          prose = vp.lead + ", an active agency moves first to " + (MOTION_INFINITIVE[mv0] || mv0) + " before moving to " + (MOTION_INFINITIVE[mv1] || mv1) + ", clearing the local pass without residual lockup.";
        } else {
          prose = vp.lead + ", a single directed impulse acts to " + (MOTION_INFINITIVE[mv0] || mv0) + " and settle cleanly back onto the baseline floor.";
        }
      } else {
        // Tier 2: 2-3 sentence Riddle-Grade Kinematic Prose tailored to Circuit, Vessel, Nouns & Motion Verbs
        var vFirst = motionVerbs[0] || "brace";
        var vSecond = motionVerbs[1] || (terminal === "T0" ? "vent" : (terminal === "T3" ? "decouple" : "pivot"));
        var vThird = motionVerbs[2] || (terminal === "T0" ? "settle" : (terminal === "T2" ? "clamp" : "align"));

        var tailClosure = terminal === "T3"
          ? "releasing the outgrown bond into a clean, permanent parting."
          : (terminal === "T2"
            ? "holding opposing pressures suspended across a charged standing floor."
            : (terminal === "T0"
              ? "bleeding surplus strain cleanly back to baseline equilibrium."
              : "bringing the interacting tracks into an earned, zero-slip phase alignment."));

        if (circuit === "P5") {
          prose = vp.lead + ", prolonged corrective clamping presses against a rising counter-anchor until forward motion prepares to break contact at the threshold. " +
            "Pausing at the boundary to " + (motionVerbs.indexOf("place") !== -1 ? "place a shared physical token across the gap" : (MOTION_INFINITIVE[vSecond] || vSecond)) +
            " without frontal argument, both sides act to decouple cleanly, " + tailClosure;
        } else if (hasSpeechWedge && (symCounts["^"] || 0) > 0 && motionVerbs.indexOf("clamp") !== -1) {
          prose = "Before executing an impending strike against " + (hasTargetAnchor ? "a marked target anchor" : "a stationary counter-anchor") +
            ", an initiating agency projects a solemn oblique invocation that acts to " + (motionVerbs.indexOf("align") !== -1 ? "align" : "bind") +
            (hasOrderLattice ? " strict structural order" : " formal cadence") + " with rising directional pressure. " +
            "Along the contested forward path, a lone upright figure stands hemmed in across every surrounding boundary as asymmetric cross-currents clamp inward, " + tailClosure;
        } else if (hasNotBecauseBut) {
          prose = vp.lead + ", a solitary custodian acts to " + vFirst + " a tangible physical fixture not for outward routine utility, but because asymmetric leverage rests in knowing how to " +
            (motionVerbs.indexOf("uncover") !== -1 ? "uncover and clear" : vSecond) + " its stalled feed. " +
            "By separating visible surface conduct from quiet procedural custody, the anchor preserves an indispensable standing floor without provoking a head-on clash.";
        } else if (circuit === "P2" && hasIfWhen) {
          prose = vp.lead + ", incoming wave traffic must first " + vFirst + " against an inspection threshold before verified state commits inward to persistent custody. " +
            "Whenever escalating load begins to " + (motionVerbs.indexOf("press") !== -1 ? "press" : vSecond) + " past the boundary ceiling, a protective cutoff triggers to " +
            (motionVerbs.indexOf("vent") !== -1 ? "vent non-essential flux" : (MOTION_INFINITIVE[vSecond] || vSecond)) + " and " +
            (motionVerbs.indexOf("settle") !== -1 ? "settle deferred cycles" : vThird) + ", " + tailClosure;
        } else if (circuit === "P1") {
          prose = vp.lead + ", noisy surface activity draws resistance toward the primary guard while a compact oblique probe acts to " +
            (motionVerbs.indexOf("slip") !== -1 ? "slip underneath" : "thread beneath") +
            " the rigid threshold. Routing around head-on friction to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", the sideways move clears " + vp.mid + ", " + tailClosure;
        } else if (circuit === "P3" && hasContrast) {
          prose = vp.lead + ", strict boundary rules forbid any module to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
            " without prior threshold clearance across " + vp.mid + ". " +
            "Provided an independent guard steps in to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " across scrubbed operational traces, preload stays bounded, " + tailClosure;
        } else if (circuit === "P4") {
          prose = vp.lead + ", separate active streams move in parallel as a directed carrier acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
            " across " + vp.mid + ". While localized control acts to " + (MOTION_INFINITIVE[vSecond] || vSecond) +
            ", the coupled tracks converge to " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure;
        } else if (isQuestion) {
          prose = vp.lead + ", a collaborative inquiry asks whether incoming vectors can " + (MOTION_INFINITIVE[vFirst] || vFirst) +
            " at the outer guard and " + (MOTION_INFINITIVE[vSecond] || vSecond) + " before committing durable records inside " + vp.mid + ".";
        } else {
          prose = vp.lead + ", interacting agencies initially " + (MOTION_INFINITIVE[vFirst] || vFirst) +
            " while background cadence holds below the lockup ceiling. " +
            "Rather than forcing a blunt head-on collision across " + vp.mid + ", an indirect move acts to " +
            (MOTION_INFINITIVE[vSecond] || vSecond) + " and " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure;
        }
      }

      var cleanProse = scrubBannedProse(prose);
      var topoSpec = normalizeSpec({
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        verbCodes: motionCodes
      });
      var topoPair = encodeTopologySpec(topoSpec);

      return {
        prose: cleanProse,
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        topologyAddr: "[" + circuit + " | Vessel " + vessel + " | " + terminal + "]",
        verbCodes: topoSpec.verbCodes,
        motionVerbs: topoSpec.verbNames,
        exclusionFence: exclusionFence,
        pair: topoPair
      };
    }

    var bareProseBrick = {
      id: "dqf.bare_prose",
      CIRCUITS: CIRCUITS,
      VESSELS: VESSELS,
      TERMINALS: TERMINALS,
      MOTION_VERBS: MOTION_VERBS,
      verbNamesForCodes: verbNamesForCodes,
      encode: encodeTopologySpec,
      decode: decodeTopologyPair,
      scrubBannedProse: scrubBannedProse,
      collectExclusionFence: collectExclusionFence,
      synthesizeFromRosetta: synthesizeFromRosetta,
      verify: function () {
        // 1. Bijective encode/decode round-trip across Tier 0, Tier 1, and Tier 2 canonical specs
        var samples = [
          { tier: 0, circuit: "P0", vessel: "A", terminal: "T0", verbCodes: [] },
          { tier: 1, circuit: "P1", vessel: "B", terminal: "T1", verbCodes: [4, 9] },
          { tier: 2, circuit: "P6", vessel: "C", terminal: "T2", verbCodes: [3, 15, 5, 17, 14] }
        ];
        for (var i = 0; i < samples.length; i++) {
          var s = samples[i];
          var encPair = encodeTopologySpec(s);
          var dec = decodeTopologyPair(encPair);
          if (dec.tier !== s.tier || dec.circuit !== s.circuit || dec.vessel !== s.vessel || dec.terminal !== s.terminal) return false;
          if (dec.verbCodes.join(",") !== s.verbCodes.join(",")) return false;
        }
        // 2. DQF-3 banned-token & raw-degree scrubber check
        var dirty = "He wanted a 90 degrees wedge and feared the manifold click hiss relief at 180 degrees.";
        var scrubbed = scrubBannedProse(dirty);
        if (/\b(?:wanted|feared|wedge|manifold|click|hiss|relief|degrees)\b/i.test(scrubbed)) return false;
        if (scrubbed.indexOf("sideways") === -1 || scrubbed.indexOf("head-on") === -1) return false;

        // 3. Exclusion Fence zero-leak check on proper names, numbers & quotes
        var syn = synthesizeFromRosetta({
          rawText: "Jules's intense 25:17 declaration in Zurich before executing $1400 target Marcus, blending pulp justice with menace: The path is beset on all sides.",
          wordCount: 24,
          nouns: [
            { src: "Jules's", sym: "@", role: "agent_anchor" },
            { src: "declaration", sym: "/", role: "speech_wedge" },
            { src: "target", sym: "@", role: "target_anchor" },
            { src: "justice", sym: "#", role: "order_lattice" },
            { src: "menace", sym: "^", role: "pressure_incline" },
            { src: "path", sym: ">", role: "drive_gradient" },
            { src: "sides", sym: "|", role: "barrier_interface" }
          ],
          verbs: [
            { src: "executing", sym: "%", role: "lever_execute" },
            { src: "blending", sym: "=", role: "mesh_blend" },
            { src: "beset", sym: "-", role: "diverge_beset" }
          ]
        });
        if (/\b(?:Jules|Zurich|Marcus|1400|25)\b/i.test(syn.prose)) return false;
        if (syn.exclusionFence.indexOf("Jules") === -1 || syn.exclusionFence.indexOf("Zurich") === -1) return false;
        return syn.tier === 2 && syn.prose.length > 40;
      }
    };

    DQF.bareProse = bareProseBrick;
    if (typeof DQF.registerBrick === "function") {
      DQF.registerBrick(bareProseBrick, install_bare_prose);
    }
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_bare_prose);
  }
  if (root.DQF) root.DQF.install_bare_prose = install_bare_prose;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_bare_prose: install_bare_prose };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
